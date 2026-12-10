import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "@supabase/supabase-js";

const MAX_BODY_BYTES = 10 * 1024 * 1024;
const ALLOWED_METHODS = "GET,POST,OPTIONS";
const ALLOWED_HEADERS = "authorization,content-type,x-client-info,apikey";

type JsonRecord = Record<string, unknown>;

function jsonResponse(
  body: unknown,
  status: number,
  corsHeaders: HeadersInit = {},
  requestId?: string,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...(requestId ? { "x-request-id": requestId } : {}),
      ...corsHeaders,
    },
  });
}

function resolveCorsHeaders(req: Request): HeadersInit {
  const origin = req.headers.get("origin");
  if (!origin) return {};

  const allowedOrigins = (Deno.env.get("COMMERCE_ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (!allowedOrigins.includes(origin)) {
    throw new Response(JSON.stringify({ error: "origin_not_allowed" }), {
      status: 403,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": ALLOWED_METHODS,
    "access-control-allow-headers": ALLOWED_HEADERS,
    "access-control-max-age": "600",
    "vary": "Origin",
  };
}

function getPublishableKey(): string {
  const direct = Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (direct) return direct;

  const keyMapRaw = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (keyMapRaw) {
    try {
      const keyMap = JSON.parse(keyMapRaw) as Record<string, string>;
      const envName = keyMap.default;
      if (envName) {
        const mapped = Deno.env.get(envName);
        if (mapped) return mapped;
      }
    } catch {
      // Fall through to the legacy anonymous key.
    }
  }

  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) return legacy;
  throw new Error("Supabase publishable key is not configured");
}

function getServiceRoleKey(): string {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!key) throw new Error("Supabase service role key is not configured");
  return key;
}

function pathName(req: Request): string {
  const pathname = new URL(req.url).pathname;
  const marker = "/commerce-catalog";
  const markerIndex = pathname.indexOf(marker);
  const remainder = markerIndex >= 0
    ? pathname.slice(markerIndex + marker.length)
    : pathname;
  return remainder.replace(/\/+$/, "") || "/";
}

function asRecord(value: unknown): JsonRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("request body must be a JSON object");
  }
  return value as JsonRecord;
}

function optionalText(value: string | null): string | null {
  if (value === null) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function boundedInteger(
  value: string | null,
  fallback: number,
  minimum: number,
  maximum: number,
): number {
  if (value === null || value.trim() === "") return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw new TypeError(`integer must be between ${minimum} and ${maximum}`);
  }
  return parsed;
}

function optionalBoolean(value: string | null): boolean | null {
  if (value === null || value.trim() === "") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  throw new TypeError("boolean query value must be true or false");
}

function rpcErrorStatus(message: string): number {
  if (
    message.includes("permission required") ||
    message.includes("permission denied")
  ) return 403;
  if (
    message.includes("must be") ||
    message.includes("limited to") ||
    message.includes("invalid input")
  ) return 400;
  return 400;
}

Deno.serve(async (req: Request) => {
  const requestId = crypto.randomUUID();
  let corsHeaders: HeadersInit = {};

  try {
    corsHeaders = resolveCorsHeaders(req);
  } catch (response) {
    if (response instanceof Response) return response;
    throw response;
  }

  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...corsHeaders, "x-request-id": requestId },
    });
  }

  const authHeader = req.headers.get("authorization");
  if (!authHeader) {
    return jsonResponse(
      { error: "authorization_required" },
      401,
      corsHeaders,
      requestId,
    );
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  if (!supabaseUrl) {
    return jsonResponse(
      { error: "server_configuration_error" },
      500,
      corsHeaders,
      requestId,
    );
  }

  try {
    const token = authHeader.replace(/^Bearer\s+/i, "");
    const authClient = createClient(supabaseUrl, getPublishableKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: authHeader } },
    });
    const adminClient = createClient(supabaseUrl, getServiceRoleKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) {
      return jsonResponse(
        { error: "invalid_authorization" },
        401,
        corsHeaders,
        requestId,
      );
    }

    const actorUserId = authData.user.id;
    const route = pathName(req);
    const url = new URL(req.url);

    if (req.method === "GET" && (route === "/" || route === "/readiness")) {
      const { data, error } = await adminClient.rpc(
        "commerce_connection_readiness_internal",
        { p_actor_user_id: actorUserId },
      );
      if (error) throw error;
      return jsonResponse(data, 200, corsHeaders, requestId);
    }

    if (req.method === "GET" && route === "/products") {
      const { data, error } = await adminClient.rpc(
        "commerce_catalog_products_internal",
        {
          p_actor_user_id: actorUserId,
          p_category: optionalText(url.searchParams.get("category")),
          p_lifecycle_status: optionalText(url.searchParams.get("status")),
          p_search: optionalText(url.searchParams.get("search")),
          p_limit: boundedInteger(url.searchParams.get("limit"), 100, 1, 200),
          p_offset: boundedInteger(url.searchParams.get("offset"), 0, 0, 1_000_000),
        },
      );
      if (error) throw error;
      return jsonResponse(data, 200, corsHeaders, requestId);
    }

    if (req.method === "GET" && route === "/listings") {
      const { data, error } = await adminClient.rpc(
        "commerce_channel_listings_internal",
        {
          p_actor_user_id: actorUserId,
          p_channel: optionalText(url.searchParams.get("channel")),
          p_active: optionalBoolean(url.searchParams.get("active")),
          p_limit: boundedInteger(url.searchParams.get("limit"), 100, 1, 200),
          p_offset: boundedInteger(url.searchParams.get("offset"), 0, 0, 1_000_000),
        },
      );
      if (error) throw error;
      return jsonResponse(data, 200, corsHeaders, requestId);
    }

    if (req.method === "GET" && route === "/mapping-reviews") {
      const { data, error } = await adminClient.rpc(
        "commerce_mapping_reviews_internal",
        {
          p_actor_user_id: actorUserId,
          p_status: optionalText(url.searchParams.get("status")) ?? "OPEN",
          p_review_type: optionalText(url.searchParams.get("type")),
          p_limit: boundedInteger(url.searchParams.get("limit"), 100, 1, 200),
          p_offset: boundedInteger(url.searchParams.get("offset"), 0, 0, 1_000_000),
        },
      );
      if (error) throw error;
      return jsonResponse(data, 200, corsHeaders, requestId);
    }

    if (req.method === "GET" && route === "/nextengine/requirements") {
      const { data, error } = await adminClient.rpc(
        "commerce_nextengine_requirements_internal",
        { p_actor_user_id: actorUserId },
      );
      if (error) throw error;
      return jsonResponse(data, 200, corsHeaders, requestId);
    }

    if (
      req.method === "POST" &&
      (route === "/imports" || route === "/imports/stage")
    ) {
      const contentType = req.headers.get("content-type") ?? "";
      if (!contentType.toLowerCase().includes("application/json")) {
        return jsonResponse(
          { error: "application_json_required" },
          415,
          corsHeaders,
          requestId,
        );
      }

      const contentLength = Number(req.headers.get("content-length") ?? "0");
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: "payload_too_large" },
          413,
          corsHeaders,
          requestId,
        );
      }

      const rawBody = await req.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: "payload_too_large" },
          413,
          corsHeaders,
          requestId,
        );
      }

      const body = asRecord(JSON.parse(rawBody));
      const { data, error } = await adminClient.rpc(
        "commerce_stage_nextengine_import_internal",
        {
          p_actor_user_id: actorUserId,
          p_source_type: body.p_source_type ?? body.source_type,
          p_export_kind: body.p_export_kind ?? body.export_kind,
          p_original_filename: body.p_original_filename ?? body.original_filename,
          p_source_sha256: body.p_source_sha256 ?? body.source_sha256,
          p_rows: body.p_rows ?? body.rows,
          p_detected_headers: body.p_detected_headers ?? body.detected_headers ?? [],
          p_column_mapping: body.p_column_mapping ?? body.column_mapping ?? {},
          p_metadata: body.p_metadata ?? body.metadata ?? {},
        },
      );
      if (error) throw error;

      const result = asRecord(data);
      const validation = asRecord(result.validation);
      const status = validation.status === "VALIDATED" ? 201 : 422;
      return jsonResponse(result, status, corsHeaders, requestId);
    }

    return jsonResponse(
      { error: "not_found", method: req.method, path: route },
      404,
      corsHeaders,
      requestId,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const status = rpcErrorStatus(message);
    console.error("commerce-catalog request failed", {
      requestId,
      route: pathName(req),
      method: req.method,
      message,
    });

    return jsonResponse(
      {
        error: status === 403 ? "forbidden" : "request_failed",
        message: status === 403
          ? "Commerce operator permission is required."
          : "The commerce request could not be completed.",
      },
      status,
      corsHeaders,
      requestId,
    );
  }
});
