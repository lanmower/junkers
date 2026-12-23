import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hand.js";$run.rule=3;





import { add, cross, dot, len, mul, sub } from "../lib/vectors.mjs";
import { about, qmul, qrot } from "../lib/turn.mjs";
export { add, cross, dot, len, mul, sub };
export const QUARTER = Math.PI / 2, FLEX = [QUARTER, 1.75, 1.17], FOLDED = [QUARTER, 2.1, 1.4], BACK = 0.4, FAN = 0.36, SURE = 1, HAND = 0.74;
export const norm = (a, or = [0, 1, 0]) => { const l = len(a); return l > 1e-9 ? mul(a, 1 / l) : or; }, across = (v, n) => sub(v, mul(n, dot(v, n))), mean = (L) => mul(L.reduce(add, [0, 0, 0]), 1 / L.length), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
export { handStep as smooth } from "./arm.js";
export { about, qmul, qrot };

export const byVector = (v) => { const a = len(v); return a < 1e-9 ? [0, 0, 0, 1] : about(mul(v, 1 / a), a); };

export const NEAR = new Float64Array(1);
export function apart(A, o, B, q) {
  const ax = A[o], ay = A[o + 1], az = A[o + 2], ux = A[o + 3] - ax, uy = A[o + 4] - ay, uz = A[o + 5] - az, cx = B[q], cy = B[q + 1], cz = B[q + 2], vx = B[q + 3] - cx, vy = B[q + 4] - cy, vz = B[q + 5] - cz, wx = ax - cx, wy = ay - cy, wz = az - cz;
  const a = ux * ux + uy * uy + uz * uz, b = ux * vx + uy * vy + uz * vz, c = vx * vx + vy * vy + vz * vz, d = ux * wx + uy * wy + uz * wz, e = vx * wx + vy * wy + vz * wz, den = a * c - b * b;
  let s = den > 1e-12 ? Math.min(1, Math.max(0, (b * e - c * d) / den)) : 0, t = c > 1e-12 ? (b * s + e) / c : 0;
  if (t < 0) { t = 0; s = a > 1e-12 ? Math.min(1, Math.max(0, -d / a)) : 0; } else if (t > 1) { t = 1; s = a > 1e-12 ? Math.min(1, Math.max(0, (b - d) / a)) : 0; }
  const x = wx + ux * s - vx * t, y = wy + uy * s - vy * t, z = wz + uz * s - vz * t; NEAR[0] = Math.sqrt(x * x + y * y + z * z);
}
const median = (L) => (L.length ? [...L].sort((a, b) => a - b)[L.length >> 1] : 0), angle = (a, b) => Math.acos(clamp(dot(norm(a), norm(b)), -1, 1));




export function read(bones, hand, skin = null, fat = null) {
  const W = bones[hand].at, kids = bones.map(() => []); bones.forEach((b, i) => { if (b.parent >= 0) kids[b.parent].push(i); });
  const chains = [], down = (i, palm) => { for (const c of kids[i]) { const line = [c]; while (kids[line.at(-1)].length === 1) line.push(kids[line.at(-1)][0]); if (kids[line.at(-1)].length > 1) down(line.at(-1), [...palm, ...line]); else chains.push({ palm, bones: line }); } };
  down(hand, []); const at = (i) => bones[i].at, longest = Math.max(0, ...chains.map((c) => c.bones.length)), up = bones[hand].parent, from = up >= 0 ? norm(sub(W, at(up))) : [0, -1, 0];
  
  let all = chains.filter((c) => c.bones.length > 1 || longest < 2).filter((c) => len(sub(at(c.bones.at(-1)), W)) > 1e-6);
  for (const c of all) { const k = c.bones, e = k.length > 1 ? sub(at(k.at(-1)), at(k.at(-2))) : sub(at(k[0]), W); c.way = norm(sub(at(k.at(-1)), k.length > 1 ? at(k[0]) : W)); c.far = len(sub(at(k[0]), W)); c.end = e; }
  const others = (c) => norm(all.filter((o) => o !== c).map((o) => o.way).reduce(add, [0, 0, 0]));
  
  const spot = all.length ? mean(all.map((c) => c.way)) : from, axis = norm(all.length > 1 ? sub(mean(all.map((c) => at(c.bones[0]))), W) : spot, from), flat = all.map((c) => across(sub(at(c.bones[0]), W), axis)), mid = flat.length ? mean(flat) : [0, 0, 0];
  const spreads = (() => { let xx = 0, xy = 0, yy = 0; const e1 = norm(across(Math.abs(axis[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], axis)), e2 = cross(axis, e1); for (const p of flat) { const a = dot(sub(p, mid), e1), b = dot(sub(p, mid), e2); xx += a * a; xy += a * b; yy += b * b; } const h = (xx + yy) / 2, g = Math.hypot((xx - yy) / 2, xy); return h + g > 0 ? (h - g) / (h + g) : 0; })();
  const alike = all.length > 1 && Math.min(...all.map((c) => c.far)) > 0.8 * Math.max(...all.map((c) => c.far)), round = alike && (all.length === 2 ? all.every((c) => Math.abs(len(sub(at(c.bones.at(-1)), at(c.bones[0]))) / len(sub(at(all[0].bones.at(-1)), at(all[0].bones[0]))) - 1) < 0.2) : spreads > 0.3);
  let thumb = null;
  if (!round && all.length > 1) { const score = (c) => angle(c.way, others(c)) + 0.7 * (1 - c.far / Math.max(...all.map((o) => o.far))), best = all.reduce((a, b) => (score(b) > score(a) ? b : a)); if (angle(best.way, others(best)) > 0.35 || (best.far < 0.6 * median(all.map((c) => c.far)) && angle(best.way, others(best)) > 0.17)) thumb = best; }
  else if (!round && all.length === 1 && angle(all[0].way, from) > 0.6 && all[0].far < 0.9) thumb = all[0];
  const tips = (c, isThumb) => {
    let k = c.bones, palm = c.palm;
    
    if (!isThumb && k.length > 3 && len(sub(at(k[0]), W)) < 0.5 * len(sub(at(k[1]), W))) { palm = [...palm, k[0]]; k = k.slice(1); }
    const e = c.end, way = norm(e); let joints = k.map(at), tip = add(joints.at(-1), mul(e, k.length > 1 ? 0.85 : 0.6));
    
    if (k.length > 3) { tip = joints[3]; k = k.slice(0, 3); joints = joints.slice(0, 3); }
    else if (skin) { let far = -Infinity; const o = joints.at(-1), l = len(e), near = Math.min(0.75 * l, ...all.filter((x) => x !== c).map((x) => 0.5 * len(sub(at(x.bones.at(-1)), o)))); for (let i = 0; i < skin.length; i += 3) { const x = skin[i] - o[0], y = skin[i + 1] - o[1], z = skin[i + 2] - o[2], a = x * way[0] + y * way[1] + z * way[2]; if (a > far && a < 3 * l && Math.max(0, x * x + y * y + z * z - a * a) < near * near) far = a; } if (far > -Infinity) { if (k.length > 1 && far < 0.35 * l) { tip = add(o, mul(way, Math.max(far, 0))); k = k.slice(0, -1); joints = joints.slice(0, -1); } else tip = add(o, mul(way, far)); } }
    return { palm, bones: k, joints, tip };
  };
  const T = thumb && tips(thumb, true), F = all.filter((c) => c !== thumb).map((c) => tips(c, false)), knuckles = F.map((c) => c.joints[0]);
  const f = norm(F.length ? sub(mean(knuckles), W) : from, from);
  
  const [a, b] = knuckles.length > 1 ? knuckles.flatMap((p, i) => knuckles.slice(i + 1).map((q) => [p, q])).reduce((x, y) => (len(sub(...y)) > len(sub(...x)) ? y : x)) : [null, null];
  let t = norm(across(a ? sub(a, b) : T ? sub(T.joints.at(-1), W) : [0, 0, -1], f), norm(across([0, 1, 0], f), [1, 0, 0]));
  if (dot(t, T ? sub(mean([T.joints.at(-1), T.tip]), add(W, mul(f, dot(sub(T.tip, W), f)))) : [0, 0, -1]) < 0) t = mul(t, -1);
  F.sort((x, y) => dot(sub(y.joints[0], x.joints[0]), t));
  
  const n0 = cross(t, f), vote = [0, 0, 0], size = Math.max(...F.map((c) => len(sub(c.tip, W))), T ? len(sub(T.tip, W)) : 0) || HAND * len(sub(W, at(Math.max(up, 0)))) || 1e-6;
  for (const c of F) { const p = [...c.joints, c.tip], s = p.slice(1).map((q, i) => norm(sub(q, p[i]))); for (let i = 1; i < s.length; i++) vote[0] += dot(cross(s[i - 1], s[i]), t) / Math.max(1, F.length); }
  if (T) vote[1] = (2 * dot(sub(T.tip, F.length ? knuckles[0] : W), n0)) / size;
  if (skin) { const o = F.length ? mean([W, mean(knuckles)]) : W, r = 0.35 * size; let n = 0, hi = -Infinity, lo = Infinity; for (let i = 0; i < skin.length; i += 3) { const x = skin[i] - o[0], y = skin[i + 1] - o[1], z = skin[i + 2] - o[2]; if (x * x + y * y + z * z < r * r) { const v = x * n0[0] + y * n0[1] + z * n0[2]; n++; hi = Math.max(hi, v); lo = Math.min(lo, v); } } if (n > 20) vote[2] = (hi + lo) / size; }
  const sum = vote[0] + vote[1] + vote[2], n = mul(n0, round || Math.abs(sum) < 0.02 ? (n0[1] > 0 ? -1 : 1) : Math.sign(sum)), h0 = cross(f, n), gap = [];
  for (let i = 1; i < F.length; i++) gap.push(len(across(sub(F[i].joints[0], F[i - 1].joints[0]), f)));
  const wide = gap.length && !round ? median(gap) : 0.28 * median(F.length ? F.map((c) => len(sub(c.tip, c.joints[0]))) : [size]), hub = F.length ? mean(knuckles) : W;
  
  const row = (c) => { const p = [...c.joints, c.tip], s = p.slice(1).map((q, i) => sub(q, p[i])); return { p, l: s.map(len), w: s.map((x) => norm(x, f)) }; }, finger = (c) => {
    const { p, l, w } = row(c);
    
    const base = round ? norm(cross(w[0], norm(across(sub(hub, p[0]), axis), n)), h0) : h0, hinge = [], rest = [];
    w.forEach((d, j) => {
      let own = norm(across(base, d), base);
      if (j > 0) { const k = cross(w[j - 1], d), s = Math.sign(dot(k, own)) || 1; own = norm(add(mul(own, SURE), mul(k, s)), own); rest.push(dot(cross(w[j - 1], d), own) === 0 ? 0 : Math.atan2(dot(cross(w[j - 1], d), own), dot(w[j - 1], d))); } else { own = norm(across(base, across(d, round ? own : n)), own); rest.push(round ? 0 : Math.atan2(dot(d, n), len(across(d, n)))); }
      hinge.push(own);
    });
    return { ...c, p, l, hinge, rest, line: round ? 0 : Math.atan2(dot(w[0], t), dot(w[0], f)), r: p.slice(0, -1).map((_, j) => Math.min(0.46 * wide, 0.4 * Math.max(l[0], l[Math.min(1, l.length - 1)])) * 0.92 ** j) };
  };
  const fingers = F.map(finger), H = { hand, W, f, t, n, round, right: dot(cross(f, t), n) < 0, fingers, thumb: null, long: size, palm: [], middle: hub };
  if (T) {
    
    const { p, l, w } = row(T), front = add(F.length ? mean([W, hub, hub]) : W, mul(n, 0.3 * size)), hinge = w.map((d, j) => norm(across(cross(d, sub(front, p[j])), d), h0));
    H.thumb = { ...T, p, l, hinge, rest: hinge.map(() => 0), w, r: p.slice(0, -1).map((_, j) => Math.min(fingers.length ? 1.15 * median(fingers.map((c) => c.r[0])) : 0.25 * l[0], 0.45 * Math.max(l[0], l[Math.min(1, l.length - 1)])) * [1.1, 1, 0.9, 0.85][j]) };
  }
  
  const pr = 1.2 * (fingers.length ? median(fingers.map((c) => c.r[0])) : 0.1 * size); H.palmR = pr;
  if (skin) thick(H, skin); if (fat) { fingers.forEach((c) => c.r.fill(fat[0])); if (H.thumb) H.thumb.r = H.thumb.r.map((_, j) => fat[1 + Math.min(j, 1)]); H.palmR = fat[3]; }
  H.palm = fingers.map((c) => { const d = sub(c.p[0], W), l = len(d); return [add(W, mul(d, 0.25)), add(W, mul(d, Math.max(0.3, 1 - H.palmR / l))), H.palmR]; });
  ranges(H); return H;
}

export const digits = (H) => [...H.fingers, ...(H.thumb ? [H.thumb] : [])];
let TS = new Float64Array(0), HIT_B = new Int32Array(0), HIT_D = new Float64Array(0), BUCKET = new Float64Array(0), COUNT = new Int32Array(0), OFF = new Int32Array(0);
function thick(H, skin) {
  const N = 9, W = H.W, wx = W[0], wy = W[1], wz = W[2], n = H.n, nx = n[0], ny = n[1], nz = n[2];
  const far = 0.3 * H.long, far2 = far * far, reach = 1.2 * H.long, reach2 = reach * reach;
  const ds = digits(H), segC = [], segJ = [];
  let nf = 0; for (let i = 0; i < ds.length; i++) nf += ds[i].l.length;
  const ns = nf + H.fingers.length, nb = nf + 1;
  if (TS.length < ns * N) TS = new Float64Array(ns * N);
  if (COUNT.length < nb) { COUNT = new Int32Array(nb); OFF = new Int32Array(nb); }
  COUNT.fill(0, 0, nb);
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity, o = 0;
  const put = (a, b) => {
    const ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2], vx = bx - ax, vy = by - ay, vz = bz - az, l = vx * vx + vy * vy + vz * vz || 1;
    TS[o] = ax; TS[o + 1] = ay; TS[o + 2] = az; TS[o + 3] = vx; TS[o + 4] = vy; TS[o + 5] = vz; TS[o + 6] = vx / l; TS[o + 7] = vy / l; TS[o + 8] = vz / l; o += N;
    if (ax < minX) minX = ax; if (ax > maxX) maxX = ax; if (bx < minX) minX = bx; if (bx > maxX) maxX = bx;
    if (ay < minY) minY = ay; if (ay > maxY) maxY = ay; if (by < minY) minY = by; if (by > maxY) maxY = by;
    if (az < minZ) minZ = az; if (az > maxZ) maxZ = az; if (bz < minZ) minZ = bz; if (bz > maxZ) maxZ = bz;
  };
  for (let i = 0; i < ds.length; i++) { const c = ds[i]; for (let j = 0; j < c.l.length; j++) { segC.push(c); segJ.push(j); put(c.p[j], c.p[j + 1]); } }
  for (let i = 0; i < H.fingers.length; i++) put(W, H.fingers[i].p[0]);
  minX = Math.max(minX - far, wx - reach); maxX = Math.min(maxX + far, wx + reach);
  minY = Math.max(minY - far, wy - reach); maxY = Math.min(maxY + far, wy + reach);
  minZ = Math.max(minZ - far, wz - reach); maxZ = Math.min(maxZ + far, wz + reach);
  const maxHits = (skin.length / 3) | 0;
  if (HIT_B.length < maxHits) { HIT_B = new Int32Array(maxHits); HIT_D = new Float64Array(maxHits); }
  let hits = 0;
  const end = ns * N;
  for (let i = 0; i < skin.length; i += 3) {
    const x = skin[i], y = skin[i + 1], z = skin[i + 2];
    if (x < minX || x > maxX || y < minY || y > maxY || z < minZ || z > maxZ) continue;
    const rx = x - wx, ry = y - wy, rz = z - wz;
    if (rx * rx + ry * ry + rz * rz > reach2) continue;
    let best = far2, at = -1, u0 = 0, dx = 0, dy = 0, dz = 0;
    for (let s = 0; s < end; s += N) {
      const px = x - TS[s], py = y - TS[s + 1], pz = z - TS[s + 2];
      let u = px * TS[s + 6] + py * TS[s + 7] + pz * TS[s + 8];
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const ex = px - TS[s + 3] * u, ey = py - TS[s + 4] * u, ez = pz - TS[s + 5] * u, d = ex * ex + ey * ey + ez * ez;
      if (d < best) { best = d; at = s; u0 = u; dx = ex; dy = ey; dz = ez; }
    }
    if (at >= 0 && u0 > 0.05 && u0 < 0.95) {
      const idx = at / N, b = idx < nf ? idx : nf;
      HIT_B[hits] = b;
      HIT_D[hits] = idx < nf ? Math.sqrt(best) : Math.abs(dx * nx + dy * ny + dz * nz);
      COUNT[b]++;
      hits++;
    }
  }
  if (hits === 0) return;
  if (BUCKET.length < hits) BUCKET = new Float64Array(hits);
  for (let b = 0, p = 0; b < nb; b++) { OFF[b] = p; p += COUNT[b]; }
  for (let k = 0; k < hits; k++) BUCKET[OFF[HIT_B[k]]++] = HIT_D[k];
  for (let b = 0, p = 0; b < nf; b++) {
    const c = COUNT[b];
    if (c > 5) { const sub = BUCKET.subarray(p, p + c); sub.sort(); segC[b].r[segJ[b]] = sub[c >> 1]; }
    p += c;
  }
  const pc = COUNT[nf];
  if (pc > 10) { const p = OFF[nf] - pc, sub = BUCKET.subarray(p, p + pc); sub.sort(); H.palmR = sub[pc >> 1]; }
}



export const ROW = 7, flat = (c) => (c.flat ??= Float64Array.from([...c.p[0], ...c.l.flatMap((_, j) => [...c.hinge[j], c.rest[j], ...sub(c.p[j + 1], c.p[j])])]));
export function lays(H, c, a, s, P, Q) { const e = (H.right ? -s : s) / 2, k = Math.sin(e); strung(c, a, 0, H.n[0] * k, H.n[1] * k, H.n[2] * k, Math.cos(e), P, Q); }

export function strung(c, a, first, x, y, z, w, P, Q) {
  const F = flat(c), n = c.l.length; let px = (P[0] = F[0]), py = (P[1] = F[1]), pz = (P[2] = F[2]);
  for (let j = 0, o = 3; j < n; j++, o += ROW) {
    if (j >= first) { const e = ((a[j + 2 * first] ?? 0) - F[o + 3]) / 2, k = Math.sin(e), kx = F[o] * k, ky = F[o + 1] * k, kz = F[o + 2] * k, kw = Math.cos(e), X = w * kx + x * kw + y * kz - z * ky, Y = w * ky - x * kz + y * kw + z * kx, Z = w * kz + x * ky - y * kx + z * kw; w = w * kw - x * kx - y * ky - z * kz; x = X; y = Y; z = Z; }
    const vx = F[o + 4], vy = F[o + 5], vz = F[o + 6], dx = y * vz - z * vy + w * vx, dy = z * vx - x * vz + w * vy, dz = x * vy - y * vx + w * vz;
    px += vx + 2 * (y * dz - z * dy); py += vy + 2 * (z * dx - x * dz); pz += vz + 2 * (x * dy - y * dx);
    const q = 4 * j, p = 3 * j + 3; Q[q] = x; Q[q + 1] = y; Q[q + 2] = z; Q[q + 3] = w; P[p] = px; P[p + 1] = py; P[p + 2] = pz;
  }
}
const P = new Float64Array(15), Q = new Float64Array(16), P2 = new Float64Array(15);

export const lists = (n, P, Q) => { const p = [], q = []; for (let j = 0; j <= n; j++) p.push([P[3 * j], P[3 * j + 1], P[3 * j + 2]]); for (let j = 0; j < n; j++) q.push([Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]]); return { p, q }; };
export function laid(H, c, a, s = 0) { lays(H, c, a, s, P, Q); return lists(c.l.length, P, Q); }

export const turn = (H, c, j, a, s = 0) => { const k = about(c.hinge[j], a - c.rest[j]); return j === 0 && s !== 0 ? qmul(about(H.n, H.right ? -s : s), k) : k; };




const FOOT = 0.4, AT = [0, 0, 0], TO = [0, 0, 0], FAR = new Float64Array(4), IN = new Float64Array(4), WAY = new Float64Array(4);
function meets(c, met, out) {
  const n = c.l.length;
  for (let i = 0, o = 0; i < n; i++, o += 3) { for (let k = 0; k < 3; k++) { AT[k] = P[o + k] + (P[o + 3 + k] - P[o + k]) * FOOT; TO[k] = P[o + 3 + k]; } out[i] = met(AT, TO, c.r[i], i, P); }
}
const gap = (o, q) => { const x = P[o] - P[q], y = P[o + 1] - P[q + 1], z = P[o + 2] - P[q + 2]; return x * x + y * y + z * z; };
export function closes(H, c, from, to, s, met) {
  const n = c.l.length, a = new Array(n), eps = 0.002 * H.long; let stopped = -1, moved = false;
  for (let j = 0; j < n; j++) a[j] = from[j];
  lays(H, c, a, s, P, Q); meets(c, met, FAR); for (let i = 0; i < n; i++) IN[i] = Math.min(0, FAR[i] - 1.5 * eps);
  for (let k = 0; k < 60; k++) {
    let still = true, step = 1; for (let j = 0; j < n; j++) { WAY[j] = j <= stopped ? 0 : to[j] - a[j]; if (!(Math.abs(WAY[j]) < 1e-4)) still = false; } if (still) break;
    if (moved) { lays(H, c, a, s, P, Q); meets(c, met, FAR); }
    for (let i = 0; i < n; i++) { const d = FAR[i] - eps - IN[i]; let lever = 0; for (let j = 0; j <= i; j++) lever += Math.abs(WAY[j]) * Math.sqrt(Math.max(gap(3 * i, 3 * j), gap(3 * i + 3, 3 * j))); if (lever < 1e-9) continue; if (d < 0.5 * eps) { stopped = Math.max(stopped, i); step = 0; break; } step = Math.min(step, d / lever); }
    moved = step > 0; for (let j = 0; moved && j < n; j++) a[j] += WAY[j] * step;
  }
  
  if (stopped === n - 1 && n > 1) {
    const clear = (x) => { lays(H, c, x, s, P, Q); meets(c, met, FAR); for (let i = 0; i < n; i++) if (!(FAR[i] - 0.5 * eps >= IN[i])) return false; return true; }, x = a.slice(), on = (k) => { for (let j = 0; j < n - 1; j++) x[j] = a[j] + ((to[j] - a[j]) * k) / 24; return x; };
    let k = 0, lo = (x[n - 1] = Math.min(0, from[n - 1])), hi = a[n - 1]; while (k < 24 && clear(on(k + 1))) k++; if (k === 0) return a; on(k);
    for (let m = 0; m < 10; m++) { const h = (lo + hi) / 2; x[n - 1] = h; if (clear(x)) lo = h; else hi = h; } x[n - 1] = lo; return x;
  }
  return a;
}


export function wraps(H, c, s, bends, off, met) {
  const n = c.l.length, least = -0.01 * H.long, far = (f) => { meets(c, f, FAR); let d = Infinity; for (let i = 0; i < n; i++) d = Math.min(d, FAR[i]); return d; }, clear = (a, b) => { lays(H, c, bends(a, b), s, P, Q); return far(met); };
  let best = [0, 0], near = Infinity; const tried = (a) => {
    let d = clear(a, 0), b = 0, sum = 0; if (d < least) sum = 1 - d; else { let hi = 1; for (let k = 1; k <= 5; k++) if (clear(a, k / 5) < 0) { hi = k / 5; break; } else b = k / 5; if (b < 1) for (let k = 0; k < 4; k++) { const m = (b + hi) / 2; if (clear(a, m) < 0) hi = m; else b = m; } clear(a, b); far(off); for (let i = 0; i < n; i++) sum += Math.min(Math.max(FAR[i], 0), 0.2 * H.long); sum += 0.14 * H.long * Math.abs(a - b); }
    if (sum < near) { near = sum; best = [a, b]; }
  };
  for (let k = 0; k <= 5; k++) tried(k / 5); const a = best[0]; for (const e of [-0.1, -0.05, 0.05, 0.1]) if (a + e >= 0 && a + e <= 1) tried(a + e); return best;
}

const SEG = new Float64Array(6);
export const palms = (H) => (H.palms ??= Float64Array.from(H.palm.flatMap(([a, b, R]) => [...a, ...b, R]))), ownMet = (H, c) => (a, b, r, j, P) => {
  if (j === 0) return Infinity; const M = palms(H); let d = Infinity; SEG[0] = a[0]; SEG[1] = a[1]; SEG[2] = a[2]; SEG[3] = b[0]; SEG[4] = b[1]; SEG[5] = b[2];
  for (let k = 0; k < M.length; k += 7) { apart(SEG, 0, M, k); d = Math.min(d, NEAR[0] - r - M[k + 6]); }
  for (let i = 0; i < j - 1; i++) { let l = 0; for (let k = i + 1; k < j; k++) l += c.l[k]; apart(SEG, 0, P, 3 * i); d = Math.min(d, NEAR[0] - Math.min(0.8 * (r + c.r[i]), 0.6 * l)); }
  return d;
};
function ranges(H) {
  const n = H.fingers.length, mid = (n - 1) / 2;
  
  H.fingers.forEach((c, i) => { c.beside = c.shut = H.round ? 0 : -c.line; c.fan = H.round || n < 2 ? c.beside : c.beside + FAN * ((mid - i) / Math.max(mid, 0.5)) * (n < 3 ? 0.5 : 1); });
  const at = [], shuts = () => H.fingers.forEach((c, i) => {
    if (at[i] === c.shut) return; at[i] = c.shut; const k = c.l.length, full = k === 1 ? [FLEX[0]] : k === 2 ? [FLEX[0], FLEX[1] + 0.5 * FLEX[2]] : FLEX.slice(0, k), most = k === 1 ? [FOLDED[0]] : k === 2 ? [FOLDED[0], FOLDED[1] + 0.3] : FOLDED.slice(0, k), met = H.round ? roundMet(H, c) : ownMet(H, c);
    c.fist = closes(H, c, full.map(() => 0), full, c.shut, met);
    
    if (k > 1 && c.fist.every((x, j) => Math.abs(x - full[j]) < 1e-2)) c.fist = closes(H, c, c.fist, most, c.shut, met);
  });
  shuts(); if (H.round || n < 2) return;
  
  for (let k = 0, on = true; on && k < 12; k++) { on = false; for (let i = 0; i + 1 < n; i++) for (const [u, of] of [[0, "beside"], [1, "shut"]]) {
    const A = H.fingers[i], B = H.fingers[i + 1]; let d = 0, lever = 1; lays(H, A, A.fist.map((x) => x * u), A[of], P, Q); lays(H, B, B.fist.map((x) => x * u), B[of], P2, Q);
    for (let x = 1; x < A.l.length; x++) for (let y = 1; y < B.l.length; y++) { apart(P, 3 * x, P2, 3 * y); const e = NEAR[0] - A.r[x] - B.r[y]; if (e < d) { d = e; lever = 0; for (let k = 0; k < 3; k++) lever += ((P[3 * x + k] + P[3 * x + 3 + k]) * 0.5 - P[k]) * H.f[k]; } }
    if (d < 0) { const l = Math.sign(lever || 1) * Math.max(Math.abs(lever), 0.25 * A.l[0]), t = clamp(-d / l, -0.06, 0.06); A[of] += t / 2; B[of] -= t / 2; on = true; }
  } }
  
  for (const c of H.fingers) { c.beside = clamp(c.beside, -c.line - 0.14, -c.line + 0.14); c.shut = clamp(c.shut, -c.line - 0.14, -c.line + 0.14); }
  shuts();
}

const roundMet = (H, c) => { const out = norm(across(sub(c.p[0], H.middle), H.f), H.t), wide = H.fingers.length > 2 ? 1 / Math.sin(Math.PI / H.fingers.length) : 1; const M = H.middle, o = dot(M, out); return (a, b, r) => Math.min(dot(a, out), dot(b, out)) - o - r * wide; };

;$run.rule=2;$module("hands/hand.js",$m,{});
