import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./open.js";$run.rule=3;

import { TALL } from "./person.js";

const CELL = 0.008, MOST = 64e6, STEPS = new Float64Array([1.2, 2.1, 3.1, 4.6, 6.6, 9, 12]), FAR = 14, OUT = 12;
const WAYS = Float64Array.from(Array.from({ length: 26 }, (_, i) => { const y = 1 - (2 * i + 1) / 26, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [r * Math.cos(t), y, r * Math.sin(t)]; }).flat());

export function openOf({ d, F, on, hangs, asks, n, u, says, laps, wide: least = 1, bare = null }) {
  const lo = [9, 9, 9], hi = [-9, -9, -9], out = new Float32Array(u).fill(1); if (!n || (bare && bare.faces === n)) return out;
  laps(357, u, (r) => { for (let k = 0; k < 3; k++) { const v = d[r * says + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; } });
  const wide = Math.max(least, Math.cbrt(((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2])) / MOST) / (CELL / TALL)), H = (CELL * wide) / TALL, far = bare ? bare.near / CELL / wide : FAR / wide, rows = bare ? bare.rows : u, own3 = bare ? bare.faces : n, steps = STEPS.filter((s) => s < far).length; if (!steps) return out;
  const layer = new Uint8Array(u), under = new Uint8Array(rows);
  
  const [nx, ny, nz] = [0, 1, 2].map((k) => ((((hi[k] - lo[k]) / H) | 0) + OUT + 7) & ~3), g1 = nx * nz * (ny + OUT), g2 = g1 + (steps > 3 ? g1 >> 3 : 0), G = new Uint8Array(g2 + (steps > 5 ? g1 >> 6 : 0)), x0 = lo[0] - 2 * H, y0 = lo[1] - 2 * H, z0 = lo[2] - 2 * H;
  const n1 = nx >> 1, n2 = nx >> 2, m1 = nz >> 1, m2 = nz >> 2, o0 = OUT * nx * nz, o1 = g1 + (OUT >> 1) * n1 * m1, o2 = g2 + (OUT >> 2) * n2 * m2;
  const from = bare ? own3 : 0; laps(352, n / 3, (f) => {
    const o = f * 3, v = Math.min(254, 2 * on[o] + 2) + (hangs(F[o]) ? 1 : 0); layer[F[o]] = layer[F[o + 1]] = layer[F[o + 2]] = v; if (o < from) return;
    const a = F[o] * says, b = F[o + 1] * says, c = F[o + 2] * says, ux = (d[b] - d[a]) / H, uy = (d[b + 1] - d[a + 1]) / H, uz = (d[b + 2] - d[a + 2]) / H, wx = (d[c] - d[a]) / H, wy = (d[c + 1] - d[a + 1]) / H, wz = (d[c + 2] - d[a + 2]) / H, m = Math.ceil(1.3 * Math.sqrt(Math.max(ux * ux + uy * uy + uz * uz, wx * wx + wy * wy + wz * wz, (ux - wx) ** 2 + (uy - wy) ** 2 + (uz - wz) ** 2))) || 1, x = (d[a] - x0) / H, y = (d[a + 1] - y0) / H, z = (d[a + 2] - z0) / H;
    for (let i = 0; i <= m; i++) { const p = i / m, px = x + p * ux, py = y + p * uy, pz = z + p * uz; for (let j = 0; j <= m - i; j++) {
      const q = j / m, gx = (px + q * wx) | 0, gy = (py + q * wy) | 0, gz = (pz + q * wz) | 0, g = (o0 + gx + nx * (gz + nz * gy)) | 0; if (G[g] >= v) continue; G[g] = v; if (steps <= 3) continue;
      const b = (o1 + (gx >> 1) + n1 * ((gz >> 1) + m1 * (gy >> 1))) | 0; if (G[b] >= v) continue; G[b] = v; if (steps <= 5) continue; const c2 = (o2 + (gx >> 2) + n2 * ((gz >> 2) + m2 * (gy >> 2))) | 0; if (G[c2] < v) G[c2] = v;
    } }
  });
  
  const one = new Int32Array(rows), many = 2 << (32 - Math.clz32(rows)), kept = new Int32Array(many).fill(-1), at = (r, k) => Math.round((d[r * says + k] / H) * 64);
  laps(358, rows, (r) => {
    const x = at(r, 0), y = at(r, 1), z = at(r, 2), o = r * says + 3, h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791);
    for (let i = (h ^ (h >>> 15)) & (many - 1); ; i = (i + 1) & (many - 1)) {
      const q = kept[i], e = q * says + 3; if (q < 0) { kept[i] = one[r] = r; return; }
      if (layer[q] >> 1 === layer[r] >> 1 && at(q, 0) === x && at(q, 1) === y && at(q, 2) === z && d[e] * d[o] + d[e + 1] * d[o + 1] + d[e + 2] * d[o + 2] > 0.5 * Math.hypot(d[e], d[e + 1], d[e + 2]) * Math.hypot(d[o], d[o + 1], d[o + 2])) { one[r] = q; return; }
    }
  });
  laps(354, rows, (r, end) => { for (; r < end; r++) {
    const o = r * says, own = layer[r]; if (one[r] !== r || !own) continue; const long = Math.hypot(d[o + 3], d[o + 4], d[o + 5]); if (!(long > 0) || !asks(r)) continue; const X = d[o + 3] / long, Y = d[o + 4] / long, Z = d[o + 5] / long, x = (d[o] - x0) / H + 0.6 * X, y = (d[o + 1] - y0) / H + 0.6 * Y, z = (d[o + 2] - z0) / H + 0.6 * Z; let all = 0, hit = 0, top = 0;
    for (let w = 0; w < WAYS.length; w += 3) {
      const a = WAYS[w], b = WAYS[w + 1], k = WAYS[w + 2], c = a * X + b * Y + k * Z; if (c < 0.15) continue; all += c;  const up = !bare && c > top; if (up) { top = c; under[r] = 0; }
      for (let e = 0; e < steps; e++) {
        const s = STEPS[e], i = (x + s * a) | 0, j = (y + s * b) | 0, h = (z + s * k) | 0, v = e < 3 ? G[(o0 + i + nx * (h + nz * j)) | 0] : e < 5 ? G[(o1 + (i >> 1) + n1 * ((h >> 1) + m1 * (j >> 1))) | 0] : G[(o2 + (i >> 2) + n2 * ((h >> 2) + m2 * (j >> 2))) | 0];
        
        if (v !== 0 && (v !== (own ^ 1) && (e < 3 ? c * s : e < 5 ? (c * s) / 2 : (c * s) / 4) > (v > own ? 0.4 : 1.1))) { hit += c * (1 - s / far); if (up && e < 3 && v > own) under[r] = 1; break; }
      }
    }
    out[r] = 1 - hit / all;
  } });
  
  
  const k = kept.fill(0, 0, rows), s = new Float32Array(kept.buffer, rows * 4, rows);
  for (let it = 0; it < 2; it++) { s.fill(0); laps(355, own3 / 3, (f) => { const a = one[F[f * 3]], b = one[F[f * 3 + 1]], c = one[F[f * 3 + 2]], A = under[a], B = under[b], C = under[c], m = 3 - A - B - C, all = (out[a] + out[b] + out[c]) / 3, v = m % 3 === 0 ? all : ((1 - A) * out[a] + (1 - B) * out[b] + (1 - C) * out[c]) / m; s[a] += A ? all : v; s[b] += B ? all : v; s[c] += C ? all : v; if (!it) { k[a]++; k[b]++; k[c]++; } }); for (let r = 0; r < rows; r++) { const q = one[r]; if (k[q]) out[r] = s[q] / k[q]; } }
  return out;
}

;$run.rule=2;$module("avatar/open.js",$m,{});
