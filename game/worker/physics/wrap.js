







import { hull } from "./break.js";
import { BOX, tells } from "./solids.js";
import { ids } from "./walk.js";
import { bare, bounds, boxes, clip, CUT, lays, middle, node, placing, rows, ROWS, sized, RUN as LOT } from "./cubes.js";





const SIDES = [0, 1, 2], LINES = [
  ...[[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, -1, 0], [1, 0, 1], [1, 0, -1], [0, 1, 1], [0, 1, -1], [1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]].flatMap((d) => [...d, ...d, 0, 0, 0]),
  ...SIDES.flatMap((p) => SIDES.filter((q) => q !== p).flatMap((q) => [1, -1].flatMap((way) => [...SIDES.map((k) => +(k === p)), ...SIDES.map((k) => (k === p ? 1 : k === q ? way : 0)), p, q, way]))),
];






let G_BUF = new Uint8Array(0), NBR_BUF = new Uint8Array(0), SEEN_BUF = new Int32Array(0), STACK_BUF = new Int32Array(0);
let ROWS_BUF = new Int32Array(0), SCORE_BUF = new Int32Array(0), WITHIN_BUF = new Float32Array(0), RUN = new Int32Array(512), SEEN_ID = 0;
const PLANES = new Float64Array(160);

function laid(job) {
  const v = job.v;
  const [x0, y0, z0, x1, y1, z1] = bare(v, v.length / 9);
  
  const size = job.size, wide = Math.max((x1 - x0) * size[0], (y1 - y0) * size[1], (z1 - z0) * size[2]) / job.fine;
  if (!(wide > 0)) return false;
  const sx = wide / size[0], sy = wide / size[1], sz = wide / size[2], isx = 1 / sx, isy = 1 / sy, isz = 1 / sz;
  const nx = Math.max(1, Math.ceil((x1 - x0) / sx - 1e-9)), ny = Math.max(1, Math.ceil((y1 - y0) / sy - 1e-9)), nz = Math.max(1, Math.ceil((z1 - z0) / sz - 1e-9));
  const total = nx * ny * nz, plane = nx * ny;
  if (G_BUF.length < total) { G_BUF = new Uint8Array(total); NBR_BUF = new Uint8Array(total); SEEN_BUF = new Int32Array(total); STACK_BUF = new Int32Array(total); }
  if (RUN.length < nx + ny + nz) RUN = new Int32Array(nx + ny + nz);
  if (SEEN_ID > 1e9) { SEEN_BUF.fill(0); SEEN_ID = 0; }
  const g = (job.g = G_BUF.subarray(0, total)); g.fill(1);
  job.n = [nx, ny, nz]; job.from = [x0, y0, z0]; job.to = [x1, y1, z1]; job.side = [sx, sy, sz]; job.seen = SEEN_BUF.subarray(0, total);
  const nxM = nx - 1, nyM = ny - 1, nzM = nz - 1;
  const cl = (v, m) => (v < 0 ? 0 : v > m ? m : v);
  
  for (let i = 0; i + 8 < v.length; i += 9) {
    const ax = (v[i] - x0) * isx, ay = (v[i + 1] - y0) * isy, az = (v[i + 2] - z0) * isz;
    const ux = (v[i + 3] - x0) * isx - ax, uy = (v[i + 4] - y0) * isy - ay, uz = (v[i + 5] - z0) * isz - az;
    const wx = (v[i + 6] - x0) * isx - ax, wy = (v[i + 7] - y0) * isy - ay, wz = (v[i + 8] - z0) * isz - az;
    const ix = uz * wy - uy * wz, iy = ux * wz - uz * wx, iz = uy * wx - ux * wy, bl2 = ix * ix + iy * iy + iz * iz;
    let bx = 0, by = 0, bz = 0;
    if (bl2 > 0) { const inv = 1 / (Math.sqrt(bl2) * 1e4); bx = ix * inv; by = iy * inv; bz = iz * inv; }
    const p0x = ax + (ux + wx) * 0.0001 + bx, p0y = ay + (uy + wy) * 0.0001 + by, p0z = az + (uz + wz) * 0.0001 + bz;
    const p1x = ax + ux * 0.9998 + wx * 0.0001 + bx, p1y = ay + uy * 0.9998 + wy * 0.0001 + by, p1z = az + uz * 0.9998 + wz * 0.0001 + bz;
    const p2x = ax + ux * 0.0001 + wx * 0.9998 + bx, p2y = ay + uy * 0.0001 + wy * 0.9998 + by, p2z = az + uz * 0.0001 + wz * 0.9998 + bz;
    const cx0 = cl(Math.floor(Math.min(p0x, p1x, p2x)), nxM), cx1 = cl(Math.floor(Math.max(p0x, p1x, p2x)), nxM);
    const cy0 = cl(Math.floor(Math.min(p0y, p1y, p2y)), nyM), cy1 = cl(Math.floor(Math.max(p0y, p1y, p2y)), nyM);
    const cz0 = cl(Math.floor(Math.min(p0z, p1z, p2z)), nzM), cz1 = cl(Math.floor(Math.max(p0z, p1z, p2z)), nzM);
    
    if (cx0 === cx1 && cy0 === cy1 && cz0 === cz1) { g[cz0 * plane + cy0 * nx + cx0] = 2; continue; }
    if (bl2 === 0) { g[cl(Math.floor(p0z), nzM) * plane + cl(Math.floor(p0y), nyM) * nx + cl(Math.floor(p0x), nxM)] = 2; continue; }
    const Nx = -ix, Ny = -iy, Nz = -iz, d0 = Nx * p0x + Ny * p0y + Nz * p0z, invNx = Nx !== 0 ? 1 / Nx : 0;
    const dLo = d0 - ((Nx > 0 ? Nx : 0) + (Ny > 0 ? Ny : 0) + (Nz > 0 ? Nz : 0)), dHi = d0 - ((Nx < 0 ? Nx : 0) + (Ny < 0 ? Ny : 0) + (Nz < 0 ? Nz : 0));
    const e0x = p1x - p0x, e0y = p1y - p0y, e0z = p1z - p0z, e1x = p2x - p1x, e1y = p2y - p1y, e1z = p2z - p1z, e2x = p0x - p2x, e2y = p0y - p2y, e2z = p0z - p2z;
    const sYZ = Nx < 0 ? -1 : 1, sXY = Nz < 0 ? -1 : 1, sZX = Ny < 0 ? -1 : 1;
    const yz0y = -e0z * sYZ, yz0z = e0y * sYZ, yz0c = (yz0y > 0 ? yz0y : 0) + (yz0z > 0 ? yz0z : 0) - yz0y * p0y - yz0z * p0z;
    const yz1y = -e1z * sYZ, yz1z = e1y * sYZ, yz1c = (yz1y > 0 ? yz1y : 0) + (yz1z > 0 ? yz1z : 0) - yz1y * p1y - yz1z * p1z;
    const yz2y = -e2z * sYZ, yz2z = e2y * sYZ, yz2c = (yz2y > 0 ? yz2y : 0) + (yz2z > 0 ? yz2z : 0) - yz2y * p2y - yz2z * p2z;
    const xy0x = -e0y * sXY, xy0y = e0x * sXY, xy0c = (xy0x > 0 ? xy0x : 0) + (xy0y > 0 ? xy0y : 0) - xy0x * p0x - xy0y * p0y;
    const xy1x = -e1y * sXY, xy1y = e1x * sXY, xy1c = (xy1x > 0 ? xy1x : 0) + (xy1y > 0 ? xy1y : 0) - xy1x * p1x - xy1y * p1y;
    const xy2x = -e2y * sXY, xy2y = e2x * sXY, xy2c = (xy2x > 0 ? xy2x : 0) + (xy2y > 0 ? xy2y : 0) - xy2x * p2x - xy2y * p2y;
    const zx0z = -e0x * sZX, zx0x = e0z * sZX, zx0c = (zx0z > 0 ? zx0z : 0) + (zx0x > 0 ? zx0x : 0) - zx0z * p0z - zx0x * p0x;
    const zx1z = -e1x * sZX, zx1x = e1z * sZX, zx1c = (zx1z > 0 ? zx1z : 0) + (zx1x > 0 ? zx1x : 0) - zx1z * p1z - zx1x * p1x;
    const zx2z = -e2x * sZX, zx2x = e2z * sZX, zx2c = (zx2z > 0 ? zx2z : 0) + (zx2x > 0 ? zx2x : 0) - zx2z * p2z - zx2x * p2x;
    for (let cz = cz0; cz <= cz1; cz++) {
      const zBase = Nz * cz, zOff = cz * plane, yz0z_ = yz0z * cz + yz0c, yz1z_ = yz1z * cz + yz1c, yz2z_ = yz2z * cz + yz2c, zx0z_ = zx0z * cz + zx0c, zx1z_ = zx1z * cz + zx1c, zx2z_ = zx2z * cz + zx2c;
      for (let cy = cy0; cy <= cy1; cy++) {
        if (yz0y * cy + yz0z_ < -1e-12 || yz1y * cy + yz1z_ < -1e-12 || yz2y * cy + yz2z_ < -1e-12) continue;
        const base = Ny * cy + zBase, lo = dLo - base, hi = dHi - base;
        let xA = cx0, xB = cx1;
        if (Nx !== 0) {
          const a = Math.ceil((Nx > 0 ? lo : hi) * invNx - 1e-12), b = Math.floor((Nx > 0 ? hi : lo) * invNx + 1e-12);
          if (a > xA) xA = a; if (b < xB) xB = b;
        } else if (lo > 1e-12 || hi < -1e-12) continue;
        if (xA > xB) continue;
        const xy0y_ = xy0y * cy + xy0c, xy1y_ = xy1y * cy + xy1c, xy2y_ = xy2y * cy + xy2c, rowOff = zOff + cy * nx;
        for (let cx = xA; cx <= xB; cx++) if (xy0x * cx + xy0y_ >= -1e-12 && xy1x * cx + xy1y_ >= -1e-12 && xy2x * cx + xy2y_ >= -1e-12 && zx0x * cx + zx0z_ >= -1e-12 && zx1x * cx + zx1z_ >= -1e-12 && zx2x * cx + zx2z_ >= -1e-12) g[rowOff + cx] = 2;
      }
    }
  }
  
  const stack = STACK_BUF; let top = 0;
  for (let j = 0; j < ny; j++) for (let k = 0; k < nx; k++) {
    let at = j * nx + k; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
    at = nzM * plane + j * nx + k; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
  }
  for (let k = 0; k < nz; k++) for (let j = 0; j < nx; j++) {
    let at = k * plane + j; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
    at = k * plane + nyM * nx + j; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
  }
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) {
    let at = k * plane + j * nx; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
    at += nxM; if (g[at] === 1) { g[at] = 0; stack[top++] = at; }
  }
  while (top > 0) {
    const at = stack[--top], k = (at / plane) | 0, rem = at - k * plane, j = (rem / nx) | 0, i = rem - j * nx;
    if (i > 0 && g[at - 1] === 1) { g[at - 1] = 0; stack[top++] = at - 1; }
    if (i < nxM && g[at + 1] === 1) { g[at + 1] = 0; stack[top++] = at + 1; }
    if (j > 0 && g[at - nx] === 1) { g[at - nx] = 0; stack[top++] = at - nx; }
    if (j < nyM && g[at + nx] === 1) { g[at + nx] = 0; stack[top++] = at + nx; }
    if (k > 0 && g[at - plane] === 1) { g[at - plane] = 0; stack[top++] = at - plane; }
    if (k < nzM && g[at + plane] === 1) { g[at + plane] = 0; stack[top++] = at + plane; }
  }
  
  const nbr = (job.nbr = NBR_BUF.subarray(0, total));
  for (let k = 0, at = 0; k < nz; k++) {
    const k0 = k > 0, k1 = k < nzM;
    for (let j = 0; j < ny; j++) {
      const j0 = j > 0, j1 = j < nyM;
      for (let i = 0; i < nx; i++, at++) {
        if (g[at] !== 0) continue;
        nbr[at] = (i > 0 && g[at - 1] !== 0 ? 1 : 0) | (i < nxM && g[at + 1] !== 0 ? 2 : 0) | (j0 && g[at - nx] !== 0 ? 4 : 0) | (j1 && g[at + nx] !== 0 ? 8 : 0) | (k0 && g[at - plane] !== 0 ? 16 : 0) | (k1 && g[at + plane] !== 0 ? 32 : 0);
      }
    }
  }
  return true;
}



const LO3 = new Int32Array(3), HI3 = new Int32Array(3), CO3 = new Int32Array(3);






function parted(job, r) {
  const g = job.g, nbr = job.nbr, nx = job.n[0], ny = job.n[1], c = r.c, plane = nx * ny;
  let i0 = c[1], i1 = c[0], j0 = c[3], j1 = c[2], k0 = c[5], k1 = c[4], filled = 0;
  
  const r0n = c[1] - c[0] + 1, r1n = c[3] - c[2] + 1, r2n = c[5] - c[4] + 1, rTot = r0n + r1n + r2n;
  if (ROWS_BUF.length < rTot) ROWS_BUF = new Int32Array(rTot);
  ROWS_BUF.fill(0, 0, rTot);
  const rO1 = r0n, rO2 = r0n + r1n;
  for (let k = c[4]; k < c[5]; k++) for (let j = c[2]; j < c[3]; j++) for (let i = c[0], at = k * plane + j * nx + c[0]; i < c[1]; i++, at++) {
    if (g[at] === 0) continue;
    filled++; ROWS_BUF[i - c[0]]++; ROWS_BUF[rO1 + j - c[2]]++; ROWS_BUF[rO2 + k - c[4]]++;
    if (i < i0) i0 = i; if (i >= i1) i1 = i + 1; if (j < j0) j0 = j; if (j >= j1) j1 = j + 1; if (k < k0) k0 = k; if (k >= k1) k1 = k + 1;
  }
  if (filled === 0) return false;
  const t = (r.t = [i0, i1, j0, j1, k0, k1]), vol = (i1 - i0) * (j1 - j0) * (k1 - k0);
  
  if (filled === vol) { r.between = 0; r.whole = true; return true; }
  const id = ++SEEN_ID, seen = job.seen, run = RUN;
  const s0n = i1 - i0 + 2, s1n = j1 - j0 + 2, s2n = k1 - k0 + 2, sTot = s0n + s1n + s2n;
  if (SCORE_BUF.length < sTot) SCORE_BUF = new Int32Array(sTot);
  SCORE_BUF.fill(0, 0, sTot);
  const sO1 = s0n, sO2 = s0n + s1n, sc = SCORE_BUF;
  LO3[0] = i0; LO3[1] = j0; LO3[2] = k0; HI3[0] = i1; HI3[1] = j1; HI3[2] = k1;
  let between = 0, hollow = false;
  const mark = (m, mask0, a, b, d, la, lb, ld) => {
    let sides = mask0;
    for (let u = 0; u < m && sides !== 0; u++) sides &= nbr[run[u]];
    if (sides !== 0) return;
    for (let e = 0; e < m; e++) { const cell = run[e]; if (seen[cell] !== id) { seen[cell] = id; between++; } }
    if (a !== la) { sc[(a < la ? a : la) - i0 + 1] += m; sc[(a < la ? la : a) - i0 + 1] -= m; }
    if (b !== lb) { sc[sO1 + (b < lb ? b : lb) - j0 + 1] += m; sc[sO1 + (b < lb ? lb : b) - j0 + 1] -= m; }
    if (d !== ld) { sc[sO2 + (d < ld ? d : ld) - k0 + 1] += m; sc[sO2 + (d < ld ? ld : d) - k0 + 1] -= m; }
  };
  for (let w = 0; w < 225 && !hollow; ) {
    const ax = LINES[w], ay = LINES[w + 1], az = LINES[w + 2], bx = LINES[w + 3], by = LINES[w + 4], bz = LINES[w + 5], p = LINES[w + 6], q = LINES[w + 7], way = LINES[w + 8];
    const mask0 = w === 0 ? 60 : w === 9 ? 51 : w === 18 ? 15 : 63;
    if (way === 0) {
      const step = az * plane + ay * nx + ax;
      const ix = ax > 0 ? i0 : ax < 0 ? i1 - 1 : -1, iy = ay > 0 ? j0 : ay < 0 ? j1 - 1 : -1, iz = az > 0 ? k0 : az < 0 ? k1 - 1 : -1;
      const trace0 = (i, j, k, len) => {
        let at = k * plane + j * nx + i, last = -1, m = 0;
        for (let n = 0; n < len; n++, at += step) {
          if (g[at] === 0) { if (last >= 0) run[m++] = at; }
          else { if (m > 0) { mark(m, mask0, i + n * ax, j + n * ay, k + n * az, i + last * ax, j + last * ay, k + last * az); m = 0; } last = n; }
        }
      };
      if (ix >= 0 && i1 - i0 >= 3) {
        const lx = i1 - i0;
        for (let k = k0; k < k1; k++) {
          const lz = az > 0 ? k1 - k : az < 0 ? k - k0 + 1 : lx, lxz = lz < lx ? lz : lx;
          if (lxz < 3) continue;
          for (let j = j0; j < j1; j++) { const ly = ay > 0 ? j1 - j : ay < 0 ? j - j0 + 1 : lxz, len = ly < lxz ? ly : lxz; if (len >= 3) trace0(ix, j, k, len); }
        }
      }
      if (iy >= 0 && j1 - j0 >= 3) {
        const ly = j1 - j0;
        for (let k = k0; k < k1; k++) {
          const lz = az > 0 ? k1 - k : az < 0 ? k - k0 + 1 : ly, lyz = lz < ly ? lz : ly;
          if (lyz < 3) continue;
          for (let i = i0; i < i1; i++) if (i !== ix) { const lx = ax > 0 ? i1 - i : ax < 0 ? i - i0 + 1 : lyz, len = lx < lyz ? lx : lyz; if (len >= 3) trace0(i, iy, k, len); }
        }
      }
      if (iz >= 0 && k1 - k0 >= 3) {
        const lz = k1 - k0;
        for (let j = j0; j < j1; j++) if (j !== iy) {
          const ly = ay > 0 ? j1 - j : ay < 0 ? j - j0 + 1 : lz, lyz = ly < lz ? ly : lz;
          if (lyz < 3) continue;
          for (let i = i0; i < i1; i++) if (i !== ix) { const lx = ax > 0 ? i1 - i : ax < 0 ? i - i0 + 1 : lyz, len = lx < lyz ? lx : lyz; if (len >= 3) trace0(i, j, iz, len); }
        }
      }
    } else {
      const stepA = az * plane + ay * nx + ax, stepB = bz * plane + by * nx + bx;
      const rAxis = 3 - p - q, pLo = LO3[p], pHi = HI3[p], qLo = LO3[q], qHi = HI3[q], rLo = LO3[rAxis], rHi = HI3[rAxis], qEdge = way > 0 ? qLo : qHi - 1;
      const pOff = p === 0 ? 0 : p === 1 ? sO1 : sO2, qOff = q === 0 ? 0 : q === 1 ? sO1 : sO2;
      const rStep = rAxis === 0 ? 1 : rAxis === 1 ? nx : plane;
      const traceK = (cp, cq, odd) => {
        const lp = pHi - cp, qAvail = way > 0 ? qHi - cq : cq - qLo + 1, lq = qAvail * 2 - (odd ^ 1), len = lp < lq ? lp : lq;
        if (len < 3) return;
        const s0 = odd ? stepA : stepB, s1 = odd ? stepB : stepA, flip = odd ^ 1;
        CO3[p] = cp; CO3[q] = cq; CO3[rAxis] = rLo;
        for (let cr = rLo, base = CO3[2] * plane + CO3[1] * nx + CO3[0]; cr < rHi; cr++, base += rStep) {
          let at = base, last = -1, m = 0;
          for (let n = 0; n < len; n++) {
            if (g[at] === 0) { if (last >= 0) run[m++] = at; }
            else {
              if (m > 0) {
                let sides = 63;
                for (let u = 0; u < m && sides !== 0; u++) sides &= nbr[run[u]];
                if (sides === 0) {
                  for (let e = 0; e < m; e++) { const cell = run[e]; if (seen[cell] !== id) { seen[cell] = id; between++; } }
                  const pa = cp + last - pLo + 1, pb = cp + n - pLo + 1;
                  sc[pOff + pa] += m; sc[pOff + pb] -= m;
                  const qa = cq + way * ((last + flip) >> 1), qb = cq + way * ((n + flip) >> 1);
                  if (qa !== qb) { sc[qOff + (qa < qb ? qa : qb) - qLo + 1] += m; sc[qOff + (qa < qb ? qb : qa) - qLo + 1] -= m; }
                }
                m = 0;
              }
              last = n;
            }
            at += (n & 1) ? s1 : s0;
          }
        }
      };
      if (pHi - pLo >= 3) {
        for (let cq = qLo; cq < qHi; cq++) traceK(pLo, cq, (2 * way * cq - pLo) & 1);
        for (let cp = pLo + 1; cp < pHi - 2; cp++) if (((2 * way * qEdge - cp) & 1) === 1) traceK(cp, qEdge, 1);
      }
    }
    
    
    
    w += 9; hollow = (w === 117 || (w === 27 && vol > 16000)) && between > 1;
  }
  r.between = between;
  
  if (between <= 1) { r.whole = true; return true; }
  
  
  let best = 0, axis = -1, at = 0, jump = -1;
  for (let a = 0; a < 3; a++) {
    const sOff = a === 0 ? 0 : a === 1 ? sO1 : sO2, n = t[a * 2 + 1] - t[a * 2], rOff = (a === 0 ? 0 : a === 1 ? rO1 : rO2) + t[a * 2] - c[a * 2];
    let sum = 0;
    for (let p = 1; p < n; p++) {
      sum += sc[sOff + p];
      const change = Math.abs(ROWS_BUF[rOff + p] - ROWS_BUF[rOff + p - 1]);
      if (sum > best * 1.000001 || (sum > 0 && sum > best * 0.999999 && change > jump)) { best = sum; axis = a; at = p; jump = change; }
    }
  }
  if (axis < 0) { r.whole = true; return true; }
  r.axis = axis; r.at = t[axis * 2] + at;
  return true;
}



const part = (c, b) => ({ c, b, whole: false, axis: -1, at: 0, t: null, between: 0 });
function halves(job, r) {
  const a = r.axis, side = job.side[a], edge = job.from[a] + r.at * side, g = job.g, nx = job.n[0], ny = job.n[1], t = r.t, v = job.v;
  
  
  let before = 0, after = 0;
  for (let n = 0; n < 2; n++) {
    const lo = [t[0], t[2], t[4]], hi = [t[1], t[3], t[5]];
    lo[a] = r.at - 1 + n; hi[a] = r.at + n;
    let count = 0;
    for (let k = lo[2]; k < hi[2]; k++) for (let j = lo[1]; j < hi[1]; j++) for (let i = lo[0]; i < hi[0]; i++) if (g[(k * ny + j) * nx + i] !== 0) count++;
    if (n === 0) before = count; else after = count;
  }
  let where = edge;
  if (before >= after) { let most = -Infinity; for (let i = a; i < v.length; i += 3) { const x = v[i]; if (x > most && x <= edge + 1e-6 * side) most = x; } if (most >= edge - side * 1.000001) where = most + 1e-5; }
  else { let least = Infinity; for (let i = a; i < v.length; i += 3) { const x = v[i]; if (x < least && x >= edge - 1e-6 * side) least = x; } if (least <= edge + side * 1.000001) where = least - 1e-5; }
  const one = part(r.c.slice(), r.b.slice()), two = part(r.c.slice(), r.b.slice());
  one.c[a * 2 + 1] = r.at; one.b[a + 3] = where; two.c[a * 2] = r.at; two.b[a] = where;
  return [one, two];
}



function within(job, r) {
  const v = job.v, b = r.b.slice();
  
  
  for (let a = 0; a < 3; a++) { const lo = job.from[a] + (r.t[a * 2] - 1) * job.side[a], hi = job.from[a] + (r.t[a * 2 + 1] + 1) * job.side[a]; if (lo > b[a]) b[a] = lo; if (hi < b[a + 3]) b[a + 3] = hi; }
  const b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5];
  let out = WITHIN_BUF, len = 0;
  const need = (more) => { if (len + more > out.length) { const next = new Float32Array(Math.max(out.length * 2, len + more + 1024)); next.set(out.subarray(0, len)); out = WITHIN_BUF = next; } };
  for (let i = 0; i + 8 < v.length; i += 9) {
    const x0 = v[i], x1 = v[i + 3], x2 = v[i + 6];
    if ((x0 < b0 && x1 < b0 && x2 < b0) || (x0 > b3 && x1 > b3 && x2 > b3)) continue;
    const y0 = v[i + 1], y1 = v[i + 4], y2 = v[i + 7];
    if ((y0 < b1 && y1 < b1 && y2 < b1) || (y0 > b4 && y1 > b4 && y2 > b4)) continue;
    const z0 = v[i + 2], z1 = v[i + 5], z2 = v[i + 8];
    if ((z0 < b2 && z1 < b2 && z2 < b2) || (z0 > b5 && z1 > b5 && z2 > b5)) continue;
    if (x0 >= b0 && x1 >= b0 && x2 >= b0 && x0 <= b3 && x1 <= b3 && x2 <= b3 && y0 >= b1 && y1 >= b1 && y2 >= b1 && y0 <= b4 && y1 <= b4 && y2 <= b4 && z0 >= b2 && z1 >= b2 && z2 >= b2 && z0 <= b5 && z1 <= b5 && z2 <= b5) {
      need(9); out[len++] = x0; out[len++] = y0; out[len++] = z0; out[len++] = x1; out[len++] = y1; out[len++] = z1; out[len++] = x2; out[len++] = y2; out[len++] = z2;
      continue;
    }
    const n = clip(v, i, b) * 3, from = CUT;
    if (n >= 9) {
      need((n - 6) * 3);
      for (let k = 3; k + 3 < n; k += 3) { out[len++] = from[0]; out[len++] = from[1]; out[len++] = from[2]; out[len++] = from[k]; out[len++] = from[k + 1]; out[len++] = from[k + 2]; out[len++] = from[k + 3]; out[len++] = from[k + 4]; out[len++] = from[k + 5]; }
    }
  }
  
  const g = job.g, nx = job.n[0], ny = job.n[1], nz = job.n[2], c = r.c, rb = r.b;
  for (let n = 0; n < 8; n++) {
    const ci = c[n & 1], cj = c[2 + ((n >> 1) & 1)], ck = c[4 + ((n >> 2) & 1)];
    if (ci < 1 || cj < 1 || ck < 1 || ci >= nx || cj >= ny || ck >= nz) continue;
    let full = true, deep = false;
    for (let m = 0; m < 8 && full; m++) { const q = g[((ck - ((m >> 2) & 1)) * ny + cj - ((m >> 1) & 1)) * nx + ci - (m & 1)]; if (q === 0) full = false; else if (q === 1) deep = true; }
    if (!full || !deep) continue;
    const x = rb[(n & 1) * 3], y = rb[1 + ((n >> 1) & 1) * 3], z = rb[2 + ((n >> 2) & 1) * 3];
    need(9); out[len++] = x; out[len++] = y; out[len++] = z; out[len++] = x; out[len++] = y; out[len++] = z; out[len++] = x; out[len++] = y; out[len++] = z;
  }
  return out.subarray(0, len);
}





function deep(job, r, h) {
  const v = h.v, sz = job.size, side = job.side, from = job.from, g = job.g, nx = job.n[0], ny = job.n[1], nz = job.n[2], t = r.t;
  const least = Math.max((job.to[0] - from[0]) * sz[0], (job.to[1] - from[1]) * sz[1], (job.to[2] - from[2]) * sz[2]) / 48;
  
  const P = PLANES, b = h.box, isx = 1 / sz[0], isy = 1 / sz[1], isz = 1 / sz[2]; let plen = 0;
  const plane = (x, y, z, d) => { P[plen++] = x; P[plen++] = y; P[plen++] = z; P[plen++] = d; P[plen++] = 1 / Math.sqrt(x * x * isx * isx + y * y * isy * isy + z * z * isz * isz); };
  plane(-1, 0, 0, -b[0]); plane(0, -1, 0, -b[1]); plane(0, 0, -1, -b[2]); plane(1, 0, 0, b[3]); plane(0, 1, 0, b[4]); plane(0, 0, 1, b[5]);
  for (const w of h.backs) plane(w[0], w[1], w[2], w[4]);
  for (let k = 0; k < h.count; k++) plane(h.cuts[k][0], h.cuts[k][1], h.cuts[k][2], h.cuts[k][4]);
  let most = least, mx = 0, my = 0, mz = 0, way = -1;
  const every = Math.max(1, Math.ceil(v.length / 3 / 1500)) * 3;
  for (let i = 0; i < v.length; i += every) {
    const x = v[i], y = v[i + 1], z = v[i + 2];
    let near = Infinity, at = 0;
    for (let k = 0; k < plen && near > most; k += 5) { const d = (P[k + 3] - P[k] * x - P[k + 1] * y - P[k + 2] * z) * P[k + 4]; if (d < near) { near = d; at = k; } }
    if (!(near > most)) continue;
    
    const ax = Math.abs(P[at] / sz[0]), ay = Math.abs(P[at + 1] / sz[1]), az = Math.abs(P[at + 2] / sz[2]), a = ax >= ay && ax >= az ? 0 : ay >= az ? 1 : 2;
    let ci = Math.floor((x - from[0]) / side[0]), cj = Math.floor((y - from[1]) / side[1]), ck = Math.floor((z - from[2]) / side[2]);
    if (a === 0) ci += P[at] > 0 ? 1 : -1; else if (a === 1) cj += P[at + 1] > 0 ? 1 : -1; else ck += P[at + 2] > 0 ? 1 : -1;
    if (ci < 0 || cj < 0 || ck < 0 || ci >= nx || cj >= ny || ck >= nz || g[(ck * ny + cj) * nx + ci] !== 0) continue;
    most = near; mx = x; my = y; mz = z; way = a;
  }
  if (way < 0) return null;
  
  
  let best = -1, wide = 1;
  for (let a = 0; a < 3; a++) if (a !== way && t[a * 2 + 1] - t[a * 2] > wide) { wide = t[a * 2 + 1] - t[a * 2]; best = a; }
  if (best < 0) return null;
  let at = Math.round(((best === 0 ? mx : best === 1 ? my : mz) - from[best]) / side[best]);
  if (at <= t[best * 2]) at = t[best * 2] + 1; else if (at >= t[best * 2 + 1]) at = t[best * 2 + 1] - 1;
  return [best, at];
}




const SEEN = new Float64Array(2), ROUND = 4 * Math.PI, OFF = 1e-4, TWICE = 1.03;
function sees(ax, ay, az, bx, by, bz, dx, dy, dz) {
  const r = ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx), la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by * by + bz * bz), ld = Math.sqrt(dx * dx + dy * dy + dz * dz);
  SEEN[0] = r; SEEN[1] = 2 * Math.atan2(r, la * lb * ld + (ax * bx + ay * by + az * bz) * ld + (ax * dx + ay * dy + az * dz) * lb + (bx * dx + by * dy + bz * dz) * la);
}
function about(v, x, y, z) {
  let room = 0, round = 0, cover = 0;
  for (let i = 0; i + 8 < v.length; i += 9) { sees(v[i] - x, v[i + 1] - y, v[i + 2] - z, v[i + 3] - x, v[i + 4] - y, v[i + 5] - z, v[i + 6] - x, v[i + 7] - y, v[i + 8] - z); room += SEEN[0]; round += SEEN[1]; cover += Math.abs(SEEN[1]); }
  return [room, round, cover];
}
const closes = (round, cover) => Math.abs(Math.abs(round) / ROUND - 1) <= OFF && cover <= TWICE * Math.abs(round);

const sizes = (model, sx, sy, sz) => (model ? [sy / sx, sy / sz] : [1, 1]), FULL = ROUND * (1 + OFF), BACK = ((TWICE - 1) / 2) * FULL, MID = new Float64Array(3);
let before = 0, behind = 0;
const ended = () => (before > BACK && behind > BACK) || before > FULL + BACK || behind > FULL + BACK;
function opens(roots, sx, sy, sz) {
  let n = 0;
  MID.fill(0); before = behind = 0; sized(sx, sy, sz);
  for (const [M, model] of roots) { const [a, d] = sizes(model, sx, sy, sz), is = middle(M); MID[0] += is[3] * a * is[0]; MID[1] += is[3] * is[1]; MID[2] += is[3] * d * is[2]; n += is[3]; }
  for (let k = 0; k < 3; k++) MID[k] /= n;
  for (const [M, model] of roots) { const [a, d] = sizes(model, sx, sy, sz); for (let q = 0; q < M.B.of.length; q++) if (nearest(M, q, M.B.of[q][1].length - 1, 0, a, d)) return true; }
  return !closes(before - behind, before + behind);
}

function nearest(M, q, l, i, a, d) {
  const [order, T] = M.B.of[q], L = T[l], to = l === T.length - 1 ? L.length : Math.min(L.length, 6 * LOT * (i + 1)), all = [];
  for (let o = 6 * LOT * i, k = LOT * i; o < to; o += 6, k++) {
    if (!(L[o] <= L[o + 3])) continue;
    const x = Math.max(0, a * L[o] - MID[0], MID[0] - a * L[o + 3]), y = Math.max(0, L[o + 1] - MID[1], MID[1] - L[o + 4]), z = Math.max(0, d * L[o + 2] - MID[2], MID[2] - d * L[o + 5]);
    all.push([x * x + y * y + z * z, k]);
  }
  all.sort((p, w) => p[0] - w[0] || p[1] - w[1]);
  for (const [, k] of all) {
    if (l > 0) { if (nearest(M, q, l - 1, k, a, d)) return true; continue; }
    const e = Math.min(order.length, LOT * (k + 1));
    if (q === 0) { triangles(M, order, LOT * k, e, 0, 0, 0, a, 0, 0, d, 1); if (ended()) return true; } else for (let c = LOT * k; c < e; c++) if (copied(M.subs[q - 1], order[c], 0, 0, 0, a, 0, 0, d, 1)) return true;
  }
  return false;
}
function triangles(M, order, from, to, ox, oy, oz, a, b, c, d, e) {
  const v = M.v, I = ids(M);
  let p = 0, m = 0;
  for (let i = from; i < to; i++) {
    const t = 3 * order[i], k = 3 * I[t], g = 3 * I[t + 1], h = 3 * I[t + 2], x0 = v[k], z0 = v[k + 2], x1 = v[g], z1 = v[g + 2], x2 = v[h], z2 = v[h + 2];
    sees(ox + a * x0 + b * z0 - MID[0], oy + e * v[k + 1] - MID[1], oz + c * x0 + d * z0 - MID[2], ox + a * x1 + b * z1 - MID[0], oy + e * v[g + 1] - MID[1], oz + c * x1 + d * z1 - MID[2], ox + a * x2 + b * z2 - MID[0], oy + e * v[h + 1] - MID[1], oz + c * x2 + d * z2 - MID[2]);
    if (SEEN[1] > 0) p += SEEN[1]; else m -= SEEN[1];
  }
  before += p; behind += m;
}
function copied(s, i, ox, oy, oz, a, b, c, d, e) {
  const M = s.node, C = s.copies, k = 7 * i, cx = C[k], cy = C[k + 1], cz = C[k + 2];
  rows(s, k, a, b, c, d);
  const x = ox + a * cx + b * cz, y = oy + e * cy, z = oz + c * cx + d * cz, p = ROWS[0], q = ROWS[1], r = ROWS[2], w = ROWS[3], u = e * C[k + 5];
  for (let t = 0; t < M.n; t += LOT) { triangles(M, M.B.of[0][0], t, Math.min(M.n, t + LOT), x, y, z, p, q, r, w, u); if (ended()) return true; }
  for (const kid of M.subs) for (let n = 0; 7 * n < kid.copies.length; n++) if (copied(kid, n, x, y, z, p, q, r, w, u)) return true;
  return false;
}




function solids(v, fine, sx, sy, sz, whole, most) {
  if (v.length < 9) return null;
  const parts = [];
  if (whole.is === null) return null;
  
  
  
  
  const c = whole.is, [room, round, cover] = about(v, c.x, c.y, c.z);
  const sole = Math.abs(room) / 6 >= 0.97 * whole.fills && closes(round, cover);
  
  if (most < 0 && !(sole && c.volume * 6 <= 1.03 * Math.abs(room))) return undefined;
  if (sole) parts.push(whole.is);
  else {
    const job = { v, fine, size: [sx, sy, sz], g: null, n: null, from: null, to: null, side: null, seen: null, ids: 0 };
    if (!laid(job)) return null;
    const todo = [part([0, job.n[0], 0, job.n[1], 0, job.n[2]], job.from.concat(job.to))], cuts = [], kept = [];
    for (;;) {
      if (todo.length > 0) { const r = todo.pop(); if (parted(job, r)) (r.whole ? kept : cuts).push(r); continue; }
      if (cuts.length > 0) {
        
        
        if (kept.length + cuts.length >= most) { for (const r of cuts) kept.push(r); cuts.length = 0; continue; }
        let at = 0;
        for (let k = 1; k < cuts.length; k++) if (cuts[k].between > cuts[at].between) at = k;
        const r = cuts[at];
        cuts[at] = cuts[cuts.length - 1]; cuts.pop();
        const two = halves(job, r);
        todo.push(two[0], two[1]);
        continue;
      }
      if (kept.length === 0) break;
      const r = kept.pop(), h = hull(within(job, r));
      if (h.is === null) continue;
      
      
      
      
      const hollow = kept.length + cuts.length + todo.length + parts.length < most - 1 ? deep(job, r, h) : null;
      if (hollow === null) { parts.push(h.is); continue; }
      const one = part(r.c.slice(), r.b.slice()), two = part(r.c.slice(), r.b.slice()), a = hollow[0], where = job.from[a] + hollow[1] * job.side[a];
      one.c[a * 2 + 1] = hollow[1]; one.b[a + 3] = where; two.c[a * 2] = hollow[1]; two.b[a] = where;
      todo.push(one, two);
    }
  }
  
  let vol = 0, mx = 0, my = 0, mz = 0;
  for (const p of parts) { vol += p.volume; mx += p.volume * p.x; my += p.volume * p.y; mz += p.volume * p.z; }
  if (!(vol > 0)) return null;
  mx /= vol; my /= vol; mz /= vol;
  const one = parts.length === 1 ? parts[0] : null;
  let box = one !== null && one.verts.length === 24 && Math.abs(mx) + Math.abs(my) + Math.abs(mz) < 1e-4;
  for (let i = 0; box && i < 24; i++) if (Math.abs(Math.abs(one.verts[i]) - 0.5) > 1e-4) box = false;
  return box ? BOX : { parts: parts.map((p) => ({ verts: p.verts.map((q, i) => q + (i % 3 === 0 ? p.x - mx : i % 3 === 1 ? p.y - my : p.z - mz)), faces: p.faces })), x: mx, y: my, z: mz };
}


function named(v, fine, sx, sy, sz, most) {
  let key = Math.imul(((v.length / 3) | 0) * 131 + fine, 16777619) ^ Math.round((sy / sx) * 64) ^ (Math.round((sz / sx) * 64) << 12), also = key ^ 0x5bd1e995;
  for (let i = 0; i < v.length; i++) { const q = Math.round(v[i] * 4096); key = (Math.imul(key, 16777619) ^ q) | 0; also = (Math.imul(also ^ q, 0x5bd1e995) + i) | 0; }
  return "physics-solids-6-" + (key >>> 0).toString(36) + "-" + (also >>> 0).toString(36) + "-" + most;
}





let held = null;

function flat(roots, sx, sy, sz) {
  let n = 0, at = 0;
  for (const [M] of roots) n += M.all;
  const v = new Float32Array(9 * n);
  sized(sx, sy, sz);
  for (const [M, model] of roots) { const [a, d] = sizes(model, sx, sy, sz); at = lays(M, v, at, 0, 0, 0, a, 0, 0, d, 1); }
  return v;
}
function sole(roots, fine, sx, sy, sz) {
  if (roots.some(([M]) => M.all !== 0) && opens(roots, sx, sy, sz)) return null;
  const v = flat(roots, sx, sy, sz), whole = hull(v), is = solids(v, fine, sx, sy, sz, whole, -1);
  return is === undefined ? null : tells(is, whole.is);
}
onmessage = (e) => {
  const m = e.data;
  if (m === 0) { held = null; return; }
  if (m === 1 && held === null) return postMessage(0);
  if (m !== 1) {
    const [list, its, fine, sx, sy, sz, most, plain] = m, all = [];
    for (const [v, kids, B] of list) all.push(node(v, kids.flatMap(([k, copies]) => [all[k], copies]), kids.map((k) => k[2]), B));
    const roots = its.map(([k, model]) => [all[k], model]);
    if (most === -3) return postMessage([all.map((M) => (M.B === null ? [M.v, null] : null)), roots.map(([M]) => bounds(M))], all.flatMap((M) => (M.B === null ? [M.v.buffer] : [])));
    if (most < 0) {
      const hands = [], home = all.map((M) => {
        if (M.B !== null) return null;
        boxes(M);
        for (const A of [M.v, M.B.i, ...M.B.of.flatMap(([order, tops]) => [order, ...tops])]) hands.push(A.buffer);
        return [M.v, M.B];
      }), b = most === -1 && !plain ? sole(roots, fine, sx, sy, sz) : null;
      if (b !== null) hands.push(b.buffer);
      return postMessage([home, b, b === null ? { ...placing(roots, sx, sy, sz), roots: null } : null], hands);
    }
    const v = flat(roots, sx, sy, sz);
    held = [v, fine, sx, sy, sz, most];
    if (most > 0) return postMessage(named(v, fine, sx, sy, sz, most));
  }
  const [v, fine, sx, sy, sz, most] = held, whole = hull(v), b = tells(m === 1 ? solids(v, fine, sx, sy, sz, whole, most) : whole.is === null ? null : undefined, whole.is);
  held = null;
  postMessage(b, [b.buffer]);
};
