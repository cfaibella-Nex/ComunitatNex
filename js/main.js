/* main.js — Comunitat NexSocial · nucli
   ────────────────────────────────────────
   i18n CA/ES, nav, footer, helpers globals. */

/* ── Traduccions ──────────────────────────────────────────── */
const i18n = {
  ca: {
    'nav.inici':       'Inici',
    'nav.agenda':      'Agenda',
    'nav.reserves':    'Reserves',
    'nav.recursos':    'Recursos',
    'nav.passatemps':  'Passatemps',
    'nav.web':         'NexSocial',

    'hero.title':      'Comunitat NexSocial',
    'hero.tagline':    'Sumem recursos per un Acompanyament Sociovital de proximitat i proactiu.',
    'hero.sub':        'Activitats, trobades i recursos per seguir fent vida.',

    'qb.agenda':       'Agenda',
    'qb.agenda.desc':  'Mira què fem aquest mes',
    'qb.reserves':     'Reserves',
    'qb.reserves.desc':"Apunta't a tallers, activitats i esdeveniments",
    'qb.recursos':     'Recursos',
    'qb.recursos.desc':'Guies, vídeos i passatemps per al dia a dia',

    'agenda.title':    'Agenda',
    'agenda.sub':      'Tot el que farem, mes a mes. Clica una activitat per veure-la i apuntar-te.',
    'agenda.empty':    "De moment no hi ha res programat. Torna aviat!",
    'agenda.mes':      'Aquest mes',
    'agenda.cerca':    'Cerca una activitat',
    'agenda.cerca_ph': 'Per exemple: mòbil, ball, Sant Roc…',
    'agenda.tipus':    "Tipus d'activitat",
    'agenda.tots':     'Totes',
    'agenda.mes_ant':  'Mes anterior',
    'agenda.mes_seg':  'Mes següent',
    'agenda.avui':     'Avui',
    'agenda.cal_buit': 'Aquest mes no hi ha cap activitat amb dia fix.',
    'agenda.sense_dia':'Aquest mes, data per confirmar:',
    'agenda.llista':   'Totes les activitats',
    'agenda.sense_res':'No hi ha cap activitat amb aquests filtres.',
    'agenda.calendari':'Calendari',
    'agenda.set_ant':  'Setmana anterior',
    'agenda.set_seg':  'Setmana següent',
    'agenda.veure_mes':'Veure tot el mes',
    'agenda.veure_setmana':'Veure només aquesta setmana',
    'agenda.cal_buit_set':'Aquesta setmana no hi ha cap activitat amb dia fix.',

    'reserves.title':  'Reserves',
    'reserves.sub':    "Tria una categoria i apunta't a la que t'interessi.",
    'reserves.tab.esdev':    'Esdeveniments',
    'reserves.tab.tallers':  'Tallers',
    'reserves.tab.mensual':  'Activitats',
    'reserves.empty.esdev':  'No hi ha esdeveniments programats ara mateix.',
    'reserves.empty.tallers':'No hi ha tallers oberts a inscripció ara mateix.',
    'reserves.empty.mensual':"No hi ha activitats programades ara mateix.",

    'ev.reservar':     'Reservar plaça',
    'ev.veure':        'Veure detalls',
    'ev.gratis':       'Gratuït',
    'ev.cartell_alt':  'Cartell oficial',
    'ev.carregant':    'Carregant activitats…',
    'lletra.grup':     'Mida de la lletra',
    'lletra.mes':      'Lletra més gran',
    'lletra.menys':    'Lletra més petita',
    'lletra.estat0':   'Mida de lletra normal',
    'lletra.estat1':   'Lletra gran',
    'lletra.estat2':   'Lletra molt gran',
    'ev.mapa_extern':  "S'obre a Google Maps, fora d'aquesta web.",
    'ev.des_de':       'des del',
    'ev.propera':      'propera sessió',
    'ev.cada_setmana': 'cada setmana',
    'filtre.centre':   'Centre',
    'filtre.tots':     'Tots',
    'ev.cartell_veure': 'Veure el cartell',
    'ev.places':       'places disponibles',
    'ev.ultimes':      'Últimes places!',
    'ev.esgotat':      'Inscripcions completes',
    'ev.prox':         'Pròximament',
    'ev.prox_avis':    "Encara no ha començat. Et pots preinscriure i et trucarem abans de l'inici.",
    'ev.preinscriure': "Preinscriure'm",
    'form.enviar_prox': 'Confirmar la preinscripció',
    'ev.espera':       "Llista d'espera",
    'ev.espera_avis':  "Pots apuntar-te a la llista d'espera i et trucarem si s'allibera alguna plaça.",
    'form.espera':     "Apuntar-me a la llista d'espera",
    'ev.data':         'Data',
    'ev.hora':         'Hora',
    'ev.lloc':         'Lloc',
    'ev.entitat':      'Organitza',
    'ev.durada':       'Durada',
    'ev.preu':         'Preu',
    'ev.desc':         'Descripció',
    'ev.como_llegar':  'Com arribar-hi',
    'ev.abrir_mapa':   'Obrir a Google Maps',
    'ev.tornar':       '← Tornar',
    'ev.no_trobat':    "No hem trobat aquesta activitat.",

    'form.title':      'Reservar plaça',
    'form.sub':        "Només et cal el nom i el telèfon. Res de comptes ni contrasenyes.",
    'form.step1':      "Tria el nombre de places i continua.",
    'form.continuar':  'Continuar',
    'form.nom':        'Nom i cognoms',
    'form.tel':        'Telèfon',
    'form.email':      "Correu (opcional)",
    'form.email_ck':   "Correu electrònic",
    'form.places':     'Nombre de places',
    'form.places_single': 'plaça',
    'form.notes':      'Vols dir-nos alguna cosa? (opcional)',
    'form.legal':      'Consulta la <a href="/legal.html#privacitat" style="color:var(--forest)">política de privacitat</a>.',
    'form.enviar':     'Confirmar la reserva',
    'form.enviant':    'Enviant…',
    'form.total':      'Total:',
    'form.error':      "Hi ha algun camp sense omplir. Revisa'l, si us plau.",
    'form.error_tel':  "El telèfon ha de ser vàlid (9 xifres).",
    'form.error_srv':  "No hem pogut enviar la reserva. Torna a provar-ho o truca'ns.",
    'form.waitlist':   "No quedaven places lliures. T'hem apuntat a la llista d'espera i et trucarem si se n'allibera alguna.",
    'form.duplicat':   "Ja consta una reserva amb aquest telefon per a aquesta activitat. Truca'ns si la vols modificar.",
    'form.massa':      "Hem rebut massa sol.licituds seguides. Truca'ns i t'apuntem nosaltres.",

    'phone.text':      "Prefereixes reservar per telèfon? Truca'ns:",
    'phone.hours':     'De dilluns a divendres, 10 a 18h',

    'conf.title':      'Reserva confirmada!',
    'conf.desc':       "Ja t'hem apuntat. Rebràs una trucada nostra per confirmar la plaça.",
    'conf.ref':        'Número de reserva:',
    'conf.back':       "Tornar a l'agenda",

    'checkout.title':    'Les teves dades',
    'checkout.eyebrow':  'COMPLETA LA RESERVA',
    'checkout.back':     '← Tornar al detall',
    'checkout.resum':    'Resum de la reserva',
    'checkout.pay_card': 'Pagar amb targeta',
    'checkout.reserve_wa': 'Reservar per WhatsApp',
    'checkout.stripe_soon': "El pagament amb targeta estarà disponible molt aviat. Mentrestant, completa la reserva per WhatsApp i te la confirmarem al moment.",
    'checkout.legal_note': "Et trucarem per confirmar la plaça.",
    'checkout.expired':  "La selecció ha caducat. Torna a triar les places.",

    'recursos.title':  'Recursos i consells',
    'recursos.sub':    "Guies senzilles, vídeos i idees per al dia a dia. Si necessites ajuda, truca'ns.",
    'recursos.pas':    'Passatemps',
    'recursos.pas.sub':'Jocs per activar la ment. Aviat en tindrem molts més!',
    'recursos.pas.soon':'Estem preparant aquesta secció. Aviat trobaràs jocs de memòria, buscar les diferències, sopa de lletres i altres passatemps pensats per divertir-se i mantenir la ment desperta.',

    'pas.intro':       'Marca les respostes amb el ratolí o el dit. Quan vulguis comprovar-ho, obre «Veure la solució». No hi ha temps límit ni puntuació: fes-ho al teu ritme.',
    'pas.print':       'També pots imprimir aquesta pàgina i fer els passatemps amb bolígraf, com una fitxa de paper.',
    'pas.sol':         'Veure la solució',
    'pas.more':        'Anirem afegint més passatemps cada mes. Si tens una idea o un refrany que t\'agradaria veure aquí, digues-nos-ho per WhatsApp!',
    'pas.level.suau':  'Suau',
    'pas.level.mitja': 'Una mica més',
    'pas.level.repte': 'Repte',
    'pas.cat.paraules':'Paraules i llenguatge',
    'pas.cat.atencio': 'Atenció i observació',
    'pas.cat.numeros': 'Números i lògica',
    'pas.cat.records': 'Records i cultura',
    'pas.cat.vida':    'Vida quotidiana',
    'pas.h1':          'Passatemps',
    'pas.h1sub':       'Jocs per passar una bona estona i mantenir la ment desperta. Sense presses ni puntuacions.',
    'pas.how1':        'Toca les respostes amb el dit o el ratolí.',
    'pas.how2':        'Quan vulguis, obre «Veure la solució».',
    'pas.how3':        'També pots imprimir-ho i fer-ho amb bolígraf.',
    'pas.printbtn':    'Imprimir aquests passatemps',
    'pas.cat.difs':    'Busca les diferències',
    'pas.cat.sopa':    'Sopa de lletres',
    'pas.eyebrow':     'Jocs per a la ment',
    'pas.avui':        "El repte d'avui",
    'pas.avui_sub':    "Cada dia en surt un de diferent. T'hi atreveixes?",
    'pas.tots':        'Tots',
    'pas.filtre':      'Tria una categoria',
    'pas.n_jocs':      'passatemps',
    'pas.n_cats':      'categories',
    'pas.n_print':     'per imprimir',
    'pas.solucions':   'Solucions',
    'pas.print_peu':   'Més passatemps a comunitat.nexsocial.org/passatemps',
    'pas.curt.paraules':'Paraules',
    'pas.curt.atencio':'Atenció',
    'pas.curt.difs':   'Diferències',
    'pas.curt.sopa':   'Sopa de lletres',
    'pas.curt.numeros':'Números',
    'pas.curt.records':'Records',
    'pas.curt.vida':   'Dia a dia',
    'pas.dif.q':       'Aquestes dues fotos de la platja de Badalona tenen 5 diferències. Les trobes totes?',
    'pas.dif.a':       'Foto 1',
    'pas.dif.b':       'Foto 2 (amb 5 canvis)',
    'pas.dif.sol':     'Les 5 diferències són: 1) el para-sol de la dreta canvia la combinació de colors, 2) apareix un cubell vermell al costat de la dona asseguda a la tovallola, 3) falta un dels banyistes que hi havia a l\'aigua, a l\'esquerra, 4) apareix una gavina sobre la sorra, prop de les roques, i 5) hi ha una tovallola blava penjada de la barana del pantalà, prop de l\'estructura blava.',
    'pas.sopa.q':      'Troba aquestes 5 paraules amagades: MAR · SOL · PA · CASA · FLOR',
    'pas.sopa.sol':    'MAR és a la primera fila. SOL a la segona fila (dreta). CASA a la tercera fila. PA a la columna esquerra i també a la segona columna. FLOR a l\'última fila.',
    'recursos.pas.promo':'Jocs per activar la ment, fets a mida. Troba l\'intrús, refranys, sopa de lletres i molt més.',
    'recursos.pas.cta': 'Anar als passatemps →',

    'pas.p1.q':   'Quina paraula no pertany al grup?',
    'pas.p1.a':   'Poma', 'pas.p1.b': 'Pera', 'pas.p1.c': 'Plàtan', 'pas.p1.d': 'Cadira',
    'pas.p1.sol': 'La resposta és «Cadira»: les altres tres són fruites.',

    'pas.p2.q':   'Quina paraula no pertany al grup?',
    'pas.p2.a':   'Badalona', 'pas.p2.b': 'Barcelona', 'pas.p2.c': 'Girona', 'pas.p2.d': 'Guitarra',
    'pas.p2.sol': 'La resposta és «Guitarra»: les altres tres són ciutats catalanes.',

    'pas.p3.q':   'Com acaba aquest refrany? «Qui matina...»',
    'pas.p3.a':   'fa forat', 'pas.p3.b': 'fa el cafè', 'pas.p3.c': 'Déu l\'ajuda',
    'pas.p3.sol': 'La resposta és «Déu l\'ajuda»: qui es lleva d\'hora té més bona sort.',

    'pas.p4.q':   'Com acaba aquest refrany? «A poc a poc...»',
    'pas.p4.a':   'i bona lletra', 'pas.p4.b': 'i sempre tard', 'pas.p4.c': 'i mai arribes',
    'pas.p4.sol': 'La resposta és «i bona lletra»: fer les coses amb calma surten millor.',

    'pas.p5.q':   'Marca totes les paraules relacionades amb el mar',
    'pas.p5.a':   'Onada', 'pas.p5.b': 'Vaixell', 'pas.p5.c': 'Cadira', 'pas.p5.d': 'Platja', 'pas.p5.e': 'Forn', 'pas.p5.f': 'Peix',
    'pas.p5.sol': 'Onada, Vaixell, Platja i Peix són del mar. Cadira i Forn no hi tenen relació.',

    'pas.p6.q':   'Marca les paraules que comencen per la lletra M',
    'pas.p6.a':   'Mar', 'pas.p6.b': 'Taula', 'pas.p6.c': 'Muntanya', 'pas.p6.d': 'Cotxe', 'pas.p6.e': 'Meló', 'pas.p6.f': 'Porta',
    'pas.p6.sol': 'Mar, Muntanya i Meló comencen per M.',

    'pas.p7.q':   'Completa la sèrie: 2, 4, 6, 8, ...?',
    'pas.p7.sol': 'La resposta és 10: els números van de 2 en 2.',

    'pas.p8.q':   'Compres pa (1,20 €) i llet (0,95 €). Quant pagues en total?',
    'pas.p8.sol': 'La resposta és 2,15 €.',

    'pas.p9.q':   'Quina d\'aquestes cançons és de Joan Manuel Serrat?',
    'pas.p9.a':   'Paraules d\'amor', 'pas.p9.b': 'Made in Spain', 'pas.p9.c': 'La Barcelona',
    'pas.p9.sol': 'La resposta és «Paraules d\'amor».',

    'pas.p10.q':   'Quin d\'aquests balls és tradicional català?',
    'pas.p10.a':   'Sardana', 'pas.p10.b': 'Tango', 'pas.p10.c': 'Vals',
    'pas.p10.sol': 'La resposta és «Sardana».',

    'pas.p11.q':   'Marca el que necessites per fer una truita de patates',
    'pas.p11.a':   'Ous', 'pas.p11.b': 'Patates', 'pas.p11.c': 'Oli', 'pas.p11.d': 'Sabó', 'pas.p11.e': 'Sal', 'pas.p11.f': 'Cotxe',
    'pas.p11.sol': 'Ous, Patates, Oli i Sal. El Sabó i el Cotxe no hi tenen res a veure.',

    'pas.p12.q':   'Quin d\'aquests passos fas primer quan et lleves al matí?',
    'pas.p12.a':   'Rentar-se la cara', 'pas.p12.b': 'Sortir de casa', 'pas.p12.c': 'Dinar',
    'pas.p12.sol': 'La resposta és «Rentar-se la cara».',

    'footer.desc':     'Sumem recursos per un Acompanyament Sociovital de proximitat i proactiu. Un projecte de NexSocial SCCL a Badalona.',
    'footer.enllaços': 'Enllaços',
    'footer.contacte': 'Contacte',
    'footer.privacy':  'Privacitat',
    'footer.avis':     'Avís legal',
    'footer.cookies':  'Cookies',
    'footer.legal':    'Avís legal',
    'footer.accessibilitat': 'Accessibilitat',
    'footer.copy':     '© 2026 NexSocial SCCL · NIF F-27641133 · Badalona',
    'footer.nx':       '<span class="nx-credit__part">Disseny i desenvolupament web per <a href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener">Nexmetis Tech</a></span> <span class="nx-credit__sep" aria-hidden="true">·</span> <span class="nx-credit__part">Divisió tecnològica de <a href="https://nexsocial.org/" target="_blank" rel="noopener">NexSocial SCCL</a></span>',
    'footer.ia':       'Fotografies generades amb IA amb finalitat il·lustrativa. No representen persones reals.',
    'footer.inscrits': 'Inscrits en',
    'footer.iniciativa': 'Una iniciativa de',
  },
  es: {
    'nav.inici':       'Inicio',
    'nav.agenda':      'Agenda',
    'nav.reserves':    'Reservas',
    'nav.recursos':    'Recursos',
    'nav.passatemps':  'Pasatiempos',
    'nav.web':         'NexSocial',

    'hero.title':      'Comunitat NexSocial',
    'hero.tagline':    'Sumamos recursos para un Acompañamiento Sociovital de proximidad y proactivo.',
    'hero.sub':        'Actividades, encuentros y recursos para seguir haciendo vida.',

    'qb.agenda':       'Agenda',
    'qb.agenda.desc':  'Mira lo que hacemos este mes',
    'qb.reserves':     'Reservas',
    'qb.reserves.desc':'Apúntate a talleres, actividades y eventos',
    'qb.recursos':     'Recursos',
    'qb.recursos.desc':'Guías, vídeos y pasatiempos para el día a día',

    'agenda.title':    'Agenda',
    'agenda.sub':      'Todo lo que haremos, mes a mes. Haz clic en una actividad para verla y apuntarte.',
    'agenda.empty':    'Por ahora no hay nada programado. ¡Vuelve pronto!',
    'agenda.mes':      'Este mes',
    'agenda.cerca':    'Busca una actividad',
    'agenda.cerca_ph': 'Por ejemplo: móvil, baile, Sant Roc…',
    'agenda.tipus':    'Tipo de actividad',
    'agenda.tots':     'Todas',
    'agenda.mes_ant':  'Mes anterior',
    'agenda.mes_seg':  'Mes siguiente',
    'agenda.avui':     'Hoy',
    'agenda.cal_buit': 'Este mes no hay ninguna actividad con día fijo.',
    'agenda.sense_dia':'Este mes, fecha por confirmar:',
    'agenda.llista':   'Todas las actividades',
    'agenda.sense_res':'No hay ninguna actividad con estos filtros.',
    'agenda.calendari':'Calendario',
    'agenda.set_ant':  'Semana anterior',
    'agenda.set_seg':  'Semana siguiente',
    'agenda.veure_mes':'Ver todo el mes',
    'agenda.veure_setmana':'Ver solo esta semana',
    'agenda.cal_buit_set':'Esta semana no hay ninguna actividad con día fijo.',

    'reserves.title':  'Reservas',
    'reserves.sub':    'Elige una categoría y apúntate a la que te interese.',
    'reserves.tab.esdev':    'Eventos',
    'reserves.tab.tallers':  'Talleres',
    'reserves.tab.mensual':  'Actividades',
    'reserves.empty.esdev':  'No hay eventos programados ahora mismo.',
    'reserves.empty.tallers':'No hay talleres abiertos a inscripción ahora mismo.',
    'reserves.empty.mensual':'No hay actividades programadas ahora mismo.',

    'ev.reservar':     'Reservar plaza',
    'ev.veure':        'Ver detalles',
    'ev.gratis':       'Gratuito',
    'ev.cartell_alt':  'Cartel oficial',
    'ev.carregant':    'Cargando actividades…',
    'lletra.grup':     'Tamaño de la letra',
    'lletra.mes':      'Letra más grande',
    'lletra.menys':    'Letra más pequeña',
    'lletra.estat0':   'Tamaño de letra normal',
    'lletra.estat1':   'Letra grande',
    'lletra.estat2':   'Letra muy grande',
    'ev.mapa_extern':  'Se abre en Google Maps, fuera de esta web.',
    'ev.des_de':       'desde el',
    'ev.propera':      'próxima sesión',
    'ev.cada_setmana': 'cada semana',
    'filtre.centre':   'Centro',
    'filtre.tots':     'Todos',
    'ev.cartell_veure': 'Ver el cartel',
    'ev.places':       'plazas disponibles',
    'ev.ultimes':      '¡Últimas plazas!',
    'ev.esgotat':      'Inscripciones completas',
    'ev.prox':         'Próximamente',
    'ev.prox_avis':    'Todavía no ha empezado. Puedes preinscribirte y te llamaremos antes del inicio.',
    'ev.preinscriure': 'Preinscribirme',
    'form.enviar_prox': 'Confirmar la preinscripción',
    'ev.espera':       'Lista de espera',
    'ev.espera_avis':  'Puedes apuntarte a la lista de espera y te llamaremos si se libera alguna plaza.',
    'form.espera':     'Apuntarme a la lista de espera',
    'ev.data':         'Fecha',
    'ev.hora':         'Hora',
    'ev.lloc':         'Lugar',
    'ev.entitat':      'Organiza',
    'ev.durada':       'Duración',
    'ev.preu':         'Precio',
    'ev.desc':         'Descripción',
    'ev.como_llegar':  'Cómo llegar',
    'ev.abrir_mapa':   'Abrir en Google Maps',
    'ev.tornar':       '← Volver',
    'ev.no_trobat':    'No hemos encontrado esta actividad.',

    'form.title':      'Reservar plaza',
    'form.sub':        'Solo necesitas el nombre y el teléfono. Nada de cuentas ni contraseñas.',
    'form.step1':      'Elige el número de plazas y continúa.',
    'form.continuar':  'Continuar',
    'form.nom':        'Nombre y apellidos',
    'form.tel':        'Teléfono',
    'form.email':      'Correo (opcional)',
    'form.email_ck':   'Correo electrónico',
    'form.places':     'Número de plazas',
    'form.places_single': 'plaza',
    'form.notes':      '¿Quieres decirnos algo? (opcional)',
    'form.legal':      'Consulta la <a href="/legal.html#privacitat" style="color:var(--forest)">política de privacidad</a>.',
    'form.enviar':     'Confirmar la reserva',
    'form.enviant':    'Enviando…',
    'form.total':      'Total:',
    'form.error':      'Hay algún campo sin rellenar. Revísalo, por favor.',
    'form.error_tel':  'El teléfono debe ser válido (9 cifras).',
    'form.error_srv':  'No hemos podido enviar la reserva. Vuelve a intentarlo o llámanos.',
    'form.waitlist':   'No quedaban plazas libres. Te hemos apuntado a la lista de espera y te llamaremos si se libera alguna.',
    'form.duplicat':   'Ya consta una reserva con este teléfono para esta actividad. Llámanos si quieres modificarla.',
    'form.massa':      'Hemos recibido demasiadas solicitudes seguidas. Llámanos y te apuntamos nosotros.',

    'phone.text':      '¿Prefieres reservar por teléfono? Llámanos:',
    'phone.hours':     'De lunes a viernes, 10 a 18h',

    'conf.title':      '¡Reserva confirmada!',
    'conf.desc':       'Ya te hemos apuntado. Recibirás una llamada nuestra para confirmar la plaza.',
    'conf.ref':        'Número de reserva:',
    'conf.back':       'Volver a la agenda',

    'checkout.title':    'Tus datos',
    'checkout.eyebrow':  'COMPLETA LA RESERVA',
    'checkout.back':     '← Volver al detalle',
    'checkout.resum':    'Resumen de la reserva',
    'checkout.pay_card': 'Pagar con tarjeta',
    'checkout.reserve_wa': 'Reservar por WhatsApp',
    'checkout.stripe_soon': 'El pago con tarjeta estará disponible muy pronto. Mientras tanto, completa la reserva por WhatsApp y te la confirmamos al momento.',
    'checkout.legal_note': 'Te llamaremos para confirmar la plaza.',
    'checkout.expired':  'La selección ha caducado. Vuelve a elegir las plazas.',

    'recursos.title':  'Recursos y consejos',
    'recursos.sub':    'Guías sencillas, vídeos e ideas para el día a día. Si necesitas ayuda, llámanos.',
    'recursos.pas':    'Pasatiempos',
    'recursos.pas.sub':'Juegos para activar la mente. ¡Pronto tendremos muchos más!',
    'recursos.pas.soon':'Estamos preparando esta sección. Pronto encontrarás juegos de memoria, buscar las diferencias, sopa de letras y otros pasatiempos pensados para divertirse y mantener la mente despierta.',

    'pas.intro':       'Marca las respuestas con el ratón o el dedo. Cuando quieras comprobarlo, abre «Ver la solución». No hay tiempo límite ni puntuación: hazlo a tu ritmo.',
    'pas.print':       'También puedes imprimir esta página y hacer los pasatiempos con bolígrafo, como una ficha de papel.',
    'pas.sol':         'Ver la solución',
    'pas.more':        'Iremos añadiendo más pasatiempos cada mes. Si tienes una idea o un refrán que te gustaría ver aquí, ¡dínoslo por WhatsApp!',
    'pas.level.suau':  'Suave',
    'pas.level.mitja': 'Un poco más',
    'pas.level.repte': 'Reto',
    'pas.cat.paraules':'Palabras y lenguaje',
    'pas.cat.atencio': 'Atención y observación',
    'pas.cat.numeros': 'Números y lógica',
    'pas.cat.records': 'Recuerdos y cultura',
    'pas.cat.vida':    'Vida cotidiana',
    'pas.h1':          'Pasatiempos',
    'pas.h1sub':       'Juegos para pasar un buen rato y mantener la mente despierta. Sin prisas ni puntuaciones.',
    'pas.how1':        'Toca las respuestas con el dedo o el ratón.',
    'pas.how2':        'Cuando quieras, abre «Ver la solución».',
    'pas.how3':        'También puedes imprimirlo y hacerlo con bolígrafo.',
    'pas.printbtn':    'Imprimir estos pasatiempos',
    'pas.cat.difs':    'Busca las diferencias',
    'pas.cat.sopa':    'Sopa de letras',
    'pas.eyebrow':     'Juegos para la mente',
    'pas.avui':        'El reto de hoy',
    'pas.avui_sub':    'Cada día sale uno diferente. ¿Te atreves?',
    'pas.tots':        'Todos',
    'pas.filtre':      'Elige una categoría',
    'pas.n_jocs':      'pasatiempos',
    'pas.n_cats':      'categorías',
    'pas.n_print':     'para imprimir',
    'pas.solucions':   'Soluciones',
    'pas.print_peu':   'Más pasatiempos en comunitat.nexsocial.org/passatemps',
    'pas.curt.paraules':'Palabras',
    'pas.curt.atencio':'Atención',
    'pas.curt.difs':   'Diferencias',
    'pas.curt.sopa':   'Sopa de letras',
    'pas.curt.numeros':'Números',
    'pas.curt.records':'Recuerdos',
    'pas.curt.vida':   'Día a día',
    'pas.dif.q':       'Estas dos fotos de la playa de Badalona tienen 5 diferencias. ¿Las encuentras todas?',
    'pas.dif.a':       'Foto 1',
    'pas.dif.b':       'Foto 2 (con 5 cambios)',
    'pas.dif.sol':     'Las 5 diferencias son: 1) la sombrilla de la derecha cambia la combinación de colores, 2) aparece un cubo rojo junto a la mujer sentada en la toalla, 3) falta uno de los bañistas que había en el agua, a la izquierda, 4) aparece una gaviota sobre la arena, cerca de las rocas, y 5) hay una toalla azul colgada de la barandilla del pantalán, cerca de la estructura azul.',
    'pas.sopa.q':      'Encuentra estas 5 palabras escondidas: MAR · SOL · PA · CASA · FLOR',
    'pas.sopa.sol':    'MAR está en la primera fila. SOL en la segunda fila (derecha). CASA en la tercera fila. PA en la columna izquierda y también en la segunda columna. FLOR en la última fila.',
    'recursos.pas.promo':'Juegos para activar la mente, hechos a medida. Encuentra el intruso, refranes, sopa de letras y mucho más.',
    'recursos.pas.cta': 'Ir a los pasatiempos →',

    'pas.p1.q':   '¿Qué palabra no pertenece al grupo?',
    'pas.p1.a':   'Manzana', 'pas.p1.b': 'Pera', 'pas.p1.c': 'Plátano', 'pas.p1.d': 'Silla',
    'pas.p1.sol': 'La respuesta es «Silla»: las otras tres son frutas.',

    'pas.p2.q':   '¿Qué palabra no pertenece al grupo?',
    'pas.p2.a':   'Badalona', 'pas.p2.b': 'Barcelona', 'pas.p2.c': 'Girona', 'pas.p2.d': 'Guitarra',
    'pas.p2.sol': 'La respuesta es «Guitarra»: las otras tres son ciudades catalanas.',

    'pas.p3.q':   '¿Cómo termina este refrán? «Al que madruga...»',
    'pas.p3.a':   'le pesa el sueño', 'pas.p3.b': 'le gusta el café', 'pas.p3.c': 'Dios le ayuda',
    'pas.p3.sol': 'La respuesta es «Dios le ayuda»: quien se levanta pronto tiene más suerte.',

    'pas.p4.q':   '¿Cómo termina este refrán? «Vísteme despacio...»',
    'pas.p4.a':   'que tengo prisa', 'pas.p4.b': 'que llego tarde', 'pas.p4.c': 'que no llego',
    'pas.p4.sol': 'La respuesta es «que tengo prisa»: hacer las cosas con calma sale mejor.',

    'pas.p5.q':   'Marca todas las palabras relacionadas con el mar',
    'pas.p5.a':   'Ola', 'pas.p5.b': 'Barco', 'pas.p5.c': 'Silla', 'pas.p5.d': 'Playa', 'pas.p5.e': 'Horno', 'pas.p5.f': 'Pez',
    'pas.p5.sol': 'Ola, Barco, Playa y Pez son del mar. Silla y Horno no tienen relación.',

    'pas.p6.q':   'Marca las palabras que empiezan por la letra M',
    'pas.p6.a':   'Mar', 'pas.p6.b': 'Mesa', 'pas.p6.c': 'Montaña', 'pas.p6.d': 'Coche', 'pas.p6.e': 'Melón', 'pas.p6.f': 'Puerta',
    'pas.p6.sol': 'Mar, Montaña y Melón empiezan por M.',

    'pas.p7.q':   'Completa la serie: 2, 4, 6, 8, ...?',
    'pas.p7.sol': 'La respuesta es 10: los números van de 2 en 2.',

    'pas.p8.q':   'Compras pan (1,20 €) y leche (0,95 €). ¿Cuánto pagas en total?',
    'pas.p8.sol': 'La respuesta es 2,15 €.',

    'pas.p9.q':   '¿Cuál de estas canciones es de Joan Manuel Serrat?',
    'pas.p9.a':   'Paraules d\'amor', 'pas.p9.b': 'Made in Spain', 'pas.p9.c': 'La Barcelona',
    'pas.p9.sol': 'La respuesta es «Paraules d\'amor».',

    'pas.p10.q':   '¿Cuál de estos bailes es tradicional catalán?',
    'pas.p10.a':   'Sardana', 'pas.p10.b': 'Tango', 'pas.p10.c': 'Vals',
    'pas.p10.sol': 'La respuesta es «Sardana».',

    'pas.p11.q':   'Marca lo que necesitas para hacer una tortilla de patatas',
    'pas.p11.a':   'Huevos', 'pas.p11.b': 'Patatas', 'pas.p11.c': 'Aceite', 'pas.p11.d': 'Jabón', 'pas.p11.e': 'Sal', 'pas.p11.f': 'Coche',
    'pas.p11.sol': 'Huevos, Patatas, Aceite y Sal. El Jabón y el Coche no tienen nada que ver.',

    'pas.p12.q':   '¿Qué paso haces primero al levantarte por la mañana?',
    'pas.p12.a':   'Lavarse la cara', 'pas.p12.b': 'Salir de casa', 'pas.p12.c': 'Comer',
    'pas.p12.sol': 'La respuesta es «Lavarse la cara».',

    'footer.desc':     'Sumamos recursos para un Acompañamiento Sociovital de proximidad y proactivo. Un proyecto de NexSocial SCCL en Badalona.',
    'footer.enllaços': 'Enlaces',
    'footer.contacte': 'Contacto',
    'footer.privacy':  'Privacidad',
    'footer.avis':     'Aviso legal',
    'footer.cookies':  'Cookies',
    'footer.legal':    'Aviso legal',
    'footer.accessibilitat': 'Accesibilidad',
    'footer.copy':     '© 2026 NexSocial SCCL · NIF F-27641133 · Badalona',
    'footer.nx':       '<span class="nx-credit__part">Diseño y desarrollo web por <a href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener">Nexmetis Tech</a></span> <span class="nx-credit__sep" aria-hidden="true">·</span> <span class="nx-credit__part">División tecnológica de <a href="https://nexsocial.org/" target="_blank" rel="noopener">NexSocial SCCL</a></span>',
    'footer.ia':       'Fotografías generadas con IA con finalidad ilustrativa. No representan a personas reales.',
    'footer.inscrits': 'Inscritos en',
    'footer.iniciativa': 'Una iniciativa de',
  }
};

const MAIN_SITE = 'https://nexsocial.org';
const PHONE = '660 435 871';       
const PHONE_TEL = '660435871';
const WHATSAPP = '34660435871';    

/* ── Getter idioma ────────────────────────────────────────── */
function getLang() {
  return localStorage.getItem('nx-lang') || 'ca';
}
function setLang(lang) {
  if (!['ca', 'es'].includes(lang)) return;
  localStorage.setItem('nx-lang', lang);
  document.documentElement.lang = lang;
  location.reload();
}
function T(key) {
  return (i18n[getLang()] || i18n.ca)[key] || key;
}
function L(obj) {
  if (!obj) return '';
  const lang = getLang();
  return obj[lang] || obj.ca || obj.es || '';
}

/* ── HTML NAV ─────────────────────────────────────────────── */
function buildNav() {
  const lang = getLang();
  const path = location.pathname;
  const isActive = (p) => path === p || path.endsWith(p) ? 'active' : '';
  return `
<nav class="nav" aria-label="Menú principal">
  <div class="nav-inner">
    <a href="/" class="nav-logo" aria-label="Comunitat NexSocial · Inici">
      <img src="/assets/logo-comunitat.png" alt="Comunitat NexSocial" class="nav-logo-img" width="648" height="200">
    </a>
    <div class="nav-links">
      <a class="nav-link ${isActive('/') || isActive('/index.html')}" href="/"${(isActive('/') || isActive('/index.html')) ? ' aria-current="page"' : ''}>${T('nav.inici')}</a>
      <a class="nav-link ${isActive('/agenda.html')}" href="/agenda.html"${isActive('/agenda.html') ? ' aria-current="page"' : ''}>${T('nav.agenda')}</a>
      <a class="nav-link ${isActive('/reserves.html')}" href="/reserves.html"${isActive('/reserves.html') ? ' aria-current="page"' : ''}>${T('nav.reserves')}</a>
      <a class="nav-link ${isActive('/recursos.html')}" href="/recursos.html"${isActive('/recursos.html') ? ' aria-current="page"' : ''}>${T('nav.recursos')}</a>
      <a class="nav-link ${isActive('/passatemps.html')}" href="/passatemps.html"${isActive('/passatemps.html') ? ' aria-current="page"' : ''}>${T('nav.passatemps')}</a>
    </div>
    <div class="lletra-sw" role="group" aria-label="${T('lletra.grup')}">
      <button type="button" class="lletra-btn" data-l="-" aria-label="${T('lletra.menys')}" ${getLletra() === 0 ? 'disabled' : ''}><span class="petita" aria-hidden="true">A−</span></button>
      <button type="button" class="lletra-btn" data-l="+" aria-label="${T('lletra.mes')}" ${getLletra() === LLETRA_MAX ? 'disabled' : ''}><span class="gran" aria-hidden="true">A+</span></button>
      <span id="lletra-estat" class="sr-only" aria-live="polite"></span>
    </div>
    <div class="lang-sw" role="group" aria-label="Idioma">
      <button class="lang-btn ${lang==='ca'?'active':''}" data-lang="ca" aria-label="Català">CA</button>
      <button class="lang-btn ${lang==='es'?'active':''}" data-lang="es" aria-label="Castellano">ES</button>
    </div>
  </div>
</nav>`;
}

/* ── HTML FOOTER ──────────────────────────────────────────── */
function buildFooter() {
  return `
<footer class="footer">
  <div class="footer-inner">
    <div>
      <a class="footer-brand-logo" href="/" aria-label="Comunitat NexSocial · Inici">
        <img src="/assets/logo-comunitat.png" width="648" height="200" alt="Comunitat NexSocial">
      </a>
      <p>${T('footer.desc')}</p>
    </div>
    <div>
      <h2 class="footer-title">${T('footer.enllaços')}</h2>
      <a href="/agenda.html">${T('nav.agenda')}</a>
      <a href="/reserves.html">${T('nav.reserves')}</a>
      <a href="/recursos.html">${T('nav.recursos')}</a>
      <a href="/passatemps.html">${T('nav.passatemps')}</a>
      <a href="${MAIN_SITE}">${T('nav.web')}</a>
    </div>
    <div class="footer-contacte">
      <h2 class="footer-title">${T('footer.contacte')}</h2>
      <a href="tel:${PHONE_TEL}"><span aria-hidden="true">📞</span> ${PHONE}</a>
      <a href="mailto:infonex@nexsocial.org"><span aria-hidden="true">✉️</span> infonex@nexsocial.org</a>
      <a href="/legal.html#avis">${T('footer.avis')}</a>
      <a href="/legal.html#privacitat">${T('footer.privacy')}</a>
      <a href="/legal.html#cookies">${T('footer.cookies')}</a>
      <a href="/accessibilitat.html">${T('footer.accessibilitat')}</a>
    </div>
    <div class="footer-brands">
      <div class="footer-brands-label">${T('footer.inscrits')}</div>
      <a class="footer-brand-link" href="https://salutpublica.gencat.cat/ca/agencia/plans-estrategics/pinsap/accions-eines-projectes-relacionats/actius-salut/cercador-actius-salut/" target="_blank" rel="noopener"
         title="Cercador d'Actius i salut de l'Agència de Salut Pública de Catalunya">
        <img class="is-plate" src="/assets/logos/aqui-si-actius-salut.png" width="416" height="185" loading="lazy"
             alt="Aquí sí! Actius i salut — PINSAP, Generalitat de Catalunya">
      </a>
      <div class="footer-brands-label">${T('footer.iniciativa')}</div>
      <a class="footer-brand-link footer-brand-link--nex" href="${MAIN_SITE}" target="_blank" rel="noopener"
         title="NexSocial SCCL — Cooperativa d'Acompanyament Sociovital">
        <img src="/assets/logo.png" width="636" height="195" loading="lazy"
             alt="NexSocial — Cooperativa d'Acompanyament Sociovital">
      </a>
    </div>
  </div>
  <div class="footer-copy">
    ${T('footer.copy')}
    <span class="footer-ia">${T('footer.ia')}</span>
    <span class="nx-credit">
      <a class="nx-credit__nm" href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="/assets/logos/nexmetis-nm.png" alt="" width="32" height="32" loading="lazy"></a>
      <em class="nx-credit__txt">${T('footer.nx')}</em>
    </span>
  </div>
</footer>`;
}

/* ── HTML BANNER TELÈFON ──────────────────────────────────── */
function phoneBannerHTML() {
  return `
<div class="phone-banner">
  <strong>${T('phone.text')}</strong>
  <a href="tel:${PHONE_TEL}">📞 ${PHONE}</a>
  <div class="muted" style="font-size: var(--fs-sm); margin-top: 4px;">${T('phone.hours')}</div>
</div>`;
}

/* ── Helpers de vista ─────────────────────────────────────── */
function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function formatDate(dateStr, opts = {}) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    const lang = getLang() === 'ca' ? 'ca-ES' : 'es-ES';
    return new Intl.DateTimeFormat(lang, {
      day: 'numeric', month: 'long', year: 'numeric',
      ...opts
    }).format(d);
  } catch { return dateStr; }
}

function formatPrice(cents) {
  if (cents === 0 || cents == null) return T('ev.gratis');
  return (cents / 100).toFixed(2).replace('.', ',') + ' €';
}

function tipoLabel(tipo) {
  const map = {
    mensual: getLang() === 'ca' ? 'Activitat' : 'Actividad',      // tipus intern 'mensual' (no és el model de cobrament)
    taller:  getLang() === 'ca' ? 'Taller' : 'Taller',
    esdeveniment: getLang() === 'ca' ? 'Esdeveniment' : 'Evento'
  };
  return map[tipo] || tipo;
}

function tipoBadgeClass(tipo) {
  return tipo === 'taller' ? 'badge-taller' :
         tipo === 'esdeveniment' ? 'badge-esdev' :
         tipo === 'mensual' ? 'badge-mensual' : '';
}

function placesRestants(ev) {
  const cupo = ev.cupo || 0;
  const reservades = ev.reservades || 0;
  return Math.max(0, cupo - reservades);
}

/* Quantes places queden perquè surti l'avís d'últimes places.
   Un sol lloc: abans estava escrit a mà dins d'agenda.js i només
   s'aplicava a la portada, no a l'agenda. */
const LLINDAR_ULTIMES = 3;

/* 'esgotat' | 'ultimes' | 'lliure'. L'estat manual "esgotat" de
   l'activitat mana sempre sobre el comptatge. */
function estatPlaces(ev, restants) {
  const places = restants === undefined ? placesRestants(ev) : restants;
  if (ev.estat === 'esgotat' || places === 0) return 'esgotat';
  if (places <= LLINDAR_ULTIMES) return 'ultimes';
  return 'lliure';
}

/* ── Quan es fa una activitat ──────────────────────────────
   Setmanal (recurrencia = 'setmanal'): "Cada dimarts · 16:30–17:30",
   calculat del dia de la setmana de la data i de la durada. Continua
   visible encara que la data d'inici hagi passat, fins que s'arxivi.
   La resta: la data (o l'etiqueta, p. ex. "Pròximament"). */
const DIES = {
  ca: { llarg: ['diumenge','dilluns','dimarts','dimecres','dijous','divendres','dissabte'],
        curt:  ['DG','DL','DT','DC','DJ','DV','DS'], cada: 'Cada' },
  es: { llarg: ['domingos','lunes','martes','miércoles','jueves','viernes','sábados'],
        curt:  ['DO','LU','MA','MI','JU','VI','SA'], cada: 'Todos los' }
};
function carregantHTML() {
  return `<div class="carregant" role="status" aria-live="polite"><span class="carregant-punt" aria-hidden="true"></span>${T('ev.carregant')}</div>`;
}
const avuiISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function esSetmanal(ev) { return ev?.recurrencia === 'setmanal' && Boolean(ev?.data); }
function dataLocal(iso) { return new Date(String(iso).slice(0, 10) + 'T12:00:00'); }
function isoDe(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

/* "16:30–17:30" (o només "16:30" si no hi ha durada) */
function franjaHoraria(ev) {
  if (!ev?.hora) return '';
  const [h, m] = String(ev.hora).split(':').map(Number);
  const dur = Number(ev.durada) || 0;
  if (!dur || Number.isNaN(h)) return ev.hora;
  const fi = h * 60 + (m || 0) + dur;
  return `${ev.hora}–${String(Math.floor(fi / 60) % 24).padStart(2, '0')}:${String(fi % 60).padStart(2, '0')}`;
}

/* Propera sessió (ISO). Setmanals: el proper dia de la setmana a partir
   d'avui, saltant les sessions tretes al panell. */
function properaSessio(ev) {
  if (!esSetmanal(ev)) return ev?.data ? String(ev.data).slice(0, 10) : '';
  const tretes = new Set(Array.isArray(ev.sessions_tretes) ? ev.sessions_tretes : []);
  const inici = String(ev.data).slice(0, 10);
  const d = dataLocal(inici > avuiISO() ? inici : avuiISO());
  const dow = dataLocal(inici).getDay();
  for (let i = 0; i < 70; i++) {
    if (d.getDay() === dow && !tretes.has(isoDe(d))) return isoDe(d);
    d.setDate(d.getDate() + 1);
  }
  return inici;
}

/* Es mostra a la web? Puntuals: fins al dia. Setmanals: fins que s'arxiven. */
function visibleWeb(ev) {
  if (!ev || ev.estat === 'arxivat') return false;
  if (esSetmanal(ev)) return true;
  return (ev.data || '') >= avuiISO();
}

/* Text del "quan": "Cada dimarts" · "Pròximament" · "dimarts, 13 d'octubre" */
function quanText(ev, opts = {}) {
  const D = DIES[getLang()] || DIES.ca;
  if (esSetmanal(ev)) {
    const dia = D.llarg[dataLocal(ev.data).getDay()];
    return `${D.cada} ${dia}`;
  }
  /* Dates concretes: "1r i 3r dijous de mes" (i a la fitxa, la propera sessió) */
  if (ev?.etiqueta_dates && L(ev.etiqueta_dates)) {
    return opts.llarg && ev.data
      ? `${L(ev.etiqueta_dates)} · ${T('ev.propera')}: ${formatDate(ev.data, { weekday: 'long', day: 'numeric', month: 'long', year: undefined })}`
      : L(ev.etiqueta_dates);
  }
  if (ev?.data_label && L(ev.data_label)) return L(ev.data_label);
  return formatDate(ev?.data, opts.llarg ? { weekday: 'long' } : {});
}
function diaCurt(ev) {
  const D = DIES[getLang()] || DIES.ca;
  return D.curt[dataLocal(ev.data).getDay()];
}

/* Dues imatges per activitat (com BookingFEB):
   · cartell → cartell oficial del centre cívic: és el que es veu a la web
   · imatge  → la de NexSocial: es veu al final de la reserva
   Sense cartell, la imatge de NexSocial es veu a tot arreu. */
function imatgePublica(ev) {
  /* Primer la foto; el cartell només si no n'hi ha (el cartell es veu en reservar) */
  return ev?.imatge || ev?.cartell || '/assets/placeholder-taller.svg';
}

/* ── Cartell ampliat ──────────────────────────────────────
   A les targetes el cartell es retalla a la mateixa mida que la resta
   d'imatges (es veu la part de dalt: títol i il·lustració). La lupa
   l'obre sencer, a pantalla completa. Es tanca amb ×, Esc o clicant
   fora, i el focus torna al botó que l'ha obert. */
const ICONA_LUPA = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

/* ── Pròximament ───────────────────────────────────────────
   Estat "Pròximament" marcat al panell: banda sobre la imatge i
   preinscripció (s'hi pot apuntar; no es cobra en línia). Si la data
   d'inici és futura, la banda diu des de quan: "A partir de gener de 2027". */
function esProximament(ev) { return ev?.estat === 'proximament'; }
function textApartirDe(ev) {
  const iso = String(ev?.data || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso <= avuiISO()) return '';
  const [y, m] = iso.split('-').map(Number);
  const lang = getLang();
  const mes = new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'ca-ES', { month: 'long' }).format(new Date(y, m - 1, 1, 12));
  if (lang === 'es') return `A partir de ${mes} de ${y}`;
  return `A partir ${/^[aeiouàèéíòóú]/i.test(mes) ? "d'" : 'de '}${mes} de ${y}`;
}
function bandaProximament(ev) {
  if (!esProximament(ev)) return '';
  const des = textApartirDe(ev);
  return `<span class="banda-prox"><strong>${esc(T('ev.prox'))}</strong>${des ? `<small>${esc(des)}</small>` : ''}</span>`;
}

/* A les targetes, la lupa només quan el que es veu és el cartell (no hi ha foto).
   `sempre` = mostrar-la igualment (resum de la reserva). */
function botoCartell(ev, sempre = false) {
  if (!ev?.cartell || (!sempre && ev.imatge)) return '';
  const alt = `${T('ev.cartell_alt')}: ${L(ev.titol)}`;
  return `<button type="button" class="cartell-lupa" data-cartell="${esc(ev.cartell)}" data-cartell-alt="${esc(alt)}"
    aria-label="${esc(T('ev.cartell_veure'))}: ${esc(L(ev.titol))}">${ICONA_LUPA}</button>`;
}

function obrirCartell(src, alt, origen) {
  tancarCartell();
  const capa = document.createElement('div');
  capa.className = 'cartell-capa';
  capa.setAttribute('role', 'dialog');
  capa.setAttribute('aria-modal', 'true');
  capa.setAttribute('aria-label', alt || T('ev.cartell_alt'));
  capa.innerHTML = `
    <button type="button" class="cartell-tanca" aria-label="${getLang() === 'ca' ? 'Tancar' : 'Cerrar'}">×</button>
    <img src="${esc(src)}" alt="${esc(alt || '')}">`;
  document.body.appendChild(capa);
  document.body.classList.add('cartell-obert');
  capa._origen = origen || null;
  capa.addEventListener('click', e => { if (e.target === capa || e.target.closest('.cartell-tanca')) tancarCartell(); });
  capa.querySelector('.cartell-tanca').focus();
}

function tancarCartell() {
  const capa = document.querySelector('.cartell-capa');
  if (!capa) return;
  const origen = capa._origen;
  capa.remove();
  document.body.classList.remove('cartell-obert');
  origen?.focus?.();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-cartell]');
  if (!b) return;
  /* La lupa viu dins d'enllaços (targeta, fila): no ha de navegar */
  e.preventDefault();
  e.stopPropagation();
  obrirCartell(b.dataset.cartell, b.dataset.cartellAlt, b);
}, true);
document.addEventListener('keydown', e => {
  const capa = document.querySelector('.cartell-capa');
  if (!capa) return;
  if (e.key === 'Escape') tancarCartell();
  if (e.key === 'Tab') { e.preventDefault(); capa.querySelector('.cartell-tanca').focus(); }   // focus atrapat
});

/* Imatges verticals (cartells, fotos de mòbil) a les targetes: si
   algú puja un cartell al camp "Imatge de NexSocial" en lloc de
   "Cartell oficial", es retallaria pel mig i es perdria el títol.
   Es detecta en carregar i es retalla per dalt, com els cartells. */
document.addEventListener('load', e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (!img.closest('.event-card-img, .event-poster, .event-row-img, .detail-hero, .summary-poster')) return;
  if (img.naturalHeight > img.naturalWidth * 1.1) {
    img.classList.add('img-vertical');
    /* Un cartell pujat al camp d'imatge també ha de tenir lupa */
    const caixa = img.closest('.event-card-img, .event-poster, .event-row-img');
    if (caixa && !caixa.querySelector('.cartell-lupa')) {
      const titol = img.closest('.event-card, .event-poster, .event-row')
        ?.querySelector('.event-title, .event-poster-title, .event-row-title')?.textContent?.trim() || '';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cartell-lupa';
      b.dataset.cartell = img.currentSrc || img.src;
      b.dataset.cartellAlt = `${T('ev.cartell_alt')}${titol ? ': ' + titol : ''}`;
      b.setAttribute('aria-label', `${T('ev.cartell_veure')}${titol ? ': ' + titol : ''}`);
      b.innerHTML = ICONA_LUPA;
      caixa.appendChild(b);
    }
    /* Detall: capçalera amb foto vertical → clic per ampliar */
    const hero = img.closest('.detail-hero');
    if (hero && !hero.querySelector('[data-cartell]')) {
      img.dataset.cartell = img.currentSrc || img.src;
      img.dataset.cartellAlt = img.alt || T('ev.cartell_alt');
      img.style.cursor = 'zoom-in';
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', T('ev.cartell_veure'));
      img.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); img.click(); } });
    }
  }
}, true);

/* ── Mida de la lletra ────────────────────────────────────── */
const LLETRA_MAX = 2;
function getLletra() {
  try { return Math.min(LLETRA_MAX, Math.max(0, parseInt(localStorage.getItem('nx-lletra'), 10) || 0)); } catch { return 0; }
}
function aplicaLletra(n) {
  const h = document.documentElement;
  h.classList.remove('lletra-1', 'lletra-2');
  if (n > 0) h.classList.add('lletra-' + n);
}
function setLletra(n) {
  n = Math.min(LLETRA_MAX, Math.max(0, n));
  try { n ? localStorage.setItem('nx-lletra', String(n)) : localStorage.removeItem('nx-lletra'); } catch { /* res */ }
  aplicaLletra(n);
  const menys = qs('.lletra-btn[data-l="-"]'), mes = qs('.lletra-btn[data-l="+"]');
  if (menys) menys.disabled = n === 0;
  if (mes) mes.disabled = n === LLETRA_MAX;
  const avis = qs('#lletra-estat');
  if (avis) avis.textContent = T('lletra.estat' + n);
}
aplicaLletra(getLletra());

function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return document.querySelectorAll(sel); }

/* ── Bind idioma ──────────────────────────────────────────── */
function bindLangSwitcher() {
  qsa('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  qsa('.lletra-btn').forEach(btn => {
    btn.addEventListener('click', () => setLletra(getLletra() + (btn.dataset.l === '+' ? 1 : -1)));
  });
}

/* ── Xarxa d'entitats: activitats que organitzen altres ───────
   Una targeta per entitat amb un sol CTA cap a la seva web (allà hi ha
   les activitats i les inscripcions). Per afegir-ne una: una entrada aquí
   i la captura a /assets/xarxa-<nom>.jpg + .webp (1200×600).            */
const XARXA = [
  {
    nom: 'Flamenco & Events Barcelona',
    url: 'https://booking.flamencoeventsbarcelona.com/',
    img: '/assets/xarxa-flamenco-events',
    desc: {
      ca: 'Classes de ball flamenc (també a Badalona), tardeos i tablao.',
      es: 'Clases de baile flamenco (también en Badalona), tardeos y tablao.'
    }
  },
  {
    nom: 'Associació Veïnal de Canyadó',
    url: 'https://www.avcanyado.org/activitats',
    img: '/assets/xarxa-avv-canyado',
    desc: {
      ca: 'Festes, tallers i activitats del barri de Canyadó des de 1978.',
      es: 'Fiestas, talleres y actividades del barrio de Canyadó desde 1978.'
    }
  }
];

function renderXarxa() {
  const llocs = qsa('[data-xarxa]');
  if (!llocs.length || !XARXA.length) return;
  const ca = getLang() === 'ca';
  const tx = ca
    ? { tit: 'Més activitats a la xarxa', sub: "Les organitzen entitats amb qui col·laborem. Descobreix què fan i apunta't directament a la seva web.",
        etiq: 'Entitat col·laboradora', cta: "Descobreix les activitats i apunta't", nova: "(s'obre la seva web en una pestanya nova)" }
    : { tit: 'Más actividades en la red', sub: 'Las organizan entidades con las que colaboramos. Descubre lo que hacen y apúntate directamente en su web.',
        etiq: 'Entidad colaboradora', cta: 'Descubre las actividades y apúntate', nova: '(se abre su web en una pestaña nueva)' };
  const targetes = XARXA.map(e => `
      <a class="cblock xarxa-card" href="${esc(e.url)}" target="_blank" rel="noopener">
        <div class="cblock-img">
          <picture>
            <source type="image/webp" srcset="${e.img}.webp">
            <img src="${e.img}.jpg" alt="" width="1200" height="600" loading="lazy">
          </picture>
        </div>
        <div class="cblock-body">
          <span class="xarxa-etiq">${tx.etiq}</span>
          <h3 class="cblock-title">${esc(e.nom)}</h3>
          <p class="cblock-desc">${esc(L(e.desc))}</p>
          <span class="cblock-cta">${tx.cta} <span aria-hidden="true">↗</span><span class="sr-only"> ${tx.nova}</span></span>
        </div>
      </a>`).join('');
  llocs.forEach(el => {
    el.innerHTML = `
    <h2 class="xarxa-titol">${tx.tit}</h2>
    <p class="xarxa-sub">${tx.sub}</p>
    <div class="xarxa-grid">${targetes}
    </div>`;
  });
}

/* ── Boot ─────────────────────────────────────────────────── */
function initShell() {
  document.documentElement.lang = getLang();
  const navP = qs('#nav-placeholder');
  const footP = qs('#footer-placeholder');
  if (navP) navP.innerHTML = buildNav();
  if (footP) footP.innerHTML = buildFooter();
  bindLangSwitcher();
  renderXarxa();

  // Skip link
  if (!qs('.skip-link')) {
    const skip = document.createElement('a');
    skip.href = '#main';
    skip.className = 'skip-link';
    skip.textContent = getLang() === 'ca' ? 'Salta al contingut' : 'Saltar al contenido';
    document.body.prepend(skip);
  }
}

// Auto-init si es carrega directament
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShell);
} else {
  initShell();
}

// Exportar globals per altres scripts
window.NX = {
  T, L, getLang, setLang,
  esc, formatDate, formatPrice,
  tipoLabel, tipoBadgeClass, placesRestants, estatPlaces, LLINDAR_ULTIMES,
  phoneBannerHTML, imatgePublica, botoCartell, obrirCartell, esProximament, textApartirDe, bandaProximament,
  esSetmanal, franjaHoraria, properaSessio, visibleWeb, quanText, diaCurt, avuiISO, carregantHTML,
  PHONE, PHONE_TEL, WHATSAPP,
  qs, qsa
};
