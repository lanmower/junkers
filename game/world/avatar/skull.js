import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skull.js";$run.rule=3;import { netsOf } from "./faces.js";
import { pointsOf, shaped } from "./headnet.js";
import { headSides } from "./headwear.js";
import { rested } from "./ownface.js";
import { STD } from "./person.js";

const DEEP = 0.0004;
const scalp = (y, z) => y > 0.045 || (z < -0.045 && y > -0.045) || (y > 0.02 && z < 0.045);

export function rounded(net, has, hc, hs) {
  let { faces, C, p, nr } = net; const named = Object.keys(has).filter((k) => net[k]), hc1 = hc[1], hc2 = hc[2], invHs = 1 / hs, thresh = 8 * DEEP * hs;
  for (;;) {
    const n = p.length / 3, cut = new Map(), at = new Map(), on = new Uint8Array(n), fresh = [], corners = [], out = [], nC = C.length / 3;
    for (let v = 0, o = 0; v < n; v++, o += 3) if (scalp((p[o + 1] - hc1) * invHs, (p[o + 2] - hc2) * invHs)) on[v] = 1;
    
    const half = (a, b) => {
      if (!on[a] || !on[b]) return -1; if (a > b) { const t = a; a = b; b = t; } const key = a * 65536 + b, had = cut.get(key); if (had !== undefined) return had; let is = -1;
      const ao = a * 3, bo = b * 3, dx = p[bo] - p[ao], dy = p[bo + 1] - p[ao + 1], dz = p[bo + 2] - p[ao + 2];
      const sa = dx * nr[ao] + dy * nr[ao + 1] + dz * nr[ao + 2], sb = dx * nr[bo] + dy * nr[bo + 1] + dz * nr[bo + 2];
      if (sb - sa > thresh) { is = n + fresh.length / 4; fresh.push(a, b, sa, sb); }
      cut.set(key, is); return is;
    };
    const corner = (c, e) => { const v = half(C[c * 3], C[e * 3]); if (v < 0) return -1; const key = c < e ? c * 65536 + e : e * 65536 + c; let id = at.get(key); if (id === undefined) { id = nC + corners.length / 3; at.set(key, id); corners.push(v, (C[c * 3 + 1] + C[e * 3 + 1]) >> 1, (C[c * 3 + 2] + C[e * 3 + 2]) >> 1); } return id; };
    for (let f = 0, L = faces.length; f < L; f += 3) {
      let t0 = faces[f], t1 = faces[f + 1], t2 = faces[f + 2];
      if (on[C[t0 * 3]] + on[C[t1 * 3]] + on[C[t2 * 3]] < 2) { out.push(t0, t1, t2); continue; }
      let m0 = corner(t0, t1), m1 = corner(t1, t2), m2 = corner(t2, t0);
      const many = (m0 >= 0) + (m1 >= 0) + (m2 >= 0);
      if (!many) { out.push(t0, t1, t2); continue; }
      if (many === 3) { out.push(t0, m0, m2, m0, t1, m1, m2, m1, t2, m0, m1, m2); continue; }
      
      while (!(m0 >= 0 && (many === 1 || m1 >= 0))) { const tt = t0; t0 = t1; t1 = t2; t2 = tt; const tm = m0; m0 = m1; m1 = m2; m2 = tm; }
      if (many === 1) out.push(t0, m0, t2, m0, t1, t2); else out.push(m0, t1, m1, t0, m0, m1, t0, m1, t2);
    }
    const nf = fresh.length / 4;
    if (!nf) return { ...net, faces, C, p, nr };
    const was = p, ways = nr, p2 = new Float32Array((n + nf) * 3), nr2 = new Float32Array((n + nf) * 3);
    p2.set(was); nr2.set(ways);
    for (let i = 0, fi = 0, vo = n * 3; i < nf; i++, fi += 4, vo += 3) {
      const ao = fresh[fi] * 3, bo = fresh[fi + 1] * 3, sa = fresh[fi + 2], sb = fresh[fi + 3];
      p2[vo] = (was[ao] + was[bo]) / 2 + (ways[bo] * sb - ways[ao] * sa) / 8;
      p2[vo + 1] = (was[ao + 1] + was[bo + 1]) / 2 + (ways[bo + 1] * sb - ways[ao + 1] * sa) / 8;
      p2[vo + 2] = (was[ao + 2] + was[bo + 2]) / 2 + (ways[bo + 2] * sb - ways[ao + 2] * sa) / 8;
      const nx = ways[ao] + ways[bo], ny = ways[ao + 1] + ways[bo + 1], nz = ways[ao + 2] + ways[bo + 2], l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nr2[vo] = nx / l; nr2[vo + 1] = ny / l; nr2[vo + 2] = nz / l;
    }
    p = p2; nr = nr2;
    net = { ...net };
    for (const k of named) {
      const a = net[k], w = has[k], b = new (a.constructor === Array ? Float64Array : a.constructor)((n + nf) * w);
      b.set(a);
      if (w === 1 && a instanceof Uint8Array) { for (let i = 0, fi = 0; i < nf; i++, fi += 4) b[n + i] = Math.min(a[fresh[fi]], a[fresh[fi + 1]]); }
      else if (w === 1) { for (let i = 0, fi = 0; i < nf; i++, fi += 4) b[n + i] = (a[fresh[fi]] + a[fresh[fi + 1]]) / 2; }
      else { for (let i = 0, fi = 0; i < nf; i++, fi += 4) { const ca = fresh[fi] * w, cb = fresh[fi + 1] * w, to = (n + i) * w; for (let q = 0; q < w; q++) b[to + q] = (a[ca + q] + a[cb + q]) / 2; } }
      net[k] = b;
    }
    const C2 = new Uint16Array(C.length + corners.length); C2.set(C); C2.set(corners, C.length); C = C2; faces = Uint16Array.from(out);
  }
}

export function skullFrom(P, W, table, heads) { const S = bareOf(P, W, table, heads); if (!S) return null; const p = S.points(); for (let o = 0; o < p.length; o += 3) { p[o] *= P.head.wide; p[o + 1] *= P.head.long; } if (S.H.own) p.roots = S.H.marks.subarray(15, 17); return p; }

export function seenFrom(P, W, face, table, heads) { const S = bareOf(P, W, table, heads); return S && { H: S.H, ...S.seen(face) }; }

function bareOf(P, W, table, heads) { const n = netsOf(P, W, table, heads); if (!n) return null; const { two, net, H, a, b } = n; return { net, by: two.join(), H, points: () => pointsOf(a, b, two[2], two[3]), seen: (face) => shaped(P, W, H.own ? face : rested(P, face, W), two, a, b, H) }; }

const SIDES = new WeakMap();
export function skullSides(P, W, table, heads) { const S = bareOf(P, W, table, heads); if (!S) return null; const key = S.net.buffer ?? S.net; let by = SIDES.get(key); if (!by) SIDES.set(key, (by = new Map())); let is = by.get(S.by); if (!is) by.set(S.by, (is = headSides(S.points(), Array.from(S.H.faces, (c) => S.H.corners[c * 3]), STD.headCentre))); return is; }

;$run.rule=2;$module("avatar/skull.js",$m,{});
