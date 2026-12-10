import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve((_req: Request) => {
  return new Response(
    JSON.stringify({
      error: "endpoint_retired",
      reason: "Direct Naver/Coupang product and order probing is disabled because NextEngine is the channel owner system.",
      replacement: "commerce-catalog/readiness",
      canonical_owner: "NEXTENGINE_KR",
      writes_performed: false,
    }),
    {
      status: 410,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      },
    },
  );
});
