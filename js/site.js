/* Birlik Mobilya — ortak: menü, WhatsApp düğmesi, çerez tercihi */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');
  $$('.yr').forEach(e => { e.textContent = new Date().getFullYear(); });

  /* çerez tercihi */
  const KEY = 'bm-consent';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const subs = [];
  const BM = window.BM = {
    consent: read,
    onConsent: fn => subs.push(fn),
    setConsent(ext) {
      const v = { ext: !!ext, t: new Date().toISOString() };
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
      subs.forEach(fn => fn(v));
      return v;
    }
  };
  const ck = $('#cookie');
  if (ck) {
    const opts = $('#cookieOpts'), ext = $('#ckExt'), save = $('#ckSave'), prefs = $('#ckPrefs');
    const open = (withPrefs) => {
      const c = read(); ext.checked = !!(c && c.ext);
      ck.hidden = false; opts.hidden = !withPrefs; save.hidden = !withPrefs; prefs.hidden = !!withPrefs;
    };
    const close = () => { ck.hidden = true; };
    $('#ckAll').addEventListener('click', () => { BM.setConsent(true); close(); });
    $('#ckNec').addEventListener('click', () => { BM.setConsent(false); close(); });
    prefs.addEventListener('click', () => open(true));
    save.addEventListener('click', () => { BM.setConsent(ext.checked); close(); });
    $$('[data-cookie-open]').forEach(b => b.addEventListener('click', () => open(true)));
    if (!read()) setTimeout(() => open(false), 1400);
  }

  /* WhatsApp düğmesi */
  const waBtn = $('#waBtn'), waPop = $('#waPop');
  if (waBtn) {
    const set = on => { waPop.hidden = !on; waBtn.setAttribute('aria-expanded', on); };
    waBtn.addEventListener('click', e => { e.stopPropagation(); set(waPop.hidden); });
    document.addEventListener('click', e => { if (!waPop.hidden && !e.target.closest('#waFloat')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* menü */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = on => {
    root.classList.toggle('menu-open', on);
    burger && burger.setAttribute('aria-expanded', on);
    burger && burger.setAttribute('aria-label', on ? 'Menüyü kapat' : 'Menüyü aç');
    menu && menu.setAttribute('aria-hidden', !on);
    if (window.BM_lenis) on ? window.BM_lenis.stop() : window.BM_lenis.start();
  };
  BM.setMenu = setMenu;
  if (burger) burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  if (menu) menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) setMenu(false); });

  /* üst menü arka planı */
  const nav = $('#nav');
  BM.onScroll = y => {
    if (!nav) return;
    nav.classList.toggle('is-solid', y > 40);
  };
  addEventListener('scroll', () => { if (!window.BM_lenis) BM.onScroll(scrollY); }, { passive: true });
  BM.onScroll(scrollY);
})();
