import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./chestground.js";$run.rule=3;
import { clamp, mix, smooth } from "./person.js";
import { aheadOf, joins, told, torsoOf } from "./torso.js";

export const TOP = 1.376, LOW = 1.1, sideAt = (y) => mix(1.08, 1.3, smooth(1.25, 1.31, y));



const WORN = {
  none:   { give: 1,    up: 1.231, out: 0.072, deep: 0.98, full: 0.27, low: 1, mid: 0,    broad: 1.04 },
  soft:   { give: 0.95, up: 1.238, out: 0.072, deep: 1,    full: 0.44, low: 0.5, mid: 0.05, broad: 1.02 },
  tshirt: { give: 0.78, up: 1.241, out: 0.072, deep: 1.04, full: 0.66, low: 0.1, mid: 0.12, broad: 1 },
  lifted: { give: 0.8, up: 1.256, out: 0.069, deep: 1.04, full: 0.9,  low: 0, mid: 0,    broad: 0.97 },
  sports: { give: 0.28, up: 1.24,  out: 0.079, deep: 0.68, full: 0.67, low: 0.1, mid: 0.67, broad: 1.08 },
};

export function formOf(C) {
  const W = WORN[C.bra], b = C.size, low = C.low * W.low, drop = 0.012 * low;
  const deep = (C.sculpt ? 0.011 + 0.092 * b - 0.013 * b * b : 0.017 + 0.093 * b - 0.018 * b * b) * W.deep;
  const support = W.full * (1 - W.mid) * smooth(0.06, 0.88, b);
  const press = C.cleavage * support, shift = (C.cleavage - 0.4) * support * 0.018;
  const out = W.out + 0.013 * C.wide + 0.003 * low - shift;
  const up = W.up - drop, fold = up - (0.055 + 0.036 * b);
  return { give: W.give, deep, up, fold, bellyTop: fold - 0.025, top: TOP - 0.008, out, mid: W.mid, rim: TOP,
    full: W.full, press, compliance: W.give * (1 + 0.36 * low),
    wi: Math.min((0.071 + 0.019 * b) * W.broad, out - 0.0015),
    wo: (0.072 + (C.sculpt ? 0.058 : 0.034) * b) * W.broad + shift };
}

const laps = (n, f, a, b, c) => { for (let i = 0; i < n; i++) f(i, a, b, c); }, STEPG = 0.006, GX = 35, GY = 63, Y0 = 1.055;  function look(G, fill = null) { const width = G.length / GY, tell = (o) => { if (G[o] !== G[o]) G[o] = fill(((o / GY) | 0) * STEPG, Y0 + (o % GY) * STEPG); }; return (x, y) => { const a = Math.min(width - 1.001, Math.abs(x) / STEPG), b = y <= Y0 ? 0 : Math.min(GY - 1.001, (y - Y0) / STEPG), i = a | 0, j = b | 0, f = a - i, h = b - j, o = i * GY + j; if (fill !== null) { tell(o); tell(o + 1); tell(o + GY); tell(o + GY + 1); } const p = G[o], q = G[o + GY]; return (p + (G[o + 1] - p) * h) * (1 - f) + (q + (G[o + GY + 1] - q) * h) * f; }; }

export const gridded = (f) => look(new Float64Array(GX * GY).fill(NaN), f);

const overOf = (x, z, round) => { if (!round) return x / STEPG; const w = Math.atan2(x, z); return ((w < -1.571 ? w + 6.2832 : w) * (GX - 1.5)) / 3.1416; };
function sheetOf(std, tri, s, round, tall) {
  const n = std.length / 3, longer = (A) => { const B = new A.constructor(2 * A.length); B.set(A); return B; }; let at = new Int32Array(8 * GX * GY), by = new Float64Array(8 * GX * GY), c = 0; const X = new Float64Array(n).fill(NaN), Y = new Float64Array(n), R = new Float64Array(n), put = (i) => { if (X[i] === X[i]) return; const x = s * std[i * 3], z = std[i * 3 + 2]; X[i] = overOf(x, z, round); R[i] = round ? Math.hypot(x, z) : z; };
  laps(n, (i) => { Y[i] = (std[i * 3 + 1] - Y0) / tall; });
  laps(tri.length / 3, (f) => { const i = tri[f * 3], j = tri[f * 3 + 1], k = tri[f * 3 + 2], Ay = Y[i], By = Y[j], Cy = Y[k], y0 = Math.min(Ay, By, Cy), y1 = Math.max(Ay, By, Cy); if (y1 < 0 || y0 > GY) return; put(i); put(j); put(k); const Ax = X[i], Bx = X[j], Cx = X[k], Ar = R[i], Br = R[j], Cr = R[k], x0 = Math.min(Ax, Bx, Cx), x1 = Math.max(Ax, Bx, Cx), D = (Bx - Ax) * (Cy - Ay) - (Cx - Ax) * (By - Ay); if (x1 < 0 || Math.abs(D) < 1e-9 || Math.min(Ar, Br, Cr) < 0 || Math.max(Ar, Br, Cr) > 0.2 || (round && x1 - x0 > 12)) return;
    for (let a = Math.max(0, Math.ceil(x0)); a <= Math.min(GX - 1, x1); a++) for (let b = Math.max(0, Math.ceil(y0)); b <= Math.min(GY - 1, y1); b++) { const u = ((Bx - a) * (Cy - b) - (Cx - a) * (By - b)) / D, v = ((Cx - a) * (Ay - b) - (Ax - a) * (Cy - b)) / D, w = 1 - u - v; if (Math.min(u, v, w) > -1e-9) { if (c === at.length) { at = longer(at); by = longer(by); } at[c] = a * GY + b; at[c + 1] = i; at[c + 2] = j; at[c + 3] = k; by[c] = u; by[c + 1] = v; by[c + 2] = w; by[c + 3] = u * Ar + v * Br + w * Cr; c += 4; } } });
  return { at, by, n: c / 4 };
}

export function saidBy(std, tri, of = null, lies = {}) {
  const n = GX * GY, ROUND = 0.0075, sides = (round, tall) => [1, -1].map((s) => sheetOf(std, tri, s, round, tall));
  const read = ({ at, by, n: many }, of) => { const G = new Float64Array(n).fill(-1), top = new Float64Array(n).fill(-1); laps(many, (h) => { const q = h * 4, o = at[q], z = by[q + 3]; if (!(z > top[o])) return; if (of === null) { top[o] = G[o] = z; return; } const A = of[at[q + 1]], B = of[at[q + 2]], C = of[at[q + 3]]; if (Math.min(A, B, C) <= -1) return; top[o] = z; G[o] = by[q] * A + by[q + 1] * B + by[q + 2] * C; }); if (of === null) { const own = new Float64Array(n).fill(1); for (let o = GY; o < n; o++) if (top[o] < 0) G[o] = G[o - GY]; for (let it = 0; it < 4; it++) { const w = G.slice(); laps(GX - 1, evens, G, w, own); } } return look(G); };
  if (of === null) { const [L, M] = sides(false, STEPG).map((h) => read(h, null)); return (x, y) => (x < 0 ? M : L)(Math.abs(x), y); }
  const [before, about] = (lies.sheets ??= [sides(false, ROUND), sides(true, ROUND)]).map((two) => two.map((h) => read(h, of)));
  
  
  return (x, y, z) => { const a = Math.abs(x), round = z < a; return (round ? about : before)[x < 0 ? 1 : 0](overOf(a, z, round) * STEPG, Y0 + ((y - Y0) * STEPG) / ROUND); };
}



function sections(F) {
  const layers = 48, cuts = [], slope = [], drop = [0];
  const height = F.top - F.up, cap = F.up - F.fold;
  const splay = 0.36 * F.give;
  
  
  
  
  for (let i = 0; i <= layers; i++) {
    
    
    const t = i / layers, q = 0.5 - Math.sin(Math.asin(1 - 2 * t) / 3), r = 1 - q;
    const arc = (base, near, far) => r * (base * r * r + 3 * q * (r * near + q * far));
    const inner = arc(F.wi, F.wi * (0.94 + 0.06 * F.press), F.wi * 0.94);
    const outer = arc(F.wo * 1.23, F.wo * 0.93, F.wo * 0.78);
    const tip = 2 / 3;
    const above = arc(height, cap * (0.73 + 0.41 * F.full), tip * cap);
    
    
    
    
    const below = cap * Math.sqrt(1 - t * t) *
      (1 - 0.009 * Math.sqrt(t) - (0.991 - Math.sqrt(1.5) * tip) * smooth(0, 1, t * t));
    cuts.push({ inner, outer, above, below, area: Math.PI / 4 * (inner + outer) * (above + below) });
  }
  
  
  
  
  const dz = F.deep / layers, load = 9.81 * F.compliance / (0.28 + 4.7 * F.deep);
  let volume = 0;
  slope[layers] = 0;
  for (let i = layers - 1; i >= 0; i--) {
    volume += dz * 0.5 * (cuts[i + 1].area + cuts[i].area);
    slope[i] = smooth(0, 0.11, i / layers) * load * volume / cuts[i].area / (0.54 + 1.2 * i / layers);
  }
  for (let i = 1; i <= layers; i++) drop.push(drop[i - 1] + dz * 0.5 * (slope[i - 1] + slope[i]));
  
  function depth(x, y) {
    const v = y - F.up;
    const u = x - F.out + splay * v - (1 / 3 + splay) * Math.max(0, v) ** 2 / height;
    const extent = (c) => 1 / ((u / (u < 0 ? c.inner : c.outer)) ** 2 + (v / (v < 0 ? c.below : c.above)) ** 2);
    let lo = 0, hi = layers, a = extent(cuts[0]), b = 0;
    if (a <= 1) return 0;
    if (a === Infinity) return 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1, at = extent(cuts[m]);
      if (at < 1) { hi = m; b = at; } else { lo = m; a = at; }
    }
    return (lo + (a - 1) / (a - b)) / layers;
  }
  const cols = Math.ceil((F.out + F.wo * 1.23 + Math.max(height / 3, splay * cap)) / STEPG) + 2;
  const field = new Float64Array(cols * GY), carry = new Float64Array(Math.max(cols, GY));
  
  
  
  function spread(from, stride, n, length, edges) {
    if (!length) return;
    const t = (length / STEPG) ** 2;
    let right = 0, b = 0, c = 0;
    for (let k = 0; k < n; k++) {
      const left = right, idx = from + k * stride;
      right = k === n - 1 ? 0 : edges ? t * edges[k] : t;
      const cell = k === 0 || k === n - 1 ? 0.5 : 1;
      const den = cell + left * (1 - c) + right;
      c = carry[k] = right / den;
      b = field[idx] = (cell * field[idx] + left * b) / den;
    }
    for (let k = n - 2; k >= 0; k--) b = (field[from + k * stride] += carry[k] * b);
  }
  const edges = new Float64Array(GY);
  for (let j = 0; j < GY; j++) {
    const y = Y0 + j * STEPG, edge = y + STEPG / 2;
    edges[j] = smooth(F.bellyTop, F.up - cap / 2, edge) * smooth(F.top, F.up + height / 3, edge);
    if (y <= F.fold || y >= F.top) continue;
    for (let i = 0; i < cols; i++) field[i * GY + j] = depth(i * STEPG, y);
    
    spread(j, GY, cols, mix(0.006, 0.058, smooth(-0.2 * cap, 0.75 * height, y - F.up)));
  }
  
  
  
  const center = F.out + splay * cap * 4 / (3 * Math.PI);
  for (let i = 0; i < cols; i++) {
    const x = i * STEPG - center, span = x < 0 ? F.wi : F.wo;
    const reach = cap * (x < 0 ? 0.40 : 0.53);
    spread(i * GY, 1, GY, reach * smooth(0.19, 0.89, Math.abs(x) / span), edges);
  }
  return { outAt: look(field), dz, slope, drop };
}
export function ownAt(x, y, z, arm) { return smooth(LOW - 0.035, LOW + 0.02, y) * smooth(TOP + 0.008, TOP - 0.024, y) * smooth(sideAt(y) + 0.12, sideAt(y) - 0.24, Math.abs(Math.atan2(x, z))) * smooth(0.75, 0.4, arm); }

function swells(a, Z, inside) { for (let b = 1; b < GY - 1; b++) { const o = a * GY + b; if (inside[o]) Z[o] += 1.8 * ((Z[a ? o - GY : o + GY] + Z[o + GY] + Z[o - 1] + Z[o + 1]) / 4 - Z[o]); } } function evens(a, Z, w, own) { for (let b = 1; b < GY - 1; b++) { const o = a * GY + b; if (own[o] > 0.02) Z[o] = w[o] + (own[o] < 0.98 ? 0.6 : 0.3) * ((w[a ? o - GY : o + GY] + w[o + GY] + w[o - 1] + w[o + 1]) / 4 - w[o]); } }
function wallGrid(std, of, armW, hers) {
  const n = GX * GY, Z = new Float64Array(n), A = new Float64Array(n), K = new Float64Array(n); of.forEach((i) => { const x = Math.abs(std[i * 3]), y = std[i * 3 + 1], z = std[i * 3 + 2], ca = x / STEPG, cb = (y - Y0) / STEPG; for (let a = Math.max(0, Math.ceil(ca - 3)); a <= Math.min(GX - 1, ca + 3); a++) for (let b = Math.max(0, Math.ceil(cb - 3)); b <= Math.min(GY - 1, cb + 3); b++) { const g = Math.exp(-((a - ca) ** 2 + (b - cb) ** 2) / 2.2); Z[a * GY + b] += g * z; A[a * GY + b] += g * armW[i]; K[a * GY + b] += g; } });
  const inside = new Uint8Array(n), own = new Float64Array(n); for (let b = 0; b < GY; b++) for (let a = 0; a < GX; a++) { const o = a * GY + b; if (K[o] > 0.02) { Z[o] /= K[o]; A[o] /= K[o]; } else { Z[o] = a ? Z[o - GY] : b ? Z[o - 1] : 0; A[o] = a ? A[o - GY] : b ? A[o - 1] : 0; } own[o] = ownAt(a * STEPG, Y0 + b * STEPG, Z[o], A[o]); inside[o] = own[o] > 0.5 ? 1 : 0; }
   if (hers) { const all = own.fill(1); for (let it = 0; it < 60; it++) { const w = A.slice(); laps(GX - 1, evens, A, w, all); } return [null, look(A), look(Z)]; }
  const painted = Z.slice(); for (let it = 0; it < 60; it++) laps(GX - 1, swells, Z, inside);
  for (let a = 0; a < GX; a++) for (let b = 0; b < GY; b++) { const o = a * GY + b, t = clamp((TOP - Y0 - b * STEPG) / (TOP - LOW)); if (inside[o]) Z[o] += 0.008 * Math.sin(Math.PI * t) * (1 - smooth(0.095, 0.15, a * STEPG)); }
  for (let it = 0; it < 24; it++) { const w = Z.slice(); laps(GX - 1, evens, Z, w, own); }
  return [look(Z), look(A), look(painted)];
}

export const owns = (x, y, z) => (z > 0.02 ? ownAt(x, y, z, 0) : 0);


function lowerOf(F, { dz, slope, drop }, zAt) {
  
  
  
  const mid = zAt(0, F.fold - 0.01), flank = zAt(F.out, F.fold - 0.01);
  const aspect2 = Math.max(0, (mid * mid - flank * flank) / (F.out * F.out));
  
  
  const side = 0.145, blend = 0.058, last = slope.length - 1, reach = Math.max(0.052, 2 * drop[last]);
  return (x, y, z, normal) => {
    if (y < F.fold - reach || y >= F.top || Math.abs(x) >= side + blend) return 0;
    if (z <= 0) return 0;
    const r = Math.sqrt(x * x * aspect2 + z * z);
    if (r <= mid) return 0;
    const t = Math.min(last, (r - mid) / dz);
    const i = Math.min(last - 1, Math.floor(t)), f = t - i;
    const strain = mix(slope[i], slope[i + 1], f);
    const shift = drop[i] + dz * f * (slope[i] + strain) * 0.5;
    
    const span = y < F.up ? -reach : F.top - F.up;
    const a = clamp((y - (y < F.up ? F.fold : F.up)) / span);
    const b = clamp((Math.abs(x) - side) / blend);
    const h = 1 - a * a * (3 - 2 * a), w = 1 - b * b * (3 - 2 * b);
    const c = clamp(z / (0.64 * mid)), fade = c * c * (3 - 2 * c);
    if (normal) {
      normal[0] = 1 + shift * w * fade * 6 * a * (1 - a) / span;
      normal[1] = w * h * (strain * fade * z / r + shift * 6 * c * (1 - c) / (0.64 * mid));
      normal[2] = fade * h * (strain * w * x * aspect2 / r - shift * 6 * b * (1 - b) * Math.sign(x) / blend);
    }
    return shift * w * h * fade;
  };
}


export function groundOf(C, std, n, armW) {
  const hers = C.sculpt, F = formOf(C), of = []; laps(n, (i) => { const x = std[i * 3], y = std[i * 3 + 1], z = std[i * 3 + 2]; if (y > LOW - 0.06 && y < (F.rim ?? TOP) + 0.02 && z > 0.005 && armW[i] < 0.8 && Math.abs(Math.atan2(x, z)) < sideAt(y) + 0.12) of.push(i); });
  if (of.length < 40) return null;
  const [wallAt, armAt, paintedAt] = wallGrid(std, of, armW, hers), body = sections(F), { outAt } = body, ring = hers ? torsoOf(F, outAt) : null, ahead = hers ? aheadOf(ring) : null, ownsAt = hers ? (x, y) => told(y, 0) * (1 - joins(Math.abs(x), y)) * smooth(0.185, 0.14, Math.abs(x)) * smooth(0.8, 0.3, armAt(x, y)) : (x, y) => ownAt(x, y, wallAt(x, y), armAt(x, y)), aside = (x, d) => F.deep * 0.23 * (1 - F.mid) * smooth(0, 0.76, d / F.deep) * smooth(0.72 * F.out, F.out + 0.57 * F.wo, Math.abs(x)), zAt = hers ? gridded((x, y) => { const o = ownsAt(x, y); return o > 0 ? mix(paintedAt(x, y), ahead(x, y),  smooth(0, 0.3, o)) : paintedAt(x, y); }) : projected();
  
  
  function projected() {
    const Z = new Float64Array(GX * GY);
    for (let j = 0; j < GY; j++) {
      const y = Y0 + j * STEPG;
      let k = 0, a = -STEPG, b = 0;
      for (let i = 0; i < GX; i++) {
        const x = i * STEPG, d = F.deep * outAt(x, y) * ownsAt(x, y);
        const edge = x + aside(x, d), z = wallAt(x, y) + d;
        for (; k < GX && k * STEPG <= edge; k++) {
          Z[k * GY + j] = mix(b, z, (k * STEPG - a) / (edge - a));
        }
        a = edge; b = z;
      }
    }
    return look(Z);
  }
  const fullest = (zAt) => { let m = -9, s = 0, X = 0, Y = 0; for (let t = 0; t < 2; t++) for (let x = 0.036; x < 0.134; x += 0.004) for (let y = 1.13; y < 1.312; y += 0.004) { const z = zAt(x, y); if (!t) m = Math.max(m, z); else if (z > m - 0.003) { s++; X += x; Y += y; } } return [X / s, Y / s]; }, whole = hers ? zAt : (x, y) => wallAt(x, y) + F.deep * outAt(x, y), P0 = fullest(paintedAt), P1 = fullest(whole);
  const went = Math.max(0, P1[0] - P0[0]), beside = (x, y) => Math.max(0, whole(x, y) - paintedAt(x, y)) + went * smooth(TOP, mix(F.up, TOP, 0.4), y) * smooth(LOW, F.fold, y);
  const lower = lowerOf(F, body, zAt);
  return { F, lower, of, ring, wallAt, armAt, paintedAt, outAt, ownsAt, aside, zAt, P0, P1, beside };
}

;$run.rule=2;$module("avatar/chestground.js",$m,{});
