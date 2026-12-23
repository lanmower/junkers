import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./retold.js";$run.rule=3;

import { lies } from "./motion.js";
import { mul, turns } from "../lib/rests.mjs";
const NONE = [0, 0, 0, 1], times = (a, b) => { const o = [0, 0, 0, 0]; mul(a, 0, b, 0, o, 0); return o; }, back = (q) => [-q[0], -q[1], -q[2], q[3]], turned = (q, v) => { const o = [0, 0, 0]; turns(q, 0, v, 0, o, 0); return o; };
const less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = (v) => { const l = Math.hypot(...v); return l > 1e-9 ? v.map((x) => x / l) : null; };

const arc = (a, b) => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (d < -0.9999) return [0, 0, 1, 0]; const q = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], 1 + d], l = Math.hypot(...q); return q.map((x) => x / l); };



const LINES = [], TRUNK = ["Spine", "Spine1", "Spine2", "Spine3"];
for (const s of ["Left", "Right"]) {
  LINES.push([s + "Arm", s + "ForeArm", "Top"], [s + "ForeArm", s + "Hand", s + "Arm"], [s + "Hand", s + "HandMiddle1", s + "ForeArm"], [s + "UpLeg", s + "Leg", "Hips"], [s + "Leg", s + "Foot", s + "UpLeg"]);
  for (const f of ["Thumb", "Index", "Middle", "Ring", "Pinky"]) LINES.push([s + "Hand" + f + 1, s + "Hand" + f + 2, s + "Hand"], [s + "Hand" + f + 2, s + "Hand" + f + 3, s + "Hand" + f + 1], [s + "Hand" + f + 3, "", s + "Hand" + f + 2]);
}

const plain = (n) => n.replace(/^.*[:|]/, "").toLowerCase().replace(/[\s_.\-[\]/]/g, "");
function byName(r, to) {
  const of = Object.keys(r.rig.bones), is = Object.keys(to.bones), same = of.length === is.length && of.every((n, i) => n === is[i]), R = {}, T = {}, all = (names, at) => { const o = {}; for (const n of names) if (same || !/^(bone|joint|node|undefined|null)?\d*$/.test(plain(n))) o[same ? n : plain(n)] ??= at(n); return o; }, had = all(of, (n) => r.order.indexOf(r.rig.bones[n])), has = all(is, (n) => to.bones[n]);
  for (const n in has) if (had[n] !== undefined) { T[n] = has[n]; R[n] = had[n]; }
  return [R, T];
}

function waysOf(T, L) {
  const at = new Map(Object.entries(T).map(([n, b]) => [b, n])), over = (b) => { let p = L[b].parent; while (p >= 0 && !at.has(p)) p = L[p].parent; return at.get(p); }, under = {};
  for (const n in T) (under[over(T[n])] ??= []).push(n);
  return Object.keys(T).sort((a, b) => T[a] - T[b]).map((n) => [n, under[n]?.length === 1 ? under[n][0] : "", over(T[n])]);
}

export function retold(r, c, to, once) {
  
  if (c.face) return { order: [], moves: [], grows: [], bytes: new Uint8Array(0) };
  const L = lies(to), S = r.frame, n = S.length, person = r.roles !== undefined && to.roles !== undefined, [R, T] = person ? [{ ...r.roles }, { ...to.roles }] : byName(r, to), found = Object.keys(T).length, K = c.keys, m = c.moves.length, turn = new Int16Array(c.bytes.buffer, 0, K * n * 4), place = new Float32Array(c.bytes.buffer, K * n * 8, K * m * 3);
  if (!person && (found === 0 || (found * 2 < n && found * 2 < to.count))) return `a clip of ${r.path} poses ${n} bones, of which ${to.name} has ${found} by name: it moves none of them. the clip's: ${Object.keys(r.rig.bones).slice(0, 16).join(", ")}. the body's: ${Object.keys(to.bones).slice(0, 24).join(", ")}`;
  
  const trunk = TRUNK.map((k) => R[k]).filter((b) => b !== undefined), spine = TRUNK.filter((k) => T[k] !== undefined); if (person && trunk.length) spine.forEach((k, j) => { R[k] = trunk[Math.ceil(((j + 1) * trunk.length) / spine.length) - 1]; });
  
  const across = (at, B, k) => less(at[B["Left" + k]].at, at[B["Right" + k]].at), way = (at, B) => { const v = across(at, B, "UpLeg"); return Math.atan2(v[0], v[2]); }, half = person ? (Math.round((way(L, T) - way(S, R)) / (Math.PI / 2)) * Math.PI) / 4 : 0, faces = [0, Math.sin(half), 0, Math.cos(half)];
  
  const core = new Set(Object.values(to.roles ?? {})), brought = {}, bring = [], named = new Map(); if (person && to.model) { const [R1, T1] = byName(r, to); for (let b = T.Hips; b >= 0; b = L[b].parent) core.add(b); for (const n in T1) if (!core.has(T1[n])) { T["." + n] = T1[n]; R["." + n] = R1[n]; } }
  if (person) {
    
    const on = (k) => arc(unit(across(L, T, k)), unit(turned(faces, across(S, R, k)))), hips = (brought.Hips = on("UpLeg")), top = (brought.Top = [T, R].every((B) => B.LeftArm !== undefined && B.RightArm !== undefined) ? on("Arm") : hips);
    spine.forEach((k, j) => { const x = (j + 1) / spine.length, q = hips.map((a, i) => a + (top[i] - a) * x), l = Math.hypot(...q); brought[k] = q.map((a) => a / l); });
  }
  for (const [role, on, by] of person ? LINES : waysOf(T, L)) { const had = brought[by] ?? NONE, all = [T[role], T[on], R[role], R[on]]; let q = had; if (all.every((b) => b !== undefined)) { const a = unit(turned(had, less(L[T[on]].at, L[T[role]].at))), b = unit(turned(faces, less(S[R[on]].at, S[R[role]].at))); if (a && b) q = times(arc(a, b), had); } brought[role] = q; }
  
  for (const n in T) named.set(T[n], n); for (let b = 0; b < L.length; b++) { const n = named.get(b), over = bring[L[b].parent] ?? NONE; bring[b] = n === undefined ? over : (brought[n] ??= n.endsWith("Foot") ? NONE : over); }
  
  const of = [], order = [];
  for (const role in T) if (R[role] !== undefined) of[T[role]] = { from: R[role], rest: times(times(times(back(S[R[role]].turn), back(faces)), brought[role] ?? NONE), L[T[role]].turn) };
  
  const keys = (b) => { if (of[b] === undefined) return false; let p = L[b].parent; while (p >= 0 && of[p] === undefined) p = L[p].parent; for (let j = of[b].from; j >= 0 && j !== of[p]?.from; j = r.rest[j].parent) if (c.turned[j]) return true; return false; };
  for (let b = 0; b < of.length; b++) if (once ? keys(b) : of[b] !== undefined || L[b].parent < 0) order.push(b);
  
  const hips = person ? T.Hips : of.findIndex((x) => x !== undefined && c.moves.includes(x.from)), low = (all, b) => Math.min(...all.map((x) => x[b])), tall = (all, at) => at - low(all, 1), leg = person ? (L[T.LeftUpLeg].at[1] - L[T.LeftFoot].at[1]) / (S[R.LeftUpLeg].at[1] - S[R.LeftFoot].at[1] || 1) : hips < 0 ? 1 : (tall(Object.values(T).map((b) => L[b].at), L[hips].at[1]) || 1) / (tall(Object.values(R).map((b) => S[b].at), S[of[hips].from].at[1]) || 1), chain = [];
  if (hips >= 0) for (let j = of[hips].from; j >= 0; j = r.rest[j].parent) chain.unshift(j);
  const carries = hips >= 0 && (!once || chain.some((j) => c.moves.includes(j) || (c.turned[j] && j !== of[hips].from))), moves = carries ? [hips] : [];
  
  const fellow = (j) => of.findIndex((x) => x?.from === j), others = c.moves.flatMap((j, i) => { const b = fellow(j); return b < 0 || b === hips || (core.has(b) && b !== to.roles.Hips) ? [] : [[i, j, b]]; }), grown = c.grows.flatMap((j, i) => { const b = fellow(j); return b < 0 || core.has(b) ? [] : [[i, b]]; }), g = c.grows.length, sizes = new Float32Array(c.bytes.buffer, K * (n * 8 + m * 12), K * g * 2); moves.push(...others.map(([, , b]) => b));
  const many = moves.length, bytes = new Uint8Array(K * (order.length * 8 + many * 12 + grown.length * 8)), out = new Int16Array(bytes.buffer, 0, K * order.length * 4), at = new Float32Array(bytes.buffer, K * order.length * 8, K * many * 3), size = new Float32Array(bytes.buffer, K * (order.length * 8 + many * 12)), W = [], X = [], A = [];
  const key = (k, i, j) => [0, 1, 2].map((a) => place[(k * m + i) * 3 + a] + (j === 0 ? r.mid[a] : 0)), hangs = (b) => less(L[b].at, L[b].parent < 0 ? [0, 0, 0] : L[L[b].parent].at), lays = (b, o, w) => { const p = L[b].parent; for (let a = 0; a < 3; a++) at[o + a] = w[a] / (L.scale * (p < 0 ? 1 : L[p].size)); };
  for (let k = 0; k < K; k++) {
    for (let j = 0; j < n; j++) { const o = (k * n + j) * 4, { parent: p, rest } = r.rest[j], q = [turn[o] / 32767, turn[o + 1] / 32767, turn[o + 2] / 32767, turn[o + 3] / 32767], is = q.some((x) => x !== 0) ? q : rest.slice(3, 7); W[j] = p < 0 ? is : times(W[p], is); }
    for (const j of chain) { const { parent: p, rest } = r.rest[j], i = c.moves.indexOf(j), v = i < 0 ? rest.slice(0, 3) : key(k, i, j); A[j] = p < 0 ? v : turned(W[p], v).map((x, a) => A[p][a] + S[p].size * x); }
    for (let b = 0; b < of.length; b++) { const p = L[b].parent; X[b] = of[b] !== undefined ? times(times(faces, W[of[b].from]), of[b].rest) : p < 0 ? L[b].turn : times(X[p], L[b].from); }
    order.forEach((b, i) => {
      const p = L[b].parent, q = p < 0 ? X[b] : times(back(X[p]), X[b]), o = (k * order.length + i) * 4, w = o - order.length * 4, l = Math.hypot(...q) * (k > 0 && q[0] * out[w] + q[1] * out[w + 1] + q[2] * out[w + 2] + q[3] * out[w + 3] < 0 ? -1 : 1);
      for (let a = 0; a < 4; a++) out[o + a] = Math.round((q[a] / l) * 32767);
    });
    if (carries) { const p = L[hips].parent, j = of[hips].from, far = turned(faces, less(A[j], S[j].at)), v = hangs(hips).map((x, a) => x + far[a] * leg); lays(hips, k * many * 3, p < 0 ? v : turned(back(X[p]), v)); }
    others.forEach(([i, j, b], x) => {
      const p = L[b].parent, q = r.rest[j].parent, d = less(key(k, i, j), r.rest[j].rest), far = turned(faces, q < 0 ? d : turned(S[q].turn, d).map((x) => x * S[q].size)), v = hangs(b), w = turned(back(bring[p] ?? NONE), far).map((x, a) => v[a] + x * leg);
      lays(b, (k * many + many - others.length + x) * 3, p < 0 ? w : turned(back(L[p].turn), w));
    });
    grown.forEach(([i], x) => { for (let a = 0; a < 2; a++) size[(k * grown.length + x) * 2 + a] = sizes[(k * g + i) * 2 + a]; });
  }
  return { order, moves, grows: grown.map(([, b]) => b), bytes };
}

;$run.rule=2;$module("motion/retold.js",$m,{});
