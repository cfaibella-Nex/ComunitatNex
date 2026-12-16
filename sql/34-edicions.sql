-- ═══════════════════════════════════════════════════════════════════
-- 34 · Edicions per sessió (activitats i esdeveniments)
--   Cada dia d'una activitat de tipus "Activitat" o "Esdeveniment" pot tenir
--   la seva edició: nom (ex. "Especial Nadal"), hora pròpia, cartell i foto.
--   Es guarda a events.edicions, una entrada per data:
--     { "2026-12-17": { "nom": {"ca":"Especial Nadal","es":"Especial Navidad"},
--                       "hora": "17:00", "cartell": "...", "imatge": "..." } }
--   La web mostra la de la propera sessió; les passades queden com a històric
--   (amb els assistents del comptador) per justificar subvencions.
--   El comptador d'assistents (sql/31) passa a valer també per a Esdeveniments.
--   Dades: "Una cadira més" 19/11 (cartell d'aquell dia) i 17/12 Especial Nadal.
-- Requereix 00–33. Idempotent.
-- ═══════════════════════════════════════════════════════════════════
begin;

alter table comunitat.events
  add column if not exists edicions jsonb not null default '{}'::jsonb;

create or replace function comunitat.admin_edicio(
  p_event_id text,
  p_data     date,
  p_edicio   jsonb,      -- {nom:{ca,es}, hora, cartell, imatge}; null o buit = esborrar l'edició d'aquell dia
  p_actor    text
)
returns jsonb
language plpgsql security definer set search_path = comunitat, public
as $fn$
declare v_ev comunitat.events%rowtype;
        v_ed jsonb := jsonb_strip_nulls(coalesce(p_edicio, '{}'::jsonb));
begin
  perform set_config('app.actor', coalesce(p_actor, 'admin'), true);
  perform set_config('app.motiu', 'edició ' || p_data, true);
  select * into v_ev from comunitat.events where id = p_event_id for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if v_ev.tipo not in ('mensual', 'esdeveniment') then
    return jsonb_build_object('ok', false, 'error', 'no_admet_edicions');
  end if;

  update comunitat.events set edicions = case
      when v_ed = '{}'::jsonb then edicions - p_data::text
      else edicions || jsonb_build_object(p_data::text, v_ed)
    end
  where id = p_event_id
  returning * into v_ev;

  return jsonb_build_object('ok', true, 'edicions', v_ev.edicions);
end $fn$;

revoke execute on function comunitat.admin_edicio(text,date,jsonb,text) from public, anon, authenticated;
grant  execute on function comunitat.admin_edicio(text,date,jsonb,text) to service_role;

-- Comptador d'assistents: també Esdeveniments (abans només Activitat)
create or replace function comunitat.admin_comptador(
  p_event_id text,
  p_data     date,
  p_n        integer,
  p_nota     text,
  p_actor    text
)
returns jsonb
language plpgsql security definer set search_path = comunitat, public
as $fn$
declare v_ev comunitat.events%rowtype;
begin
  if p_n is not null and (p_n < 0 or p_n > 9999) then
    return jsonb_build_object('ok', false, 'error', 'n_no_valid');
  end if;
  perform set_config('app.actor', coalesce(p_actor, 'admin'), true);
  perform set_config('app.motiu', 'assistents ' || p_data || ': ' || coalesce(p_n::text, 'esborrat'), true);
  select * into v_ev from comunitat.events where id = p_event_id for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if v_ev.tipo not in ('mensual', 'esdeveniment') then return jsonb_build_object('ok', false, 'error', 'no_es_activitat'); end if;

  update comunitat.events set assistents_sessio = case
      when p_n is null then assistents_sessio - p_data::text
      else assistents_sessio || jsonb_build_object(p_data::text,
             jsonb_strip_nulls(jsonb_build_object('n', p_n, 'nota', nullif(trim(coalesce(p_nota, '')), ''))))
    end
  where id = p_event_id
  returning * into v_ev;

  return jsonb_build_object('ok', true, 'assistents_sessio', v_ev.assistents_sessio);
end $fn$;

-- Una cadira més: 19/11 (cartell d'aquell dia) · 17/12 Especial Nadal (17:00, cartell i foto nous)
select set_config('app.actor', 'sql-34', true);
update comunitat.events set edicions = edicions
  || jsonb_build_object('2026-11-19', coalesce(edicions->'2026-11-19', '{}'::jsonb)
       || jsonb_build_object('cartell', '/assets/cartells/avv-canyado-cadira-mes-19-11.jpg',
                             'imatge',  coalesce(edicions->'2026-11-19'->>'imatge', imatge, '/assets/taller-cadira-mes.jpg')))
  || jsonb_build_object('2026-12-17', coalesce(edicions->'2026-12-17', '{}'::jsonb)
       || '{"nom":{"ca":"Especial Nadal","es":"Especial Navidad"},"hora":"17:00","cartell":"/assets/cartells/avv-canyado-cadira-mes-nadal.jpg","imatge":"/assets/taller-cadira-mes-nadal.jpg"}'::jsonb)
 where id = 'una-cadira-mes-canyado';

-- Comprovació
select id, titol->>'ca' as titol, hora, jsonb_pretty(edicions) as edicions, assistents_sessio
  from comunitat.events where id = 'una-cadira-mes-canyado';

commit;
