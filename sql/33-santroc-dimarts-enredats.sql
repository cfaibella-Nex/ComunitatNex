-- ═══════════════════════════════════════════════════════════════════
-- 33 · Centre Cívic Sant Roc: taller nou "Dimarts Enredats"
--   Espai intergeneracional de jocs de taula · cada dimarts 12:00–13:00
--   Comença el dimarts 15/12/2026 (el 8/12 és festiu) · gratuït · VISIBLE
--   Foto pròpia (IA) + cartell propi de NexSocial. Lloc copiat del taller de mòbil de Sant Roc.
-- Idempotent: es pot executar més d'un cop i no trepitja els canvis del panell.
-- ═══════════════════════════════════════════════════════════════════
begin;
select set_config('app.actor', 'sql-33', true);

insert into comunitat.events (
  id, tipo, titol, descripcio, entitat, ubicacio, mapa_url, data, hora, durada, cupo,
  preu_cents, tipo_iva, imatge, imatge_lloc, cartell, data_label, estat, model, pagament,
  tarifes, extres, recurrencia)
select 'taller-dimarts-enredats-santroc', 'taller',
  '{"ca":"Dimarts Enredats","es":"Martes Enredados"}'::jsonb,
  jsonb_build_object(
    'ca', 'Un espai de jocs, riures i molt més. Cartes, dòmino, jocs de paraules i de taula per passar-ho bé, desconnectar, xerrar i compartir bons moments. Gent gran, joves i famílies del barri a la mateixa taula. No cal saber jugar: t''ensenyem i juguem junts.',
    'es', 'Un espacio de juegos, risas y mucho más. Cartas, dominó, juegos de palabras y de mesa para pasarlo bien, desconectar, charlar y compartir buenos momentos. Gente mayor, jóvenes y familias del barrio en la misma mesa. No hace falta saber jugar: te enseñamos y jugamos juntos.'),
  b.entitat, b.ubicacio, b.mapa_url,
  date '2026-12-15', '12:00', 60, b.cupo, 0, 'exempt',
  '/assets/taller-dimarts-enredats.jpg', b.imatge_lloc, '/assets/cartells/ccstroc-dimarts-enredats.jpg', null,
  'actiu', 'puntual', 'presencial',
  '[{"id":"inscripcio","nom":{"ca":"Inscripció","es":"Inscripción"},"detall":{"ca":"Dimarts 12:00 – 13:00","es":"Martes 12:00 – 13:00"},"preu_mode":"gratuit","preu_cents":0,"places":null,"estat":"disponible"}]'::jsonb,
  '[]'::jsonb, 'setmanal'
from comunitat.events b
where b.id = 'taller-mobil-santroc'
on conflict (id) do nothing;

-- Comprovació (ha de sortir 1 fila, dimarts)
select id, titol->>'ca' as titol, data, to_char(data, 'TMDay') as dia, hora, durada, cupo, estat,
       recurrencia, entitat->>'ca' as centre, imatge, cartell
  from comunitat.events
 where id = 'taller-dimarts-enredats-santroc';

commit;
