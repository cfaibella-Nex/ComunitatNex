// api/events.js — GET públic del llistat d'events
import { json, methodNotAllowed } from './_lib/http.js';
import { hasSupabase, supabase } from './_lib/supabase.js';
import { cobramentEvent } from './_lib/stripe.js';

/* Dates concretes (ex. 1r i 3r dijous de mes): la llista de dies és
   sessions_afegides − sessions_tretes. A la web surt com una activitat d'un
   sol dia amb la data de la PROPERA sessió (targetes, agenda i carret no
   canvien); `sessions` porta els dies que queden per al calendari i
   `etiqueta_dates` el text "1r i 3r dijous de mes". */
/* Avui a Barcelona (el servidor va en UTC) */
const avuiISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
export function diesDates(ev) {
  const tretes = new Set(Array.isArray(ev.sessions_tretes) ? ev.sessions_tretes : []);
  return [...new Set((Array.isArray(ev.sessions_afegides) ? ev.sessions_afegides : []).map(d => String(d).slice(0, 10)))]
    .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !tretes.has(d)).sort();
}
function datesConcretes(ev) {
  if (ev.recurrencia !== 'dates') return {};
  const dies = diesDates(ev);
  if (!dies.length) return {};
  const hui = avuiISO();
  const futurs = dies.filter(d => d >= hui);
  return {
    data: futurs[0] || dies[dies.length - 1],
    sessions: futurs,
    etiqueta_dates: ev.data_label || null,
    data_label: null
  };
}

/* Propera sessió (mateixa regla que NX.properaSessio a la web) */
function properaSessio(ev, dc) {
  if (dc.data) return String(dc.data).slice(0, 10);
  if (ev.recurrencia !== 'setmanal' || !ev.data) return ev.data ? String(ev.data).slice(0, 10) : '';
  const tretes = new Set(Array.isArray(ev.sessions_tretes) ? ev.sessions_tretes : []);
  const inici = String(ev.data).slice(0, 10), hui = avuiISO();
  const d = new Date((inici > hui ? inici : hui) + 'T12:00:00Z');
  const dow = new Date(inici + 'T12:00:00Z').getUTCDay();
  for (let i = 0; i < 70; i++) {
    const iso = d.toISOString().slice(0, 10);
    if (d.getUTCDay() === dow && !tretes.has(iso)) return iso;
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return inici;
}

/* Edicions (sql/34): si la propera sessió té edició pròpia, la web en mostra
   el nom ("Una cadira més · Especial Nadal"), l'hora, el cartell i la foto.
   L'històric (edicions passades i assistents) és només del panell. */
function ambEdicio(ev, dc) {
  const { edicions, assistents_sessio, ...net } = ev;
  const data = properaSessio(ev, dc);
  const ed = edicions && data ? edicions[data] : null;
  if (!ed) return net;
  const titol = ed.nom && typeof ev.titol === 'object'
    ? Object.fromEntries(Object.entries(ev.titol).map(([k, v]) => [k, `${v} · ${ed.nom[k] || ed.nom.ca || ''}`.replace(/ · $/, '')]))
    : ev.titol;
  return {
    ...net, titol,
    ...(ed.hora ? { hora: ed.hora } : {}),
    ...(ed.cartell ? { cartell: ed.cartell } : {}),
    ...(ed.imatge || ed.cartell ? { imatge: ed.imatge || ed.cartell } : {}),
    edicio: { data, nom: ed.nom || null }
  };
}

/* ── Històric públic ("Ja celebrades" a l'Agenda) ──────────────
   GET /api/events?historic=1 → { xifres, items }
   · Tallers fets: arxivats que van començar i tallers d'un sol dia ja passats.
   · Activitats i esdeveniments: cada sessió passada (amb la seva edició, sql/34).
   · Xifres: tallers començats (fets i en marxa), activitats celebrades i participants (persones diferents
     amb alguna assistència marcada + comptadors de les activitats obertes).
   Sense cap dada personal: només recomptes. Les còpies (mateix títol i lloc)
   compten una vegada. */
const normal = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const ca = o => (o && typeof o === 'object' ? (o.ca || o.es || '') : String(o || ''));

async function totes(sb, taula, cols, filtre) {
  const out = [];
  for (let des = 0; ; des += 1000) {
    let q = sb.from(taula).select(cols).range(des, des + 999);
    if (filtre) q = filtre(q);
    const { data, error } = await q;
    if (error) throw error;
    out.push(...(data || []));
    if (!data || data.length < 1000) return out;
  }
}

async function historic(sb) {
  const hui = avuiISO();
  const [events, reserves, assist] = await Promise.all([
    totes(sb, 'events', 'id,titol,entitat,tipo,estat,recurrencia,data,imatge,cartell,sessions_afegides,sessions_tretes,edicions,assistents_sessio'),
    totes(sb, 'reserves', 'id,event_id,nom,telefon,esborrat_at'),
    totes(sb, 'assistencia', 'reserva_id,data', q => q.eq('present', true))
  ]);
  const resById = new Map(reserves.map(r => [r.id, r]));
  const ultimaAssist = new Map();      // event_id → darrer dia amb algú present
  const persones = new Set();
  for (const a of assist) {
    const r = resById.get(a.reserva_id);
    if (!r) continue;
    const d = String(a.data).slice(0, 10);
    if (d > (ultimaAssist.get(r.event_id) || '')) ultimaAssist.set(r.event_id, d);
    const tel = String(r.telefon || '').replace(/\D/g, '');
    persones.add(r.esborrat_at || !tel ? 'id:' + r.id : normal(r.nom) + '|' + tel);
  }

  const items = [];
  const vistos = new Set();
  const tallersEnMarxa = new Set();   // comptador: tots els tallers començats (fets i en marxa)
  let assistentsObertes = 0;
  for (const ev of events) {
    if (ev.estat === 'proximament' || !ev.data) continue;
    const inici = String(ev.data).slice(0, 10);
    const clau = normal(ca(ev.titol)) + '|' + normal(ca(ev.entitat));
    if (ev.tipo === 'taller') {
      if (inici <= hui) tallersEnMarxa.add(clau);
      const puntual = !['setmanal', 'dates'].includes(ev.recurrencia);
      const fet = ev.estat === 'arxivat' ? inici <= hui : (puntual && inici < hui);
      if (!fet) continue;
      const fins = ultimaAssist.get(ev.id) || (puntual ? inici : null);
      const k = 't|' + clau;
      const previ = items.find(x => x._k === k);
      if (previ) { if ((fins || inici) > (previ.fins || previ.des)) Object.assign(previ, { fins, des: previ.des < inici ? previ.des : inici }); continue; }
      items.push({ _k: k, tipus: 'taller', titol: ev.titol, entitat: ev.entitat, imatge: ev.imatge || ev.cartell || null,
                   cartell: ev.cartell || null, des: inici, fins });
      continue;
    }
    if (!['mensual', 'esdeveniment'].includes(ev.tipo)) continue;
    const eds = ev.edicions || {};
    const cmp = ev.assistents_sessio || {};
    const dies = new Set([...Object.keys(eds), ...Object.keys(cmp)]);
    if (ev.recurrencia === 'dates') diesDates(ev).forEach(d => dies.add(d));
    else if (ev.recurrencia !== 'setmanal') dies.add(inici);
    for (const d of [...dies].filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x) && x < hui)) {
      const k = 'a|' + clau + '|' + d;
      if (vistos.has(k)) continue;
      vistos.add(k);
      assistentsObertes += Number(cmp[d]?.n) || 0;
      const ed = eds[d] || {};
      const titol = ed.nom && typeof ev.titol === 'object'
        ? Object.fromEntries(Object.entries(ev.titol).map(([l, v]) => [l, `${v} · ${ed.nom[l] || ed.nom.ca || ''}`]))
        : ev.titol;
      items.push({ _k: k, tipus: ev.tipo === 'esdeveniment' ? 'esdeveniment' : 'activitat', titol, entitat: ev.entitat,
                   imatge: ed.imatge || ed.cartell || ev.imatge || ev.cartell || null, cartell: ed.cartell || ev.cartell || null,
                   des: d, fins: d });
    }
  }
  items.sort((a, b) => (b.fins || b.des).localeCompare(a.fins || a.des));
  const n = t => items.filter(x => x.tipus === t).length;
  return {
    xifres: { tallers: tallersEnMarxa.size, activitats: n('activitat') + n('esdeveniment'), participants: persones.size + assistentsObertes },
    items: items.map(({ _k, ...x }) => x)
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);

  if (new URL(req.url, 'http://x').searchParams.get('historic')) {
    if (!hasSupabase()) return json(res, 503, { error: 'Supabase no configurat', items: [] });
    try {
      const out = await historic(supabase());
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600');
      return res.status(200).send(JSON.stringify(out));
    } catch (err) {
      console.error(err);
      return json(res, 500, { error: 'Error consultant l\'històric', items: [] });
    }
  }

  if (!hasSupabase()) {
    // Sense Supabase, el frontend cau a data.js
    return json(res, 503, { error: 'Supabase no configurat', events: [] });
  }

  try {
    const sb = supabase();

    /* Les tres consultes alhora (abans anaven una darrere l'altra) */
    const [evRes, ocRes, otRes] = await Promise.all([
      sb.from('events').select('*').neq('estat', 'arxivat').order('data', { ascending: true }),
      sb.rpc('places_ocupades_totes', { p_hold_min: 60 }),
      sb.rpc('ocupacio_tarifes_totes')        // v10; si no existeix, es continua sense
    ]);
    if (evRes.error) throw evRes.error;
    const events = evRes.data;
    const ocupMap = new Map((ocRes.data || []).map(o => [o.event_id, o.places]));
    const ocupTarifa = new Map();
    if (!otRes.error) {
      for (const o of otRes.data || []) {
        if (!ocupTarifa.has(o.event_id)) ocupTarifa.set(o.event_id, {});
        ocupTarifa.get(o.event_id)[o.tarifa_id] = o.places;
      }
    }

    /* El preu intern (tarifes "a consultar") és només per al panell */
    const senseIntern = llista => Array.isArray(llista)
      ? llista.map(({ preu_intern_cents, ...x }) => x) : llista;

    /* La matrícula (sql/32) és interna: no surt a la web */
    const enriched = (events || []).map(({ matricula_cents, ...ev }) => {
      const dc = datesConcretes(ev);
      return {
      ...ambEdicio(ev, dc),
      ...dc,
      tarifes: senseIntern(ev.tarifes),
      extres: senseIntern(ev.extres),
      reservades: ocupMap.get(ev.id) || 0,
      reservades_tarifa: ocupTarifa.get(ev.id) || {},
      /* Com es cobra de debò ara mateix (depèn de si Stripe està connectat) */
      cobrament: cobramentEvent(ev)
      };
    });

    /* Memòria cau a la CDN de Vercel: 20 s fresc + 60 s mentre es renova.
       Les places que es veuen poden anar fins a 20 s endarrerides, però la
       reserva sempre comprova l'aforament real a la base de dades. */
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=20, stale-while-revalidate=60');
    return res.status(200).send(JSON.stringify({ events: enriched }));
  } catch (err) {
    console.error(err);
    return json(res, 500, { error: 'Error consultant events', events: [] });
  }
}
