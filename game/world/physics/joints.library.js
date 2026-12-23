import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./joints.library.js";$run.rule=3;


import { MS, PS, S, turned, turnedBy } from "./core.js";
import { UW, across } from "./room.js";

export const BALL = 0, HINGE = 1, FIXED = 2, ROPE = 3, SPRING = 4, WHEEL = 5, SLIDER = 6;





export const JS = 40;
export const J = { laid: JS, cap: 0, n: 0, a: null, b: null, kind: null, on: null, f: null, list: new Int32Array(64), m: 0, tick: 1, ha: new Int32Array(256), hb: new Int32Array(256), ht: new Int32Array(256) };

export function reserve(n) {
  if (n <= J.cap) return;
  let cap = J.cap < 32 ? 32 : J.cap;
  while (cap < n) cap *= 2;
  const i = (old) => { const a = new Int32Array(cap); if (old) a.set(old); return a; }, f = new Float64Array(cap * JS);
  if (J.f) f.set(J.f);
  J.a = i(J.a); J.b = i(J.b); J.kind = i(J.kind); J.on = i(J.on); J.f = f; J.cap = cap;
}

export function begin() { J.m = 0; J.tick = (J.tick + 1) | 0; }
export function active(j) {
  if (J.m === J.list.length) { const l = new Int32Array(J.m * 2); l.set(J.list); J.list = l; }
  J.list[J.m++] = j;
  if (J.m * 2 > J.ha.length) {
    const size = J.ha.length * 2; J.ha = new Int32Array(size); J.hb = new Int32Array(size); J.ht = new Int32Array(size);
    for (let k = 0; k < J.m; k++) says(J.a[J.list[k]], J.b[J.list[k]]);
  } else says(J.a[j], J.b[j]);
}
function says(a, b) {
  if (a > b) { const c = a; a = b; b = c; }
  const ha = J.ha, hb = J.hb, ht = J.ht, mask = ha.length - 1, tick = J.tick;
  let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) & mask;
  while (ht[h] === tick) { if (ha[h] === a && hb[h] === b) return; h = (h + 1) & mask; }
  ht[h] = tick; ha[h] = a; hb[h] = b;
}

function joined(a, b) {
  const ha = J.ha, hb = J.hb, ht = J.ht, mask = ha.length - 1, tick = J.tick;
  for (let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) & mask; ht[h] === tick; h = (h + 1) & mask) if (ha[h] === a && hb[h] === b) return true;
  return false;
}


const T = new Float64Array(24);
function turn(q, i, x, y, z, out, o) { turnedBy(q, i * 4, x, y, z, false, out, o); }








function prepare(h) {
  const f = J.f, list = J.list, q = S.q, im = S.im, lean = S.lean, leant = S.leant, t = T;
  PART = h; trees();
  meets = false;
  tcon.fill(0, 0, nb);
  tdir.fill(1, 0, nb);
  for (let m = 0; m < S.nm; m++) {
    const a = S.mA[m], b = S.mB[m];
    if (within(a)) { tcon[top[slots[a]]] = 1; meets = true; }
    if (within(b)) { tcon[top[slots[b]]] = 1; meets = true; }
  }
  touched = false; ready = meets;
  if (meets) { tw.fill(-1, 0, tn); factors(); }
  for (let k = 0; k < J.m; k++) {
    const j = list[k], o = j * JS;
    f[o + 39] = 0;
    if (J.kind[j] !== WHEEL) continue;
    const a = J.a[j], b = J.b[j];
    if (!(im[b] > 0)) continue;
    turn(q, a, f[o + 6], f[o + 7], f[o + 8], t, 6); turn(q, b, f[o + 9], f[o + 10], f[o + 11], t, 12);
    
    const cx = t[13] * t[8] - t[14] * t[7], cy = t[14] * t[6] - t[12] * t[8], cz = t[12] * t[7] - t[13] * t[6], l = Math.sqrt(cx * cx + cy * cy + cz * cz);
    if (!(l > 1e-6)) continue;
    lean[b * 4] = cx / l; lean[b * 4 + 1] = cy / l; lean[b * 4 + 2] = cz / l; lean[b * 4 + 3] = im[a] < im[b] ? im[a] / im[b] : 1; leant[b] = S.tick;
  }
}


function warms() {
  const f = J.f, list = J.list, q = S.q, x = S.x, v = S.v, w = S.w, im = S.im, iw = S.iw, t = T;
  stiffens(PART);
  for (let k = 0; k < J.m; k++) {
    const j = list[k], o = j * JS, a = J.a[j], b = J.b[j], a3 = a * 3, b3 = b * 3, a6 = a * 6, b6 = b * 6, kind = J.kind[j];
    turn(q, a, f[o], f[o + 1], f[o + 2], t, 0); turn(q, b, f[o + 3], f[o + 4], f[o + 5], t, 3);
    let px = 0, py = 0, pz = 0, lx = 0, ly = 0, lz = 0, ax = t[0], ay = t[1], az = t[2];
    if (kind <= FIXED) {
      px = f[o + 30]; py = f[o + 31]; pz = f[o + 32];
      
      if (kind === BALL) f[o + 37] = 0;
      else { lx = f[o + 33]; ly = f[o + 34]; lz = f[o + 35]; }
      if (kind === HINGE) {
        const cap = f[o + 25] * PART;
        if (Math.abs(f[o + 36]) > cap) f[o + 36] = f[o + 36] > 0 ? cap : -cap;
        
        turn(q, a, f[o + 6], f[o + 7], f[o + 8], t, 6);
        const d = lx * t[6] + ly * t[7] + lz * t[8], s = f[o + 36] + f[o + 37] - d;
        f[o + 33] = lx - d * t[6]; f[o + 34] = ly - d * t[7]; f[o + 35] = lz - d * t[8];
        lx += t[6] * s; ly += t[7] * s; lz += t[8] * s;
      }
    } else {
      const dx = x[b3] + t[3] - x[a3] - t[0], dy = x[b3 + 1] + t[4] - x[a3 + 1] - t[1], dz = x[b3 + 2] + t[5] - x[a3 + 2] - t[2];
      if (kind >= WHEEL) {
        
        turn(q, a, f[o + 6], f[o + 7], f[o + 8], t, 6);
        const sx = t[6], sy = t[7], sz = t[8];
        across(sx, sy, sz); const ux = UW[0], uy = UW[1], uz = UW[2], wx = UW[3], wy = UW[4], wz = UW[5], along = f[o + 38] + f[o + 37] + (kind === SLIDER ? f[o + 36] : 0);
        px = ux * f[o + 30] + wx * f[o + 31] + sx * along; py = uy * f[o + 30] + wy * f[o + 31] + sy * along; pz = uz * f[o + 30] + wz * f[o + 31] + sz * along;
        ax += dx; ay += dy; az += dz;
        lx = f[o + 33]; ly = f[o + 34]; lz = f[o + 35];
        
        if (kind === WHEEL) { axle(q, a, f, o, t); const d = lx * t[9] + ly * t[10] + lz * t[11], s = f[o + 36] - d; f[o + 33] = lx - d * t[9]; f[o + 34] = ly - d * t[10]; f[o + 35] = lz - d * t[11]; lx += t[9] * s; ly += t[10] * s; lz += t[11] * s; }
      } else {
        const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, s = f[o + 38] / l;
        px = dx * s; py = dy * s; pz = dz * s;
      }
    }
    const ima = im[a], imb = im[b];
    const cax = ay * pz - az * py + lx, cay = az * px - ax * pz + ly, caz = ax * py - ay * px + lz;
    const cbx = t[4] * pz - t[5] * py + lx, cby = t[5] * px - t[3] * pz + ly, cbz = t[3] * py - t[4] * px + lz;
    v[a3] -= ima * px; v[a3 + 1] -= ima * py; v[a3 + 2] -= ima * pz;
    w[a3] -= iw[a6] * cax + iw[a6 + 1] * cay + iw[a6 + 2] * caz; w[a3 + 1] -= iw[a6 + 1] * cax + iw[a6 + 3] * cay + iw[a6 + 4] * caz; w[a3 + 2] -= iw[a6 + 2] * cax + iw[a6 + 4] * cay + iw[a6 + 5] * caz;
    v[b3] += imb * px; v[b3 + 1] += imb * py; v[b3 + 2] += imb * pz;
    w[b3] += iw[b6] * cbx + iw[b6 + 1] * cby + iw[b6 + 2] * cbz; w[b3 + 1] += iw[b6 + 1] * cbx + iw[b6 + 3] * cby + iw[b6 + 4] * cbz; w[b3 + 2] += iw[b6 + 2] * cbx + iw[b6 + 4] * cby + iw[b6 + 5] * cbz;
  }
  if (!ready || ns > 0) {
    if (!ready) tdir.fill(1, 0, nb);
    factors();
  }
  ready = false; touched = true;
  draws(); fresh = true;
}

function axle(q, a, f, o, t) {
  const s = Math.sin(f[o + 29]), c = Math.cos(f[o + 29]), kx = f[o + 6], ky = f[o + 7], kz = f[o + 8], ux = f[o + 12], uy = f[o + 13], uz = f[o + 14];
  
  turn(q, a, ux * c + (ky * uz - kz * uy) * s, uy * c + (kz * ux - kx * uz) * s, uz * c + (kx * uy - ky * ux) * s, t, 9);
}



function turns(a, b, nx, ny, nz, to, f, at, lo, hi) {
  const w = S.w, iw = S.iw, a3 = a * 3, b3 = b * 3, a6 = a * 6, b6 = b * 6;
  const iax = iw[a6] * nx + iw[a6 + 1] * ny + iw[a6 + 2] * nz, iay = iw[a6 + 1] * nx + iw[a6 + 3] * ny + iw[a6 + 4] * nz, iaz = iw[a6 + 2] * nx + iw[a6 + 4] * ny + iw[a6 + 5] * nz;
  const ibx = iw[b6] * nx + iw[b6 + 1] * ny + iw[b6 + 2] * nz, iby = iw[b6 + 1] * nx + iw[b6 + 3] * ny + iw[b6 + 4] * nz, ibz = iw[b6 + 2] * nx + iw[b6 + 4] * ny + iw[b6 + 5] * nz;
  const k = nx * (iax + ibx) + ny * (iay + iby) + nz * (iaz + ibz);
  if (!(k > 0)) return 0;
  const old = f[at];
  let now = old - (nx * (w[b3] - w[a3]) + ny * (w[b3 + 1] - w[a3 + 1]) + nz * (w[b3 + 2] - w[a3 + 2]) - to) / k;
  if (now < lo) now = lo; else if (now > hi) now = hi;
  const d = now - old; f[at] = now;
  if (d !== 0) stirred = true;
  w[a3] -= d * iax; w[a3 + 1] -= d * iay; w[a3 + 2] -= d * iaz; w[b3] += d * ibx; w[b3 + 1] += d * iby; w[b3 + 2] += d * ibz;
  return d;
}


function pushes(a, b, nx, ny, nz, rax, ray, raz, rbx, rby, rbz, to, f, at, lo, hi, give) {
  const v = S.v, w = S.w, im = S.im, iw = S.iw, a3 = a * 3, b3 = b * 3, a6 = a * 6, b6 = b * 6;
  const anx = ray * nz - raz * ny, any = raz * nx - rax * nz, anz = rax * ny - ray * nx, bnx = rby * nz - rbz * ny, bny = rbz * nx - rbx * nz, bnz = rbx * ny - rby * nx;
  const iax = iw[a6] * anx + iw[a6 + 1] * any + iw[a6 + 2] * anz, iay = iw[a6 + 1] * anx + iw[a6 + 3] * any + iw[a6 + 4] * anz, iaz = iw[a6 + 2] * anx + iw[a6 + 4] * any + iw[a6 + 5] * anz;
  const ibx = iw[b6] * bnx + iw[b6 + 1] * bny + iw[b6 + 2] * bnz, iby = iw[b6 + 1] * bnx + iw[b6 + 3] * bny + iw[b6 + 4] * bnz, ibz = iw[b6 + 2] * bnx + iw[b6 + 4] * bny + iw[b6 + 5] * bnz;
  const k = im[a] + im[b] + anx * iax + any * iay + anz * iaz + bnx * ibx + bny * iby + bnz * ibz;
  if (!(k > 0)) return 0;
  const vn = nx * (v[b3] - v[a3]) + ny * (v[b3 + 1] - v[a3 + 1]) + nz * (v[b3 + 2] - v[a3 + 2]) + w[b3] * bnx + w[b3 + 1] * bny + w[b3 + 2] * bnz - w[a3] * anx - w[a3 + 1] * any - w[a3 + 2] * anz;
  const old = f[at];
  let now = old - (vn - to + give * old) / (k + give);
  if (now < lo) now = lo; else if (now > hi) now = hi;
  const d = now - old; f[at] = now;
  if (d !== 0) stirred = true;
  const ia = im[a] * d, ib = im[b] * d;
  v[a3] -= ia * nx; v[a3 + 1] -= ia * ny; v[a3 + 2] -= ia * nz; w[a3] -= d * iax; w[a3 + 1] -= d * iay; w[a3 + 2] -= d * iaz;
  v[b3] += ib * nx; v[b3 + 1] += ib * ny; v[b3 + 2] += ib * nz; w[b3] += d * ibx; w[b3 + 1] += d * iby; w[b3 + 2] += d * ibz;
  return d;
}









const TS = 102;
let tn = 0, tcap = 0, tj = new Int32Array(0), tp = tj, tc = tj, tm = tj, ts = tj, tx = tj, tk = tj, tw = tj, trigid = new Uint8Array(0), tf = new Float64Array(0), TT = tf, BH = tf;



let nb = 0, bcap = 0, tbody = new Int32Array(0), te = tbody, fin = tbody, top = tbody, cur = tbody, hd = tbody, st = tbody, nx = tbody, hold = tbody, tcon = new Uint8Array(0), tdir = tcon, rank6 = tcon, PHI = new Float64Array(0), UH = PHI, OM = PHI, ALL = PHI, FS = PHI, FD = PHI, DU = PHI, DA = PHI;

let ng = 0, grp = new Int32Array(64), mark = 0, heldMass = 0, PART = 1 / 120, fresh = false, stirred = false, meets = false, ready = false, touched = false;
let uf = new Int32Array(0), at = uf, head = uf, slots = uf, next = uf, used = uf, queue = uf, two = uf;
const DD = new Float64Array(36), LL = new Float64Array(36), NN = new Float64Array(36), ID = new Float64Array(6), YY = new Float64Array(36), EE = new Float64Array(6), LA = new Float64Array(6);
function slot(b) {
  if (nb === bcap) { bcap = bcap < 32 ? 32 : bcap * 2; const g = (o) => { const n = new Int32Array(bcap); n.set(o); return n; }, u = (o) => { const n = new Uint8Array(bcap); n.set(o); return n; }; tbody = g(tbody); te = g(te); fin = g(fin); top = g(top); cur = g(cur); hd = g(hd); st = g(st); hold = g(hold); tcon = u(tcon); tdir = u(tdir); rank6 = u(rank6); PHI = new Float64Array(bcap * 36); ALL = new Float64Array(bcap * 36); UH = new Float64Array(bcap * 6); OM = new Float64Array(bcap * 6); FS = new Float64Array(bcap * 6); FD = new Float64Array(bcap * 6); DU = new Float64Array(bcap * 6); DA = new Float64Array(bcap * 6); }
  tbody[nb] = b; te[nb] = hd[nb] = -1; top[nb] = cur[nb] = hold[nb] = nb; fin[nb] = nb + 1; return nb++;
}
function edge(j, p, c, s) {
  if (tn === tcap) { tcap = tcap < 32 ? 32 : tcap * 2; const g = (o) => { const n = new Int32Array(tcap); n.set(o); return n; }; tj = g(tj); tp = g(tp); tc = g(tc); tm = g(tm); ts = g(ts); tx = g(tx); tk = g(tk); tw = g(tw); const r = new Uint8Array(tcap); r.set(trigid); trigid = r; tf = new Float64Array(tcap * TS); TT = new Float64Array(tcap * 36); BH = new Float64Array(tcap * 36); }
  tj[tn] = j; tp[tn] = p; tc[tn] = c; ts[tn] = s; te[c] = tn++;
  if (J.kind[j] === FIXED) hold[c] = hold[p];
}
function group(jf, bf) {
  if (ng * 4 + 4 > grp.length) { const n = new Int32Array(grp.length * 2); n.set(grp); grp = n; }
  grp[ng * 4] = jf; grp[ng * 4 + 1] = tn; grp[ng * 4 + 2] = bf; grp[ng * 4 + 3] = nb; ng++;
}
function root(i) { while (uf[i] !== i) { uf[i] = uf[uf[i]]; i = uf[i]; } return i; }


function trees() {
  const im = S.im, n = im.length, list = J.list, m = J.m, kinds = J.kind;
  if (uf.length < n) { uf = new Int32Array(n); at = new Int32Array(n); head = new Int32Array(n); slots = new Int32Array(n); mark = 0; }
  if (used.length < m) { next = new Int32Array(m * 4); used = new Int32Array(m * 2); queue = new Int32Array(m * 2 + 2); }
  if (two.length < J.cap) two = new Int32Array(J.cap);
  mark++; tn = nb = ng = 0;
  for (let k = 0; k < m; k++) {
    const j = list[k]; used[k] = two[j] = 0;
    if (kinds[j] > FIXED) continue;
    const a = J.a[j], b = J.b[j], ma = im[a] > 0, mb = im[b] > 0;
    if (a === b || !(ma || mb)) continue;
    if (ma && at[a] !== mark) { at[a] = mark; uf[a] = a; head[a] = slots[a] = -1; }
    if (mb && at[b] !== mark) { at[b] = mark; uf[b] = b; head[b] = slots[b] = -1; }
    if (!(ma && mb)) { used[k] = 4; continue; }
    const ra = root(a), rb = root(b);
    if (ra === rb) {
      used[k] = 2;
      
      
      if (kinds[j] === BALL) for (let e = head[a]; e >= 0; e = next[e]) { const i = list[e >> 1]; if (kinds[i] === BALL && two[i] === 0 && (e & 1 ? J.a[i] : J.b[i]) === b) { two[i] = j + 1; used[k] = 0; break; } }
      continue;
    }
    uf[ra] = rb; used[k] = 1;
    next[k * 2] = head[a]; head[a] = k * 2; next[k * 2 + 1] = head[b]; head[b] = k * 2 + 1;
  }
  for (let k = 0; k < m; k++) if (used[k] === 1) walks(J.a[list[k]]);
  for (let k = 0; k < m; k++) {
    if (used[k] !== 4) continue;
    const j = list[k], up = im[J.a[j]] > 0, p = up ? J.a[j] : J.b[j];
    if (slots[p] < 0) slots[p] = slot(p);
    edge(j, slots[p], slot(up ? J.b[j] : J.a[j]), up ? 1 : -1);
  }
  if (tn > 0) group(0, 0);
  for (let k = 0; k < m; k++) {
    if (used[k] !== 2) continue;
    const j = list[k], jf = tn, bf = nb, p = slot(J.a[j]);
    edge(j, p, slot(J.b[j]), 1);
    group(jf, bf);
  }
  heldMass = 0;
  for (let i = 0; i < nb; i++) { const m = im[tbody[i]]; if (m > 0) heldMass += 1 / m; }
}
function walks(from) {
  const list = J.list, first = nb;
  let q = 0;
  slots[from] = slot(from); queue[0] = from;
  while (q >= 0) {
    const p = queue[q], e = head[p];
    if (e < 0) { fin[slots[p]] = nb; q--; continue; }
    head[p] = next[e];
    const k = e >> 1;
    if (used[k] !== 1) continue;
    used[k] = 3;
    
    const j = list[k], c = e & 1 ? J.a[j] : J.b[j];
    slots[c] = slot(c); top[slots[c]] = first; edge(j, slots[p], slots[c], e & 1 ? -1 : 1); queue[++q] = c;
  }
}

function rows(t) {
  const j = tj[t], o = t * TS, fo = j * JS, a = J.a[j], b = J.b[j], kind = J.kind[j], s = ts[t], c = s > 0 ? 3 : 0, p = 3 - c;
  const f = J.f, q = S.q, x = S.x, a3 = a * 3, b3 = b * 3, w = T, r = s * 0.2;
  tx[t] = tk[t] = -1;
  turn(q, a, f[fo], f[fo + 1], f[fo + 2], w, 0); turn(q, b, f[fo + 3], f[fo + 4], f[fo + 5], w, 3);
  tf[o] = w[c]; tf[o + 1] = w[c + 1]; tf[o + 2] = w[c + 2]; tf[o + 3] = w[p]; tf[o + 4] = w[p + 1]; tf[o + 5] = w[p + 2];
  tf[o + 93] = r * (x[b3] + w[3] - x[a3] - w[0]); tf[o + 94] = r * (x[b3 + 1] + w[4] - x[a3 + 1] - w[1]); tf[o + 95] = r * (x[b3 + 2] + w[5] - x[a3 + 2] - w[2]);
  const i = (kind === BALL && two[j]) - 1;
  if (kind === BALL && i < 0) return f[fo + 23] > 0 ? swings(t, j, 3) : 3;
  if (kind === FIXED) {
    
    const a4 = a * 4, b4 = b * 4, ax = q[a4], ay = q[a4 + 1], az = q[a4 + 2], aw = q[a4 + 3], fx = f[fo + 18], fy = f[fo + 19], fz = f[fo + 20], fw = f[fo + 21];
    
    const gx = aw * fx + ax * fw + ay * fz - az * fy, gy = aw * fy + ay * fw + az * fx - ax * fz, gz = aw * fz + az * fw + ax * fy - ay * fx, gw = aw * fw - ax * fx - ay * fy - az * fz;
    const bx = q[b4], by = q[b4 + 1], bz = q[b4 + 2], bw = q[b4 + 3], sg = (bw * gw + bx * gx + by * gy + bz * gz < 0 ? -2 : 2) * r;
    
    tf[o + 96] = sg * (gw * bx - bw * gx - (by * gz - bz * gy)); tf[o + 97] = sg * (gw * by - bw * gy - (bz * gx - bx * gz)); tf[o + 98] = sg * (gw * bz - bw * gz - (bx * gy - by * gx));
    tf[o + 6] = tf[o + 10] = tf[o + 14] = 1; tf[o + 7] = tf[o + 8] = tf[o + 9] = tf[o + 11] = tf[o + 12] = tf[o + 13] = 0;
    return 6;
  }
  
  if (i < 0) { turn(q, a, f[fo + 6], f[fo + 7], f[fo + 8], w, 6); turn(q, b, f[fo + 9], f[fo + 10], f[fo + 11], w, 9); } else {
    
    const g = i * JS, u = J.a[i] === a ? 0 : 3;
    turn(q, a, f[g + u] - f[fo], f[g + u + 1] - f[fo + 1], f[g + u + 2] - f[fo + 2], w, 6); turn(q, b, f[g + 3 - u] - f[fo + 3], f[g + 4 - u] - f[fo + 4], f[g + 5 - u] - f[fo + 5], w, 9);
    const l = 1 / Math.hypot(w[6], w[7], w[8]);
    if (!(l < 1e9)) return 3;
    for (let k = 6; k < 12; k++) w[k] *= l;
  }
  const nx = w[6], ny = w[7], nz = w[8], ex = ny * w[11] - nz * w[10], ey = nz * w[9] - nx * w[11], ez = nx * w[10] - ny * w[9];
  across(nx, ny, nz); const ux = UW[0], uy = UW[1], uz = UW[2], wx = UW[3], wy = UW[4], wz = UW[5];
  tf[o + 6] = ux; tf[o + 7] = uy; tf[o + 8] = uz; tf[o + 9] = wx; tf[o + 10] = wy; tf[o + 11] = wz;
  tf[o + 96] = r * (ex * ux + ey * uy + ez * uz); tf[o + 97] = r * (ex * wx + ey * wy + ez * wz);
  if (i >= 0) return f[fo + 23] > 0 ? swings(t, j, 5) : J.f[i * JS + 23] > 0 ? swings(t, i, 5) : 5;
  tf[o + 12] = nx; tf[o + 13] = ny; tf[o + 14] = nz; tf[o + 100] = tf[o + 101] = Infinity;
  if (f[fo + 22] < f[fo + 23]) {
    turn(q, a, f[fo + 12], f[fo + 13], f[fo + 14], w, 12); turn(q, b, f[fo + 15], f[fo + 16], f[fo + 17], w, 15);
    const cx = w[13] * w[17] - w[14] * w[16], cy = w[14] * w[15] - w[12] * w[17], cz = w[12] * w[16] - w[13] * w[15], angle = Math.atan2(cx * nx + cy * ny + cz * nz, w[12] * w[15] + w[13] * w[16] + w[14] * w[17]);
    tf[o + 100] = angle - f[fo + 22]; tf[o + 101] = f[fo + 23] - angle;
  }
  return holds(t, 5);
}

function swings(t, j, k) {
  const o = t * TS, n = o + 3 * k - 3, fo = j * JS, f = J.f, q = S.q, w = T;
  turn(q, J.a[j], f[fo + 6], f[fo + 7], f[fo + 8], w, 6); turn(q, J.b[j], f[fo + 9], f[fo + 10], f[fo + 11], w, 9);
  const nx = w[7] * w[11] - w[8] * w[10], ny = w[8] * w[9] - w[6] * w[11], nz = w[6] * w[10] - w[7] * w[9], sn = Math.sqrt(nx * nx + ny * ny + nz * nz), g = J.a[j] === J.a[tj[t]] ? 1 : -1;
  if (!(sn > 1e-9)) return k;
  tf[n] = (g * nx) / sn; tf[n + 1] = (g * ny) / sn; tf[n + 2] = (g * nz) / sn;
  tf[o + 100] = Infinity; tf[o + 101] = f[fo + 23] - Math.atan2(sn, w[6] * w[9] + w[7] * w[10] + w[8] * w[11]);
  return holds(t, k);
}





const PAST = 1e-9, most = (j) => (J.kind[j] === HINGE ? J.f[j * JS + 25] * PART : 0);

function holds(t, k) {
  const j = tj[t], o = t * TS, fo = j * JS, s = ts[t], cap = most(j), lo = tf[o + 100], hi = tf[o + 101];
  let is = J.on[j];
  if ((is === 1 && !(cap > 0)) || (is === 2 && lo === Infinity) || (is === 3 && hi === Infinity)) is = 0;
  if (is === 0 && Math.abs(J.f[fo + 36]) < cap) is = 1;
  
  if (is < 2) is = lo < -PAST ? 2 : hi < -PAST ? 3 : is;
  J.on[j] = is; tk[t] = k;
  if (is === 0) return k;
  tx[t] = k;
  tf[o + 99] = is === 1 ? -s * J.f[fo + 24] : 0;
  tf[o + 93 + k] = is === 2 ? s * 0.2 * lo : is === 3 ? -s * 0.2 * hi : 0;
  return k + 1;
}


function settles(ih) {
  sweeps(false, ih);
  if (judges()) { factors(); sweeps(false, ih); }
  const f = J.f;
  for (let t = 0; t < tn; t++) {
    if (tx[t] < 0) continue;
    const j = tj[t], fo = j * JS, is = J.on[j], all = f[fo + 36] + f[fo + 37], m = is === 1 ? all : pulls(j, all);
    if (is === 2 ? all <= m : is === 3 && all >= m) { const cap = most(j); J.on[j] = cap > 0 ? 1 : 0; tdir[top[tp[t]]] = tdir[top[tc[t]]] = 1; f[fo + 36] = all > cap ? cap : all < -cap ? -cap : all; f[fo + 37] = 0; } else { f[fo + 36] = m; f[fo + 37] = all - m; }
  }
}

function pulls(j, all) { const cap = most(j), to = J.f[j * JS + 24]; return to > 0 ? cap : to < 0 ? -cap : all > cap ? cap : all < -cap ? -cap : all; }
function judges() {
  const f = J.f, w = S.w, iw = S.iw;
  let anew = false;
  for (let t = 0; t < tn; t++) {
    const j = tj[t], is = J.on[j], o = t * TS, lo = tf[o + 100], hi = tf[o + 101];
    if (tk[t] < 0 || (is === 2 && !(lo < -PAST)) || (is === 3 && !(hi < -PAST))) continue;
    const n = o + 3 * tk[t] - 3, fo = j * JS, cap = most(j), a3 = J.a[j] * 3, b3 = J.b[j] * 3, x = tf[n], y = tf[n + 1], z = tf[n + 2];
    const by = x * (w[b3] - w[a3]) + y * (w[b3 + 1] - w[a3 + 1]) + z * (w[b3 + 2] - w[a3 + 2]), all = f[fo + 36] + f[fo + 37], off = cap > 0 ? 1 : 0;
    const to = is === 2 ? (all <= pulls(j, all) ? off : 2) : is === 3 ? (all >= pulls(j, all) ? off : 3) : by * PART < (lo > 0 ? -lo : -PAST) ? 2 : by * PART > (hi > 0 ? hi : PAST) ? 3 : is === 1 ? +!(Math.abs(all) > cap) : +(cap > 0 && (all > 0 ? by > f[fo + 24] : by < f[fo + 24]));
    if (to === is) continue;
    J.on[j] = to; anew = true;
    tdir[top[tp[t]]] = 1; tdir[top[tc[t]]] = 1;
    if (to !== 0) continue;
    
    const a6 = a3 * 2, b6 = b3 * 2, d = (f[fo + 36] = all > 0 ? cap : -cap) - all;
    f[fo + 37] = 0;
    w[a3] -= d * (iw[a6] * x + iw[a6 + 1] * y + iw[a6 + 2] * z); w[a3 + 1] -= d * (iw[a6 + 1] * x + iw[a6 + 3] * y + iw[a6 + 4] * z); w[a3 + 2] -= d * (iw[a6 + 2] * x + iw[a6 + 4] * y + iw[a6 + 5] * z);
    w[b3] += d * (iw[b6] * x + iw[b6 + 1] * y + iw[b6 + 2] * z); w[b3 + 1] += d * (iw[b6 + 1] * x + iw[b6 + 3] * y + iw[b6 + 4] * z); w[b3 + 2] += d * (iw[b6 + 2] * x + iw[b6 + 4] * y + iw[b6 + 5] * z);
  }
  return anew;
}


function inverts(m, out, p) {
  let most = 0;
  for (let i = 0; i < m; i++) if (DD[i * 7] > most) most = DD[i * 7];
  const least = most * 1e-12;
  for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) {
    let s = DD[i * 6 + j];
    for (let k = 0; k < j; k++) s -= LL[i * 6 + k] * LL[j * 6 + k];
    if (i !== j) LL[i * 6 + j] = s * ID[j]; else if (s > least) { LL[i * 7] = Math.sqrt(s); ID[i] = 1 / LL[i * 7]; } else LL[i * 7] = ID[i] = 0;
  }
  for (let j = 0; j < m; j++) { NN[j * 7] = ID[j]; for (let i = j + 1; i < m; i++) { let s = 0; for (let k = j; k < i; k++) s -= LL[i * 6 + k] * NN[k * 6 + j]; NN[i * 6 + j] = s * ID[i]; } }
  for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) { let s = 0; for (let k = i; k < m; k++) s += NN[k * 6 + i] * NN[k * 6 + j]; out[p + i * 6 + j] = out[p + j * 6 + i] = s; }
}


function gives(p, r, m, n, out, at) {
  const rx = tf[r], ry = tf[r + 1], rz = tf[r + 2];
  for (let i = 0; i < 6; i++) {
    const q = p + i * 6, o = at + i * 6, a = PHI[q + 3], b = PHI[q + 4], c = PHI[q + 5];
    out[o] = PHI[q] + rz * b - ry * c; out[o + 1] = PHI[q + 1] - rz * a + rx * c; out[o + 2] = PHI[q + 2] + ry * a - rx * b;
    for (let k = 3, e = n; k < m; k++, e += 3) out[o + k] = tf[e] * a + tf[e + 1] * b + tf[e + 2] * c;
  }
}

function closes(r, m, n, y, at, more) {
  const rx = tf[r], ry = tf[r + 1], rz = tf[r + 2];
  if (!more) DD.fill(0);
  for (let k = 0; k < m; k++) {
    const a = y[at + 18 + k], b = y[at + 24 + k], c = y[at + 30 + k];
    DD[k] += y[at + k] + rz * b - ry * c; DD[6 + k] += y[at + 6 + k] - rz * a + rx * c; DD[12 + k] += y[at + 12 + k] + ry * a - rx * b;
    for (let i = 3, e = n; i < m; i++, e += 3) DD[i * 6 + k] += tf[e] * a + tf[e + 1] * b + tf[e + 2] * c;
  }
}




function factors() {
  if (tn === 0) return;
  const im = S.im, iw = S.iw, lock = S.lock, treeEnd = ng > 0 ? grp[1] : 0;
  let anyDeep = false;
  if (meets) {
    for (let i = 0; i < nb; i++) if (top[i] === i && tdir[i] === 2) anyDeep = true;
    for (let t = 0; t < treeEnd; t++) {
      const r = top[tp[t]];
      if (tdir[r] === 1 && tcon[r] !== 0 && tw[t] !== J.on[tj[t]]) { tdir[r] = 2; anyDeep = true; }
    }
  }
  for (let i = 0; i < nb; i++) {
    if (tdir[top[i]] === 0) continue;
    const b = tbody[i], p = i * 36, b6 = b * 6;
    PHI.fill(0, p, p + 36);
    if (!(im[b] > 0)) { rank6[i] = 0; continue; }
    rank6[i] = (lock[b] & 3) === 0 ? 1 : 0;
    PHI[p] = PHI[p + 7] = PHI[p + 14] = im[b];
    PHI[p + 21] = iw[b6]; PHI[p + 22] = PHI[p + 27] = iw[b6 + 1]; PHI[p + 23] = PHI[p + 33] = iw[b6 + 2]; PHI[p + 28] = iw[b6 + 3]; PHI[p + 29] = PHI[p + 34] = iw[b6 + 4]; PHI[p + 35] = iw[b6 + 5];
  }
  for (let t = tn - 1; t >= 0; t--) {
    const pt = tp[t], rt = top[pt];
    if (tdir[rt] === 0) continue;
    const o = t * TS, m = tm[t] = rows(t), ct = tc[t], W = o + 15, I = o + 51;
    gives(ct * 36, o, m, o + 6, YY, 0); closes(o, m, o + 6, YY, 0, false);
    if (tdir[rt] === 2 && t < treeEnd) { branches(t, m); tw[t] = J.on[tj[t]]; }
    if (rank6[ct] === 0) rank6[pt] = 0;
    const p = pt * 36;
    gives(p, o + 3, m, o + 6, tf, W); closes(o + 3, m, o + 6, tf, W, true);
    if (!(im[tbody[ct]] > 0)) for (let k = 0; k < 15; k += 7) DD[k] += 0.405 / heldMass;
    inverts(m, tf, I);
    for (let r = 0; r < 6; r++) for (let k = 0; k < m; k++) { let s = 0; for (let n = 0; n < m; n++) s += tf[W + r * 6 + n] * tf[I + n * 6 + k]; YY[r * 6 + k] = s; }
    for (let r = 0; r < 6; r++) for (let n = 0; n <= r; n++) { let s = 0; for (let k = 0; k < m; k++) s += YY[r * 6 + k] * tf[W + n * 6 + k]; PHI[p + r * 6 + n] -= s; if (n !== r) PHI[p + n * 6 + r] -= s; }
  }
  if (anyDeep) wholes(treeEnd);
  tdir.fill(0, 0, nb);
}




const XI = new Float64Array(36), ZZ = new Float64Array(36);
function branches(t, m) {
  const o = t * TS, ct = tc[t], c = ct * 36, e = t * 36;
  
  if (m === 6 && rank6[ct] === 1 && J.kind[tj[t]] !== BALL) {
    const dx = tf[o + 3] - tf[o], dy = tf[o + 4] - tf[o + 1], dz = tf[o + 5] - tf[o + 2];
    trigid[t] = 1;
    BH.fill(0, e, e + 36);
    TT.fill(0, e, e + 36);
    TT[e] = TT[e + 7] = TT[e + 14] = TT[e + 21] = TT[e + 28] = TT[e + 35] = 1;
    TT[e + 4] = dz; TT[e + 5] = -dy;
    TT[e + 9] = -dz; TT[e + 11] = dx;
    TT[e + 15] = dy; TT[e + 16] = -dx;
    return;
  }
  trigid[t] = 0;
  const rx = tf[o + 3], ry = tf[o + 4], rz = tf[o + 5];
  inverts(m, XI, 0);
  for (let r = 0; r < 6; r++) for (let k = 0; k < m; k++) { let s = 0; for (let n = 0; n < m; n++) s += YY[r * 6 + n] * XI[n * 6 + k]; ZZ[r * 6 + k] = s; }
  for (let r = 0; r < 6; r++) {
    for (let n = 0; n < 6; n++) { let s = 0; for (let k = 0; k < m; k++) s += ZZ[r * 6 + k] * YY[n * 6 + k]; BH[e + r * 6 + n] = PHI[c + r * 6 + n] - s; }
    const z = r * 6, a = ZZ[z], b = ZZ[z + 1], d = ZZ[z + 2];
    let x = d * ry - b * rz, y = a * rz - d * rx, w = b * rx - a * ry;
    for (let k = 3, n = o + 6; k < m; k++, n += 3) { x += ZZ[z + k] * tf[n]; y += ZZ[z + k] * tf[n + 1]; w += ZZ[z + k] * tf[n + 2]; }
    TT[e + z] = a; TT[e + z + 1] = b; TT[e + z + 2] = d; TT[e + z + 3] = x; TT[e + z + 4] = y; TT[e + z + 5] = w;
  }
}

function wholes(treeEnd) {
  for (let i = 0; i < nb; i++) if (top[i] === i && tdir[i] === 2) for (let k = i * 36, e = k + 36; k < e; k++) ALL[k] = PHI[k];
  for (let t = 0; t < treeEnd; t++) {
    const pt = tp[t], ct = tc[t];
    if (top[ct] === ct || tdir[top[pt]] !== 2) continue;
    const e = t * 36, p = pt * 36, c = ct * 36;
    if (trigid[t] === 1) {
      
      const dx = TT[e + 11], dy = TT[e + 15], dz = TT[e + 4];
      const c00 = ALL[p + 21], c01 = ALL[p + 22], c02 = ALL[p + 23], c11 = ALL[p + 28], c12 = ALL[p + 29], c22 = ALL[p + 35];
      const b00 = ALL[p + 3], b01 = ALL[p + 4], b02 = ALL[p + 5], b10 = ALL[p + 9], b11 = ALL[p + 10], b12 = ALL[p + 11], b20 = ALL[p + 15], b21 = ALL[p + 16], b22 = ALL[p + 17];
      const d00 = b00 + dz * c01 - dy * c02, d01 = b01 + dz * c11 - dy * c12, d02 = b02 + dz * c12 - dy * c22;
      const d10 = b10 - dz * c00 + dx * c02, d11 = b11 - dz * c01 + dx * c12, d12 = b12 - dz * c02 + dx * c22;
      const d20 = b20 + dy * c00 - dx * c01, d21 = b21 + dy * c01 - dx * c11, d22 = b22 + dy * c02 - dx * c12;
      ALL[c] = ALL[p] + (dz * b01 - dy * b02) + (dz * d01 - dy * d02);
      ALL[c + 1] = ALL[c + 6] = ALL[p + 6] + (-dz * b00 + dx * b02) + (dz * d11 - dy * d12);
      ALL[c + 7] = ALL[p + 7] + (-dz * b10 + dx * b12) + (-dz * d10 + dx * d12);
      ALL[c + 2] = ALL[c + 12] = ALL[p + 12] + (dy * b00 - dx * b01) + (dz * d21 - dy * d22);
      ALL[c + 8] = ALL[c + 13] = ALL[p + 13] + (dy * b10 - dx * b11) + (-dz * d20 + dx * d22);
      ALL[c + 14] = ALL[p + 14] + (dy * b20 - dx * b21) + (dy * d20 - dx * d21);
      ALL[c + 3] = ALL[c + 18] = d00; ALL[c + 4] = ALL[c + 24] = d01; ALL[c + 5] = ALL[c + 30] = d02;
      ALL[c + 9] = ALL[c + 19] = d10; ALL[c + 10] = ALL[c + 25] = d11; ALL[c + 11] = ALL[c + 31] = d12;
      ALL[c + 15] = ALL[c + 20] = d20; ALL[c + 16] = ALL[c + 26] = d21; ALL[c + 17] = ALL[c + 32] = d22;
      ALL[c + 21] = c00; ALL[c + 22] = ALL[c + 27] = c01; ALL[c + 23] = ALL[c + 33] = c02;
      ALL[c + 28] = c11; ALL[c + 29] = ALL[c + 34] = c12; ALL[c + 35] = c22;
    } else {
      for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) { let s = 0; for (let k = 0; k < 6; k++) s += TT[e + r * 6 + k] * ALL[p + k * 6 + n]; YY[r * 6 + n] = s; }
      for (let r = 0; r < 6; r++) for (let n = 0; n <= r; n++) { let s = BH[e + r * 6 + n]; for (let k = 0; k < 6; k++) s += YY[r * 6 + k] * TT[e + n * 6 + k]; ALL[c + r * 6 + n] = ALL[c + n * 6 + r] = s; }
    }
    
    if (hold[pt] === pt) continue;
    const ge = te[pt], g = ge * 36;
    if (trigid[t] === 1 && trigid[ge] === 1) {
      TT[e + 4] += TT[g + 4]; TT[e + 5] += TT[g + 5]; TT[e + 9] += TT[g + 9];
      TT[e + 11] += TT[g + 11]; TT[e + 15] += TT[g + 15]; TT[e + 16] += TT[g + 16];
    } else {
      for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) { let s = 0; for (let k = 0; k < 6; k++) s += TT[e + r * 6 + k] * TT[g + k * 6 + n]; YY[r * 6 + n] = s; }
      for (let k = 0; k < 36; k++) TT[e + k] = YY[k];
    }
  }
  if (touched) for (let m = 0; m < S.nm; m++) {
    if (S.mF[m * MS + 57] === 0) continue;
    const a = S.mA[m], b = S.mB[m];
    if ((within(a) && tdir[top[slots[a]]] === 2) || (within(b) && tdir[top[slots[b]]] === 2)) weighs(m);
  }
}
function within(i) { return i < at.length && at[i] === mark && slots[i] >= 0; }






function enters(i) {
  if (!within(i)) return;
  const s = slots[i], h = hold[s];
  let c = cur[top[s]], k = 0;
  while (h < c || h >= fin[c]) c = climbs(c);
  for (let u = s; u !== c; u = hold[tp[te[u]]]) st[k++] = u;
  while (k > 0) comesTo(st[--k]);
  cur[top[s]] = h;
  holdsAll(s);
}
function climbs(c) {
  const e = te[c] * 36, p = hold[tp[te[c]]], c6 = c * 6, p6 = p * 6, L = p * 36;
  for (let k = 0; k < 6; k++) { let q = 0; for (let r = 0; r < 6; r++) q += TT[e + r * 6 + k] * (FS[c6 + r] - FD[c6 + r]); JR[k] = q; FS[p6 + k] += q; }
  for (let r = 0; r < 6; r++) { FD[c6 + r] = FS[c6 + r]; let q = 0; for (let k = 0; k < 6; k++) q += ALL[L + r * 6 + k] * JR[k]; DU[p6 + r] += q; }
  return p;
}
function comesTo(u) {
  const e = te[u] * 36, p6 = hold[tp[te[u]]] * 6, u6 = u * 6;
  for (let r = 0; r < 6; r++) { let q = 0; for (let k = 0; k < 6; k++) q += TT[e + r * 6 + k] * DU[p6 + k] + BH[e + r * 6 + k] * FS[u6 + k]; DU[u6 + r] = q; }
}
function holdsAll(s) {
  const v = S.v, w = S.w, b3 = tbody[s] * 3, s6 = s * 6;
  for (let k = 0; k < 3; k++) { v[b3 + k] += DU[s6 + k] - DA[s6 + k]; w[b3 + k] += DU[s6 + 3 + k] - DA[s6 + 3 + k]; }
  for (let k = s6; k < s6 + 6; k++) DA[k] = DU[k];
}

export const LAID = new Float64Array(9);
const JR = new Float64Array(6);
function lays(a, b) {
  const v = S.v, w = S.w, iw = S.iw;
  
  let n = 0; while (n < 9 && LAID[n] === 0) n++;
  if (n === 9) return;
  for (let side = 1; side >= 0; side--) {
    const i = side === 0 ? a : b, g = side === 0 ? -1 : 1, o = side === 0 ? 3 : 6, m = S.im[i], i3 = i * 3, i6 = i * 6;
    if (!(m > 0)) continue;
    if (within(i)) {
      enters(i);
      for (let k = 0; k < 3; k++) { JR[k] = g * LAID[k]; JR[3 + k] = g * LAID[o + k]; }
      const s = slots[i], s6 = s * 6, L = s * 36;
      for (let r = 0; r < 6; r++) { FS[s6 + r] += JR[r]; let q = 0; for (let k = 0; k < 6; k++) q += ALL[L + r * 6 + k] * JR[k]; DU[s6 + r] += q; }
      holdsAll(s);
      if (hold[s] !== s) climbs(s);
      continue;
    }
    const x = g * LAID[o], y = g * LAID[o + 1], z = g * LAID[o + 2];
    v[i3] += g * m * LAID[0]; v[i3 + 1] += g * m * LAID[1]; v[i3 + 2] += g * m * LAID[2];
    w[i3] += iw[i6] * x + iw[i6 + 1] * y + iw[i6 + 2] * z; w[i3 + 1] += iw[i6 + 1] * x + iw[i6 + 3] * y + iw[i6 + 4] * z; w[i3 + 2] += iw[i6 + 2] * x + iw[i6 + 4] * y + iw[i6 + 5] * z;
  }
  enters(b);
}

function leaves() {
  if (!meets) return;
  for (let s = 0; s < nb; s = fin[s]) {
    if (tcon[s] === 0 || top[s] !== s || !within(tbody[s]) || slots[tbody[s]] !== s) continue;
    for (let c = cur[s]; c !== s; ) c = climbs(c);
    cur[s] = s; holdsAll(s);
    for (let u = s + 1; u < fin[s]; u++) { comesTo(u); holdsAll(u); }
    for (let k = s * 6, e = fin[s] * 6; k < e; k++) FS[k] = FD[k] = DU[k] = DA[k] = 0;
  }
}

function sorts(order, n) {
  if (!meets) return;
  if (nx.length < n) nx = new Int32Array(S.mcap);
  else if (nx.length > 1024 && nx.length > S.mcap * 2) nx = new Int32Array(Math.max(256, S.mcap));
  let k = 0;
  for (let i = 0; i < n; i++) {
    const m = order[i];
    if (S.mF[m * MS + 57] !== 1) { order[k++] = m; continue; }
    const s = slots[within(S.mA[m]) ? S.mA[m] : S.mB[m]];
    nx[m] = hd[s]; hd[s] = m;
  }
  for (let s = 0; k < n; s++) { for (let m = hd[s]; m >= 0; m = nx[m]) order[k++] = m; hd[s] = -1; }
}

const YT = new Float64Array(12);
function given(i, o) {
  const im = S.im[i], iw = S.iw, i6 = i * 6;
  if (!(im > 0)) { for (let r = 0; r < 6; r++) YT[o + r] = 0; return; }
  if (within(i)) { const L = slots[i] * 36; for (let r = 0; r < 6; r++) { let q = 0; for (let k = 0; k < 6; k++) q += ALL[L + r * 6 + k] * JR[k]; YT[o + r] = q; } return; }
  YT[o] = im * JR[0]; YT[o + 1] = im * JR[1]; YT[o + 2] = im * JR[2];
  YT[o + 3] = iw[i6] * JR[3] + iw[i6 + 1] * JR[4] + iw[i6 + 2] * JR[5]; YT[o + 4] = iw[i6 + 1] * JR[3] + iw[i6 + 3] * JR[4] + iw[i6 + 4] * JR[5]; YT[o + 5] = iw[i6 + 2] * JR[3] + iw[i6 + 4] * JR[4] + iw[i6 + 5] * JR[5];
}

function gaveBoth(a, b, F, n, A, g, o) {
  for (let side = 0; side < 2; side++) { JR[0] = F[n]; JR[1] = F[n + 1]; JR[2] = F[n + 2]; JR[3] = A[g + side * 3]; JR[4] = A[g + side * 3 + 1]; JR[5] = A[g + side * 3 + 2]; given(side === 0 ? a : b, o + side * 6); }
}
function weighs(m) {
  const a = S.mA[m], b = S.mB[m], n = S.mN[m], f = m * MS, F = S.mF, P = S.pF, mK = S.mK, nx = F[f], ny = F[f + 1], nz = F[f + 2];
  let at = m * 20;
  for (let k = 0; k < n; k++) {
    const q = (m * 4 + k) * PS;
    gaveBoth(a, b, F, f, P, q, 0);
    for (let j = 0; j <= k; j++) {
      const u = (m * 4 + j) * PS, ka = nx * YT[0] + ny * YT[1] + nz * YT[2] + P[u] * YT[3] + P[u + 1] * YT[4] + P[u + 2] * YT[5], kb = nx * YT[6] + ny * YT[7] + nz * YT[8] + P[u + 3] * YT[9] + P[u + 4] * YT[10] + P[u + 5] * YT[11];
      mK[at++] = ka + kb;
    }
    P[q + 13] = mK[at - 1] > 0 ? 1 / mK[at - 1] : 0;
  }
  for (let t = 0; t < 2; t++) {
    const o = f + 15 + t * 13, u = f + 3 + t * 3;
    gaveBoth(a, b, F, u, F, o, 0);
    const k = F[u] * (YT[0] + YT[6]) + F[u + 1] * (YT[1] + YT[7]) + F[u + 2] * (YT[2] + YT[8]) + F[o] * YT[3] + F[o + 1] * YT[4] + F[o + 2] * YT[5] + F[o + 3] * YT[9] + F[o + 4] * YT[10] + F[o + 5] * YT[11];
    F[o + 12] = k > 0 ? 1 / k : 0;
  }
  let kt = 0, k3 = 0;
  const im = S.im, iw = S.iw;
  for (let side = 0; side < 2; side++) {
    const i = side === 0 ? a : b;
    if (!(im[i] > 0)) continue;
    let a00, a01, a02, a11, a12, a22;
    if (within(i)) { const L = slots[i] * 36; a00 = ALL[L + 21]; a01 = ALL[L + 22]; a02 = ALL[L + 23]; a11 = ALL[L + 28]; a12 = ALL[L + 29]; a22 = ALL[L + 35]; }
    else { const i6 = i * 6; a00 = iw[i6]; a01 = iw[i6 + 1]; a02 = iw[i6 + 2]; a11 = iw[i6 + 3]; a12 = iw[i6 + 4]; a22 = iw[i6 + 5]; }
    k3 += a00 + a11 + a22;
    kt += a00 * nx * nx + a11 * ny * ny + a22 * nz * nz + 2 * (a01 * nx * ny + a02 * nx * nz + a12 * ny * nz);
  }
  F[f + 47] = kt > 0 ? 1 / kt : 0; F[f + 53] = k3 > 0 ? 1 / k3 : 0;
}





let ns = 0, stiffs = new Int32Array(16), GL = new Float64Array(0);
function stiffens(h) {
  const f = J.f, im = S.im, ii = S.ii, iw = S.iw, w = S.w, R = S.R;
  
  for (let k = 0; k < ns; k++) turned(stiffs[k]);
  ns = 0;
  if (GL.length < im.length * 3) GL = new Float64Array(im.length * 3);
  for (let t = 0; t < tn; t++) {
    const fo = tj[t] * JS, p = h * Math.sqrt(f[fo + 30] * f[fo + 30] + f[fo + 31] * f[fo + 31] + f[fo + 32] * f[fo + 32]);
    if (!(p > 0)) continue;
    for (let side = 0; side < 2; side++) {
      const i = side === 0 ? J.a[tj[t]] : J.b[tj[t]], o = fo + side * 3, x = f[o], y = f[o + 1], z = f[o + 2], r2 = x * x + y * y + z * z;
      if (!(im[i] > 0) || !(r2 > 0)) continue;
      const k = p / Math.sqrt(r2);
      GL[i * 3] += k * (r2 - x * x); GL[i * 3 + 1] += k * (r2 - y * y); GL[i * 3 + 2] += k * (r2 - z * z);
    }
  }
  for (let s = 0; s < nb; s++) {
    const i = tbody[s], i3 = i * 3, i6 = i * 6, i9 = i * 9, gx = GL[i3] * ii[i6], gy = GL[i3 + 1] * ii[i6 + 3], gz = GL[i3 + 2] * ii[i6 + 5];
    GL.fill(0, i3, i3 + 3);
    
    if (!(gx > 1 || gy > 1 || gz > 1) || ii[i6 + 1] !== 0 || ii[i6 + 2] !== 0 || ii[i6 + 4] !== 0) continue;
    if (ns === stiffs.length) { const a = new Int32Array(ns * 2); a.set(stiffs); stiffs = a; }
    stiffs[ns++] = i;
    tdir[top[s]] = tcon[top[s]] ? 2 : 1;
    turned(i);
    iw.fill(0, i6, i6 + 6);
    let x = 0, y = 0, z = 0;
    for (let n = 0; n < 3; n++) {
      const g = n === 0 ? gx : n === 1 ? gy : gz, share = g > 1 ? 1 / g : 1, c = ii[i6 + (n === 0 ? 0 : n === 1 ? 3 : 5)] * share;
      const ax = R[i9 + n * 3], ay = R[i9 + n * 3 + 1], az = R[i9 + n * 3 + 2], l = (w[i3] * ax + w[i3 + 1] * ay + w[i3 + 2] * az) * share;
      x += l * ax; y += l * ay; z += l * az;
      iw[i6] += c * ax * ax; iw[i6 + 1] += c * ax * ay; iw[i6 + 2] += c * ax * az; iw[i6 + 3] += c * ay * ay; iw[i6 + 4] += c * ay * az; iw[i6 + 5] += c * az * az;
    }
    w[i3] = x; w[i3 + 1] = y; w[i3 + 2] = z;
  }
}



let PV = new Float64Array(0), PW = PV;
function sweeps(drawn, ih) {
  const v = drawn ? PV : S.v, w = drawn ? PW : S.w, im = S.im, iw = S.iw, f = J.f;
  for (let g = 0; g < ng; g++) {
    const jf = grp[g * 4], jt = grp[g * 4 + 1], bf = grp[g * 4 + 2], bt = grp[g * 4 + 3];
    for (let i = bf; i < bt; i++) { const b3 = tbody[i] * 3, u = i * 6; UH[u] = v[b3]; UH[u + 1] = v[b3 + 1]; UH[u + 2] = v[b3 + 2]; UH[u + 3] = w[b3]; UH[u + 4] = w[b3 + 1]; UH[u + 5] = w[b3 + 2]; OM.fill(0, u, u + 6); }
    for (let t = jt - 1; t >= jf; t--) {
      const o = t * TS, m = tm[t], c = tc[t] * 6, p = tp[t] * 6, E = o + 87, x = tx[t];
      let rx = tf[o], ry = tf[o + 1], rz = tf[o + 2], ax = UH[c + 3], ay = UH[c + 4], az = UH[c + 5];
      let e0 = UH[c] + ay * rz - az * ry, e1 = UH[c + 1] + az * rx - ax * rz, e2 = UH[c + 2] + ax * ry - ay * rx;
      rx = tf[o + 3]; ry = tf[o + 4]; rz = tf[o + 5];
      const bx = UH[p + 3], by = UH[p + 4], bz = UH[p + 5];
      e0 -= UH[p] + by * rz - bz * ry; e1 -= UH[p + 1] + bz * rx - bx * rz; e2 -= UH[p + 2] + bx * ry - by * rx; ax -= bx; ay -= by; az -= bz;
      if (drawn) { e0 += tf[o + 93]; e1 += tf[o + 94]; e2 += tf[o + 95]; }
      tf[E] = e0; tf[E + 1] = e1; tf[E + 2] = e2;
      for (let k = 3, n = o + 6; k < m; k++, n += 3) tf[E + k] = tf[n] * ax + tf[n + 1] * ay + tf[n + 2] * az + (drawn ? tf[o + 93 + k] : k === x ? tf[o + 99] : 0);
      for (let k = 0; k < m; k++) { let s = 0; for (let n = 0; n < m; n++) s += tf[o + 51 + k * 6 + n] * tf[E + n]; EE[k] = s; }
      for (let r = 0; r < 6; r++) { let s = 0; for (let k = 0; k < m; k++) s += tf[o + 15 + r * 6 + k] * EE[k]; UH[p + r] += s; }
    }
    for (let t = jf; t < jt; t++) {
      const o = t * TS, m = tm[t], c = tc[t] * 6, p = tp[t] * 6, fo = tj[t] * JS, s = ts[t], x = tx[t];
      for (let k = 0; k < m; k++) { let e = tf[o + 87 + k]; for (let r = 0; r < 6; r++) e -= tf[o + 15 + r * 6 + k] * OM[p + r]; EE[k] = e; }
      for (let k = 0; k < m; k++) { let l = 0; for (let n = 0; n < m; n++) l -= tf[o + 51 + k * 6 + n] * EE[n]; LA[k] = l; }
      const l0 = LA[0], l1 = LA[1], l2 = LA[2];
      let t0 = 0, t1 = 0, t2 = 0;
      for (let k = 3, n = o + 6; k < m; k++, n += 3) { t0 += tf[n] * LA[k]; t1 += tf[n + 1] * LA[k]; t2 += tf[n + 2] * LA[k]; }
      let rx = tf[o], ry = tf[o + 1], rz = tf[o + 2];
      OM[c] += l0; OM[c + 1] += l1; OM[c + 2] += l2; OM[c + 3] += ry * l2 - rz * l1 + t0; OM[c + 4] += rz * l0 - rx * l2 + t1; OM[c + 5] += rx * l1 - ry * l0 + t2;
      rx = tf[o + 3]; ry = tf[o + 4]; rz = tf[o + 5]; OM[p] -= l0; OM[p + 1] -= l1; OM[p + 2] -= l2; OM[p + 3] -= ry * l2 - rz * l1 + t0; OM[p + 4] -= rz * l0 - rx * l2 + t1; OM[p + 5] -= rx * l1 - ry * l0 + t2;
      
      
      if (drawn) continue;
      
      if (x >= 0) { const n = o + 3 * x - 3, l = LA[x]; t0 -= tf[n] * l; t1 -= tf[n + 1] * l; t2 -= tf[n + 2] * l; f[fo + 36] += s * l; }
      f[fo + 30] += s * l0; f[fo + 31] += s * l1; f[fo + 32] += s * l2; f[fo + 33] += s * t0; f[fo + 34] += s * t1; f[fo + 35] += s * t2;
      const held = Math.sqrt(f[fo + 30] * f[fo + 30] + f[fo + 31] * f[fo + 31] + f[fo + 32] * f[fo + 32]) * ih;
      if (held > f[fo + 39]) f[fo + 39] = held;
    }
    for (let i = bf; i < bt; i++) {
      const b = tbody[i], b3 = b * 3, b6 = b * 6, u = i * 6, m = im[b], x = OM[u + 3], y = OM[u + 4], z = OM[u + 5];
      if (!(m > 0)) continue;
      v[b3] += m * OM[u]; v[b3 + 1] += m * OM[u + 1]; v[b3 + 2] += m * OM[u + 2];
      w[b3] += iw[b6] * x + iw[b6 + 1] * y + iw[b6 + 2] * z; w[b3 + 1] += iw[b6 + 1] * x + iw[b6 + 3] * y + iw[b6 + 4] * z; w[b3 + 2] += iw[b6 + 2] * x + iw[b6 + 4] * y + iw[b6 + 5] * z;
    }
  }
}


function draws() {
  const x = S.x, q = S.q, dp = S.dp, da = S.da, n = S.im.length * 3;
  if (PV.length < n) { PV = new Float64Array(n); PW = new Float64Array(n); }
  sweeps(true, 0);
  for (let i = 0; i < nb; i++) {
    const b = tbody[i], b3 = b * 3, b4 = b * 4, dx = PV[b3], dy = PV[b3 + 1], dz = PV[b3 + 2], ax = PW[b3], ay = PW[b3 + 1], az = PW[b3 + 2];
    if (dx === 0 && dy === 0 && dz === 0 && ax === 0 && ay === 0 && az === 0) continue;
    PV[b3] = PV[b3 + 1] = PV[b3 + 2] = PW[b3] = PW[b3 + 1] = PW[b3 + 2] = 0;
    x[b3] += dx; x[b3 + 1] += dy; x[b3 + 2] += dz; dp[b3] += dx; dp[b3 + 1] += dy; dp[b3 + 2] += dz; da[b3] += ax; da[b3 + 1] += ay; da[b3 + 2] += az;
    const qx = q[b4], qy = q[b4 + 1], qz = q[b4 + 2], qw = q[b4 + 3], nx = qx + 0.5 * (ax * qw + ay * qz - az * qy), ny = qy + 0.5 * (ay * qw + az * qx - ax * qz), nz = qz + 0.5 * (az * qw + ax * qy - ay * qx), nw = qw - 0.5 * (ax * qx + ay * qy + az * qz), l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
    q[b4] = nx * l; q[b4 + 1] = ny * l; q[b4 + 2] = nz * l; q[b4 + 3] = nw * l;
  }
}


function solve(h, bias) {
  const f = J.f, list = J.list, x = S.x, q = S.q, t = T, rate = bias ? 0.2 / h : 0, ih = 1 / h, BIG = 1e30;
  
  if (!bias || fresh || stirred) settles(ih);
  fresh = stirred = false;
  for (let n = 0; n < J.m; n++) {
    const j = list[n], o = j * JS, a = J.a[j], b = J.b[j], a3 = a * 3, b3 = b * 3, kind = J.kind[j];
    
    if (kind <= FIXED) continue;
    turn(q, a, f[o], f[o + 1], f[o + 2], t, 0); turn(q, b, f[o + 3], f[o + 4], f[o + 5], t, 3);
    const rax = t[0], ray = t[1], raz = t[2], rbx = t[3], rby = t[4], rbz = t[5];
    const dx = x[b3] + rbx - x[a3] - rax, dy = x[b3 + 1] + rby - x[a3 + 1] - ray, dz = x[b3 + 2] + rbz - x[a3 + 2] - raz;
    if (kind === ROPE || kind === SPRING) {
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (len < 1e-9) continue;
      const nx = dx / len, ny = dy / len, nz = dz / len;
      if (kind === SPRING) {
        
        
        const off = len > f[o + 23] ? len - f[o + 23] : len < f[o + 22] ? len - f[o + 22] : 0, give = 1 / (h * (f[o + 27] + h * f[o + 26]));
        pushes(a, b, nx, ny, nz, rax, ray, raz, rbx, rby, rbz, -off * h * f[o + 26] * give, f, o + 38, -BIG, BIG, give);
      } else {
        
        const over = len - f[o + 23], under = f[o + 22] - len;
        if (under > over) pushes(a, b, nx, ny, nz, rax, ray, raz, rbx, rby, rbz, under > 0 ? rate * under : under * ih, f, o + 38, 0, BIG, 0);
        else pushes(a, b, nx, ny, nz, rax, ray, raz, rbx, rby, rbz, over > 0 ? -rate * over : -over * ih, f, o + 38, -BIG, 0, 0);
      }
      const held = Math.abs(f[o + 38]) * ih; if (held > f[o + 39]) f[o + 39] = held;
      continue;
    }
    
    
    
    turn(q, a, f[o + 6], f[o + 7], f[o + 8], t, 6);
    const sx = t[6], sy = t[7], sz = t[8], gax = rax + dx, gay = ray + dy, gaz = raz + dz;
    
    across(sx, sy, sz); const ux = UW[0], uy = UW[1], uz = UW[2], wx = UW[3], wy = UW[4], wz = UW[5];
    pushes(a, b, ux, uy, uz, gax, gay, gaz, rbx, rby, rbz, -rate * (dx * ux + dy * uy + dz * uz), f, o + 30, -BIG, BIG, 0);
    pushes(a, b, wx, wy, wz, gax, gay, gaz, rbx, rby, rbz, -rate * (dx * wx + dy * wy + dz * wz), f, o + 31, -BIG, BIG, 0);
    const along = dx * sx + dy * sy + dz * sz;
    if (kind === WHEEL) {
      if (f[o + 26] > 0) { const give = 1 / (h * (f[o + 27] + h * f[o + 26])); pushes(a, b, sx, sy, sz, gax, gay, gaz, rbx, rby, rbz, -along * h * f[o + 26] * give, f, o + 38, -BIG, BIG, give); }
      axle(q, a, f, o, t); turn(q, b, f[o + 9], f[o + 10], f[o + 11], t, 12);
      leans(a, b, t[9], t[10], t[11], t[12], t[13], t[14], rate, f, o);
      if (f[o + 25] > 0) turns(a, b, t[9], t[10], t[11], f[o + 24], f, o + 36, -f[o + 25] * h, f[o + 25] * h);
    } else {
      const a4 = a * 4, b4 = b * 4, ax = q[a4], ay = q[a4 + 1], az = q[a4 + 2], aw = q[a4 + 3], fx = f[o + 18], fy = f[o + 19], fz = f[o + 20], fw = f[o + 21];
      const gx = aw * fx + ax * fw + ay * fz - az * fy, gy = aw * fy + ay * fw + az * fx - ax * fz, gz = aw * fz + az * fw + ax * fy - ay * fx, gw = aw * fw - ax * fx - ay * fy - az * fz;
      const bx = q[b4], by = q[b4 + 1], bz = q[b4 + 2], bw = q[b4 + 3], sg = (bw * gw + bx * gx + by * gy + bz * gz < 0 ? -2 : 2) * rate;
      turns(a, b, 1, 0, 0, -sg * (gw * bx - bw * gx - (by * gz - bz * gy)), f, o + 33, -BIG, BIG); turns(a, b, 0, 1, 0, -sg * (gw * by - bw * gy - (bz * gx - bx * gz)), f, o + 34, -BIG, BIG); turns(a, b, 0, 0, 1, -sg * (gw * bz - bw * gz - (bx * gy - by * gx)), f, o + 35, -BIG, BIG);
      if (f[o + 25] > 0) pushes(a, b, sx, sy, sz, gax, gay, gaz, rbx, rby, rbz, f[o + 24], f, o + 36, -f[o + 25] * h, f[o + 25] * h, 0);
    }
    if (f[o + 22] < f[o + 23]) {
      const lo = along - f[o + 22], hi = f[o + 23] - along;
      if (lo < hi) pushes(a, b, sx, sy, sz, gax, gay, gaz, rbx, rby, rbz, lo > 0 ? -lo * ih : -rate * lo, f, o + 37, 0, BIG, 0); else pushes(a, b, sx, sy, sz, gax, gay, gaz, rbx, rby, rbz, hi > 0 ? hi * ih : rate * hi, f, o + 37, -BIG, 0, 0);
    }
    const held = Math.sqrt(f[o + 30] * f[o + 30] + f[o + 31] * f[o + 31] + (f[o + 38] + f[o + 37]) * (f[o + 38] + f[o + 37])) * ih;
    if (held > f[o + 39]) f[o + 39] = held;
  }
}

function leans(a, b, nx, ny, nz, mx, my, mz, rate, f, o) {
  
  const ex = ny * mz - nz * my, ey = nz * mx - nx * mz, ez = nx * my - ny * mx;
  across(nx, ny, nz); const ux = UW[0], uy = UW[1], uz = UW[2], wx = UW[3], wy = UW[4], wz = UW[5];
  
  const o1 = f[o + 33] * ux + f[o + 34] * uy + f[o + 35] * uz, o2 = f[o + 33] * wx + f[o + 34] * wy + f[o + 35] * wz;
  T[21] = o1; T[22] = o2;
  turns(a, b, ux, uy, uz, -rate * (ex * ux + ey * uy + ez * uz), T, 21, -1e30, 1e30);
  turns(a, b, wx, wy, wz, -rate * (ex * wx + ey * wy + ez * wz), T, 22, -1e30, 1e30);
  f[o + 33] = T[21] * ux + T[22] * wx; f[o + 34] = T[21] * uy + T[22] * wy; f[o + 35] = T[21] * uz + T[22] * wz;
}


function joins(isl) {
  const list = J.list, kind = S.kind;
  for (let k = 0; k < J.m; k++) {
    const j = list[k], a = J.a[j], b = J.b[j];
    if (kind[a] !== 3 || kind[b] !== 3) continue;
    let ra = a, rb = b;
    while (isl[ra] !== ra) ra = isl[ra];
    while (isl[rb] !== rb) rb = isl[rb];
    if (ra !== rb) isl[ra] = rb;
  }
}

S.joints = { prepare, warms, solve, within, weighs, sorts, enters, lays, leaves, LAID, joins, joined, get m() { return J.m; } };

;$run.rule=2;$module("physics/joints.library.js",$m,{});
