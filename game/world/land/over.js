import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./over.js";$run.rule=3;




export const ROW = 9;

export const SWELL = 2, LEVEL = 3, PAINT = 4, CORE = 0.25;

export const OFF = 2 ** -14;

export function inside(CH, r, x, y, z, off = 0) {
  const dx = Math.abs(x + off - CH[r]), dy = Math.abs(y + off - CH[r + 1]), dz = Math.abs(z + off - CH[r + 2]);
  if (CH[r + 8] !== 0 && CH[r + 8] !== LEVEL) { const a = CH[r + 3], b = CH[r + 4], c = CH[r + 5]; return (1 - Math.sqrt((dx * dx) / (a * a) + (dy * dy) / (b * b) + (dz * dz) / (c * c))) * Math.min(a, b, c); }
  return Math.min(CH[r + 3] - dx, CH[r + 4] - dy, CH[r + 5] - dz);
}



export function over(L, v, x, y, z) {
  const CH = L.ch, ORDER = L.order, n = L.n; let steep = 0, far = Infinity;
  for (let k = 0; k < n; k++) {
    const r = ORDER[k], kind = CH[r + 8];
    if (kind > 1) {
      if (kind === PAINT) continue;
      const q = share(CH, r, kind, x, y, z);
      if (q < 1) { v = soft(CH, r, kind, q, v, y); steep += (kind === SWELL ? Math.abs(CH[r + 7]) * 1.54 : CH[r + 4] * 4) / Math.min(CH[r + 3], CH[r + 4], CH[r + 5]); }
      else { const s = -inside(CH, r, x, y, z); if (s > 0 && s < far) far = s; }
      continue;
    }
    const air = CH[r + 7] === 0; let s;
    if (kind === 0) { const a = CH[r + 3] - Math.abs(x + OFF - CH[r]), c = CH[r + 5] - Math.abs(z + OFF - CH[r + 2]); if (air ? -a > v || -c > v : a < v || c < v) continue; s = Math.min(a, CH[r + 4] - Math.abs(y + OFF - CH[r + 1]), c); } else s = inside(CH, r, x, y, z, OFF);
    v = air ? Math.min(v, -s) : Math.max(v, s);
  }
  if (v < -far) v = -far; else if (v > far) v = far;
  if (steep !== 0) v /= 1 + steep;
  return +v;
}

export function share(CH, r, kind, x, y, z) { const dx = (x - CH[r]) / CH[r + 3], dy = (y - CH[r + 1]) / CH[r + 4], dz = (z - CH[r + 2]) / CH[r + 5]; return kind !== LEVEL ? dx * dx + dy * dy + dz * dz : dy > 1 || dy < -1 ? 2 : dx * dx + dz * dz; }

export function slack(q) { const s = (q - CORE) / (1 - CORE); return s <= 0 ? 0 : s * s * (3 - 2 * s); }

export function soft(CH, r, kind, q, v, y) { if (kind === SWELL) return v + CH[r + 7] * (1 - q) * (1 - q); const to = CH[r + 1] - y, by = CH[r + 4] * slack(q); return Math.min(Math.max(v, to - by), to + by); }

export function overs(rows) { const L = { ch: rows, order: Int32Array.from({ length: rows.length / ROW }, (_, k) => ROW * k), n: rows.length / ROW }; return (v, x, y, z) => over(L, v, x, y, z); }

;$run.rule=2;$module("land/over.js",$m,{});
