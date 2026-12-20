(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const url = s => esc(String(s || '').replace(/^\//, ''));
const get = f => fetch('data/' + f + '.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const ARR = '<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
const EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>';
const SERIE = { commerciale: 'Commerciale', moda: 'Moda', eventi: 'Eventi', 'gender-reveal': 'Gender reveal', sfilata: 'Sfilata', street: 'Street', ritratti: 'Ritratti', prodotti: 'Prodotti', food: 'Food' };
const fail = el => el && (el.innerHTML = '<p class="muted">Contenuto non disponibile. Ricarica la pagina.</p>');
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

const portfolio = async () => {
  const [foto, social, siti] = await Promise.allSettled([get('foto'), get('social'), get('siti')]);
  const sites = document.querySelector('.sites-swiper .swiper-wrapper');
  if (sites) siti.status === 'fulfilled' ? sites.innerHTML = (siti.value.siti || []).map(s => `
          <article class="swiper-slide site-card">
            <button class="site-thumb ${esc(s.colore || 't-lilac')}" type="button" data-preview="${esc(s.url)}" data-shot="${url(s.shot_desktop)}" data-host="${esc(host(s.url))}" aria-label="Anteprima live ${esc(s.nome)} ${esc(s.accento)}">
              <div class="phone"><div class="screen" data-live="390x844" data-mode="live"${s.anteprima_statica ? ' data-static' : ''} data-url="${esc(s.url)}" data-shot="${url(s.shot_mobile)}" data-name="${esc(s.nome_anteprima || (s.nome + ' ' + (s.accento || '')).trim())}"${s.logo ? ` data-logo="${url(s.logo)}"` : ''} data-thumb></div></div>
              <span class="play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Anteprima live</span>
            </button>
            <div class="site-card-body">
              <h3>${esc(s.nome)} <em>${esc(s.accento)}</em></h3>
              <p class="muted">${esc(s.descrizione)}</p>
              <div class="tags">${(s.tag || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
              <a href="${esc(s.url)}" target="_blank" rel="noopener" class="site-link">Visita ${esc(host(s.url))} ${EXT}</a>
            </div>
          </article>`).join('') : fail(sites);
  const grid = document.querySelector('.sc-grid'), gal = document.querySelector('.work-swiper .swiper-wrapper');
  if (social.status === 'fulfilled') {
    const L = ['c-6 r-2 sc-feat', 'c-6', 'c-3', 'c-3'];
    grid && (grid.innerHTML = (social.value.progetti || []).map((p, i) => `
      <figure class="tile sc-card ${L[i % 4]}" data-reveal data-lightbox>
        <img src="${url(p.img)}" alt="Social ${esc(p.nome)}" loading="lazy">
        <figcaption class="sc-info">${p.settore ? `<span class="tag">${esc(p.settore)}</span>` : ''}<h3>${esc(p.nome)}</h3><p>${esc(p.descrizione)}</p></figcaption>
      </figure>`).join(''));
    gal && (gal.innerHTML = (social.value.galleria || []).map(g => `
        <div class="swiper-slide${g.tipo === 'logo-grande' ? ' logo-slide' : g.tipo === 'logo' ? ' logo-fit' : ''}" data-lightbox><img src="${url(g.img)}" alt="${esc(g.alt || 'Lavoro social')}" loading="lazy"></div>`).join(''));
  } else { fail(grid); fail(gal); }
  const chips = document.querySelector('.ser-filters'), ph = document.querySelector('.ph-grid');
  if (foto.status === 'fulfilled') {
    const list = foto.value.foto || [], used = [...new Set(list.map(f => f.serie))];
    chips && (chips.innerHTML = '<button class="ser-btn active" data-serie="all">Tutte</button>' + used.map(s => `<button class="ser-btn" data-serie="${esc(s)}">${esc(SERIE[s] || s)}</button>`).join(''));
    ph && (ph.innerHTML = list.map(f => `
        <figure class="ph-it" data-serie="${esc(f.serie)}" data-lightbox data-full="${url(f.src)}"><img src="${url(f.thumb || f.src)}"${f.w && f.h ? ` width="${+f.w}" height="${+f.h}"` : ''} alt="${esc(f.alt || 'Foto di Vanessa Locorotondo, Selfmanagers')}" loading="lazy" decoding="async"></figure>`).join(''));
  } else fail(ph);
};

const prezzi = async () => {
  const app = document.getElementById('prezzi-app'); if (!app) return;
  let d; try { d = await get('prezzi'); } catch { return fail(app); }
  const S = d.sezioni || [];
  const plan = p => `
    <article class="plan${p.evidenza ? ' feat' : ''}" data-reveal>${p.badge ? `<span class="plan-badge">${esc(p.badge)}</span>` : ''}<div class="plan-name">${esc(p.nome)}</div><p class="plan-for">${esc(p.per)}</p><div class="plan-price">${p.barrato ? `<s>${esc(p.barrato)}</s>` : ''}<b>${esc(p.prezzo)}</b><small>${esc(p.unita)}</small></div><ul>${(p.voci || []).map(v => `<li>${esc(v)}</li>`).join('')}</ul><a href="contatti.html" class="btn btn-dark">${esc(p.bottone || 'Richiedi')} ${ARR}</a></article>`;
  const card = c => `
    <div class="pr-card"><h4>${esc(c.titolo)}</h4>${(c.tabella || []).length ? `
      <table class="pr-table"><tr><th></th><th>1 mese</th><th>3 mesi</th><th>6 mesi</th></tr>${c.tabella.map(r => `
      <tr><td><b>${esc(r.piano)}</b></td><td>${esc(r.m1)}</td><td>${esc(r.m3)}${r.r3 ? `<small>${esc(r.r3)}</small>` : ''}</td><td>${esc(r.m6)}${r.r6 ? `<small>${esc(r.r6)}</small>` : ''}</td></tr>`).join('')}</table>` : ''}${(c.voci || []).length ? `<div class="pr-singles">${c.voci.map(v => `<span>${esc(v)}</span>`).join('')}</div>` : ''}${c.nota ? `
      <p class="pr-note">${esc(c.nota)}</p>` : ''}${c.bottone ? `
      <a href="contatti.html" class="btn btn-ghost" style="margin-top:1rem">${esc(c.bottone)}</a>` : ''}</div>`;
  app.innerHTML = `<div class="filters pr-tabs" role="navigation" aria-label="Listini">${S.map((s, i) => `<a class="filter-btn${i ? '' : ' active'}" href="#prezzi-${esc(s.id)}">${esc(s.tab)}</a>`).join('')}</div>` + S.map(s => `
<div class="pr-block" id="prezzi-${esc(s.id)}">
  <div class="pr-head"><div><span class="eyebrow">${esc(s.eyebrow)}</span><h2 class="h2">${esc(s.titolo)} <em>${esc(s.accento)}</em></h2></div><p>${esc(s.intro)}</p></div>${(s.pacchetti || []).length ? `
  <div class="plans"${s.pacchetti.length === 2 ? ' style="grid-template-columns:repeat(2,minmax(0,1fr))"' : s.pacchetti.length === 1 ? ' style="grid-template-columns:1fr"' : ''}>${s.pacchetti.map(plan).join('')}
  </div>` : ''}${(s.mini || []).length ? `
  <div class="pr-mini"${s.mini.length === 1 ? ' style="grid-template-columns:1fr"' : ''}>${s.mini.map(m => `
    <div class="pr-card" data-reveal><div class="mini-top"><h3>${esc(m.titolo)}</h3><span class="mini-price">${esc(m.prezzo)}</span></div><p>${esc(m.testo)}</p></div>`).join('')}
  </div>` : ''}${(s.schede || []).length ? `
  <div class="pr-extra">${s.schede.map(card).join('')}
  </div>` : ''}${s.nota ? `
  <p class="pr-note">${esc(s.nota)}</p>` : ''}
</div>`).join('') + (d.nota_legale ? `\n<p class="pr-legal">${esc(d.nota_legale)}</p>` : '');
  app.removeAttribute('aria-busy');
};

window.SM_RENDER = async () => {
  try { await Promise.all([document.querySelector('.ph-grid,.sc-grid,.sites-swiper') && portfolio(), prezzi()]); } catch (e) { console.error(e); }
  const h = location.hash && document.getElementById(location.hash.slice(1));
  h && requestAnimationFrame(() => h.scrollIntoView());
};
})();
