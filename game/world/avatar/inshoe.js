import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./inshoe.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};



import { BI, TALL } from "./person.js";

const SIDES = 36, STEP = 0.004, ROWS = 160, APART = 0.008, GAP = 3, DEEP = 0.03, IN = 0.002, LEDGE = 0.004, HIGH = 0.2;

function rimOf(at, n) {
  const out = new Float32Array(SIDES * ROWS), top = new Float32Array(SIDES);
  const put = (x, y, z) => { const k = cellOf(x, y, z), r = x * x + z * z; if (r > out[k]) out[k] = r; };
  for (let f = 0; f < n; f += 9) {
    const x0 = at[f], y0 = at[f + 1], z0 = at[f + 2], ax = at[f + 3] - x0, ay = at[f + 4] - y0, az = at[f + 5] - z0, bx = at[f + 6] - x0, by = at[f + 7] - y0, bz = at[f + 8] - z0, far = Math.sqrt(Math.max(ax * ax + ay * ay + az * az, bx * bx + by * by + bz * bz, (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2)), m = Math.max(1, Math.ceil(far / APART));
    for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const a = i / m, b = j / m; put(x0 + a * ax + b * bx, y0 + a * ay + b * by, z0 + a * az + b * bz); }
  }
  for (let k = 0; k < out.length; k++) out[k] = Math.sqrt(out[k]);
  for (let s = 0; s < SIDES; s++) { let h = 0, last = -1; while (h < ROWS && !out[s * ROWS + h]) h++; for (; h < ROWS && (last < 0 || h - last <= GAP); h++) if (out[s * ROWS + h] > 0) last = h; top[s] = (last + 1) * STEP;  for (let k = last, r = 0; k >= 0; k--) { if (out[s * ROWS + k] > 0) r = out[s * ROWS + k]; else out[s * ROWS + k] = r; } }
  return { top, out };
}
const cellOf = (x, y, z) => sideOf(x, z) * ROWS + Math.min(ROWS - 1, Math.max(0, Math.floor(y / STEP)));

const sideOf = (x, z) => { const a = Math.abs(x), b = Math.abs(z), m = Math.max(a, b), t = m > 0 ? Math.min(a, b) / m : 0, e = t * (0.5 + 0.1738 * (1 - t)), q = a > b ? 1 - e : e, h = z < 0 ? 2 - q : q; return Math.min(SIDES - 1, Math.floor((x < 0 ? 4 - h : h) * (SIDES / 4))); };

export function inShoe(kept, says) {
  const { d, on, F, n } = kept, J = kept.who.sk.J,  what = Uint8Array.from(kept.layers, (l) => (l.kind === "shoes" || l.kind === "shoe" ? 1 : kept.inner(l) ? 2 : 0));
  const X = (r) => -d[r * says] * TALL, Y = (r) => (d[r * says + 1] + 0.5) * TALL, Z = (r) => -d[r * says + 2] * TALL, feet = [BI.leftFoot, BI.rightFoot].map((b) => ({ x: J[b][0], z: J[b][2], at: [], low: 9, rim: null })), foot = (x) => feet[(x > 0) === (feet[0].x > 0) ? 0 : 1];
  (() => { for (let c = 0; c < n; c += 3) if (what[on[c]] === 1) { const o = foot(X(F[c]) + X(F[c + 1]) + X(F[c + 2])); for (let k = 0; k < 3; k++) { const r = F[c + k]; o.at.push(X(r) - o.x, Y(r), Z(r) - o.z); if (Y(r) < o.low) o.low = Y(r); } } })();
  if (kept.airy) {
    const of = new Int8Array(kept.u); feet.forEach((o) => (o.front = o.most = -9)); for (let c = 0; c < n; c++) { const r = F[c]; if (of[r] !== 0) continue; of[r] = what[on[c]] || -1; if (of[r] < 0) continue; const o = foot(X(r)); if (of[r] === 1) o.front = Math.max(o.front, Z(r)); else if (Y(r) < o.low + HIGH) o.most = Math.max(o.most, Z(r)); }
    for (let r = 0; r < of.length; r++) if (of[r] === 2) { const o = foot(X(r));  if (!o.at.length) continue; const z = Z(r) - o.z, most = o.front - LEDGE - o.z; if (z > 0 && Y(r) < o.low + HIGH && o.most - o.z > most) d[r * says + 2] = -(o.z + (z * most) / (o.most - o.z)) / TALL; } return 0;
  }
  feet.forEach((o) => { if (!o.at.length) return; for (let k = 1; k < o.at.length; k += 3) $z(o.at[k] -= $adds(o.low)); o.rim = rimOf(o.at, o.at.length); });
  
  const is = new Int8Array(kept.u).fill(-1), state = (r) => { if (is[r] >= 0) return is[r]; const o = foot(X(r)); if (o.rim === null) return (is[r] = 0); const x = X(r) - o.x, y = Y(r) - o.low, z = Z(r) - o.z, s = sideOf(x, z), top = o.rim.top[s]; if (y >= top) return (is[r] = 0); return (is[r] = y < top - DEEP || Math.hypot(x, z) > Math.min(o.rim.out[s * ROWS + Math.round(top / STEP) - 1], o.rim.out[cellOf(x, y, z)]) ? 2 : 1); };
  const gone = new Uint8Array(n / 3); let took = 0; const pulls = new Set();
  (() => { for (let c = 0; c < n; c += 3) if (what[on[c]] === 2) { const a = state(F[c]), b = state(F[c + 1]), e = state(F[c + 2]); if (a === 2 && b === 2 && e === 2) { gone[c / 3] = 1; took++; } else for (let k = 0; k < 3; k++) if (is[F[c + k]] === 2) pulls.add(F[c + k]); } })();
  pulls.forEach((r) => { const o = foot(X(r)), x = X(r) - o.x, z = Z(r) - o.z, l = Math.hypot(x, z), most = o.rim.out[cellOf(x, Y(r) - o.low, z)] - IN; if (most > 0 && l > most) { d[r * says] = -(o.x + (x * most) / l) / TALL; d[r * says + 2] = -(o.z + (z * most) / l) / TALL; } });
  if (took === 0) return 0;
  
  const to = new Uint32Array(n / 3 + 1), uv = kept.flagged ? kept.uvs : null; let w = 0; (() => { for (let f = 0; f < n / 3; f++) { to[f] = w; if (gone[f]) continue; if (w !== f) for (let k = 0; k < 3; k++) { F[3 * w + k] = F[3 * f + k]; on[3 * w + k] = on[3 * f + k]; if (uv) { uv[2 * (3 * w + k)] = uv[2 * (3 * f + k)]; uv[2 * (3 * w + k) + 1] = uv[2 * (3 * f + k) + 1]; } } w++; } })(); to[n / 3] = w;
  const now = (c) => 3 * to[c / 3]; kept.n = now(n); if (kept.hands) kept.hands = now(kept.hands);
  if (kept.apart) kept.apart = kept.apart.map(now); if (kept.whole) kept.whole = new Set([...kept.whole].map(now)); if (kept.much) kept.much = new Map([...kept.much].map(([c, m]) => [now(c), m]));
  return took;
}

;$run.rule=2;$module("avatar/inshoe.js",$m,{});
