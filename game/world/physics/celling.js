import{caught as $caught,held as $held,run as $run,woke as $woke}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./celling.js";$run.rule=3;
export const cellOf = (v, C) => { const c = Math.floor(v); return c < 0 ? 0 : c >= C ? C - 1 : c; };

function workspace(cells) {
  const NONE32 = new Float32Array(0), THREE = new Float64Array(9), NORM = new Float64Array(3);
  let COUNT = new Uint32Array(cells ** 3 + 1), ENDS = new Uint8Array(0);

  function areaOf(v, i) {
    const ux = v[i + 3] - v[i], uy = v[i + 4] - v[i + 1], uz = v[i + 5] - v[i + 2];
    const wx = v[i + 6] - v[i], wy = v[i + 7] - v[i + 1], wz = v[i + 8] - v[i + 2];
    const nx = NORM[0] = uy * wz - uz * wy, ny = NORM[1] = uz * wx - ux * wz, nz = NORM[2] = ux * wy - uy * wx;
    return Math.sqrt(nx * nx + ny * ny + nz * nz);
  }

  
  function celled(T, ids, n, side, C, x, y, z, by = {}) {
    const all = C * C * C, inv = C / side, cell = (v) => cellOf(v * inv, C);
    let list = null;
    if (ENDS.length < 6 * n) ENDS = new Uint8Array(12 * n);
    COUNT.fill(0, 0, all + 1);
    for (let pass = 0; pass < 2; pass++) {
      for (let t = n - 1; t >= 0; t--) {
        const e = 6 * t;
        if (pass === 0) for (let a = 0, o = ids === null ? t * 9 : ids[t] * 9; a < 3; a++, o++) {
          const at = a === 0 ? x : a === 1 ? y : z;
          ENDS[e + 2 * a] = cell(Math.min(T[o], T[o + 3], T[o + 6]) - at - 1e-4);
          ENDS[e + 2 * a + 1] = cell(Math.max(T[o], T[o + 3], T[o + 6]) - at + 1e-4);
        }
        const i0 = ENDS[e], i1 = ENDS[e + 1], j0 = ENDS[e + 2], j1 = ENDS[e + 3], k0 = ENDS[e + 4], k1 = ENDS[e + 5];
        for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
          const c = (k * C + i) * C + j;
          if (pass === 0) COUNT[c]++; else list[--COUNT[c]] = t;
        }
      }
      if (pass === 0) {
        let at = 0;
        for (let c = 0; c <= all; c++) COUNT[c] = at += COUNT[c];
        list = n > 65535 ? new Uint32Array(at) : new Uint16Array(at);
      }
    }
    by.C = C;
    by.first = list.length > 65535 ? COUNT.slice(0, all + 1) : Uint16Array.from(COUNT.subarray(0, all + 1));
    by.list = list;
    return by;
  }

  
  function packTris(from, ids, room, ox, oy, oz, side, C, by) {
    const most = ids === null ? (from.length / 9) | 0 : ids.length;
    const tris = most ? new Float32Array(most * 12) : NONE32, P = THREE;
    let n = 0, its = ids;
    for (let m = 0; m < most; m++) {
      for (let k = 0, i = (ids === null ? m : ids[m]) * 9; k < 9; k += 3) {
        P[k] = from[i + k] + ox; P[k + 1] = from[i + k + 1] + oy; P[k + 2] = from[i + k + 2] + oz;
      }
      const l = areaOf(P, 0);
      if (!(l > room)) { if (its !== null && its === ids) its = ids.slice(); continue; }
      if (its !== ids) its[n] = ids[m];
      tris.set(P, n * 9);
      const j = tris.length - 3 * n - 3;
      tris[j] = NORM[0] / l; tris[j + 1] = NORM[1] / l; tris[j + 2] = NORM[2] / l;
      n++;
    }
    by.n = n; by.tris = n ? tris : NONE32; by.ids = its;
    if (n) celled(tris, null, n, side, C, 0, 0, 0, by);
    else { by.C = C; by.first = null; by.list = null; }
    return by;
  }
  return { areaOf, celled, packTris };
}
export const { areaOf, celled, packTris } = workspace(16);

function packCube(from, side, cells) {
  const out = workspace(cells).packTris(from, null, 1e-9, 0, 0, 0, side, cells, {});
  if (!out.n) return out;
  return structuredClone(out, {transfer: [out.tris.buffer, out.first.buffer, out.list.buffer]});
}

export async function terrain(from, side, cells) {const $r=$run.rule,$t=$run.thing;try{
  
  return $woke($held(),await $caught( packCube(structuredClone(from, {transfer: [from.buffer]}), side, cells),$r,$t));
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("physics/celling.js",$m,{});
