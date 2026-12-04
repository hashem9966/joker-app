-- =====================================================================
--  تحديث 004: قائمة منتجات ثابتة في النواقص (الموظفة تحدد الكمية بس)
--  + الأسطر الحرة بالصور تبقى للمنتجات اللي مو في القائمة
--  شغّله مرة وحدة بعد 003 من: Supabase → SQL Editor → New query
--  آمن لإعادة التشغيل، وما يحذف أي بيانات.
-- =====================================================================

-- ---------- بيانات اليوم: ترجع قائمة المنتجات من جديد ----------
create or replace function public.app_day(p_token uuid, p_day date) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare
  s public.sessions := public._sess(p_token);
  v_kind text;
begin
  if s.is_admin then
    return jsonb_build_object(
      'today', public._today(),
      'reports', coalesce((select jsonb_agg(to_jsonb(r)) from public.reports r where r.day = p_day), '[]'::jsonb),
      'checklists', coalesce((select jsonb_agg(to_jsonb(c)) from public.checklists c where c.day = p_day), '[]'::jsonb),
      'orders', coalesce((select jsonb_agg(to_jsonb(o)) from public.orders o where o.day = p_day), '[]'::jsonb),
      'stocks', coalesce((select jsonb_agg(to_jsonb(k)) from public.stock_counts k where k.day = p_day), '[]'::jsonb),
      'products', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'unit', unit, 'category', category, 'kind', kind, 'active', active)
                                             order by category nulls last, sort, created_at) from public.products), '[]'::jsonb),
      'board', (select to_jsonb(b) from public.board b where id = 1));
  end if;

  select kind into v_kind from public.branches where id = s.branch_id;
  return jsonb_build_object(
    'today', public._today(),
    'staff', s.staff,
    'report', (select to_jsonb(r) from public.reports r where r.day = p_day and r.branch_id = s.branch_id),
    'checklist', (select to_jsonb(c) from public.checklists c where c.day = p_day and c.branch_id = s.branch_id),
    'order', (select to_jsonb(o) from public.orders o where o.day = p_day and o.branch_id = s.branch_id),
    'prev_order', (select to_jsonb(o) from public.orders o where o.day < p_day and o.branch_id = s.branch_id order by o.day desc limit 1),
    'stock', (select to_jsonb(k) from public.stock_counts k where k.day = p_day and k.branch_id = s.branch_id),
    'prev_stock', (select to_jsonb(k) from public.stock_counts k where k.day < p_day and k.branch_id = s.branch_id order by k.day desc limit 1),
    'products', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'unit', unit, 'category', category)
                                           order by category nulls last, sort, created_at)
                          from public.products where active and kind in ('all', v_kind)), '[]'::jsonb),
    'board', (select to_jsonb(b) from public.board b where id = 1));
end $$;

-- ---------- النواقص: كميات المنتجات + الأسطر الحرة بالصور ----------
create or replace function public.app_save_order(p_token uuid, p_day date, p_items jsonb, p_extras jsonb, p_notes text, p_branch text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare
  s public.sessions := public._sess(p_token);
  v_branch text := public._target_branch(s, p_branch);
  v_items jsonb := public._clean_qty(p_items, false);
  v_rows jsonb := public._clean_rows(p_extras, true);
  o public.orders;
begin
  perform public._check_day(s, p_day);
  insert into public.orders as t (day, branch_id, items, extras, item_count, notes, staff, updated_at)
  values (p_day, v_branch, v_items, v_rows,
          (select count(*) from jsonb_object_keys(v_items)) + jsonb_array_length(v_rows),
          left(nullif(trim(p_notes), ''), 1000), s.staff, now())
  on conflict (day, branch_id) do update set
    items = excluded.items, extras = excluded.extras, item_count = excluded.item_count,
    notes = excluded.notes, staff = excluded.staff, updated_at = now()
  returning * into o;
  return to_jsonb(o);
end $$;

notify pgrst, 'reload schema';
