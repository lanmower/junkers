import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fewer.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};




















const LINE = 0.1;
new Uint32Array(0).ids = null;
const paced = (S, n, f) => { for (let i = 0; i < n; i += 16) f(S, i, Math.min(n, i + 16)); };
export function fewer(at, faces, most, odd, near = false, worse = null, dear = null, flat = null, placed = false, ids = null, asWas = false, mids = false, sides = false, rims = null, spread = null, open = false, within = 0) {
  const n = at.length / 3, F = new Uint32Array(faces), m = F.length, I = () => new Int32Array(n), big = () => new Uint32Array(m), fl = new Float32Array(3), bits = new Uint32Array(fl.buffer); fl[0] = within * within;
  
  
  
  
  
  
  const bins = 2048 + 2048 + 1024, capacity = 2 << (32 - Math.clz32(n));
  const tab = new Int32Array(Math.max(capacity, n + bins));
  const S = {
    at, n, F, O: new Int32Array(m), odd, near, worse, flat: null, asWas, mids: false, sides, own: I(), next: I().fill(-1), D: dear ? new Float32Array(n).fill(1) : null, Q: new Float64Array(11 * n), C: new Float64Array(4), fl, bits, id: ids === null ? null : new Uint32Array(ids),
    part: I(), floor: I(), count: I(), fixed: new Uint8Array(n), thin: new Uint8Array(n), rim: null, open: false, spread, Q2: spread && new Float64Array(11 * n), Z: new Float64Array(n), Z2: spread && new Float64Array(n),
    
    starts: new Int32Array(n + 1), fill: I(), list: new Int32Array(m), mark: tab.subarray(n, 2 * n), gone: I(), held: new Uint8Array(n), stirred: new Uint8Array(n),
    L: flat && new Float64Array(6 * n), outer: null, P: placed && flat ? new Float64Array(19 * n) : null, s: 0, k: 0, E: 0, met: 0, o: 0, did: 0, due: 0, left: 0, gr: new Float64Array(8), G: new Float64Array(2),
    U: big(), limit: within > 0 ? bits[0] : 0xffffffff, one: big(), two: big(), tens: tab.subarray(n, n + bins),
    
    way: new Float64Array((4 * m) / 3),
    
    to9: new Int32Array(m), was9: new Int32Array(m), k9: big(), kw9: big(), w9: new Uint8Array(m), ww9: new Uint8Array(m), at9: new Int32Array(n + 1), aw9: new Int32Array(n + 1), new9: new Uint8Array(n).fill(1), tab, capacity, whole: -0, pieces: 0, most,
  };
  S.flat = flat; S.outer = flat && new Uint8Array(n); S.rim = open || rims ? new Int32Array(n) : null; S.open = open; let T = m / 3, turn = 0; paced(S, n, places); if (dear) paced({ dear, D: S.D, own: S.own }, n, dears); paced(S, m, owned); if (spread) paced({ at: spread, O: S.O, Q: S.Q2, way: S.way }, T, planes); paced(S, T, planes);  if (rims) (rims[0]?.length ? rims : [rims]).forEach((of, r) => rimmed(S, of, r)); apart(S, T); beside(S, T, true); paced(S, 3 * T, lines); if (S.P !== null) pictures(S, T);
  paced(S, S.n, lain);
  while (T > most) {
    S.mids = mids === true || T <= mids;
    if (turn) beside(S, T); S.mark.fill(-1); let x = S.held; S.held = S.stirred.fill(0); S.stirred = turn++ ? x : x.fill(1); x = S.to9; S.to9 = S.was9; S.was9 = x; x = S.k9; S.k9 = S.kw9; S.kw9 = x; x = S.w9; S.w9 = S.ww9; S.ww9 = x; x = S.at9; S.at9 = S.aw9; S.aw9 = x;
    S.E = S.met = 0; paced(S, S.n, edges); const E = S.E; S.new9.fill(0);
    sorted(S, E); S.did = 0; S.left = T - most; S.due = asWas || near ? E : S.left; paced(S, within > 0 ? E : Math.min(Math.max(8, E >> 1), E), loses); if (S.did <= (within > 0 ? T >> 8 : 0)) break;
    S.o = 0; S.fill.fill(0); paced(S, T, packed); T = S.o / 3;
  }
  
  const R = F.slice(0, 3 * T); if (S.id !== null) R.ids = S.id.slice(0, T); for (const k in S) { const a = S[k]; if (a !== at && a !== flat && a !== spread && a?.byteLength) a.buffer.transfer?.(0); } return R;
}

const MIDDLE = 1 << 30, LINES = MIDDLE - 2, stays = (a, b) => (a & ~b) !== 0;
function rimmed({ rim, own }, of, r) { for (const i of of) rim[own[i]] |= 1 << r; }

function places(S, i, e) {
  const { at, own, next, fl, bits, part, gone, tab, capacity: cap } = S;
  for (let o = 3 * i; i < e; i++, o += 3) {
    part[i] = gone[i] = i; fl[0] = at[o] + 0; fl[1] = at[o + 1] + 0; fl[2] = at[o + 2] + 0; let h = Math.imul(bits[0], 73856093) ^ Math.imul(bits[1], 19349663) ^ Math.imul(bits[2], 83492791); h = (h ^ (h >>> 15) ^ (h >>> 7)) & (cap - 1);
    for (; ; h = (h + 1) & (cap - 1)) { const f = tab[h] - 1; if (f < 0) { tab[h] = i + 1; own[i] = i; break; } const p = 3 * f; if (at[p] === at[o] && at[p + 1] === at[o + 1] && at[p + 2] === at[o + 2]) { own[i] = f; next[i] = next[f]; next[f] = i; break; } }
  }
}
function dears({ dear, D, own }, i, e) { for (; i < e; i++) if (dear[i] > D[own[i]]) D[own[i]] = dear[i]; }
function owned({ O, own, F, fill }, i, e) { for (; i < e; i++) fill[O[i] = own[F[i]]]++; }
const top = (part, i) => { while (part[i] !== i) i = part[i] = part[part[i]]; return i; };
function plane(Q, way, k, at, p, a, b, c) { const w = way[k + 3]; if (w === 0) return; const x = way[k] / w, y = way[k + 1] / w, z = way[k + 2] / w, d = -(x * at[p] + y * at[p + 1] + z * at[p + 2]), X = w * x, Y = w * y, Z = w * z, X2 = X + X, Y2 = Y + Y, Z2 = Z + Z, xx = X * x, xy = X2 * y, xz = X2 * z, xd = X2 * d, yy = Y * y, yz = Y2 * z, yd = Y2 * d, zz = Z * z, zd = Z2 * d, dd = w * d * d; for (let j = 0, q = a; j < 3; q = ++j < 2 ? b : c) { Q[q] += xx; Q[q + 1] += xy; Q[q + 2] += xz; Q[q + 3] += xd; Q[q + 4] += yy; Q[q + 5] += yz; Q[q + 6] += yd; Q[q + 7] += zz; Q[q + 8] += zd; Q[q + 9] += dd; Q[q + 10] += w; } }

function faced(at, C, c, i, j, k) { const ax = at[i], ay = at[i + 1], az = at[i + 2], ux = at[j] - ax, uy = at[j + 1] - ay, uz = at[j + 2] - az, vx = at[k] - ax, vy = at[k + 1] - ay, vz = at[k + 2] - az, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; C[c] = x; C[c + 1] = y; C[c + 2] = z; C[c + 3] = Math.sqrt(x * x + y * y + z * z); }

function apart(S, T) {
  paced(S, T, joined); paced(S, T, shared); if (S.most === 0) return; paced(S, S.n, floored);
  if (S.pieces < 2) S.floor.fill(0); else outermost(S);
}
function joined({ O, part }, f, e) { for (; f < e; f++) { const t = 3 * f, a = top(part, O[t]); part[top(part, O[t + 1])] = a; part[top(part, O[t + 2])] = a; } }
function shared(S, f, e) { const { way, O, part, Z: shares, count } = S; let whole = S.whole; for (; f < e; f++) { const l = way[4 * f + 3], r = top(part, O[3 * f]); shares[r] += l; count[r]++; whole += l; } S.whole = whole; }
function floored(S, r, e) { const { Z: shares, floor, whole, most } = S; for (; r < e; r++) if (shares[r] >= 0.005 * whole) { $z(S.pieces += $adds(1)); floor[r] = Math.ceil((most * shares[r]) / whole / 2); } }



function outermost(S) {
  const { at, n, fixed, thin } = S, boxes = [], is = new Int32Array(n), W = { at, own: S.own, part: S.part, floor: S.floor, boxes, is, nth: new Int32Array(n).fill(-1), of: new Int32Array(n).fill(-1), ends: null };
  paced(W, n, boxed);
  const ends = (W.ends = new Int32Array(boxes.length)); let sum = 0; for (let b = 0; b < boxes.length; b++) { ends[b] = sum; sum += boxes[b][6]; } paced(W, n, listed);
  for (let b = 0; b < boxes.length; b++) { const B = boxes[b], end = ends[b], from = end - B[6], e = [B[3] - B[0], B[4] - B[1], B[5] - B[2]].sort((x, y) => x - y); if (e[0] < e[1] / 4) for (let k = from; k < end; k++) thin[is[k]] = 1; furthest(at, is, from, end, B, fixed); }
}
function boxed({ at, own, part, floor, boxes, nth, of }, i, e) { for (; i < e; i++) { if (own[i] !== i) continue; const r = top(part, i); if (floor[r] === 0) continue; let b = nth[r]; if (b < 0) { b = nth[r] = boxes.length; boxes.push([1e9, 1e9, 1e9, -1e9, -1e9, -1e9, 0]); } of[i] = b; const B = boxes[b]; for (let k = 0; k < 3; k++) { const x = at[3 * i + k]; if (x < B[k]) B[k] = x; if (x > B[3 + k]) B[3 + k] = x; } B[6]++; } }
function listed({ of, is, ends }, i, e) { for (; i < e; i++) if (of[i] >= 0) is[ends[of[i]]++] = i; }
function furthest(at, is, from, end, B, fixed) {
  const w = B[3] - B[0], h = B[4] - B[1], l = B[5] - B[2], wide = Math.max(w, h, l), ex = w || 1, ey = h || 1, ez = l || 1, mx = (B[0] + B[3]) / 2, my = (B[1] + B[4]) / 2, mz = (B[2] + B[5]) / 2, kx = wide / ex, ky = wide / ey, kz = wide / ez;
  const best = new Float64Array(8).fill(-1e9).fill(1e9, 4), far = new Int32Array(8).fill(-1);
  for (let k = from; k < end; k++) { const o = 3 * is[k], x = ((at[o] - mx) / ex) * kx, y = ((at[o + 1] - my) / ey) * ky, z = ((at[o + 2] - mz) / ez) * kz, a = x + y, b = x - y; for (let s = 0; s < 4; s++) { const p = s & 1 ? a : b, d = s & 2 ? p + z : p - z; if (d > best[s]) { best[s] = d; far[s] = is[k]; } if (d < best[s + 4]) { best[s + 4] = d; far[s + 4] = is[k]; } } }
  for (const i of far) if (i >= 0) fixed[i] = 1;
}
function beside(S, T, first) {
  const { starts, fill, list, O, n, tab } = S, m = 3 * T; S.n = 0;
  for (let i = 0, p = 0; i < n; i++) { const u = first ? i : tab[i], k = fill[u]; if (!k) continue; tab[($z(S.n += $adds(1)) - 1)] = u; starts[u] = fill[u] = p; starts[u + 1] = p += k; }
  for (let t = 0; t < m; t += 3) { list[fill[O[t]]++] = t; list[fill[O[t + 1]]++] = t; list[fill[O[t + 2]]++] = t; }
}
function planes(S, f, T) {
  const { at, way, O, Q } = S;
  for (let t = 3 * f, k = 4 * f; t < 3 * T; t += 3, k += 4) {
    const a = O[t], b = O[t + 1], c = O[t + 2]; faced(at, way, k, 3 * a, 3 * b, 3 * c); plane(Q, way, k, at, 3 * a, 11 * a, 11 * b, 11 * c);
  }
}

function lines(S, i, T) {
  const { F, O, odd, flat, starts, list, next } = S;
  for (; i < T; i++) {
    const t = i - (i % 3), j = i % 3 === 2 ? t : i + 1, u = O[i], v = O[j]; if (u === v) continue; const f = F[i], g = F[j], lone = !odd || (next[u] < 0 && next[v] < 0); let had = 0, line = false, whole = flat === null || flat[2 * f] !== flat[2 * f]; for (let k = starts[u], end = starts[u + 1]; k < end; k++) { const o = list[k], e = O[o] === v ? 0 : O[o + 1] === v ? 1 : O[o + 2] === v ? 2 : -1; if (e < 0) continue; had++; if (lone && whole) { if (had > 1) break; continue; } if (o === t) continue; const q = F[o + e]; whole ||= q === g && (F[o] === f || F[o + 1] === f || F[o + 2] === f); if (odd && !line) {  const r = F[o + (O[o] === u ? 0 : O[o + 1] === u ? 1 : 2)]; line = (q !== g && odd(g, q) > LINE) || (r !== f && odd(f, r) > LINE); } }
    if (!whole) outlined(S, f, g, 3 * u, 3 * v);
    if (had === 1 && S.open) { S.rim[u] |= 1; S.rim[v] |= 1; } if (had === 1 || line) across(S, t, u, v);
  }
}
function outlined(S, f, g, i, j) {
  const { at, flat, L, outer, own } = S, x = flat[2 * f], y = flat[2 * f + 1], dx = flat[2 * g] - x, dy = flat[2 * g + 1] - y, m = Math.hypot(dx, dy), a = -dy / m, b = dx / m, c = -(a * x + b * y), w = 3 * ((at[j] - at[i]) ** 2 + (at[j + 1] - at[i + 1]) ** 2 + (at[j + 2] - at[i + 2]) ** 2); if (!(m > 0)) return;
  const wa = w * a, wb = w * b, a2 = wa + wa, aa = wa * a, ab = a2 * b, ac = a2 * c, bb = wb * b, bc = (wb + wb) * c, cc = w * c * c; for (let e = 0; e < 2; e++) { const k = e === 0 ? f : g, q = 6 * k; L[q] += aa; L[q + 1] += ab; L[q + 2] += ac; L[q + 3] += bb; L[q + 4] += bc; L[q + 5] += cc; outer[own[k]] = 1; }
}
function across(S, t, u, v) {
  const { at, way, Q } = S, i = 3 * u, j = 3 * v, k = (t / 3) * 4, cx = way[k], cy = way[k + 1], cz = way[k + 2]; if (way[k + 3] === 0) return; const ex = at[j] - at[i], ey = at[j + 1] - at[i + 1], ez = at[j + 2] - at[i + 2], x = ey * cz - ez * cy, y = ez * cx - ex * cz, z = ex * cy - ey * cx, m = Math.sqrt(x * x + y * y + z * z); if (m === 0) return;
  const g = [x / m, y / m, z / m, -(x * at[i] + y * at[i + 1] + z * at[i + 2]) / m], w = 3 * (ex * ex + ey * ey + ez * ez), q = 11 * u, r = 11 * v; Q[q + 10] += w; Q[r + 10] += w;
  for (let a = 0, e = 0; a < 4; a++) for (let b = a; b < 4; b++, e++) { const p = w * g[a] * g[b] * (a < b ? 2 : 1); Q[q + e] += p; Q[r + e] += p; }
}


function graded(S, t) {
  const { at, way, F, own, flat, gr } = S, a = F[t], b = F[t + 1], c = F[t + 2], i = 3 * own[a], j = 3 * own[b], k = 3 * own[c], w = (t / 3) * 4; if (flat[2 * a] !== flat[2 * a] || flat[2 * b] !== flat[2 * b] || flat[2 * c] !== flat[2 * c]) return 0; const l = way[w + 3]; if (l === 0) return 0;
  const nx = way[w] / l, ny = way[w + 1] / l, nz = way[w + 2] / l, ux = at[j] - at[i], uy = at[j + 1] - at[i + 1], uz = at[j + 2] - at[i + 2], vx = at[k] - at[i], vy = at[k + 1] - at[i + 1], vz = at[k + 2] - at[i + 2];
  const px = vy * nz - vz * ny, py = vz * nx - vx * nz, pz = vx * ny - vy * nx, qx = ny * uz - nz * uy, qy = nz * ux - nx * uz, qz = nx * uy - ny * ux;
  for (let e = 0; e < 2; e++) { const f = flat[2 * b + e] - flat[2 * a + e], g = flat[2 * c + e] - flat[2 * a + e], x = (f * px + g * qx) / l, y = (f * py + g * qy) / l, z = (f * pz + g * qz) / l; gr[4 * e] = x; gr[4 * e + 1] = y; gr[4 * e + 2] = z; gr[4 * e + 3] = flat[2 * a + e] - (x * at[i] + y * at[i + 1] + z * at[i + 2]); }
  return l;
}
function pictures(S, T) {
  const { F, P, gr } = S; let sum = 0, all = 0; for (let t = 0; t < 3 * T; t += 3) { const l = graded(S, t); if (l > 0) { sum += l * (gr[0] * gr[0] + gr[1] * gr[1] + gr[2] * gr[2] + gr[4] * gr[4] + gr[5] * gr[5] + gr[6] * gr[6]); all += l; } }
  const s = (S.s = sum > 0 ? Math.sqrt((2 * all) / sum) : 0);
  for (let t = 0; t < 3 * T; t += 3) { const l = graded(S, t); if (l === 0) continue; for (let e = 0; e < 8; e++) gr[e] *= s; for (let j = 0; j < 3; j++) { const q = 19 * F[t + j]; P[q] += l; for (let e = 0; e < 2; e++) { const o = 4 * e, x = gr[o], y = gr[o + 1], z = gr[o + 2], k = gr[o + 3]; P[q + 1 + o] += l * x; P[q + 2 + o] += l * y; P[q + 3 + o] += l * z; P[q + 4 + o] += l * k; P[q + 9] += l * x * x; P[q + 10] += l * x * y; P[q + 11] += l * x * z; P[q + 12] += l * y * y; P[q + 13] += l * y * z; P[q + 14] += l * z * z; P[q + 15] += l * x * k; P[q + 16] += l * y * k; P[q + 17] += l * z * k; P[q + 18] += l * k * k; } } }
}

function strays(S, a, o, c) { const { at, P, flat, s } = S, q = 19 * a, x = at[o], y = at[o + 1], z = at[o + 2], m = s * flat[2 * c], e = s * flat[2 * c + 1]; return P[q] * (m * m + e * e) - 2 * (m * (P[q + 1] * x + P[q + 2] * y + P[q + 3] * z + P[q + 4]) + e * (P[q + 5] * x + P[q + 6] * y + P[q + 7] * z + P[q + 8])) + x * (P[q + 9] * x + 2 * (P[q + 10] * y + P[q + 11] * z)) + y * (P[q + 12] * y + 2 * P[q + 13] * z) + P[q + 14] * z * z + 2 * (P[q + 15] * x + P[q + 16] * y + P[q + 17] * z) + P[q + 18]; }

function moved(S, u, v, p, q) { const { next, P, starts, list, F, O } = S; if (next[u] < 0) return P[19 * p] > 0 ? strays(S, p, 3 * v, q) + strays(S, q, 3 * v, q) : 0; let s = 0; for (let a = u; a >= 0; a = next[a]) if (P[19 * a] > 0) for (let k = starts[u], met = false; k < starts[u + 1] && !met; k++) { const t = list[k]; if (F[t] !== a && F[t + 1] !== a && F[t + 2] !== a) continue; for (let j = 0; j < 3; j++) if (O[t + j] === v) { const c = F[t + j]; met = true; s += strays(S, a, 3 * v, c) + strays(S, c, 3 * v, c); } } return s; }

function both(S, u, v) { const { starts, list, O, two } = S; let n = 0; for (let k = starts[u], z = starts[u + 1]; k < z; k++) { const t = list[k]; if (O[t] === v || O[t + 1] === v || O[t + 2] === v) two[n++] = t; } return n; }
function past(S, u, v, n) { const { next, L, two, F, O, flat } = S; let s = 0; for (let c = u; c >= 0; c = next[c]) { const q = 6 * c; if (L[q] + L[q + 3] > 0) for (let k = 0, met = false; k < n; k++) { const t = two[k]; if (F[t] !== c && F[t + 1] !== c && F[t + 2] !== c) continue; for (let j = 0; j < 3; j++) if (O[t + j] === v) { const o = F[t + j], x = flat[2 * o], y = flat[2 * o + 1]; met = true; s += x * (L[q] * x + (L[q + 1] * y + L[q + 2])) + y * (L[q + 3] * y + L[q + 4]) + L[q + 5]; } if (met) break; } } return s; }
function lies(S, u) { off(S.Q, 11 * u, S.at, 3 * u, S.Z, u); if (S.Q2 !== null) off(S.Q2, 11 * u, S.spread, 3 * u, S.Z2, u); } const lain = (S, i, e) => { for (; i < e; i++) lies(S, S.tab[i]); };

function edges(S, i, n) {
  const { O, list, starts, mark, stirred, U, one, new9, to9, was9, k9, kw9, w9, ww9, at9, aw9, mids } = S; let E = S.E, met = S.met;
  for (let u; i < n; i++, at9[u + 1] = met) { u = S.tab[i]; const from = starts[u], to = starts[u + 1], end = aw9[u + 1]; let p = aw9[u]; at9[u] = met;
    if (stirred[u] === 0 && !mids) { for (; p < end; p++, met++) { const v = (to9[met] = was9[p]), b = ww9[p], s = b & 3; if (new9[v] !== 0) { E = asked(S, u, v, -1, met, E); continue; } w9[met] = stirred[v] === 0 ? b : s; if (s !== 0) { k9[met] = kw9[p]; U[met] = u; one[E++] = met; } } continue; }
    const same = new9[u] === 0 && !mids; for (let k = from; k < to; k++) for (let c = list[k], z = c + 3; c < z; c++) {
      const v = O[c]; if (v <= u || mark[v] === u) continue; mark[v] = u; to9[met] = v;
      if (same && new9[v] === 0) { while (p < end && was9[p] !== v) p++; if (p < end) { const s = ww9[p] & 3; w9[met] = s; if (s !== 0) { k9[met] = kw9[p]; U[met] = u; one[E++] = met; } met++; p++; continue; } p = aw9[u]; }
      E = asked(S, u, v, c, met++, E);
    } } S.E = E; S.met = met;
}

function between(O, list, k, v) { for (; ; k++) { const t = list[k]; if (O[t] === v) return t; if (O[t + 1] === v) return t + 1; if (O[t + 2] === v) return t + 2; } }

function asked(S, u, v, c, met, E) {
  
  const { F, O, fixed, rim, U, one, w9 } = S, su = fixed[u] !== 0 || (rim !== null && stays(rim[u], rim[v])), sv = fixed[v] !== 0 || (rim !== null && stays(rim[v], rim[u])); if (su && sv) { w9[met] = 0; return E; }
  const { at, Q, Z, G, D, odd, near, outer, P, fl, bits, k9, limit } = S, q = 11 * u, r = 11 * v, i = 3 * u, j = 3 * v;
  const w = near ? Q[q + 10] + Q[r + 10] || 1 : 1;
  
  off(Q, q, at, j, G, 0); off(Q, r, at, i, G, 1); let tv = G[0] + Z[v], tu = G[1] + Z[u]; if (S.Q2 !== null) { const A = S.spread, B = S.Q2, Y = S.Z2; off(B, q, A, j, G, 0); off(B, r, A, i, G, 1); const g = G[0] + Y[v], h = G[1] + Y[u]; if (g > tv) tv = g; if (h > tu) tu = h; }
  let to = tv, back = tu;
  if (odd || outer || S.mids || D) {
    let a, b; if (odd || P) { if (c < 0) c = between(O, S.list, S.starts[u], v); let t = c - (c % 3); while (O[t] !== u) t++; a = F[t]; b = F[c]; }
    let o = odd ? odd(a, b) : 0; if (o !== 0) { const x = at[i] - at[j], y = at[i + 1] - at[j + 1], z = at[i + 2] - at[j + 2]; o *= x * x + y * y + z * z; } const du = D ? D[u] : 1, dv = D ? D[v] : 1, ou = near || o === 0 ? o : o * Q[q + 10], ov = near || o === 0 ? o : o * Q[r + 10];
    const n = outer !== null && (outer[u] || outer[v]) ? both(S, u, v) : 0, pu = outer !== null && outer[u] ? past(S, u, v, n) : 0, mu = P !== null ? moved(S, u, v, a, b) : 0, pv = outer !== null && outer[v] ? past(S, v, u, n) : 0, mv = P !== null ? moved(S, v, u, b, a) : 0;
    to = du * ((tv + pu + mu) / w + ou); back = dv * ((tu + pv + mv) / w + ov);
    
    if (S.mids) {
      
      
      if (sv || (!su && to <= back)) {
        to = between9(S, u, v, tv, du, pu, mu, w, ou, Infinity);
        if (!sv && !(back >= to)) back = between9(S, v, u, tu, dv, pv, mv, w, ov, to);
      } else {
        back = between9(S, v, u, tu, dv, pv, mv, w, ov, Infinity);
        if (!su && !(to > back)) to = between9(S, u, v, tv, du, pu, mu, w, ou, back);
      }
    }
  } else if (w !== 1) { to /= w; back /= w; }
  const first = sv || (!su && to <= back), k = first ? to : back; fl[0] = k <= 0 ? 0 : k; if (bits[0] > limit) { w9[met] = 0; return E; } k9[met] = bits[0]; w9[met] = first ? 1 : 2; U[met] = u; one[E] = met; return E + 1;
}



function off(Q, q, A, p, G, k) { const x = A[p], y = A[p + 1], z = A[p + 2]; G[k] = x * (Q[q] * x + (Q[q + 1] * y + Q[q + 2] * z + Q[q + 3])) + y * (Q[q + 4] * y + (Q[q + 5] * z + Q[q + 6])) + z * (Q[q + 7] * z + Q[q + 8]) + Q[q + 9]; }
function at3(Q, q, x, y, z) { return x * (Q[q] * x + (Q[q + 1] * y + Q[q + 2] * z + Q[q + 3])) + y * (Q[q + 4] * y + (Q[q + 5] * z + Q[q + 6])) + z * (Q[q + 7] * z + Q[q + 8]) + Q[q + 9]; }
function between9(S, u, v, least, d, p, q, w, o, most) {
  const { at, Q, O, list, starts, fill } = S, k = --S.k, A = 11 * u, B = 11 * v,  q0 = Q[A] + Q[B], q1 = Q[A + 1] + Q[B + 1], q2 = Q[A + 2] + Q[B + 2], q3 = Q[A + 3] + Q[B + 3], q4 = Q[A + 4] + Q[B + 4], q5 = Q[A + 5] + Q[B + 5], q6 = Q[A + 6] + Q[B + 6], q7 = Q[A + 7] + Q[B + 7], q8 = Q[A + 8] + Q[B + 8], q9 = Q[A + 9] + Q[B + 9], vx = at[3 * v], vy = at[3 * v + 1], vz = at[3 * v + 2]; let m = Math.max(least, 0), c = d * ((m + p + q) / w + o), a = -1, b = -1;
  for (let i = starts[u]; i < starts[u + 1]; i++) { const t = list[i]; if (O[t] === v || O[t + 1] === v || O[t + 2] === v) for (let j = 0; j < 3; j++) if (O[t + j] !== u && O[t + j] !== v) { if (a < 0) a = O[t + j]; else b = O[t + j]; } }
  for (let i = starts[u]; i < starts[u + 1] && !(c > most); i++) {
    const t = list[i]; if (O[t] === v || O[t + 1] === v || O[t + 2] === v) continue; let sx = vx, sy = vy, sz = vz, n = 1, e = 0;
    for (let j = 0; j < 3; j++) { const g = O[t + j]; if (g === u) continue; const gx = at[3 * g], gy = at[3 * g + 1], gz = at[3 * g + 2]; sx += gx; sy += gy; sz += gz; n++; if (g === a || g === b || fill[g] === k) continue; fill[g] = k; const x = (vx + gx) / 2, y = (vy + gy) / 2, z = (vz + gz) / 2; e = x * (q0 * x + (q1 * y + q2 * z + q3)) + y * (q4 * y + (q5 * z + q6)) + z * (q7 * z + q8) + q9 + at3(Q, 11 * g, x, y, z); if (e > m) c = d * (((m = e) + p + q) / w + o); }
    sx /= n; sy /= n; sz /= n; e = sx * (q0 * sx + (q1 * sy + q2 * sz + q3)) + sy * (q4 * sy + (q5 * sz + q6)) + sz * (q7 * sz + q8) + q9; if (e > m) c = d * (((m = e) + p + q) / w + o);
  } return c;
}

function sorted(S, E) {
  const { k9: K, one, two, tens } = S; tens.fill(0); for (let i = 0; i < E; i++) { const k = K[one[i]]; tens[k & 2047]++; tens[2048 + ((k >>> 11) & 2047)]++; tens[4096 + (k >>> 22)]++; }
  for (let s = 0; s < tens.length; s += 2048) for (let b = s, z = Math.min(s + 2048, tens.length), sum = 0; b < z; b++) { const c = tens[b]; tens[b] = sum; sum += c; }
  for (let i = 0; i < E; i++) { const e = one[i]; two[tens[K[e] & 2047]++] = e; } for (let i = 0; i < E; i++) { const e = two[i]; one[tens[2048 + ((K[e] >>> 11) & 2047)]++] = e; } for (let i = 0; i < E; i++) { const e = one[i]; two[tens[4096 + (K[e] >>> 22)]++] = e; }
}

function loses(S, w, last) {
  const { U, to9, w9, held, next, starts, list, F, O, gone, part, count, floor, two: order } = S; let { did, due, left } = S;
  for (; w < last && left > 0 && due > 0; w++) {
    const e = order[w], a = U[e], b = to9[e]; if (held[a] || held[b]) { due--; continue; } if (w9[e] > 2) continue; const u = w9[e] === 1 ? a : b, v = w9[e] === 1 ? b : a;
    
    const from = starts[u], end = starts[u + 1]; let ok = true;
    if (next[u] < 0 && next[v] < 0) gone[u] = v; else for (let a = u; a >= 0 && ok; a = next[a]) { let used = false, to = -1; for (let i = from; i < end && to < 0; i++) { const t = list[i]; if (F[t] !== a && F[t + 1] !== a && F[t + 2] !== a) continue; used = true; for (let j = 0; j < 3; j++) if (O[t + j] === v) to = F[t + j]; } if (used && to < 0) ok = false; gone[a] = to < 0 ? a : to; }
    const lost = ok ? stands(S, u, v, from, end) : -1, r = top(part, u); if (lost < 0 || count[r] - lost < floor[r]) { w9[e] |= 4; for (let a = u; a >= 0; a = next[a]) gone[a] = a; continue; } due--;
    merges(S, u, v); for (let i = from; i < end; i++) { const t = list[i]; held[O[t]] = held[O[t + 1]] = held[O[t + 2]] = 1; } held[v] = 1; S.new9[v] = 1; left -= lost; did++; count[r] -= lost;
  }
  S.did = did; S.due = due; S.left = left;
}

function stands(S, u, v, from, end) {
  const { at, C, F, O, list, gone, way, thin, flat, worse, rim } = S, onto = rim !== null && (rim[v] & LINES) !== 0 && (rim[u] & LINES) === 0; let lost = 0;
  for (let i = from; i < end; i++) {
    const t = list[i], a = O[t], b = O[t + 1], c = O[t + 2]; if (a === v || b === v || c === v) { lost++; continue; } if ((onto && (a === u || rim[a] & LINES) && (b === u || rim[b] & LINES) && (c === u || rim[c] & LINES)) || (rim !== null && (rim[a] | rim[b] | rim[c]) & MIDDLE)) return -1;
    faced(at, C, 0, 3 * (a === u ? v : a), 3 * (b === u ? v : b), 3 * (c === u ? v : c)); const m = C[3], k = (t / 3) * 4; if (way[k] * C[0] + way[k + 1] * C[1] + way[k + 2] * C[2] < (thin[a] ? 0.8 : 0.3) * way[k + 3] * m || m === 0) return -1;
    const f = F[t], g = F[t + 1], h = F[t + 2]; if ((flat !== null && flat[2 * f] === flat[2 * f] && round(flat, f, g, h) * round(flat, gone[f], gone[g], gone[h]) < 0) || (worse !== null && worse(f, g, h, gone[f], gone[g], gone[h]))) return -1;
  }
  return S.sides && pinches(S, u, v) ? -1 : lost;
}

function pinches(S, u, v) {
  const { O, list, starts, fill } = S;
  for (let h = 0; h < 5; h++) { const p = h & 1 ? v : u, q = h & 1 ? u : v; for (let i = starts[p]; i < starts[p + 1]; i++) { const t = list[i]; if (O[t] === q || O[t + 1] === q || O[t + 2] === q) continue; for (let j = 0; j < 3; j++) { const w = O[t + j]; if (w === p) continue; if (h < 2) fill[w] = 0; else if (h < 4) fill[w]++; else if (fill[w] > 2) return true; } } }
  return false;
}

function round(flat, a, b, c) { return (flat[2 * b] - flat[2 * a]) * (flat[2 * c + 1] - flat[2 * a + 1]) - (flat[2 * c] - flat[2 * a]) * (flat[2 * b + 1] - flat[2 * a + 1]); }
function merges(S, u, v) {
  const { Q, L, P, outer, next, gone, Q2 } = S, q = 11 * u, r = 11 * v; for (let k = 0; k < 11; k++) Q[r + k] += Q[q + k]; if (Q2 !== null) for (let k = 0; k < 10; k++) Q2[r + k] += Q2[q + k]; lies(S, v);
  if (outer !== null && outer[u]) { outer[v] = 1; for (let a = u; a >= 0; a = next[a]) if (gone[a] !== a) for (let k = 0; k < 6; k++) L[6 * gone[a] + k] += L[6 * a + k]; }
  if (P !== null) for (let a = u; a >= 0; a = next[a]) if (gone[a] !== a) for (let k = 0; k < 19; k++) P[19 * gone[a] + k] += P[19 * a + k];
}

function packed(S, f, T) {
  const { at, F, O, own, gone, way, id, held, asWas, fill } = S; let o = S.o;
  for (let t = 3 * f, m = 3 * T; t < m; t += 3) { const a = gone[F[t]], b = gone[F[t + 1]], c = gone[F[t + 2]], x = own[a], y = own[b], z = own[c]; if (x === y || y === z || x === z) { held[x] = held[y] = held[z] = 1; continue; } if (id !== null) id[o / 3] = id[t / 3]; const g = (o / 3) * 4, h = (t / 3) * 4; if (asWas && (x !== O[t] || y !== O[t + 1] || z !== O[t + 2])) faced(at, way, g, 3 * x, 3 * y, 3 * z); else if (o !== t) { way[g] = way[h]; way[g + 1] = way[h + 1]; way[g + 2] = way[h + 2]; way[g + 3] = way[h + 3]; } fill[x]++; fill[y]++; fill[z]++; O[o] = x; F[o++] = a; O[o] = y; F[o++] = b; O[o] = z; F[o++] = c; }
  S.o = o;
}

;$run.rule=2;$module("avatar/fewer.js",$m,{});
