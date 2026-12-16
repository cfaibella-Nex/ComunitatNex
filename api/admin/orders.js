// api/admin/orders.js — reserves: llistat, estat, cobraments, link de pagament i llista
//
//   GET   ?event_id=…                 → reserves (+ si Stripe està actiu)
//   GET   ?llista=<event_id>&data=…   → assistència d'aquell dia
//   PATCH { id, status }              → canvi d'estat (com sempre)
//   PATCH { accio: 'pagament', id, import_cents, metode, nota }
//   PATCH { accio: 'anular_pagament', id, motiu }
//   PATCH { accio: 'link', id, import_cents }        → crea link Stripe
//   PATCH { accio: 'assistencia', id, data, present, motiu } → true / false / null; motiu: 'justificada' | 'no_inscrit' (amb present false)
//   GET   ?llista=<event_id>&des=…&fins=…   → assistència d'un període (seguiment)
//   PATCH { accio: 'afegir_persona', event_id, nom, telefon, email, tarifa_id, places, origen, alta, observacions }
//   PATCH { accio: 'editar', id, camps: { nom, telefon, email, observacions, origen, contacte } }
//   PATCH { accio: 'sessio', event_id, data, operacio: 'afegir' | 'treure' }
//   PATCH { accio: 'comptador', event_id, data, n, nota }   → assistents d'una sessió (només tipus Activitat; n null = esborrar) (sql/31)
//   PATCH { accio: 'edicio', event_id, data, edicio: { nom: {ca, es}, hora, cartell, imatge } | null }   → edició d'un dia (Activitat/Esdeveniment) (sql/34)
//   PATCH { accio: 'informada', id, canal: 'telefon' | 'presencial' }   → prova art. 13/14 RGPD
//   PATCH { accio: 'pagament_mes', id, mes: 'AAAA-MM', import_cents, metode, nota }  (metode 'no_correspon' = aquell mes no es cobra, 0 €)
//   PATCH { accio: 'anular_pagament_mes', id, mes, motiu }
//   PATCH { accio: 'matricula', id, import_cents, metode, nota }   (metode 'exempta' = no la paga, 0 €, nota = motiu obligatori) (sql/32)
//   PATCH { accio: 'anular_matricula', id, motiu }
//   PATCH { accio: 'trucada', id, estat: 'pendent' | 'no_contesta' | 'inscrit' | 'no_inscriu' | 'no_assisteix' | 'baixa_voluntaria' }
//   PATCH { accio: 'data_inscripcio', id, data: 'AAAA-MM-DD' | null }   (sql/25)
//   PATCH { accio: 'baixa', id, motiu }             → baixa + esborrat de dades (irreversible)
//   PATCH { accio: 'esborrar_activitat', event_id } → esborrat de totes les inscripcions d'una activitat acabada
//
// Tot passa per RPC: el canvi i el registre d'auditoria (amb qui l'ha
// fet) van a la mateixa transacció.
import { json, readBody, methodNotAllowed } from '../_lib/http.js';
import { supabase, hasSupabase } from '../_lib/supabase.js';
import { autoritzar } from '../_lib/auth.js';
import { modeStripe, stripeActiu, crearLinkPagament, HORES_LINK } from '../_lib/stripe.js';
import { calcularInscripcio, tarifesEvent } from '../_lib/tarifes.js';

const VALID = ['pending','confirmed','waitlist','cancelled','attended','no-show'];
/* Clàusula verbal vigent (sql/24): general per a totes les activitats de NexSocial.
   Es desa a cada inscripció com a prova de quin text se li va llegir. */
const CLAUSULA = 'clausula-v3-2026-11';
const digits = t => String(t || '').replace(/\D/g, '');
const normalNom = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const METODES = ['efectiu','bizum','transferencia','targeta','altres'];
const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

function urlBase(req) {
  const env = (process.env.SITE_URL || '').trim().replace(/\/$/, '');
  if (env) return env;
  return `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
}
const enter = v => Number.isFinite(Number(v)) ? Math.round(Number(v)) : NaN;

export default async function handler(req, res) {
  const a = await autoritzar(req, res, 'reserves');
  if (!a) return;
  const actor = a.actor;
  if (!hasSupabase()) return json(res, 503, { error: 'Supabase no configurat' });

  try {
    const sb = supabase();

    if (req.method === 'GET') {
      /* Assistència de totes les activitats en un període (seguiment "Totes") */
      if (req.query?.assistencia_totes) {
        const des = String(req.query?.des || ''), fins = String(req.query?.fins || '');
        if (!DATA_RE.test(des) || !DATA_RE.test(fins)) return json(res, 400, { error: 'Data no vàlida' });
        const { data: as, error } = await sb.from('assistencia')
          .select('reserva_id, data, present, motiu').gte('data', des).lte('data', fins);
        if (error) throw error;
        return json(res, 200, { assistencia: as || [] });
      }

      const llista = req.query?.llista;
      if (llista) {
        /* Un dia (?data=) o un període (?des=&fins=) */
        const data = String(req.query?.data || '');
        const des = String(req.query?.des || data), fins = String(req.query?.fins || data);
        if (!DATA_RE.test(des) || !DATA_RE.test(fins)) return json(res, 400, { error: 'Data no vàlida' });
        const { data: res1, error } = await sb.from('reserves').select('id').eq('event_id', llista);
        if (error) throw error;
        const ids = (res1 || []).map(r => r.id);
        if (!ids.length) return json(res, 200, { assistencia: [] });
        const { data: as, error: e2 } = await sb.from('assistencia')
          .select('reserva_id, data, present, motiu, actor, updated_at')
          .gte('data', des).lte('data', fins).in('reserva_id', ids);
        if (e2) throw e2;
        return json(res, 200, { assistencia: as || [] });
      }

      const eventId = req.query?.event_id;
      let q = sb.from('reserves').select('*').order('created_at', { ascending: false });
      if (eventId) q = q.eq('event_id', eventId);
      /* Reserves i pagaments mensuals alhora: dues consultes en paral·lel */
      const [{ data, error }, { data: pm, error: pmErr }] = await Promise.all([
        q,
        sb.from('pagaments_mes').select('reserva_id, mes, import_cents, metode, nota, pagat_at, per')
      ]);
      if (error) throw error;
      const pagaments_mes = pmErr ? [] : (pm || []);
      return json(res, 200, { reserves: data || [], pagaments_mes, stripe: modeStripe() });
    }

    if (req.method !== 'PATCH') return methodNotAllowed(res, ['GET', 'PATCH']);

    const body = await readBody(req);
    const { id, accio } = body || {};
    const senseId = ['afegir_persona', 'sessio', 'esborrar_activitat', 'comptador', 'edicio'];
    if (!id && !senseId.includes(accio)) return json(res, 400, { error: 'Falta id' });

    const rpc = async (nom, params) => {
      const { data, error } = await sb.rpc(nom, params);
      if (error) throw error;
      return data;
    };

    switch (accio || 'estat') {
      case 'estat': {
        const { status, motiu } = body;
        if (!VALID.includes(status)) return json(res, 400, { error: 'Status no vàlid' });
        const out = await rpc('canviar_estat_reserva', { p_id: id, p_status: status, p_actor: actor, p_motiu: motiu || null });
        if (!out?.ok) return json(res, 404, { error: 'Reserva no trobada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'pagament': {
        const imp = enter(body.import_cents);
        if (!(imp >= 0) || imp > 1000000) return json(res, 400, { error: 'Import no vàlid' });
        if (!METODES.includes(body.metode)) return json(res, 400, { error: 'Mètode no vàlid' });
        const out = await rpc('admin_registrar_pagament', {
          p_id: id, p_import: imp, p_metode: body.metode, p_actor: actor,
          p_nota: body.nota ? String(body.nota).slice(0, 200) : null
        });
        if (!out?.ok) return json(res, 409, { error: 'No es pot registrar el cobrament d\'aquesta reserva' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'anular_pagament': {
        const out = await rpc('admin_anular_pagament', {
          p_id: id, p_actor: actor, p_motiu: body.motiu ? String(body.motiu).slice(0, 200) : null
        });
        if (!out?.ok) return json(res, 409, { error: 'Aquesta reserva no consta com a pagada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'link': {
        if (!stripeActiu()) return json(res, 409, { error: 'Stripe no està connectat. Mira docs/INSTALLACIO.md (Stripe).' });
        const imp = enter(body.import_cents);
        if (!(imp >= 50) || imp > 1000000) return json(res, 400, { error: 'L\'import mínim amb targeta és 0,50 €' });

        const { data: r, error } = await sb.from('reserves').select('*').eq('id', id).maybeSingle();
        if (error) throw error;
        if (!r) return json(res, 404, { error: 'Reserva no trobada' });
        if (r.payment_status === 'paid') return json(res, 409, { error: 'Aquesta reserva ja està pagada' });
        if (['cancelled', 'waitlist'].includes(r.status)) return json(res, 409, { error: 'La reserva no està activa' });
        const { data: ev, error: e2 } = await sb.from('events').select('id, titol, data').eq('id', r.event_id).maybeSingle();
        if (e2) throw e2;

        const base = urlBase(req);
        const sess = await crearLinkPagament({
          ref: r.id, event: ev || { id: r.event_id }, importCents: imp, lang: r.lang, email: r.email,
          successUrl: `${base}/confirmacio.html?ref=${r.id}&pagament=ok`,
          cancelUrl:  `${base}/confirmacio.html?ref=${r.id}&pagament=ko`
        });
        const caduca = new Date(Date.now() + HORES_LINK * 3600 * 1000).toISOString();
        const out = await rpc('admin_desar_link', {
          p_id: r.id, p_import: imp, p_session: sess.id, p_url: sess.url, p_caduca: caduca, p_actor: actor
        });
        if (!out?.ok) return json(res, 409, { error: 'No s\'ha pogut desar el link' });
        return json(res, 200, { reserva: out.reserva, url: sess.url, caduca });
      }

      case 'assistencia': {
        const data = String(body.data || '');
        if (!DATA_RE.test(data)) return json(res, 400, { error: 'Data no vàlida' });
        const present = body.present === true ? true : body.present === false ? false : null;
        /* Falta justificada o encara no inscrit/a: compten com a "no ha vingut"
           però no al % (SQL 19). Sense SQL 19, només true/false/null. */
        const motiu = ['justificada', 'no_inscrit'].includes(body.motiu) ? body.motiu : null;
        const out = await rpc('admin_marcar_assistencia', { p_reserva: id, p_data: data, p_present: motiu ? false : present, p_actor: actor,
          ...(motiu ? { p_motiu: motiu } : {}) });
        if (!out?.ok) return json(res, 409, { error: out?.error === 'reserva_no_activa' ? 'La reserva no està activa' : 'Reserva no trobada' });
        return json(res, 200, { ok: true });
      }

      case 'afegir_persona': {
        const { data: ev, error } = await sb.from('events').select('*').eq('id', String(body.event_id || '')).maybeSingle();
        if (error) throw error;
        if (!ev) return json(res, 404, { error: 'Activitat no trobada' });
        const nom = String(body.nom || '').trim().slice(0, 120);
        if (nom.length < 2) return json(res, 400, { error: 'Falta el nom' });
        const telefon = String(body.telefon || '').replace(/[\s\-()]/g, '').slice(0, 20);
        if (telefon && !/^\+?\d{9,15}$/.test(telefon)) return json(res, 400, { error: 'Telèfon no vàlid' });
        const email = body.email ? String(body.email).trim().slice(0, 160) : null;
        /* "llista_centre" no és un origen de la inscripció sinó un canal
           d'informació: la persona s'ha apuntat al centre i ens ho passen */
        const deLlista = body.origen === 'llista_centre';
        const origen = deLlista ? 'presencial'
          : ['telefon', 'presencial', 'web', 'altres'].includes(body.origen) ? body.origen : 'telefon';
        /* Persona que ja té la clàusula general (v3) llegida en una altra
           inscripció: no cal tornar-la a llegir. La prova és la de l'original
           (mateixa data, persona i versió), no la d'avui. */
        let infoRef = null;
        if (body.informada_ref && !deLlista) {
          const { data: src, error: e2 } = await sb.from('reserves')
            .select('id, nom, telefon, informada_at, informada_per, info_canal, info_versio, esborrat_at')
            .eq('id', String(body.informada_ref)).maybeSingle();
          if (e2) throw e2;
          const mateixa = src && (digits(src.telefon) ? digits(src.telefon) === digits(telefon) : normalNom(src.nom) === normalNom(nom));
          if (!src || src.esborrat_at || !src.informada_at || src.info_versio !== CLAUSULA || !mateixa) {
            return json(res, 400, { error: "No consta que aquesta persona tingui llegida la clàusula vigent. Llegeix-la-hi i marca la casella." });
          }
          infoRef = src;
        }
        /* Art. 13 RGPD: si ens dona les dades directament (telèfon, en
           persona), se li ha d'haver llegit la clàusula. Obligatori. */
        if (!deLlista && body.informada !== true && !infoRef) {
          return json(res, 400, { error: "Marca que li has llegit la clàusula de protecció de dades (és obligatori quan s'apunta per telèfon o en persona)." });
        }
        const tarifa = String(body.tarifa_id || tarifesEvent(ev)[0].id);
        const places = Math.max(1, Math.min(10, parseInt(body.places, 10) || 1));
        let calc;
        try { calc = calcularInscripcio({ ...ev, tarifes: (ev.tarifes || []).map(t => ({ ...t, estat: 'disponible' })) }, { [tarifa]: places }, {}); }
        catch (e) { return json(res, 400, { error: e.message }); }

        const ref = () => { const c = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = 'NX-'; for (let i = 0; i < 6; i++) s += c[Math.floor(Math.random() * c.length)]; return s; };
        let out;
        for (let i = 0; i < 5; i++) {
          out = await rpc('admin_afegir_persona', {
            p_ref: ref(), p_event_id: ev.id, p_nom: nom, p_telefon: telefon, p_email: email,
            p_linies: calc.detall, p_places: calc.places, p_total_cents: calc.totalCents, p_consultar: calc.consultar,
            p_origen: origen, p_alta: body.alta !== false,
            p_observacions: body.observacions ? String(body.observacions).slice(0, 500) : null, p_actor: actor,
            p_contacte: body.contacte ? String(body.contacte).trim().slice(0, 120) : null,
            p_informada: !deLlista && (body.informada === true || !!infoRef),
            p_info_canal: deLlista ? 'llista_centre' : origen,
            p_info_versio: CLAUSULA
          });
          if (out?.error !== 'ref_collision') break;
        }
        if (!out?.ok) {
          const m = { duplicate: 'Aquesta persona (mateix nom i telèfon) ja està apuntada a aquesta activitat', event_unavailable: 'Activitat no disponible' };
          return json(res, 409, { error: m[out?.error] || 'No s\'ha pogut afegir' });
        }
        /* Data d'inscripció triada a l'alta (si no, la base de dades hi posa avui) */
        if (DATA_RE.test(String(body.data_inscripcio || ''))) {
          const d = await rpc('admin_data_inscripcio', { p_id: out.reserva.id, p_data: body.data_inscripcio, p_actor: actor });
          if (d?.reserva) out.reserva = d.reserva;
        }
        if (infoRef) {
          const { data: r2, error: e3 } = await sb.from('reserves').update({
            informada_at: infoRef.informada_at, informada_per: infoRef.informada_per,
            info_canal: infoRef.info_canal, info_versio: infoRef.info_versio
          }).eq('id', out.reserva.id).select('*').maybeSingle();
          if (e3) throw e3;
          if (r2) out.reserva = r2;
        }
        return json(res, 201, { reserva: out.reserva, espera: out.reserva?.status === 'waitlist' });
      }

      case 'informada': {
        /* Llistes dels centres i altes antigues: l'equip marca que ja li
           ha llegit la clàusula (art. 14 RGPD). Queda qui i quan. No es desfà. */
        const canal = ['telefon', 'presencial'].includes(body.canal) ? body.canal : null;
        const out = await rpc('admin_marcar_informada', { p_id: id, p_actor: actor, p_canal: canal, p_versio: CLAUSULA });
        if (!out?.ok) return json(res, 409, { error: 'Ja constava com a informada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'pagament_mes': {
        const mes = String(body.mes || '');
        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(mes)) return json(res, 400, { error: 'Mes no vàlid' });
        const imp = enter(body.import_cents);
        if (!(imp >= 0) || imp > 1000000) return json(res, 400, { error: 'Import no vàlid' });
        /* 'no_correspon' (SQL 20): aquell mes no s'ha de cobrar; sempre 0 € */
        if (!METODES.includes(body.metode) && body.metode !== 'no_correspon') return json(res, 400, { error: 'Mètode no vàlid' });
        if (body.metode === 'no_correspon' && imp !== 0) return json(res, 400, { error: 'Import no vàlid' });
        const out = await rpc('admin_pagament_mes', { p_reserva: id, p_mes: mes, p_import: imp, p_metode: body.metode,
          p_actor: actor, p_nota: body.nota ? String(body.nota).slice(0, 200) : null });
        if (!out?.ok) return json(res, 409, { error: out?.error === 'ja_pagat' ? 'Aquest mes ja consta com a pagat' : 'No es pot registrar' });
        return json(res, 200, out);
      }

      case 'anular_pagament_mes': {
        const out = await rpc('admin_anular_pagament_mes', { p_reserva: id, p_mes: String(body.mes || ''),
          p_actor: actor, p_motiu: body.motiu ? String(body.motiu).slice(0, 200) : null });
        if (!out?.ok) return json(res, 409, { error: 'Aquest mes no constava com a pagat' });
        return json(res, 200, out);
      }

      case 'matricula': {
        /* Un sol pagament per inscripció, a banda de la quota (sql/32) */
        const exempta = body.metode === 'exempta';
        if (!METODES.includes(body.metode) && !exempta) return json(res, 400, { error: 'Mètode no vàlid' });
        const imp = exempta ? 0 : enter(body.import_cents);
        if (!(imp >= 0) || imp > 100000) return json(res, 400, { error: 'Import no vàlid' });
        const nota = body.nota ? String(body.nota).trim().slice(0, 200) : null;
        if (exempta && !nota) return json(res, 400, { error: "Escriu el motiu de l'exempció" });
        const out = await rpc('admin_matricula', { p_id: id, p_import: imp, p_metode: body.metode, p_actor: actor, p_nota: nota });
        if (!out?.ok) {
          const m = { ja_registrada: 'La matrícula ja consta com a pagada o exempta', reserva_no_activa: 'La inscripció no està activa', falta_motiu: "Escriu el motiu de l'exempció" };
          return json(res, 409, { error: m[out?.error] || 'No es pot registrar la matrícula' });
        }
        return json(res, 200, { reserva: out.reserva });
      }

      case 'anular_matricula': {
        const out = await rpc('admin_anular_matricula', { p_id: id, p_actor: actor,
          p_motiu: body.motiu ? String(body.motiu).slice(0, 200) : null });
        if (!out?.ok) return json(res, 409, { error: 'La matrícula no constava com a registrada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'trucada': {
        /* Seguiment de trucades: pendent · no_contesta · inscrit */
        const out = await rpc('admin_trucada', { p_id: id, p_estat: String(body.estat || ''), p_actor: actor, p_versio: CLAUSULA });
        if (!out?.ok) return json(res, 409, { error: out?.error === 'estat_no_valid' ? 'Estat no vàlid' : 'Reserva no trobada o cancel·lada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'data_inscripcio': {
        const d = body.data == null || body.data === '' ? null : String(body.data);
        if (d !== null && !DATA_RE.test(d)) return json(res, 400, { error: 'Data no vàlida' });
        const out = await rpc('admin_data_inscripcio', { p_id: id, p_data: d, p_actor: actor });
        if (!out?.ok) return json(res, 404, { error: 'Inscripció no trobada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'baixa': {
        /* Baixa + esborrat de dades personals (RGPD). Irreversible. */
        const out = await rpc('admin_baixa_esborrar', { p_id: id, p_actor: actor,
          p_motiu: body.motiu ? String(body.motiu).slice(0, 200) : null });
        if (!out?.ok) return json(res, 409, { error: out?.error === 'ja_esborrada' ? 'Les dades ja estaven esborrades' : 'Reserva no trobada' });
        return json(res, 200, out);
      }

      case 'esborrar_activitat': {
        const out = await rpc('admin_esborrar_activitat', { p_event_id: String(body.event_id || ''), p_actor: actor });
        if (!out?.ok) return json(res, 409, { error: out?.error === 'activitat_no_acabada'
          ? "Només es poden esborrar les dades d'activitats arxivades o ja passades" : 'Activitat no trobada' });
        return json(res, 200, out);
      }

      case 'editar': {
        const c = body.camps || {};
        const camps = {};
        if ('nom' in c) { const n = String(c.nom || '').trim().slice(0, 120); if (n.length < 2) return json(res, 400, { error: 'Nom massa curt' }); camps.nom = n; }
        if ('telefon' in c) {
          const t = String(c.telefon || '').replace(/[\s\-()]/g, '').slice(0, 20);
          if (t && !/^\+?\d{9,15}$/.test(t)) return json(res, 400, { error: 'Telèfon no vàlid' });
          camps.telefon = t;
        }
        if ('email' in c) camps.email = String(c.email || '').trim().slice(0, 160);
        if ('observacions' in c) camps.observacions = String(c.observacions || '').slice(0, 500);
        if ('contacte' in c) camps.contacte = String(c.contacte || '').trim().slice(0, 120);
        if ('origen' in c) { if (!['telefon', 'presencial', 'web', 'altres'].includes(c.origen)) return json(res, 400, { error: 'Origen no vàlid' }); camps.origen = c.origen; }
        const out = await rpc('admin_editar_persona', { p_id: id, p_camps: camps, p_actor: actor });
        if (!out?.ok) return json(res, 404, { error: 'Reserva no trobada' });
        return json(res, 200, { reserva: out.reserva });
      }

      case 'sessio': {
        const data = String(body.data || '');
        if (!DATA_RE.test(data)) return json(res, 400, { error: 'Data no vàlida' });
        if (!['afegir', 'treure'].includes(body.operacio)) return json(res, 400, { error: 'Operació no vàlida' });
        const out = await rpc('admin_sessio', { p_event_id: String(body.event_id || ''), p_data: data, p_accio: body.operacio, p_actor: actor });
        if (!out?.ok) return json(res, 404, { error: 'Activitat no trobada' });
        return json(res, 200, out);
      }

      case 'comptador': {
        const data = String(body.data || '');
        if (!DATA_RE.test(data)) return json(res, 400, { error: 'Data no vàlida' });
        const n = body.n === null || body.n === '' || body.n === undefined ? null : Number(body.n);
        if (n !== null && (!Number.isInteger(n) || n < 0 || n > 9999)) return json(res, 400, { error: 'Número no vàlid' });
        const out = await rpc('admin_comptador', { p_event_id: String(body.event_id || ''), p_data: data, p_n: n,
          p_nota: body.nota ? String(body.nota).slice(0, 200) : null, p_actor: actor });
        if (!out?.ok) return json(res, out?.error === 'not_found' ? 404 : 400, { error:
          out?.error === 'no_es_activitat' ? 'El comptador només és per a activitats i esdeveniments (no tallers)' : 'Activitat no trobada' });
        return json(res, 200, out);
      }

      case 'edicio': {
        const data = String(body.data || '');
        if (!DATA_RE.test(data)) return json(res, 400, { error: 'Data no vàlida' });
        const e = body.edicio || {};
        const txt = v => (v == null ? '' : String(v).trim().slice(0, 80)) || null;
        const propia = v => {
          const c = v == null ? '' : String(v).trim().slice(0, 400);
          if (!c) return null;
          if (!(c.startsWith('/assets/') || /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\//i.test(c))) throw Object.assign(new Error('imatge'), { codi: 'imatge' });
          return c;
        };
        let ed;
        try {
          const nom = { ca: txt(e.nom?.ca), es: txt(e.nom?.es) };
          const hora = txt(e.hora);
          if (hora && !/^\d{2}:\d{2}$/.test(hora)) return json(res, 400, { error: 'Hora no vàlida (HH:MM)' });
          ed = { nom: nom.ca || nom.es ? { ca: nom.ca || nom.es, es: nom.es || nom.ca } : null,
                 hora, cartell: propia(e.cartell), imatge: propia(e.imatge) };
        } catch (err) {
          if (err.codi === 'imatge') return json(res, 400, { error: 'El cartell i la foto han de ser imatges pujades des del panell' });
          throw err;
        }
        const buida = Object.values(ed).every(v => v == null);
        const out = await rpc('admin_edicio', { p_event_id: String(body.event_id || ''), p_data: data,
          p_edicio: buida ? null : ed, p_actor: actor });
        if (!out?.ok) return json(res, out?.error === 'not_found' ? 404 : 400, { error:
          out?.error === 'no_admet_edicions' ? 'Les edicions són per a activitats i esdeveniments (no tallers)' : 'Activitat no trobada' });
        return json(res, 200, out);
      }

      default:
        return json(res, 400, { error: 'Acció no vàlida' });
    }
  } catch (err) {
    console.error(err);
    return json(res, 500, { error: err.message || 'Error' });
  }
}
