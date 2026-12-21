/* Birlik Mobilya v11 — oda oda gezinti, kat planı, galeri, randevu */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger && window.Lenis);
  const motion = hasGsap && !reduce;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WA1 = '905344649701';
  const BM = window.BM || {};
  if (!motion) root.classList.add('no-motion');

const works = [
    { img: 'w/mutfak-u', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Beyaz ve antrasit detaylı, spot aydınlatmalı U tipi mutfak' },
    { img: 'w/vitrin-aydinlatmali', cat: 'vitrin', title: 'Vitrin & Kahve Köşesi', alt: 'Siyah çerçeveli, içi aydınlatmalı cam vitrin ve ahşap tezgâhlı kahve köşesi' },
    { img: 'w/tv-somine', cat: 'tv', title: 'TV Ünitesi', alt: 'Elektrikli şömineli, siyah çıtalı beyaz TV ünitesi' },
    { img: 'w/banyo-led-ayna', cat: 'banyo', title: 'Banyo Dolapları', alt: 'Aydınlatmalı aynalı beyaz banyo dolabı' },
    { img: 'w/mutfak-antrasit', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Antrasit alt dolaplı, cam kapaklı üst dolaplı mutfak' },
    { img: 'w/yatak-dolap-seti', cat: 'yatak', title: 'Yatak Odası Dolapları', alt: 'Yatak başı paneli ve vitrin bölmeli yatak odası dolap seti' },
    { img: 'w/giyinme-gri', cat: 'giyinme', title: 'Giyinme Dolapları', alt: 'Tavana kadar uzanan gri kapaklı gardırop' },
    { img: 'w/tv-ahsap-panel', cat: 'tv', title: 'TV Ünitesi', alt: 'Ahşap çıtalı duvar paneli ve sıcak aydınlatmalı TV ünitesi' },
    { img: 'w/camasir-kolon', cat: 'camasir', title: 'Çamaşır & Kurutma Dolabı', alt: 'Çamaşır ve kurutma makinesi için kolon dolap' },
    { img: 'w/mutfak-l', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Beyaz kapaklı, siyah tezgâhlı L tipi mutfak' },
    { img: 'w/vitrin-kahve-kosesi', cat: 'vitrin', title: 'Vitrin & Kahve Köşesi', alt: 'Aydınlatmalı vitrinli kahve köşesi' },
    { img: 'w/yatak-gardirop', cat: 'yatak', title: 'Yatak Odası', alt: 'Aynalı sürgülü gardıroplu yatak odası' },
    { img: 'w/banyo-oval-ayna', cat: 'banyo', title: 'Banyo Dolapları', alt: 'Oval LED aynalı ve cam vitrinli banyo dolabı' },
    { img: 'w/mutfak-gri', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Gri kapaklı, beyaz tezgâhlı modern mutfak' },
    { img: 'w/tv-led', cat: 'tv', title: 'TV Ünitesi', alt: 'Ahşap panelli, LED aydınlatmalı asma TV ünitesi' },
    { img: 'w/dresuar-vestiyer', cat: 'vitrin', title: 'Vestiyer & Dresuar', alt: 'Siyah çerçeveli beyaz antre vestiyer dolabı' },
    { img: 'w/giyinme-surgulu', cat: 'giyinme', title: 'Sürgülü Gardırop', alt: 'Bej sürgülü kapaklı gömme gardırop' },
    { img: 'w/mutfak-beyaz', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Cam vitrinli üst dolaplara sahip beyaz mutfak' },
    { img: 'w/vitrin-cam', cat: 'vitrin', title: 'Vitrin Dolabı', alt: 'Aydınlatmalı boy vitrin dolabı' },
    { img: 'w/yatak-genc-odasi', cat: 'yatak', title: 'Genç Odası', alt: 'Yatak çevresi dolaplı genç odası' },
    { img: 'w/banyo-ahsap', cat: 'banyo', title: 'Banyo Dolapları', alt: 'Ahşap çerçeve aynalı beyaz banyo dolabı' },
    { img: 'w/camasir-banyo', cat: 'camasir', title: 'Çamaşır Dolabı', alt: 'Banyoda çamaşır ve kurutma makinesi dolabı' },
    { img: 'w/giyinme-beyaz', cat: 'giyinme', title: 'Giyinme Dolapları', alt: 'Beyaz kapaklı, ince kulplu gardırop' },
    { img: 'w/mutfak-cam-kapak', cat: 'mutfak', title: 'Mutfak Dolapları', alt: 'Siyah çerçeveli cam kapaklı üst dolaplı mutfak' }
  ];

  /* ---------------- Sıcak noktalar ---------------- */
  const rooms = $$('.room');
  const narrow = () => innerWidth < 900;
  function placeHS(fig) {
    const img = $('img', fig); const iw = img.naturalWidth, ih = img.naturalHeight;
    if (!iw) return;
    const fw = fig.clientWidth, fh = fig.clientHeight, s = Math.max(fw / iw, fh / ih);
    const info = $('.room-info', fig), ir = info.getBoundingClientRect(), fr = fig.getBoundingClientRect();
    const infoTop = ir.top - fr.top, infoRight = ir.right - fr.left;
    const hsAll = $$('.hs', fig), oy = (fh - ih * s) / 2;
    // Dar ekranda görselin yatay odağını, en çok ürün noktası görünecek şekilde seç
    let px = .5;
    if (narrow() && iw * s > fw + 2) {
      let best = -1;
      for (let c = 0; c <= 1.0001; c += .02) {
        const ox2 = (fw - iw * s) * c;
        const n = hsAll.filter(h => { const x = ox2 + (+h.dataset.x) * iw * s, y = oy + (+h.dataset.y) * ih * s; return x > 30 && x < fw - 30 && y > 90 && y < infoTop - 16; }).length;
        if (n > best + .5 || (n === best && Math.abs(c - .5) < Math.abs(px - .5))) { best = n; px = c; }
      }
    }
    img.style.objectPosition = `${(px * 100).toFixed(1)}% 50%`;
    const ox = (fw - iw * s) * px;
    hsAll.forEach(h => {
      const x = ox + (+h.dataset.x) * iw * s, y = oy + (+h.dataset.y) * ih * s;
      let off = x < 26 || x > fw - 26 || y < 90 || y > fh - 70;
      if (narrow()) off = off || y > infoTop - 16;
      else off = off || (x < infoRight + 30 && y > infoTop - 30) || (x > fw - 200 && y > fh - 160);
      h.classList.toggle('off', off);
      h.style.left = x + 'px'; h.style.top = y + 'px';
    });
  }
  const placeAll = () => rooms.forEach(placeHS);
  rooms.forEach(f => { const im = $('img', f); if (im.complete) placeHS(f); else im.addEventListener('load', () => placeHS(f), { once: true }); });
  addEventListener('resize', () => requestAnimationFrame(placeAll));
  document.addEventListener('click', e => {
    const h = e.target.closest('.hs');
    $$('.hs.is-open').forEach(x => { if (x !== h) x.classList.remove('is-open'); });
    if (h && !e.target.closest('a')) h.classList.toggle('is-open');
  });

  /* ---------------- Projeler: yana kaydırmalı vitrin ---------------- */
  const shelf = $('#shelf'), shBar = $('#shelfBar'), shPrev = $('#shPrev'), shNext = $('#shNext');
  const shItems = $$('.sh-item', shelf);
  function shelfUI() {
    const max = shelf.scrollWidth - shelf.clientWidth;
    const p = max > 0 ? shelf.scrollLeft / max : 0;
    const vis = Math.min(1, shelf.clientWidth / shelf.scrollWidth);
    shBar.style.width = (vis * 100) + '%';
    shBar.style.transform = `translateX(${p * (1 / vis - 1) * 100}%)`;
    shPrev.disabled = shelf.scrollLeft < 4; shNext.disabled = shelf.scrollLeft > max - 4;
  }
  shelf.addEventListener('scroll', () => requestAnimationFrame(shelfUI), { passive: true });
  addEventListener('resize', shelfUI); shelfUI();
  const step = () => (shItems[0] ? shItems[0].getBoundingClientRect().width + parseFloat(getComputedStyle(shelf).columnGap || 20) : 300);
  shPrev.addEventListener('click', () => shelf.scrollBy({ left: -step() * Math.max(1, Math.floor(shelf.clientWidth / step()) - 1), behavior: 'smooth' }));
  shNext.addEventListener('click', () => shelf.scrollBy({ left: step() * Math.max(1, Math.floor(shelf.clientWidth / step()) - 1), behavior: 'smooth' }));
  // Fareyle sürükleyerek kaydırma (dokunmatikte tarayıcı kendisi kaydırır)
  let sd = null, moved = false;
  shelf.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; sd = { x: e.clientX, l: shelf.scrollLeft }; moved = false; });
  addEventListener('pointermove', e => {
    if (!sd) return; const dx = e.clientX - sd.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; shelf.classList.add('is-drag'); }
    if (moved) shelf.scrollLeft = sd.l - dx;
  });
  addEventListener('pointerup', () => {
    if (!sd) return; sd = null;
    if (moved) { const s = step(); const t = Math.round(shelf.scrollLeft / s) * s; shelf.classList.remove('is-drag'); shelf.scrollTo({ left: t, behavior: 'smooth' }); }
  });
  shelf.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  /* ---------------- 3D görünüm (three.js, ilk tıklamada yüklenir) ---------------- */
  const v3 = $('#v3d');
  const lockPage = on => { root.style.overflow = on ? 'hidden' : ''; if (lenis) on ? lenis.stop() : lenis.start(); };
  let v3mod = null;
  const v3url = new URL('js/viewer3d.js', document.baseURI).href;
  $('#v3Close').addEventListener('click', () => v3.close());
  v3.addEventListener('close', () => lockPage(false));
  shelf.addEventListener('click', e => {
    const b = e.target.closest('.sh-btn'); if (!b) return;
    const i = +b.dataset.i; v3.showModal(); lockPage(true);
    $('#v3Name').textContent = $('b', b).textContent; $('#v3Cat').textContent = $('small', b).textContent;
    (v3mod || (v3mod = import(v3url))).then(m => { $('#v3Load').hidden = true; if (v3.open) m.open(i); })
      .catch(() => { $('#v3Load').textContent = '3D görünüm yüklenemedi.'; });
  });
  shelf.addEventListener('pointerenter', () => { if (!v3mod) { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = v3url; document.head.appendChild(l); } }, { once: true });

  /* ---------------- Tüm proje fotoğrafları (lightbox) ---------------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'); let lbList = works.map((w, i) => i), lbPos = 0;
  const lock = lockPage;
  function showLb(d) { lbPos = (lbPos + d + lbList.length) % lbList.length; const w = works[lbList[lbPos]]; lbImg.src = `img/${w.img}.webp`; lbImg.alt = w.alt; $('#lbCap').textContent = w.title; $('#lbCount').textContent = `${lbPos + 1} / ${lbList.length}`; }
  $('#galAll').addEventListener('click', () => { lbPos = 0; showLb(0); lb.showModal(); lock(true); });
  lb.addEventListener('close', () => lock(false));
  $('#lbClose').addEventListener('click', () => lb.close());
  $('#lbPrev').addEventListener('click', () => showLb(-1));
  $('#lbNext').addEventListener('click', () => showLb(1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showLb(-1); if (e.key === 'ArrowRight') showLb(1); });
  let lx = null;
  lb.addEventListener('touchstart', e => { lx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; lx = null; if (Math.abs(dx) > 45) showLb(dx < 0 ? 1 : -1); });

  /* ---------------- Randevu formu ---------------- */
  const form = $('#bookForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements; let ok = true;
    [f.ad, f.tel].forEach(i => { const bad = !i.value.trim() || (i === f.tel && i.value.replace(/\D/g, '').length < 10); i.classList.toggle('bad', bad); if (bad) ok = false; });
    const k = f.kvkk.closest('label'); k.classList.toggle('bad', !f.kvkk.checked); if (!f.kvkk.checked) ok = false;
    if (!ok) { $('#fNote').textContent = 'Lütfen ad soyad, telefon ve onay alanlarını doldurun.'; return; }
    const gun = f.gun.value ? new Date(f.gun.value + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Belirtilmedi';
    const msg = `Merhaba, web sitenizden randevu talebi:\nAd soyad: ${f.ad.value.trim()}\nTelefon: ${f.tel.value.trim()}\nGün: ${gun} (${f.saat.value})\nGörüşme: ${f.tur.value}\nOda: ${f.oda.value}${f.not.value.trim() ? '\nNot: ' + f.not.value.trim() : ''}`;
    window.open(`https://wa.me/${WA1}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    $('#fNote').textContent = 'WhatsApp açıldı. Mesajı gönderdiğinizde talebiniz bize ulaşır.';
  });
  form.addEventListener('input', e => e.target.classList.remove('bad'));

  /* ---------------- Harita (onayla) ---------------- */
  const map = $('#map');
  let mapBlocked = false;
  const unloadMap = () => { const f = $('iframe', map), x = $('.map-close', map); if (f) f.remove(); if (x) x.remove(); };
  const loadMap = () => {
    if ($('iframe', map) || mapBlocked) return;
    const f = document.createElement('iframe');
    f.title = 'Birlik Mobilya konumu'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=Yeni%20Sanayi%20Sitesi%204.%20Site%20Sokak%20No%3A58%2FA%20U%C5%9Fak&output=embed';
    map.appendChild(f);
    const x = document.createElement('button'); x.className = 'map-close'; x.type = 'button'; x.textContent = 'Haritayı kapat'; x.addEventListener('click', unloadMap); map.appendChild(x);
  };
  // Gömülü harita engellenirse (ör. önizleme ortamı), bilgi kartında kal ve bağlantıları öner
  document.addEventListener('securitypolicyviolation', e => {
    if (!/google\./.test(e.blockedURI || '')) return;
    mapBlocked = true; unloadMap();
    const n = $('#mapNote'); if (n) n.textContent = 'Gömülü harita bu ortamda açılamıyor. Konumu görmek için "Google Haritalar\'da aç" düğmesini kullanın.';
    const b = $('#mapLoad'); if (b) b.hidden = true;
  });
  $('#mapLoad').addEventListener('click', loadMap);
  const c0 = BM.consent && BM.consent(); if (c0 && c0.ext) loadMap();
  BM.onConsent && BM.onConsent(v => { if (v.ext) loadMap(); });

  /* ---------------- Kat planı ---------------- */
  const centers = $$('.big .pr rect').map(r => ({ x: +r.getAttribute('x') + +r.getAttribute('width') / 2, y: +r.getAttribute('y') + +r.getAttribute('height') / 2 }));
  const setRoomOn = i => {
    $$('.pr').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
    $$('.plan-list button').forEach(b => b.classList.toggle('on', +b.dataset.go === i));
  };

  /* aktif menü bağlantısı */
  const links = $$('.nav-links a');
  const secIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = $(a.getAttribute('href')); if (s) secIO.observe(s); });

  let lenis = null, walkST = null, rest = [], D = 1;
  const goTo = (target, opt = {}) => { if (lenis) lenis.scrollTo(target, { duration: 1.4, ...opt }); else { const y = typeof target === 'number' ? target : $(target).getBoundingClientRect().top + scrollY; scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } };
  const goRoom = i => {
    if (walkST) goTo(walkST.start + (rest[i] / D) * (walkST.end - walkST.start));
    else goTo('#' + rooms[i].id);
  };
  $$('.plan-list button').forEach(b => b.addEventListener('click', () => goRoom(+b.dataset.go)));
  $$('.big .pr').forEach(g => g.addEventListener('click', () => goRoom(+g.dataset.i)));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = id === '#top' ? 0 : $(id); if (t === null) return;
    e.preventDefault(); BM.setMenu && BM.setMenu(false); goTo(t === 0 ? 0 : t);
  });

  if (!motion) {
    const pio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) setRoomOn(rooms.indexOf(en.target)); }), { rootMargin: '-50% 0px -50% 0px' });
    rooms.forEach(r => pio.observe(r)); setRoomOn(0);
    return;
  }

  /* ---------------- Hareket ---------------- */
  gsap.registerPlugin(ScrollTrigger);
  lenis = window.BM_lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', e => { ScrollTrigger.update(); BM.onScroll && BM.onScroll(e.scroll); });
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({ ignoreMobileResize: true });
  root.classList.add('walk-on');

  /* açılış */
  const seen = (() => { try { return sessionStorage.getItem('bm-intro') === '1'; } catch (e) { return false; } })();
  try { sessionStorage.setItem('bm-intro', '1'); } catch (e) {}
  const sp = seen ? .45 : 1;
  const itl = gsap.timeline({ delay: .1 });
  itl.timeScale(1 / sp);
  itl.to('.ld-ring', { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' })
    .to('.ld-ring2', { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, '<.15')
    .to('.ld-orn', { opacity: 1, duration: .5 }, '<.6')
    .to('.ld-g', { strokeDashoffset: 0, duration: 1.2, stagger: .18, ease: 'power1.inOut' }, .25)
    .to('.ld-g', { fillOpacity: 1, duration: .6, stagger: .1, ease: 'power2.out' }, '-=.35')
    .to('.ld-g', { strokeOpacity: 0, duration: .5 }, '<.3')
    .to('.ld-word span', { y: 0, duration: .8, stagger: .03, ease: 'expo.out' }, '-=.7')
    .to('.ld-sub', { opacity: 1, duration: .6 }, '-=.4')
    .to('.ld-in', { autoAlpha: 0, scale: .94, duration: .55, ease: 'power2.in' }, '+=.3')
    .to('.ld-seam', { opacity: 1, scaleX: 1, duration: .5, ease: 'power3.out' }, '<.15')
    .to('.ld-top', { yPercent: -101, duration: 1, ease: 'expo.inOut' }, '>-.05')
    .to('.ld-bot', { yPercent: 101, duration: 1, ease: 'expo.inOut' }, '<')
    .to('.ld-seam', { opacity: 0, duration: .4 }, '<.1')
    .set('#loader', { display: 'none' })
    .from(rooms[0].querySelector('img'), { scale: 1.18, duration: 2.2, ease: 'expo.out' }, '<-.9')
    .from(['#walkIntro .eyebrow', '#walkIntro .w-title', '#walkIntro .w-sub', '#walkIntro .w-cta'], { autoAlpha: 0, y: 30, duration: 1, stagger: .08, ease: 'expo.out' }, '<.2')
    .from('.walk-ui', { autoAlpha: 0, duration: .8 }, '<.3');

  /* oda oda gezinti */
  const N = rooms.length;
  const imgs = rooms.map(r => $('img', r)), infos = rooms.map(r => $('.room-info', r)), layers = rooms.map(r => $('.hs-layer', r));
  gsap.set(rooms.slice(1), { autoAlpha: 0 }); gsap.set(rooms[0], { autoAlpha: 1 });
  gsap.set(infos, { autoAlpha: 0 }); gsap.set(layers, { autoAlpha: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to('#walkIntro', { autoAlpha: 0, y: -30, duration: .3 }, .05)
    .to(infos[0], { autoAlpha: 1, duration: .3 }, .25)
    .to(layers[0], { autoAlpha: 1, duration: .25 }, .3)
    .to(imgs[0], { scale: 1.04, duration: .6 }, 0);
  rest = [.6]; const mid = [0];
  for (let i = 1; i < N; i++) {
    const t0 = rest[i - 1] + .25;
    tl.to(infos[i - 1], { autoAlpha: 0, y: -20, duration: .22 }, t0)
      .to(layers[i - 1], { autoAlpha: 0, duration: .12 }, t0)
      .to(imgs[i - 1], { scale: 1.3, duration: .9, ease: 'power1.in' }, t0)
      .to(rooms[i - 1], { autoAlpha: 0, duration: .45 }, t0 + .42)
      .fromTo(rooms[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: .45 }, t0 + .35)
      .fromTo(imgs[i], { scale: 1.18 }, { scale: 1.04, duration: .9, ease: 'power2.out' }, t0 + .35)
      .fromTo(infos[i], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .28 }, t0 + .9)
      .to(layers[i], { autoAlpha: 1, duration: .22 }, t0 + .98);
    mid[i] = t0 + .6; rest[i] = t0 + 1.25;
  }
  tl.to({}, { duration: .35 }, rest[N - 1]);
  D = tl.duration();
  const labelEl = $('#wLabel'), countEl = $('#wCount'), hint = $('#wHint');
  const miniC = $$('.mini .pr rect').map(r => ({ x: +r.getAttribute('x') + +r.getAttribute('width') / 2, y: +r.getAttribute('y') + +r.getAttribute('height') / 2 }));
  const miniDot = $('.mini .pd');
  let cur = -1;
  const setCur = i => {
    if (i === cur) return; cur = i;
    labelEl.textContent = rooms[i].querySelector('.ri-t').innerHTML.replace(/<br\s*\/?>/g, ' ');
    countEl.textContent = `${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    gsap.to(miniDot, { attr: { cx: miniC[i].x, cy: miniC[i].y }, duration: .6, ease: 'power2.inOut' });
    $$('.mini .pr').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
  };
  setCur(0);
  walkST = ScrollTrigger.create({
    animation: tl, trigger: '#odalar', start: 'top top', end: () => '+=' + Math.round(innerHeight * D * .8), pin: '.walk-stage', scrub: .6, anticipatePin: 1,
    onUpdate: self => {
      const t = self.progress * D; let i = 0;
      for (let k = 1; k < N; k++) if (t >= mid[k]) i = k;
      setCur(i); hint.style.opacity = self.progress > .02 ? 0 : 1;
    },
    onRefresh: placeAll
  });

  /* odaya oturtma: kaydırma bitince en yakın odaya yumuşakça yerleş */
  let snapping = false;
  ScrollTrigger.addEventListener('scrollEnd', () => {
    if (snapping || !walkST) { snapping = false; return; }
    const y = lenis.scroll, a = walkST.start, b = walkST.end;
    if (y <= a + 2 || y >= b - 2) return;
    const pts = [0, ...rest.map(r => r / D)].map(p => a + p * (b - a));
    const t = pts.reduce((m, v) => Math.abs(v - y) < Math.abs(m - y) ? v : m);
    if (Math.abs(t - y) > 4) { snapping = true; lenis.scrollTo(t, { duration: .7, easing: x => 1 - Math.pow(1 - x, 3) }); }
  });

  /* kat planı: nokta yol boyunca */
  const path = $('.big .pp'), dot = $('.big .pd'), L = path.getTotalLength();
  const lens = centers.map(c => { let best = 0, bd = 1e9; for (let s = 0; s <= L; s += 4) { const p = path.getPointAtLength(s); const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2; if (d < bd) { bd = d; best = s; } } return best; });
  ScrollTrigger.create({ trigger: '#plan', start: 'top 70%', end: 'bottom 40%', scrub: .5,
    onUpdate: self => {
      const s = self.progress * L, p = path.getPointAtLength(s);
      dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      let i = 0; lens.forEach((l, k) => { if (s >= l - 10) i = k; }); setRoomOn(i);
    } });
  setRoomOn(0);

  /* görünme */
  const rvSel = '.sec-head, .pc, .sv-grid li, .qa, .sp, .ct-card, .about-copy, .plan-copy, .book-form, .map';
  gsap.set(rvSel, { autoAlpha: 0, y: 34 });
  // Görünür olunca belir (sayfa yüksekliği sonradan değişse de güvenilir)
  let rvQ = [], rvT = 0;
  const rvIO = new IntersectionObserver(es => {
    es.forEach(en => { if (en.isIntersecting) { rvIO.unobserve(en.target); rvQ.push(en.target); } });
    if (rvQ.length && !rvT) rvT = requestAnimationFrame(() => { gsap.to(rvQ, { autoAlpha: 1, y: 0, duration: 1, stagger: .07, ease: 'expo.out', overwrite: true }); rvQ = []; rvT = 0; });
  }, { rootMargin: '0px 0px -6% 0px' });
  $$(rvSel).forEach(el => rvIO.observe(el));
  gsap.fromTo('.book-img img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.book', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.foot-word', { xPercent: 6 }, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => { ScrollTrigger.refresh(); placeAll(); });
})();
