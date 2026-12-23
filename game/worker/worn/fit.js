




const N = 64, TAU = 2 * Math.PI, WAY = 24;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const sorted = (list) => list.sort((x, y) => x - y), most = (list) => sorted(list)[Math.floor((list.length - 1) * 11 / 12)], median = (list) => sorted(list)[list.length >> 1];

const each = (P, f) => { for (let i = 0; i < P.length; i += 3) f(P[i], P[i + 1], P[i + 2]); };

const level = (P, from, to) => { const out = []; each(P, (x, y, z) => { if (y >= from && y <= to) out.push(x, y, z); }); return out; };

const reach = () => [Infinity, -Infinity, Infinity, -Infinity], widen = (b, x, z) => { b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], z); b[3] = Math.max(b[3], z); return b; }, span = (b) => Math.max(b[1] - b[0], b[3] - b[2]), reached = (P) => { const b = reach(); each(P, (x, y, z) => widen(b, x, z)); return b; };

const times = (A, M) => A.map((row) => [0, 1, 2].map((k) => row[0] * M[0][k] + row[1] * M[1][k] + row[2] * M[2][k]));

const cells = (T) => { const [lo, hi] = bounds(T); return Math.max(...hi.map((v, k) => v - lo[k])) / (1.5 * N) || 1; };

function spread(T, step = cells(T)) {
  const many = (T.length / 9) | 0, K = new Uint8Array(many); let all = 0;
  for (let t = 0, i = 0; t < many; t++, i += 9) {
    const ux = T[i + 3] - T[i], uy = T[i + 4] - T[i + 1], uz = T[i + 5] - T[i + 2], wx = T[i + 6] - T[i], wy = T[i + 7] - T[i + 1], wz = T[i + 8] - T[i + 2], vx = ux - wx, vy = uy - wy, vz = uz - wz;
    const n = Math.min(N, Math.max(1, Math.ceil(Math.sqrt(Math.max(ux * ux + uy * uy + uz * uz, wx * wx + wy * wy + wz * wz, vx * vx + vy * vy + vz * vz)) / step)));
    if (n > 0) { K[t] = n; all += ((n + 1) * (n + 2)) / 2; }
  }
  const out = new Float32Array(3 * all);
  for (let t = 0, i = 0, o = 0; t < many; t++, i += 9) {
    const n = K[t], x = T[i], y = T[i + 1], z = T[i + 2], ux = T[i + 3] - x, uy = T[i + 4] - y, uz = T[i + 5] - z, wx = T[i + 6] - x, wy = T[i + 7] - y, wz = T[i + 8] - z; if (n === 0) continue;
    for (let a = 0; a <= n; a++) for (let b = 0; a + b <= n; b++, o += 3) { out[o] = x + (ux * a + wx * b) / n; out[o + 1] = y + (uy * a + wy * b) / n; out[o + 2] = z + (uz * a + wz * b) / n; }
  }
  return out;
}
function bounds(P) {
  const lo = [Infinity, Infinity, Infinity], hi = lo.map((v) => -v);
  for (let i = 0; i < P.length; i++) { const k = i % 3, v = P[i]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
  return [lo, hi];
}

function field(P, a, b, c, rect, most) {
  const F = new Float32Array(N * N).fill(NaN), r0 = rect[0], r1 = rect[1], r2 = rect[2], r3 = rect[3], da = (r1 - r0) / N || 1, db = (r3 - r2) / N || 1, cell = (x, y) => (x < r0 || y < r2 || x > r1 || y > r3 ? -1 : Math.min(N - 1, Math.floor((x - r0) / da)) + N * Math.min(N - 1, Math.floor((y - r2) / db)));
  for (let i = 0; i < P.length; i += 3) { const k = cell(P[i + a], P[i + b]), v = P[i + c]; if (k >= 0 && !(most ? F[k] >= v : F[k] <= v)) F[k] = v; }
  return { F, at: (x, y) => { const k = cell(x, y); return k < 0 ? NaN : F[k]; }, each: (f) => { for (let k = 0; k < F.length; k++) if (F[k] === F[k]) f(F[k], r0 + ((k % N) + 0.5) * da, r2 + (Math.floor(k / N) + 0.5) * db, k); } };
}

function broad(Q, lo, hi, from, to) {
  if (!(hi > lo)) return [0, 0];
  const M = 64, ROWS = 24, da = (hi - lo) / M, F = new Uint8Array(M * ROWS), mid = Math.min(M - 1, Math.max(0, Math.floor((0 - lo) / da))), out = [mid, mid];
  for (let i = 0; i < Q.length; i += 3) F[Math.min(M - 1, Math.floor((Q[i] - lo) / da)) + M * Math.min(ROWS - 1, Math.floor(((Q[i + 1] - from) / (to - from)) * ROWS))] = 1;
  for (let j = 0; j < ROWS; j++) for (const d of [-1, 1]) for (let k = mid, none = 0; k >= 0 && k < M && none < 3; k += d) if (F[k + M * j]) { none = 0; out[(d + 1) / 2] = d * Math.max(d * out[(d + 1) / 2], d * k); } else none++;
  return [lo + out[0] * da, lo + (out[1] + 1) * da];
}

const NONE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ABOUT = [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], FORTH = [[1, 0, 0], [0, 0, 1], [0, -1, 0]], SIDE = [[0, -1, 0], [1, 0, 0], [0, 0, 1]], AWAY = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
const turned = (W, M) => { const out = new Float32Array(W.length), [[a, b, c], [d, e, f], [g, h, j]] = M; for (let i = 0; i < W.length; i += 3) { const x = W[i], y = W[i + 1], z = W[i + 2]; out[i] = a * x + b * y + c * z; out[i + 1] = d * x + e * y + f * z; out[i + 2] = g * x + h * y + j * z; } return out; };


function hole(P, x) {
  const [lo, hi] = bounds(P), inn = new Float64Array(WAY), da = (hi[0] - lo[0]) / N, db = (hi[2] - lo[2]) / N;
  
  const from = (c, least) => {
    let h = [0, 0];
    for (let n = 0; n < 4; n++) {
      inn.fill(Infinity); each(P, (a, y, b) => { const x = a - c[0], z = b - c[1], w = Math.floor((Math.atan2(z, x) / TAU + 1) * WAY) % WAY; inn[w] = Math.min(inn[w], Math.hypot(x, z)); });
      const b = reach(); let none = 0; inn.forEach((l, w) => { if (l === Infinity) return void none++; const a = ((w + 0.5) / WAY) * TAU; widen(b, Math.cos(a) * l, Math.sin(a) * l); });
      if (none > WAY / 5) return null; h = [(b[1] - b[0]) / 2, (b[3] - b[2]) / 2]; c[0] += (b[0] + b[1]) / 2; c[1] += (b[2] + b[3]) / 2;
    }
    return Math.min(...inn) > least ? { c, r: h[0], o: h[1] } : null;
  };
  const is = from([(lo[0] + hi[0]) / 2, (lo[2] + hi[2]) / 2], Math.hypot(hi[0] - lo[0], hi[2] - lo[2]) / 8); if (is !== null) return is;
  const { F } = field(P, 0, 2, 1, [lo[0], hi[0], lo[2], hi[2]], true), room = (a, b, u, v) => { for (let n = 0; a >= 0 && b >= 0 && a < N && b < N; n++, a += u, b += v) if (F[a + N * b] === F[a + N * b]) return n; return 0; }; let wide = 0, mid = null;
  for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) { const n = Math.min(room(a, b, 1, 0) * da, room(a, b, -1, 0) * da, room(a, b, 0, 1) * db, room(a, b, 0, -1) * db); if (n > wide) { wide = n; mid = [lo[0] + (a + 0.5) * da, lo[2] + (b + 0.5) * db]; } }
  const ring = mid === null ? null : from(mid, 0); return ring !== null && ring.r > 0.6 * x[0] && ring.o > 0.6 * x[1] ? ring : null;
}







function over(B, W, s) {
  let P = spread(B, s.fine);
  const V = spread(W), [wl, wh] = bounds(V), [bl, bh] = bounds(P), band = reached(level(P, 0, bh[1] / 2));
  const c = [(band[0] + band[1]) / 2, (band[2] + band[3]) / 2], wide = (band[1] - band[0]) / 2, deep = (band[3] - band[2]) / 2;
  
  const H = field(V, 0, 2, 1, [wl[0], wh[0], wl[2], wh[2]], true), m = [0, 0, 0, 0]; let sum = 0;
  H.each((h, x, z) => { const w = h - wl[1]; sum += w; m[0] += w * x; m[1] += w * z; }); m[0] /= sum || 1; m[1] /= sum || 1;
  H.each((h, x, z) => { const w = h - wl[1]; m[2] += w * (x - m[0]) ** 2; m[3] += w * (z - m[1]) ** 2; });
  const oval = !s.one && m[2] > 0 && m[3] > 0 ? Math.min(1.35, Math.max(0.75, (deep / wide) / Math.sqrt(m[3] / m[2]))) : 1;
  
  const far = new Float32Array(32), way = (x, z) => Math.floor((Math.atan2(z, x) / TAU + 1) * 32) % 32;
  each(V, (a, y, b) => { if (y - wl[1] > 0.4 * (wh[1] - wl[1])) return; const x = a - m[0], z = b - m[1], w = way(x, z); far[w] = Math.max(far[w], Math.hypot(x, z)); });
  const cell = Math.max(wh[0] - wl[0], wh[2] - wl[2]) / N;
  
  
  const down = (k) => { let d = -Infinity; for (let i = 0; i < P.length; i += 3) { const u = P[i + 1]; if (u <= d) continue; const x = (P[i] - c[0]) / k, z = (P[i + 2] - c[1]) / (k * oval), h = H.at(x + m[0] + Math.sign(x) * cell, z + m[1] + Math.sign(z) * cell), w = h === h ? -1 : way(x, z); const under = h === h ? (h - wl[1]) * k + s.fine / 2 : far[w] === 0 || Math.hypot(x, z) < far[w] ? Infinity : 0; d = Math.max(d, u - under); } return d; };
  const arc = wh[2] - wl[2] < 0.35 * (wh[0] - wl[0]), front = (k) => { if (arc) return Infinity; let e = Infinity; const from = Math.min((deep * 0.8) / (k * oval), 0.8 * (wh[2] - m[1])), x = Math.min(wide / (2 * k), (wh[0] - wl[0]) / 4); each(V, (a, y, z) => { if (z - m[1] > from && Math.abs(a - m[0]) < x) e = Math.min(e, (y - wl[1]) * k); }); return e; };
  let k = 1, e = front(k), covers = 0, up = 0;
  
  if (s.skull && e === Infinity) { const [x, z, , y] = s.skull; P = []; for (let i = 0; i < 16; i++) for (let j = 0; j < 32; j++) { const a = (i / 15) * Math.PI / 2, b = (j / 32) * TAU; P.push(c[0] + x * Math.sin(a) * Math.cos(b), y * Math.cos(a), c[1] + z * Math.sin(a) * Math.sin(b)); } bh[1] = y; }
  let d = down(k); const to = (v = e) => (v < Infinity ? -v : bh[1] / 2);
  if (d > to()) {
    let lo = 1, hi = e < Infinity ? 8 : 2, dk = d, ek = e, found = false;
    for (let it = 0; it < 7 && hi / lo > 1.02; it++) {
      const mid = Math.sqrt(lo * hi), dm = down(mid), em = front(mid);
      if (dm > to(em)) lo = mid; else { hi = mid; dk = dm; ek = em; found = true; }
    }
    k = hi; if (found) { d = dk; e = ek; } else { d = down(k); e = front(k); }
  }
  if (e < Infinity) {
    let brim = 0, wideM = 0, deepM = 0; const tall = wh[1] - wl[1], [sw, sd, chin] = s.skull ?? [wide, deep, bl[1]]; each(V, (a, v, b) => { const x = Math.abs(a - m[0]), z = Math.abs(b - m[1]), y = (v - wl[1]) / tall; if (y < 0.2) brim = Math.max(brim, x); else if (y < 0.6) { wideM = Math.max(wideM, x); deepM = Math.max(deepM, z); } });
    const whole = (s.skull ? tall : tall * k) > ((s.skull ? s.skull[3] : bh[1]) - chin) * 0.85 && brim <= wideM * 1.15 && (s.skull ? wideM * k > sw && deepM * k * oval > sd * 0.95 : d < chin * 0.9);
    
    if (whole) { let nose = sd; each(P, (x, y, z) => { if (Math.abs(x) < sw / 3) nose = Math.max(nose, z - c[1]); }); k = Math.max(k, (1.05 * nose) / (deepM * oval), (1.05 * sw) / wideM); }
    
    if (whole && s.skull && !s.one) up = Math.min(k, Math.max(1, (1.1 * (bh[1] - chin)) / tall));
    d = whole ? Math.max(chin, bh[1] - tall * (up || k)) : to(); covers = whole ? 2 : 0;
  } else d = Math.max(d, bl[1]);
  
  let over = 0, all = 0; each(P, (x, y, z) => { if (y <= bh[1] / 3) return; all++; if ((H.at((x - c[0]) / k + m[0], (z - c[1]) / (k * oval) + m[1]) - wl[1]) * k + d > y - s.fine) over++; });
  up ||= k;
  return { at: [c[0] - m[0] * k, d - wl[1] * up, c[1] - m[1] * k * oval], by: [k, up, k * oval], covers: covers || +(over > all * 0.6) };
}

function onto(B, W, s) {
  const P = spread(B, s.fine), V = spread(W), [wl, wh] = bounds(V), c = s.mid ?? [0, 0], w = s.wide, G = field(P, 0, 2, 1, [c[0] - w, c[0] + w, c[1] - w, c[1] + w], true), m = [(wl[0] + wh[0]) / 2, (wl[2] + wh[2]) / 2], under = [m[0] - w, m[0] + w, m[1] - w, m[1] + w], L = field(V, 0, 2, 1, under, false), T = field(V, 0, 2, 1, under, true), gaps = [], outs = [];
  L.each((l, x, z, k) => { const g = G.at(x - m[0] + c[0], z - m[1] + c[1]); if (g === g) { gaps.push(g - l); outs.push(g - T.F[k]); } });
  let d = Math.max(median(gaps), most(outs)); if (d !== d) { d = -Infinity; G.each((g) => { d = Math.max(d, g); }); d = d > -Infinity ? d - wl[1] : -wl[1]; }
  return { at: [c[0] - m[0], d, c[1] - m[1]] };
}



function against(B, W0, s) {
  let W = W0, as = NONE; const w = s.wide, P = spread(B, s.fine);
  const mid = (V) => { const [lo, hi] = bounds(V); return (lo[0] + hi[0]) / 2; };
  
  if (s.leans && bounds(W)[1][0] - bounds(W)[0][0] > 4 * s.leans) { let no = 0, ni = 0, so = 0, si = 0; const V = spread(W), c = mid(V), [lo, hi] = bounds(V); each(V, (x, y, z) => { if (Math.abs(x - c) > s.leans) { no++; so += z; } else { ni++; si += z; } }); if (no > 0 && ni > 0 && so / no - si / ni < -0.05 * (hi[2] - lo[2])) { W = turned(W, ABOUT); as = ABOUT; } }
  const V = spread(W, Math.min(cells(W), w / 24)), c = mid(V), [wl, wh] = bounds(V); let a = Infinity, b = -Infinity; const half = (wl[2] + wh[2]) / 2;
  for (const near of [true, false]) { if (b > a) break; each(V, (x, y, z) => { if (Math.abs(x - c) <= w && (!near || z <= half)) { a = Math.min(a, y); b = Math.max(b, y); } }); }
  if (!(b > a)) { a = wl[1]; b = wh[1]; }
  const room = s.high - s.low, u = b - a <= room ? Math.min(s.high - b, Math.max(s.low - a, -(a + b) / 2)) : s.hangs ? s.high - b : (s.middle ? (s.high + s.low) / 2 : 0) - (a + b) / 2;
  const rect = [-w, w, s.low, s.high], G = field(P, 0, 1, 2, rect, true), I = field(V, 0, 1, 2, [c - w, c + w, s.low - u, s.high - u], false), T = field(V, 0, 1, 2, [c - w, c + w, s.low - u, s.high - u], true), gaps = [], deep = wh[2] - wl[2]; const outs = [], thick = []; I.each((l, x, y, k) => { thick.push(T.F[k] - l); }); const sheet = median(thick) < 3 * s.fine;
  
  for (const thin of s.skin ? [true, false] : [false]) { if (gaps.length) break; I.each((l, x, y, k) => { const g = G.at(x - c, y + u); if (g === g && !(thin && T.F[k] - l > deep / 2)) { gaps.push(g - l); outs.push(g - T.F[k]); } }); }
  
  let d = s.skin ? gaps.reduce((x, g) => Math.max(x, g), -Infinity) : Math.max(median(gaps), sheet ? Math.max(...outs) + 2 * s.fine : most(outs));
  if (!(Math.abs(d) < Infinity)) { d = -Infinity; G.each((g) => { d = Math.max(d, g); }); d = (d > -Infinity ? d : 0) - wl[2]; }
  return { at: [-c, u, d], as };
}


function round(B, W, s) {
  const V = spread(W), [wl, wh] = bounds(V), P = spread(B, s.fine), room = s.high - s.low;
  
  const lies = (k) => ((wh[1] - wl[1]) * k > room && s.hangs ? s.high - wh[1] * k : -((wl[1] + wh[1]) / 2) * k), k0 = s.rise ?? 1, low = lies(k0), from = s.inner ? s.low : wl[1] * k0 + low, over = s.inner ? s.high : wh[1] * k0 + low, to = s.under > from ? Math.min(over, s.under) : over;
  const half = (a, b) => { const Q = level(P, a, b), [l, h] = bounds(Q); return [broad(Q, l[0], h[0], a, b), Q.length ? [l[2], h[2]] : [0, 0]].map(([l, h]) => [(h - l) / 2, (l + h) / 2]); }, [[xr, cr], [xo, co]] = half(from, to), x = s.inner ?? [xr, xo], r = (wh[0] - wl[0]) / 2, o = (wh[2] - wl[2]) / 2, whole = r >= 0.85 * s.whole?.[0] && o >= 0.7 * s.whole?.[1];
  const long = Math.max(1, (s.high - s.foot) / (wh[1] - wl[1])); let h = hole(V, x), kr = 0, ko = 0; const least = h === null || (whole && Math.max(x[0] / h.r, x[1] / h.o) > 1.3); if (least && !whole) return against(B, W, s);
  
  if (least) {
    const n = 8, d = (to - from) / n; for (let i = 0; i < n; i++) { const a = from + i * d, q = hole(level(V, (a - low) / k0, (a + d - low) / k0), x); if (q === null || Math.abs(q.c[0] - (wl[0] + wh[0]) / 2) > q.r / 2) continue; const [[w], [v]] = half(a, a + d); kr = Math.max(kr, w / q.r); ko = Math.max(ko, v / q.o); }
    h = { c: [(wl[0] + wh[0]) / 2, (wl[2] + wh[2]) / 2], r: r / 1.06, o: o / 1.06 };
  }
  kr = Math.max(+least, kr || x[0] / h.r); ko = Math.max(+least, ko || x[1] / h.o); if (s.one) kr = ko = Math.min(Math.max(kr, ko), long);
  let k = least && !s.one ? k0 : Math.sqrt(kr * ko), mid = 0;
  const c = [h.c[0], 0, h.c[1]], C = V.map((v, i) => v - c[i % 3]), laid = () => turned(C, [[kr, 0, 0], [0, k, 0], [0, 0, ko]]);
  
  let G0 = null;
  const rests = () => {
    const gaps = [], w = s.inner ? 1.4 * Math.max(...x) : x[0], e = s.inner ? w : x[1] / 2; if (!s.inner && !(least && s.under)) return lies(k);
    const G = (G0 ??= field(P, 0, 2, 1, [cr - w, cr + w, co - e, co + e], true)); field(level(laid(), ((wl[1] + wh[1]) / 2) * k, Infinity), 0, 2, 1, [-w, w, -e, e], !s.inner).each((t, a, b) => { const g = G.at(cr + a, co + b); if (g === g && (s.inner || 2 * Math.abs(a) > w)) gaps.push(g - t); });
    return gaps.length < N ? lies(k) : s.inner ? median(gaps) : most(gaps) + s.fine;
  };
  let u = rests();
  
  if (least) {
    const w = x[0] * 0.8, end = Math.min(3 * ko, s.one ? long : Infinity), Fp = [1, -1].map((d) => field(P, 0, 1, 2, [cr - w, cr + w, from, to], d > 0).F), lacks = () => {
      const on = laid(), [a, b] = [1, -1].map((d, j) => { const F = Fp[j], need = []; field(on, 0, 1, 2, [-w, w, from - u, to - u], d > 0).each((v, a, b, i) => { const g = d * (F[i] - co); if (g === g && d * v > 0.2 * h.o) need.push(g + 2 * s.fine - d * v); }); return most(need); });
      mid = a === undefined || b === undefined ? (a ?? 0) - (b ?? 0) : (a - b) / 2; return a + b > 0;
    };
    if (lacks() && ko < end) {
      let lo = ko, hi = end, bestMid = mid, bestU = u, found = false;
      for (let it = 0; it < 7 && hi / lo > 1.02; it++) {
        ko = Math.sqrt(lo * hi); if (s.one) { kr = k = ko; u = rests(); }
        if (lacks()) lo = ko; else { hi = ko; bestMid = mid; bestU = u; found = true; }
      }
      ko = hi; if (s.one) { kr = k = ko; u = found ? bestU : rests(); }
      if (found) mid = bestMid; else lacks();
    }
  }
  
  return { at: [cr - h.c[0] * kr, u, co + mid - h.c[1] * ko], by: [kr, k, ko], hangs: least && !!s.hangs && !s.under && (wh[1] - wl[1]) * k > 2 * room };
}

function shod(B, W, s) {
  const [bl, bh] = bounds(B), [wl, wh] = bounds(W); if (!(bh[0] > bl[0])) return { at: [0, -wl[1], 0] };
  const k = Math.max(1, ...[0, 2].map((i) => (1.06 * (bh[i] - bl[i])) / (wh[i] - wl[i])));
  return { at: [(bl[0] + bh[0] - (wl[0] + wh[0]) * k) / 2, bl[1] - wl[1] * k, (bl[2] + bh[2] - (wl[2] + wh[2]) * k) / 2], by: [k, k, k] };
}






const AHEAD = [NONE, ABOUT, [[0, 0, -1], [0, 1, 0], [1, 0, 0]], [[0, 0, 1], [0, 1, 0], [-1, 0, 0]]], OVER = [[1, 0, 0], [0, -1, 0], [0, 0, -1]];
function fist(W, s) {
  const [l0, h0] = bounds(W), [r, u, o] = h0.map((v, k) => v - l0[k]), mid = h0.map((v, k) => (v + l0[k]) / 2), longest = Math.max(r, u, o), V = spread(W), under = (V, q) => fore(V, s, q) ?? (s.both ? [-s.wide, 0, 0] : null);
  
  if (s.at) { const q = s.at, b = reach(); each(V, (x, y, z) => { if (Math.max(Math.abs(y - q[1]), Math.abs(z - q[2])) <= s.wide / 2) widen(b, x, 0); }); return { pre: NONE, is: "handle", q, th: b[1] > b[0] ? (b[1] - b[0]) / 2 : 0.02, as: NONE, two: under(V, q) }; }
  const handled = (ways) => { let best = null; for (const pre of ways) { const h = hangs(pre === NONE ? V : turned(V, pre), s, pre === NONE); if (h !== null && (pre === NONE || (h[4] >= 0.1 && h[5] >= 1.4 * s.wide)) && (best === null || h[4] > best.q[4] + 0.1)) best = { pre, is: "handle", q: h, th: h[3], as: NONE }; } if (best !== null) best.two = under(best.pre === NONE ? V : turned(V, best.pre), best.q); return best; }, handle = handled(AHEAD);
  if (handle !== null) return handle;
  
  const plate = o < 0.4 * Math.min(r, u) && Math.min(r, u) > 5 * s.wide && Math.min(r, u) > 0.4 * Math.max(r, u), loop = plate ? null : looped(V, s); if (loop !== null) return { pre: NONE, is: "hang", q: loop.q, th: loop.th, as: NONE, long: u };
  
  const stout = plate || longest < 1.6 * (r + u + o - longest - Math.min(r, u, o)), ways = stout ? [[NONE, u], [FORTH, o], [SIDE, r]].filter(([, l]) => l > 4 * s.wide).map(([w]) => w) : [longest === o ? FORTH : longest === r ? SIDE : NONE], read = ways.map((w) => [w, ...ends(turned(V, w), s)]), bar = stout ? read.find(([, a, b]) => Math.max(a.fits, b.fits) >= 0.8 && Math.abs(a.fits - b.fits) >= 0.35) : read[0];
  if (bar === undefined && plate) return { pre: NONE, is: "plate", q: [mid[0], mid[1], l0[2]], th: 0.02, as: NONE };
  if (bar === undefined) return { pre: NONE, is: "lump", q: mid, th: Math.min(r, o) / 2, as: NONE, long: longest };
  const [as, foot, head] = bar, over = head.fits - foot.fits >= 0.35 && (stout || as !== NONE || foot.flat >= 0.5), pre = !over ? NONE : as === NONE ? OVER : ABOUT,  tips = stout || (over ? foot : head).fits < 0.5;
  
  const heels = over && as !== NONE ? handled(AHEAD.map((a) => times(a, OVER))) : null; if (heels !== null) return heels;
  const f = along(pre === NONE ? V : turned(V, pre), s, as);
  
  if (f.bow && as === NONE && pre === NONE) { const x = f.q[0] - mid[0], z = f.q[2] - mid[2], bows = Math.abs(x) > Math.abs(z) ? (x > 0 ? AHEAD[2] : AHEAD[3]) : z < 0 ? ABOUT : NONE; if (bows !== NONE) return { pre: bows, ...along(turned(V, bows), s, as) }; }
  return { pre, tips, ...f };
}

function fore(V, s, q) {
  const [lo, hi] = bounds(V), front = hi[2] - q[2], from = 0.1 * s.tall, to = Math.min(0.24 * s.tall, front - s.wide / 2); if (!(hi[2] - lo[2] > 0.26 * s.tall && to > from)) return null;
  const n = 24, d = front / n, low = new Array(n).fill(Infinity), high = new Array(n).fill(-Infinity); 
  for (let i = 0; i + 8 < V.length; i += 9) for (let e = 0; e < 3; e++) { const a = i + 3 * e, c = i + 3 * ((e + 1) % 3), za = (V[a + 2] - q[2]) / d - 0.5, zc = (V[c + 2] - q[2]) / d - 0.5; for (let k = Math.max(0, Math.ceil(Math.min(za, zc))); k < n && k <= Math.max(za, zc); k++) { const t = za === zc ? 0 : (k - za) / (zc - za), y = V[a + 1] + (V[c + 1] - V[a + 1]) * t; if (y < low[k]) low[k] = y; if (y > high[k]) high[k] = y; } }
  const under = median(low.filter((v) => v < Infinity)); let best = null;
  for (let k = 0; k < n; k++) { const z = (k + 0.5) * d, deep = high[k] - low[k]; if (z < from || z > to || !(deep >= 0)) continue; const bad = Math.abs(z - 0.145 * s.tall) + 3 * Math.max(0, under - low[k]) + 2 * Math.max(0, 0.5 * s.wide - deep); if (best === null || bad < best[0]) best = [bad, low[k] + Math.min(deep / 2, 0.3 * s.wide) - q[1], z]; }
  return best === null ? null : [best[1], best[2], q[2] - lo[2]];
}




function looped(V, s) {
  const [lo, hi] = bounds(V), u = hi[1] - lo[1], w = s.wide; if (!(w > 0 && u > 2 * w) || span(reached(level(V, -Infinity, lo[1] + Math.min(1.5 * w, 0.3 * u)))) <= 0.75 * w) return null;
  const n = 32, d = Math.min(3 * w, 0.5 * u) / n, finger = 0.15 * w;
  for (const k of [0, 2]) {
    const slabs = Array.from({ length: n }, () => []), thin = slabs.map(reach);
    for (let i = 0; i < V.length; i += 3) { const j = Math.floor((hi[1] - V[i + 1]) / d); if (j >= n) continue; slabs[j].push(V[i + k]); widen(thin[j], V[i + 2 - k], 0); }
    const runs = slabs.map((L) => { const R = []; for (const v of sorted(L)) { const run = R.at(-1); if (run === undefined || v - run[1] > finger) R.push([v, v]); else run[1] = v; } return R; });
    let j = 0; while (j < n && runs[j].length === 0) j++; if (j === n || runs[j].length !== 1) continue;
    const top = j; while (j < n && runs[j].length <= 1) j++;
    const from = j; let gap = null; while (j < n && runs[j].length === 2) { const g = [runs[j][0][1], runs[j][1][0]]; if (gap === null || g[1] - g[0] > gap[1] - gap[0]) gap = g; j++; }
    if (j - from < 2) continue; const c = (gap[0] + gap[1]) / 2; let closes = false; for (; j < n && !closes; j++) closes = runs[j].some((run) => run[0] <= c && run[1] >= c); if (!closes) continue;
    const near = thin.slice(top, from + 2), a = Math.min(...near.map((t) => t[0])), b = Math.max(...near.map((t) => t[1])); if (b - a > 0.6 * w) continue;
    const y = hi[1] - ((top + from) * d) / 2, m = (a + b) / 2; return { q: k === 0 ? [c, y, m] : [m, y, c], th: Math.max(((from - top) * d) / 2, (b - a) / 2, 0.004) };
  }
  return null;
}

function ends(Q, s) {
  const [lo, hi] = bounds(Q), w = s.wide, to = (x) => Math.min(1, Math.max(0, x)), K = 5;
  return [lo[1], hi[1]].map((end) => {
    const B = Array.from({ length: K }, reach), all = reach(); each(Q, (x, y, z) => { const far = Math.abs(y - end) / w, b = B[Math.floor((far - 0.25) / 0.45)]; if (far < 0.7) widen(all, x, z); if (b) widen(b, x, z); });
    const is = B.filter((b) => b[1] >= b[0]).map((b) => { const x = b[1] - b[0], z = b[3] - b[2], t = Math.max(x, z), round = to((Math.min(x, z) / t - 0.25) / 0.25); return [to(Math.min(t / w - 0.2, (1.75 - t / w) * 0.4) * 5) * round, t <= 1.75 * w ? 1 - round : 0]; }), mean = (k) => (is.length === 0 ? 0 : is.reduce((a, b) => a + b[k], 0) / is.length);
    return { fits: span(all) > 2.5 * w ? 0 : mean(0), flat: mean(1) };
  });
}

function along(V, s, as) {
  const Q = turned(V, as), [lo, hi] = bounds(Q), long = hi[1] - lo[1], halfway = (lo[1] + hi[1]) / 2;
  
  
  const thin = (y) => {
    const I = [[-Infinity, Infinity], [-Infinity, Infinity]], there = (f) => each(Q, (a, v, b) => { if (Math.abs(v - y) <= s.wide && a >= I[0][0] && a <= I[0][1] && b >= I[1][0] && b <= I[1][1]) f(a, b); });
    const box = () => { const b = reach(); there((x, z) => widen(b, x, z)); return b; };
    let B = box(), parted = false;
    for (const k of [0, 1]) {
      const from = B[2 * k], d = (B[2 * k + 1] - from) / N; if (!(N * d > s.wide)) continue;
      const has = new Uint8Array(N), runs = [[0, 0]]; there((a, b) => { has[Math.min(N - 1, Math.floor(((k === 0 ? a : b) - from) / d))] = 1; }); for (let c = 1; c < N; c++) if (has[c] === 1) { const run = runs.at(-1); if ((c - run[1] - 1) * d > s.wide) runs.push([c, c]); else run[1] = c; }
      if (runs.length === 1) continue; parted = true; let best = null; for (const [a, b] of runs) { I[k] = [from + (a - 0.5) * d, from + (b + 1.5) * d]; const one = box(); if (best === null || span(one) > span(best[1])) best = [I[k], one]; } [I[k], B] = best;
    }
    return { c: [(B[0] + B[1]) / 2, (B[2] + B[3]) / 2], thick: span(B), least: Math.min(B[1] - B[0], B[3] - B[2]), parted };
  };
  
  const foot = lo[1] + Math.min(1.5 * s.wide, long / 2), low = thin(foot).thick, my = lo[1] + 0.45 * long, mid = thin(my), bow = thin(halfway).parted, shaft = bow || (long > 0.7 * s.tall && mid.thick <= 1.6 * low && mid.least > 0.4 * mid.thick); let y = bow ? halfway : shaft ? my : foot, two = null;
  
  if (s.both && !bow) { let far = shaft ? 0.14 * s.tall : 0; while (far < 0.14 * s.tall && foot + far + s.wide < hi[1] && thin(foot + far + s.wide / 2).thick <= 1.6 * low) far += s.wide / 2; if (!shaft) y += far; two = [-Math.max(far, s.wide), 0, 0]; }
  
  const g = thin(y), p = [g.c[0], y, g.c[1]], outs = [hi[0] - p[0], p[0] - lo[0], hi[2] - p[2], p[2] - lo[2]], ahead = [[1, 0], [-1, 0], [0, 1], [0, -1]][outs.indexOf(Math.max(...outs))];
  return { is: shaft ? "shaft" : "end", bow, two, ahead, q: [0, 1, 2].map((j) => as[0][j] * p[0] + as[1][j] * p[1] + as[2][j] * p[2]), th: g.least / 2, as, long, flat: hi[0] - lo[0] > hi[2] - lo[2] };
}




function hangs(V, s, told) {
  const [lo, hi] = bounds(V), u = hi[1] - lo[1], o = hi[2] - lo[2]; if (!(o >= 0.7 * u && o >= 2 * s.wide && o > 0 && o < Infinity)) return null;
  const n = Math.min(64, Math.ceil((2 * o) / s.wide)), d = o / n, R = Math.ceil((3.5 * s.wide) / d), low = new Array(n).fill(Infinity), high = new Array(n).fill(-Infinity), bin = (z) => Math.min(n - 1, Math.floor((z - lo[2]) / d));
  each(V, (x, y, z) => { const k = bin(z); low[k] = Math.min(low[k], y); high[k] = Math.max(high[k], y); });
  const top = (L, a, b) => L.slice(Math.max(0, a), b).reduce((x, v) => (Math.abs(v) < Infinity && v > x ? v : x), -Infinity), least = Math.max(0.2 * u, 0.5 * s.wide);
  const deep = low.map((v, k) => { if (v === Infinity || k >= 0.7 * n) return 0; const ahead = top(low, k + 1, k + R + 1), by = Math.min(ahead, k < R ? ahead : top(low, k - R, k)) - v; return by >= least ? by : 0; }), near = 0.45 * Math.max(...deep);
  for (let k = 0; k < n; k++) {
    if (deep[k] === 0 || deep[k] < near) continue; let e = k; while (e + 1 < n && deep[e + 1] !== 0 && deep[e + 1] >= near) e++;
    const over = top(low, e + 1, e + 3), foot = Math.min(...low.slice(k, e + 1)), by = over - foot, y = Math.max((over + foot) / 2, over - 1.25 * s.wide), there = (f) => each(V, (x, v, z) => { const q = bin(z); if (q >= k && q <= e && Math.abs(v - y) <= s.wide / 2) f(x, z); });
    const at = reach(); let whole = false; there((x, z) => widen(at, x, z)); const [a, b, z0, z1] = at; there((x) => { whole ||= Math.abs(x - (a + b) / 2) <= (b - a) / 6; }); const rise = Math.max(...high.slice(k, e + 1)) - Math.max(top(high, k - R, k), top(high, e + 1, e + R + 1));
    if ((k === 0 ? o < (told ? 4.2 : 3.2) * Math.max(...deep.slice(0, e + 1)) : top(low, k - R, k) - foot >= least) && by <= 6.5 * s.wide && z1 - z0 <= 2.5 * s.wide && b - a <= 2.5 * s.wide && rise < by / 2 && whole) return [(a + b) / 2, y, (z0 + z1) / 2, (b - a) / 2, (lo[2] + hi[2] - z0 - z1) / o, by];
    k = e;
  }
  const front = median(low.slice(n >> 1).filter((v) => v < Infinity)), stock = front - Math.max(least, (front - Math.min(...low)) / 2); let e = 0; while (e < n && low[e] <= stock) e++;
  if (o < 1.6 * u || e * d <= Math.max(2.5 * s.wide, 0.2 * o) || e * d >= 0.6 * o) return null; const z = lo[2] + e * d + s.wide, at = reach();
  each(V, (x, y, w) => { if (Math.abs(w - z) <= s.wide / 2) widen(at, x, y); });
  return [(at[0] + at[1]) / 2, (at[2] + at[3]) / 2, z, Math.min(at[1] - at[0], at[3] - at[2]) / 2, (lo[2] + hi[2] - 2 * z) / o, front - Math.min(...low)];
}
function held(B, W, s) {
  const f = fist(W, s), p = s.palm;
  if (f.is === "plate") { const as = [[0, 0, -p], [p, 0, 0], [0, -1, 0]], [lo, hi] = bounds(turned(W, as)); return { f, at: [p > 0 ? -s.wide / 2 - hi[0] : s.wide / 2 - lo[0], -(lo[1] + hi[1]) / 2, -(lo[2] + hi[2]) / 2], as }; }
  
  const A = f.is === "hang" ? FORTH : f.as, as = times(A, f.pre), [lo, hi] = bounds(turned(W, as));
  return { f, at: A.map((row, i) => (f.is === "lump" && i === 0 ? (p * (hi[0] - lo[0])) / 2 : 0) - dot(row, f.q)), as };
}


function grip(W, s, turn, f) {
  
  const T0 = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]]; let kind = "up", as = T0, roll = null;
  
  const down = f.tips ? 24 : 0;
  if (f.is === "plate") { kind = "out"; as = [[0, 0, 1], [0, 1, 0], [1, 0, 0]]; }
  else if (f.is === "lump") { if (f.long > 2.8 * s.wide) kind = "palm"; }
  else if (f.is === "hang") kind = "hangs";
  else if (f.as === FORTH && !s.both) { kind = "as"; if (f.is === "end" && f.long > 0.28 * s.tall) roll = [f.flat ? 90 : 0, down]; }
  else if (f.is !== "handle") {
    as = times(T0, f.as);
    
    if (s.both) { roll = [0, 1]; const [a, b] = f.ahead, [x, , z] = as, by = (p, q) => x.map((v, i) => p * v + q * z[i]); as = [by(b, a), as[1], by(-a, b)]; }
    
    else if (f.is === "end" && f.long > 0.28 * s.tall) { kind = "as"; roll = [f.flat ? 90 : 0, down]; as = [as[0], as[2].map((v) => -v), as[1]]; }
  }
  const at = as.map((row) => dot(row, f.q)); if (f.pre !== NONE) as = times(as, f.pre); const [lo, hi] = bounds(turned(W, as)).map((b) => b.map((v, k) => v - at[k]));
  
  if (f.is === "handle") { lo[2] = Math.max(lo[2], lo[0]); hi[2] = Math.min(hi[2], hi[0]); } if (f.bow) lo[1] = Math.max(lo[1], -4 * s.wide);
  
  return { kind, roll, lo, hi, r: Math.min(0.05, Math.max(0.008, f.th)), told: times(times(as, AWAY), turn), off: at.map((v) => -v), two: f.two ?? null };
}



const HAND = [0.034, 0.076, 0.18];
function gloved(B, W, s) {
  const [thick, breadth, long] = HAND.map((v) => v * s.glove);
  const [l0, h0] = bounds(W), d0 = h0.map((v, k) => v - l0[k]), most1 = Math.max(...d0), as0 = most1 === d0[1] ? [[1, 0, 0], [0, 0, -1], [0, 1, 0]] : most1 === d0[2] ? NONE : [[0, 0, -1], [0, 1, 0], [1, 0, 0]], Q = turned(spread(W), as0), [lo, hi] = bounds(Q), o = hi[2] - lo[2];
  
  const K = 24, S = Array.from({ length: K }, reach); each(Q, (x, y, z) => { const b = S[Math.min(K - 1, Math.max(0, Math.floor(((z - lo[2]) / o) * K)))]; if (b) widen(b, x, y); });
  const is = S.filter((b) => b[1] >= b[0]), side = [0, 1, 2, 3].map((k) => median(is.map((b) => b[k]))), mid = [(side[0] + side[1]) / 2, (side[2] + side[3]) / 2], size = [0, 2].map((k) => sorted(is.map((b) => b[k + 1] - b[k]))[Math.floor(0.7 * is.length)] ?? 1), wide = size[1] > size[0] ? 1 : 0, out = [side[2 * wide] - Math.min(...is.map((b) => b[2 * wide])), Math.max(...is.map((b) => b[2 * wide + 1])) - side[2 * wide + 1]], up = out[0] > out[1] + 0.1 * size[wide] ? -1 : 1;
  const to = wide === 1 ? [[up, 0, 0], [0, up, 0], [0, 0, 1]] : [[0, -up, 0], [up, 0, 0], [0, 0, 1]], as = times(to, as0), k = Math.max(1, (1.04 * thick) / size[1 - wide], (1.04 * breadth) / size[wide]), c = to.map((row) => row[0] * mid[0] + row[1] * mid[1]);
  
  return { at: [-c[0] * k, -c[1] * k, Math.min(long - hi[2] * k, -long / 3 - lo[2] * k)], by: [k, k, k], as };
}
const WAYS = { over, onto, against, round, shod, held, gloved };



function part(B, s) {
  const r = cross(s.out, s.up), u = s.up, f = s.out, O = s.o, S = s.segs, lo = s.lo, hi = s.hi, own = S ? new Uint8Array(S.length / 6) : null; if (S) for (const b of s.mine) if (b >= 0) own[b] = 1; let out = new Float32Array(1024), n = 0;
  const along = (a, x, y, z) => (x - O[0]) * a[0] + (y - O[1]) * a[1] + (z - O[2]) * a[2];
  const nearest = (x, y, z) => { let best = Infinity, b = -1; for (let i = 0; i < S.length; i += 6) { const ax = S[i + 3] - S[i], ay = S[i + 4] - S[i + 1], az = S[i + 5] - S[i + 2], t = Math.min(1, Math.max(0, ((x - S[i]) * ax + (y - S[i + 1]) * ay + (z - S[i + 2]) * az) / (ax * ax + ay * ay + az * az || 1))), dx = x - S[i] - t * ax, dy = y - S[i + 1] - t * ay, dz = z - S[i + 2] - t * az, d = dx * dx + dy * dy + dz * dz; if (d < best) { best = d; b = i / 6; } } return b; };
  
  const [near, far] = bounds(B), most = Math.max(s.fine * 16, Math.max(0, ...far.map((v, k) => v - near[k])) / 64) || s.fine * 16, wide = most * most, widest = 4096 * most * 4096 * most, todo = []; let T = B, i = 0;
  for (let at = 0; at + 8 < B.length || todo.length; ) {
    if (todo.length) { T = todo.pop(); i = 0; } else { T = B; i = at; at += 9; }
    const ax = T[i], ay = T[i + 1], az = T[i + 2], bx = T[i + 3], by = T[i + 4], bz = T[i + 5], cx = T[i + 6], cy = T[i + 7], cz = T[i + 8], px = bx - ax, py = by - ay, pz = bz - az, qx = cx - ax, qy = cy - ay, qz = cz - az, vx = cx - bx, vy = cy - by, vz = cz - bz, e = Math.max(px * px + py * py + pz * pz, qx * qx + qy * qy + qz * qz, vx * vx + vy * vy + vz * vz);
    if (e > wide && e < widest) { const a = [ax, ay, az], b = [bx, by, bz], c = [cx, cy, cz], h = (a, b) => a.map((v, k) => (v + b[k]) / 2), ab = h(a, b), bc = h(b, c), ca = h(c, a); for (const t of [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]]) todo.push(t.flat()); continue; }
    const x = (ax + bx + cx) / 3, y = (ay + by + cy) / 3, z = (az + bz + cz) / 3;
    if (lo) { const a = along(r, x, y, z), b = along(u, x, y, z), c = along(f, x, y, z); if (a < lo[0] || a > hi[0] || b < lo[1] || b > hi[1] || c < lo[2] || c > hi[2]) continue; }
    if ((S && own[nearest(x, y, z)] !== 1) || s.spare?.some((b) => x > b[0][0] && x < b[1][0] && y > b[0][1] && y < b[1][1] && z > b[0][2] && z < b[1][2])) continue;
    if (n + 9 > out.length) { const more = new Float32Array(2 * out.length); more.set(out); out = more; }
    for (let k = i; k < i + 9; k += 3) for (const a of [r, u, f]) out[n++] = along(a, T[k], T[k + 1], T[k + 2]);
  }
  return out.slice(0, n);
}


function measured(B, s) {
  if (!s.sized || B.length === 0) return s;
  const [lo, hi] = bounds(B), tall = hi[1] - lo[1], over = s.way === "over", up = s.way === "onto", b = reached(level(B, over || up ? hi[1] - tall * (over ? 0.4 : 0.2) : -Infinity, Infinity));
  const wide = b[1] - b[0], u = over ? hi[1] - 0.4 * tall : up ? hi[1] : s.skin ? lo[1] + 0.55 * tall : (lo[1] + hi[1]) / 2, at = [(b[0] + b[1]) / 2, u, over || up ? (b[2] + b[3]) / 2 : 0], r = cross(s.out, s.up);
  for (let i = 0; i < B.length; i++) B[i] -= at[i % 3];
  return { ...s, o: s.o.map((v, i) => v + r[i] * at[0] + s.up[i] * at[1] + s.out[i] * at[2]), under: s.under && hi[1] - u - 0.27 * tall, scale: (s.by === "wide" ? wide : tall) / s.sized, fine: Math.max(wide, tall) / 40, wide: 0.3 * wide, low: lo[1] - u, high: hi[1] - u };
}

const BOX = [0, 1, 3, 0, 3, 2, 4, 7, 5, 4, 6, 7, 0, 5, 1, 0, 4, 5, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3].flatMap((i) => [(i & 1) - 0.5, ((i >> 1) & 1) - 0.5, (i >> 2) - 0.5]);
const longOf = (T) => { let n = T[0].length; for (let k = 1; k < T.length; k += 2) n += longOf(T[k]) * (T[k + 1].length / 7); return n; };
function lays(T, sx, sy, sz, out, o) {
  const put = (V, [X, Y, Z, turn, kx, ky, kz]) => { const s = Math.sin(turn), w = Math.cos(turn); for (let i = 0; i < V.length; i += 3, o += 3) { const x = V[i] * kx, z = V[i + 2] * kz; out[o] = (X + w * x + s * z) * sx; out[o + 1] = (Y + V[i + 1] * ky) * sy; out[o + 2] = (Z - s * x + w * z) * sz; } };
  put(T[0], [0, 0, 0, 0, 1, 1, 1]);
  for (let k = 1; k < T.length; k += 2) { const C = T[k + 1], one = new Float32Array(longOf(T[k])); lays(T[k], 1, 1, 1, one, 0); for (let c = 0; c < C.length; c += 7) put(one, C.slice(c, c + 7)); }
  return o;
}
function shaped({ trees, sizes, box }) {
  let long = 0, o = 0; for (const T of trees) if (T) long += longOf(T); if (long === 0 && box !== null) return Float32Array.from(BOX, (v, i) => v * box[i % 3]);
  const out = new Float32Array(long); trees.forEach((T, k) => { if (T) o = lays(T, ...sizes[k], out, o); }); return out;
}

function solid(B) {
  const rest = [], at = []; let size = 64, table = new Int32Array(0);
  for (let i = 0; i + 8 < B.length; i += 9) {
    if (!(B[i] === B[i + 3] && B[i] === B[i + 6] && B[i + 1] === B[i + 4] && B[i + 1] === B[i + 7] && B[i + 2] === B[i + 5] && B[i + 2] === B[i + 8])) { rest.push(i); continue; }
    
    const key = (j) => [Math.round(B[j] * 1e4), Math.round(B[j + 1] * 1e4), Math.round(B[j + 2] * 1e4)], hash = ([x, y, z]) => { const h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791); return (h ^ (h >>> 15)) & (size - 1); };
    if (2 * at.length >= table.length) { size = Math.max(64, 4 * at.length); let l = 64; while (l < size) l *= 2; size = l; table = new Int32Array(size).fill(-1); at.forEach((j, n) => { let h = hash(key(j)); while (table[h] >= 0) h = (h + 1) & (size - 1); table[h] = n; }); }
    const k = key(i); let h = hash(k); for (; table[h] >= 0; h = (h + 1) & (size - 1)) { const o = key(at[table[h]]); if (o[0] === k[0] && o[1] === k[1] && o[2] === k[2]) break; }
    if (table[h] < 0) { table[h] = at.length; at.push(i); } else at[table[h]] = i;
  }
  if (at.length < 2) return B;
  const near = []; for (let a = 0; a < at.length; a += Math.ceil(at.length / N)) { const i = at[a]; let d = Infinity; for (let b = 0; b < at.length; b++) { const j = at[b], x = B[j] - B[i], y = B[j + 1] - B[i + 1], z = B[j + 2] - B[i + 2], e = x * x + y * y + z * z; if (b !== a && e < d) d = e; } near.push(Math.sqrt(d)); }
  const c = median(near), out = new Float32Array(9 * rest.length + BOX.length * at.length); let o = 0;
  for (const i of rest) for (let k = 0; k < 9; k++) out[o++] = B[i + k];
  for (const i of at) for (let n = 0; n < BOX.length; n++) out[o++] = B[i + (n % 3)] + BOX[n] * c;
  return Object.assign(out, { cube: c });
}
const kept = new Map();
const answers = (e) => {
  const { id, key, gone, body, thing, part: said, turn } = e.data;
  for (const g of gone) kept.delete(g);
  
  if (!body && !kept.has(key)) return postMessage({ id, at: null, lost: true });
  const whole = body ? solid(shaped(body)) : kept.get(key); if (body && key !== "") kept.set(key, whole);
  
  const B = part(whole, said), m = measured(B, said), wide = B.length === 0 ? 0 : Math.max(...bounds(B).reduce((l, h) => h.map((v, k) => v - l[k]))) / 256, s = { ...m, fine: Math.max(wide, m.fine) }, c = whole.cube;
  s.foot = s.up[1] > 0.9 ? bounds(whole)[0][1] - s.o[1] : -Infinity;
  
  if (c && s.skull) s.skull = s.skull.map((v, k) => (k === 2 ? v : v + c));
  
  if (B.length === 0 && s.way !== "held" && s.way !== "gloved") return postMessage({ id, at: null });
  const r = cross(s.out, s.up);
  
  const M = turn.map((row, k) => row.map((v) => v * (k === 2 ? -s.scale : s.scale))), W = turned(shaped(thing), M); if (s.at) s.at = turned(s.at, M); const { at: a, by = [1, 1, 1], as = NONE, covers = 0, hangs = false, f } = WAYS[s.way](B, W, s);
  
  const base = [0, 1, 2].map((k) => [r[k], s.up[k], s.out[k]]);
  const at = base.map((row, k) => s.o[k] + dot(row, a)), all = at[0] + at[1] + at[2] + by[0] + by[1] + by[2];
  
  const laid = times(times(as, AWAY), turn), two = f?.two;
  postMessage({ id, at: all === all ? at : null, turn: times(base, laid), by: by.map((x) => x * s.scale), covers, hangs, other: two ? times([a.map((v, k) => [0, ...two][k] - v)], laid)[0] : null, grip: s.hand ? grip(W, s, turn, f) : null });
};

onmessage = (e) => { try { answers(e); } catch (x) { postMessage({ id: e.data.id, at: null, threw: true, why: `${x?.message ?? x}`.slice(0, 160) }); throw x; } };
