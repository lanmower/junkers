import{WeakMap}from"../../../spawn/core/weak.mjs";import{hasAuthority}from"../../../spawn/net/authority.mjs";import{changedAt as $changedAt,goneAt as $goneAt,groupOf,havingAt as $havingAt,module as $module,nearAt as $nearAt,worldPosition}from"../../../spawn/core/world.mjs";import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{me}from"../../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./inside.mjs";$run.rule=3;const $s0=$site("lib/inside.mjs",103,0),$s1=$site("lib/inside.mjs",105,1),$s2=$site("lib/inside.mjs",110,2),$s3=$site("lib/inside.mjs",111,3),$s4=$site("lib/inside.mjs",114,4),$s5=$site("lib/inside.mjs",122,5),$s6=$site("lib/inside.mjs",128,6),$s7=$site("lib/inside.mjs",143,7),$s8=$site("lib/inside.mjs",158,8),$s9=$site("lib/inside.mjs",159,9);




import { bodies } from "./bodies.mjs";
import { eye } from "./eye.mjs";
import { bent, own } from "./viewer.mjs";


const THICK = 0.085, EIGHTH = 0.125, LEADS = 3;

const B = new Float64Array(8), V = new Float64Array(8), P = new Float64Array(13);




const reachBucket = new Map(), bucketCounts = new Int32Array(96);
const PAD = 0.5, reachOf = (x, y, z) => Math.max(Math.hypot(x, y, z) / 2 + LEADS * Math.min(Math.min(x, y, z) / 2, EIGHTH * Math.max(x, y, z)), (1 + LEADS * THICK) * y);
const bucketOf = (r) => (r <= 16 ? Math.max(0, Math.ceil(r * 4) - 1) : Math.min(95, 63 + Math.ceil(Math.log2(r / 16))));
const reachAt = (b) => (b < 64 ? (b + 1) * 0.25 : 16 * 2 ** (b - 63));
let camera = null, who = null, most = 0, topBucket = -1, room = 0, stir = true, fresh = true, glides = false, is = [], had = [], pasts = 0, rigs, saw = NaN, nz;
function setReach(t, r) {
  const b = r > 0 ? bucketOf(r) : -1, prev = reachBucket.get(t);
  if (prev === b) return;
  if (prev !== undefined) bucketCounts[prev]--;
  if (b >= 0) { reachBucket.set(t, b); bucketCounts[b]++; if (b > topBucket) { topBucket = b; most = reachAt(b); } } else reachBucket.delete(t);
  if (prev === topBucket && bucketCounts[prev] === 0) { while (topBucket >= 0 && bucketCounts[topBucket] === 0) topBucket--; most = topBucket >= 0 ? reachAt(topBucket) : 0; }
}
export let slept;
const ours = [], none = [], by = [], byIdx = new Map(), past = [], reach = [], mine = [], kept = [], O = [], lines = new WeakMap(), BARS = [[0, -0.5, 0, 0, 0.5, 0, 0], [0, 0, -0.5, 0, 0, 0.5, 0], [0, 0, 0, -0.5, 0, 0, 0.5]];

function lays(rest) {
  const n = rest.names.length, off = new Uint8Array(n), at = [], up = new Uint8Array(n), all = [0]; let top = -1;
  for (const l of rest.limbs) for (const b of l.bones) off[b] = 1;
  for (const c of rest.chains) for (const b of c) off[b] = 1;
  for (let b = 0; b < n; b++) { at.push(rest.place(b)); const p = rest.parent(b); if (p >= 0 && off[p]) off[b] = 1; if (!off[b] && (top < 0 || at[b][1] > at[top][1])) top = b; }
  if (top < 0) return null;
  
  if (rest.tall) { const h = rest.rig.roles?.Head; if (off[h] === 0) top = h; for (let b = top; b >= 0; b = rest.parent(b)) up[b] = 1; }
  for (let b = 0; b < n; b++) if (!off[b] && (!rest.tall || up[b])) { const p = rest.parent(b); if (p >= 0 || !rest.tall) all.push(...at[p < 0 ? b : p], ...at[b]); }
  
  all.push(...at[top], at[top][0], Math.max(at[top][1], rest.rig.high ? 1 : 0.5), at[top][2]);
  for (let i = 1; i < all.length; i += 3) all[0] = Math.max(all[0], Math.hypot(all[i], all[i + 1], all[i + 2]));
  return all;
}

function turns() {
  for (let n = 4; n < 7; n++) {
    if (B[n] === 0) continue;
    const k = Math.cos(B[n]), s = n === 4 ? -Math.sin(B[n]) : Math.sin(B[n]), i = n === 5 ? 1 : 0, j = n === 6 ? 1 : 2;
    for (let o = 0; o < 6; o += 3) { const a = P[o + i], b = P[o + j]; P[o + i] = k * a + s * b; P[o + j] = k * b - s * a; }
  }
}

function lies(A) {
  const cx = P[0], cy = P[1], cz = P[2], sx = P[9], sy = P[10], sz = P[11]; let near = Infinity;
  for (let i = 1; i < A.length; i += 6) {
    const ax = A[i] * sx, ay = A[i + 1] * sy, az = A[i + 2] * sz, ux = A[i + 3] * sx - ax, uy = A[i + 4] * sy - ay, uz = A[i + 5] * sz - az, long = ux * ux + uy * uy + uz * uz, px = cx - ax, py = cy - ay, pz = cz - az, k = long > 0 ? Math.max(0, Math.min(1, (px * ux + py * uy + pz * uz) / long)) : 0;
    const dx = k * ux - px, dy = k * uy - py, dz = k * uz - pz, d = dx * dx + dy * dy + dz * dz;
    if (d < near) { near = d; P[6] = dx; P[7] = dy; P[8] = dz; }
  }
  return !(near < (P[12] * LEADS) ** 2) ? 0 : near < P[12] ** 2 ? 3 : P[6] * P[3] + P[7] * P[4] + P[8] * P[5] <= 0 ? 2 : 1;
}


function holds(t, was, o) {const $r=$run.rule,$t=$run.thing;try{
  const p = t.at, s = t.size; if (p === undefined || s === undefined) return 0;
  
  const rides = p.parent !== null, asked = rides || !hasAuthority(t); let yet = 0;
  if (asked) { if (!worldPosition(t, B)) return 0; yet = B[7]; } else { B[0] = p.space; B[1] = p.x; B[2] = p.y; B[3] = p.z; }
  for (let n = 4; --n; ) P[n - 1] = B[n] = V[n] - (o[n + 8] = B[n]);
  if (B[0] !== V[0]) return 0;
  for (let n = asked ? 7 : 4; --n; ) o[n] = B[n];
  
  const left = yet === 0 ? 0 : rides ? Infinity : Math.hypot(p.x - V[1] + P[0], p.y - V[2] + P[1], p.z - V[3] + P[2]);
  
  const x = s.x, y = s.y, z = s.z, off = Math.hypot(P[0], P[1], P[2]); let out = off - reachOf(x, y, z);
  if (!(out <= 0 || out - left < room)) return 0;
  o[0] = o[7] = o[8] = -1;
  $run.rule=2;const rest = t["motion/body"] === undefined || bodies.rest === null ? null : bodies.rest(t);
  let A = rest === null ? null : lines.get(rest); if (A === undefined) lines.set(rest, (A = lays(rest)));
  const most = Math.max(x, y, z), tall = A !== null && rest.tall, thick = tall ? THICK * y : Math.min(Math.min(x, y, z) / 2, EIGHTH * most);
  if (A !== null && rigs !== undefined) { const R = (tall ? y : most) * A[0] + LEADS * thick; if (out > 0 || off > R) { out = Math.max(out, off - R); past[pasts] = t; reach[pasts++] = off - out; } }
  if (out > 0) { if (out - left < room) room = out - left; if (out < left) glides = true; return 0; }
  const came = was.includes(t), limp = t["motion/limp"];
  if (!came && limp !== undefined && !limp.up) return 1;
  let sx = tall ? y : x, sy = y, sz = tall ? y : z;
  if (A === null) { A = BARS[y === most ? 1 : x === most ? 0 : 2]; sx = sy = sz = Math.max(0, most - 2 * thick); }
  if (!asked) { B[4] = t.rotation?.y ?? 0; B[5] = t.rotation?.x ?? 0; B[6] = t.rotation?.z ?? 0; }
  P[3] = eye.fx; P[4] = Math.sin(eye.tilt); P[5] = eye.fz; turns(); P[9] = sx; P[10] = sy; P[11] = sz; P[12] = thick;
  const k = lies(A), d = Math.hypot(P[6], P[7], P[8]), group = k && groupOf(t), sole = group === 0 || rest === null, stood = k > 2 || (group !== 0 && (came || k > 1));
  if (yet !== 0) glides = true; o[0] = yet !== 0 ? -1 : Math.min(-out, k === 0 ? d - LEADS * thick : stood && !sole && was !== none ? LEADS * thick - d : k > 2 ? thick - d : -1); o[7] = rides || B[5] || B[6] ? -1 : o[0]; o[8] = B[4];
  return (o[12] = stood ? (sole ? 3 : 2) : 1);
}finally{$run.rule=$r;$run.thing=$t}}

const FEW = 64;
export function stoodIn(news) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  if (bodies.rigged !== rigs) { rigs = bodies.rigged; stir = true; }
  $run.rule=2;const k = news && eye.led === saw ? news("lib/inside.mjs") : NaN;
  if ((slept = !glides && k === nz && eye.space === V[6] && !stir)) return is; nz = NaN;
  if (byIdx.size !== by.length) { byIdx.clear(); for (let i = 0; i < by.length; i++) byIdx.set(by[i], i); }
  if (topBucket < 0 && most > 0) { most = 0; for (const t of $havingAt($s0, "size", "motion/body")) {$run.thing=t; const s = t.size, r = reachOf(s.x, s.y, s.z); if (r > 0) setReach(t, r); };$run.thing=$t; }
  
  for (const t of $changedAt($s1, "size", "motion/body")) {$run.thing=t;
    const s = t.size, r = reachOf(s.x, s.y, s.z);
    if (r > 0) setReach(t, r);
    stir = true;
  };$run.thing=$t;
  for (const t of $changedAt($s2, "player")) stir = true;
  for (const t of $changedAt($s3, "camera")) if (t.camera > 0 === (V[0] === 0)) stir = true;
  
  let few = FEW, went = false, search = stir, moved = glides; glides = false;
  for (const t of $goneAt($s4, "motion/body")) {$run.thing=t; setReach(t, 0); if (!search && V[0] !== 0) went = true; };$run.thing=$t;
  if (eye.looks !== saw || eye.space !== V[6]) {
    room -= Math.hypot(V[1] - (V[1] = eye.x - bent.x), V[2] - (V[2] = eye.y - bent.y), V[3] - (V[3] = eye.z - bent.z));
    moved = fresh = true; search ||= !(room >= 0) || mainCamera !== camera || me !== who || eye.space !== V[6] || bent.space !== V[7];
  }
  saw = eye.looks ?? NaN;
  
  if (!search && V[0] !== 0) {
    for (const t of $changedAt($s5, 0, "at", "motion/body")) {
      const p = t.at, lone = p.parent === null, idx = byIdx.get(t), o = idx === undefined ? undefined : O[idx];
      if (o !== undefined) { moved = true; if (!went) { if (lone) { o[9] = p.x; o[10] = p.y; o[11] = p.z; went = p.space !== V[0]; } else if (worldPosition(t, B) && B[0] === V[0] && B[4] === o[4] && B[5] === o[5] && B[6] === o[6]) { o[9] = B[1]; o[10] = B[2]; o[11] = B[3]; } else went = true; } }
      else if (few-- === 0) { search = true; break; }
      else if (lone || worldPosition(t, B)) { const s = t.size, off = Math.hypot((lone ? p.x : B[1]) - V[1], (lone ? p.y : B[2]) - V[2], (lone ? p.z : B[3]) - V[3]); let out = off - most; if (out < room && s !== undefined && (out += most - reachOf(s.x, s.y, s.z)) < room) { const k = past.indexOf(t); if (k >= 0 && k < pasts) { went ||= out <= 0; out = off - reach[k]; } if (out < room) room = out; } }
    }
    if (!search && by.length !== 0) { for (const t of $changedAt($s6, "rotation", "motion/body")) { const idx = byIdx.get(t), o = idx === undefined ? undefined : O[idx]; if (few-- <= 0) { went = true; break; } if (o !== undefined) { const q = t.rotation; moved = true; o[0] = q.x || q.z ? -1 : o[7] - 3 * Math.hypot(o[1], o[3]) * Math.min(Math.abs(q.y - o[8]), 1); } } }
  }
  const w = had, old = by.length; let n = 0, m = 0, j = -1, all = old;
  
  if (!search && !went) for (j = moved ? 0 : old; j < old; j++) {
    const o = O[j]; if (!(2 * Math.max(Math.abs(V[1] - o[9] - o[1]), Math.abs(V[2] - o[10] - o[2]), Math.abs(V[3] - o[11] - o[3])) <= o[0])) break;
  }
  search ||= !(room >= 0);
  if (!search && j === old) return (nz = k), is;
  let L = j; had = is; is = w; fresh = true;
  
  if (search) {
    const c = (camera = mainCamera); who = me; stir = false; pasts = 0; V[6] = eye.space; V[7] = bent.space;
    if (V[0] !== (V[0] = c === null || c.at === undefined || eye.space === 0 || !(c.camera > 0) ? 0 : bent.space === 0 ? eye.space : c.at.space)) L = 0;
    room = V[0] !== 0 && bent.space === 0 ? PAD : 0;
    if (V[0] !== 0 && most !== 0) for (const t of $nearAt($s7, V, most + PAD, "motion/body")) if (!byIdx.has(t)) past[all++] = t;
  }
  for (let i = j = 0; i < all; i++) {
    const t = i < old ? by[i] : past[i], p = t.at?.parent ?? null, theirs = t.player === me || (p !== null && t.player === undefined && p.player === me && p["motion/body"] === undefined);
    const k = t === camera || t["motion/body"] === undefined ? 0 : i < L ? O[i][12] | 0 : holds(t, theirs ? had : none, (O[j] ??= []));
    if (k === 0) { if (i < old) byIdx.delete(t); L = i; continue; }
    by[j] = t; if (i >= old || j !== i) byIdx.set(t, j); j++; if (k < 2) continue;
    if (k < 3 || theirs) { is[n++] = t; if (theirs) ours[m++] = t; }
  }
  if (by.length !== j || is.length !== n || ours.length !== m) { by.length = j; is.length = n; ours.length = m; }
  return is;
}finally{$run.rule=$q;$run.thing=$t}}
export function inside() {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;stoodIn(); let anew = fresh, n = ours.length; fresh = false;
  for (let i = 0; i < mine.length; i++) { const t = mine[i]; if (t.at === undefined) anew = true; }
  for (const t of $changedAt($s8, 0, "at", "size", "player")) if (t.player === me) anew = true;
  for (const t of $changedAt($s9, "rotation", "player")) if (t.player === me) anew = true;
  if (!anew) return mine;
  kept.length = mine.length; for (let i = 0; i < mine.length; i++) kept[i] = mine[i];
  for (let i = 0; i < n; i++) mine[i] = ours[i];
  if (V[0] !== 0) for (const t of own) if (t !== camera && t["motion/body"] === undefined && holds(t, kept, B) > 1) mine[n++] = t;
  mine.length = n; return mine;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("lib/inside.mjs",$m,{});
