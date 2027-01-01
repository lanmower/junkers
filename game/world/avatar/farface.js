import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./farface.js";$run.rule=3;

const owners = new WeakMap();
const nextCorner = i => i % 3 === 2 ? i - 2 : i + 1;
function ownersOf(H, pos, C, faces) {
  let by = owners.get(pos.buffer);
  if (!by) owners.set(pos.buffer, by = new Map());
  if (by.has(faces.byteOffset)) return by.get(faces.byteOffset);
  const n = H.nv, own = new Int32Array(n).fill(-1), far = new Float64Array(n).fill(Infinity), was = new Int32Array(n);
  const F = H.faces, at = H.corners, m = F.length, A = new Uint16Array(m), D = new Float64Array(m);
  for (let i = 0; i < faces.length; i++) {
    const v = C[faces[i] * 3];
    own[v] = v; far[v] = 0; was[v] = 1;
  }
  for (let i = 0; i < m; i++) {
    const a = (A[i] = at[F[i] * 3]) * 3, b = at[F[nextCorner(i)] * 3] * 3;
    const dx = pos[a] - pos[b], dy = pos[a + 1] - pos[b + 1], dz = pos[a + 2] - pos[b + 2];
    D[i] = Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
  
  for (let s = 1, changed = 1; changed; s++) {
    changed = 0;
    for (let f = 0; f < m; f += 3) {
      if (was[A[f]] < s && was[A[f + 1]] < s && was[A[f + 2]] < s) continue;
      for (let j = 0; j < 3; j++) {
        const i = f + j, a = A[i], b = A[j === 2 ? f : i + 1], d = D[i];
        if (far[a] + d < far[b]) { far[b] = far[a] + d; own[b] = own[a]; was[b] = changed = s + 1; }
        else if (far[b] + d < far[a]) { far[a] = far[b] + d; own[a] = own[b]; was[a] = changed = s + 1; }
      }
    }
  }
  by.set(faces.byteOffset, own);
  return own;
}

let cache;
export function freeFarface() { cache = null; }



function skinAreas(H, p) {
  const n = H.nv;
  if (!cache || cache.area.length < n * 4) cache = {
    area: new Float32Array(4 * n), sums: new Float32Array(6 * n),
    nr: new Float32Array(3 * n), open: new Float32Array(n), dim: new Float32Array(n),
  };
  if (cache.head === H && cache.pos === p) return cache;
  cache.head = H; cache.pos = p;
  const { area } = cache, F = H.faces, C = H.corners;
  area.fill(0, 0, 4 * n);
  for (let i = 0; i < F.length; i += 3) {
    const v = C[3 * F[i]], j = C[3 * F[i + 1]], k = C[3 * F[i + 2]];
    if (H.kind[v] & H.kind[j] & H.kind[k] & 8) continue; 
    const a = 3 * v, b = 3 * j, c = 3 * k;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, w = Math.sqrt(x * x + y * y + z * z);
    for (let t = i; t < i + 3; t++) {
      const o = 4 * C[3 * F[t]];
      area[o] += x; area[o + 1] += y; area[o + 2] += z; area[o + 3] += w;
    }
  }
  return cache;
}


export function meant(H, pos, p, C, faces, bare, lit) {
  const own = ownersOf(H, pos, C, faces), n = H.nv, { area, sums: s, nr, open, dim } = skinAreas(H, p);
  
  s.fill(0, 0, 6 * n); nr.fill(0, 0, 3 * n); open.fill(0, 0, n); dim.fill(0, 0, n);
  for (let v = 0; v < n; v++) {
    const o = own[v], u = Math.min(bare[v], 1);
    if (o < 0 || !(u > 0)) continue;
    const a = 6 * o, b = 4 * v, w = u * area[b + 3];
    s[a] += u * area[b]; s[a + 1] += u * area[b + 1]; s[a + 2] += u * area[b + 2];
    s[a + 3] += w * bare[v]; s[a + 4] += w * (lit[v] || 0); s[a + 5] += w;
  }
  for (let v = 0; v < n; v++) {
    if (own[v] !== v) continue;
    const a = 6 * v, w = s[a + 5], l = Math.sqrt(s[a] ** 2 + s[a + 1] ** 2 + s[a + 2] ** 2);
    if (w > 0 && l > 0) {
      s[a] /= l; s[a + 1] /= l; s[a + 2] /= l; s[a + 3] /= w; s[a + 4] /= w;
    } else { s[a + 3] = bare[v]; s[a + 4] = lit[v]; }
    s[a + 5] = 0; 
  }
  
  
  for (let i = 0; i < faces.length; i++) {
    const v = C[3 * faces[i]], a = 6 * v, b = 6 * C[3 * faces[nextCorner(i)]];
    const t = Math.max(0, s[a] * s[b] + s[a + 1] * s[b + 1] + s[a + 2] * s[b + 2]) * 0.5;
    for (let k = 0; k < 3; k++) nr[3 * v + k] += s[a + k] + t * (s[b + k] - s[a + k]);
    open[v] += s[a + 3] + t * (s[b + 3] - s[a + 3]); dim[v] += s[a + 4] + t * (s[b + 4] - s[a + 4]); s[a + 5]++;
  }
  for (let v = 0; v < n; v++) {
    const w = s[6 * v + 5]; if (!w) continue;
    const o = 3 * v, l = Math.sqrt(nr[o] ** 2 + nr[o + 1] ** 2 + nr[o + 2] ** 2) || 1;
    nr[o] /= l; nr[o + 1] /= l; nr[o + 2] /= l; open[v] /= w; dim[v] /= w;
  }
  return { own, nr, bare: open, lit: dim };
}

;$run.rule=2;$module("avatar/farface.js",$m,{});
