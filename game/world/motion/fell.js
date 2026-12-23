import{module as $module,time}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./fell.js";$run.rule=3;


import { PARTS } from "./limp.js";
import { counts, fellBy, firstOf } from "./motion.js";
import { LASTS, table } from "./places.js";

import { motionLimps } from "./ragdoll.js";
void motionLimps;

const MARK = 0.3, EACH = 5, RING = LASTS / (MARK * EACH) + 12;

const PART = 7, HEAD = 3, ENTRY = HEAD + PART * PARTS;

const AT = 3, WORDS = AT + RING * ENTRY, u32 = new Uint32Array(1), f32 = new Float32Array(u32.buffer), secondsOf = (word) => ((u32[0] = word), f32[0]);

const ahead = (a, b) => { const d = (a - b) % 3600; return d - 3600 * Math.round(d / 3600); };


const gave = new Map(), spells = new Map(), lasts = (s) => s.t.motion?.limp !== undefined && firstOf(s.t) !== undefined && spells.get(s.t) === s, when = (w) => secondsOf(w[0]) + ((w[1] - 1) >> 1) * MARK;

const lost = (since) => [...gave].find(([t, all]) => !spells.has(t) && [...all.values()].some((w) => Math.abs(ahead(secondsOf(w[0]), since)) < 0.02))?.[1];

const T = table(WORDS, (s, rows, at) => {
  const since = s.t.motion?.limp?.since, all = gave.get(s.t) ?? lost(since); if (all === undefined || since === undefined) return;
  [...all.values()].filter((w) => ahead(secondsOf(w[0]), since) > -0.02).sort((a, b) => ahead(when(a), when(b)) || a[1] - b[1]).slice(0, RING).forEach((w, n) => rows.set(w, at + AT + n * ENTRY));
}, (rows) => { buffers.motionFell = rows; });
export const buffers = { motionFell: T.rows };
const ends = (t) => { const s = spells.get(t); if (s !== undefined) { spells.delete(t); T.goes(s); } };
const replayed = (t) => { if (T.rows[0] === 1) t.motion.limp.late = -1; };
fellBy((t) => { ends(t); const s = { t }; spells.set(t, s); replayed(t); return T.at(s); }, ends);

const told = () => {
  const all = [];
  for (const [s, p] of T.of) {
    let last = null; const is = [];
    for (let o = p * WORDS + AT, e = o + RING * ENTRY; o < e; o += ENTRY) { if (T.rows[o + 1] === 0) continue; const w = T.rows.slice(o, o + HEAD + PART * T.rows[o + 2]); if (Math.abs(ahead(time.now, when(w))) < LASTS) is.push(w); if (last === null || ahead(when(w), when(last)) >= 0) last = w; }
    if (is.length === 0 && last !== null && lasts(s)) is.push(last); for (const w of is) all.push([s.t, w]);
  }
  return all;
};
export const kept = {
  of: "motion/body",
  names: () => T.home(told),
  
  named(all) { const more = new Set(); for (const [t, w] of all) { const is = gave.get(t) ?? gave.set(t, new Map()).get(t), key = w[0] * 65536 + w[1]; if (is.has(key)) continue; is.set(key, w); more.add(spells.get(t)); } for (const s of more) if (s !== undefined && lasts(s)) T.anew(s); },
  takes() { gave.clear(); T.plays(); for (const s of spells.values()) if (lasts(s)) replayed(s.t); },
};
export const passes = [{ label: "body falls", shader: "motionFalls", count: () => counts.limp, awake: "motionAwake", ahead: "wake" }];

export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionAwake: array<u32>;
var<storage, read_write> motionFell: array<u32>;
fn motionFalls(i: u32) {
  if (i >= motionLimps_count()) { return; } let k = motionLimps_k(i); let at = u32(motion_limp_fell(k)) * ${WORDS}u; let L = u32(motion_limp_first(k)); let F = u32(motion_limp_parts(k)); let since = motion_limp_since(k); let age = motionSince(since);
  if (at == 0u || L == 0u || F == 0u || age < 0.0 || skeletons[L].x != motion_limp_seat(k)) { return; }
  let N = min(motionData[F], ${PARTS}u); let rests = skeletons[L].z < 0.0; let m = u32(age / ${MARK}); let plays = motionFell[0] == 1u;
  if (abs(bitcast<f32>(motionFell[at]) - since) > 0.02) { motionFell[at] = bitcast<u32>(since); motionFell[at + 1u] = 0u; if (plays) { motionFell[at + 2u] = 0u; } }
  let was = motionFell[at + 1u]; let key = 2u * m + u32(rests) + 1u; var e = 0u; var moves = true;
  if (plays) {
    // (the last told up to this mark: one it fell through is laid as the mark begins, or first, as a moment begins or goes back amid a fall; and how it came to rest is laid once, behind the mark it did at)
    if (was != 0u && (was - 1u) / 2u == m) { return; } let first = was == 0u || (was - 1u) / 2u > m; motionFell[at + 1u] = key; var best = 0u;
    for (var j = 0u; j < ${RING}u; j++) { let o = at + ${AT}u + j * ${ENTRY}u; let is = motionFell[o + 1u]; if (is > best && is <= 2u * m + 1u && abs(bitcast<f32>(motionFell[o]) - since) < 0.02) { best = is; e = o; } }
    moves = (best & 1u) == 1u; if (e == 0u || (!first && (best == motionFell[at + 2u] || (moves && best != 2u * m + 1u))) || motionFell[e + 2u] != N) { return; } motionFell[at + 2u] = best;
  } else {
    // (at rest it is written once, and from the next mark on as it is woken)
    if (was != 0u && select((was - 1u) / 2u == m, (was & 1u) == 0u, rests)) { return; } motionFell[at + 1u] = key;
    // (over an empty one, or the oldest of those that need not stand)
    var least = 1.0e9;
    for (var j = 0u; j < ${RING}u; j++) { let o = at + ${AT}u + j * ${ENTRY}u; let is = motionFell[o + 1u]; let old = motionSince(bitcast<f32>(motionFell[o])) - f32((is - 1u) / 2u) * ${MARK}; let worth = select(select(0.0, ${LASTS}.0, old < ${LASTS}.0 && ((is & 1u) == 0u || (is / 2u) % ${EACH}u == 0u)) - old, -1.0e9, is == 0u); if (worth < least) { least = worth; e = o; } }
    motionFell[e] = bitcast<u32>(since); motionFell[e + 1u] = key; motionFell[e + 2u] = N;
  }
  for (var b = 0u; b < N; b++) {
    let r = L + 1u + 8u * b; let o = e + ${HEAD}u + b * ${PART}u;
    if (!plays) {
      let X = skeletons[r].xyz; let Q = skeletons[r + 1u]; let U = skeletons[r + 2u].xyz; let W = skeletons[r + 3u].xyz;
      motionFell[o] = pack2x16float(X.xy); motionFell[o + 1u] = pack2x16float(vec2f(X.z, U.x)); motionFell[o + 2u] = pack2x16float(U.yz); motionFell[o + 3u] = pack2x16float(W.xy); motionFell[o + 4u] = pack2x16float(vec2f(W.z, 0.0)); motionFell[o + 5u] = pack2x16snorm(Q.xy); motionFell[o + 6u] = pack2x16snorm(Q.zw);
    } else {
      let a = unpack2x16float(motionFell[o + 1u]); let c = unpack2x16float(motionFell[o + 4u]);
      skeletons[r] = vec4f(unpack2x16float(motionFell[o]), a.x, skeletons[r].w); skeletons[r + 1u] = normalize(vec4f(unpack2x16snorm(motionFell[o + 5u]), unpack2x16snorm(motionFell[o + 6u])));
      skeletons[r + 2u] = vec4f(a.y, unpack2x16float(motionFell[o + 2u]), skeletons[r + 2u].w); skeletons[r + 3u] = vec4f(unpack2x16float(motionFell[o + 3u]), c.x, skeletons[r + 3u].w);
    }
  }
  // (laid, it is worked out on from there, and drawn)
  if (plays) { skeletons[L].z = select(0.3, 0.0, moves); motionAwake[u32(motion_limp_word(k))] = 60u; }
}
`;

;$run.rule=2;$module("motion/fell.js",$m,{});
