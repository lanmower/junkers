import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./heel.js";$run.rule=3;
"no things";
import { clamp, mix, smooth, place, unplace, BI, TALL } from "./person.js";
import { fewer } from "./fewer.js";
import { SAYS } from "./dressed.js";
import { offSkin } from "./shafts.js";
const U = 1 / 16000, C = 0.005, NZ = 60, Z0 = -0.1, NY = 48, Y0 = -0.1, NX = 30, X0 = 0.03, NA = 36, NONE = 9, LINE = 400, FROM = 60, LOW = 0.08, TOP = 0.125, SLIM = 0.7, kept = new Map(), cell = (v, v0, m) => clamp(Math.floor((v - v0) / C), 0, m - 1), turnOf = (x, z) => (Math.atan2(x, -z) / (2 * Math.PI) + 0.5) * NA, goes = (A, i) => Math.abs(A[i]) < NONE, feet = [BI.leftFoot, BI.rightFoot], shins = [BI.leftLowerLeg, BI.rightLowerLeg];

function wallsOf(key, g, bed) {
  const had = kept.get(key); if (had) return had;
  const grid = (n, v) => new Float32Array(n).fill(v), w = { left: grid(NZ * NY, -NONE), right: grid(NZ * NY, NONE), sole: grid(NZ * NX, -NONE), top: grid(NZ * NX, NONE), back: grid(NY, -NONE), ring: grid(NA * NY, NONE) }, lo = grid(NZ, NONE), hi = grid(NZ, -NONE), heel = bed[0][0] / 1000;
  const high = (z) => { let i = 0; while (i < bed.length - 2 && bed[i + 1][0] < z * 1000) i++; return mix(bed[i][1], bed[i + 1][1], clamp((z * 1000 - bed[i][0]) / (bed[i + 1][0] - bed[i][0]))) / 1000; };
  
  const each = (f) => { const P = g.P, CP = g.CP ?? g.C; for (let c = 0; c < g.c; c += 3) { const i = CP[c] * 3, j = CP[c + 1] * 3, k = CP[c + 2] * 3, px = P[i] * U, py = P[i + 1] * U, pz = P[i + 2] * U, qx = P[j] * U, qy = P[j + 1] * U, qz = P[j + 2] * U, rx = P[k] * U, ry = P[k + 1] * U, rz = P[k + 2] * U; if (!(px > 0 && qx > 0 && rx > 0)) continue; const ux = qx - px, uy = qy - py, uz = qz - pz, vx = rx - px, vy = ry - py, vz = rz - pz, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1, m = clamp(Math.ceil(Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz)) / (C / 2)), 1, 60), n0 = nx / l, n1 = ny / l, n2 = nz / l; for (let a = 0; a <= m; a++) for (let b = 0; a + b <= m; b++) f(px + (ux * a + vx * b) / m, py + (uy * a + vy * b) / m, pz + (uz * a + vz * b) / m, n0, n1, n2); } };
  each((x, y, z) => { const k = cell(z, Z0, NZ); if (y > high(z) + 0.002) { lo[k] = Math.min(lo[k], x); hi[k] = Math.max(hi[k], x); } });
  w.high = high; const ka = cell(heel + 0.03, Z0, NZ); w.ax = (lo[ka] + hi[ka]) / 2; w.az = heel + 0.045;
  each((x, y, z, nx, ny, nz) => {
    const h = high(z), k = cell(z, Z0, NZ), j = cell(y, Y0, NY), i = k * NX + cell(x, X0, NX), m = (lo[k] + hi[k]) / 2, side = k * NY + j; if (y < h - 0.016) return;
    if (Math.abs(nx) > 0.3 && Math.abs(ny) < 0.85 && y > h + 0.001) { if (x < m) w.left[side] = Math.max(w.left[side], x); else w.right[side] = Math.min(w.right[side], x); }
    if (ny < -0.3 && y < h + 0.02) w.sole[i] = Math.max(w.sole[i], y);
    if (ny > 0.3 && y > h + 0.008) w.top[i] = Math.min(w.top[i], y);
    if (Math.abs(nz) > 0.4 && z < heel + 0.03 && Math.abs(x - m) < 0.02 && y > h + 0.004) w.back[j] = Math.max(w.back[j], z);
    if (y > h + 0.004 && Math.abs(ny) < 0.85) { const c = (Math.floor(turnOf(x - w.ax, z - w.az)) % NA) * NY + j; w.ring[c] = Math.min(w.ring[c], Math.hypot(x - w.ax, z - w.az)); }
  });
  for (let k = 0; k < NZ; k++) if (lo[k] > hi[k] || ![-1, 0, 1].some((e) => goes(w.top, k * NX + cell((lo[k] + hi[k]) / 2, X0, NX) + e))) w.top.fill(NONE, k * NX, k * NX + NX);
  w.in = evened(w.left, -1); w.out = evened(w.right, 1);
  
  const at = bed.map((p) => p.map((v) => v / 1000)), run = [0]; for (let i = 1; i < at.length; i++) run.push(run[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1])); w.len = run[run.length - 1];
  const spot = (d, e) => { let i = 0; while (i < run.length - 2 && run[i + 1] < d) i++; return mix(at[i][e], at[i + 1][e], (d - run[i]) / (run[i + 1] - run[i])); }, even = (d, e) => { let v = 0; for (let k = -4; k <= 4; k++) v += spot(d + k * 0.005, e); return v / 9; }; w.line = new Float32Array(4 * LINE); for (let i = 0; i < LINE; i++) { const d = (i - FROM) / 1000, z = even(d, 0), y = even(d, 1), dz = even(d + 0.004, 0) - z, dy = even(d + 0.004, 1) - y, s = Math.hypot(dz, dy) || 1; w.line.set([z, y, dz / s, dy / s], 4 * i); }
  kept.set(key, w); return w;
}

function evened(A, way) {
  const has = [], on = new Float32Array(NZ * NY); for (let k = 0; k < NZ; k++) { const o = k * NY; let q = NONE, at = 0; for (let j = 0; j < NY; j++) { if (goes(A, o + j)) { if (q === NONE) on.fill(A[o + j], o, o + j); q = A[o + j]; at = j; } if (q !== NONE) on[o + j] = q + way * 0.6 * Math.max(0, j - at - 2) * C; } if (q !== NONE) has.push(k); }
  return on.map((_, i) => { let v = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = clamp(Math.floor(i / NY) + a, has[0], has[has.length - 1]), at = has.reduce((m, h) => (Math.abs(h - k) < Math.abs(m - k) ? h : m)); v += on[at * NY + clamp((i % NY) + b, 0, NY - 1)]; } return v / 9; });
}
const wallAt = (A, z, y) => { const u = clamp((z - Z0) / C - 0.5, 0, NZ - 1.001), v = clamp((y - Y0) / C - 0.5, 0, NY - 1.001), k = Math.floor(u), j = Math.floor(v), i = k * NY + j; return mix(mix(A[i], A[i + NY], u - k), mix(A[i + 1], A[i + NY + 1], u - k), v - j); };

const within = (v, most) => { const q = v - most, e = 0.006; return q < -e ? v : q > e ? most : v - ((q + e) * (q + e)) / (4 * e); };


export function heeled({ std, n, leg, q, nq }, F, R, bed, key, g, near = true, open = null) {
  const w = wallsOf(key, g, bed), kx = R.w / F.w, kz = R.l / F.l, f0 = F.z - F.l / 2, r0 = R.z - R.l / 2, at = bed.map((p) => p.map((v) => v / 1000)), back = r0 - at[0][0], len = w.len, line = w.line;
  
  const inIt = (x0, y0, z0) => {
    
    const l = (z0 - f0) * kz, d = l - (R.l - len) * clamp((l - 0.25 * R.l) / (0.75 * R.l)), f = clamp(d * 1000 + FROM, 0, LINE - 1.001), i4 = 4 * Math.floor(f), of = (e) => mix(line[i4 + e], line[i4 + 4 + e], f - Math.floor(f)), za = of(0), ya = of(1), cs = of(2), sn = of(3),  h0 = open ? y0 : y0 * mix(1, SLIM, smooth(0.25, 0.65, l / R.l)); let x = R.x + (Math.abs(x0) - F.x) * kx, y = ya + cs * h0, z = za - sn * h0; if (open) return { p: [x,  Math.max(y, w.high(z) - 0.001), z], cs, sn, in: 0 };
    const k = cell(z, Z0, NZ), a = wallAt(w.in, z, y) + 0.0025, b = wallAt(w.out, z, y) - 0.0025, m = (a + b) / 2; x = within(-within(-x, -Math.min(a, m)), Math.max(b, m));
    const c = k * NX + cell(x, X0, NX), floor = w.sole[c], over = w.top[c]; y = Math.max(Math.min(y, over - 0.002), floor + 0.0015); const j = cell(y, Y0, NY), h = w.back[j], up = k * NY + j + 2; z = Math.max(z, h + 0.002);
    
    return { p: [x, y, z], cs, sn, in: j + 2 >= NY || y0 > 0.1 ? 0 : goes(w.top, c) && k > 1 && goes(w.top, c - 2 * NX) ? 2 : +(y < floor + 0.008 || (x - a < 0.0075 && goes(w.left, up)) || (b - x < 0.0075 && goes(w.right, up)) || (z - h < 0.01 && goes(w.back, j + 2))) };
  };
  const lies = (x0, y0, z0) => { if (y0 > TOP) return null; const r = inIt(x0, y0, z0), [x, y, z] = r.p, t = 1 - smooth(LOW, TOP, y0); return { ...r, t, p: [mix(x0, (x0 < 0 ? -1 : 1) * (F.x + (x - R.x) / kx), t), mix(y0, y, t), mix(z0, f0 + (z + back - r0) / kz, t)] }; };
  
  const shutOf = () => { const skin = new Float32Array(NA * NY), gap = new Float32Array(NA * NY), shut = new Float32Array(NA * NY), each = (f) => { for (let a = 0; a < NA; a++) for (let j = 0; j < NY; j++) f(a * NY + j, a, j); }, made = new Map(), madeOf = (i) => { let v = made.get(i); if (!v) { const [x, y, z] = lies(std[i * 3], std[i * 3 + 1], std[i * 3 + 2])?.p ?? std.subarray(i * 3, i * 3 + 3); made.set(i, (v = [R.x + (Math.abs(x) - F.x) * kx, y, r0 + (z - f0) * kz - back])); } return v; };
  const low9 = (i) => leg[i] > 0.5 && std[i * 3] > 0 && std[i * 3 + 1] < 0.2; for (let f = 0; f < nq; f++) { const c0 = q[f * 4], c1 = q[f * 4 + 1], c2 = q[f * 4 + 2], c3 = q[f * 4 + 3]; if (!(low9(c0) && low9(c1) && low9(c2) && low9(c3))) continue; const P = [madeOf(c0), madeOf(c1), madeOf(c2), madeOf(c3)]; for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) { const at9 = (e) => mix(mix(P[0][e], P[1][e], a / 4), mix(P[3][e], P[2][e], a / 4), b / 4), x = at9(0) - w.ax, z = at9(2) - w.az, i = (Math.floor(turnOf(x, z)) % NA) * NY + cell(at9(1), Y0, NY), r = Math.hypot(x, z); if (r > skin[i]) skin[i] = r; } }
  
  const about = (A, f, v0) => { const o = new Float32Array(NA * NY); each((c, a, j) => { let v = v0; for (let d = NA - 1; d < NA + 2; d++) for (let e = -2; e < 3; e++) v = f(v, A[((a + d) % NA) * NY + clamp(j + e, 0, NY - 1)]); o[c] = v; }); return o; };
  
  const most = about(skin, Math.max, 0); each((c, a, j) => { if (w.ring[c] === NONE) gap[c] = j ? gap[c - 1] : 0; else if (most[c] > 0) gap[c] = Math.max(0, w.ring[c] - (skin[c] || most[c]) - 0.0025); });
  about(about(gap, Math.min, NONE), (v, w) => v + w, 0).forEach((v, c) => { shut[c] = v / 15; }); return shut; }, shut = near && !open ? shutOf() : null;
  const shuts = (x, y, z) => { if (shut === null) return 0; const u = turnOf(x, z) - 0.5 + NA, a = Math.floor(u), v = clamp((y - Y0) / C - 0.5, 0, NY - 1.001), j = Math.floor(v), on = (d, e) => shut[((a + d) % NA) * NY + j + e]; return mix(mix(on(0, 0), on(1, 0), u - a), mix(on(0, 1), on(1, 1), u - a), v - j) * smooth(at[0][1] + 0.012, at[0][1] + 0.045, y) * smooth(0.045, 0.005, z); };
  const stands = (x, y, z) => { const s = x < 0 ? -1 : 1, dx = x * s - w.ax, dz = z - w.az, r = Math.hypot(dx, dz) || 1, k = 1 - shuts(dx, y, dz) / r; return [s * (F.x + (w.ax + dx * k - R.x) / kx), y, f0 + (w.az + dz * k + back - r0) / kz]; };
  
  const madeOn = near && open?.made && heeled({}, R, R, bed, key, g, false, {}).lies, skinOf = (sk, facing) => {
    const low = [], at = new Float32Array(n * 3), M = new Float32Array(n * 3), shin = new Float32Array(n), T = [], is = (i) => leg[i] > 0.5 && std[i * 3] > 0 && std[i * 3 + 1] < 0.2;
    for (let i = 0; i < n; i++) if (is(i)) {
      low.push(i); const std9 = std.subarray(i * 3, i * 3 + 3), was = [0, 1, 2].map((e) => open.made[i * 3 + e] * U), p = [0, 0, 0]; M.set(madeOn(...was)?.p ?? was, i * 3);
      for (let k = i * 4; k < i * 4 + 4; k++) if (open.bw[k] > 0) { place(sk, open.bones[k], std9).forEach((v, e) => { p[e] += open.bw[k] * v; }); if (shins.includes(open.bones[k])) shin[i] += open.bw[k]; }
      const here = unplace(sk, feet[0], p); at.set(lies(...here)?.p ?? here, i * 3); shin[i] *= smooth(LOW, TOP, here[1]);
    }
    for (let f = 0; f < nq * 4; f += 4) { const [a, b, c, d] = q.subarray(f, f + 4); if (is(a) && is(b) && is(c) && is(d)) T.push(a, b, c, a, c, d); } const C = Uint32Array.from(T); return { low, at, shin, off: offSkin(q, nq, at, facing(C, at, n), is), was: offSkin(q, nq, M, facing(C, M, n), is) };
  };
  
  const fits = (S, x, y, z, at, first) => { const want = S.was(x, y, z + back, first), near9 = []; let shin = 0; for (let it = 0; it < 3 && want; it++) { let j = -1, least = 9, all = 0; shin = 0; for (const i of it ? near9 : S.low) { const d = (S.at[i * 3] - at[0]) ** 2 + (S.at[i * 3 + 1] - at[1]) ** 2 + (S.at[i * 3 + 2] - at[2]) ** 2, w9 = d < 1e-3 ? Math.exp(-d / 1.5e-4) : 0; if (!it && d < 2.5e-3) near9.push(i); all += w9; shin += w9 * S.shin[i]; if (d < least) { least = d; j = i; } } shin /= all || 1; const o = S.off(...at, j); if (o) for (let e = 0; e < 3; e++) at[e] += (want[0] - o[0]) * o[1 + e]; } return shin; };
  const shoe = new Map(), spotOf = (d, o) => d[o] + " " + d[o + 1] + " " + d[o + 2], f32 = Math.fround;
  const shod = (p, g8, n8, sk, facing) => {
    const P = g8.P, C = g8.CP ?? g8.C, q8 = new Float32Array(n8 * 3), to9 = new Float64Array(n8 * 3), by9 = new Float32Array(n8), goes = new Float32Array(n8 * 3), over = [], skin9 = madeOn && skinOf(sk, facing);
    for (let i = 0, o = 0; i < n8; i++, o += 3) { const x = P[o] * U, y = P[o + 1] * U, z = P[o + 2] * U, s = x < 0 ? -1 : 1, at = stands(x * s, y, z), k = skin9 ? smooth(0.002, 0.005, y - w.high(z)) : 0; to9.set(at, o); if (k > 0) { over.push(i); by9[i] = k * fits(skin9, x * s, y, z, at, g8.bind[i * 4]); for (let e = 0; e < 3; e++) goes[o + e] = k * (at[e] - to9[o + e]); } }
    
    const eased = over.map((i) => { const to = [0, 0, 0]; let all = 0; for (const j of over) { const d = (to9[i * 3] - to9[j * 3]) ** 2 + (to9[i * 3 + 1] - to9[j * 3 + 1]) ** 2 + (to9[i * 3 + 2] - to9[j * 3 + 2]) ** 2; if (d > 4e-4 || P[i * 3] < 0 !== P[j * 3] < 0) continue; const v = Math.exp(-d / 1e-4); all += v; for (let e = 0; e < 3; e++) to[e] += v * goes[j * 3 + e]; } return to.map((v) => v / all); }); over.forEach((i, n) => { for (let e = 0; e < 3; e++) to9[i * 3 + e] += eased[n][e]; });
    for (let i = 0, o = 0; i < n8; i++, o += 3) { const s = P[o] < 0 ? 1 : 0; q8.set(place(sk, feet[s], [s ? -to9[o] : to9[o], to9[o + 1], to9[o + 2]]), o); } const nr = facing(C, q8, n8), n0 = facing(C, p, n8);
    for (let i = 0, o = 0; i < n8; i++, o += 3) { const s = q8[o] < 0 ? 1 : 0; const at = spotOf([f32(-p[o] / TALL), f32(p[o + 1] / TALL - 0.5), f32(-p[o + 2] / TALL)], 0); if (!shoe.has(at)) shoe.set(at, []); shoe.get(at).push([-q8[o] / TALL, q8[o + 1] / TALL - 0.5, -q8[o + 2] / TALL, -nr[o], nr[o + 1], -nr[o + 2], feet[s], by9[i] && shins[s], 0, 0, 1 - by9[i], by9[i], 0, 0, -n0[o], n0[o + 1], -n0[o + 2]]); }
  };
  
  const move = (sk, d, o, skinned, close) => {
    if (d[o + 1] > 0.34 / TALL - 0.5) return; const on9 = shoe.get(spotOf(d, o)); if (on9) {  const way = (q) => q[14] * d[o + 3] + q[15] * d[o + 4] + q[16] * d[o + 5], S = on9.reduce((m, q) => (way(q) > way(m) ? q : m)); for (let e = 0; e < 6; e++) d[o + e] = S[e]; for (let e = 0; e < 8; e++) d[o + 19 + e] = S[6 + e]; return; }
    let on = 0, shin = 0; for (let k = o + 19; k < o + 23; k++) if (d[k + 4] > 0) { if (feet.includes(d[k])) on += d[k + 4]; else if (shins.includes(d[k])) shin += d[k + 4]; } const flesh = (d[o + 28] & 1) === 1; if (!(flesh ? on + shin > 0.5 : close && on > 0.02)) return;
    const X = -d[o] * TALL, b = feet[X < 0 ? 1 : 0], [x, y, z] = unplace(sk, b, [X, (d[o + 1] + 0.5) * TALL, -d[o + 2] * TALL]); if (flesh && skinned !== null && y < skinned.top) { for (let e = 0; e < 3; e++) d[o + 7 + e] = d[o + 11 + e] = skinned.tone[e] / 255; d[o + 10] = skinned.matter / 255; d[o + 28] -= 1; } if (Math.abs(Math.abs(x) - F.x) > F.w / 2 + 0.02 || Math.abs(z - F.z) > F.l / 2 + 0.02) return; const L = lies(x, y, z); if (L === null) return;
    const q8 = place(sk, b, L.p), ny = d[o + 4], nz = -d[o + 5], c = mix(1, L.cs, L.t), s = mix(0, L.sn, L.t), my = nz * s + ny * c, mz = nz * c - ny * s, ln = Math.hypot(d[o + 3], my, mz) || 1; d[o] = -q8[0] / TALL; d[o + 1] = q8[1] / TALL - 0.5; d[o + 2] = -q8[2] / TALL; d[o + 3] /= ln; d[o + 4] = my / ln; d[o + 5] = -mz / ln;
    const share = smooth(LOW, TOP, y); let took = 0; for (let k = o + 19; k < o + 23; k++) if (shins.includes(d[k]) && d[k + 4] > 0) { took += d[k + 4] * (1 - share); d[k + 4] *= share; } if (took > 0) { let e = o + 19; while (e < o + 23 && d[e] !== b) e++; if (e === o + 23) { e = o + 19; for (let k = o + 20; k < o + 23; k++) if (d[k + 4] < d[e + 4]) e = k; took += d[e + 4]; d[e + 4] = 0; d[e] = b; } d[e + 4] += took; }
  };
  return { high: w.high, lies, shod, moves: (sk, d, n8, skinned, close) => {
    for (let i = 0; i < n8; i++) {
      const o = i * SAYS, worn = close !== undefined && close.has(i);
      move(sk, d, o, skinned, worn);
      
      
      if (worn && d[o + 28] >= 64 && !(d[o + 28] & 4)) {
        for (let e = 0; e < 3; e++) d[o + e] += d[o + e + 3] * (0.0027 / TALL) * (1 + Math.min(0, d[o + 4]));
      }
    }
  } };
}

export function footOn({ ids, rows }, F, d, u, moves, few, near) {
  const on = new Uint8Array(u); for (const i of F) if (i < u) on[i] = 1; const left = []; for (let i = 0, o = 0; i < u; i++, o += SAYS) if (on[i] && d[o + 28] & 1 && d[o + 1] < 0.25 / TALL - 0.5) left.push(i);
  const to = new Map(), stays = (i) => { if (i >= u || on[i] || !left.length) return i; let v = to.get(i); if (v === undefined) { let best = 9; for (const k of left) { const a = i * SAYS, b = k * SAYS, q = (d[a] - d[b]) ** 2 + (d[a + 1] - d[b + 1]) ** 2 + (d[a + 2] - d[b + 2]) ** 2; if (q < best) { best = q; v = k; } } to.set(i, v); } return v; };
  const of = new Map(), all = [], nth = (i) => { let k = of.get(i); if (k === undefined) { of.set(i, (k = all.length)); const r = i < u ? d.slice(i * SAYS, (i + 1) * SAYS) : rows.get(i).slice(); moves(r, 1); all.push(r); } return k; }; let N = []; for (let c = 0; c < ids.length; c += 3) { const t = [stays(ids[c]), stays(ids[c + 1]), stays(ids[c + 2])]; if (t[0] !== t[1] && t[1] !== t[2] && t[2] !== t[0]) N.push(...t.map(nth)); }
  const most = Math.ceil((N.length / 3) * few); if (few < 1 && N.length > 3 * most) { const at = new Float32Array(3 * all.length), dear = new Float32Array(all.length).fill(1); all.forEach((r, k) => at.set(r.subarray(0, 3), 3 * k)); for (const [i, k] of of) if (i < u) dear[k] = 4096; N = fewer(at, N, most, null, near, null, dear); }
  return Array.from(N, (k) => all[k]);
}

export function over(F, d, foot) {
  const way = (a, i, b, j, c, k) => { const u = [0, 1, 2].map((e) => b[j + e] - a[i + e]), v = [0, 1, 2].map((e) => c[k + e] - a[i + e]), n = [0, 1, 2].map((e) => a[i + 3 + e] + b[j + 3 + e] + c[k + 3 + e]); return (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]; };
  const low = [], LIES = 0.34 / TALL - 0.5; let sum = 0; for (let f = 0; f < F.length; f += 3) { const i = F[f] * SAYS, j = F[f + 1] * SAYS, k = F[f + 2] * SAYS; const flesh = d[i + 28] & d[j + 28] & d[k + 28] & 1; const w = way(d, i, d, j, d, k); if (flesh) sum += w; if (Math.min(d[i + 1], d[j + 1], d[k + 1]) < LIES) low.push([f / 3, w]); }
  const s = Math.sign(sum), out = []; for (let c = 0; c < foot.length; c += 3) { const on = way(foot[c], 0, foot[c + 1], 0, foot[c + 2], 0) * s >= 0; out.push(foot[c], foot[on ? c + 1 : c + 2], foot[on ? c + 2 : c + 1]); } const turned = low.filter(([, w]) => w * s < 0).map(([f]) => f); for (const f of turned) { const j = F[3 * f + 1]; F[3 * f + 1] = F[3 * f + 2]; F[3 * f + 2] = j; } return [[], out];
}

;$run.rule=2;$module("avatar/heel.js",$m,{});
