/* 3D ürün görüntüleyici (three.js) */
import { createViewer, PRODUCTS } from './models.js';

const $ = (s, r = document) => r.querySelector(s);
const dlg = $('#v3d'), scene = $('#v3Scene'), canvas = $('#v3Canvas'), hint = $('#v3Hint');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700;
const V = createViewer(canvas, { shadowSize: small ? 1024 : 2048, pixelRatio: Math.min(devicePixelRatio, small ? 1.75 : 2) });

const LIM = 90, POL_MIN = 58, POL_MAX = 86;
let cur = 0, az = -28, pol = 74, zoom = 1, vAz = 0, auto = !reduce, dir = 1, idle = 0, drag = null, raf = 0, last = 0, dirty = true;

function size() { const r = scene.getBoundingClientRect(); V.resize(Math.max(1, r.width), Math.max(1, r.height)); dirty = true; }
function load(i) {
  cur = (i + PRODUCTS.length) % PRODUCTS.length; const p = PRODUCTS[cur];
  V.load(p.id); az = -28; pol = 74; zoom = 1; vAz = 0; dir = 1; dirty = true;
  $('#v3Name').textContent = p.n; $('#v3Cat').textContent = p.c;
  $('#v3Wa').href = `https://wa.me/905344649701?text=${encodeURIComponent(`Merhaba, sitenizdeki "${p.n}" benzeri bir ürün yaptırmak istiyorum.`)}`;
}
function tick(t) {
  const dt = Math.min(50, t - (last || t)); last = t;
  if (!drag) {
    if (Math.abs(vAz) > .01) { az += vAz * dt / 16; vAz *= Math.pow(.9, dt / 16); dirty = true; }
    else if (auto && t > idle) { az += dir * .012 * dt; if (az > 55) dir = -1; if (az < -55) dir = 1; dirty = true; }
  }
  if (az > LIM || az < -LIM) { az = Math.max(-LIM, Math.min(LIM, az)); vAz = 0; }
  if (dirty) { V.frame(az, pol, zoom); V.render(); dirty = false; }
  raf = requestAnimationFrame(tick);
}
const ptrs = new Map(); let pinch0 = 0, zoom0 = 1;
scene.addEventListener('pointerdown', e => {
  ptrs.set(e.pointerId, e); scene.setPointerCapture(e.pointerId);
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); zoom0 = zoom; drag = null; return; }
  drag = { x: e.clientX, y: e.clientY, az, pol, t: performance.now() }; vAz = 0; scene.classList.add('is-drag'); hint.classList.add('is-off');
});
scene.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, e);
  if (ptrs.size === 2 && pinch0) { const [a, b] = [...ptrs.values()]; setZoom(zoom0 * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch0); return; }
  if (!drag) return;
  const now = performance.now(), n = Math.max(-LIM, Math.min(LIM, drag.az - (e.clientX - drag.x) * .4));
  vAz = (n - az) / Math.max(1, (now - (drag.lt || drag.t)) / 16); drag.lt = now;
  az = n; pol = Math.max(POL_MIN, Math.min(POL_MAX, drag.pol - (e.clientY - drag.y) * .15)); dirty = true;
});
const end = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; if (ptrs.size === 0 && drag) { drag = null; scene.classList.remove('is-drag'); idle = performance.now() + 2500; dir = az > 0 ? -1 : 1; } };
scene.addEventListener('pointerup', end); scene.addEventListener('pointercancel', end);
function setZoom(z) { zoom = Math.max(.7, Math.min(2.4, z)); dirty = true; }
scene.addEventListener('wheel', e => { e.preventDefault(); setZoom(zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
$('#v3In').addEventListener('click', () => setZoom(zoom * 1.2));
$('#v3Out').addEventListener('click', () => setZoom(zoom / 1.2));
const rot = $('#v3Rot');
rot.addEventListener('click', () => { auto = !auto; rot.classList.toggle('is-on', auto); idle = 0; });
$('#v3Prev').addEventListener('click', () => load(cur - 1));
$('#v3Next').addEventListener('click', () => load(cur + 1));
dlg.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { az = Math.max(-LIM, az - 15); dirty = true; } if (e.key === 'ArrowRight') { az = Math.min(LIM, az + 15); dirty = true; }
  if (e.key === 'PageUp') load(cur - 1); if (e.key === 'PageDown') load(cur + 1);
});
dlg.addEventListener('close', () => { cancelAnimationFrame(raf); raf = 0; });
addEventListener('resize', () => { if (dlg.open) size(); });

export function open(i) {
  auto = !reduce; rot.classList.toggle('is-on', auto); hint.classList.remove('is-off');
  size(); load(i); idle = performance.now() + 1200; last = 0;
  scene.classList.add('is-ready');
  if (!raf) raf = requestAnimationFrame(tick);
}
window.BM_v3 = { open, get az() { return az; } };
