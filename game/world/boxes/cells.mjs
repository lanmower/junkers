import{FontFace,document}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cells.mjs";$run.rule=3;



import { PAD, PEN, pads, pen, inks, colors, Queue } from "./pads.mjs";
export const serves = (post, most = Infinity) => {
  
  const held = new Map(), owed = new Queue(), done = [], left = new Map(), pending = new Map(), ends = (home, n) => { const b = held.get(n); held.delete(n); if (home !== 0 && b !== undefined) post([[], null, [n, home, b]], [b]); else b?.close(); };
  
  const words = new Queue(), cells = [], fonts = new Map(); let faced = 0;
  const hears = ([came, asked, gone, letters, faces, ended]) => {
    for (const n of ended) { document.fonts.delete(fonts.get(n)); fonts.delete(n); }
    for (const [n, name, of, how] of faces) { const f = new FontFace(name, of, how); fonts.set(n, f); document.fonts.add(f); if (f.status !== "loaded") { faced++; const is = () => { faced--; draws(); }; f.load().then(is, is); } }
    for (const l of letters) words.push(typeof l[3] === "string" ? letter(l) : cast(l));
    for (const [n, pixels] of came) { left.delete(n);
      const wait = pending.get(n);
      if (wait) wait.home = undefined;
      ends(0, n); held.set(n, pixels); }
    for (const [id, n, wide, high, [w, h, ox, oy], smooth, how, solid] of asked) {
      const most = Math.max(1, Math.floor((PAD * PAD) / wide));
      for (let y0 = 0; y0 < high; y0 += most) {
        const rows = Math.min(most, high - y0);
        owed.push({ wide, high: rows, x: 0, draws: (p, x) => { const b = held.get(n); p.save(); p.beginPath(); p.rect(x, 0, wide, rows); p.clip(); p.imageSmoothingEnabled = smooth; p.imageSmoothingQuality = how; p.drawImage(b, 0, 0, b.width, b.height, x - ox, -y0 - oy, w, h); p.restore(); }, takes: (D, o, W) => { done.push([id, y0, rows, colors(D, o, W, wide, rows, solid, y0, high)]);
          if (y0 + rows === high) took(n);
        } });
      }
      if (high > 0) {
        const wait = pending.get(n);
        if (wait) wait.requests++;
        else { pending.set(n, {requests: 1, home: left.get(n)}); left.delete(n); }
      }
    }
    for (const [n, home] of gone) {
      const wait = pending.get(n);
      if (wait) wait.home = home; else left.set(n, home);
    }
    draws();
  };
  
  
  function took(n) {
    const wait = pending.get(n);
    if (--wait.requests) return;
    pending.delete(n);
    if (wait.home !== undefined) left.set(n, wait.home);
  }
  function draws() {
    const any = faced === 0 && words.first !== null;
    if (any || owed.first) { setTimeout(draws, 0); if (any) inks(words, hands, most); else inks(owed, () => { const cells = done.splice(0); post([cells, null], cells.map((d) => d[3].buffer)); }, 1); } else if (!words.first) pen(0, 1, 1);
    
    if (!words.first) for (const [n, home] of left) { left.delete(n); ends(home, n); }
  }
  function hands(D, W) {
    const batch = covers(D, W, cells);
    cells.length = 0;
    post([[], batch], [batch[0].buffer, batch[1].buffer, ...batch[2].map(a => a.buffer)]);
  }
  
  function letter([n, wide, high, css, joined, text, by, x0, y0, blur, bears]) {
    return { wide, high, x: 0, draws: (p, x) => {
      const fills = (q, x) => { q.setTransform(by, 0, 0, by, x + x0, y0); q.fillText(text, 0, 0); };
      
      if (blur > 0 && bears) { const q = pen(1, wide, high); writes(q, css, joined); fills(q, 0); shadowed(p, x, wide, high, blur, (dx) => p.drawImage(q.canvas, 0, 0, wide, high, dx, 0, wide, high)); return; }
      writes(p, css, joined); if (blur > 0) shadowed(p, x, wide, high, blur, (dx) => fills(p, dx)); else if (blur === 0) fills(p, x); else { p.lineWidth = -blur; p.setTransform(by, 0, 0, by, x + x0, y0); p.strokeText(text, 0, 0); }
    }, takes: (_, o) => cells.push(n, o, 0, wide, high, 1 | (bears ? 2 : 0) | (blur < 0 ? 4 : 0)) };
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
    }, takes: (_, o) => cells.push(n, o, 0, wide, high, 0) };
  }
  return hears;
};


function writes(p, css, joined) { if (p !== pads[0] || PEN.font !== css) { p.font = css; if (p === pads[0]) PEN.font = css; } if (p !== pads[0] || joined !== PEN.joined) { p.textRendering = joined ? "geometricPrecision" : "auto"; if (p === pads[0]) PEN.joined = joined; } }

const ASIDE = 16384;
function shadowed(p, x, wide, high, sigma, draws) { p.save(); p.setTransform(1, 0, 0, 1, 0, 0); p.beginPath(); p.rect(x, 0, wide, high); p.clip(); p.shadowColor = "#fff"; p.shadowBlur = 2 * sigma; p.shadowOffsetX = ASIDE; draws(x - ASIDE); p.restore(); }



function covers(D, W, cells) {
  const heads = new Int32Array(cells.length), own = [];
  let bytes = 0;
  for (let k = 0; k < cells.length; k += 6) {
    const o = cells[k + 1], flags = cells[k + 5];
    let w = cells[k + 3], h = cells[k + 4], colored = false;
    heads[k] = cells[k];
    if (flags & 1) {
      colored = tight(D, o, W, w, h, flags & 2);
      if (X1 < 0 || (colored && (flags & 4))) continue;
      heads[k + 1] = X0 - 1;
      heads[k + 2] = Y0 - 1;
      w = X1 - X0 + 3;
      h = Y1 - Y0 + 3;
    }
    heads[k + 3] = w;
    heads[k + 4] = h;
    heads[k + 5] = +colored;
    if (!colored) bytes += w * h;
  }
  const ink = new Uint8Array(bytes);
  let q = 0;
  for (let k = 0; k < heads.length; k += 6) {
    const w = heads[k + 3], h = heads[k + 4];
    let start = cells[k + 1] + heads[k + 1] + W * heads[k + 2];
    if (heads[k + 5]) own.push(colors(D, start, W, w, h));
    else for (let y = 0; y < h; y++, start += W) {
      const end = start + w;
      let i = start;
      for (; i + 3 < end; i += 4, q += 4) {
        ink[q] = D[i] >>> 24; ink[q + 1] = D[i + 1] >>> 24;
        ink[q + 2] = D[i + 2] >>> 24; ink[q + 3] = D[i + 3] >>> 24;
      }
      for (; i < end; i++) ink[q++] = D[i] >>> 24;
    }
  }
  return [heads, ink, own];
}
let X0 = 0, Y0 = 0, X1 = 0, Y1 = 0;
function tight(D, o, W, w, h, bears) {
  let own = false;
  X0 = w; Y0 = h; X1 = Y1 = -1;
  
  
  bottom: for (let y = h - 2; y > 0; y--) {
    const row = o + y * W;
    for (let x = w - 2; x > 0; x--) if (D[row + x] >>> 24) {
      Y1 = y;
      break bottom;
    }
  }
  for (let y = 1; y <= Y1; y++) {
    const row = o + y * W;
    let x = 1;
    const stop = X0 < w ? X0 : w - 1;
    while (x < stop && !(D[row + x] >>> 24)) x++;
    if (x >= w - 1) continue;
    if (x < X0) X0 = x;
    if (y < Y0) Y0 = y;
    let end = w - 2;
    while (end > X1 && !(D[row + end] >>> 24)) end--;
    if (end > X1) X1 = end;
    if (bears && !own) for (; x <= end; x++) {
      const c = D[row + x];
      
      
      if ((c & 0xffffff) !== 0xffffff && (c >>> 24) > 32 && (c & (c - 0x686868) & 0x808080) !== 0x808080) { own = true; break; }
    }
    if (X0 === 1 && X1 === w - 2 && (!bears || own)) break;
  }
  return own;
}

;$run.rule=2;$module("boxes/cells.mjs",$m,{});
