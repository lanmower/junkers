import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./marks.js";$run.rule=3;
import { clamp, BI, BONES, J0, MARK_ON, MARK_SIDES, v3, place, AXIS, MATTER } from "./person.js";



export function markSimple(p, closed, tol) {
  const n = p.length / 2; if (n < (closed ? 5 : 3) || !(tol > 0)) return p;
  const keep = new Uint8Array(n), far = (a, b) => { let m = -1, at = -1; const ax = p[a * 2], ay = p[a * 2 + 1], dx = p[b * 2] - ax, dy = p[b * 2 + 1] - ay, l2 = dx * dx + dy * dy || 1e-18;
    for (let i = a + 1; i < b; i++) { const t = clamp(((p[i * 2] - ax) * dx + (p[i * 2 + 1] - ay) * dy) / l2), ex = p[i * 2] - ax - dx * t, ey = p[i * 2 + 1] - ay - dy * t, d = ex * ex + ey * ey; if (d > m) { m = d; at = i; } } return [at, m]; };
  const walk = (a, b) => { const todo = [[a, b]]; while (todo.length) { const [i, j] = todo.pop(); if (j - i < 2) continue; const [at, d] = far(i, j); if (d > tol * tol) { keep[at] = 1; todo.push([i, at], [at, j]); } } };
  let mid = 0; if (closed) { let m = -1; for (let i = 1; i < n; i++) { const d = (p[i * 2] - p[0]) ** 2 + (p[i * 2 + 1] - p[1]) ** 2; if (d > m) { m = d; mid = i; } } }   
  keep[0] = 1; keep[n - 1] = 1; if (closed) { keep[mid] = 1; walk(0, mid); walk(mid, n - 1); } else walk(0, n - 1);
  const out = []; for (let i = 0; i < n; i++) if (keep[i]) out.push(p[i * 2], p[i * 2 + 1]); return out.length >= (closed ? 6 : 4) ? out : p;
}





export function markFill(runs) {
  const R = runs.map((r) => r.p).filter((p) => p.length >= 6), E = [], G = [], ys = [], T = [];
  const inRun = (p, x, y) => { let c = 0; for (let i = 0, n = p.length / 2; i < n; i++) { const j = (i + 1) % n, y0 = p[i * 2 + 1], y1 = p[j * 2 + 1]; if ((y0 <= y) !== (y1 <= y) && p[i * 2] + ((y - y0) * (p[j * 2] - p[i * 2])) / (y1 - y0) < x) c ^= 1; } return c === 1; };
  R.forEach((p, a) => {
    let depth = 0; R.forEach((q, b) => { if (b === a) return; for (let i = 0; i < p.length; i += 2) if (!inRun(q, p[i], p[i + 1])) return; depth++; });
    let area = 0; const n = p.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; area += p[i * 2] * p[j * 2 + 1] - p[j * 2] * p[i * 2 + 1]; }
    const back = (area > 0) !== (depth % 2 === 0);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; let x0 = p[i * 2], y0 = p[i * 2 + 1], x1 = p[j * 2], y1 = p[j * 2 + 1]; if (back) { const hx = x0, hy = y0; x0 = x1; y0 = y1; x1 = hx; y1 = hy; }
      ys.push(y0); if (x0 === x1 && y0 === y1) continue; G.push([x0, y0, x1, y1]); if (y0 !== y1) E.push(y0 < y1 ? [x0, y0, x1, y1, 1] : [x1, y1, x0, y0, -1]); }
  });
  
  for (let a = 0; a < E.length; a++) for (let b = a + 1; b < E.length; b++) { const e = E[a], f = E[b]; if (e[3] <= f[1] || f[3] <= e[1] || Math.max(e[0], e[2]) < Math.min(f[0], f[2]) || Math.max(f[0], f[2]) < Math.min(e[0], e[2])) continue;
    const d = (e[2] - e[0]) * (f[3] - f[1]) - (e[3] - e[1]) * (f[2] - f[0]); if (Math.abs(d) < 1e-18) continue; const t = ((f[0] - e[0]) * (f[3] - f[1]) - (f[1] - e[1]) * (f[2] - f[0])) / d, s = ((f[0] - e[0]) * (e[3] - e[1]) - (f[1] - e[1]) * (e[2] - e[0])) / d;
    if (t > 1e-9 && t < 1 - 1e-9 && s > 1e-9 && s < 1 - 1e-9) ys.push(e[1] + t * (e[3] - e[1])); }
  ys.sort((a, b) => a - b);
  
  
  const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), same = (a, b) => Math.abs(a - b) < 1e-9;
  const shut = (q) => { const p = [], add = (v) => { const n = p.length; if (!n || !same(p[n - 2], v[0]) || !same(p[n - 1], v[1])) p.push(v[0], v[1]); };
    for (const v of q.R) add(v); for (let i = q.L.length - 1; i >= 0; i--) add(q.L[i]);
    if (p.length >= 4 && same(p[0], p[p.length - 2]) && same(p[1], p[p.length - 1])) p.length -= 2; if (p.length < 6) return;
    T.push({ ...boxed(p), y0: q.L[0][1], y1: q.y }); };
  let live = [];
  for (let k = 0; k + 1 < ys.length; k++) {
    const ya = ys[k], yb = ys[k + 1], act = [], next = []; if (yb - ya < 1e-7) continue;
    for (const e of E) if (e[1] <= ya + 1e-12 && e[3] >= yb - 1e-12) { const s = (e[2] - e[0]) / (e[3] - e[1]); act.push([e[0] + (ya - e[1]) * s, e[0] + (yb - e[1]) * s, e[4]]); }
    act.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
    let w = 0, from = null; for (const a of act) { const was = w; w += a[2]; if (was === 0 && w !== 0) from = a; else if (was !== 0 && w === 0 && from) {
      const bl = [from[0], ya], br = [a[0], ya], tr = [a[1], yb], tl = [from[1], yb]; let q = null;
      for (const o of live) { const n = o.R.length, m = o.L.length; if (o.taken || br[0] - bl[0] < 1e-9 || !same(o.y, ya) || !same(o.L[m - 1][0], bl[0]) || !same(o.R[n - 1][0], br[0])) continue;
        const r = turn(o.R[n - 2], o.R[n - 1], tr), l = turn(tl, o.L[m - 1], o.L[m - 2]); if (r < -1e-13 || l < -1e-13) continue;
        if (r < 1e-13) o.R[n - 1] = tr; else o.R.push(tr); if (l < 1e-13) o.L[m - 1] = tl; else o.L.push(tl); o.y = yb; q = o; break; }
      if (!q) q = { L: [bl, tl], R: [br, tr], y: yb }; q.taken = true; next.push(q); from = null; } }
    for (const o of live) if (!o.taken) shut(o); for (const o of next) o.taken = false; live = next;
  }
  for (const o of live) shut(o);
  return { pieces: T, E, G };
}
function markInside(E, x, y) { let w = 0; for (const e of E) if (e[1] <= y && y < e[3] && e[0] + ((y - e[1]) * (e[2] - e[0])) / (e[3] - e[1]) < x) w += e[4]; return w !== 0; }

export function markCovers(E, x, y, s) { let k = 0; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (markInside(E, x + ((a + 0.5) / 4 - 0.5) * s, y + ((b + 0.5) / 4 - 0.5) * s)) k++; return k / 16; }


export function markAlong(runs, x, y, s, dash) {
  const h = s / 2, P = dash ? dash[0] + dash[1] : 0, drawn = (a) => (dash ? Math.floor(a / P) * dash[0] + Math.min(a % P, dash[0]) : a); let sum = 0;
  for (const run of runs) { const p = run.p, n = p.length / 2, m = run.closed ? n : n - 1; let went = 0;
    for (let i = 0; i < m; i++) { const j = (i + 1) % n, ax = p[i * 2], ay = p[i * 2 + 1], dx = p[j * 2] - ax, dy = p[j * 2 + 1] - ay, l = Math.hypot(dx, dy); let t0 = 0, t1 = 1;
      for (const [d, o] of [[dx, ax - x], [dy, ay - y]]) { if (Math.abs(d) < 1e-12) { if (Math.abs(o) > h) t1 = -1; continue; } const a = (-h - o) / d, b = (h - o) / d; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); }
      if (t1 > t0) sum += drawn(went + t1 * l) - drawn(went + t0 * l); went += l; } }
  return sum;
}

export function markThick(runs) { let room = 0, far = 0; for (const { p } of runs) { let a = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length; a += p[i] * p[j + 1] - p[j] * p[i + 1]; for (let k = 0; k < i; k += 2) far = Math.max(far, Math.hypot(p[i] - p[k], p[i + 1] - p[k + 1])); } room += Math.abs(a) / 2; } return far > 0 ? room / far : 0; }

export const markTakes = (own, mark, share, along, most) => (share >= most / 2 ? mark : own);






function markLine(runs, w, dash, round) {
  const out = [], h = w / 2; round = round && !dash && h >= 0.0008;
  const piece = (p) => void out.push(boxed(p));
  const step = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0); if (l < 1e-6) return; const nx = (-(y1 - y0) / l) * h, ny = ((x1 - x0) / l) * h; piece([x0 - nx, y0 - ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny, x0 + nx, y0 + ny]); };
   const dot = (x, y, ux = 1, uy = 0) => { const p = []; for (let k = 0; k < 8; k++) { const c = h * Math.cos((k * Math.PI) / 4), s = h * Math.sin((k * Math.PI) / 4); p.push(x + c * ux - s * uy, y + c * uy + s * ux); } piece(p); };
  for (const r of runs) {
    const p = r.p, n = p.length / 2, m = r.closed ? n : n - 1; let on = true, left = dash ? dash[0] : Infinity, px = 0, py = 0, went = 0, first = true;
    const ways = []; for (let i = 0; i < m; i++) { const j = (i + 1) % n, dx = p[j * 2] - p[i * 2], dy = p[j * 2 + 1] - p[i * 2 + 1], l = Math.hypot(dx, dy); ways.push(l < 1e-6 ? null : [dx / l, dy / l]); }
    const way = (i, s) => { for (let k = 1; k <= m; k++) { const q = i + s * k; if (!r.closed && (q < 0 || q >= m)) return null; const d = ways[((q % m) + m) % m]; if (d) return d; } return null; };
    const past = (a, b) => { if (!a || !b) return 0; const c = a[0] * b[0] + a[1] * b[1]; return round && c < 0.975 ? 0 : h * Math.min(1, Math.sqrt(Math.max(0, 1 - c) / (1 + c + 1e-9))); };   
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % n, x1 = p[j * 2], y1 = p[j * 2 + 1]; let x0 = p[i * 2], y0 = p[i * 2 + 1], l = Math.hypot(x1 - x0, y1 - y0); if (l < 1e-6) continue; const ux = (x1 - x0) / l, uy = (y1 - y0) / l; went += l;
      
      if (round && (first ? !r.closed : px * ux + py * uy < 0.975)) dot(x0, y0, ux, uy);
      const e0 = past(way(i, -1), ways[i]), e1 = past(ways[i], way(i, 1)); let head = true; if (!dash) { step(x0 - ux * e0, y0 - uy * e0, x1 + ux * e1, y1 + uy * e1); l = 0; }
      while (l > 1e-6) { const d = Math.min(l, left), xe = x0 + ux * d, ye = y0 + uy * d, a = head ? e0 : 0, b = d >= l - 1e-9 ? e1 : 0; if (on) step(x0 - ux * a, y0 - uy * a, xe + ux * b, ye + uy * b); head = false; x0 = xe; y0 = ye; l -= d; left -= d; if (left <= 1e-9) { on = !on; left = dash[on ? 0 : 1]; } }
      if (first) { first = false; r.ux = ux; r.uy = uy; } px = ux; py = uy;
      if (round && i === m - 1) { if (!r.closed || r.ux * ux + r.uy * uy < 0.975) dot(x1, y1, ux, uy); }
    }
    if (went < 1e-6 && h >= 0.0008) dot(p[0], p[1]);
  }
  return out;
}





function side(p, ax, ay, bx, by, keep) { const out = [], dx = bx - ax, dy = by - ay; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, da = (dx * (p[i + 1] - ay) - dy * (p[i] - ax)) * keep, db = (dx * (p[j + 1] - ay) - dy * (p[j] - ax)) * keep; if (da >= 0) out.push(p[i], p[i + 1]); if ((da > 0 && db < 0) || (da < 0 && db > 0)) { const k = da / (da - db); out.push(p[i] + (p[j] - p[i]) * k, p[i + 1] + (p[j + 1] - p[i + 1]) * k); } } return out; }
const turns = (p) => { let a = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length; a += p[i] * p[j + 1] - p[j] * p[i + 1]; } return a; };
function boxed(p) { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); } return { p, x0, x1, y0, y1 }; }
function markMeets(p, q) {
  for (const [a, b] of [[p, q], [q, p]]) { const s = turns(a) < 0 ? -1 : 1;
    for (let i = 0; i < a.length; i += 2) { const j = (i + 2) % a.length, nx = (a[j + 1] - a[i + 1]) * s, ny = (a[i] - a[j]) * s, len = Math.hypot(nx, ny); if (!(len > 0)) continue; let least = Infinity; for (let k = 0; k < b.length; k += 2) least = Math.min(least, (b[k] - a[i]) * nx + (b[k + 1] - a[i + 1]) * ny); if (least > -2e-5 * len) return false; } }
  return true;
}
function markLess(piece, cut, out) {
  const s = turns(cut) < 0 ? -1 : 1; let rest = piece;
  for (let i = 0; i < cut.length && rest.length >= 6; i += 2) { const j = (i + 2) % cut.length, part = side(rest, cut[i], cut[i + 1], cut[j], cut[j + 1], -s); if (part.length >= 6 && Math.abs(turns(part)) > 2e-10) out.push(boxed(part)); rest = side(rest, cut[i], cut[i + 1], cut[j], cut[j + 1], s); }
}
export function markSeen(shapes) {
  const all = [];
  for (const S of shapes) for (const [pieces, tone] of [[S.fill ? markFill(S.runs).pieces : [], S.fill], [S.line ? markLine(S.runs, S.width, S.dash, !S.flat) : [], S.line]]) {
    if (!pieces.length) continue;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const c of pieces) { x0 = Math.min(x0, c.x0); x1 = Math.max(x1, c.x1); y0 = Math.min(y0, c.y0); y1 = Math.max(y1, c.y1); }
    const said = String(tone); for (const g of all) { const b = g[4]; if (b[0] > x1 || b[1] < x0 || b[2] > y1 || b[3] < y0 || (g[3] === said && g[2].matter === S.matter)) continue; for (const c of pieces) { let cuts = false; for (const e of g[0]) if (e.x0 < c.x1 && e.x1 > c.x0 && e.y0 < c.y1 && e.y1 > c.y0 && markMeets(e.p, c.p)) { cuts = true; break; } if (!cuts) continue; const kept = []; for (const e of g[0]) { if (e.x0 < c.x1 && e.x1 > c.x0 && e.y0 < c.y1 && e.y1 > c.y0 && markMeets(e.p, c.p)) markLess(e.p, c.p, kept); else kept.push(e); } g[0] = kept; } }
    all.push([pieces, tone, S, said, [x0, x1, y0, y1]]);
  }
  return all;
}

function markCut(piece, t) {
  let p = piece;
  for (let a = 0; a < 6 && p.length >= 6; a += 2) { const b = (a + 2) % 6; p = side(p, t[a], t[a + 1], t[b], t[b + 1], 1); }
  return p;
}

const cutBy = (pc, t) => (pc.x1 < t.x0 || pc.x0 > t.x1 || pc.y1 < t.y0 || pc.y0 > t.y1 ? [] : markCut(pc.p, [t.x[0], t.y[0], t.x[1], t.y[1], t.x[2], t.y[2]]));

const fans = (q, at, lay) => { const a = at(0); for (let j = 2, b = at(1), c; j < q.length / 2; j++, b = c) for (const r of [a, b, (c = at(j))]) lay(r); };
const sharesOf = (t, X, Y) => { const l1 = ((X - t.x[0]) * (t.y[2] - t.y[0]) - (t.x[2] - t.x[0]) * (Y - t.y[0])) / t.a2, l2 = ((t.x[1] - t.x[0]) * (Y - t.y[0]) - (X - t.x[0]) * (t.y[1] - t.y[0])) / t.a2; return [1 - l1 - l2, l1, l2]; };



export function markAt(sk, M, tol, upright, fit) {
  const [bone, o0, up0] = MARK_ON[M.on], b = BI[bone]; let N0 = MARK_SIDES[M.side], W0 = upright ? [0, 1, 0] : up0;
  if (Math.abs(v3.dot(N0, W0)) > 0.9) W0 = Math.abs(N0[1]) > 0.9 ? [0, 0, -1] : [0, 1, 0];   
  N0 = v3.norm(v3.sub(N0, v3.mul(W0, v3.dot(N0, W0)))); const U0 = v3.cross(W0, N0);
  const at = v3.add(o0, v3.add(v3.mul(U0, M.at[0]), v3.mul(W0, M.at[1]))), O0 = fit ? fit(at) : at, O = place(sk, b, O0),  Ux = v3.sub(place(sk, b, v3.add(O0, v3.mul(U0, 0.1))), O), Wx = v3.sub(place(sk, b, v3.add(O0, v3.mul(W0, 0.1))), O);
  const U = v3.norm(Ux), N = v3.norm(v3.cross(U, Wx)), W = v3.cross(N, U), s = Math.sqrt(v3.len(Ux) * v3.len(Wx)) / 0.1,  hem = O0[1] - M.size / 2; if (M.low) O[1] = (M.size / 2) * s + (hem < 0.87 ? (sk.J[BI.leftUpperLeg][1] * hem) / 0.87 : place(sk, hem > J0[BI.chest][1] ? BI.chest : hem > J0[BI.spine][1] ? BI.spine : BI.hips, [0, hem, 0])[1]); const q5 = (v) => Math.round(v * s * 1e5) / 1e5;
  const shapes = M.shapes.map((S) => ({ ...S, runs: S.runs.map((r) => ({ closed: r.closed, p: markSimple(r.p.map(q5), r.closed || !!S.fill, tol) })), width: S.width * s, dash: S.dash && [S.dash[0] * s, S.dash[1] * s] }));
  let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
  for (const S of shapes) { const h = S.line ? S.width / 2 : 0; for (const r of S.runs) for (let i = 0; i < r.p.length; i += 2) { bx0 = Math.min(bx0, r.p[i] - h); bx1 = Math.max(bx1, r.p[i] + h); by0 = Math.min(by0, r.p[i + 1] - h); by1 = Math.max(by1, r.p[i + 1] + h); } }
  return { O, U, W, N, s, shapes, bx0, by0, bx1, by1, mx: (bx0 + bx1) / 2, my: (by0 + by1) / 2, slant: !upright && AXIS[b][1] !== 1 };
}

export const HEADS = ["head", "face", "crown"];

export const markInSquares = (M) => !M.letters && !M.of && !HEADS.includes(M.on);

export function marked(sk, u, marks, fit, p, n, C, faces, lay, goes, lies) {
  for (const M of marks) {
    const neck = lies && M.on === "neck"; if (M.of || !(neck ? !M.round : HEADS.includes(M.on))) continue;
    const K = markAt(sk, M, 0.0002 * u, false, neck ? null : fit), O = K.O, U = K.U, W = K.W, N = K.N, T = [];
    const ox = O[0], oy = O[1], oz = O[2], ux = U[0], uy = U[1], uz = U[2], wx = W[0], wy = W[1], wz = W[2], nx = N[0], ny = N[1], nz = N[2];
    const bx0 = K.bx0, bx1 = K.bx1, by0 = K.by0, by1 = K.by1, maxZ = 0.36 * K.s;
    for (let i = 0; i < faces.length; i += 3) {
      const i0 = C[faces[i] * 3], i1 = C[faces[i + 1] * 3], i2 = C[faces[i + 2] * 3];
      if (neck && !(lies[i0 * 4 + 3] > 0 || lies[i1 * 4 + 3] > 0 || lies[i2 * 4 + 3] > 0)) continue;
      const v0 = i0 * 3, v1 = i1 * 3, v2 = i2 * 3;
      const dx0 = p[v0] - ox, dy0 = p[v0 + 1] - oy, dz0 = p[v0 + 2] - oz;
      const dx1 = p[v1] - ox, dy1 = p[v1 + 1] - oy, dz1 = p[v1 + 2] - oz;
      const dx2 = p[v2] - ox, dy2 = p[v2 + 1] - oy, dz2 = p[v2 + 2] - oz;
      const fx0 = dx0 * ux + dy0 * uy + dz0 * uz, fy0 = dx0 * wx + dy0 * wy + dz0 * wz;
      const fx1 = dx1 * ux + dy1 * uy + dz1 * uz, fy1 = dx1 * wx + dy1 * wy + dz1 * wz;
      const fx2 = dx2 * ux + dy2 * uy + dz2 * uz, fy2 = dx2 * wx + dy2 * wy + dz2 * wz;
      const a2 = (fx1 - fx0) * (fy2 - fy0) - (fx2 - fx0) * (fy1 - fy0);
      if (!(a2 > 1e-10)) continue;
      const x0 = fx0 < fx1 ? (fx0 < fx2 ? fx0 : fx2) : (fx1 < fx2 ? fx1 : fx2), x1 = fx0 > fx1 ? (fx0 > fx2 ? fx0 : fx2) : (fx1 > fx2 ? fx1 : fx2);
      if (x1 < bx0 || x0 > bx1) continue;
      const y0 = fy0 < fy1 ? (fy0 < fy2 ? fy0 : fy2) : (fy1 < fy2 ? fy1 : fy2), y1 = fy0 > fy1 ? (fy0 > fy2 ? fy0 : fy2) : (fy1 > fy2 ? fy1 : fy2);
      if (y1 < by0 || y0 > by1) continue;
      const z = (dx0 + dx1 + dx2) * nx + (dy0 + dy1 + dy2) * ny + (dz0 + dz1 + dz2) * nz;
      if (Math.abs(z) < maxZ) T.push({ v: [v0, v1, v2], x: [fx0, fx1, fx2], y: [fy0, fy1, fy2], a2, x0, x1, y0, y1 });
    }
    for (const [pieces, tone] of markSeen(K.shapes)) {
      const lift = 0.0005 * u;
      for (const t of T) for (const pc of pieces) {
        const q = cutBy(pc, t); if (q.length < 6) continue;
        const at = (j) => {
          const X = q[j * 2], Y = q[j * 2 + 1], l = sharesOf(t, X, Y), r = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          for (let c = 0; c < 3; c++) for (let e = 0; e < 3; e++) { r[e] += l[c] * p[t.v[c] + e]; r[3 + e] += l[c] * n[t.v[c] + e]; if (goes) r[6 + e] += l[c] * goes[t.v[c] + e]; }
          const nl = Math.sqrt(r[3] * r[3] + r[4] * r[4] + r[5] * r[5]) || 1; for (let e = 0; e < 3; e++) { r[3 + e] /= nl; r[e] += r[3 + e] * lift; } return r;
        };
        fans(q, at, ([x, y, z, nx, ny, nz, ...with9]) => lay(x, y, z, nx, ny, nz, tone, ...with9));
      }
    }
  }
}

function middleOn(E, [from, to], K) {
  const x = [(K.bx1 - K.bx0) * 0.42, (K.by1 - K.by0) * 0.42], spots = [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => [K.mx + i * x[0], K.my + j * x[1]]), left = new Set(spots); let area = 0, mx = 0, my = 0; const at = (f, c) => { const o = (f * 3 + c) * 3, d = [0, 1, 2].map((e) => E.p[o + e] - K.O[e]); return [v3.dot(d, K.U), v3.dot(d, K.W), v3.dot(d, K.N)]; };
  for (let f = from; f < to; f++) { const [a, b, c] = [0, 1, 2].map((k) => at(f, k)), s = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), a2 = s(a, b, c); if (!(a2 > 1e-10) || a[2] + b[2] + c[2] < -0.12) continue; for (const r of left) if (s(a, b, r) >= 0 && s(b, c, r) >= 0 && s(c, a, r) >= 0) left.delete(r); area += a2; mx += (a2 * (a[0] + b[0] + c[0])) / 3; my += (a2 * (a[1] + b[1] + c[1])) / 3; }
  return !left.size || !(area > 0) ? K.O : v3.add(K.O, v3.add(v3.mul(K.U, mx / area - K.mx), v3.mul(K.W, my / area - K.my)));
}

function middled(E, F, x, y) {
  let i = -1, far = Infinity, l = [1, 0, 0]; F.forEach((t, j) => { const [l0, l1, l2] = sharesOf(t, x, y), on = l1 >= 0 && l2 >= 0 && l1 + l2 <= 1, ds = on ? [0] : t.x.map((v, c) => Math.hypot(v - x, t.y[c] - y)), d = Math.min(...ds); if (d < far || (d === far && i >= 0 && t.z > F[i].z)) { far = d; i = j; l = on ? [l0, l1, l2] : [0, 1, 2].map((c) => +(c === ds.indexOf(d))); } });
  const at = (A) => [0, 1, 2].map((e) => l.reduce((s, w, c) => s + w * A[(F[i].f * 3 + c) * 3 + e], 0)); return { p: at(E.p), n: v3.norm(at(E.n)) };
}




function evenly(rides, x, y) {
  const sums = new Map(); let xx = 0, yy = 0;
  rides.forEach(([B, W], k) => { xx += x(k) ** 2; yy += y(k) ** 2; for (let e = 0; e < B.length; e++) if (W[e] > 0) { const s = sums.get(B[e]) ?? sums.set(B[e], [0, 0, 0]).get(B[e]); s[0] += W[e]; s[1] += W[e] * x(k); s[2] += W[e] * y(k); } });
  const most = [...sums].sort((a, b) => b[1][0] - a[1][0]).slice(0, 4), b = [0, 1, 2, 3].map((e) => most[e]?.[0] ?? 0);
  return rides.map((_, k) => { const w = [0, 1, 2, 3].map((e) => { const s = most[e]?.[1]; return s ? Math.max(0, s[0] / rides.length + (s[1] / xx) * x(k) + (s[2] / yy) * y(k)) : 0; }), all = w[0] + w[1] + w[2] + w[3]; return { b, w: w.map((v) => v / all) }; });
}

function taut(E, T, K, O, U, W, N, u) {
  const step = Math.max(0.018 * u, Math.sqrt(T.reduce((s, t) => s + t.a2, 0) / T.length)), n = Math.max(2, Math.ceil((K.bx1 - K.bx0) / step)), m = Math.max(2, Math.ceil((K.by1 - K.by0) / step)), X = (i) => K.mx + (i / n - 0.5) * 1.02 * (K.bx1 - K.bx0), Y = (j) => K.my + (j / m - 0.5) * 1.02 * (K.by1 - K.by0), R = n + 1, at = (i, j) => j * R + i, hit = [], Z = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const x = X(i), y = Y(j); let best = null, z = -Infinity; for (const t of T) { if (x < t.x0 || x > t.x1 || y < t.y0 || y > t.y1) continue; const [, l1, l2] = sharesOf(t, x, y); if (l1 < 0 || l2 < 0 || l1 + l2 > 1) continue; const h = t.zs[0] + l1 * (t.zs[1] - t.zs[0]) + l2 * (t.zs[2] - t.zs[0]); if (h > z) { z = h; best = t.f * 3 + (l1 > 0.5 ? 1 : l2 > 0.5 ? 2 : 0); } } hit.push(best); Z.push(z); }
  
  if (hit.every((h) => h === null)) return T;
  const by = (k, f) => { const i = k % R, j = (k - i) / R; let s = 0, c = 0; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && b >= 0 && a <= n && b <= m && hit[at(a, b)] !== null) { f?.(at(a, b)); s += Z[at(a, b)]; c++; } return c ? s / c : null; };
  for (let go = true; go; ) { go = false; const had = []; hit.forEach((h, k) => { if (h !== null) return; let from = -1; const z = by(k, (q) => { from = q; }); if (z !== null) had.push([k, z, hit[from]]); }); for (const [k, z, h] of had) { Z[k] = z; hit[k] = h; go = true; } }
  const low = Z.slice(), leaf = hit.map((h) => h !== null && h >= E.leaf * 3), hand = Math.ceil((0.08 * u) / step), high = low.map((z, k) => { const i = k % R, j = (k - i) / R; for (let b = Math.max(0, j - hand); b <= Math.min(m, j + hand); b++) for (let a = Math.max(0, i - hand); a <= Math.min(n, i + hand); a++) if (leaf[at(a, b)]) return Infinity; return z + 0.003 * u; }); for (let r = 0; r < 2 * Math.max(n, m); r++) { const was = Z.slice(); for (let k = 0; k < was.length; k++) { const z = by(k); if (z !== null) was[k] = Math.min(high[k], Math.max(low[k], z)); } Z.splice(0, Z.length, ...was); }
  const P = Z.map((z, k) => [0, 1, 2].map((e) => O[e] + U[e] * X(k % R) + W[e] * Y(Math.floor(k / R)) + N[e] * z)), way = (k) => { const i = k % R, j = (k - i) / R; return v3.norm(v3.cross(v3.sub(P[at(Math.min(n, i + 1), j)], P[at(Math.max(0, i - 1), j)]), v3.sub(P[at(i, Math.min(m, j + 1))], P[at(i, Math.max(0, j - 1))]))); }, V = P.map((_, k) => way(k)),  goes = E.rides && evenly(hit.map((h) => E.rides(E.q[h])), (k) => X(k % R) - K.mx, (k) => Y(Math.floor(k / R)) - K.my), out = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) for (const c of [[at(i, j), at(i + 1, j), at(i + 1, j + 1)], [at(i, j), at(i + 1, j + 1), at(i, j + 1)]]) { const f = E.b.length / 3, x = c.map((k) => X(k % R)), y = c.map((k) => Y(Math.floor(k / R))); for (const k of c) { E.p.push(...P[k]); E.n.push(...V[k]); E.b.push(E.b[hit[k]]); E.on.push(E.on[hit[k]]); E.q.push(goes && high[k] === Infinity ? goes[k] : E.q[hit[k]]); } out.push({ f, x, y, a2: (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0]), x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...y), y1: Math.max(...y), z: 0 }); }
  return out;
}

function mostOf(E, who, high) {
  const things = E.things ?? [], skin = E.skin ?? [0, 0], thing = (f) => { for (let k = 0; k < things.length; k += 2) if (f >= things[k] && f < things[k + 1]) return true; return false; }, bare = (f) => f >= skin[0] && f < skin[1]; let a = 0, b = 0, c = 0; for (const f of who.values()) if (thing(f)) a++; else if (bare(f)) b++; else if (high && E.low?.(E.q[f * 3]) === true) c++;
  const on = a > 0 && a < who.size / 2, under = b > (who.size - c - (on ? a : 0)) / 2 && b < who.size - (on ? a : 0); return on || under ? (f) => !(on && thing(f)) && (!under || bare(f)) : null;
}

const TRUNK = new Set(["hips", "spine", "chest", "neck"]);

function limbOf(E, limb) {
  const bare = (b) => b.replace(/Upper|Lower/, ""), leg = /Leg$/.test(limb), side = limb.startsWith("left") ? 1 : -1, kin = new Set(BONES.flatMap((b, i) => ((TRUNK.has(limb) ? TRUNK.has(b) : leg ? /Leg$|^hips$/.test(b) : /Arm$/.test(limb) && bare(b) === bare(limb)) ? [i] : [])));
  return (f, c = 0) => kin.has(E.b[f * 3 + c]) && (!leg || (E.p[f * 9] + E.p[f * 9 + 3] + E.p[f * 9 + 6]) * side > 0);
}


const facesOf = (E, name) => (name === null ? [] : (E.garbs ?? []).flatMap((p, i, all) => (p[2] === name ? [[p[0], all[i + 1][0]]] : [])).concat((E.shod ?? []).filter((p) => p[2] === name)));
function ringed(E, sk, M, limb) {
  const A = 180, out = new Float32Array(A), at0 = markAt(sk, M, 0, false, null), O = M.low ? [0, 0, 0] : at0.O, [U, W, N] = M.low ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : [at0.U, at0.W, at0.N], far9 = (o, V) => (E.p[o] - O[0]) * V[0] + (E.p[o + 1] - O[1]) * V[1] + (E.p[o + 2] - O[2]) * V[2], y0 = M.low ? at0.O[1] - (M.size / 2) * at0.s : 0, TURN = 2 * Math.PI; let on = [];
  
  let of = null; const goes = (f) => { for (let c = 0; c < 3; c++) { const a = (f + c) * 3, b = (f + ((c + 1) % 3)) * 3, ya = far9(a, W), xa = far9(a, U), za = far9(a, N), d = far9(b, W) - ya, t = Math.abs(d) > 1e-6 ? Math.min(1, Math.max(0, (y0 - ya) / d)) : 0; const by = Math.abs(ya + d * t - y0); if (by < 0.06) on.push([xa + (far9(b, U) - xa) * t, za + (far9(b, N) - za) * t, by]); } }; if (M.low || M.on === "hips") for (let f = 0; f + 2 < E.b.length; f += 3) if (E.q[f]?.hung) goes(f);
  
  if (!on.length) { const parts = M.of === null && !M.low ? [[0, E.p.length / 9]] : facesOf(E, M.of); if (parts.length) { of = (f) => (M.low ? TRUNK.has(BONES[E.b[f * 3]]) : limb(f)) && parts.some(([a, b]) => f >= a && f < b); for (const [a, b] of parts) for (let f = a; f < b; f++) if (of(f)) goes(f * 3); } }
  const cut = on.filter((q) => q[2] < 1e-6); if (cut.length > 5) on = cut; if (!on.length) return null; const least = (c) => on.reduce((m, q) => Math.min(m, q[c]), 9), most = (c) => on.reduce((m, q) => Math.max(m, q[c]), -9), cx = (least(0) + most(0)) / 2, cz = (least(1) + most(1)) / 2, way = (x, z) => Math.atan2(x - cx, z - cz) / TURN + 0.5;
  for (const [x, z] of on) { const k = Math.min(A - 1, Math.floor(way(x, z) * A)); out[k] = Math.max(out[k], Math.hypot(x - cx, z - cz)); }  if (!out.some(Boolean)) return null; const had = out.slice(), to = (k, s) => { let n = 1; while (!had[(k + s * n + A * A) % A]) n++; return n; }; for (let k = 0; k < A; k++) if (!had[k]) { const l = to(k, -1), r = to(k, 1); out[k] = (had[(k - l + A) % A] * r + had[(k + r) % A] * l) / (l + r); }
  const p = (k) => { const a = ((k + 0.5) / A - 0.5) * TURN, r = out[(k + A) % A]; return [r * Math.sin(a), r * Math.cos(a)]; }, far = new Float64Array(A + 1); for (let k = 0; k < A; k++) { const a = p(k), b = p(k + 1); far[k + 1] = far[k] + Math.hypot(b[0] - a[0], b[1] - a[1]); }
  const L = far[A], along = (w) => { const v = w * A - 0.5, k = Math.floor(v), q = (k + A) % A, t = v - k; return (k < 0 ? -L : 0) + far[q] + (far[q + 1] - far[q]) * t; }, mid = along(0.5);
  let n = 1; return { of, long: L, place: (p) => { const d = [p[0] - O[0], p[1] - O[1], p[2] - O[2]]; return [along(way(v3.dot(d, U), v3.dot(d, N))) - mid, M.low ? p[1] - at0.O[1] : v3.dot(d, W)]; }, at: (o, by) => { const x = far9(o, U), z = far9(o, N); let s = along(way(x, z)) - mid; if (by !== null) s += Math.round((by - s) / L) * L; return [s, Math.hypot(x - cx, z - cz)]; },
    K: (K) => { const wide = M.size * K.s; n = Math.max(1, Math.round(L / wide)); const k = L / n / wide; return { ...K, shapes: K.shapes.map((S) => ({ ...S, runs: S.runs.map((r) => ({ closed: r.closed, p: r.p.map((v, e) => (e % 2 ? v : v * k)) })) })), bx0: -L, bx1: L }; },
    round: (pieces) => Array.from({ length: n + 2 }, (_, i) => (i - 0.5) * (L / n) - L / 2).flatMap((d) => pieces.map((q) => ({ ...q, p: q.p.map((v, e) => (e % 2 ? v : v + d)), x0: q.x0 + d, x1: q.x1 + d }))) };
}

function markSewn(E, M, K, O, who, ok, deep) {
  const worn = E.garbs ?? [], end = worn.length - 1; if (end < 2) return null; const of = (f) => { if (f < worn[0][0] || f >= worn[end][0]) return  E.q[f * 3]?.hung || f >= E.leaf ? E.on[f * 3] : -1; let k = end - 1; while (f < worn[k][0]) k--; return worn[k][1]; }, named = (g) => worn.find((p) => p[1] === g)?.[2];
  const n = new Map(); for (const f of who.values()) { const g = of(f); if (g >= 0) n.set(g, (n.get(g) ?? 0) + 1); } const all = [...n.values()].reduce((a, b) => a + b, 0);
  const most = [...n].sort((a, b) => b[1] - a[1]), [on, has] = most.find(([g, v]) => M.of !== null && named(g) === M.of && v > 0.15 * all) ?? most[0] ?? [], band = worn.find((p) => p[1] === on)?.[3] ?? 0; if ((most.length < 2 || has > 0.97 * all) && !band) return M.of !== null && named(on) === M.of ? [(f) => of(f) === on || f >= E.leaf, O, 1] : null;
  if (most.some(([g, v]) => g > on && v > 0.03 * all)) { const high = new Set(); for (const [key, f] of who) if (of(f) === on) high.add(key - 4096 * Math.round(key / 4096)); return [(f) => of(f) === on, O, M.letters ? Math.max(0.5, Math.min(1, ((has / high.size) * 0.012) / (K.bx1 - K.bx0))) : 1]; }
  
  const G = 0.008, R = [0.12, 0.5, 0.88].map((t) => K.by0 + t * (K.by1 - K.by0)), side = Math.ceil(0.13 / G), from = Math.floor(K.bx0 / G) - side, N = Math.ceil(K.bx1 / G) + side - from + 1, z = new Float32Array(N * 3).fill(-9), who9 = new Int16Array(N * 3).fill(-1);
   for (let f = worn[0][0], to = E.b.length / 3; f < to; f = f + 1 === worn[end][0] ? E.leaf : f + 1) { if (!ok(f)) continue; const p = [0, 1, 2].map((c) => { const d = [0, 1, 2].map((e) => E.p[(f * 3 + c) * 3 + e] - O[e]); return [v3.dot(d, K.U), v3.dot(d, K.W), v3.dot(d, K.N)]; }), [a, b, c] = p, a2 = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (!(a2 > 1e-10) || Math.abs(a[2] + b[2] + c[2]) > 3 * deep) continue; R.forEach((y, r) => { if (y < Math.min(a[1], b[1], c[1]) || y > Math.max(a[1], b[1], c[1])) return; for (let i = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]) / G) - from); i < N && (i + from) * G <= Math.max(a[0], b[0], c[0]); i++) { const x = (i + from) * G, s = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / a2, t = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / a2; if (s < 0 || t < 0 || s + t > 1) continue; const h = a[2] + s * (b[2] - a[2]) + t * (c[2] - a[2]), k = i * 3 + r; if (h > z[k]) { z[k] = h; who9[k] = f < E.leaf ? of(f) : on; } } }); }
  const i0 = Math.round(K.bx0 / G) - from, i1 = Math.round(K.bx1 / G) - from, mid = v3.dot(v3.add(O, v3.mul(K.U, K.mx)), K.U), rim = band && Math.ceil(band / G),  lies = (s) => { const fore = mid + s * G < 0 ? 1 : -1; let k = 0; for (let i = i0 + s; i <= i1 + s; i++) for (let r = 0; r < 3; r++) { let e = who9[i * 3 + r] === on ? 1 : 9; while (e <= rim && who9[(i + e * fore) * 3 + r] >= on) e++; if (e === rim + 1) k++; } return k / ((i1 - i0 + 1) * 3); }; let best = 0, much = lies(0);  if (much > 0.8) return null; for (let s = 1; s < side; s++) for (const t of (mid < 0 ? [-s, s] : [s, -s]).slice(0, band ? 1 : 2)) if (lies(t) > much + 0.02) { much = lies(t); best = t; }
  return [(f) => of(f) === on || f >= E.leaf, v3.add(O, v3.mul(K.U, best * G)), 1];
}
export function decals(sk, u, marks, E, lay, flatNet, off = 0.0012, headed = true,  bandOff = off,  again = null) {
  const TR = TRUNK, placed = [], tops = []; const nf = E.p.length / 9;
  for (const M of marks) {
    placed.push(null); if (!M.shapes.length || (headed && HEADS.includes(M.on) && !M.of)) continue; const bn = MARK_ON[M.on][0], limb = limbOf(E, bn), ring = M.round ? ringed(E, sk, M, limb) : null; let K = ring ? ring.K(markAt(sk, M, 0.0003 * u, false, null)) : markAt(sk, M, 0.0003 * u, false, null); const own = M.of === null ? undefined : E.own?.get(M.of), shod = E.shod?.some((p) => p[2] === M.of) ? facesOf(E, M.of) : null,  falls = (f) => !!E.q[f * 3]?.hung && /(?:Upper|Lower)Leg$/.test(BONES[E.b[f * 3]] ?? ""),  hand = /LowerArm|Hand/.exec(bn), ok = (f, c = 0) => limb(f, c) || (TR.has(bn) ? falls(f) : E.b[f * 3 + c] === BI[bn] || (hand !== null && BONES[E.b[f * 3 + c]]?.replace(/LowerArm|Hand/, hand[0]) === bn)), G = 0.012; let { U, W, N } = K, O = own ? middleOn(E, own, K) : K.O,  deep = (M.of ? 1.4 : 0.36) * K.s;
    const  past = (f, V, lo, hi) => { const at = (o) => (E.p[o] - O[0]) * V[0] + (E.p[o + 1] - O[1]) * V[1] + (E.p[o + 2] - O[2]) * V[2], a = at(f * 9), b = at(f * 9 + 3), c = at(f * 9 + 6); return (a < lo && b < lo && c < lo) || (a > hi && b > hi && c > hi); };
    const forked = !ring && !own && bn === "hips" && Math.abs(N[0]) > 0.9 && Math.abs(O[0]) < 0.02;
    const cast = (of = null) => { const T = [], top = new Map(), who = new Map(); for (let f = own ? own[0] : 0; f < (own ? own[1] : nf); f++) { if (!ring && (past(f, U, K.bx0, K.bx1) || past(f, W, K.by0, K.by1))) continue; if (ring?.of ? !ring.of(f) : !own && (! [0, 1, 2].some((c) => ok(f, c)) || (shod && !shod.some(([a, b]) => f >= a && f < b)))) continue; if (of !== null && !of(f)) continue; const x = [0, 0, 0], y = [0, 0, 0], zs = [0, 0, 0]; let z = 0; for (let c = 0; c < 3; c++) { const o = (f * 3 + c) * 3, dx = E.p[o] - O[0], dy = E.p[o + 1] - O[1], dz = E.p[o + 2] - O[2]; if (ring) { [x[c], zs[c]] = ring.at(o, c ? x[0] : null); y[c] = M.low ? dy : dx * W[0] + dy * W[1] + dz * W[2]; } else { x[c] = dx * U[0] + dy * U[1] + dz * U[2]; y[c] = dx * W[0] + dy * W[1] + dz * W[2]; zs[c] = dx * N[0] + dy * N[1] + dz * N[2]; } z += zs[c] / 3; }
      const a2 = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0]), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y); if (a2 > 1e-10 && x1 >= K.bx0 && x0 <= K.bx1 && y1 >= K.by0 && y0 <= K.by1 && (ring || Math.abs(z) < deep) && !( forked && z < 0.05)) { T.push({ f, x, y, zs, a2, x0, x1, y0, y1, z }); const put = (i, j, v) => { const key = i * 4096 + j; if (!(top.get(key) > v)) { top.set(key, v); who.set(key, f); } }; seen = who; put(Math.floor((x[0] + x[1] + x[2]) / 3 / G), Math.floor((y[0] + y[1] + y[2]) / 3 / G), z); for (let i = Math.floor(Math.max(x0, K.bx0) / G); i <= Math.floor(Math.min(x1, K.bx1) / G); i++) for (let j = Math.floor(Math.max(y0, K.by0) / G); j <= Math.floor(Math.min(y1, K.by1) / G); j++) { const X = (i + 0.5) * G, Y = (j + 0.5) * G, l1 = ((X - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (Y - y[0])) / a2, l2 = ((x[1] - x[0]) * (Y - y[0]) - (X - x[0]) * (y[1] - y[0])) / a2; if (l1 < 0 || l2 < 0 || l1 + l2 > 1) continue; put(i, j, zs[0] + l1 * (zs[1] - zs[0]) + l2 * (zs[2] - zs[0])); } } }
    return T.filter((t) => { const key = Math.floor((t.x[0] + t.x[1] + t.x[2]) / 3 / G) * 4096 + Math.floor((t.y[0] + t.y[1] + t.y[2]) / 3 / G);  const { x, y, zs, a2 } = t, b = zs[1] - zs[0], c = zs[2] - zs[0]; return t.z > (top.get(key) ?? -9) - 0.03 - Math.min(0.06, (G * Math.hypot(b * (y[2] - y[0]) - c * (y[1] - y[0]), (x[1] - x[0]) * c - (x[2] - x[0]) * b)) / a2); }); }; let seen = null, F = cast(); if (!own && !ring?.of && F.length && !E.named?.has(M.of)) { const of = mostOf(E, seen, bn === "spine" || bn === "chest"); if (of !== null) F = cast(of); const sewn = TR.has(bn) && ring === null ? markSewn(E, M, K, O, seen, ok, deep) : null; if (sewn !== null) { O = sewn[1]; if (sewn[2] < 1) K = markAt(sk, { ...M, shapes: M.shapes.map((S) => ({ ...S, width: S.width * sewn[2], runs: S.runs.map((r) => ({ ...r, p: r.p.map((v) => v * sewn[2]) })) })) }, 0.0003 * u, false, null); F = cast((f) => (of === null || of(f)) && sewn[0](f)); } }
    
    if (M.eye && F.length) { const m = middled(E, F, K.mx, K.my); N = m.n; U = v3.norm(v3.cross(W, N)); W = v3.cross(N, U); O = v3.sub(m.p, v3.add(v3.mul(U, K.mx), v3.mul(W, K.my))); deep = Math.hypot(K.bx1 - K.bx0, K.by1 - K.by0); F = cast(); }
    const drawn = !own && F.some((t) => t.f >= E.leaf), lies9 = F; if (drawn) F = taut(E, F, K, O, U, W, N, u);
    
    const mid = v3.add(O, v3.add(v3.mul(U, K.mx), v3.mul(W, K.my))), reach = Math.hypot(K.bx1 - K.bx0, K.by1 - K.by0) / 2; let base = 0, any = false; for (const m of tops) if (v3.dot(N, m[3]) > 0 && Math.hypot(m[0][0] - mid[0], m[0][1] - mid[1], m[0][2] - mid[2]) < m[1] + reach) base = Math.max(base, m[2]);
    if (own) placed[placed.length - 1] = { at: O, mid };
    
    if (!M.eye && !ring && F.length > 3 && F.length < 12000) { const seen = new Map(), X = [], G = [], idx = new Uint32Array(F.length * 3); F.forEach((t, i) => { for (let c = 0; c < 3; c++) { const o = (t.f * 3 + c) * 3, key = `${Math.round(E.p[o] * 4000)},${Math.round(E.p[o + 1] * 4000)},${Math.round(E.p[o + 2] * 4000)}`; let v = seen.get(key); if (v === undefined) { v = G.length; seen.set(key, v); X.push(E.p[o], E.p[o + 1], E.p[o + 2]); G.push([t.x[c], t.y[c]]); } idx[i * 3 + c] = v; } });
      const uv = flatNet(X, idx, (v) => G[v], 1, null, 60); let ox = 0, oy = 0, best = 9; F.forEach((t, i) => { const [l0, l1, l2] = sharesOf(t, 0, 0), bad = Math.max(-l0, -l1, -l2, 0); if (bad < best) { best = bad; ox = l0 * uv[i * 6] + l1 * uv[i * 6 + 2] + l2 * uv[i * 6 + 4]; oy = l0 * uv[i * 6 + 1] + l1 * uv[i * 6 + 3] + l2 * uv[i * 6 + 5]; } });
      F.forEach((t, i) => { t.x = [0, 1, 2].map((c) => uv[i * 6 + c * 2] - ox); t.y = [0, 1, 2].map((c) => uv[i * 6 + c * 2 + 1] - oy); t.a2 = (t.x[1] - t.x[0]) * (t.y[2] - t.y[0]) - (t.x[2] - t.x[0]) * (t.y[1] - t.y[0]); t.x0 = Math.min(...t.x); t.x1 = Math.max(...t.x); t.y0 = Math.min(...t.y); t.y1 = Math.max(...t.y); }); }
    const lift = ((ring && !M.low ? bandOff : off) + 0.00042 * base +  (drawn ? 0.003 : 0)) * u;
    const laid9 = again && !M.eye && !M.face ? again({ shapes: K.shapes, over: 0.00042 * base, round: ring, up: W, spots: (drawn ? lies9 : F).map((t) => { const s = [t.f, 0, 0, 0, 0, 0, 0, (t.x[0] + t.x[1] + t.x[2]) / 3, (t.y[0] + t.y[1] + t.y[2]) / 3]; for (let c = 0; c < 3; c++) for (let e = 0; e < 3; e++) { s[1 + e] += E.p[(t.f * 3 + c) * 3 + e] / 3; s[4 + e] += E.n[(t.f * 3 + c) * 3 + e] / 3; } return s; }) }) : null;
    for (const [seen9, tone, S] of markSeen(K.shapes)) { any = true; const pieces = ring ? ring.round(seen9) : seen9;
      for (const t of F) for (const pc of pieces) { if (t.a2 <= 1e-12) continue; const q = cutBy(pc, t); if (q.length < 6) continue;
        const at = (j) => { const X = q[j * 2], Y = q[j * 2 + 1], l = sharesOf(t, X, Y), r = [0, 0, 0, 0, 0, 0, l,  M.eye ? Y - K.by0 : undefined]; for (let c = 0; c < 3; c++) for (let e = 0; e < 3; e++) { r[e] += l[c] * E.p[(t.f * 3 + c) * 3 + e]; r[3 + e] += l[c] * E.n[(t.f * 3 + c) * 3 + e]; } const nl = Math.hypot(r[3], r[4], r[5]) || 1;  const off9 = lift + (E.q[t.f * 3]?.hung ? 0.002 * u : 0); for (let e = 0; e < 3; e++) { r[3 + e] /= nl; r[e] += r[3 + e] * off9; } return r; };
        fans(q, at, (r) => lay(...r.slice(0, 6), tone, E.b[t.f * 3], S.matter ? MATTER[S.matter] : undefined, t.f * 3, r[6], r[7], M.face)); } }
    laid9?.(); tops.push([mid, reach, base + (any ? 1 : 0), N]);
  }
  return placed;
}


export function marksAgain({ shapes, spots, round, up }, n, at, out, on) {
  const CELL = 0.03, cell = (p, i, j, k) => ((Math.floor(p[0] / CELL) + i + 512) * 1024 + Math.floor(p[1] / CELL) + j + 512) * 1024 + Math.floor(p[2] / CELL) + k + 512, grid = new Map(), layers = new Set(spots.map((s) => s[0])), lo = [9, 9, 9], hi = [-9, -9, -9], under = [];
  for (const s of spots) { for (let e = 0; e < 3; e++) { lo[e] = Math.min(lo[e], s[1 + e] - CELL); hi[e] = Math.max(hi[e], s[1 + e] + CELL); } const key = cell([s[1], s[2], s[3]], 0, 0, 0), l = grid.get(key); if (l) l.push(s); else grid.set(key, [s]); }
  const off = (s, p) => (s[1] - p[0]) ** 2 + (s[2] - p[1]) ** 2 + (s[3] - p[2]) ** 2, near = (p, w, l) => { let best = CELL * CELL, spot = null; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const c = grid.get(cell(p, i, j, k)); if (c) for (const s of c) { const d = off(s, p); if (d < best && s[0] === l && s[4] * w[0] + s[5] * w[1] + s[6] * w[2] > 0.3) { best = d; spot = s; } } } return spot; };
  const from = (s, p) => { const w = v3.norm([s[4], s[5], s[6]]), x = v3.norm(v3.cross(up, w)), y = v3.cross(w, x), d = [p[0] - s[1], p[1] - s[2], p[2] - s[3]]; return [s[7] + v3.dot(d, x), s[8] + v3.dot(d, y)]; };
  for (let f = 0; f < n; f++) { const l = on(f); if (!layers.has(l)) continue; const P = [at(f, 0), at(f, 1), at(f, 2)]; if ([0, 1, 2].some((e) => Math.max(P[0][e], P[1][e], P[2][e]) < lo[e] || Math.min(P[0][e], P[1][e], P[2][e]) > hi[e])) continue; const w = [0, 1, 2].map((e) => (out(f, 0)[e] + out(f, 1)[e] + out(f, 2)[e]) / 3), far = Math.ceil((Math.max(...P.map((p, c) => v3.len(v3.sub(p, P[(c + 1) % 3])))) / CELL) * 0.7), found = [];
    for (let i = 0; i <= far; i++) for (let j = 0; i + j <= far; j++) { const s = near([0, 1, 2].map((e) => (P[0][e] * i + P[1][e] * j + P[2][e] * (far - i - j)) / far), w, l); if (s) found.push(s); } if (!found.length) continue;
    const t = P.flatMap((p) => (round ? round.place(p) : from(found.reduce((a, s) => (off(s, p) < off(a, p) ? s : a)), p))); if (round) for (const c of [2, 4]) t[c] += Math.round((t[0] - t[c]) / round.long) * round.long; const a2 = (t[2] - t[0]) * (t[5] - t[1]) - (t[4] - t[0]) * (t[3] - t[1]);
    if (a2 > 1e-10) under.push([f, t, a2, Math.min(t[0], t[2], t[4]), Math.max(t[0], t[2], t[4]), Math.min(t[1], t[3], t[5]), Math.max(t[1], t[3], t[5])]); }
  const wide = (p) => { const b = boxed(p); return [b.x1 - b.x0, b.y1 - b.y0]; };
  const four = (p) => { let l = 0, r = 0, d = 0, u = 0; for (let i = 0; i < p.length; i += 2) { if (p[i] < p[l]) l = i; if (p[i] > p[r]) r = i; if (p[i + 1] < p[d + 1]) d = i; if (p[i + 1] > p[u + 1]) u = i; } const q = [...new Set([l, d, r, u])]; return q.length > 2 ? q.flatMap((i) => [p[i], p[i + 1]]) : p; };
  return (px, least, lay) => {
    const run = (S, r) => { const [w, h] = wide(r.p); return { closed: r.closed, p: S.fill && Math.max(w, h) < 4 * px ? four(r.p) : markSimple(r.p, r.closed || !!S.fill, Math.min(px / 2, S.fill ? Math.min(w, h) / 6 : 1)) }; };
    const all = markSeen(shapes.filter((S, i) => i === 0 || !S.line || S.width > px / 4 || S.fill).map((S) => { const dash = S.dash && S.dash[0] + S.dash[1] > 2 * px; return { ...S, runs: S.runs.filter((r) => Math.max(...wide(r.p)) > least).map((r) => run(S, r)), dash: dash ? S.dash : undefined,  flat: S.width < 3 * px, part: S.dash && !dash ? S.dash[0] / (S.dash[0] + S.dash[1]) : 1 }; })).map(([pieces, tone, S]) => [round ? round.round(pieces) : pieces, tone, S.matter, tone === S.line ? S.part : 1]);
    for (const [f, t, a2, x0, x1, y0, y1] of under) for (const [pieces, tone, matter, part] of all) for (const g of pieces) { if (g.x1 < x0 || g.x0 > x1 || g.y1 < y0 || g.y0 > y1) continue; const q = markCut(g.p, t); if (q.length < 6) continue; const l = []; for (let j = 0; j < q.length; j += 2) { const b = ((q[j] - t[0]) * (t[5] - t[1]) - (t[4] - t[0]) * (q[j + 1] - t[1])) / a2, c = ((t[2] - t[0]) * (q[j + 1] - t[1]) - (q[j] - t[0]) * (t[3] - t[1])) / a2; l.push([1 - b - c, b, c]); } for (let j = 1; j + 1 < l.length; j++) lay(f, [l[0], l[j], l[j + 1]], tone, matter, part); }
  };
}

;$run.rule=2;$module("avatar/marks.js",$m,{});
