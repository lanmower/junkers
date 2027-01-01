import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./trousers.js";$run.rule=3;




import { clamp, mix, smooth, MATTER } from "./person.js";
import { SKIN } from "./cuts.js";
import { taut } from "./fall.js";
import { evenOver } from "./lays.js";
import { laps } from "./laps.js";
import { cutOf } from "./trouserfit.js";
const TAU = 2 * Math.PI, RIDGE = 0.24;
const sideOf = (x) => (x < 0 ? -1 : 1), round = (u) => Math.sqrt(1 - (1 - clamp(u)) ** 2);
const inRing = (r, a) => { const N = r.length, v = a / TAU, u = (v - Math.floor(v)) * N - 0.5, k = Math.floor(u); return mix(r[k < 0 ? N - 1 : k], r[k + 1 < N ? k + 1 : 0], u - k); };

const inRows = (R, y0, y, a, step) => { const N = R[0].length, q = clamp((y0 - y) / step, 0, R.length - 1.001), j = Math.floor(q), A = R[j], B = R[j + 1], v = a / TAU, u = (v - Math.floor(v)) * N - 0.5, k = Math.floor(u), p = k < 0 ? N - 1 : k, n = k + 1 < N ? k + 1 : 0, f = u - k; return mix(mix(A[p], A[n], f), mix(B[p], B[n], f), q - j); };
const inRow = (R, y0, y, k, step) => { const q = clamp((y0 - y) / step, 0, R.length - 1.001), j = Math.floor(q); return mix(R[j][k], R[j + 1][k], q - j); };

function drawn(v, a, b) { const on = []; for (let j = a; j <= b; j++) { while (on.length > 1) { const p = on[on.length - 1], q = on[on.length - 2]; if ((v[p] - v[q]) * (j - q) <= (v[j] - v[q]) * (p - q)) on.pop(); else break; } on.push(j); } const o = []; for (let k = 0; k + 1 < on.length; k++) for (let j = on[k]; j <= on[k + 1]; j++) o[j - a] = mix(v[on[k]], v[on[k + 1]], (j - on[k]) / (on[k + 1] - on[k])); return o; }
const  MEETS = 0.1;
const even = (r, most) => r.map((v, k) => Math.max(most[k], (r[(k + r.length - 1) % r.length] + 2 * v + r[(k + 1) % r.length]) / 4));



export function pairOf(o) {
  const { n, at, is, tri, NB, leg, bones, bw, BI, knee, hip, top, end, fit, flare, opens = 0.11, boot, gathers, tie, shoe, low: clearance, whole, worn = 9, bends, drawnX = (_, x) => x, ringsOn, few, hers = 0, smoothed = false, plain = false, pressed = false, off: least = 0.0015, close = 0,  skin = SKIN, line, opening, ways: facing, beneath = 0, seam = null } = o,  WAYS = few ? 18 : plain ? 48 : 72, STEP = few ? 0.05 : plain ? 0.025 : 0.02, ways = (n) => (few ? Math.max(1, Math.round(n / 4)) : n), [eH, eT, eK, eA] = cutOf(fit), slack = mix(0.002, 0.026, clamp(fit / 0.25)) + 0.02 * clamp((fit - 0.3) / 0.9), far = clamp(fit / 0.45);
  const around = (f) => { for (let k = 0; k < WAYS; k++) f(k); };
  
  const L = new Float32Array(n), Q = new Float32Array(n), mine = new Int8Array(n); laps(n, (i, z9) => { for (; i < z9; i++) if (is[i]) { for (let e = i * 4; e < i * 4 + 4; e++) { if (bones[e] === BI.leftUpperLeg) L[i] += bw[e]; else if (bones[e] === BI.rightUpperLeg) Q[i] += bw[e]; } if (leg[i] >= 0.3) mine[i] = L[i] === Q[i] ? (o.x[i] < 0 ? -1 : 1) : L[i] > Q[i] ? 1 : -1; } });
  let low = 9,  before = 9; const forked = (i, j) => { const l = L[i] - Q[i], r = L[j] - Q[j];  if (l >= 0 && r <= 0 && l > r && (r < 0 || Q[j] > 0) && (l > 0 || L[i] > 0)) { const y = mix(at[i * 3 + 1], at[j * 3 + 1], l / (l - r)); low = Math.min(low, y); if (at[i * 3 + 2] > 0.05 && at[j * 3 + 2] > 0.05) before = Math.min(before, y); } }; laps(tri.length / 3, (f, z9) => { for (f *= 3, z9 *= 3; f < z9; f += 3) { const a = tri[f], b = tri[f + 1], c = tri[f + 2]; if (!is[a] || !is[b] || !is[c] || (mine[a] && mine[a] === mine[b] && mine[a] === mine[c])) continue; forked(a, b); forked(b, c); forked(c, a); } }); if (low > 8) low = 0.825;
  const to = new Float32Array(at), folds = new Float32Array(n);
  
  
  function fitPanel() {
    const on = [], h = new Float32Array(n), keep = new Float32Array(n), floor = new Float32Array(n);
    laps(n, (i, z9) => { for (; i < z9; i++) {
      const q = i * 3, y = at[q + 1];
      if (!is[i] || y < low - 0.22 || line[i] < -0.035) continue;
      const free = smooth(0.003, 0.04, Math.abs(line[i])) * smooth(low - 0.22, low - 0.1, y);
      if (opening) {
        const span = smooth(0.09, 0.035, Math.abs(at[q])) * smooth(low + 0.17, low + 0.06, y);
        floor[i] = -free * (0.001 + 0.003 * span);
        for (let k = q; k < q + 3; k++) to[k] += facing[k] * (skin - floor[i]);
      } else {
        const excess = (to[q] - at[q]) * facing[q] + (to[q + 1] - at[q + 1]) * facing[q + 1] + (to[q + 2] - at[q + 2]) * facing[q + 2] - skin;
        floor[i] = -Math.max(0, excess);
      }
      keep[i] = close * free;
      if (keep[i]) on.push(i);
    } });
    evenOver(h, on, floor, keep, { d: line, at: to, out: facing, beside: NB, rounds: ways(12), pull: close });
    for (const i of on) for (let q = i * 3; q < i * 3 + 3; q++) to[q] += h[i] * facing[q];
  }
  if (opening && close > 0) {
    fitPanel();
    return { at: to, b: bones, w: bw, folds, fork: low };
  }
  
  const y0 = low + 3 * STEP, rows = Math.max(4, Math.ceil((y0 - end) / STEP) + 1), yOf = (j) => y0 - j * STEP, box = Array.from({ length: rows }, () => [9, -9, 9, -9]);
  laps(n, (i, z9) => { for (; i < z9; i++) if (mine[i]) { const y = at[i * 3 + 1], j = Math.round((y0 - y) / STEP); if (j < 0 || j >= rows || y > low - 0.01) continue; const b = box[j], x = mine[i] * at[i * 3], z = at[i * 3 + 2]; if (x < b[0]) b[0] = x; if (x > b[1]) b[1] = x; if (z < b[2]) b[2] = z; if (z > b[3]) b[3] = z; } });
  const filled = (m, d) => { const f = m.findIndex((v) => v === v); if (f < 0) return m.fill(d); for (let j = 0; j < f; j++) m[j] = m[f]; for (let j = f + 1; j < m.length; j++) if (m[j] !== m[j]) m[j] = m[j - 1]; for (let it = 0; it < 4; it++) m = m.map((v, j) => (m[Math.max(0, j - 1)] + 2 * v + m[Math.min(m.length - 1, j + 1)]) / 4); return m; };
  const mx = filled(box.map((b) => (b[1] > b[0] ? (b[0] + b[1]) / 2 : NaN)), 0.107), mz = filled(box.map((b) => (b[3] > b[2] ? (b[2] + b[3]) / 2 : NaN)), 0), mid = (m, y) => { const q = clamp((y0 - y) / STEP, 0, rows - 1.001), j = Math.floor(q); return mix(m[j], m[j + 1], q - j); };
  
  if (pressed) for (let j = 0; j < rows; j++) { mx[j] = pressed.mid(yOf(j), 0); mz[j] = pressed.mid(yOf(j), 1); }
  const A = new Float32Array(n * 3), own = new Uint32Array(tri.length), both = mine.includes(1) && mine.includes(-1);  let own9 = 0; laps(n, (i, z9) => { for (; i < z9; i++) if (mine[i]) { const y = at[i * 3 + 1]; A[i * 3] = mine[i] * at[i * 3] - mid(mx, y); A[i * 3 + 1] = y; A[i * 3 + 2] = at[i * 3 + 2] - mid(mz, y); } });
  laps(tri.length / 3, (f, z9) => { for (f *= 3, z9 *= 3; f < z9; f += 3) { const a = tri[f], b = tri[f + 1], c = tri[f + 2]; if (mine[a] && mine[a] === mine[b] && mine[a] === mine[c] && (!few || mine[a] > 0 || !both)) { own[own9++] = a; own[own9++] = b; own[own9++] = c; } } });
  const G = ringsOn(Array.from({ length: rows }, (_, j) => yOf(j)), WAYS, A, own.subarray(0, own9)), jf = Math.min(rows - 2, Math.ceil((y0 - low + 0.015) / STEP));  (() => { for (let j = 0; j < jf; j++) for (let k = WAYS / 2; k < WAYS; k++) G[j][k] = G[jf][k]; for (let j = 1; j < rows; j++) for (let k = 0; k < WAYS; k++) if (!(G[j][k] > 0)) G[j][k] = G[j - 1][k]; })();
  
  const shoeBy = (x, z) => { const p = new Float32Array(shoe.at.length).fill(NaN); for (const i of shoe.tri) { const q = i * 3, y = shoe.at[q + 1]; if (p[q + 1] === y) continue; p[q] = shoe.at[q] - x(y); p[q + 1] = y; p[q + 2] = shoe.at[q + 2] - z(y); } return p; };
  const S9 = shoe && (boot || shoe.tri.some((i) => shoe.at[i * 3 + 1] > end + STEP)) ? ringsOn(Array.from({ length: rows }, (_, j) => yOf(j)), WAYS, shoeBy((y) => mid(mx, y), (y) => mid(mz, y)), shoe.tri) : null;
  if (S9 && !boot) (() => { for (let j = jf; j < rows && yOf(j) > end + STEP; j++) for (let k = 0; k < WAYS; k++) if (S9[j][k] > 0) G[j][k] = Math.max(G[j][k], S9[j][k] + 0.003); })();
  
  const opened = flare > 0.05 && !(boot > 0) ? knee - 0.045 * close : knee, jk = clamp(Math.round((y0 - opened) / STEP), 1, rows - 2), mean = G.map((r) => r.reduce((s, v) => s + v, 0) / WAYS),  into = boot > 0, kneel = into ? eK * 0.75 : eK, falls = (y) => mix(0.001, eA, clamp((top - y) / Math.max(0.1, top - end))) + (flare * opens * Math.max(0, top - y)) / top,  skirts = smoothed && end > knee, gathered = skirts && !few ? clamp((fit - 0.3) / 0.4) : 0, give = (y) => (skirts ? falls(y) : y > knee ? mix(mix(kneel, eK, smooth(0, 0.14, y - knee)), eT, smooth(knee, low - 0.04, y)) : into ? mix(eA, kneel, smooth(boot + 0.07, knee - 0.02, y)) : mix(eA, eK * mix(1.3, 1, smooth(knee - 0.16, knee, y)), smooth(0.13, 0.3, y)) + flare * opens * smooth(opened, 0.13, y)),  bell = flare > 0.05 && !into, room = (k, x) => { const s = -Math.sin(((k + 0.5) / WAYS) * TAU); return s > 0 ? x / s : 9; };
  const R = G.map((r, j) => { const e = give(yOf(j)), deep = mix(0.05, 0.25, smooth(knee - 0.1, low - 0.04, yOf(j))), f = 0.4 * far * smooth(low, low - 0.2, yOf(j)); return r.map((v, k) => Math.max(v + least, mix(v, mean[j], f) + e * (1 + deep * Math.cos(((k + 0.5) / WAYS) * TAU) ** 2))); });
   const follow = mix(0.3 * (1 - hers * smooth(0.3, 0.12, fit)), 1, smooth(0, 1, fit)); around((k) => { const g = ((k + 0.5) / WAYS) * TAU, off = mx.map((x, j) => x * Math.sin(g) + mz[j] * Math.cos(g)), v = R.map((r, j) => (!bell || j <= jk ? r[k] : j < rows - 1 ? G[j][k] + least : Math.min(r[k], room(k, mx[j]))) + off[j]), all = bell || into ? drawn(v, 0, jk).concat(drawn(v, jk, rows - 1).slice(1)) : drawn(v, 0, rows - 1); for (let j = 0; j < rows; j++) R[j][k] = (bell && j > jk ? all[j] : mix(v[j], Math.min(all[j], v[j] + 0.03), follow)) - off[j]; });
  (() => { for (let it = 0; it < ways(2); it++) { const was = R.map((r) => r.slice()); for (let j = 0; j < rows; j++) for (let k = 0; k < WAYS; k++) { const u = was[Math.max(0, j - 1)][k], d = was[Math.min(rows - 1, j + 1)][k], l = was[j][(k + WAYS - 1) % WAYS], r = was[j][(k + 1) % WAYS]; R[j][k] = Math.max(G[j][k] + least, 0.4 * was[j][k] + 0.15 * (u + d + l + r)); } } })();
  
  if (bell) (() => { for (let it = 0, a = Math.max(1, jk + Math.round(mix(-ways(8), 1, close))), b = Math.min(rows - 2, jk + ways(8)); it < ways(14); it++) { const was = R.map((r) => r.slice()); for (let j = a; j <= b; j++) for (let k = 0; k < WAYS; k++) R[j][k] = Math.max(was[j][k], (was[j - 1][k] + was[j + 1][k]) / 2); } })();
  
  if (pressed) (() => { for (let j = 0; j < rows; j++) { const p = RIDGE * smooth(low - 0.02, low - 0.12, yOf(j)); for (let k = 0; k < WAYS; k++) R[j][k] = Math.max(G[j][k] + least, R[j][k] * (1 + p * (0.25 - Math.abs(Math.sin(((k + 0.5) / WAYS) * TAU))))); } })();
  
  (() => { for (let j = Math.min(rows - 2, Math.round((y0 - low + 0.18) / STEP)); j >= 0; j--) for (let k = WAYS / 2; k < WAYS; k++) R[j][k] = Math.max(R[j][k], R[j + 1][k] + (mx[j] - mx[j + 1]) * Math.abs(Math.sin(((k + 0.5) / WAYS) * TAU))); })();
  
  if (boot > 0) (() => { for (let j = 0, at = -1; j < rows; j++) { const y = yOf(j), u = clamp((y - boot - (gathers ? 0 : STEP / 2)) / mix(0.1, 0.04, far)), k = gathers ? smooth(boot - 0.004, boot + (tie ? 0.045 : mix(0.12, 0.05, far)), y) * mix(tie ? 1.5 : 1.1, 1, smooth(0, 1, u)) : u * (2 - u); if (at < 0 && y < boot) at = j; const S = gathers || !S9 ? null : S9[at < 0 ? Math.ceil((y0 - boot) / STEP) : j]; for (let q = 0; q < WAYS; q++) R[j][q] = mix(S !== null && S[q] > 0 ? Math.max(G[j][q] + 0.002, Math.min(R[j][q], S[q] - 0.009)) : G[j][q] + 0.002, R[j][q], k); } })();
  
  const h0 = Math.max(top + 0.03, low + 0.1), hrows = Math.ceil((h0 - low) / STEP) + 2, H = ringsOn(Array.from({ length: hrows }, (_, j) => h0 - j * STEP), WAYS, at).map((r) => taut(Array.from(r))); { const top9 = H.map((r) => r.slice()); (() => { for (let it = 0; it < ways(6); it++) { const was = H.map((r) => r.slice()); for (let j = 1; j + 1 < hrows; j++) for (let k = 0; k < WAYS; k++) H[j][k] = Math.max(top9[j][k], (was[j - 1][k] + 2 * was[j][k] + was[j + 1][k]) / 4); } })(); }
  
  
  
  
  const fork = low - slack, sunk = (x, y, z) => slack * smooth(0.09, 0.03, Math.sqrt(x * x + (1.4 * Math.max(0, y - low)) ** 2 + (0.6 * (smoothed ? Math.min(0, z) : z)) ** 2)) * smooth(low - 2.5 * slack, low, y);
  
  
  const ARCH = mix(0.01, skin + least, close); let front9 = null; const ahead = new Float32Array(n); if (smoothed) { const ax = mid(mx, low), az = mid(mz, low), e = skirts ? falls(low) : eT, way = (k) => ((k + 0.5) / WAYS) * TAU, out = (x0, z0, a, r, is) => { while (r > 0 && !is(x0 + Math.sin(a) * r, z0 + Math.cos(a) * r)) r -= 0.004; return r; }, leg9 = R[3], over = taut(H[hrows - 1].map((v, k) => (Math.cos(way(k)) > 0 ? Math.max(v, out(0, 0, way(k), 0.3, (x, z) => Math.hypot(Math.abs(x) - ax, z - az) < inRing(leg9, Math.atan2(Math.abs(x) - ax, z - az))) - e) : v)));
    around((k) => { const c = smooth(0, 0.3, Math.cos(way(k))); if (c > 0) drawn(H.map((r, j) => (h0 - j * STEP < low + STEP ? over[k] : r[k])), 0, hrows - 1).forEach((v, j) => { H[j][k] = mix(H[j][k], v, c); }); });
    const j1 = Math.min(rows - 1, 10);  const plain9 = (x) => { let z = inRing(over, 0) + e; for (let q = 0; q < 2; q++) { const a = Math.atan2(x, z); z = Math.cos(a) * (inRing(over, a) + e); } return z; }; front9 = (x, y) => { const turn = clamp((y - fork) / 0.09), across = smooth(0.093, ARCH, Math.abs(x)); return plain9(x) - mix(0.07, 0.05, close) * across * (1 - Math.sqrt(turn * (2 - turn))); }; around((k) => { const a = way(k), s = Math.sin(a), f = smooth(0.05, 0.4, Math.cos(a)); if (f <= 0) return; const to = out(ax, az, a, s < 0 ? -ax / s : 0.3, (x, z) => Math.hypot(x, z) < inRing(over, Math.atan2(x, z)) + e && (x > 0.1 || z < front9(x, fork - 0.03))); for (let j = 0; j < j1; j++) R[j][k] = mix(R[j][k], Math.max(R[j][k], mix(to, R[j1][k], clamp((j - 3) / (j1 - 3)))), f); }); }
  
  const cut = clamp(fit / 0.25), from = bell ? opened : mix(Math.min(knee - 0.12, Math.max(end + 0.06, 0.3)), knee, cut), ex = mx[rows - 1], ez = mz[rows - 1]; const pleated = smooth(0.04, 0.12, fit), over9 = pressed ? 0.004 : 0.008; let drop = null; if (shoe && !boot) {
    
    
    const hangsTo = shoe.height(clearance), S0 = 0.2, S1 = STEP / 2, NS = Math.ceil((S0 - Math.min(0, hangsTo)) / S1), P = shoeBy(() => ex, () => ez), S = ringsOn(Array.from({ length: NS }, (_, j) => S0 - j * S1), WAYS, P, shoe.tri), r0 = R[rows - 1];
     const reach = (k) => { const c = Math.cos(((k + 0.5) / WAYS) * TAU); return r0[k] * (1 + far * (0.3 * smooth(0.3, 0.8, c) + 0.2 * smooth(-0.3, -0.8, c))) + 0.002; },  collar = (k) => Math.min(r0[k] + mix(0.006, 0.03, smooth(0.12, 0.3, fit)), inRow(S, S0, 0.085, k, S1) + 0.004), gap = mix(0.005, 0.012, smooth(0.12, 0.3, fit)),  gives = mix(0.008, 0.032, smooth(0.03, 0.12, fit)), by4 = STEP / 5; let d = new Float32Array(WAYS), r = new Float32Array(WAYS); around((k) => { const a = ((k + 0.5) / WAYS) * TAU, to = Math.cos(a) > 0.5 ? reach(k) : Math.max(reach(k), collar(k), r0[k] + gives), clear = (y) => { for (let e = 0; e < 0.075; e += S1) if (inRow(S, S0, y + e, k, S1) > mix(to, r0[k], 0.6 * (e / 0.07)) + gap) return false; return true; }; let y = end; while (y > hangsTo && clear(y - by4)) y -= by4; d[k] = Math.max(y, hangsTo); });
      const peak = new Float32Array(WAYS); if (shoe.own) (() => { for (const i of shoe.own) { const y = P[i * 3 + 1], k = Math.floor(((((Math.atan2(P[i * 3], P[i * 3 + 2]) / TAU) % 1) + 1) % 1) * WAYS) % WAYS; if (y > peak[k]) peak[k] = y; } })(); const high = peak.map((v, k) => { for (let e = -ways(4); e <= ways(4); e++) v = Math.max(v, peak[(k + e + WAYS) % WAYS]); return v; }); const knot = high.reduce((m, v, k) => (Math.cos(((k + 0.5) / WAYS) * TAU) > 0.8 ? Math.max(m, v) : m), 0); let fore = knot > 0 && knot < 0.17 ? mix(knot, hangsTo, clamp(2 * flare)) : hangsTo, back = hangsTo; around((k) => { const c = Math.cos(((k + 0.5) / WAYS) * TAU); if (c > 0.7) fore = Math.max(fore, d[k]); if (c < -0.7) back = Math.max(back, d[k]); });  if (pressed) back = Math.max(back, fore - 0.03); d = d.map((_, k) => mix(back, fore, 0.5 + 0.5 * Math.cos(((k + 0.5) / WAYS) * TAU))); for (let it = 0; it < (few ? 1 : 12); it++) d = d.map((v, k) => (d[(k + WAYS - 1) % WAYS] + 2 * v + d[(k + 1) % WAYS]) / 4);  if (shoe.own) { const out = high.reduce((m, h, k) => (h > 0 ? Math.max(m, inRow(S, S0, h, k, S1) - r0[k]) : m), 0), by = 0.04 * smooth(0.04, 0.02, out); d = d.map((v, k) => { let m = v + 0.008; for (let e = -ways(7); e <= ways(7); e++) { const h = high[(k + e + WAYS) % WAYS]; if (h > 0) m = Math.min(m, h); } return Math.max(hangsTo, m - 0.008, v - by); }); for (let it = 0; it < (few ? 1 : 6); it++) d = d.map((v, k) => (d[(k + WAYS - 1) % WAYS] + 2 * v + d[(k + 1) % WAYS]) / 4); }  if (pressed) { const lean = (k) => (d0 - d1) * (0.5 - 0.5 * Math.cos(((k + 0.5) / WAYS) * TAU)), d0 = d[0], d1 = d[WAYS / 2], top9 = d.reduce((m, v, k) => Math.min(m, v + lean(k)), 9); d = d.map((_, k) => Math.max(hangsTo, top9 - lean(k))); }   const round9 = S.map((v) => v.map((u, k) => { let m = u; for (let j = -ways(2); j <= ways(2); j++) m = Math.max(m, v[(k + j + WAYS) % WAYS] * Math.cos((j / WAYS) * TAU)); return m; })); around((k) => { const side = Math.sin(((k + 0.5) / WAYS) * TAU); r[k] = Math.max(Math.min(bell ? room(k, ex) : 9, r0[k] + flare * (opens / 0.11) * (end - Math.max(d[k], clearance)) * (0.7 +  (opens < 0.11 && side < 0 ? -0.4 : 0.8) * side ** 2)), inRow(round9, S0, d[k], k, S1) + over9, inRow(round9, S0, d[k] + 0.012, k, S1) + over9); }); const most = r.slice(); for (let it = 0; it < ways(4); it++) r = even(r, most);  if (pressed) { const jt = Math.min(rows - 1, Math.round((y0 - low + 0.12) / STEP)), yt = yOf(jt); around((k) => { const g = ((k + 0.5) / WAYS) * TAU, off = (x, z) => x * Math.sin(g) + z * Math.cos(g), from = R[jt][k] + off(mx[jt], mz[jt]), to = r[k] + off(ex, ez); for (let j = jt + 1; j < rows; j++) R[j][k] = Math.max(G[j][k] + least, mix(from, to, (yt - yOf(j)) / (yt - d[k])) - off(mx[j], mz[j])); }); }
    drop = [d, r, round9, S1, d[0], pleated * ( pressed ? 0.4 : 1) * clamp((d[0] - d[WAYS / 2]) / 0.05) * clamp(1 - 3 * flare)]; }
   const straight = (v, a) => mix(inRows(R, y0, knee, a, STEP), inRing(drop[1], a), clamp((knee - v) / (knee - inRing(drop[0], a))));
   if (pressed) pressed.across = (x, y, z) => { const a = Math.atan2(Math.abs(x) - mid(mx, y), z - mid(mz, y)); return Math.sin(a) * (drop !== null && y < knee ? straight(y, a) : inRows(R, y0, y, a, STEP)); };
  
  const seated = (u, deep) => { const part = mix(0.55, skirts ? 1 : 0.85, far); return round(u / (skirts ? mix(0.13, 0.04, far) : 0.13)) * (seam === null ? part : mix(Math.max(part, 1 - seam / Math.max(seam, deep)), part, far)); };
  
  const seamOf = (i, y, z) => { const s = mine[i] || sideOf(at[i * 3]), a = s * drawnX(i, 0, y, z); const d = Math.max(0, fork - y); return (Math.max(front9 === null ? Math.min(0.0015, 0.15 * d) : Math.sqrt(ARCH * ARCH - Math.max(0, ARCH - d) ** 2), inner * d) - a) / Math.max(1e-3, s * 10 * drawnX(i, s * 0.1, y, z) - 10 * a); }; let inner = 0; if (whole) { let r = 0, h = -1; (() => { for (let k = 0; k < WAYS; k++) r = Math.max(r, -Math.sin(((k + 0.5) / WAYS) * TAU) * Math.max(R[rows - 1][k], drop === null ? 0 : drop[1][k])); })(); (() => { for (let i = 0; i < n; i++) if (mine[i] && (h < 0 || Math.abs(at[i * 3 + 1] - end) < Math.abs(at[h * 3 + 1] - end))) h = i; })(); if (h >= 0) inner = Math.max(0, mine[h] * drawnX(h, mine[h] * (ex - r), end, ez)) / Math.max(0.1, fork - end); }
  
  const ridge = (p) => (0.5 + 0.5 * Math.sin(p * TAU)) ** 2, deep9 = pleated * mix(0.6, 1, far), deep8 = mix(0.3, 1, smooth(0.4, 0.95, fit)), rests = drop !== null ? end + 0.015 : boot > 0 ? boot : 9, foldsOut = (y, a, s) => { const c = Math.cos(a), u = y - rests, k = y - knee, o = s < 0 ? 0.4 : 0; let d = 0; if (k > 0.02) d = 0.005 * ridge(k / 0.12 + 0.24 * a + o) * smooth(0.02, 0.1, k) * smooth(low - 0.02, low - 0.1, y) * smooth(-0.5, 0.3, Math.cos(a + 0.5)); if (c < 0.2 && Math.abs(k + 0.01) < 0.09) d += 0.0055 * ridge(k / 0.055 + 0.2 * Math.abs(Math.sin(a)) + o) * smooth(0.09, 0.03, Math.abs(k + 0.01)) * smooth(0.2, -0.5, c);  if (drop === null) for (const u9 of seam === null ? [u] :  [u - 0.024, u, u + 0.024]) if (u9 > 0 && u9 < 0.2) { const h = u9 + 0.012 * Math.sin(a + 2 * o) + 0.006 * Math.sin(3 * a + 5 * o), bell = (at, wide) => smooth(wide, 0, Math.abs(h - at)); d += (deep8 / (seam === null ? 1 : 3)) * (0.014 * bell(0.035, 0.035) - 0.008 * bell(0.072, 0.026) + 0.009 * bell(0.11, 0.04) * smooth(0.01, -0.05, k)); } return deep9 * d; };
  laps(n, (i, z9) => { for (; i < z9; i++) {
    if (!is[i]) continue; const q = i * 3, x = at[q], y = at[q + 1], z = at[q + 2], s = mine[i] || (x < 0 ? -1 : 1), t = smooth(low - 0.008, low + (smoothed && z > 0 ?  mix(0.05, 0.014, smooth(0, 0.04, z)) : 0.05), y); let X = 0, Y = y, Z = 0; const sag9 = sunk(x, y, z), down = front9 === null ? y : y - sag9;
    if (t < 1) { const ax = mid(mx, y), az = mid(mz, y), a = Math.atan2(s * x - ax, z - az); let v = !few && boot > 0 ? y - 0.05 * pleated * smooth(boot + 0.01, boot + 0.1, y) * smooth(knee - 0.01, knee - 0.1, y) : y, r = inRows(R, y0, v, a, STEP); if (drop !== null && y < from) { const u = (from - y) / (from - end), e = y - end; v = y - (end - inRing(drop[0], a)) * u - (few ? 0 : 0.04 * smooth(0.02, 0.15, e) * smooth(0.34, 0.18, e)); r = inRows(R, y0, Math.max(v, end), a, STEP); const to9 = inRing(drop[1], a); r = bell || pressed ? Math.max(r, straight(v, a)) : mix(r, Math.max(r, to9), mix(smooth(0.35, 1, u), u, cut)); if (!few && drop[5] > 0) { const c = Math.cos(a), h = v - drop[4] - 0.012 * Math.sin(a) + 0.02 * (1 - c), m = drop[5] * smooth(-0.4, 0.6, c), bell = (at, wide) => smooth(wide, 0, Math.abs(h - at)); r += m * (0.013 * bell(0.08, 0.045) - 0.009 * bell(0.038, 0.028)); v -= 0.01 * m * bell(0.085, 0.04); }  if (u > 0.2) r = Math.max(r, inRows(drop[2], 0.2, v, a, drop[3]) + 0.005, flare > 0 ? inRows(drop[2], 0.2, Math.max(v - 0.025, inRing(drop[0], a)), a, drop[3]) * smooth(0, 0.1, flare) : 0); }
      if (!few && deep9 > 0) r += foldsOut(v, a, s); let px = ax + Math.sin(a) * r;  px = Math.max(0, px - Math.max(0, px - 0.002) * smooth(-0.35, -0.85, Math.sin(a)) * (front9 === null ? 1 : smooth(0.5, 0, Math.cos(a))) * smooth(low - 0.2, low - 0.01, y), (mine[i] || front9 !== null) && down < fork && Math.sin(a) < 0 ? Math.max(front9 === null ? 0 : Math.min(ARCH, s * x), seamOf(i, down, z)) : 0); X = s * px * (1 - t); Y = mix(v, y, t); Z = (az + Math.cos(a) * r) * (1 - t); }
    if (t > 0) { const r = Math.hypot(x, z) || 1e-6, a = Math.atan2(x, z), T = inRows(H, h0, y, a, STEP), c = Math.cos(a), u = y - low, near = smooth(0.095, 0.05, Math.abs(Math.sin(a) * T)), k = smoothed && c > 0 ? 1 : mix(1, c > 0 ? (plain ? clamp(u / 0.15) : round(u / mix(0.1, 0.06, far))) : seated(u, T - r), near), p = r + Math.max(0, T - r) * k + mix(0.0015, skirts ? falls(y) : mix(eT, eH, clamp((2 * u) / Math.max(0.1, top - low))), clamp((worn - y) / 0.07)); X += Math.sin(a) * p * t; Z += c * p * t; }
    
    if (front9 !== null && z > 0) { const f = smooth(0, 0.012, z) * smooth(1, 0.5, Math.abs(x) / mid(mx, low)) * (y < low ? clamp(1 - (low - y) / 0.14) : smooth(low + 0.08, low + 0.02, y)); const F = front9(X, down); Z = mix(Z, Math.max(Z, F), f); if (y > low - 0.14) Z = Math.min(Z, F); ahead[i] = smooth(0.09, 0.06, Math.abs(X)) * smooth(F - 0.01, F - 0.002, Z) * smooth(low + 0.1, low + 0.07, y) * smooth(low - 0.14, low - 0.08, y); }
    
    if (gathered > 0) { const w9 = Math.atan2(x, z), u = clamp((top - y) / (top - end)), l = Math.hypot(x, z) || 1, d = gathered * (0.005 + 0.009 * u) * Math.sin(13 * w9 + 0.9 * Math.sin(2 * w9 + 0.6)) * smooth(0.01, 0.04, Math.abs(x)) * (mine[i] ? smooth(-0.5, 0.1, s * x - mid(mx, y)) : 1); X += (x / l) * d; Z += (z / l) * d; }
    
    if (!few && !smoothed && !plain && z > 0) { const ux = Math.abs(x), uy = y - low + 0.015, p = Math.hypot(ux, uy), g = Math.atan2(uy, ux), k = p > 0.035 && p < 0.19 ? mix(0.003, 0.0075, far) * pleated * smooth(0.035, 0.07, p) * smooth(0.19, 0.11, p) * smooth(-0.5, -0.1, g) * smooth(1.25, 0.95, g) * smooth(0, 0.04, z) : 0; if (k > 0) { const d = k * Math.sin(g * 11 + (x < 0 ? 0.6 : 0)), l = Math.hypot(X - s * mid(mx, y) * (1 - t), Z - mid(mz, y) * (1 - t)) || 1; X += ((X - s * mid(mx, y) * (1 - t)) / l) * d; Z += ((Z - mid(mz, y) * (1 - t)) / l) * d; } }
    Y -= sag9; to[q] = X; to[q + 1] = Y; to[q + 2] = Z;
  } });
  
  const soft = [], much = new Float32Array(n); laps(n, (i, z9) => { for (; i < z9; i++) if (is[i] && NB.n[i]) { const q = i * 3, m = smooth(0.08, 0.03, Math.sqrt(to[q] ** 2 + (1.2 * (to[q + 1] - fork)) ** 2 + ((smoothed && to[q + 2] > 0 ? 1 : 0.45) * to[q + 2]) ** 2)) * smooth(fork - 0.05, fork - 0.01, to[q + 1]); if (m > 0.01) { much[i] = m; soft.push(i); } } });
  const next = new Float32Array(soft.length * 3); for (let it = 0; it < ways(12); it++) { laps(soft.length, (k, z9) => { for (; k < z9; k++) { const i = soft[k], f = NB.from[i], c = NB.n[i]; let X = 0, Y = 0, Z = 0, m = 0; for (let j = f; j < f + c; j++) { const q = NB.to[j]; if (is[q]) { X += to[q * 3]; Y += to[q * 3 + 1]; Z += to[q * 3 + 2]; m++; } } const by = m ? 0.5 * much[i] : 0; m ||= 1; next[k * 3] = mix(to[i * 3], X / m, by); next[k * 3 + 1] = mix(to[i * 3 + 1], Y / m, by); next[k * 3 + 2] = mix(to[i * 3 + 2], Z / m, by); } }); laps(soft.length, (k, z9) => { for (; k < z9; k++) { const i = soft[k]; let x = next[k * 3]; if (mine[i]) x = mine[i] * Math.min(mine[i] * x, mine[i] * to[i * 3]); if (next[k * 3 + 1] < fork - 0.004 && (mine[i] || front9 !== null)) { const s = mine[i] || sideOf(x); x = s * Math.max(seamOf(i, next[k * 3 + 1], next[k * 3 + 2]), s * x); } to[i * 3] = x; to[i * 3 + 1] = next[k * 3 + 1]; to[i * 3 + 2] = next[k * 3 + 2]; } }); }
  
  
  const hers9 = new Float32Array(n), L9 = close > 0 ? L.slice() : L, Q9 = close > 0 ? Q.slice() : Q; if (close > 0) laps(n, (i, z9) => { for (; i < z9; i++) if (is[i]) { const q = i * 3, x = at[q], y = at[q + 1], z = at[q + 2], u = Math.abs(x) - mid(mx, y), inside = -u / (Math.hypot(u, z - mid(mz, y)) || 1), h = y - low, over = (beneath ? smooth(0, -0.05, z) : 1) * Math.max(smooth(-0.07, -0.02, h) * smooth(0.06, 0, h) * smooth(0.1, 0.7, inside), smooth(-0.1, -0.02, h) * (z > 0 ? smooth(0, 0.03, z) * smooth(0.15, 0.1, Math.abs(x)) * smooth(0.17, 0.09, h) : smooth(0.05, 0.02, Math.abs(x)) * smooth(0.05, 0, h))), held = smooth(0.042, 0.002, Math.abs(line[i])), span = smooth(0.09, 0.035, Math.abs(x)) * smooth(-0.075, 0, h) * smooth(0.17, 0.06, h), c = close * (1 - (1 - held) * (1 - 0.64 * close * smooth(0, 0.06, z)) * Math.max(over, span * (z > 0 ? 0.94 : 0.68))) * (bell ? smooth(opened - 0.01, opened + 0.05, y) : drop !== null ? smooth(end, end + 0.12, y) : 1); hers9[i] = c; for (let k = q; k < q + 3; k++) to[k] = mix(to[k], at[k] + facing[k] * (skin + 0.001 * (1 - held)), c); } });
  if (close > 0) fitPanel();
  const SEEN = 0.04, its9 = Math.max(knee, end + SEEN * smooth(knee + 0.09, knee + 0.15, end)), on = [], b = new Int16Array(bones), w = new Float32Array(bw); (() => { for (let i = 0; i < n; i++) { const y = at[i * 3 + 1]; if (is[i] && NB.n[i] && y > knee + 0.09 && y < hip + 0.16) on.push(i); } })();
  const ks = on.map((i) => 0.6 * smooth(Math.max(knee + 0.09, its9), Math.max(knee + 0.2, end + 0.12), at[i * 3 + 1]) * smooth(hip + 0.16, hip + 0.1, at[i * 3 + 1])); const l2 = new Float32Array(on.length), q2 = new Float32Array(on.length), { from: from9, n: n9, to: to9 } = NB; for (let it = 0; it < ways(16); it++) { laps(on.length, (e, z9) => { for (; e < z9; e++) { const i = on[e], f = from9[i], c = n9[i], k = ks[e]; let p = 0, r = 0; for (let j = f; j < f + c; j++) { const o = to9[j]; p += L[o]; r += Q[o]; } l2[e] = L[i] + (p / c - L[i]) * k; q2[e] = Q[i] + (r / c - Q[i]) * k; } }); on.forEach((i, e) => { L[i] = l2[e]; Q[i] = q2[e]; }); }
  
  const H9 = Math.max(0.02, hip - fork), D9 = Math.max(0.01, fork - its9), DF = Math.max(0.01, fork - Math.max(knee, end)), goes = (d, D) => (d > 0 ? (Math.min(d, D) / (Math.min(d, D) + H9)) * ((D + H9) / D) : 0); on.forEach((i) => { const y = to[i * 3 + 1], d = fork - y, c = smoothed ? smooth(0, 0.05, to[i * 3 + 2]) : 0; if (((!mine[i] || d < -0.06) && c === 0) || d > (c > 0 ? DF : D9)) return; const l = L[i] + Q[i], v = goes(d, D9), x = mine[i] * to[i * 3] - mid(mx, y), k = smooth(0.1, 0.8, -x / (Math.hypot(x, to[i * 3 + 2] - mid(mz, y)) || 1)), part = Math.min(Math.abs(L[i] - Q[i]), l * mix(1, Math.max(v, smooth(0.015, 0.06, -d)), k)); if (mine[i]) { L[i] = (l + mine[i] * part) / 2; Q[i] = l - L[i]; }
     if (c > 0) { const m = smooth(top, fork, y), a = (m / 2) * (1 + (mine[i] || sideOf(to[i * 3])) * (1 - (1 - goes(d, DF)) * (1 - clamp(Math.abs(to[i * 3]) / 0.09)))); L[i] = mix(L[i], a, c); Q[i] = mix(Q[i], m - a, c); } });
  const meets = Math.min(MEETS, Math.max(0.03, low - (beneath || end) - SEEN)); if (close > 0) on.forEach((i) => { L[i] = mix(L[i], L9[i], hers9[i]); Q[i] = mix(Q[i], Q9[i], hers9[i]);
     const h = at[i * 3 + 1] - (before > 8 ? low : mix(low, before, smooth(0, 0.05, at[i * 3 + 2]))), g = Math.max(smooth(0, meets, Math.max(0, -h) + Math.abs(at[i * 3])), smooth(0.02, 0.07, h)), l = L[i] + Q[i], d = L[i] - Q[i]; if (Math.abs(d) > l * g) { L[i] = (l + Math.sign(d) * l * g) / 2; Q[i] = l - L[i]; hers9[i] = 0; } });
  on.forEach((i) => {  if (hers9[i] > 0.9) return; const e = i * 4, left = Math.max(0, 1 - L[i] - Q[i]); let p = -1, r = -1; for (let k = e; k < e + 4; k++) if (bw[k] > 0 && bones[k] !== BI.leftUpperLeg && bones[k] !== BI.rightUpperLeg) { if (p < 0 || bw[k] > bw[p]) { r = p; p = k; } else if (r < 0 || bw[k] > bw[r]) r = k; } const sum = p < 0 ? 0 : r < 0 ? bw[p] : bw[p] + bw[r]; b[e] = BI.leftUpperLeg; w[e] = L[i]; b[e + 1] = BI.rightUpperLeg; w[e + 1] = Q[i]; b[e + 2] = p < 0 ? BI.hips : bones[p]; w[e + 2] = p < 0 ? left : (bw[p] * left) / sum; b[e + 3] = r < 0 ? BI.hips : bones[r]; w[e + 3] = r < 0 ? 0 : (bw[r] * left) / sum; });
  if (drop !== null) (() => { for (let i = 0; i < n; i++) if (is[i] && mine[i] && at[i * 3 + 1] < 0.3) { const e = i * 4, shin = mine[i] > 0 ? BI.leftLowerLeg : BI.rightLowerLeg, foot = mine[i] > 0 ? BI.leftFoot : BI.rightFoot; let f = 0; for (let k = e; k < e + 4; k++) if (bw[k] > 0 && bones[k] !== shin) f += bw[k]; f = Math.max(0.7 * f, 0.92 * smooth(-0.05, 0.08, to[i * 3 + 2] - ez) * smooth(0.28, 0.13, to[i * 3 + 1]), 0.6 * smooth(-0.02, -0.06, to[i * 3 + 2] - ez) * smooth(0.11, 0.05, to[i * 3 + 1])); b[e] = shin; w[e] = 1 - f; b[e + 1] = foot; w[e + 1] = f; b[e + 2] = b[e + 3] = shin; w[e + 2] = w[e + 3] = 0; } })();
  const hangs = bends ? smooth(knee - 0.09, knee - 0.05, end) : 0, its = bends && (!few || hangs > 0) ? { b: b.slice(), w: w.slice() } : { b, w };  
  if (its.w !== w) (() => { for (let i = 0; i < n; i++) { const over = knee - at[i * 3 + 1]; if (!is[i] || !mine[i] || Math.abs(over) >= 0.1) continue; const { b, w } = its, [thigh, shin] = mine[i] > 0 ? [BI.leftUpperLeg, BI.leftLowerLeg] : [BI.rightUpperLeg, BI.rightLowerLeg]; let up = -1, low = -1, all = 0; for (let k = i * 4; k < i * 4 + 4; k++) { const on = b[k] === thigh || b[k] === shin; if (w[k] > 0 && !on) continue; if (on) all += w[k]; w[k] = 0; if (up < 0) up = k; else if (low < 0) low = k; } if (low < 0) { if (up >= 0) w[up] = all; continue; }
    const f = Math.min(clamp(0.5 + over / (2 * mix(0.09, 0.05, clamp(0.5 + 8 * (at[i * 3 + 2] - mid(mz, at[i * 3 + 1])))))), 1 - 0.5 * hangs); b[up] = thigh; w[up] = all * (1 - f); b[low] = shin; w[low] = all * f; } })();
  
  const fold = (i) => { const q = i * 3, y = to[q + 1]; folds[i] =  pressed ? clamp(0.8 * smooth(0.65, 0.45, fit) * smooth(0.12, 0.03, Math.abs(y - knee)) + 0.8 * smooth(0.2, 0.12, low - y) * smooth(0, 0.04, low - y) * smooth(0.03, -0.03, (mine[i] || 1) * to[q] - mid(mx, y))) : clamp(0.4 + 0.3 * smooth(0.16, 0.05, Math.abs(y - knee + 0.02)) * smooth(0.02, -0.03, to[q + 2] - mid(mz, y)) + (shoe || boot > 0 ? 0.25 * smooth(knee - 0.1, 0.2, y) : 0) + 0.4 * smooth(0.07, 0.02, Math.abs(y - low + 0.05)) * smooth(-0.02, -0.06, to[q + 2])) * smooth(low - 0.02, low - 0.14, y + 0.12 * smooth(0, -0.05, to[q + 2])); }; laps(n, (i, z9) => { for (; i < z9; i++) if (is[i]) fold(i); });
  const lid = drop === null ? null : (x, y, z) => { const dx = Math.abs(x) - ex, dz = z - ez, a = Math.atan2(dx, dz), h = inRing(drop[0], a), r = inRing(drop[1], a); return smooth(h + 0.002, h + 0.012, y) * smooth(r + 0.04, r + 0.025, Math.hypot(dx, dz)) * smooth(0.4, 0.38, y); };
  
  const lit = front9 === null && !pressed ? null : (N, i) => { if (pressed && mine[i]) {  const q = i * 3, s = mine[i], y = to[q + 1], x = s * to[q] - mid(mx, y), z = to[q + 2] - mid(mz, y), l = Math.hypot(x, z) || 1, e = RIDGE * smooth(low - 0.02, low - 0.12, y) * Math.sign(x) * (z / l), X = s * (x / l + e * (z / l)), Z = z / l - e * (x / l), f = Math.sqrt(Math.max(0, 1 - N[q + 1] ** 2)) / Math.hypot(X, Z), k = smooth(low - 0.02, low - 0.12, y); N[q] = mix(N[q], X * f, k); N[q + 2] = mix(N[q + 2], Z * f, k); } if (front9 === null) return; const k = ahead[i], q = i * 3; if (!(k > 0)) return; const s = sideOf(to[q]), x = Math.abs(to[q]), y = to[q + 1], z = front9(x, y), v = 250 * smooth(-0.15, 0.03, fork - y), X = (z - front9(x + 0.004, y)) * v * s, Y = (z - front9(x, y + 0.004)) * v, l = Math.hypot(X, Y, 1); N[q] = mix(N[q], X / l, k); N[q + 1] = mix(N[q + 1], Y / l, k); N[q + 2] = mix(N[q + 2], 1 / l, k); };
  return { at: to, b, w, own: its, folds, lid, lit, fork: low, shade: new Uint8Array(n).fill(1)  };
}

export function pressedOn(mid, fork, foot) { const a = [0, 0], b = [0, 0]; mid(fork - 0.04, 1, a); mid(foot, 1, b); return { mid: (y, k) => mix(b[k], a[k], clamp((y - foot) / (fork - 0.04 - foot))), across: null }; }






export function lacedSides(mid, top, fork) { const high = top - 0.052, low = 0.54, at = [0, 0],  lean = (y) => mix(0.062, 0.07, smooth(0.6, 0.95, y)), R = 0.095,  wide = (y) => 0.0125 + 0.0065 * smooth(0.62, 0.92, y); return { low, high,  off: (x, y, z) => { mid(y, smooth(fork + 0.1, fork, y), at); const u = Math.abs(x) - at[0], v = z - at[1], r = Math.hypot(u, v); return u < 0 || y > high + 0.05 || y < low - 0.02 ? 9 : (Math.atan2(v, u) - Math.asin(Math.min(1, lean(y) / r))) * r; }, z: (y, s) => { mid(y, smooth(fork + 0.1, fork, y), at); return at[1] + R * Math.sin(Math.asin(lean(y) / R) + s / R); }, wide, half: (y) => wide(y) * Math.sqrt(clamp((y - low) / 0.06) * clamp((high - y) / 0.028)) - 0.0004 }; }

export const levelled = (x) => 0.1 * (0.11 - Math.abs(x));


export function yokeAt(w, waist, x, y, z) {
  const width = w.leg?.cut ? 0.042 : 0.062;
  return y - waist(x, z) + width;
}
export function waistAt(top, x, z, tension, opening, yoke) {
  const back = 0.05 * smooth(1.0, 0.94, top), raise = back * smooth(-0.02, -0.09, z);
  if (!tension) return top + raise;
  if (yoke && !opening) {
    const end = (Math.hypot(x, 0.008) - 0.008) / (Math.hypot(x, z) || 1);
    const v = mix(0.026, 0.059, smooth(-0.08, 0.08, z));
    return top + raise + tension * (0.01 - v * (1 - end));
  }
  
  
  const across = opening ? x * opening.aspect : x;
  const c = (z - 0.015) / (Math.hypot(across, z - 0.015) || 1);
  const dip = opening ? mix(0.02, 0.05, smooth(1.03, 0.946, top)) : 0;
  const curve = opening ? 0.022 * (1 - c * c) - dip * Math.max(0, c) ** 2 : 0.012 * (1 - c * c) - 0.006 * c;
  return top + mix(raise, back * smooth(0.35, -0.85, c) + curve, tension);
}
export function makingOf(w, { top, waistAt, fork, foot, hem, band, creases, mid, level, belted, panelled, tucked, worn = 9, sides = null, skin, plain = false, close = false, pressed = null, elastic = false }) {
  const knit = w.matter === "knit", denim = w.matter === "denim", BAND = 0.038, waist = top - BAND, at = [0, 0], parts = [], seams = [], own = { tone: w.tone, step: true }, base = knit ? 0.034 : w.matter === "leather" ? 0.012 : 0.016, over = foot + (tucked ? 0 : band > 0 ? band + 0.025 : base) - 1e-4, seam = (f, where) => seams.push(Object.assign(f, { base, at: where, plain: true })), lies = (fs, thick) => parts.push({ ...own, thick, fs, f: (...p) => Math.min(...fs.map((g) => g(...p))) }),  down = (f, thread) => {
    
    
    seam(f, thread ?? (() => false));
    const s = seams.at(-1);
    s.plain = !thread || !w.seamTone;
    s.fold = () => [0, 0, 0];
  };
  
  if (hem && !band) seam((x, y) => y - foot - level(x) - base, () => true);
  
  if (close) {
    if (worn > top - 0.1) {
      const under = (x, y, z) => yokeAt(w, waistAt, x, y, z);
      if (w.panel?.at !== "yoke") parts.push({ tone: w.tone, thick: 0.0016, f: under });
      seam((x) => x, (x, y, z) => z < 0 && y > fork + 0.012 && under(x, y, z) < 0);
    }
    
    
    if (w.trim && w.panel?.at === "yoke" && foot < 0.425) {
      parts.push({ tone: w.trim, curve: true, f: (x, y, z) => {
        if (y >= 0.46) return 0.43 - y;
        mid(y, 1, at);
        const u = smooth(0.155, 0.45, y);
        const arc = Math.atan2(z - at[1], Math.abs(x) - at[0]);
        return 0.046 * (0.61 - 0.72 * u ** 3 - Math.abs(arc - 0.61 + 0.53 * u));
      } });
    }
    return { parts, seams };
  }
  if (w.pleats > 0) for (const c of creases) seam((x, y, z) => c(x, y, z), (x, y, z) => y > over && c.at(x, y, z));
  
  else if (pressed) { seam((x, y, z) => pressed.across(x, y, z), () => false); seams.at(-1).fold = ([x, y]) => [sideOf(x) * RIDGE * smooth(fork + 0.1, fork - 0.02, y), 0, 0]; }
   const bare = w.close === "none" || w.close === "double", shows = worn > fork + 0.1 && !bare, flap = shows && (denim || w.matter === "leather"), shut = shows && !knit && !flap; if (!knit && shows) { if (flap) { const WIDE = 0.036, foot9 = (x, y) => (y - fork - 0.04) * 0.75 - x * 0.66; lies([(x) => x + 0.0008, (x, y, z) => (z > 0 ? WIDE - x : -1), foot9], 0.0036); down((x, y, z) => (z > 0 ? WIDE * 0.63 * Math.sqrt(smooth(fork + 0.05, fork + 0.092, y)) - x : 9), (x, y, z) => z > 0 && x > 0 && y <= waist && y > fork + 0.05); }
    if (!sides) {  const mouth = denim ? (x, y) => 0.085 * Math.hypot((0.193 - Math.abs(x)) / 0.085, (top - y) / 0.107) - 0.085 : (x, y) => (0.088 - Math.abs(x)) * 0.8 + (waist - y) * 0.6, MW = 0.017; lies([(x, y, z) => (z > 0 && y < waist + 0.004 ? mouth(x, y) : -1), (x, y) => MW - mouth(x, y), (x, y, z) => { mid(y, smooth(fork + 0.1, fork, y), at); return z - at[1]; }], 0.0022); down((x, y, z) => (z > 0 ? mouth(x, y) - MW / 2 : 9), (x, y, z) => z > 0 && y < top && Math.abs(x) < (denim ? 0.193 : 0.16)); } }
  if (worn > waist - 0.03 && !w.edge && !belted) { parts.push({ ...own, thick: plain ? 0.002 : 0.0038, f: (x, y, z, i, d, k) => (k === 3 ? BAND - d : -1) });
    down((x, y, z) => (y > waist - 0.06 ? waistAt(x, z) - BAND / 2 - y : 9));
     if (!knit && !bare) for (const [c, back] of [[-0.062, false], [0.062, false], [-0.105, true], [0, true], [0.105, true]]) lies([(x, y, z, i, d, k) => (k === 3 && z < 0 === back ? BAND + 0.006 - d : -1), (x, y, z, i, d) => d - 0.001, (x) => x - c + 0.006, (x) => c + 0.006 - x], plain ? 0.005 : 0.0085); }
    seam((x) => x, (x, y, z) => y > fork + (shut && z > 0 ? 0.04 : 0) && !(plain && !shut && z > 0) && y < (z > 0 && flap ? fork + 0.04 + 0.002 : waist + 0.01));
  if (sides) { const { off, half, wide } = sides,  near = (g) => (x, y, z) => { const d = off(x, y, z); return d === 9 ? -1 : g(x, y, d); }, fore = (x, y, z) => half(y) - off(x, y, z), aft = (x, y, z) => { const d = off(x, y, z); return d === 9 ? -1 : half(y) + d; };
    parts.push({ tone: skin, matter: MATTER.skin, plain: true, wide: 0.02, fs: [fore, aft], f: (x, y, z) => Math.min(fore(x, y, z), aft(x, y, z)) });
    for (const s of [1, -1]) lies([(x, y, z) => { const d = off(x, y, z); return d === 9 ? -1 : s * d - half(y); }, near((x, y, d) => wide(y) + 0.0125 - s * d), (x, y) => waist - y], 0.0024); if (w.seamTone) for (const s of [1, -1]) { const rim = (y, d) => s * d - wide(y) - 0.0125, fs = [near((x, y, d) => rim(y, d) + 0.0018), near((x, y, d) => 0.0004 - rim(y, d)), (x, y) => waist - y]; parts.push({ ...own, tone: w.seamTone, thick: 0.0032, fs, f: (...p) => Math.min(...fs.map((g) => g(...p))) }); } }
   if (w.seams === "knees") for (const f of [(x, y) => y - 0.545 - 0.42 * (Math.abs(x) - 0.107), (x, y) => y - 0.452]) { const fs = [(x, y) => f(x, y) + 0.0026, (x, y) => 0.0026 - f(x, y), (x, y, z) => { mid(y, 1, at); return z - at[1]; }]; parts.push({ ...own, tone: w.seamTone ?? w.tone, thick: 0.0018, fs, f: (...p) => Math.min(...fs.map((g) => g(...p))) }); down(f); }
  if (!panelled && !sides && foot < fork - 0.05) seam((x, y, z) => { mid(y, smooth(fork + 0.1, fork, y), at); return z - at[1]; }, (x, y) => { mid(y, 1, at); return y < waist && y > over && Math.abs(x) > at[0]; });
   if (!knit && !denim && !elastic && !w.pockets?.length) seam((x, y) => y - fork - 0.072, (x, y, z) => z < -0.01 && Math.abs(Math.abs(x) - 0.085) < 0.047);
  if (denim && worn > top - 0.07) seam((x, y) => y - (top - 0.098 + 0.034 * clamp((Math.abs(x) - 0.02) / 0.11)), (x, y, z) => z < -0.01);
  return { parts, seams };
}

;$run.rule=2;$module("avatar/trousers.js",$m,{});
