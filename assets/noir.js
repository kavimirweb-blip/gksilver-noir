/* GKSilver design B (Noir): replaces the home route; everything else (shop, checkout, admin) is shared with design A. */
(function () {
  const { $, $$, esc, money } = APP, S = () => GK.settings(), imgP = i => GK.img(i, false), imgT = i => GK.img(i, true);
  const pub = () => GK.products().filter(p => p.published !== false);
  const slugOf = c => c.k === 'sets' ? 'jewellery-sets' : c.k === 'men' ? 'mens-jewellery' : c.k;
  const home = [/^\/$/, () => {
    APP.setHome(true);
    const ps = pub(), best = ps.filter(p => p.bestseller || p.featured).slice(0, 10), s = S();
    const spot = ps.filter(p => p.featured && p.imgs && p.imgs.length).slice(0, 3);
    const rows = GK.CATS.map((c, i) => `<a class="r rv" href="#/collections/${slugOf(c)}" data-img="${imgT(c.img)}"><small>${String(i + 1).padStart(2, '0')}</small><b>${esc(c.n)}</b><span>${ps.filter(p => p.cat === c.k).length} pieces</span><i>→</i></a>`).join('');
    APP.mount(`
    <section class="hero nr" aria-label="GKSilver">
      <div class="tx"><span class="eyebrow">Silver jewellery · India</span>
        <h1>Quiet<em>by design.</em></h1>
        <p class="lead">${esc(s.tagline)} Refined silver pieces made to be worn every day and kept for good.</p>
        <div class="cta"><a class="btn" href="#/collections/all">Enter the collection</a><a class="lnk" href="#/pages/story">Our story</a></div></div>
      <div class="md"><img class="poster" src="media/hero-m.jpg" alt="A woman wearing a layered silver necklace"><video class="vd" data-v="media/hero-m.mp4" poster="media/hero-m.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><video class="vm" data-v="media/hero-m.mp4" poster="media/hero-m.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><span class="cap">The GKSilver edit</span></div>
    </section>
    <section class="stm"><span class="eyebrow rv">The house</span><p class="rv">Fewer pieces, made to last. <em>Light, held in silver.</em></p></section>
    <section class="idx"><div class="hd"><span class="eyebrow">The collection</span><a class="lnk" href="#/collections/all">View all</a></div>${rows}<div class="fl" id="fl"><img alt=""></div></section>
    ${spot.map((p, i) => `<section class="sp"><a class="im" href="#/product/${p.slug}" aria-label="${esc(p.name)}"><img loading="lazy" src="${imgP(p.imgs[0])}" alt="${esc(p.name)} in silver"></a>
      <div class="tx rv"><div class="no">0${i + 1}</div><span class="eyebrow">${esc(p.sub)}</span><h3>${esc(p.name)}</h3><div class="pr">${money(p.price)}</div><p>${esc((p.desc || '').split('. ')[0].replace(/\.$/, '') + '.')}</p><div><a class="btn" href="#/product/${p.slug}">View piece</a></div></div></section>`).join('')}
    <section class="film"><video data-v="media/v-pendant.mp4" poster="media/v-pendant.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><img class="fb" src="media/v-pendant.jpg" alt="" style="z-index:-1"><div class="in"><span class="eyebrow">The campaign</span><h2>Little details.<br><em style="color:var(--champ)">Lasting impressions.</em></h2><a class="btn" href="#/collections/new-arrivals">New arrivals</a></div></section>
    <section class="sel"><div class="hd"><div><span class="eyebrow">Selected</span><h2 class="h2" style="margin-top:16px">The ones people <em>return to.</em></h2></div><a class="lnk" href="#/collections/bestsellers">View all</a></div><div class="rail">${best.map(APP.card).join('')}</div></section>
    <section class="gf"><span class="eyebrow">The gift edit</span><h2>Give something that lasts.</h2><p class="lead">Wrap it, write to them, and we place your words on a card inside the box.</p><a class="btn" href="#/collections/gifts">Explore gifts</a><br><div class="card">Write something meaningful…<small>Your message, on a card in the box</small></div></section>
    <section class="pm">${s.benefits.map(b => `<div class="rv"><b>${esc(b.t)}</b><p>${esc(b.d)}</p></div>`).join('')}</section>
    <section class="nl"><span class="eyebrow">Letters</span><h2>New pieces, <em style="color:var(--champ)">first.</em></h2><form id="nl2" novalidate><input id="nle2" type="email" placeholder="Email address" aria-label="Email address" autocomplete="email"><button>Subscribe</button></form><p id="nlm2" style="margin-top:14px;font-size:13px;color:var(--mute)" aria-live="polite"></p></section>`,
      'Quiet by design', 'GKSilver: refined silver jewellery, made to be worn every day and kept for good.');
    // category index: image follows the pointer
    const fl = $('#fl'), im = fl && fl.querySelector('img');
    if (fl && matchMedia('(pointer:fine)').matches) {
      window.addEventListener('scroll', () => fl.classList.remove('on'), { passive: true });
      $$('.idx a.r').forEach(a => { a.onmouseenter = () => { im.src = a.dataset.img; fl.classList.add('on'); }; a.onmouseleave = () => fl.classList.remove('on'); a.onmousemove = e => { fl.style.left = e.clientX + 'px'; fl.style.top = e.clientY + 'px'; }; });
    }
    $('#nl2').onsubmit = e => { e.preventDefault(); const v = $('#nle2').value.trim(), m = $('#nlm2'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)) { m.textContent = 'Please enter a valid email address.'; return; } try { const l = JSON.parse(localStorage.getItem('gkb1_news') || '[]'); l.push({ e: v, t: Date.now() }); localStorage.setItem('gkb1_news', JSON.stringify(l)); } catch (x) { } m.textContent = 'Thank you. You are on the list.'; e.target.reset(); };
  }];
  APP.routes.unshift(home);
})();
