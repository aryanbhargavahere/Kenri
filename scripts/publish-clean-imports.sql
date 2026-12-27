-- One-shot idempotent promotion script for Supabase SQL Editor.
-- Audits public.workspace_imports, skips noisy statistical/budget/research datasets,
-- and publishes real citizen-facing official benefit programs cleanly through
-- workspace_proposals -> workspace_live_programs -> workspace_events.
--
-- Safe to re-run: existing sources in workspace_live_programs or claimed imports are skipped.

begin;

do $$
declare
  admin_id uuid;
  rec record;
  new_id uuid;
  published_count integer := 0;
  skipped_noise integer := 0;
  skipped_existing integer := 0;
begin
  select id into admin_id
  from public.workspace_members
  where role = 'master_admin'
  order by joined_at asc
  limit 1;

  if admin_id is null then
    select id into admin_id
    from public.workspace_members
    where role = 'admin'
    order by joined_at asc
    limit 1;
  end if;

  if admin_id is null then
    raise exception 'No master_admin or admin found in public.workspace_members. Sign into /workspace first.';
  end if;

  for rec in
    select source, title, region, category, authority, description, jurisdiction
    from public.workspace_imports
    where proposal_id is null
    order by region, title
  loop
    -- Skip statistical/budget/research open-data noise so only citizen-facing programs go live.
    if rec.title ~* '(budget [0-9]{4}|supplement to the estimates|expenditure concept|key figures,\s*number of|infographic:|evaluation of |post-campaign evaluation|trade policy research|data supporting research|national accounts|proportion of dependants|number of children referred|beneficiaries/benefits|by function\s*-\s*%|1995-2021|lab_anatomia|start-up aid\s*-\s*supported persons|conservation easement|financial assistance data for)' then
      skipped_noise := skipped_noise + 1;
      continue;
    end if;

    -- Skip anything already live by source URL.
    if exists (select 1 from public.workspace_live_programs where source = rec.source) then
      skipped_existing := skipped_existing + 1;
      continue;
    end if;

    -- Also guard against workspace_proposals length constraints.
    if char_length(rec.title) not between 3 and 150
       or char_length(rec.region) not between 2 and 60
       or char_length(rec.category) not between 2 and 60
       or char_length(rec.authority) not between 2 and 100
       or char_length(rec.description) not between 15 and 700 then
      skipped_noise := skipped_noise + 1;
      continue;
    end if;

    insert into public.workspace_proposals (
      author_id, title, region, category, authority, description, source, evidence, status, version
    )
    values (
      admin_id,
      rec.title,
      rec.region,
      rec.category,
      rec.authority,
      rec.description,
      rec.source,
      'Published from verified official source import (' || coalesce(rec.jurisdiction, rec.region) || '). Official guidance linked; attach an interactive rulepack when ready.',
      'published',
      1
    )
    returning id into new_id;

    insert into public.workspace_live_programs (
      id, title, region, category, authority, description, source
    )
    values (
      new_id,
      rec.title,
      rec.region,
      rec.category,
      rec.authority,
      rec.description,
      rec.source
    );

    update public.workspace_imports
    set proposal_id = new_id
    where source = rec.source;

    insert into public.workspace_events (proposal_id, actor_id, action, note)
    values (
      new_id,
      admin_id,
      'publish',
      'Bulk-published clean official program from workspace_imports.'
    );

    published_count := published_count + 1;
  end loop;

  raise notice 'Published: %, skipped statistical/noise: %, skipped already live: %',
    published_count, skipped_noise, skipped_existing;
end $$;

commit;

-- Preview what is now live by region:
select region, count(*) as live_programs
from public.workspace_live_programs
group by region
order by live_programs desc, region asc;
