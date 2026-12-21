/* Birlik Mobilya — ölçülü 3D mobilya modelleri (metre) */
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/RoundedBoxGeometry.js';

/* ---------- dokular ---------- */
const texCache = {};
function canvasTex(key, w, h, draw, repeat) {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; if (repeat) t.repeat.set(...repeat);
  return (texCache[key] = t);
}
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function woodTex(key, base, dark, seed = 7) {
  return canvasTex(key, 1024, 1024, (g, w, h) => {
    const r = rnd(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {           // damarlar (dikey)
      const x = r() * w, amp = 6 + r() * 26, fr = 0.002 + r() * 0.006, ph = r() * 6.28;
      g.strokeStyle = dark; g.globalAlpha = 0.04 + r() * 0.14; g.lineWidth = 0.6 + r() * 2.6;
      g.beginPath();
      for (let y = 0; y <= h; y += 8) { const xx = x + Math.sin(y * fr + ph) * amp + Math.sin(y * fr * 3.1) * amp * .2; y ? g.lineTo(xx, y) : g.moveTo(xx, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
    const img = g.getImageData(0, 0, w, h), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 10; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    g.putImageData(img, 0, 0);
  });
}
const terrazzo = () => canvasTex('terrazzo', 1024, 1024, (g, w, h) => {
  const r = rnd(11); g.fillStyle = '#e9e2d6'; g.fillRect(0, 0, w, h);
  const cols = ['#5c524a', '#8b7d70', '#2b2724', '#b9ab98', '#a1866b', '#d7cdbd'];
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = cols[(r() * cols.length) | 0]; g.globalAlpha = .55 + r() * .45;
    const x = r() * w, y = r() * h, s = 2 + r() * 9; g.beginPath();
    g.ellipse(x, y, s, s * (.5 + r() * .6), r() * 3, 0, 6.29); g.fill();
  }
  g.globalAlpha = 1;
});
const marble = () => canvasTex('marble', 1024, 1024, (g, w, h) => {
  const r = rnd(5); g.fillStyle = '#f1efea'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = '#9a958d'; g.globalAlpha = .08 + r() * .22; g.lineWidth = .6 + r() * 2.2; g.beginPath();
    let x = r() * w, y = 0; g.moveTo(x, y);
    while (y < h) { x += (r() - .5) * 60; y += 20 + r() * 40; g.lineTo(x, y); }
    g.stroke();
  }
  g.globalAlpha = 1;
});
const fireTex = () => canvasTex('fire', 512, 128, (g, w, h) => {
  const r = rnd(3);
  const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#ff3a10'); gr.addColorStop(.45, '#ff8a2a'); gr.addColorStop(1, '#2a0d05');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = r() * w, fh = h * (.35 + r() * .55), fw = 8 + r() * 22;
    const fg = g.createLinearGradient(0, h, 0, h - fh); fg.addColorStop(0, 'rgba(255,240,170,.95)'); fg.addColorStop(.5, 'rgba(255,150,40,.7)'); fg.addColorStop(1, 'rgba(255,80,20,0)');
    g.fillStyle = fg; g.beginPath(); g.moveTo(x - fw, h); g.quadraticCurveTo(x - fw * .3, h - fh * .6, x, h - fh); g.quadraticCurveTo(x + fw * .3, h - fh * .6, x + fw, h); g.fill();
  }
  g.fillStyle = '#3b1a0c'; for (let i = 0; i < 9; i++) { g.fillRect(r() * w, h - 14 - r() * 8, 40 + r() * 60, 10); }
});
const screenTex = () => canvasTex('screen', 512, 300, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1c1f24'); gr.addColorStop(.5, '#0b0c0e'); gr.addColorStop(1, '#15171b');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * .55, 0); g.lineTo(w * .25, h); g.lineTo(0, h); g.fill();
});

/* ---------- malzemeler ---------- */
function mats() {
  const P = (o) => new THREE.MeshPhysicalMaterial(o);
  const oak = woodTex('oak', '#b98b5e', '#6e4a2c', 7), walnut = woodTex('walnut', '#7a5236', '#3a2416', 13), oakV = oak.clone(); oakV.needsUpdate = true;
  return {
    white: P({ color: '#efece6', roughness: .32, clearcoat: .5, clearcoatRoughness: .25 }),
    whiteMatte: P({ color: '#eeebe4', roughness: .6 }),
    grey: P({ color: '#b3aea4', roughness: .5, clearcoat: .25, clearcoatRoughness: .4 }),
    antr: P({ color: '#3b3f3e', roughness: .45, clearcoat: .3, clearcoatRoughness: .35 }),
    black: P({ color: '#141414', roughness: .45, metalness: .3 }),
    blackMetal: P({ color: '#1b1b1b', roughness: .3, metalness: .75 }),
    chrome: P({ color: '#d9dcdf', roughness: .12, metalness: 1 }),
    gold: P({ color: '#c49a5a', roughness: .3, metalness: 1 }),
    oak: P({ map: oak, roughness: .55, clearcoat: .15 }),
    walnut: P({ map: walnut, roughness: .5, clearcoat: .2 }),
    terrazzo: P({ map: terrazzo(), roughness: .35, clearcoat: .4 }),
    marble: P({ map: marble(), roughness: .25, clearcoat: .5 }),
    ceramic: P({ color: '#f7f6f2', roughness: .15, clearcoat: .8 }),
    glass: P({ color: '#dfe9e6', roughness: .04, metalness: 0, transparent: true, opacity: .1, envMapIntensity: 1.4, depthWrite: false }),
    glassItem: P({ color: '#fff4e2', roughness: .05, transparent: true, opacity: .6, emissive: '#6b4a20', emissiveIntensity: .4, envMapIntensity: 1.6, depthWrite: false }),
    mirror: P({ color: '#e8ecef', roughness: .03, metalness: 1 }),
    led: new THREE.MeshBasicMaterial({ color: '#ffd9a0' }),
    ledWhite: new THREE.MeshBasicMaterial({ color: '#fff4e0' }),
    warmBack: P({ color: '#f3e3c4', roughness: .6, emissive: '#c08a3e', emissiveIntensity: 1.1 }),
    fire: new THREE.MeshBasicMaterial({ map: fireTex() }),
    screen: P({ map: screenTex(), roughness: .15, clearcoat: 1 }),
    wall: P({ color: '#e6e1d8', roughness: .85 }),
    plate: P({ color: '#fbfaf7', roughness: .2, clearcoat: .6 }),
  };
}

/* ---------- yardımcılar ---------- */
function mk(g, M) {
  const add = (mesh) => { mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh; };
  // kutu: x,z merkez; y alt kenar
  const box = (w, h, d, mat, x = 0, y = 0, z = 0, r = 0.004) => {
    const rr = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    const geo = rr > 0.0005 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new THREE.BoxGeometry(w, h, d);
    const m = add(new THREE.Mesh(geo, mat)); m.position.set(x, y + h / 2, z); return m;
  };
  const cyl = (rt, rb, h, mat, x, y, z, seg = 32, open = false) => { const m = add(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat)); m.position.set(x, y + h / 2, z); return m; };
  const bar = (len, x, y, z, mat = M.black, horiz = false, t = 0.012) => horiz ? box(len, t, t * 1.6, mat, x, y - t / 2, z, 0.003) : box(t, len, t * 1.6, mat, x, y - len / 2, z, 0.003);
  // içi boş gövde (önü açık): x,z merkez, y alt
  const shell = (w, h, d, mat, x, y, z, t = .018) => {
    box(w, t, d, mat, x, y, z, .002); box(w, t, d, mat, x, y + h - t, z, .002);
    box(t, h, d, mat, x - w / 2 + t / 2, y, z, .002); box(t, h, d, mat, x + w / 2 - t / 2, y, z, .002);
    box(w, h, t, mat, x, y, z - d / 2 + t / 2, .002);
  };
  // cam kapak: ince çerçeve + cam
  const glassDoor = (w, h, x, y, zf, frame, glass, f = .022) => {
    box(w, f, .02, frame, x, y, zf, .002); box(w, f, .02, frame, x, y + h - f, zf, .002);
    box(f, h, .02, frame, x - w / 2 + f / 2, y, zf, .002); box(f, h, .02, frame, x + w / 2 - f / 2, y, zf, .002);
    box(w - f, h - f, .005, glass, x, y + f / 2, zf + .002, 0);
  };
  const light = (color, inten, dist, x, y, z) => { const l = new THREE.PointLight(color, inten * 5, dist * 1.3, 2); l.position.set(x, y, z); g.add(l); return l; };
  return { add, box, cyl, bar, light, shell, glassDoor };
}
// tekrar eden kapak dizisi
function doors(B, n, x0, totalW, y0, h, zf, mat, gap = 0.004, t = 0.018) {
  const w = (totalW - gap * (n + 1)) / n; const out = [];
  for (let i = 0; i < n; i++) out.push({ x: x0 + gap + w / 2 + i * (w + gap), w, m: B.box(w, h, t, mat, x0 + gap + w / 2 + i * (w + gap), y0, zf + t / 2, 0.003) });
  return out;
}
function glassware(B, M, x0, x1, y, z, seed) {
  const r = rnd(seed); let x = x0 + 0.04;
  while (x < x1 - 0.05) {
    const k = r();
    if (k < .45) { const h = .09 + r() * .07; B.cyl(.03, .024, h, M.glassItem, x, y, z, 20, true); x += .075; }
    else if (k < .75) { B.cyl(.11, .1, .012, M.plate, x + .06, y, z - .02, 32); B.cyl(.1, .09, .012, M.plate, x + .06, y + .013, z - .02, 32); x += .25; }
    else { B.cyl(.045, .03, .06, M.plate, x, y, z, 24); B.cyl(.06, .06, .006, M.plate, x, y, z, 24); x += .12; }
  }
}

/* ---------- ürünler ---------- */
const BUILD = {
  'giyinme-gri'(g, M, B) {
    const W = 2.7, H = 2.5, D = 0.6;
    B.box(W, H, D - .02, M.grey, 0, 0, -.01, .004);                 // gövde
    B.box(W, .08, .02, M.antr, 0, 0, D / 2 - .01, .002);           // baza
    B.box(W, .1, .02, M.antr, 0, H - .1, D / 2 - .01, .002);       // üst bant
    const ds = doors(B, 6, -W / 2, W, .085, H - .19, D / 2 - .02, M.grey);
    [0, 2, 4].forEach(i => { const z = D / 2 + .012; B.bar(.62, ds[i].x + ds[i].w / 2 - .05, 1.45, z, M.black); B.bar(.62, ds[i + 1].x - ds[i + 1].w / 2 + .05, 1.45, z, M.black); });
    return { W, H, D };
  },
  'gardirop-aynali'(g, M, B) {
    const W = 3.0, H = 2.5, D = 0.6, f = .045;
    B.box(W, H, D - .02, M.whiteMatte, 0, 0, -.01, .004);
    B.box(f, H, D, M.walnut, -W / 2 + f / 2, 0, 0, .003); B.box(f, H, D, M.walnut, W / 2 - f / 2, 0, 0, .003);
    B.box(W, .07, D, M.walnut, 0, H - .07, 0, .003); B.box(W, .09, D, M.walnut, 0, 0, 0, .003);
    const iw = W - 2 * f, x0 = -iw / 2, zf = D / 2 - .02, n = 6, gap = .004, w = (iw - gap * 7) / 6;
    const lowH = .62, rail = .07, y0 = .09, upY = y0 + lowH + rail, upH = H - .07 - upY - .004;
    B.box(iw, rail, .02, M.walnut, 0, y0 + lowH, zf + .01, .002);
    for (let i = 0; i < n; i++) {
      const x = x0 + gap + w / 2 + i * (w + gap), mid = i === 2 || i === 3;
      B.box(w, upH, .018, mid ? M.white : M.white, x, upY, zf + .009, .003);
      if (mid) B.box(w - .07, upH - .09, .006, M.mirror, x, upY + .045, zf + .02, .002);
      B.box(w, lowH - .004, .018, mid ? M.walnut : M.white, x, y0 + .002, zf + .009, .003);
    }
    [[0, 1], [4, 5]].forEach(([a, b]) => { const xa = x0 + gap + w / 2 + a * (w + gap) + w / 2 - .045, xb = x0 + gap + w / 2 + b * (w + gap) - w / 2 + .045; B.bar(.32, xa, 1.45, zf + .03, M.chrome); B.bar(.32, xb, 1.45, zf + .03, M.chrome); B.bar(.14, xa, .52, zf + .03, M.chrome); B.bar(.14, xb, .52, zf + .03, M.chrome); });
    [2, 3].forEach(i => { const x = x0 + gap + w / 2 + i * (w + gap) + (i === 2 ? w / 2 - .045 : -w / 2 + .045); B.bar(.14, x, .52, zf + .03, M.chrome); });
    return { W, H, D };
  },
  'giyinme-beyaz'(g, M, B) {
    const D = .6, W1 = 1.65, W2 = 1.15, H1 = 2.5, H2 = 2.2, W = W1 + W2;
    const xA = -W / 2 + W1 / 2, xB = W / 2 - W2 / 2;
    B.box(W1, H1, D - .02, M.whiteMatte, xA, 0, -.01, .004); B.box(W2, H2, D - .02, M.whiteMatte, xB, 0, -.01, .004);
    B.box(W, .08, .02, M.whiteMatte, 0, 0, D / 2 - .03, .002);
    const a = doors(B, 3, -W / 2, W1, .085, H1 - .09, D / 2 - .02, M.white), b = doors(B, 2, -W / 2 + W1, W2, .085, H2 - .09, D / 2 - .02, M.white);
    const hz = D / 2 + .014;
    B.bar(.2, a[0].x + a[0].w / 2 - .05, 1.25, hz, M.black, false, .014); B.bar(.2, a[1].x + a[1].w / 2 - .05, 1.25, hz, M.black, false, .014); B.bar(.2, a[2].x - a[2].w / 2 + .05, 1.25, hz, M.black, false, .014);
    B.bar(.2, b[0].x + b[0].w / 2 - .05, 1.25, hz, M.black, false, .014); B.bar(.2, b[1].x - b[1].w / 2 + .05, 1.25, hz, M.black, false, .014);
    return { W, H: H1, D };
  },
  'tv-somine'(g, M, B) {
    const W = 2.9, H = 2.45, D = .42;
    B.box(W, H, .03, M.wall, 0, 0, -D / 2 + .015, .002);            // arka panel
    const slats = (cx) => {
      const pw = .62, n = 13, sw = pw / n;
      B.box(pw, H - .02, .02, M.black, cx, .01, -D / 2 + .04, .002);
      for (let i = 0; i < n; i++) B.box(sw * .62, H - .02, .03, M.black, cx - pw / 2 + sw / 2 + i * sw, .01, -D / 2 + .065, .003);
      B.box(.012, .62, .02, M.led, cx, 1.35, -D / 2 + .09, 0); B.light('#ffcf8a', .5, 1.2, cx, 1.65, -D / 2 + .2);
    };
    slats(-W / 2 + .31); slats(W / 2 - .31);
    B.box(1.05, .6, .035, M.black, 0, 1.38, -D / 2 + .05, .006); B.box(1.0, .56, .005, M.screen, 0, 1.4, -D / 2 + .07, 0);
    B.box(.9, .07, .07, M.black, 0, 1.15, -D / 2 + .06, .01);         // ses çubuğu
    const cy = .32, ch = .42, cd = .4;
    B.box(W - .1, ch, cd, M.white, 0, cy, -D / 2 + .03 + cd / 2, .006);
    B.box(1.1, .3, .02, M.black, 0, cy + .06, -D / 2 + .03 + cd + .001, .002);
    B.box(1.04, .25, .01, M.fire, 0, cy + .085, -D / 2 + .03 + cd + .012, 0);
    B.light('#ff8a3c', 1.2, 1.6, 0, cy + .2, .5);
    B.box(.9, .006, .02, M.led, 0, cy - .006, -D / 2 + .25, 0);
    return { W, H, D };
  },
  'tv-ahsap'(g, M, B) {
    const W = 2.9, H = 2.4, D = .46;
    B.box(W, H, .03, M.wall, 0, 0, -D / 2 + .015, .002);
    const slats = (cx, pw) => { const n = 12, sw = pw / n; B.box(pw, H - .02, .015, M.walnut, cx, .01, -D / 2 + .038, .002); for (let i = 0; i < n; i++) B.box(sw * .6, H - .02, .028, M.oak, cx - pw / 2 + sw / 2 + i * sw, .01, -D / 2 + .06, .003); };
    slats(-W / 2 + .36, .72); slats(W / 2 - .36, .72);
    B.box(1.46, .95, .06, M.white, 0, 1.0, -D / 2 + .06, .01);
    B.box(1.4, .012, .02, M.ledWhite, 0, .995, -D / 2 + .045, 0); B.light('#fff1d8', .6, 1.4, 0, .95, -D / 2 + .25);
    B.box(1.12, .64, .035, M.black, 0, 1.15, -D / 2 + .11, .006); B.box(1.07, .6, .005, M.screen, 0, 1.17, -D / 2 + .13, 0);
    const cw = 2.3, ch = .36, cd = .42, cy = .28, zc = -D / 2 + .03 + cd / 2;
    B.box(cw, ch, cd, M.white, 0, cy, zc, .006);
    doors(B, 3, -cw / 2, cw, cy + .006, ch - .012, zc + cd / 2 - .004, M.white, .006, .012);
    [-1, 0, 1].forEach(k => B.box(.022, .07, .02, M.black, k * cw / 3, cy + .22, zc + cd / 2 + .018, .004));
    B.cyl(.03, .045, .22, M.black, .25, cy + ch, zc, 24); B.cyl(.06, .06, .02, M.black, .25, cy + ch, zc, 24);
    return { W, H, D };
  },
  'mutfak-antrasit'(g, M, B) {
    const D = .6, bw = 1.25, tw = .7, W = bw + tw, H = 2.3, xb = -W / 2 + bw / 2, xt = W / 2 - tw / 2;
    B.box(bw, .1, D - .06, M.black, xb, 0, -.03, .002);
    B.box(bw, .76, D - .02, M.antr, xb, .1, -.01, .004);
    const zf = D / 2 - .02;
    const dw = bw * .58, dx = -W / 2 + dw / 2 + .003;
    [0, 1, 2].forEach(i => { B.box(dw - .006, .245, .018, M.antr, dx, .104 + i * .25, zf + .009, .003); B.bar(.22, dx, .104 + i * .25 + .19, zf + .03, M.black, true); });
    B.box(bw - dw - .006, .746, .018, M.antr, -W / 2 + dw + (bw - dw) / 2, .104, zf + .009, .003);
    B.bar(.3, -W / 2 + dw + .04, .8, zf + .03, M.black);
    B.box(bw + .02, .04, D + .01, M.terrazzo, xb, .86, 0, .004);
    B.box(bw, .6, .02, M.terrazzo, xb, .9, -D / 2 + .01, .002);
    const uy = 1.5, uh = .8, ud = .34, uz = -D / 2 + ud / 2;
    B.shell(bw, uh, ud, M.black, xb, uy, uz);
    B.box(bw - .04, uh - .04, .006, M.warmBack, xb, uy + .02, -D / 2 + .02, 0);
    B.box(bw - .04, .016, ud - .04, M.glass, xb, uy + uh / 2, uz, .002);
    const n = 4, gw = (bw - .005 * 5) / n;
    for (let i = 0; i < n; i++) {
      const x = -W / 2 + .005 + gw / 2 + i * (gw + .005);
      B.glassDoor(gw, uh, x, uy, uz + ud / 2 + .01, M.blackMetal, M.glass);
    }
    glassware(B, M, -W / 2 + .03, -W / 2 + bw - .03, uy + uh / 2 + .01, uz - .02, 5);
    B.box(bw - .06, .006, .02, M.led, xb, uy - .006, uz + .1, 0); B.light('#ffd49a', .8, 1.2, xb, uy - .1, uz + .2);
    B.box(tw, H, D - .02, M.antr, xt, 0, -.01, .004);
    const td = doors(B, 1, W / 2 - tw, tw, .1, H - .1, zf, M.antr);
    B.box(tw - .01, .1, .02, M.black, xt, 0, zf - .01, .002);
    B.bar(.8, td[0].x - tw / 2 + .06, 1.55, zf + .03, M.black);
    return { W, H, D };
  },
  'vitrin-isikli'(g, M, B) {
    const D = .45, lw = 1.0, cw = .62, W = lw + cw + .01, H = 2.35, xl = -W / 2 + lw / 2, xc = W / 2 - cw / 2;
    B.box(lw, .08, D - .06, M.black, xl, 0, -.03, .002);
    B.box(lw, .78, D - .02, M.grey, xl, .08, -.01, .004);
    doors(B, 2, -W / 2, lw, .084, .772, D / 2 - .02, M.grey);
    B.box(lw + .01, .035, D + .01, M.oak, xl, .86, 0, .003);
    B.box(lw, .55, .02, M.oak, xl, .895, -D / 2 + .01, .002);
    B.box(.11, .08, .07, M.white, xl - .2, 1.15, -D / 2 + .05, .003); B.box(.11, .08, .07, M.white, xl + .2, 1.15, -D / 2 + .05, .003);
    B.box(.18, .22, .2, M.black, xl + .3, .895, -.02, .02); B.cyl(.06, .06, .2, M.blackMetal, xl - .25, .895, 0, 24);
    // üst cam dolap
    const uy = 1.45, uh = .9, ud = .36, uz = -D / 2 + ud / 2;
    B.shell(lw, uh, ud, M.black, xl, uy, uz);
    B.box(lw - .04, uh - .04, .006, M.warmBack, xl, uy + .02, -D / 2 + .02, 0);
    [uy + uh * .36, uy + uh * .68].forEach(y => { B.box(lw - .05, .012, ud - .04, M.glass, xl, y, uz, .002); glassware(B, M, -W / 2 + .03, -W / 2 + lw - .03, y + .012, uz - .03, Math.round(y * 100)); });
    glassware(B, M, -W / 2 + .03, -W / 2 + lw - .03, uy + .02, uz - .03, 3);
    for (let i = 0; i < 2; i++) { const gw = (lw - .015) / 2, x = -W / 2 + .005 + gw / 2 + i * (gw + .005); B.glassDoor(gw, uh, x, uy, uz + ud / 2 + .01, M.blackMetal, M.glass); }
    B.light('#ffcf8a', .9, 1.2, xl, uy + uh * .8, uz + .05);
    B.box(lw - .06, .006, .02, M.led, xl, uy - .006, uz + .1, 0);
    // boy cam vitrin
    B.shell(cw, H, D, M.black, xc, 0, 0, .03);
    B.box(cw - .06, H - .1, .006, M.warmBack, xc, .05, -D / 2 + .035, 0);
    for (let i = 1; i <= 6; i++) { const y = .1 + i * (H - .2) / 7; B.box(cw - .05, .01, D - .06, M.glass, xc, y, 0, .002); glassware(B, M, W / 2 - cw + .03, W / 2 - .03, y + .01, -.02, 20 + i); }
    glassware(B, M, W / 2 - cw + .03, W / 2 - .03, .1, -.02, 19);
    B.box(.012, H - .14, .012, M.led, W / 2 - .04, .07, D / 2 - .06, 0); B.box(.012, H - .14, .012, M.led, W / 2 - cw + .04, .07, D / 2 - .06, 0);
    B.light('#ffcf8a', 1.0, 1.6, xc, 1.7, .1); B.light('#ffcf8a', .8, 1.4, xc, .7, .1);
    B.glassDoor(cw, H, xc, 0, D / 2 + .01, M.blackMetal, M.glass, .03);
    return { W, H, D };
  },
  'vestiyer'(g, M, B) {
    const W = 2.0, H = 2.4, D = .42, f = .05;
    B.box(W, f, D, M.black, 0, H - f, 0, .004); B.box(f, H, D, M.black, -W / 2 + f / 2, 0, 0, .004); B.box(f, H, D, M.black, W / 2 - f / 2, 0, 0, .004); B.box(W, f, D, M.black, 0, 0, 0, .004);
    const iw = W - 2 * f, lw = iw * .55, rw = iw - lw, xl = -W / 2 + f + lw / 2, xr = W / 2 - f - rw / 2, ih = H - 2 * f, zf = D / 2 - .03;
    B.box(lw, ih, D - .04, M.whiteMatte, xl, f, -.02, .003);
    const ld = doors(B, 2, -W / 2 + f, lw, f + .003, ih - .006, zf, M.white);
    B.bar(.26, ld[0].x + ld[0].w / 2 - .05, 1.25, zf + .03, M.black); B.bar(.26, ld[1].x - ld[1].w / 2 + .05, 1.25, zf + .03, M.black);
    const by = f, bh = .85;
    B.box(rw, bh, D - .04, M.whiteMatte, xr, by, -.02, .003);
    const rd = doors(B, 2, W / 2 - f - rw, rw, by + .003, bh - .006, zf, M.white);
    rd.forEach(d => B.bar(.14, d.x, by + .55, zf + .03, M.black));
    B.box(rw, .03, D - .02, M.white, xr, by + bh, -.01, .003);
    const th = .45; B.box(rw, th, D - .04, M.whiteMatte, xr, H - f - th, -.02, .003);
    doors(B, 1, W / 2 - f - rw, rw, H - f - th + .003, th - .006, zf, M.white); B.bar(.18, xr, H - f - th + .06, zf + .03, M.black, true);
    B.box(rw, H - f - th - by - bh - .03, .02, M.whiteMatte, xr, by + bh + .03, -D / 2 + .03, .002);
    [-1, 0, 1].forEach(k => { const x = xr + k * rw * .28; B.box(.018, .1, .06, M.black, x, 1.72, -D / 2 + .07, .004); B.box(.018, .018, .05, M.black, x, 1.64, -D / 2 + .1, .004); });
    return { W, H, D };
  },
  'banyo'(g, M, B) {
    const vw = .95, vh = .5, vd = .46, vy = .32, tw = .42, th = 1.75, td = .32, W = vw + tw + .06;
    const xv = W / 2 - vw / 2, xt = -W / 2 + tw / 2;
    B.box(W + .1, 1.95, .03, M.marble, 0, 0, -vd / 2 - .015, .002);
    // boy dolap
    B.box(tw, th, td, M.white, xt, .12, -vd / 2 + td / 2, .004);
    B.box(.02, th, td, M.oak, xt + tw / 2 - .01, .12, -vd / 2 + td / 2, .002);
    doors(B, 1, -W / 2, tw - .02, .124, th - .008, -vd / 2 + td, M.white);
    B.bar(.22, -W / 2 + tw - .08, .12 + th * .55, -vd / 2 + td + .03, M.chrome);
    // lavabo dolabı
    B.box(vw, vh, vd - .02, M.white, xv, vy, -.01, .004);
    B.box(.02, vh + .04, vd, M.oak, xv - vw / 2 + .01, vy - .02, 0, .002); B.box(.02, vh + .04, vd, M.oak, xv + vw / 2 - .01, vy - .02, 0, .002);
    [0, 1].forEach(i => { B.box(vw - .05, vh / 2 - .008, .018, M.white, xv, vy + .004 + i * vh / 2, vd / 2 - .01, .003); B.bar(.2, xv, vy + .004 + i * vh / 2 + vh / 4, vd / 2 + .02, M.chrome, true); });
    B.box(vw + .02, .05, vd + .02, M.ceramic, xv, vy + vh, 0, .012);
    const sink = new THREE.Mesh(new THREE.CylinderGeometry(.2, .16, .035, 40), M.ceramic); sink.scale.set(1.25, 1, .75); sink.position.set(xv, vy + vh + .035, .02); g.add(sink);
    B.cyl(.012, .014, .2, M.chrome, xv, vy + vh + .05, -vd / 2 + .06, 20); B.box(.022, .02, .1, M.chrome, xv, vy + vh + .23, -vd / 2 + .1, .008);
    return { W, H: 1.9, D: vd };
  },
  'masa-modern'(g, M, B) {
    const W = 1.8, D = .9, H = .75, t = .04;
    B.box(W, t, D, M.oak, 0, H - t, 0, .008);
    const leg = (x) => {
      const s = new THREE.Shape(); s.moveTo(-.35, 0); s.lineTo(.35, 0); s.lineTo(.05, H - t); s.lineTo(-.05, H - t); s.lineTo(-.35, 0);
      const hole = new THREE.Path(); hole.moveTo(-.27, .04); hole.lineTo(.27, .04); hole.lineTo(.02, H - t - .06); hole.lineTo(-.02, H - t - .06); hole.lineTo(-.27, .04); s.holes.push(hole);
      const geo = new THREE.ExtrudeGeometry(s, { depth: .04, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2 });
      geo.translate(0, 0, -.02); const m = B.add(new THREE.Mesh(geo, M.blackMetal)); m.rotation.y = Math.PI / 2; m.position.set(x, 0, 0);
      B.box(.04, .03, D * .7, M.blackMetal, x, H - t - .03, 0, .004);
    };
    leg(-W / 2 + .3); leg(W / 2 - .3);
    B.box(W - .6, .03, .04, M.blackMetal, 0, H - t - .03, 0, .004);
    return { W, H, D };
  },
};

export const PRODUCTS = [
  { id: 'giyinme-gri', n: 'Gri giyinme dolabı', c: 'Giyinme' },
  { id: 'vitrin-isikli', n: 'Işıklı vitrin ve kahve köşesi', c: 'Vitrin' },
  { id: 'tv-somine', n: 'Şömineli TV ünitesi', c: 'TV ünitesi' },
  { id: 'gardirop-aynali', n: 'Aynalı gardırop', c: 'Yatak odası' },
  { id: 'mutfak-antrasit', n: 'Antrasit mutfak dolabı', c: 'Mutfak' },
  { id: 'vestiyer', n: 'Antre vestiyer dolabı', c: 'Antre' },
  { id: 'tv-ahsap', n: 'Ahşap çıtalı TV ünitesi', c: 'TV ünitesi' },
  { id: 'masa-modern', n: 'Modern yemek masası', c: 'Yemek alanı' },
  { id: 'giyinme-beyaz', n: 'Beyaz giyinme dolabı', c: 'Giyinme' },
  { id: 'banyo', n: 'Banyo dolabı ve boy dolabı', c: 'Banyo' },
];

/* ---------- sahne ---------- */
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';
export { THREE };

export function createViewer(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.capture });
  renderer.setPixelRatio(opts.pixelRatio || Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .75;
  const camera = new THREE.PerspectiveCamera(30, 1, .05, 100);
  const hemi = new THREE.HemisphereLight('#fff6ea', '#3a2f26', .35); scene.add(hemi);
  const key = new THREE.DirectionalLight('#fff2e2', 2.2); key.castShadow = true;
  key.shadow.mapSize.set(opts.shadowSize || 2048, opts.shadowSize || 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 6;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#e8eef5', .5); scene.add(fill);
  const M = mats();
  let group = null, info = null;
  const pedMat = new THREE.MeshPhysicalMaterial({ color: '#f4f1ec', roughness: .55, clearcoat: .2 });
  const floorMat = new THREE.ShadowMaterial({ opacity: .42 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  let ped = null;
  const shTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.55, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, toneMapped: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = .002; contact.renderOrder = 1; scene.add(contact);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, toneMapped: false }));
  glow.rotation.x = -Math.PI / 2; scene.add(glow);
  function load(id) {
    if (group) { scene.remove(group); group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    if (ped) { scene.remove(ped); ped.geometry.dispose(); }
    group = new THREE.Group(); const B = mk(group, M);
    const dim = BUILD[id](group, M, B);
    const box = new THREE.Box3().setFromObject(group); const c = box.getCenter(new THREE.Vector3());
    group.position.x -= c.x; group.position.z -= (box.min.z + box.max.z) / 2;
    const span = Math.hypot(dim.W, dim.D);
    const R = span / 2 * 1.02 + .12, ph = Math.max(.1, R * .1), e = ph * .3;
    const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R - e, 0)];
    for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i / 6 * Math.PI / 2; pts.push(new THREE.Vector2(R - e + Math.cos(a) * e, e + Math.sin(a) * e)); }
    for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; pts.push(new THREE.Vector2(R - e + Math.cos(a) * e, ph - e + Math.sin(a) * e)); }
    pts.push(new THREE.Vector2(0, ph));
    ped = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), pedMat); ped.position.y = -ph; ped.receiveShadow = true; ped.castShadow = true;
    scene.add(ped, group);
    floor.position.y = -ph - .001;
    const H = box.max.y;
    contact.scale.set(dim.W * 1.25 + .3, Math.max(dim.D * 1.9, .5) + .2, 1);
    glow.scale.set(R * 2.9, R * 2.9, 1); glow.position.y = -ph - .002;
    key.position.set(-R * 1.6, H * 1.8 + R, R * 1.1); key.target.position.set(0, H * .3, 0);
    const sc = key.shadow.camera; const ext = R * 1.6; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = .1; sc.far = R * 8 + H * 3; sc.updateProjectionMatrix();
    fill.position.set(R * 2, H, R);
    info = { R, ph, H, W: dim.W, D: dim.D, target: new THREE.Vector3(0, (H - ph) * .45, 0) };
    return info;
  }
  function frame(az, pol, zoom = 1) {      // az: yatay açı (derece), pol: dikey (derece, 90=yatay)
    info.target.set(0, (info.H - info.ph) / 2, 0);
    const r = Math.hypot(info.R, (info.H + info.ph) / 2) * .93;
    const dist = r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) / zoom * Math.max(1, 1 / camera.aspect);
    const a = THREE.MathUtils.degToRad(az), p = THREE.MathUtils.degToRad(pol);
    camera.position.set(Math.sin(a) * Math.sin(p) * dist, info.target.y + Math.cos(p) * dist, Math.cos(a) * Math.sin(p) * dist);
    camera.lookAt(info.target);
    return dist;
  }
  function resize(w, h) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const render = () => renderer.render(scene, camera);
  return { renderer, scene, camera, load, frame, resize, render, get info() { return info; } };
}
