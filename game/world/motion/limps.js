import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./limps.js";$run.rule=3;



import { LANES, PARTS } from "./limp.js";
import { cross, dot, len as long, sub } from "../lib/vectors.mjs";
const apart = (p, d1, q, d2) => {
  const r = sub(p, q), a = dot(d1, d1) || 1e-9, e = dot(d2, d2) || 1e-9, f = dot(d2, r), c = dot(d1, r), b = dot(d1, d2), den = a * e - b * b; let s = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0, t = (b * s + f) / e;
  if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); }
  return long([r[0] + d1[0] * s - d2[0] * t, r[1] + d1[1] * s - d2[1] * t, r[2] + d1[2] * s - d2[2] * t]);
};
const F = new Float32Array(1), U = new Uint32Array(F.buffer), word = (x) => { F[0] = x; return U[0]; };



const NONE = 0xffffffff;
const ordered = (ops) => {
  const last = new Map(), rows = [];
  for (const [does, behind, holds = behind] of ops) { let l = Math.max(...behind.map((x) => last.get(x) ?? 0)); while (rows[l]?.length === LANES) l++; (rows[l] ??= []).push(does); for (const x of holds) last.set(x, l + 1); }
  const wide = Math.max(0, ...rows.map((r) => r.length)); return [rows.length, wide, ...rows.flatMap((r) => [...r, ...new Array(wide - r.length).fill(NONE)])];
};

export function partsOf(bones, limbs, { falls, fold = 0.4 } = {}) {
  const n = bones.length, kids = bones.map(() => []), role = new Array(n).fill(null), off = new Uint8Array(n), limbed = new Uint8Array(n), reach = new Float64Array(n);
  bones.forEach((b, i) => { if (b.parent >= 0) kids[b.parent].push(i); off[i] = b.laid || b.loose || (b.parent >= 0 && off[b.parent]) ? 1 : 0; });
  const all = limbs.slice(), takes = (l, kind, pole) => { l.forEach((b, p) => { role[b] ??= { kind, part: p + 1, l, pole }; }); };
  for (const limb of all) takes(...limb);
  
  bones.forEach((b, i) => { if (role[i] === null && !off[i] && /fore_?arm|lower_?arm|elbow/i.test(b.name.replace(/[ .-]/g, "_")) && b.parent >= 0 && role[b.parent] === null && kids[i].length) takes([b.parent, i, kids[i].find((c) => !off[c]) ?? kids[i][0]], 0); });
  for (let i = n - 1; i >= 0; i--) { const p = bones[i].parent; if (role[i] !== null) limbed[i] = 1; if (p < 0) continue; if (limbed[i]) limbed[p] = 1; reach[p] = Math.max(reach[p], reach[i] + long(sub(bones[i].at, bones[p].at))); }
  const trunk = (i) => limbed[i] && role[i] === null, some = falls === undefined ? null : new Set(falls), far = (i) => (bones[i].parent < 0 ? 1 : long(sub(bones[i].at, bones[bones[i].parent].at)));
  
  const over = new Uint8Array(n), aside = new Uint8Array(n), legs = all.some((l) => l[1] === 1);
  if (some === null) bones.forEach((b, i) => {
    const p = b.parent, on = kids[i].filter((c) => !off[c] && (!legs || limbed[c])), c = on[0]; if (p >= 0 && (aside[p] || (over[p] && legs && !limbed[i]))) { aside[i] = 1; return; }
    over[i] = +((p < 0 || over[p] === 1) && on.length === 1 && role[i] === null && role[c] === null && (legs || (p < 0 && bones[c].at[1] - b.at[1] > 0.2 && (Math.abs(b.at[1] + 0.5) < 0.05 || Math.abs(b.at[1]) < 0.02))));
  });
  const is = bones.map((b, i) => {
    const p = b.parent; if (off[i] || i > 255 || over[i] || aside[i]) return false; if (some !== null) return some.has(i);
    if (far(i) < 1e-4) return false; if (limbed[i]) return role[i] === null || role[i].part < 5;
    
    return p < 0 || reach[i] > 0.1 || (!trunk(p) && role[p] === null && far(i) > 0.04);
  });
  
  if (some === null) for (let i = n - 1; i > 0; i--) { const p = bones[i].parent; if (is[i] && !limbed[i] && p >= 0 && !over[p] && !off[p] && !limbed[p] && far(p) > 1e-4) is[p] = true; }
  for (let c = is.filter(Boolean).length; c > PARTS; c--) {
    const has = new Set(); is.forEach((k, i) => { if (k) for (let p = bones[i].parent; p >= 0; p = bones[p].parent) if (is[p]) { has.add(p); break; } });
    let least = -1; is.forEach((k, i) => { if (k && !has.has(i) && (least < 0 || far(i) < far(least))) least = i; }); is[least] = false;
  }
  const part = new Array(n).fill(-1), list = [];
  for (let i = 0; i < n; i++) { const p = bones[i].parent; if (is[i]) { part[i] = list.length; list.push(i); } else if (p >= 0) part[i] = part[p]; }

  for (let i = 0; i < n; i++) if (part[i] < 0) part[i] = bones[i].parent >= 0 && part[bones[i].parent] >= 0 ? part[bones[i].parent] : 0;
  const N = list.length, at = (b) => bones[list[b]].at, up = list.map((i, b) => (b === 0 ? -1 : bones[i].parent < 0 || over[bones[i].parent] ? 0 : part[bones[i].parent])), below = list.map((_, b) => up.map((p, c) => (p === b ? c : -1)).filter((c) => c >= 0));
  const D = Math.PI / 180, wide = Math.min(2.5, Math.max(0.3, fold / 0.4)), out = [], ends = [], thick = [], axes = [], joins = [], places = [];
  for (let b = 0; b < N; b++) {
    const i = list[b], r = role[i], P = bones[i].at, mine = below[b], end = mine.find((c) => role[list[c]] === null) ?? mine[0] ?? -1, p = up[b], from = p >= 0 ? at(p) : null; let tip = null;
    if (end < 0) { const l = from ? sub(P, from) : [0, 0.1, 0], far = long(l) || 0.1, s = r !== null && r.kind === 1 && r.part >= 3 ? 0 : r !== null ? 0.6 : Math.min(1, 0.11 / far); tip = s === 0 ? [0, -0.03, -0.1] : [l[0] * s, l[1] * s, l[2] * s]; if (r !== null && r.kind === 0 && r.part >= 3) { const t = 0.1 / far; tip = [l[0] * t, l[1] * t, l[2] * t]; } }
    const E = end >= 0 ? at(end) : [P[0] + tip[0], P[1] + tip[1], P[2] + tip[2]], way = sub(E, P), l = long(way); ends.push(E);
    const u = l > 0 ? way.map((x) => x / l) : [0, 1, 0], aside = Math.max(0, ...mine.filter((c) => c !== end).map((c) => { const d = sub(at(c), P), k = dot(d, u); return long([d[0] - u[0] * k, d[1] - u[1] * k, d[2] - u[2] * k]); }));
    thick.push(r === null ? (trunk(i) ? Math.min(0.11, Math.max(0.035, 0.75 * aside)) : end < 0 ? Math.min(0.06, Math.max(0.012, 0.5 * l)) : Math.min(0.05, Math.max(0.01, 0.35 * l))) : r.part === 1 ? Math.min(0.07, Math.max(0.01, 0.18 * l)) : r.part === 2 ? Math.min(0.05, Math.max(0.008, 0.14 * l)) : Math.min(0.03, Math.max(0.008, 0.18 * l)));
    axes.push(u);
  }
  
  for (let b = 0; b < N; b++) if (trunk(list[b]) && thick[b] <= 0.0351) { const by = [up[b], ...below[b]].filter((c) => c >= 0 && trunk(list[c])).map((c) => thick[c]); if (by.length) thick[b] = Math.max(thick[b], 0.95 * Math.min(...by)); }
  for (let b = 0; b < N; b++) {
    const i = list[b], r = role[i], p = up[b], mine = below[b], end = mine.find((c) => role[list[c]] === null) ?? mine[0] ?? -1; let hinge = null, lim = [45, 25, 0];
    if (p >= 0) {
      if (r !== null) {
        if (r.part === 2 && r.kind !== 2 && end >= 0) {
          const a = bones[r.l[0]].at, d = sub(bones[i].at, a), dd = long(d) || 1, dn = d.map((x) => x / dd), pole0 = r.pole ?? [0, 0, r.kind === 1 ? -1 : 1], k = dot(pole0, dn), pole = [pole0[0] - dn[0] * k, pole0[1] - dn[1] * k, pole0[2] - dn[2] * k], ax = cross(pole, dn), al = long(ax);
          
          if (al > 1e-3) { const e = sub(ends[b], bones[i].at), el = long(e) || 1, en = e.map((x) => x / el), A = ax.map((x) => x / al), bent = Math.atan2(dot(cross(dn, en), A), dot(dn, en)); hinge = A; lim = [-bent / D - 5, (r.kind === 1 ? 140 : 145) - bent / D, 0]; }
        }
        if (hinge === null) lim = r.part === 1 ? (r.kind === 1 ? [64, 30, 44] : [95, 45, 30]) : r.part === 2 ? [70, 25, 0] : r.kind === 1 ? [35, 15, 0] : [55, 25, 0];
      } else lim = trunk(i) ? [16 * wide, 12 * wide, 7 * wide] : [35 * wide, 30, trunk(list[p]) ? 5 : 0];
    }
    const side = p >= 0 && r !== null && r.part === 1 && trunk(list[p]) ? 4 : 0, v = hinge ?? (end < 0 ? sub(ends[b], bones[i].at) : [0, 0, 0]);
    const what = (hinge ? 1 : 0) | (mine.length === 0 ? 2 : 0) | side;
    if (p >= 0) joins.push([b | (p << 8) | (what << 16), [b, p]]);
    for (let e = 0; e < (what & 2 ? 3 : 2); e++) places.push(side && e === 0 ? [b | (p << 16), [b, p]] : [b | (e << 8) | (b << 16), [b]]);
    out.push((i & 255) | ((p + 1) << 8) | (what << 16), end + 1, word(v[0]), word(v[1]), word(v[2]), word(thick[b]), word(lim[0] * D), word(lim[1] * D), word(lim[2] * D));
  }
  const pairs = [];
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
    if (up[a] === b || up[b] === a || (up[a] >= 0 && up[a] === up[b] && trunk(list[up[a]]) && role[list[a]] !== null && role[list[b]] !== null && role[list[a]].kind !== role[list[b]].kind)) continue;
    const most = Math.min(thick[a] + thick[b], 0.95 * apart(at(a), sub(ends[a], at(a)), at(b), sub(ends[b], at(b)))); if (most > 0.018) pairs.push([(a | (b << 8) | (Math.round(Math.min(1, most) * 65535) << 16)) >>> 0, [a, b]]);
  }
  const hang = bones.flatMap((b, i) => (b.loose && b.parent >= 0 ? [[i, [b.parent], [i]]] : []));
  const lists = [joins, joins.slice().reverse(), places, pairs, hang].map(ordered), from = [lists.length]; for (const l of lists.slice(0, -1)) from.push(from.at(-1) + l.length);
  return [N, 2 + out.length + part.length, ...out, ...part, ...from, ...lists.flat()];
}

;$run.rule=2;$module("motion/limps.js",$m,{});
