import{FontFace,document}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cells.mjs";$run.rule=3;



import { PAD, PEN, pads, pen, inks, colors } from "./pads.mjs";
export const serves = (post, most = Infinity) => {
  
  const held = new Map(), owed = [], done = [], left = new Map(), ends = (home, n) => { const b = held.get(n); held.delete(n); if (home !== 0 && b !== undefined) post([[], null, [n, home, b]], [b]); else b?.close(); };
  
  const words = [], heads = [], ink = [], own = [], fonts = new Map(); let faced = 0;
  const hears = ([came, asked, gone, letters, faces, ended]) => {
    for (const n of ended) { document.fonts.delete(fonts.get(n)); fonts.delete(n); }
    for (const [n, name, of, how] of faces) { const f = new FontFace(name, of, how); fonts.set(n, f); document.fonts.add(f); if (f.status !== "loaded") { faced++; const is = () => { faced--; draws(); }; f.load().then(is, is); } }
    for (const l of letters) words.push(typeof l[3] === "string" ? letter(l) : cast(l));
    for (const [n, pixels] of came) { left.delete(n); ends(0, n); held.set(n, pixels); }
    for (const [id, n, wide, high, [w, h, ox, oy], smooth, how, solid] of asked) {
      const most = Math.max(1, Math.floor((PAD * PAD) / wide));
      for (let y0 = 0; y0 < high; y0 += most) {
        const rows = Math.min(most, high - y0);
        owed.push({ n, wide, high: rows, x: 0, draws: (p, x) => { const b = held.get(n); p.save(); p.beginPath(); p.rect(x, 0, wide, rows); p.clip(); p.imageSmoothingEnabled = smooth; p.imageSmoothingQuality = how; p.drawImage(b, 0, 0, b.width, b.height, x - ox, -y0 - oy, w, h); p.restore(); }, takes: (D, o, W) => { done.push([id, y0, rows, colors(D, o, W, wide, rows, solid, y0, high)]); } });
      }
    }
    for (const [n, home] of gone) left.set(n, home);
    draws();
  };
  function draws() {
    const any = faced === 0 && words.length !== 0;
    if (any || owed.length !== 0) { setTimeout(draws, 0); if (any) inks(words, hands, most); else inks(owed, () => { const cells = done.splice(0); post([cells, null], cells.map((d) => d[3].buffer)); }, 1); } else if (words.length === 0) pen(0, 1, 1);
    
    for (const [n, home] of left) if (words.length === 0 && !owed.some((o) => o.n === n)) { left.delete(n); ends(home, n); }
  }
  function hands() {
    const all = new Uint8Array(ink.reduce((n, a) => n + a.length, 0)); let q = 0; for (const a of ink) { all.set(a, q); q += a.length; }
    const colored = own.splice(0); post([[], [Int32Array.from(heads), all, colored]], [all.buffer, ...colored.map((a) => a.buffer)]); heads.length = ink.length = 0;
  }
  
  function letter([n, wide, high, css, joined, text, by, x0, y0, blur, bears]) {
    return { wide, high, x: 0, draws: (p, x) => {
      const fills = (q, x) => { q.setTransform(by, 0, 0, by, x + x0, y0); q.fillText(text, 0, 0); };
      
      if (blur > 0 && bears) { const q = pen(1, wide, high); writes(q, css, joined); fills(q, 0); shadowed(p, x, wide, high, blur, (dx) => p.drawImage(q.canvas, 0, 0, wide, high, dx, 0, wide, high)); return; }
      writes(p, css, joined); if (blur > 0) shadowed(p, x, wide, high, blur, (dx) => fills(p, dx)); else if (blur === 0) fills(p, x); else { p.lineWidth = -blur; p.setTransform(by, 0, 0, by, x + x0, y0); p.strokeText(text, 0, 0); }
    }, takes: (D, o, W) => {
      const colored = tight(D, o, W, wide, high, bears), x = X0 - 1, y = Y0 - 1, w = X1 - x + 2, h = Y1 - y + 2, at = o + y * W + x; if (X1 < 0 || (colored && blur < 0)) return void heads.push(n, 0, 0, 0, 0, 0);
      heads.push(n, x, y, w, h, +colored); if (colored) own.push(colors(D, at, W, w, h)); else ink.push(covers(D, at, W, w, h));
    } };
  }
  
  function cast([n, wide, high, { w, h, far, kx, ky, sigma, ground, ring, round, tiles, alone, smooth }]) {
    
    const pictured = (q, t, u, v) => {
      const b = held.get(t.n), pw = t.w * t.inW, ph = t.h * t.inH, x0 = Math.max(u, 0), y0 = Math.max(v, 0), x1 = Math.min(u + pw, w), y1 = Math.min(v + ph, h); if (!b?.width || x1 <= x0 || y1 <= y0) return;
      q.imageSmoothingEnabled = !t.exact || pw * kx < b.width * t.sw; q.imageSmoothingQuality = smooth; q.drawImage(b, (t.sx + ((x0 - u) / pw) * t.sw) * b.width, (t.sy + ((y0 - v) / ph) * t.sh) * b.height, ((x1 - x0) / pw) * t.sw * b.width, ((y1 - y0) / ph) * t.sh * b.height, x0, y0, x1 - x0, y1 - y0);
    };
    return { wide, high, x: 0, draws: (p, x) => {
      if (alone) { shadowed(p, x, wide, high, sigma * kx, (dx) => { p.setTransform(kx, 0, 0, ky, dx + far * kx, far * ky); pictured(p, tiles[0], tiles[0].x, tiles[0].y); }); return; }
      const q = pen(1, wide, high); q.save(); q.setTransform(kx, 0, 0, ky, far * kx, far * ky);
      const edge = (d) => q.roundRect(d[3], d[0], Math.max(w - d[1] - d[3], 0), Math.max(h - d[0] - d[2], 0), round.map((r, i) => ({ x: Math.max(r - d[i === 1 || i === 2 ? 1 : 3], 0), y: Math.max(r - d[i < 2 ? 0 : 2], 0) })));
      q.beginPath(); edge([0, 0, 0, 0]); q.clip(); if (ground > 0) { q.globalAlpha = ground; q.fillRect(0, 0, w, h); q.globalAlpha = 1; }
      for (const t of tiles) for (let v = t.ay ? t.y - Math.ceil(t.y / t.h) * t.h : t.y; v < h; v += t.ay ? Math.max(t.h, 1 / ky) : Infinity) for (let u = t.ax ? t.x - Math.ceil(t.x / t.w) * t.w : t.x; u < w; u += t.ax ? Math.max(t.w, 1 / kx) : Infinity) if (t.n < 0) q.fillRect(u, v, t.w, t.h); else pictured(q, t, u, v);
      
      const d = ring.map(([i]) => i), out = [[0, 0], [w, 0], [w, h], [0, h]], into = out.map(([x, y]) => { const a = x === 0 ? d[3] : d[1], b = y === 0 ? d[0] : d[2], k = Math.min(w / 2 / (a || Infinity), h / 2 / (b || Infinity)) || Math.max(w / 2 / (a || Infinity), h / 2 / (b || Infinity)); return [x === 0 ? a * k : w - a * k, y === 0 ? b * k : h - b * k]; });
      for (let s = 0; s < 4; s++) if (d[s] > 0 && ring[s][1] > 0) { const e = (s + 1) & 3; q.save(); q.beginPath(); for (const c of [out[s], out[e], into[e], into[s]]) q.lineTo(c[0], c[1]); q.clip(); q.beginPath(); edge([0, 0, 0, 0]); edge(d); q.globalAlpha = ring[s][1]; q.fill("evenodd"); q.restore(); }
      q.restore();
      shadowed(p, x, wide, high, sigma * kx, (dx) => p.drawImage(q.canvas, 0, 0, wide, high, dx, 0, wide, high));
    }, takes: (D, o, W) => { heads.push(n, 0, 0, wide, high, 0); ink.push(covers(D, o, W, wide, high)); } };
  }
  return hears;
};


function writes(p, css, joined) { if (p !== pads[0] || PEN.font !== css) { p.font = css; if (p === pads[0]) PEN.font = css; } if (p !== pads[0] || joined !== PEN.joined) { p.textRendering = joined ? "geometricPrecision" : "auto"; if (p === pads[0]) PEN.joined = joined; } }

const ASIDE = 16384;
function shadowed(p, x, wide, high, sigma, draws) { p.save(); p.setTransform(1, 0, 0, 1, 0, 0); p.beginPath(); p.rect(x, 0, wide, high); p.clip(); p.shadowColor = "#fff"; p.shadowBlur = 2 * sigma; p.shadowOffsetX = ASIDE; draws(x - ASIDE); p.restore(); }

function covers(D, o, W, wide, high) { const to = new Uint8Array(wide * high); let q = 0; for (let v = 0; v < high; v++) for (let u = 0, k = o + v * W; u < wide; u++) to[q++] = D[k++] >>> 24; return to; }

let X0 = 0, Y0 = 0, X1 = 0, Y1 = 0;
function tight(D, o, W, w, h, bears) {
  let own = false; X0 = w; Y0 = h; X1 = Y1 = -1;
  for (let y = 1; y < h - 1; y++) for (let x = 1, k = o + y * W + 1; x < w - 1; x++, k++) {
    const c = D[k], a = c >>> 24; if (a === 0) continue;
    if (x < X0) X0 = x; if (x > X1) X1 = x; if (y < Y0) Y0 = y; Y1 = y;
    if (bears && !own && a > 32 && ((c & 255) < 232 || ((c >>> 8) & 255) < 232 || ((c >>> 16) & 255) < 232)) own = true;
  }
  return own;
}

;$run.rule=2;$module("boxes/cells.mjs",$m,{});
