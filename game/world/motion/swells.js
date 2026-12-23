import{gpu}from"../../../spawn/draw/gpu.mjs";import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,time}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./swells.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("motion/swells.js",40,0),$s1=$site("motion/swells.js",73,1),$s2=$site("motion/swells.js",73,2),$s3=$site("motion/swells.js",74,3),$s4=$site("motion/swells.js",82,4),$s5=$site("motion/swells.js",82,5),$s6=$site("motion/swells.js",83,6),$s7=$site("motion/swells.js",84,7);


import { larger } from "../lib/larger.mjs";
import { MS, motionPhase, motionWeight } from "./motion.js";
import { buffers } from "./stored.js";
import { idIn } from "./ids.js";

const TICK = 1 / 30;
let rows = buffers.morphTargetRows, end = 1;
const free = new Map(), of = new Map(), live = new Set(), tracks = new Map(), plays = [];


let drawEar = null;
anew(buffers.morphTargetRows);
function anew(array) { rows = array; end = 1; free.clear(); for (const row of of.values()) { row.at = 0; live.add(row); } if (live.size !== 0) drawEar?.wake?.(); }
let beat = 0, ticked = -1, tickedAt = 0, drawn = -1;
const wordsOf = (keys) => (keys + 31) >> 5;
function gets(n) {
  const spare = free.get(n); if (spare !== undefined && spare.length !== 0) return spare.pop();
  const at = end; end += n; if (end > rows.length) { rows = buffers.morphTargetRows = larger(rows, end); } return at;
}
function gives(at, n) { let spare = free.get(n); if (spare === undefined) free.set(n, (spare = [])); spare.push(at); }

function rowOf(t, keys) {
  const had = of.get(t); if (had !== undefined && had.keys >= keys) return had;
  const grown = (a) => { const b = new Float32Array(keys); if (a !== undefined) b.set(a); return b; };
  const row = { t, keys, n: 1 + wordsOf(keys) + keys, at: 0, told: 0, fresh: had === undefined, shown: grown(had?.shown), from: grown(had?.from), to: grown(had?.to), said: grown(), glides: had?.glides ?? -1, beat: -1 };
  if (had !== undefined) { live.delete(had); if (had.at !== 0) gives(had.at, 2 * had.n); if (had.told !== 0) tells(row, 0); }
  of.set(t, row); live.add(row); return row;
}
function drops(t) { const row = of.get(t); if (row === undefined) return; of.delete(t); live.delete(row); if (row.at !== 0) gives(row.at, 2 * row.n); if (row.told !== 0) tells(row, 0); }


const maskOf = (T) => { let m = T.mask; if (m === undefined) { m = T.mask = new Uint8Array(T.count); for (let j = 0; j < T.morphs.length; j++) m[T.morphs[j]] = 1; } return m; };
export function track(id, is) {
  maskOf(is);
  tracks.set(id, is);
  let woke = false;
  for (const o of $havingAt($s0, "motion/over")) if (idIn(o.motion.over) === id) { begins(o); woke = true; }
  if (woke) drawEar?.wake?.();
}

const trackOf = (L) => (L === undefined ? undefined : tracks.get(idIn(L))), over = (o) => (trackOf(o.motion.over)?.whole ? 0 : 1), since = (o) => o.motion.over?.since ?? 0;
function begins(o) { if (plays.includes(o)) return; plays.push(o); plays.sort((a, b) => over(a) - over(b) || since(a) - since(b)); }
function ends(o) { const i = plays.indexOf(o); if (i >= 0) plays.splice(i, 1); }

function plays1(o, L, T, now) {
  const row = of.get(L.body), age = now - L.since, n = T.morphs.length, out = L.out / MS; if (row === undefined) return;
  const w = motionWeight(L.weight, L.fade, age, out, o.ends > 0 ? o.ends - now : out, L.gone > 0 ? now - L.gone : -1), p = motionPhase(L.rate, age, L.lead), x = (T.loop ? p - Math.floor(p) : Math.min(1, Math.max(0, p))) * (T.keys - 1), k = Math.min(T.keys - 1, Math.floor(x)), k1 = Math.min(T.keys - 1, k + 1), f = x - k;
  if (T.whole) { const mask = maskOf(T); for (let i = 0; i < row.keys; i++) if (!mask[i]) $z(row.said[i] -= $adds(row.said[i] * w)); }
  for (let j = 0; j < n; j++) { const a = T.weights[k * n + j], i = T.morphs[j]; $z(row.said[i] += $adds((a + (T.weights[k1 * n + j] - a) * f - row.said[i]) * w)); }
}

let next = new Uint32Array(64), f1 = new Float32Array(next.buffer);
const tells = (row, at) => { const t = row.t; row.told = at; if (t["skeleton/morph"] !== undefined || t.motion?.body !== undefined) t["skeleton/morph"] = at; };
const falls = (t) => { const row = of.get(t); if (row !== undefined && row.at !== 0 && t["skeleton/morph"] !== row.told) tells(row, row.told); };
function writes(row, gliding, now) {
  const { keys, n } = row, W = wordsOf(keys), x = gliding ? Math.min(1, (now - row.glides) / TICK) : 1, says = row.beat === beat; let on = false;
  if (next.length < n) { next = new Uint32Array(2 * n); f1 = new Float32Array(next.buffer); }
  next[0] = keys; for (let w = 1; w <= W; w++) next[w] = 0;
  for (let i = 0; i < keys; i++) { const v = (row.shown[i] = row.from[i] + (row.to[i] - row.from[i]) * x) + (says ? row.said[i] : 0); f1[1 + W + i] = v; if (f1[1 + W + i] !== 0) { on = true; next[1 + (i >> 5)] |= 1 << (i & 31); } }
  if (!on) { if (row.at !== 0) { gives(row.at, 2 * n); row.at = 0; } if (row.told !== 0) tells(row, 0); return; }
  let same = row.at !== 0; for (let i = 0; same && i < n; i++) same = rows[row.told + i] === next[i];
  if (same) return;
  if (row.at === 0) row.at = row.told = gets(2 * n);
  const to = row.told === row.at ? row.at + n : row.at;
  for (let i = 0; i < n; i++) rows[to + i] = next[i];
  gpu.writeBuffer(rows, to, n); tells(row, to);
}
drawEar = on("draw", (seconds) => {const $r=$run.rule,$t=$run.thing;try{
  beat++; if (time.now !== ticked) { ticked = time.now; tickedAt = seconds; } const now = ticked + Math.min(seconds - tickedAt, TICK) * time.scale;
  for (const t of $goneAt($s1, "motion/morphs")) {let $g0=$run.rule=$runs($run.thing=t);drops(t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s2, "motion/body")) {let $g1=$run.rule=$runs($run.thing=t);if (t.motion?.morphs === undefined) drops(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s3, "motion/morphs")) {let $g2=$run.rule=$runs($run.thing=t);
    const W = t.motion.morphs.weights, row = rowOf(t, W.length), first = row.fresh; row.fresh = false; live.add(row);
    for (let i = 0; i < W.length; i++) { row.to[i] = W[i]; row.from[i] = first ? W[i] : row.shown[i]; }
    for (let i = W.length; i < row.keys; i++) { row.to[i] = 0; row.from[i] = first ? 0 : row.shown[i]; }
    
    row.glides = drawn;
  };$run.rule=$r;$run.thing=$t;
  
  if (of.size !== 0) { for (const t of $changedAt($s4, "skeleton/morph")) {let $g3=$run.rule=$runs($run.thing=t);falls(t);;};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s5, "motion/body")) {let $g4=$run.rule=$runs($run.thing=t);falls(t);;};$run.rule=$r;$run.thing=$t; }
  for (const o of $goneAt($s6, "motion/over")) ends(o);
  for (const o of $changedAt($s7, "motion/over")) if (trackOf(o.motion.over) !== undefined) begins(o); else ends(o);
  for (let k = 0; k < plays.length; k++) {
    const o = plays[k], L = o.motion.over, t = L?.body; if (!t || t.motion?.body === undefined) continue;
    const T = trackOf(L); if (T.morphs.length === 0 && of.get(t)?.beat !== beat) continue;
    const row = rowOf(t, T.count); live.add(row); if (row.beat !== beat) { row.beat = beat; row.said.fill(0); }
    plays1(o, L, T, now);
  }
  for (const row of live) { const gliding = row.glides >= 0 && seconds - row.glides < TICK; writes(row, gliding, seconds); if (!gliding && row.beat !== beat) { row.glides = -1; live.delete(row); } }
  drawn = seconds;
  if (live.size === 0 && plays.length === 0 && drawEar.wake) return "loop";
}finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("motion/swells.js",$m,{});
