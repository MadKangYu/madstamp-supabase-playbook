-- admin-account-state(trdyzgdafjrtdrxedxvo) → madstamp(tgjhecbarvwqmjkuatqu)
-- admin_state 스키마 이전 DDL. 2026-12-10 Management API database/query로 적용.
-- 비노출 스키마: PostgREST Data API에 노출되지 않으며 anon/authenticated 권한 회수.

create schema if not exists admin_state;
revoke all on schema admin_state from public, anon, authenticated;

create table if not exists admin_state.admin_account_state (
  account_key text primary key,
  account_class text not null check (account_class in ('super_admin','staff','role_mailbox')),
  owner_role text not null,
  two_sv text not null check (two_sv in ('on','off','unknown')),
  recovery_email text not null check (recovery_email in ('none','master_id','personal','other')),
  recovery_phone text not null check (recovery_phone in ('none','personal')),
  self_recovery_user boolean,
  decision_ref text,
  observed_at date not null,
  observed_surface text not null default 'admin_console_user_security',
  check (account_class <> 'role_mailbox' or recovery_email = 'master_id')
);

create table if not exists admin_state.admin_org_setting (
  setting_key text primary key,
  value text not null check (value in ('on','off')),
  observed_at date not null
);

create or replace view admin_state.admin_summary as
 select ( select count(*) from admin_state.admin_account_state where account_class='role_mailbox' and recovery_email='master_id') as role_mailbox_master_recovery,
    ( select count(*) from admin_state.admin_account_state where account_class='role_mailbox') as role_mailbox_total,
    ( select count(*) from admin_state.admin_account_state where account_class='staff' and (recovery_email<>'none' or recovery_phone<>'none')) as staff_with_recovery_info,
    ( select count(*) from admin_state.admin_account_state where account_class='staff') as staff_total,
    ( select count(*) from admin_state.admin_account_state where account_class='super_admin' and two_sv='on') as super_admin_2sv_on,
    ( select count(*) from admin_state.admin_account_state where account_class='super_admin') as super_admin_total;

revoke all on all tables in schema admin_state from public, anon, authenticated;
revoke all on all sequences in schema admin_state from public, anon, authenticated;
