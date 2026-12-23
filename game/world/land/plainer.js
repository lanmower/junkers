import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plainer.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};




const D0 = new Float64Array(0), I0 = new Int32Array(0), B0 = new Uint8Array(0), H0 = new Uint16Array(0);
const NONE = { q: D0, a: D0, r: D0, x: D0, rs: I0, to: I0, seen: I0, first: I0, adj: I0, es: I0, ec: H0, hit: B0 }, KEYS = Object.keys(NONE), Z = { ...NONE, ends: new Int32Array(2049) }, ASK = {};

const QW = 11, COST = new Float32Array(2), ENDS = new Float64Array(2), BITS = new Int32Array(COST.buffer);

export function emptied() { const b = Z.q.buffer; if (b.byteLength) b.transfer?.(0); Object.assign(Z, NONE); }
function wide() {
  let all = 0, at = 0, grew = false;
  for (let i = 0; i < KEYS.length; i++) {
    const k = KEYS[i], need = ASK[k] | 0, have = Z[k].length;
    if (need > have) { grew = true; ASK[k] = Math.max(need, have + (have >>> 1)); } else ASK[k] = have;
    all += ASK[k] * Z[k].BYTES_PER_ELEMENT;
  }
  if (grew) { emptied(); const b = new ArrayBuffer(all); for (let i = 0; i < KEYS.length; i++) { const k = KEYS[i]; at += (Z[k] = new Z[k].constructor(b, at, ASK[k])).byteLength; } }
  for (let i = 0; i < KEYS.length; i++) ASK[KEYS[i]] = 0;
}
function room(n, ni, RW, lock) {
  let r = 0; for (let v = 0; v < n; v++) if ((lock[v] & 63) !== 0) r += QW;
  ASK.rs = ASK.to = ASK.hit = ASK.seen = ASK.first = n; ASK.x = 3 * n; ASK.q = QW * n; ASK.a = RW * n; ASK.adj = ASK.ec = ni; ASK.es = 2 * ni; ASK.r = r; wide();
  Z.r.fill(0, 0, r);
}




export function plainer(V, w, n, I, ni, e, long, lock, A, K, T, lean, cell) {
  const RW = K === 0 ? 0 : 11 + 4 * K; room(n, ni, RW, lock); sums(V, w, n, I, ni, lock, A, K, RW, lean ?? e / long); Z.hit.fill(1, 0, n);
  if (cell) for (let v = 0, X = Z.x, o = 0; v < n; v++, o += 3) Z.seen[v] = ((X[o + 2] / cell) << 12) | ((X[o] / cell) << 6) | (X[o + 1] / cell);
  for (let c = cell;; c = 0) {
    const ne = costs(n, I, ni, lock, A, K, RW, e * e, c), went = joins(V, w, n, I, lock, RW, long * long, ne, e * e, cell), had = ni; ni = packs(I, ni, T);
    if (c) Z.hit.fill(1, 0, n); else if (went === 0 || had - ni < had / 64) return ni;
  }
}
function sums(V, w, n, I, ni, lock, A, K, RW, lean) {
  const q = Z.q, G = Z.a, rim = Z.r, rs = Z.rs, X = Z.x; q.fill(0, 0, QW * n); G.fill(0, 0, RW * n);
  
  for (let v = 0, o = 0, p = 0, r = 0, to = Z.to; v < n; v++, o += w, p += 3) {
    to[v] = v; if ((lock[v] & 63) !== 0) { rs[v] = r; r += QW; }
    X[p] = V[o]; X[p + 1] = V[o + 1]; X[p + 2] = V[o + 2];
  }
  for (let t = 0; t < ni; t += 3) {
    const i0 = I[t], i1 = I[t + 1], i2 = I[t + 2], a = 3 * i0, b = 3 * i1, c = 3 * i2, x = X[a], y = X[a + 1], z = X[a + 2], ux = X[b] - x, uy = X[b + 1] - y, uz = X[b + 2] - z, vx = X[c] - x, vy = X[c + 1] - y, vz = X[c + 2] - z;
    const rims_ = ((lock[i0] & lock[i1]) | (lock[i1] & lock[i2]) | (lock[i2] & lock[i0])) & 63;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const area = Math.sqrt(nx * nx + ny * ny + nz * nz), flat = area > 1e-12; if (flat) { nx /= area; ny /= area; nz /= area; } else nx = ny = nz = 0;
    
    
    if (rims_ !== 0) for (let j = 0; j < 3; j++) {
      const a = I[t + j], b = I[t + (j + 1) % 3], face = lock[a] & lock[b] & 63; if (face === 0) continue;
      const across = face & 12 ? ny : face & 3 ? nx : nz; if (flat && lean !== 0 && 1 - across * across > lean * lean) continue;
      const g = w * a, h = w * b, x = V[g], y = V[g + 1], z = V[g + 2]; let dx = V[h] - x, dy = V[h + 1] - y, dz = V[h + 2] - z; const l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (!(l > 1e-6)) continue;
      dx /= l; dy /= l; dz /= l;
      const px = dy * nz - dz * ny, py = dz * nx - dx * nz, pz = dx * ny - dy * nx;
      const m0 = flat ? px * px : 1 - dx * dx, m1 = flat ? py * py : 1 - dy * dy, m2 = flat ? pz * pz : 1 - dz * dz, m3 = flat ? px * py : -dx * dy, m4 = flat ? px * pz : -dx * dz, m5 = flat ? py * pz : -dy * dz, k0 = -(m0 * x + m3 * y + m4 * z), k1 = -(m3 * x + m1 * y + m5 * z), k2 = -(m4 * x + m5 * y + m2 * z);
      for (let o = 0; o < 2; o++) { const f = rs[o === 0 ? a : b]; rim[f] += l * m0; rim[f + 1] += l * m1; rim[f + 2] += l * m2; rim[f + 3] += l * m3; rim[f + 4] += l * m4; rim[f + 5] += l * m5; rim[f + 6] += l * k0; rim[f + 7] += l * k1; rim[f + 8] += l * k2; rim[f + 9] -= l * (k0 * x + k1 * y + k2 * z); rim[f + 10] += l; }
    }
    if (!flat) continue;
    const d = -(nx * x + ny * y + nz * z), s = Math.sqrt(area);
    const snx = s * nx, sny = s * ny, snz = s * nz, sd = s * d;
    const q0 = snx * nx, q1 = sny * ny, q2 = snz * nz, q3 = snx * ny, q4 = snx * nz, q5 = sny * nz, q6 = snx * d, q7 = sny * d, q8 = snz * d, q9 = sd * d;
    for (let j = 0, f = QW * i0; j < 3; j++, f = QW * (j === 1 ? i1 : i2)) { q[f] += q0; q[f + 1] += q1; q[f + 2] += q2; q[f + 3] += q3; q[f + 4] += q4; q[f + 5] += q5; q[f + 6] += q6; q[f + 7] += q7; q[f + 8] += q8; q[f + 9] += q9; q[f + 10] += s; }
    if (K === 0) continue;
    let d0 = 0, d1 = 0, d2 = 0, r = 0, hasR = false;
    let a0 = 0, a1 = 0, a2 = 0, a3 = 0, a4 = 0, a5 = 0, b0 = 0, b1 = 0, b2 = 0, k0 = 0, bent = 0; const h0 = RW * i0, h1 = RW * i1, h2 = RW * i2;
    for (let k = 0, g0 = h0 + 11, g1 = h1 + 11, g2 = h2 + 11, p0 = K * i0, p1 = K * i1, p2 = K * i2; k < K; k++, g0 += 4, g1 += 4, g2 += 4) {
      const p = A[p0 + k], m = A[p1 + k] - p, o = A[p2 + k] - p;
      
      let gw = p;
      if (m !== 0 || o !== 0) {
        if (!hasR) { hasR = true; d0 = ux * ux + uy * uy + uz * uz; d1 = ux * vx + uy * vy + uz * vz; d2 = vx * vx + vy * vy + vz * vz; r = 1 / (d0 * d2 - d1 * d1); }
        const um = (d2 * m - d1 * o) * r, vm = (d0 * o - d1 * m) * r;
        if (um !== 0 || vm !== 0) {
          const gx = um * ux + vm * vx, gy = um * uy + vm * vy, gz = um * uz + vm * vz; gw = p - gx * x - gy * y - gz * z;
          a0 += gx * gx; a1 += gy * gy; a2 += gz * gz; a3 += gx * gy; a4 += gx * gz; a5 += gy * gz; b0 += gx * gw; b1 += gy * gw; b2 += gz * gw;
          const sx = s * gx, sy = s * gy, sz = s * gz; bent = 1;
          G[g0] += sx; G[g0 + 1] += sy; G[g0 + 2] += sz; G[g1] += sx; G[g1 + 1] += sy; G[g1 + 2] += sz; G[g2] += sx; G[g2 + 1] += sy; G[g2 + 2] += sz;
        }
      }
      k0 += gw * gw; const sw = s * gw; G[g0 + 3] += sw; G[g1 + 3] += sw; G[g2 + 3] += sw;
    }
    k0 *= s; G[h0 + 9] += k0; G[h1 + 9] += k0; G[h2 + 9] += k0; if (bent === 0) continue;
    a0 *= s; a1 *= s; a2 *= s; a3 *= s; a4 *= s; a5 *= s; b0 *= s; b1 *= s; b2 *= s;
    for (let j = 0, h = h0; j < 3; j++, h = j === 1 ? h1 : h2) { G[h] += a0; G[h + 1] += a1; G[h + 2] += a2; G[h + 3] += a3; G[h + 4] += a4; G[h + 5] += a5; G[h + 6] += b0; G[h + 7] += b1; G[h + 8] += b2; G[h + 10]++; }
  }
}


function costs(n, I, ni, lock, A, K, RW, most, cell) {
  const q = Z.q, G = Z.a, rim = Z.r, rs = Z.rs, X = Z.x, hit = Z.hit, es = Z.es, ec = Z.ec, ends = Z.ends, seen = Z.seen;
  let ne = 0; ends.fill(0); const in1 = cell ? -1 : 0;
  const first = Z.first, adj = Z.adj; first.fill(-1, 0, n);
  for (let t = 0; t < ni; t += 3) {
    const i0 = I[t], i1 = I[t + 1], i2 = I[t + 2], edge = t * 2;
    adj[t] = first[i2]; first[i2] = edge;
    adj[t + 1] = first[i0]; first[i0] = edge + 2;
    adj[t + 2] = first[i1]; first[i1] = edge + 5;
    if ((hit[i0] | hit[i1] | hit[i2]) === 0) continue;
    for (let a = i0, b = i1, c = i2, j = 0; j < 3; j++) {
      
      const la = lock[a], lb = lock[b];
      if ((a < b || (la & lb & 63) !== 0) && (hit[a] | hit[b]) !== 0 && seen[a & in1] === seen[b & in1]) {
        ENDS[0] = ENDS[1] = Infinity;
        for (let s = 0, g = a, h = b, lg = la, lh = lb; s < 2; s++, g = b, h = a, lg = lb, lh = la) {
          if ((lg & (128 | (63 & ~lh))) !== 0) continue;
          const f = QW * g, hp = 3 * h, x = X[hp], y = X[hp + 1], z = X[hp + 2], weight = q[f + 10];
          let r = q[f + 9] + x * (q[f] * x + 2 * (q[f + 3] * y + q[f + 4] * z + q[f + 6])) + y * (q[f + 1] * y + 2 * (q[f + 5] * z + q[f + 7])) + z * (q[f + 2] * z + 2 * q[f + 8]);
          r = (r < 0 ? 0 : r) / weight;
          if ((lg & 63) !== 0) { const p = rs[g], m = (rim[p + 9] + x * (rim[p] * x + 2 * (rim[p + 3] * y + rim[p + 4] * z + rim[p + 6])) + y * (rim[p + 1] * y + 2 * (rim[p + 5] * z + rim[p + 7])) + z * (rim[p + 2] * z + 2 * rim[p + 8])) / rim[p + 10]; if (m > r) r = m; }
          if (K !== 0 && !(r > most || r >= ENDS[0])) {
            const h0 = RW * g; let m = G[h0 + 9];
            if (G[h0 + 10] === 0) {
              for (let k = 0, i = h0 + 14, o = K * h; k < K; k++, i += 4) { const cc = A[o + k]; m += cc * (cc * weight - 2 * G[i]); }
            } else {
              m += x * (G[h0] * x + 2 * (G[h0 + 3] * y + G[h0 + 4] * z + G[h0 + 6])) + y * (G[h0 + 1] * y + 2 * (G[h0 + 5] * z + G[h0 + 7])) + z * (G[h0 + 2] * z + 2 * G[h0 + 8]);
              for (let k = 0, i = h0 + 14, o = K * h; k < K; k++, i += 4) { const cc = A[o + k]; m += cc * (cc * weight - 2 * (G[i - 3] * x + G[i - 2] * y + G[i - 1] * z + G[i])); }
            }
            if (m > 0) r += m / weight;
          }
          ENDS[s] = r; if (r === 0) break;
        }
        const r1 = (COST[0] = ENDS[0]), r2 = (COST[1] = ENDS[1]), sw = +(r2 < r1) | +(r1 !== r1), on = +(r1 <= most) | +(r2 <= most), key = (BITS[sw] >>> 20) & 2047;
        es[ne] = 4 * (t + j) + 2 * (j === 2) + sw; ec[ne] = key; $z(ends[key + 1] += $adds(on)); ne += on;
      }
      const was = a; a = b; b = c; c = was;
    }
  }
  return ne;
}
function joins(V, w, n, I, lock, RW, most_, ne, most, cell) {
  const q = Z.q, G = Z.a, rim = Z.r, rs = Z.rs, X = Z.x, to = Z.to, hit = Z.hit, seen = Z.seen, first = Z.first, adj = Z.adj, es = Z.es, ec = Z.ec, ends = Z.ends;
  if (!cell) seen.fill(-1, 0, n); hit.fill(0, 0, n); COST[0] = most; for (let k = 1, at = ends[0], top = (BITS[0] >>> 20) & 2047; k <= top; k++) ends[k] = at += ends[k];
  
  for (let k = 0; k < ne; k++) es[ne + ($z(ends[ec[k]] += $adds(1)) - 1)] = es[k];
  let went = 0;
  for (let k = 0; k < ne; k++) {
    const at = es[ne + k], edge = at >>> 1, e0 = edge >>> 1, a = I[e0], b = I[e0 + 1 - 3 * (edge & 1)], swap = (a ^ b) & -(at & 1), u = a ^ swap, v = b ^ swap; if (((hit[u] & 5) | (hit[v] & 1)) !== 0) continue;
    
    let shared = 0, turns = false;
    const pu = 3 * u, pv = 3 * v, ux = X[pu], uy = X[pu + 1], uz = X[pu + 2], vx = X[pv], vy = X[pv + 1], vz = X[pv + 2];
    for (let o = first[u]; o >= 0; o = adj[o >>> 1]) {
      const o0 = o >>> 1, c = to[I[o0]], d = to[I[o0 + 1 - 3 * (o & 1)]]; if (!cell) seen[c] = seen[d] = k; if (c === v || d === v || c === d) continue;
      const pc = 3 * c, pd = 3 * d, cx = X[pc], cy = X[pc + 1], cz = X[pc + 2], x = X[pd] - cx, y = X[pd + 1] - cy, z = X[pd + 2] - cz, ax = ux - cx, ay = uy - cy, az = uz - cz, bx = vx - cx, b_y = vy - cy, bz = vz - cz;
      if (bx * bx + b_y * b_y + bz * bz > most_) { turns = true; break; }
      const nx = y * az - z * ay, ny = z * ax - x * az, nz = x * ay - y * ax, mx = y * bz - z * b_y, my = z * bx - x * bz, mz = x * b_y - y * bx;
      const dot = nx * mx + ny * my + nz * mz;
      if (dot <= 0 || dot * dot <= 0.0625 * (nx * nx + ny * ny + nz * nz) * (mx * mx + my * my + mz * mz)) { turns = true; break; }
    }
    if (!(turns || cell)) {
      
      seen[u] = seen[v] = -1;
      for (let o = first[v]; o >= 0; o = adj[o >>> 1]) {
        const o0 = o >>> 1, c = to[I[o0]], d = to[I[o0 + 1 - 3 * (o & 1)]];
        if (seen[c] === k) { shared++; seen[c] = -1; }
        if (seen[d] === k) { shared++; seen[d] = -1; }
      }
    }
    if (turns || (!cell && shared !== (lock[u] !== 0 ? 1 : 2))) { hit[u] = 2; hit[v] |= 2; continue; }
    to[u] = v; hit[u] = 1; hit[v] = cell ? 6 : 1; went++;
    for (let j = 0, a = QW * u, b = QW * v; j < QW; j++) q[b + j] += q[a + j];
    if (RW !== 0) {
      const ga = RW * u, gb = RW * v;
      if (G[ga + 10] === 0) { G[gb + 9] += G[ga + 9]; for (let j = 14; j < RW; j += 4) G[gb + j] += G[ga + j]; }
      else for (let j = 0; j < RW; j++) G[gb + j] += G[ga + j];
    }
    if ((lock[u] & 63) !== 0) for (let j = 0, a = rs[u], b = rs[v]; j < QW; j++) rim[b + j] += rim[a + j];
    if (lock[v] === 0) { const a = w * u, b = w * v; V[b + 3] += V[a + 3]; V[b + 4] += V[a + 4]; V[b + 5] += V[a + 5]; }
  }
  return went;
}
function packs(I, ni, T) {
  const to = Z.to; let at = 0; for (let t = 0; t < ni; t += 3) { const a = to[I[t]], b = to[I[t + 1]], c = to[I[t + 2]]; if (a === b || b === c || a === c) continue; I[at] = a; I[at + 1] = b; I[at + 2] = c; if (T !== null) T[at / 3] = T[t / 3]; at += 3; }
  return at;
}


export function runs(n, I, ni, J, T, U) {
  ASK.first = n; ASK.adj = ni; ASK.es = 2 * ni; wide();
  const head = Z.first, ring = Z.adj, next = Z.es; head.fill(-1, 0, n);
  for (let t = 0; t < ni; t += 3) for (let i = t, a = I[t + 2]; i < t + 3; i++) {
    const b = I[i], lo = a < b ? a : b, hi = a ^ b ^ lo; let k = hi < n ? head[lo] : -1; a = b;
    while (k >= 0 && next[2 * k + 1] !== hi) k = next[2 * k];
    if (k >= 0) { ring[i] = ring[k]; ring[k] = i; } else { ring[i] = i; next[2 * i] = head[lo]; next[2 * i + 1] = hi; head[lo] = i; }
  }
  
  
  const TAKEN = 1 << 31, INDEX = ~TAKEN; let at = 0;
  const on = (i) => { let o = -1; for (let k = ring[i] & INDEX; k !== i;) { const link = ring[k]; if (link >= 0 && (o < 0 || k < o)) o = k; k = link & INDEX; } return o; };
  const any = (i) => { let k = ring[i]; while (k !== i && ring[k] < 0) k = ring[k] & INDEX; return k !== i; };
  const waits = (t) => { t -= t % 3; return any(t) + any(t + 1) + any(t + 2); };
  const takes = (t) => { ring[t] |= TAKEN; ring[t + 1] |= TAKEN; ring[t + 2] |= TAKEN; if (U !== null) U[at / 3] = T[t / 3]; J[at] = I[t]; J[at + 1] = I[t + 1]; J[at + 2] = I[t + 2]; at += 3; };
  for (let s = 0; s < ni; s += 3) {
    if (ring[s] < 0) continue;
    takes(s); let u = 0, c = -1, k = 0;
    for (let i = s + 1, m = 3; i <= s + 3; i++) { const o = on(i < s + 3 ? i : s); if (o >= 0 && (k = waits(o)) < m) { m = k; c = o; u = I[i - 1]; } }
    while (c >= 0) {
      const t = c - (c % 3), a = t + ((c + 1) % 3), b = t + ((c + 2) % 3), is = I[c] === u, v = I[is ? b : c]; takes(t);
      const o = on(is ? a : b); c = on(is ? b : a);
      if (o >= 0 && (c < 0 || ((k = waits(o)) > 0 && k < waits(c)))) c = o; else u = v;
    }
  }
}

;$run.rule=2;$module("land/plainer.js",$m,{});
