import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./farface.js";$run.rule=3;

const owners = new WeakMap();

function ownersOf(H, pos, C, faces) {
  const by = owners.get(pos.buffer) ?? owners.set(pos.buffer, new Map()).get(pos.buffer); if (by.has(faces.byteOffset)) return by.get(faces.byteOffset);
  const n = H.nv, own = new Int32Array(n).fill(-1), far = new Float64Array(n).fill(Infinity), F = H.faces, at = H.corners, m = F.length, A = new Uint16Array(m), D = new Float64Array(m), was = new Int32Array(n); for (let i = 0; i < faces.length; i++) { const v = C[faces[i] * 3]; own[v] = v; far[v] = 0; was[v] = 1; }
  for (let i = 0; i < m; i++) { const a = (A[i] = at[F[i] * 3]) * 3, b = at[F[i % 3 > 1 ? i - 2 : i + 1] * 3] * 3, dx = pos[a] - pos[b], dy = pos[a + 1] - pos[b + 1], dz = pos[a + 2] - pos[b + 2]; D[i] = Math.sqrt(dx * dx + dy * dy + dz * dz); }
  for (let s = 1, goes = 1; goes; s++) { goes = 0; for (let f = 0; f < m; f += 3) if (was[A[f]] >= s || was[A[f + 1]] >= s || was[A[f + 2]] >= s) for (let j = 0; j < 3; j++) { const i = f + j, a = A[i], b = A[j > 1 ? f : i + 1], d = D[i]; if (far[a] + d < far[b]) { far[b] = far[a] + d; own[b] = own[a]; was[b] = goes = s + 1; } else if (far[b] + d < far[a]) { far[a] = far[b] + d; own[a] = own[b]; was[a] = goes = s + 1; } } }
  by.set(faces.byteOffset, own); return own;
}
let _all = new Float64Array(0), _nr = new Float32Array(0), _open = new Float32Array(0), _dim = new Float32Array(0), _fn64 = new Float64Array(0), _meantP = null, _meantH = null, _meantB = null;
export function freeFarface() { _all = new Float64Array(0); _nr = new Float32Array(0); _open = new Float32Array(0); _dim = new Float32Array(0); _fn64 = new Float64Array(0); _meantP = _meantH = _meantB = null; }
function skinTrisOf(H) {
  if (H.skinTris) return H.skinTris;
  const F = H.faces, m = F.length, at = H.corners, kind = H.kind, out = new Uint16Array(m);
  let k = 0;
  for (let i = 0; i < m; i += 3) {
    const v0 = at[F[i] * 3], v1 = at[F[i + 1] * 3], v2 = at[F[i + 2] * 3];
    if (kind[v0] & kind[v1] & kind[v2] & 8) continue;
    out[k++] = v0; out[k++] = v1; out[k++] = v2;
  }
  return (H.skinTris = out.subarray(0, k));
}

export function meant(H, pos, p, C, faces, bare, lit) {
  const own = ownersOf(H, pos, C, faces), n = H.nv, n3 = 3 * n, tris = skinTrisOf(H), m = tris.length, nt = m / 3;
  if (_all.length < n) _all = new Float64Array(n); else _all.fill(0, 0, n);
  if (_nr.length < n3) _nr = new Float32Array(n3); else _nr.fill(0, 0, n3);
  if (_open.length < n) _open = new Float32Array(n); else _open.fill(0, 0, n);
  if (_dim.length < n) _dim = new Float32Array(n); else _dim.fill(0, 0, n);
  const all = _all, nr = _nr, open = _open, dim = _dim;
  const needFn = nt * 4;
  if (_meantP !== p || _meantH !== H || _meantB !== bare || _fn64.length < needFn) {
    if (_fn64.length < needFn) _fn64 = new Float64Array(needFn);
    const fn = _fn64;
    for (let i = 0, t = 0; i < m; i += 3, t += 4) {
      const v0 = tris[i], v1 = tris[i + 1], v2 = tris[i + 2];
      const e0 = bare[v0], e1 = bare[v1], e2 = bare[v2];
      if (!(e0 > 0 || e1 > 0 || e2 > 0)) { fn[t + 3] = -1; continue; }
      const a = v0 * 3, b = v1 * 3, c = v2 * 3, px = p[a], py = p[a + 1], pz = p[a + 2], ux = p[b] - px, uy = p[b + 1] - py, uz = p[b + 2] - pz, vx = p[c] - px, vy = p[c + 1] - py, vz = p[c + 2] - pz, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, large = Math.sqrt(x * x + y * y + z * z);
      fn[t] = x; fn[t + 1] = y; fn[t + 2] = z; fn[t + 3] = large;
      if (e0 > 0) { const o = own[v0]; if (o >= 0) { const s = e0 > 1 ? 1 : e0, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e0; const l0 = lit[v0]; if (l0) dim[o] += w * l0; } }
      if (e1 > 0) { const o = own[v1]; if (o >= 0) { const s = e1 > 1 ? 1 : e1, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e1; const l1 = lit[v1]; if (l1) dim[o] += w * l1; } }
      if (e2 > 0) { const o = own[v2]; if (o >= 0) { const s = e2 > 1 ? 1 : e2, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e2; const l2 = lit[v2]; if (l2) dim[o] += w * l2; } }
    }
    _meantP = p; _meantH = H; _meantB = bare;
  } else {
    const fn = _fn64;
    for (let i = 0, t = 0; i < m; i += 3, t += 4) {
      const large = fn[t + 3]; if (large < 0) continue;
      const v0 = tris[i], v1 = tris[i + 1], v2 = tris[i + 2], x = fn[t], y = fn[t + 1], z = fn[t + 2];
      const e0 = bare[v0], e1 = bare[v1], e2 = bare[v2];
      if (e0 > 0) { const o = own[v0]; if (o >= 0) { const s = e0 > 1 ? 1 : e0, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e0; const l0 = lit[v0]; if (l0) dim[o] += w * l0; } }
      if (e1 > 0) { const o = own[v1]; if (o >= 0) { const s = e1 > 1 ? 1 : e1, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e1; const l1 = lit[v1]; if (l1) dim[o] += w * l1; } }
      if (e2 > 0) { const o = own[v2]; if (o >= 0) { const s = e2 > 1 ? 1 : e2, w = large * s, o3 = o * 3; nr[o3] += x * s; nr[o3 + 1] += y * s; nr[o3 + 2] += z * s; all[o] += w; open[o] += w * e2; const l2 = lit[v2]; if (l2) dim[o] += w * l2; } }
    }
  }
  for (let i = 0, L = faces.length; i < L; i++) { const v = C[faces[i] * 3], av = all[v]; if (av < 0) continue; const o = v * 3, nx = nr[o], ny = nr[o + 1], nz = nr[o + 2], l = Math.sqrt(nx * nx + ny * ny + nz * nz); if (!(av > 0 && l > 0)) { open[v] = bare[v]; dim[v] = lit[v]; } else { open[v] /= av; dim[v] /= av; nr[o] = nx / l; nr[o + 1] = ny / l; nr[o + 2] = nz / l; } all[v] = -1; }
  return { nr, bare: open, lit: dim };
}

;$run.rule=2;$module("avatar/farface.js",$m,{});
