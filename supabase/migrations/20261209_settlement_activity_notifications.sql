-- Create shared activity notifications whenever a meal settlement payment is confirmed.
-- Records whose money (from_user_id) was used to pay whom (to_user_id) and the amount.

-- Ensure activity notification columns exist on public.notices even if earlier
-- notification migrations were not applied manually.
alter table public.notices
  add column if not exists kind text not null default 'announcement',
  add column if not exists activity_type text,
  add column if not exists entity_id uuid,
  add column if not exists metadata jsonb not null default '{}'::jsonb;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'notices_kind_check'
      and conrelid = 'public.notices'::regclass
  ) then
    alter table public.notices
      add constraint notices_kind_check
      check (kind in ('announcement', 'activity'));
  end if;
end
$$;

create index if not exists notices_activity_entity_idx
  on public.notices(activity_type, entity_id)
  where kind = 'activity';

create or replace function public.create_settlement_payment_notification()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_settlement public.member_settlements%rowtype;
  v_from_name text;
  v_to_name text;
  v_actor_name text;
  v_month_label text;
  v_title text;
  v_body text;
  v_paid_after numeric(12,2);
begin
  select *
  into v_settlement
  from public.member_settlements
  where id = new.settlement_id;

  if not found then
    return new;
  end if;

  select p.full_name into v_from_name
  from public.profiles p
  where p.id = v_settlement.from_user_id;

  select p.full_name into v_to_name
  from public.profiles p
  where p.id = v_settlement.to_user_id;

  select p.full_name into v_actor_name
  from public.profiles p
  where p.id = new.confirmed_by;

  select m.label into v_month_label
  from public.months m
  where m.id = v_settlement.month_id;

  v_from_name := coalesce(v_from_name, 'A member');
  v_to_name := coalesce(v_to_name, 'A member');
  v_actor_name := coalesce(v_actor_name, v_to_name, 'Administrator');
  v_paid_after := least(v_settlement.amount, coalesce(v_settlement.paid_amount, 0) + new.amount);

  if v_settlement.source_type = 'cash_contribution' then
    v_title := 'Meal Refund Paid';
    v_body := 'Cash in Hand refunded ' || v_to_name || ' ৳' || new.amount::text
      || ' using ' || v_from_name || '''s contribution.';
  elsif v_settlement.source_type = 'previous_due' then
    v_title := 'Previous Due Paid';
    v_body := 'Cash in Hand paid ৳' || new.amount::text || ' of ' || v_to_name
      || '''s previous due using ' || v_from_name || '''s contribution.';
  else
    v_title := 'Meal Settlement Paid';
    v_body := v_from_name || ' paid ' || v_to_name || ' ৳' || new.amount::text
      || ' for meal settlement.';
  end if;

  insert into public.notices (
    title,
    body,
    status,
    created_by,
    kind,
    activity_type,
    entity_id,
    metadata
  ) values (
    v_title,
    v_body,
    'published',
    new.confirmed_by,
    'activity',
    'settlement_paid',
    new.id,
    jsonb_build_object(
      'payment_id', new.id,
      'settlement_id', v_settlement.id,
      'from_user_id', v_settlement.from_user_id,
      'from_name', v_from_name,
      'to_user_id', v_settlement.to_user_id,
      'to_name', v_to_name,
      'member_id', v_settlement.to_user_id,
      'member_name', v_to_name,
      'actor_id', new.confirmed_by,
      'actor_name', v_actor_name,
      'amount', new.amount,
      'total_amount', v_settlement.amount,
      'paid_amount', v_paid_after,
      'source_type', coalesce(v_settlement.source_type, 'direct'),
      'note', coalesce(v_settlement.note, ''),
      'month', coalesce(v_month_label, '')
    )
  );

  return new;
end
$$;

drop trigger if exists notify_settlement_payment_confirmed on public.member_settlement_payments;
create trigger notify_settlement_payment_confirmed
after insert on public.member_settlement_payments
for each row execute function public.create_settlement_payment_notification();

do $$
begin
  if exists (
    select 1 from pg_publication where pubname = 'supabase_realtime'
  ) and not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'member_settlement_payments'
  ) then
    alter publication supabase_realtime add table public.member_settlement_payments;
  end if;
exception
  when insufficient_privilege then
    raise notice 'Could not add member_settlement_payments to supabase_realtime; notices realtime and polling will still refresh notifications.';
end
$$;
