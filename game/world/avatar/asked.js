import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./asked.js";$run.rule=3;


const LEAF = 2; let todo = new Int32Array(512), far = new Float64Array(512); 

let slots = new Int32Array(0), keyA = slots, keyB = slots;
const fresh = (n) => { let cap = 1024; while (cap < n * 2) cap *= 2; if (cap > slots.length) { slots = new Int32Array(cap); keyA = new Int32Array(cap); keyB = new Int32Array(cap); } else slots.fill(0, 0, cap); return cap - 1; };
export function asked(at, way, bare) {
  const n = at.length / 9, ids = new Int32Array(n * 3);
  
  let mask = fresh(n * 3), M = 0;
  if (!bare) for (let c = 0; c < n * 3; c++) { const x = Math.round(at[c * 3] * 1e4), y = Math.round(at[c * 3 + 1] * 1e4), z = Math.round(at[c * 3 + 2] * 1e4), a = Math.imul(x, 65599) + y | 0, b = z; let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791); h = (h ^ (h >>> 15)) & mask; for (; ; h = (h + 1) & mask) { const s = slots[h]; if (s === 0) { slots[h] = ++M; keyA[h] = a; keyB[h] = b; ids[c] = M - 1; break; } if (keyA[h] === a && keyB[h] === b) { ids[c] = s - 1; break; } } }
  
  const way3 = new Float64Array(n * 3), corner = new Float64Array(M * 3), ends = new Uint8Array(M), side = new Float64Array(n * 9), many = new Uint8Array(n * 3), edgeOf = new Int32Array(n * 3), area = new Float64Array(n); let E = 0; mask = fresh(n * 3);
  for (let f = 0; f < n; f++) {
    const o = f * 9, ax = at[o], ay = at[o + 1], az = at[o + 2], ux = at[o + 3] - ax, uy = at[o + 4] - ay, uz = at[o + 5] - az, vx = at[o + 6] - ax, vy = at[o + 7] - ay, vz = at[o + 8] - az; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l0 = Math.sqrt(x * x + y * y + z * z), l = l0 || 1e-12, flip = (way[o] + way[o + 3] + way[o + 6]) * x + (way[o + 1] + way[o + 4] + way[o + 7]) * y + (way[o + 2] + way[o + 5] + way[o + 8]) * z < 0, s = flip ? -1 / l : 1 / l; x *= s; y *= s; z *= s;
    way3[f * 3] = x; way3[f * 3 + 1] = y; way3[f * 3 + 2] = z; area[f] = flip ? -l0 / 2 : l0 / 2;
    if (bare) continue; const wx = at[o + 6] - at[o + 3], wy = at[o + 7] - at[o + 4], wz = at[o + 8] - at[o + 5], lu = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1e-12, lv = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1e-12, lw = Math.sqrt(wx * wx + wy * wy + wz * wz) || 1e-12, c0 = (ux * vx + uy * vy + uz * vz) / (lu * lv), c1 = -(ux * wx + uy * wy + uz * wz) / (lu * lw), a0 = Math.acos(c0 > 1 ? 1 : c0 < -1 ? -1 : c0), a1 = Math.acos(c1 > 1 ? 1 : c1 < -1 ? -1 : c1);
    for (let k = 0; k < 3; k++) {
      const i = ids[f * 3 + k], j = ids[f * 3 + (k === 2 ? 0 : k + 1)], w = k === 0 ? a0 : k === 1 ? a1 : Math.PI - a0 - a1; corner[i * 3] += w * x; corner[i * 3 + 1] += w * y; corner[i * 3 + 2] += w * z;
      const a = i < j ? i : j, b = i < j ? j : i; let h = Math.imul(a, 73856093) ^ Math.imul(b, 19349663), e; h = (h ^ (h >>> 15)) & mask; for (; ; h = (h + 1) & mask) { const t = slots[h]; if (t === 0) { slots[h] = ++E; keyA[h] = a; keyB[h] = b; e = E - 1; break; } if (keyA[h] === a && keyB[h] === b) { e = t - 1; break; } }
      edgeOf[f * 3 + k] = e; if (e * 3 + 2 < side.length) { side[e * 3] += x; side[e * 3 + 1] += y; side[e * 3 + 2] += z; } if (many[e] < 255) many[e]++;
    }
  }
  const edges = new Uint8Array(n);
  if (!bare) for (let f = 0; f < n; f++) for (let k = 0; k < 3; k++) { const i = ids[f * 3 + k], j = ids[f * 3 + (k === 2 ? 0 : k + 1)]; if (many[edgeOf[f * 3 + k]] < 2 && i !== j) { edges[f] |= 1 << k; ends[i] = ends[j] = 1; } }
  if (!bare) for (let f = 0; f < n; f++) for (let k = 0; k < 3; k++) if (ends[ids[f * 3 + k]]) edges[f] |= 8 << k;
  
  const order = new Int32Array(n), mid = new Float64Array(n * 3), box = new Float64Array((2 * n + 2) * 6), kid = new Int32Array(2 * n + 2), count = new Int32Array(2 * n + 2), place = new Int32Array(n); let nodes = 1, top = 3;
  for (let f = 0; f < n; f++) { const o = f * 9; order[f] = f; mid[f * 3] = at[o] + at[o + 3] + at[o + 6]; mid[f * 3 + 1] = at[o + 1] + at[o + 4] + at[o + 7]; mid[f * 3 + 2] = at[o + 2] + at[o + 5] + at[o + 8]; }
  todo[0] = 0; todo[1] = 0; todo[2] = n;
  while (top > 0) {
    top -= 3; const b = todo[top], from = todo[top + 1], to = todo[top + 2];
    if (to - from <= LEAF) { kid[b] = from; count[b] = to - from; continue; }
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity, sx = 0, sy = 0, sz = 0; for (let i = from; i < to; i++) { const o = order[i] * 3, x = mid[o], y = mid[o + 1], z = mid[o + 2]; sx += x; sy += y; sz += z; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, ax = dx >= dy && dx >= dz ? 0 : dy >= dz ? 1 : 2, mean = (ax === 0 ? sx : ax === 1 ? sy : sz) / (to - from); let i = from; for (let j = from; j < to; j++) { const f = order[j]; if (mid[f * 3 + ax] < mean) { order[j] = order[i]; order[i] = f; i++; } }
    if (i === from || i === to) i = (from + to) >> 1;
    kid[b] = nodes; todo[top++] = nodes; todo[top++] = from; todo[top++] = i; todo[top++] = nodes + 1; todo[top++] = i; todo[top++] = to; nodes += 2;
  }
  
  const tri = new Float64Array(n * 9);
  for (let i = 0; i < n; i++) { const f = order[i], o = f * 9, q = i * 9; place[f] = i; tri[q] = at[o]; tri[q + 1] = at[o + 1]; tri[q + 2] = at[o + 2]; for (let e = 0; e < 3; e++) { tri[q + 3 + e] = at[o + 3 + e] - at[o + e]; tri[q + 6 + e] = at[o + 6 + e] - at[o + e]; } }
  
  const sky = new Float64Array(nodes * 7), wide = new Float64Array(nodes);
  for (let b = nodes - 1; b >= 0; b--) {
    const B = b * 6, o = b * 7; let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    if (count[b] > 0) for (let i = kid[b]; i < kid[b] + count[b]; i++) { const f = order[i], q = f * 9, a = Math.abs(area[f]); for (let c = 0; c < 9; c += 3) { const x = at[q + c], y = at[q + c + 1], z = at[q + c + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; } for (let e = 0; e < 3; e++) { sky[o + e] += a * way3[f * 3 + e]; sky[o + 3 + e] += (a * mid[f * 3 + e]) / 3; } sky[o + 6] += a; }
    else for (let k = kid[b]; k < kid[b] + 2; k++) { const Q = k * 6, p = k * 7; if (box[Q] < x0) x0 = box[Q]; if (box[Q + 1] < y0) y0 = box[Q + 1]; if (box[Q + 2] < z0) z0 = box[Q + 2]; if (box[Q + 3] > x1) x1 = box[Q + 3]; if (box[Q + 4] > y1) y1 = box[Q + 4]; if (box[Q + 5] > z1) z1 = box[Q + 5]; for (let e = 0; e < 7; e++) sky[o + e] += sky[p + e] * (e > 2 && e < 6 ? sky[p + 6] : 1); }
    wide[b] = (x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0) + (z1 - z0) * (z1 - z0); box[B] = x0; box[B + 1] = y0; box[B + 2] = z0; box[B + 3] = x1; box[B + 4] = y1; box[B + 5] = z1; if (sky[o + 6] > 0) { sky[o + 3] /= sky[o + 6]; sky[o + 4] /= sky[o + 6]; sky[o + 5] /= sky[o + 6]; }
  }
  
  const A = { d: 9, face: 0, u: 0, v: 0, px: 0, py: 0, pz: 0, rim: false, sure: true, x: NaN, y: NaN, z: NaN, outer: false, lo: [box[0], box[1], box[2]], hi: [box[3], box[4], box[5]], n };
  
  A.way = (f, o) => { o[0] = way3[f * 3]; o[1] = way3[f * 3 + 1]; o[2] = way3[f * 3 + 2]; return o; };
  let looks = null;
  
  A.ask = (x, y, z, alone = -1, outer = false) => {
    if (x === A.x && y === A.y && z === A.z && outer === A.outer) return A.d;
    
    let best = Infinity, face = 0, bu = 0, bv = 0, near = 0, qx = 0, qy = 0, qz = 0, sp = alone < 0 ? 1 : 0, i = place[alone < 0 ? A.face : alone], to = i + 1; todo[0] = 0; far[0] = 0;
    for (;;) {
      for (; i < to; i++) {
        
        if (outer && looks[i] === 0) continue; const o = i * 9, ex = tri[o + 3], ey = tri[o + 4], ez = tri[o + 5], gx = tri[o + 6], gy = tri[o + 7], gz = tri[o + 8], hx = x - tri[o], hy = y - tri[o + 1], hz = z - tri[o + 2];
        const d1 = ex * hx + ey * hy + ez * hz, d2 = gx * hx + gy * hy + gz * hz; let u = 0, v = 0, is = 0;
        if (d1 <= 0 && d2 <= 0) is = 4;
        else {
          const ee = ex * ex + ey * ey + ez * ez, eg = ex * gx + ey * gy + ez * gz, d3 = d1 - ee, d4 = d2 - eg;
          if (d3 >= 0 && d4 <= d3) { is = 5; u = 1; }
          else {
            const vc = d1 * d4 - d3 * d2;
            if (vc <= 0 && d1 >= 0 && d3 <= 0) { is = 1; u = d1 / (d1 - d3 || 1e-12); }
            else {
              const d5 = d1 - eg, d6 = d2 - (gx * gx + gy * gy + gz * gz);
              if (d6 >= 0 && d5 <= d6) { is = 6; v = 1; }
              else {
                const vb = d5 * d2 - d1 * d6, va = d3 * d6 - d5 * d4;
                if (vb <= 0 && d2 >= 0 && d6 <= 0) { is = 3; v = d2 / (d2 - d6 || 1e-12); }
                else if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { is = 2; v = (d4 - d3) / (d4 - d3 + d5 - d6 || 1e-12); u = 1 - v; }
                else { const w = 1 / (va + vb + vc || 1e-12); u = vb * w; v = vc * w; }
              }
            }
          }
        }
        const px = hx - ex * u - gx * v, py = hy - ey * u - gy * v, pz = hz - ez * u - gz * v, d = px * px + py * py + pz * pz;
        if (d < best) { best = d; face = i; bu = u; bv = v; near = is; qx = px; qy = py; qz = pz; }
      }
      to = 0; while (sp > 0) {
        const b = todo[--sp]; if (far[sp] >= best) continue; const m = count[b], k = kid[b]; if (m > 0) { i = k; to = k + m; break; }
        let o = k * 6, p = box[o] - x, q = x - box[o + 3], t = p > 0 ? p : q > 0 ? q : 0, d0 = t * t; p = box[o + 1] - y; q = y - box[o + 4]; t = p > 0 ? p : q > 0 ? q : 0; d0 += t * t; p = box[o + 2] - z; q = z - box[o + 5]; t = p > 0 ? p : q > 0 ? q : 0; d0 += t * t;
        o += 6; p = box[o] - x; q = x - box[o + 3]; t = p > 0 ? p : q > 0 ? q : 0; let d1 = t * t; p = box[o + 1] - y; q = y - box[o + 4]; t = p > 0 ? p : q > 0 ? q : 0; d1 += t * t; p = box[o + 2] - z; q = z - box[o + 5]; t = p > 0 ? p : q > 0 ? q : 0; d1 += t * t;
        if (d0 < d1) { if (d1 < best) { todo[sp] = k + 1; far[sp++] = d1; } if (d0 < best) { todo[sp] = k; far[sp++] = d0; } } else { if (d0 < best) { todo[sp] = k; far[sp++] = d0; } if (d1 < best) { todo[sp] = k + 1; far[sp++] = d1; } }
      }
      if (to === 0) break;
    }
    const f = order[face]; let s, nn = 1; if (near === 0) { s = way3[f * 3] * qx + way3[f * 3 + 1] * qy + way3[f * 3 + 2] * qz; } else { const t = near < 4 ? edgeOf[f * 3 + near - 1] * 3 : ids[f * 3 + near - 4] * 3, W = near < 4 ? side : corner, a = W[t], b = W[t + 1], c = W[t + 2]; s = a * qx + b * qy + c * qz; nn = a * a + b * b + c * c; }
    A.x = x; A.y = y; A.z = z; A.outer = outer; A.face = f; A.u = bu; A.v = bv; A.px = qx; A.py = qy; A.pz = qz; A.rim = near > 0 && ((edges[f] >> (near - 1)) & 1) === 1; A.sure = near === 0 || (near < 4 && !A.rim && nn > 0.5); return (A.d = s < 0 ? -Math.sqrt(best) : Math.sqrt(best));
  };
  A.outward = (c) => { looks = new Uint8Array(n); for (let i = 0; i < n; i++) { const f = order[i]; let w = 0; for (let e = 0; e < 3; e++) w += way3[f * 3 + e] * (mid[f * 3 + e] / 3 - c[e]); if (w > 0) looks[i] = 1; } return A; };
  
  let ix = NaN, iy = 0, iz = 0, ir = 0, is = false;
  A.inside = (p, far) => { const x = p[0], y = p[1], z = p[2]; if (!(x > A.lo[0] && y > A.lo[1] && z > A.lo[2] && x < A.hi[0] && y < A.hi[1] && z < A.hi[2])) return false; const dx = x - ix, dy = y - iy, dz = z - iz; if (dx * dx + dy * dy + dz * dz < ir * ir) return is; is = A.round(x, y, z) > 0.5; ix = x; iy = y; iz = z; ir = far; return is; };
  let rx0 = NaN, ry0 = NaN, rz0 = NaN, round0 = 0;
  A.round = (x, y, z) => {
    if (x === rx0 && y === ry0 && z === rz0) return round0;
    
    let w = 0, sp = 1, re = 1, im = 0, whole = 0; todo[0] = 0;
    while (sp > 0) {
      const b = todo[--sp], o = b * 7, rx = sky[o + 3] - x, ry = sky[o + 4] - y, rz = sky[o + 5] - z, r2 = rx * rx + ry * ry + rz * rz;
      if (r2 > wide[b]) { w += (sky[o] * rx + sky[o + 1] * ry + sky[o + 2] * rz) / (r2 * Math.sqrt(r2)); continue; }
      const m = count[b]; if (m === 0) { todo[sp++] = kid[b]; todo[sp++] = kid[b] + 1; continue; }
      for (let i = kid[b]; i < kid[b] + m; i++) {
        const f = i * 9, ax = tri[f] - x, ay = tri[f + 1] - y, az = tri[f + 2] - z, bx = ax + tri[f + 3], by = ay + tri[f + 4], bz = az + tri[f + 5], cx = ax + tri[f + 6], cy = ay + tri[f + 7], cz = az + tri[f + 8], la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by * by + bz * bz), lc = Math.sqrt(cx * cx + cy * cy + cz * cz);
        
        const t0 = ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx), t = area[order[i]] < 0 ? -t0 : t0, d = la * lb * lc + (ax * bx + ay * by + az * bz) * lc + (bx * cx + by * cy + bz * cz) * la + (cx * ax + cy * ay + cz * az) * lb;
        
        if (t === 0) { if (d < 0) w += 2 * Math.atan2(t, d); continue; }
        const big = 1 / (Math.abs(t) + Math.abs(d)), p = (re * d - im * t) * big, q = (re * t + im * d) * big; if (im >= 0) { if (t > 0 && q < 0) whole++; } else if (t < 0 && q >= 0) whole--; re = p; im = q; if (p * p + q * q < 1e-200) { const k = 1 / Math.sqrt(p * p + q * q); re *= k; im *= k; }
      }
    }
    w += 2 * (Math.atan2(im, re) + 2 * Math.PI * whole);
    rx0 = x; ry0 = y; rz0 = z; return (round0 = w / (4 * Math.PI));
  };
  
  if (n === 0) { A.ask = () => A.d; A.round = () => 0; }
  return A;
}

;$run.rule=2;$module("avatar/asked.js",$m,{});
