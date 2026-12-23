import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ring.js";$run.rule=3;
export const RING = new Float64Array(3 * 64), CUT = new Float64Array(3 * 66), BROAD = new Float64Array(1);

const INTO = 1e-5;

const MET = new Float64Array(9);

export function edge(R, P, j, k) {
  const ux = R.ux, uz = R.uz, ax = P[j], az = P[j + 2], bx = P[k], bz = P[k + 2], a = ax * ux + az * uz, b = bx * ux + bz * uz;
  if (!((a < b ? b : a) > 0)) return;
  const r = BROAD[0];
  if ((a < b ? a : b) > r + R.d) return;
  let n = 0, deep = 0;
  if (R.flat) {
    if ((az > 0 && bz > 0) || (az < 0 && bz < 0)) return;
    const x = az === bz ? (a < b ? ax : bx) : ax + ((bx - ax) * az) / (az - bz), s = ux > 0 ? x : -x;
    if (s > 0) { MET[0] = s > r ? s - r : 0; MET[1] = ux > 0 ? -1 : 1; MET[2] = 0; n = 3; deep = r - s; }
  } else {
    const av = az * ux - ax * uz, bv = bz * ux - bx * uz;
    if ((av > r && bv > r) || (av < -r && bv < -r)) return;
    const ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez, t0 = l2 > 0 ? -(ax * ex + az * ez) / l2 : 0, t = t0 < 0 ? 0 : t0 > 1 ? 1 : t0, px = ax + ex * t, pz = az + ez * t, p2 = px * px + pz * pz, rr = r * r;
    if (p2 < rr) { const p = Math.sqrt(p2); if (p > 1e-9) { MET[0] = 0; MET[1] = -px / p; MET[2] = -pz / p; n = 3; deep = r - p; } }
    else {
      if (l2 > 0) {
        const l = Math.sqrt(l2);
        let mx = ez / l, mz = -ex / l, h = ax * mx + az * mz;
        if (h > 0) { mx = -mx; mz = -mz; } else h = -h;
        const v = -(ux * mx + uz * mz), d = (h - r) / v;
        if (v > INTO && h >= r && d <= R.d) { const s = (ux * d - ax) * ex + (uz * d - az) * ez; if (s >= 0 && s <= l2) { MET[0] = d; MET[1] = mx; MET[2] = mz; n = 3; } }
      }
      for (let i = 0; ; i = 1) {
        const x = i ? bx : ax, z = i ? bz : az, s = x * ux + z * uz, c = x * x + z * z - rr, q = s * s - c;
        if (s > 0 && c >= 0 && q > 0) { const d = s - Math.sqrt(q); if (d <= R.d) { MET[n] = d; MET[n + 1] = (ux * d - x) / r; MET[n + 2] = (uz * d - z) / r; n += 3; } }
        if (i || !(l2 > 0)) break;
      }
    }
  }
  if (R.sinks) { if (deep > R.deep) { R.deep = deep; R.nx = MET[1]; R.nz = MET[2]; } return; }
  for (let i = 0; i < n; i += 3) {
    const d = MET[i], nx = MET[i + 1], nz = MET[i + 2], into = -(nx * ux + nz * uz);
    if (into > INTO && !(d > R.d || (d === R.d && into < R.most))) { R.d = d; R.most = into; R.nx = nx; R.nz = nz; R.met = true; }
  }
}

export function ring(R, n) {
  const lo = R.lo, hi = R.hi;
  let low = 1 / 0, high = -1 / 0, P = RING, m = n * 3, q = 15;
  for (let k = 1; k < m; k += 3) { const y = P[k]; if (y < low) low = y; if (y > high) high = y; }
  if (low >= hi || high <= lo) return;
  for (let s = 0; s < 2; s++) {
    if (s ? high <= hi : low >= lo) continue;
    const at = s ? hi : lo, L = s ? -1 / 0 : at, H = s ? at : 1 / 0, N = P === RING ? CUT : RING; let c = 0; q = 0;
    for (let k = 0, ox = P[m - 3], oy = P[m - 2], oz = P[m - 1], under = oy < L, was = oy > H || under ? 1 : 0; k < m; k += 3) {
      const x = P[k], y = P[k + 1], z = P[k + 2], out = y < L || y > H ? 1 : 0;
      q |= (x > 0 ? 1 : 2) | (z > 0 ? 4 : 8);
      if (out !== was) { const e = oy - at, f = e / (e - (y - at)); N[c] = ox + (x - ox) * f; N[c + 1] = at; N[c + 2] = oz + (z - oz) * f; c += 3; }
      if (y >= L && y <= H) { N[c] = x; N[c + 1] = y; N[c + 2] = z; c += 3; }
      ox = x; oy = y; oz = z; was = out;
    }
    m = c; P = N;
  }
  
  let left = m > 6 && q === 15, right = left;
  if (left) {
    for (let k = 0, x = P[m - 3], z = P[m - 1]; k < m && (left || right); k += 3) { const px = P[k], pz = P[k + 2], w = x * pz - z * px; x = px; z = pz; if (!(w > 0)) left = false; if (!(w < 0)) right = false; }
    R.in ||= left || right;
    if (left || right) return;
  }
  for (let k = 0, j = m - 3; k < m; j = k, k += 3) edge(R, P, j, k);
}

;$run.rule=2;$module("ray/ring.js",$m,{});
