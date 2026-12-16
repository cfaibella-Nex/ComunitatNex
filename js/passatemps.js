/* ═══════════════════════════════════════════════════════════════
   Passatemps · comportament de la pàgina
   · Xifres de la capçalera (quants passatemps i categories hi ha)
   · Filtre per categoria (botons amb aria-pressed; "Tots" per defecte)
   · El repte d'avui: una fitxa diferent cada dia (la mateixa per a tothom)
   · Full de solucions per a la versió impresa (A4)
   Les fitxes són a passatemps.html; afegir-ne una no demana tocar res d'aquí.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  const { T, getLang } = window.NX;
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  function init() {
    const seccions = qsa('.pas-cat');
    const fitxes = qsa('.pas-cat .pastime-card');
    if (!seccions.length) return;
    const lang = getLang();

    /* Xifres */
    const xif = qs('#pas-xifres');
    if (xif) {
      xif.innerHTML = `<li><strong>${fitxes.length}</strong> ${T('pas.n_jocs')}</li>`
        + `<li><strong>${seccions.length}</strong> ${T('pas.n_cats')}</li>`
        + `<li><strong>A4</strong> ${T('pas.n_print')}</li>`;
    }

    /* Filtre per categoria */
    const barra = qs('#pas-filtres');
    if (barra) {
      barra.setAttribute('aria-label', T('pas.filtre'));
      const icona = sec => qs('.cat-icon', sec)?.outerHTML || '';
      const boto = (cat, nom, n, ico) => `
        <button type="button" class="pas-filtre" data-filtre="${cat}" ${cat === '' ? '' : `data-cat="${cat}"`} aria-pressed="${cat === '' ? 'true' : 'false'}">
          <span class="ico" aria-hidden="true">${ico}</span>${nom}<small>${n}</small>
        </button>`;
      const ICO_TOTS = '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
      barra.innerHTML = boto('', T('pas.tots'), fitxes.length, ICO_TOTS)
        + seccions.map(sec => boto(sec.dataset.cat, T('pas.curt.' + sec.dataset.cat), qsa('.pastime-card', sec).length, icona(sec))).join('');
      barra.addEventListener('click', e => {
        const b = e.target.closest('.pas-filtre');
        if (!b) return;
        const cat = b.dataset.filtre;
        qsa('.pas-filtre', barra).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        seccions.forEach(sec => { sec.hidden = Boolean(cat) && sec.dataset.cat !== cat; });
        /* Al mòbil la fila es desplaça: el botó triat queda a la vista */
        b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      });
    }

    /* El repte d'avui: les fitxes normals (no les grans), una per dia */
    const candidates = fitxes.filter(f => !f.classList.contains('pastime-card-wide'));
    const caixa = qs('#pas-avui'), lloc = qs('#pas-avui-card');
    if (caixa && lloc && candidates.length) {
      const ara = new Date();
      const dia = Math.floor(Date.UTC(ara.getFullYear(), ara.getMonth(), ara.getDate()) / 86400000);
      const triada = candidates[dia % candidates.length];
      const copia = triada.cloneNode(true);
      /* Noms de grup propis: si no, marcar aquí desmarcaria la fitxa original */
      qsa('input[name]', copia).forEach(i => { i.name = i.name + '-avui'; });
      qsa('[id]', copia).forEach(el => el.removeAttribute('id'));
      lloc.dataset.cat = triada.closest('.pas-cat')?.dataset.cat || '';
      lloc.appendChild(copia);
      const data = qs('#pas-avui-data');
      if (data) {
        const txt = new Intl.DateTimeFormat(lang === 'ca' ? 'ca-ES' : 'es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(ara);
        data.textContent = `${txt.charAt(0).toUpperCase()}${txt.slice(1)} · ${T('pas.curt.' + lloc.dataset.cat)}`;
      }
      caixa.hidden = false;
    }

    /* Full de solucions (només surt en imprimir) */
    const sol = qs('#pas-solucions');
    if (sol) {
      sol.innerHTML = fitxes.map(f => {
        const n = qs('.pastime-num', f)?.textContent.trim() || '';
        const p = qs('.pastime-solution p', f)?.textContent.trim() || '';
        return p ? `<li value="${n}">${p.replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</li>` : '';
      }).join('');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
