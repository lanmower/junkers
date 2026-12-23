import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./piece.js";$run.rule=3;




export const schema = { of: { is: "thing", has: "physics/body" }, root: "u8", from: "vec3f", seed0: "u32", seed1: "u32", seed2: "u32", count0: "u8", count1: "u8", count2: "u8", cell0: "u8", cell1: "u8", cell2: "u8", drawn: "u8", faces: "f32[]" };
export const local = ["faces"];
export function mesh(m, lod, thing) {
  const p = thing.physics?.piece, f = p?.faces, sx = thing.size.x || 1, sy = thing.size.y || 1, sz = thing.size.z || 1;
  if (p?.drawn !== 0) return;
  
  for (let i = 3; i < f.length; i += 1 + 3 * (Math.abs(f[i]) % 1000)) {
    const n = Math.abs(f[i]);
    if (n < 1000) for (let j = 1; j + 1 < n; j++) for (const c of [i + 1, i + 1 + j * 3, i + 4 + j * 3]) m.vertex((f[c] - f[0]) / sx, (f[c + 1] - f[1]) / sy, (f[c + 2] - f[2]) / sz);
  }
}
function cuts(from, to, s, a, b, c, d) {
  to.length = 0;
  for (let n = from.length / s, k = 0, j = n - 1, dj = a * from[j * s] + b * from[j * s + 1] + c * from[j * s + 2] - d; k < n; k++) {
    const dk = a * from[k * s] + b * from[k * s + 1] + c * from[k * s + 2] - d;
    if ((dk <= 0) !== (dj <= 0)) { const t = dj / (dj - dk); for (let q = 0; q < s; q++) to.push(from[j * s + q] + (from[k * s + q] - from[j * s + q]) * t); }
    if (dk <= 0) for (let q = 0; q < s; q++) to.push(from[k * s + q]);
    j = k; dj = dk;
  }
}


function inside(v, s, x, y, z) {
  let n = 0;
  for (let i = 0; i + 3 * s <= v.length; i += 3 * s) {
    const ax = v[i], ay = v[i + 1], az = v[i + 2], ux = v[i + s] - ax, uy = v[i + s + 1] - ay, uz = v[i + s + 2] - az, wx = v[i + 2 * s] - ax, wy = v[i + 2 * s + 1] - ay, wz = v[i + 2 * s + 2] - az;
    const hx = 0.6513 * wz - 0.5352 * wy, hy = 0.5352 * wx - 0.5377 * wz, hz = 0.5377 * wy - 0.6513 * wx, det = ux * hx + uy * hy + uz * hz;
    if (det > -1e-14 && det < 1e-14) continue;
    const tx = x - ax, ty = y - ay, tz = z - az, e = (tx * hx + ty * hy + tz * hz) / det;
    if (e < 0 || e > 1) continue;
    const qx = ty * uz - tz * uy, qy = tz * ux - tx * uz, qz = tx * uy - ty * ux, g = (0.5377 * qx + 0.6513 * qy + 0.5352 * qz) / det;
    if (g >= 0 && e + g <= 1 && (wx * qx + wy * qy + wz * qz) / det > 0) n++;
  }
  return (n & 1) === 1;
}

function planeAt(f, i) {
  const n = f[i] % 1000;
  let nx = 0, ny = 0, nz = 0, mx = 0, my = 0, mz = 0;
  for (let k = 0; k < n; k++) { const a = i + 1 + k * 3, b = i + 1 + ((k + 1) % n) * 3; nx += (f[a + 1] - f[b + 1]) * (f[a + 2] + f[b + 2]); ny += (f[a + 2] - f[b + 2]) * (f[a] + f[b]); nz += (f[a] - f[b]) * (f[a + 1] + f[b + 1]); mx += f[a]; my += f[a + 1]; mz += f[a + 2]; }
  const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
  return l > 0 ? [nx / l, ny / l, nz / l, (nx * mx + ny * my + nz * mz) / (l * n)] : null;
}
export function remesh(m, lod, thing, mesh) {
  const p = thing.physics?.piece, f = p?.faces, v = mesh.vertices, s = mesh.stride;
  
  if (!(f?.length > 3) || v.length === 0) return;
  
  
  let ax = p.from.x, ay = p.from.y, az = p.from.z || 1, by = 0, ox = thing.size.x || 1, oy = thing.size.y || 1, oz = thing.size.z || 1, floor = 0;
  if (p.drawn === 2) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 1; i < v.length; i += s) { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; }
    const tall = hi - lo || 1;
    ax = ay = az = p.from.y / tall; by = -lo * ay; ox = oy = oz = oy / tall; floor = lo;
  }
  
  
  const planes = [];
  const shown = [], solids = [];
  for (let i = 3; i < f.length; i += 1 + 3 * (Math.abs(f[i]) % 1000)) {
    const n = f[i];
    if (n > 1000 && n < 2000) shown.push(i);
    if (n === 3000) solids.push([]);
    const w = n > 2 && (n < 1000 || n > 2000) && n !== 3000 ? planeAt(f, i) : null;
    if (w === null) continue;
    if (n > 2000) { solids[solids.length - 1].push(w); continue; }
    planes.push(w[0] * ax, w[1] * ay, w[2] * az, w[3] - w[1] * by, w[0], w[1], w[2], i);
  }
  const out = (w, o) => { const rest = []; for (let a = 3; a < s; a++) rest.push(w[o + a]); m.vertex((w[o] * ax - f[0]) / ox, (w[o + 1] * ay + by - f[1]) / oy + floor, (w[o + 2] * az - f[2]) / oz, ...rest); };
  
  const its = (w, o, n) => {
    if (solids.length === 0) return true;
    let x = 0, y = 0, z = 0;
    for (let k = 0; k < n; k++) { x += w[o + k * s] / n; y += w[o + k * s + 1] / n; z += w[o + k * s + 2] / n; }
    return solids.some((p) => p.every((q) => q[0] * x * ax + q[1] * (y * ay + by) + q[2] * z * az - q[3] < 2e-3));
  };
  let from = [], to = [];
  for (let i = 0; i + 3 * s <= v.length; i += 3 * s) {
    let gone = false, cut = false;
    for (let q = 0; q < planes.length && !gone; q += 8) {
      let beyond = 0;
      for (let k = 0; k < 3; k++) { const o = i + k * s; if (planes[q] * v[o] + planes[q + 1] * v[o + 1] + planes[q + 2] * v[o + 2] - planes[q + 3] > 1e-6) beyond++; }
      if (beyond === 3) gone = true; else if (beyond > 0) cut = true;
    }
    if (gone) continue;
    if (!cut) { if (its(v, i, 3)) { out(v, i); out(v, i + s); out(v, i + 2 * s); } continue; }
    from.length = 0;
    for (let k = 0; k < 3 * s; k++) from.push(v[i + k]);
    for (let q = 0; q < planes.length && from.length >= 3 * s; q += 8) { cuts(from, to, s, planes[q], planes[q + 1], planes[q + 2], planes[q + 3]); const swap = from; from = to; to = swap; }
    if (from.length >= 3 * s && its(from, 0, from.length / s)) for (let k = 1; k + 1 < from.length / s; k++) { out(from, 0); out(from, k * s); out(from, (k + 1) * s); }
  }
  
  
  
  
  const n3 = (v.length / s / 3) | 0, every = Math.max(1, Math.ceil((n3 * 3) / 64)) * s, own = [];
  let cx = 0, cy = 0, cz = 0, seen = 0, convex = n3 > 3;
  for (let i = 0; i < v.length; i += every) { cx += v[i]; cy += v[i + 1]; cz += v[i + 2]; seen++; }
  cx /= seen || 1; cy /= seen || 1; cz /= seen || 1;
  for (let i = 0; i + 3 * s <= v.length && convex; i += 3 * s) {
    const ux = v[i + s] - v[i], uy = v[i + s + 1] - v[i + 1], uz = v[i + s + 2] - v[i + 2], wx = v[i + 2 * s] - v[i], wy = v[i + 2 * s + 1] - v[i + 1], wz = v[i + 2 * s + 2] - v[i + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, d = nx * v[i] + ny * v[i + 1] + nz * v[i + 2];
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (!(l > 1e-12)) continue;
    
    if (nx * cx + ny * cy + nz * cz > d) { nx = -nx; ny = -ny; nz = -nz; d = -d; }
    for (let k = 0; k < v.length && convex; k += every) convex = nx * v[k] + ny * v[k + 1] + nz * v[k + 2] - d <= 1e-4 * l;
    own.push(nx, ny, nz, d);
  }
  
  const parted = shown.length > 0;
  if (!parted) for (let q = 0; q < planes.length; q += 8) shown.push(planes[q + 7], q);
  for (let u = 0; u < shown.length; u += parted ? 1 : 2) {
    const i = shown[u], q = shown[u + 1], n = f[i] % 1000;
    let mx = 0, my = 0, mz = 0;
    from.length = 0;
    for (let k = 0; k < n; k++) { const c = i + 1 + k * 3, x = f[c] / ax, y = (f[c + 1] - by) / ay, z = f[c + 2] / az; from.push(x, y, z); for (let e = 3; e < s; e++) from.push(0); mx += x; my += y; mz += z; }
    mx /= n; my /= n; mz /= n;
    if (!parted && !inside(v, s, mx + (0.001 * planes[q + 4]) / ax, my + (0.001 * planes[q + 5]) / ay, mz + (0.001 * planes[q + 6]) / az)) continue;
    let near = 0, least = Infinity;
    for (let k = 0; k < v.length; k += s) { const e = (v[k] - mx) * (v[k] - mx) + (v[k + 1] - my) * (v[k + 1] - my) + (v[k + 2] - mz) * (v[k + 2] - mz); if (e < least) { least = e; near = k; } }
    for (let k = 0; k < n; k++) for (let e = 3; e < s; e++) from[k * s + e] = v[near + e];
    if (convex && !parted) for (let k = 0; k < own.length && from.length >= 3 * s; k += 4) { cuts(from, to, s, own[k], own[k + 1], own[k + 2], own[k + 3]); const swap = from; from = to; to = swap; }
    for (let k = 1; k + 1 < from.length / s; k++) { out(from, 0); out(from, k * s); out(from, (k + 1) * s); }
  }
}

;$run.rule=2;$module("physics/piece.js",$m,{});
