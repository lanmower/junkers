import{Date,changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,nearAt as $nearAt,on,time,worldPosition}from"../../../spawn/core/world.mjs";import{Audio,files,page}from"../../../spawn/device/device.mjs";import{WeakMap,WeakRef,WeakSet}from"../../../spawn/core/weak.mjs";import{adds as $adds,caught as $caught,held as $held,run as $run,site as $site,woke as $woke}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./core.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("sound/core.js",931,0),$s1=$site("sound/core.js",976,1),$s2=$site("sound/core.js",979,2),$s3=$site("sound/core.js",1009,3),$s4=$site("sound/core.js",1057,4),$s5=$site("sound/core.js",1084,5),$s6=$site("sound/core.js",1086,6),$s7=$site("sound/core.js",1112,7),$s8=$site("sound/core.js",1155,8),$s9=$site("sound/core.js",1156,9),$s10=$site("sound/core.js",1160,10),$s11=$site("sound/core.js",1161,11),$s12=$site("sound/core.js",1162,12),$s13=$site("sound/core.js",1163,13),$s14=$site("sound/core.js",1164,14),$s15=$site("sound/core.js",1167,15),$s16=$site("sound/core.js",1169,16),$s17=$site("sound/core.js",1170,17),$s18=$site("sound/core.js",1171,18),$s19=$site("sound/core.js",1173,19),$s20=$site("sound/core.js",1174,20),$s21=$site("sound/core.js",1174,21),$s22=$site("sound/core.js",1175,22),$s23=$site("sound/core.js",1176,23),$s24=$site("sound/core.js",1178,24),$s25=$site("sound/core.js",1179,25),$s26=$site("sound/core.js",1181,26);
import * as game from "./mix.js";
import * as START from "./start.js";
import { flat } from "./flat.js";
import { rove } from "./rove.js";
import { eye } from "../lib/eye.mjs";
import { sentence } from "../lib/sentence.mjs";
import { shaped as SHAPE } from "../lib/shaped.mjs";
import { LAND } from "../land/words.js";
import { KEEPS, MATTER, MATTERS, DENSE, DENSITY } from "../matter/matter.js";

import { CELL } from "../sdf/levels.js";
import { mine as mineOf, whose } from "../lib/own.mjs";
import { own } from "../lib/viewer.mjs";
import { bodies as people } from "../lib/bodies.mjs";
import { own as physics } from "../physics/share.js";
import { HEAD, worn } from "./eared.js";
import { path, fresh, look, lends, stirs as stirred, breaks, search, ear, ready, asked, bent, through, opens, posted } from "./ways.js";
import { here, hears, stands, within, stirs, ages, probe, wide, echoes, nearest, FAR, DEEP, SPREAD, shape } from "./place.js";
import * as ROOM from "./place.js";
import { VOICES, WAYS, MAIN, NUMBERS, CLEAR, TURN, RUNG, ECHO, BLOCK, RING, RINGS, air } from "./said.js";

import { MUSIC, GROUPS, named, SAID } from "./start.js";
import { BED, EAR, FROM, speaker, listens, lies, leads, yields, told, works, looped, loop, loopEnds, retold } from "./sound.js";
import { LEVEL, louds } from "./loud.js";

let S = null;

export { here as place };

const PLACE = { ...START.place, ...game.place }, REVERB = PLACE.reverb;










const STEP = 1 / 2000, LOUD = 0.25, MOST_RING = 0.5, FAINT = 0.03, BODY = 0.12, FLOOR = 0.003, STEADY = VOICES / 2, SOON = 1, IN = 1, LINES = 48, BUDGET = 0.4, SPEED = 343, KEPT = 16e6, AHEAD = 0.01, JUMP = 0.02, ECHOED = VOICES / 3, BANDS = [125, 500, 2000, 8000];

const arrives = (v, m) => (v.grp.late * m) / SPEED - v.lead;
const LOSES = [DENSITY, ...MATTERS.map((m) => DENSE[m] ?? DENSITY)];


export { FLOOR };
export const falls = (m) => group("sfx").near / Math.max(group("sfx").near, m), lates = (m) => (group("sfx").late * m) / SPEED;

export const context = speaker();

const RATE = context.sampleRate, HELD = (RING - 4 * BLOCK) / RATE;

const gains = (v) => { const n = context.createGain(); n.gain.value = v; return n; };
export const output = context.createGain();

let limit = null;
if (limit === null) output.connect((limit = context.destination));



const AIRS = { numberOfInputs: 2 * VOICES, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 1, channelCountMode: "explicit" }, friends = () => { if (talks === null) { talks = new AudioWorkletNode(context, "talk", AIRS); talks.connect(output); } return talks; };

const NOWHERE = context.createGain(), parks = (is) => { if (is === parked) return; parked = is; for (const n of [airs, talks]) if (n !== null) { n.connect(is ? NOWHERE : output); n.disconnect(is ? output : NOWHERE); } }, unjoins = (n) => { n?.disconnect(); if (n?.context === context) n.connect(NOWHERE); };
let parked = false;
let airs = null, talks = null, said = 1, sent = 0; const letter = new Float64Array(1024); let out = letter;
context.audioWorklet.addModule("sound/air.js").then(() => {
  const was = airs; airs = new AudioWorkletNode(context, "air", AIRS); unjoins(talks); talks = null; parked = false; B = B.slice(0, NUMBERS); sent = 0; said = 1;
  airs.port.onmessage = ({ data }) => { if (data === -1) { if (taken === 0) parks(true); } else if (typeof data === "number") none(slots[data].v?.e); else { data.set(B.subarray(0, 9)); B = data; const h = heads; eye.ear = B.buffer instanceof ArrayBuffer ? () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  news.wake?.();}finally{$run.rule=$r;$run.thing=$t}} : (t) => {const $r=$run.rule,$t=$run.thing;try{ if (t && looked === (eye.looks | 0) - 1) { looked++; h(data); } else {$run.rule=2;ears();;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}}; } };
  airs.connect(output);
  
  unjoins(was);
  const last = limit; limit = new AudioWorkletNode(context, "ceiling", { outputChannelCount: [2], channelCount: 2, channelCountMode: "clamped-max" }); limit.connect(context.destination); output.connect(limit); for (const n of new Set([last, context.destination])) output.disconnect(n);
  for (const s of slots) { s.ins.forEach((inn, side) => { if (inn.sum !== null) inn.connect(side < 2 ? airs : friends(), 0, 2 * s.k + (side & 1)); }); if (s.v !== null) { NONE[0] = s.side; NONE[1] = 0; says(CLEAR + s.k, NONE); s.v.snap = true; } }
  for (let o = 10; o < HAD.length; o += 16) HAD[o] = NaN;
  DUE[8] = DUE[9] = -1; again = freed = true; acts++;
});

function none(e) { if (!e || e.none) return; e.none = true; console.warn(`lib/sound: "${e.name}" gives samples that are no number, and they are heard as nothing`); }
function row(id) {
  if (said + 2 * NUMBERS >= out.length) sends();
  if (said === 1) out = B.length > NUMBERS && B[9] === 0 && B[10] === sent ? B : letter;
  out[NUMBERS + said] = id; said += NUMBERS; return said + 1;
}

function says(id, g) { const r = row(id); out.set(g, r); }

function rung() {
  const far = REVERB * Math.min(1, 3 * here.open); let r = row(RUNG), most = 0;
  for (let k = 0; k < RINGS; k++) most = Math.max(most, here.rings[k]);
  for (let k = 0; k < RINGS; k++) out[r + k] = here.rings[k] > FAINT * most ? here.rings[k] : 0;
  out[r + RINGS] = RATE * Math.min(0.2, here.radius / SPEED); out[r + RINGS + 1] = here.level > 0 ? REVERB : 0; out.fill(0, r + RINGS + 2, r + NUMBERS - 1);
  for (let k = 0; k < 2; k++) { r = row(ECHO + k); out[r] = RATE * here.echo[5 * k]; for (let q = 1; q < 5; q++) out[r + q] = here.echo[5 * k + q]; out[r + 1] *= far; out.fill(0, r + 5, r + NUMBERS - 1); }
}
function sends() { if (out === B) B[9] = said; else { letter[NUMBERS] = said; sent++; if (airs !== null) airs.port.postMessage(letter.slice(NUMBERS, NUMBERS + said)); } said = 1; }
const ease = (param, to, seconds) => param.setTargetAtTime(to, 0, seconds);




export const groups = {};

const DIALS = ["music", "voice"];


const loudAt = {}, down = (duck, now) => { let to = 1; for (const by in duck) if (now - (loudAt[by] ?? -1) < 0.5) to *= duck[by]; return to; };
function group(name) {
  let g = groups[name];
  if (g === undefined) {
    const set = GROUPS[name] ?? {}, node = context.createGain(), sum = context.createGain(), now = down(set.duck, context.currentTime);
    let level = set.gain ?? 1;
    g = groups[name] = { node, sum, get gain() { return level; }, set gain(to) { to = told(name, "a gain", +to); if (to === to && to !== level) { level = to; acts++; ease(node.gain, level * g.now, 0.03); } }, duck: set.duck ?? null, spoken: set.spoken ?? name === "voice", near: set.near ?? 1, late: set.late ?? 1, ear: null, sides: null, beds: null, now, by: BY.has(name), n: 0 };
    if (DIALS.includes(name)) node[name] = true;
    node.gain.value = level * now; node.connect(output); node.connect(sum);
  }
  return g;
}


const WHOLE = 2 ** 22;
function wides(g) {
  const over = gains(-1), ears = context.createChannelMerger(2); over.connect(ears, 0, 1); ears.connect(g.node);
  return ["lowpass", "highpass"].map((type) => {
    const two = context.createChannelSplitter(2), a = gains(0.5 / WHOLE), b = gains(-0.5 / WHOLE), f = context.createBiquadFilter(); f.type = type; f.frequency.value = 200; f.Q.value = -6.02;
    two.connect(a, 0); two.connect(b, 1); a.connect(f); b.connect(f); f.connect(ears, 0, 0); f.connect(over); return two;
  });
}
function wider(v, k) { const n = gains(0); v.src?.connect(n); n.connect((v.grp.sides ??= wides(v.grp))[k]); (v.wide.of ??= []).push(n); return n; }
function thin(g) { const n = gains(1 / WHOLE); n.connect(g.node); return n; }

const wave = new Float32Array(256), BY = new Set();
for (const name in GROUPS) for (const by in GROUPS[name].duck ?? {}) BY.add(by);

for (const name in GROUPS) { const g = group(name), { duck = null, near = 1, late = 1, gain = 1, spoken = name === "voice" } = GROUPS[name]; g.duck = duck; g.near = near; g.late = late; g.spoken = spoken; if (g.gain !== gain) g.gain = gain; }
let duckers = 0, ducked = false;
function ducks(now) {
  let held = false;
  for (const name in groups) {
    const g = groups[name]; if (g.duck === null) continue;
    for (const by in g.duck) {
      const b = group(by);
      if (b.n > 0) {
        if (b.ear === null) { b.ear = context.createAnalyser(); b.ear.fftSize = 256; b.sum.connect(b.ear); }
        b.ear.getFloatTimeDomainData(wave);
        let s = 0; for (let i = 0; i < 256; i += 4) s += wave[i] * wave[i];
        if (s > 64e-5) loudAt[by] = now;
      }
    }
    const to = down(g.duck, now);
    if (to !== g.now) { g.now = to; acts++; ease(g.node.gain, g.gain * to, to < 1 ? 0.05 : 0.3); }
    if (to < 1) held = true;
  }
  return held;
}



const door = () => { const inn = gains(0); inn.channelCount = 1; inn.channelCountMode = "explicit"; inn.sum = null; return inn; };
const slots = Array.from({ length: VOICES }, (_, k) => { const ins = [door(), door()]; return { k, ins, side: 0, inn: ins[0], free: -Infinity, v: null, on: 0 }; }), HAD = new Float64Array(16 * VOICES * WAYS);

function takes(u, now) {
  if (airs === null) return null;
  let least = null, most = taken === VOICES ? (u.norm * u.gain * wholeTo(u)) / Math.max(wholeTo(u), apart(u.x, u.y, u.z)) / 2 : 0, best = null; const rung = now - RING / RATE;
  for (let k = 0; k < VOICES; k++) { const s = slots[k], v = s.v; if (v === null) { if (best === null || s.free < best.free) best = s; if (s.free <= rung) break; } else if (taken === VOICES) { const l = worth(v); if (l < most) { most = l; least = s; } } }
  if (best !== null || least === null) return best;
  cedes(least.v);
  return least;
}


let makings = 0;
const NONE = new Float64Array(NUMBERS);
function lays(s, w, name, g, snap) {
  const t = Math.min(HELD, Math.max(2 / RATE, g[1])), h = HAD, o = 16 * (s.k * WAYS + w), bit = 1 << w;
  const newly = (s.on & bit) === 0 || h[o + 12] !== name || Math.abs(t - h[o + 13]) > JUMP; let k = NUMBERS - 1;
  if (newly) { s.on |= bit; h[o + 12] = name; h[o + 14] = makings = (makings % 8e6) + 1; }
  h[o + 13] = t; g[0] = snap ? -h[o + 14] : h[o + 14]; g[1] = t * RATE;
  if (!newly) while (k-- && h[o + k] === g[k]);
  if (k >= 0) { h.set(g, o); says(s.k * WAYS + w, g); }
}
function drops(s, w, n = WAYS) { for (; w < n; w++) if ((s.on >> w) & 1) { s.on ^= 1 << w; NONE[0] = makings = (makings % 8e6) + 1; NONE[1] = HAD[16 * (s.k * WAYS + w) + 13] * RATE; says(s.k * WAYS + w, NONE); } }


const cache = new Map();
function sound(name, first = 0, asks = true, e = cache.get(name)) {
  
  if (e !== undefined) { if (first > e.first) { const was = farOf(e); e.first = first; if (farOf(e) < was && e.state === 0) { nearOf(e, farOf(e)); turns(); } } if (first > 0) { e.used = time.now; if (e.state === 4) fetches(e); } if (e.state === 3 && e.fn === null && time.now - e.at > 5) fetches(e); return e; }
  const { file, fn, gain, group, ungrouped } = named(name);
  e = { name, file, asks: null, first, state: 4, at: 0, buffer: null, held: null, audio: null, waits: null, norm: 1, bed: 1, rms: LOUD, mean: LOUD, a: 0, b: 0, soft: true, fn, stream: null, gain, group, ungrouped, bar: 0, used: time.now, size: 0, long: 0 };
  cache.set(name, e);
  if (fn !== null) { e.state = 2; return e; }
  if (MUSIC.test(file)) { const bpm = /(\d+)bpm/.exec(file); e.stream = file; e.state = 2; e.long = Infinity; e.mean = e.rms = 0.07; if (bpm) e.bar = 240 / +bpm[1]; return e; }
  if (asks) fetches(e);
  return e;
}

const named_ = (name) => cache.get(name) ?? sound(name, 0, false);







const LATER = 1024, PIECE = 2 ** 17, SPAN = 2 * PIECE, SLOTS = 4, CUT = /^cdn\/[^?]*\.mp3$/, farOf = (e) => (e.first >= 2 ? 0 : e.first > 0 ? LATER : Infinity);
const nearOf = (e, far) => { if (e.asks !== null) for (const a of e.asks) files.nears(a, far); };
const asksOf = (e, path, saved) => { const list = (e.asks ??= []); list.push(path); return files.bytes(path, saved, undefined, farOf(e)).finally(() => { const i = list.indexOf(path); if (i >= 0) list.splice(i, 1); }); };
async function brought(e) {const $r=$run.rule,$t=$run.thing;try{
  if (e.first === 0 || e.first >= 2 || !CUT.test(e.file)) return asksOf(e, e.file, (e.saved ??= (bytes) => anew(e, bytes)));
  const b0 = $woke($held(),await $caught( asksOf(e, `${e.file}.0_${PIECE - 1}`),$r,$t));
  if (!(b0?.length > 0)) return null;
  const total = b0.total;
  if (Number.isSafeInteger(total) && total > 0) {
    if (b0.length >= total) return b0;
    const is = new Uint8Array(total); is.set(b0, 0);
    let next = b0.length, ok = true;
    const go = async () => {const $r=$run.rule,$t=$run.thing;try{
      while (ok && next < total) {
        const lo = next, hi = Math.min(total, lo + SPAN) - 1; next = hi + 1;
        const b = $woke($held(),await $caught( asksOf(e, `${e.file}.${lo}_${hi}`),$r,$t));
        if (b?.length !== hi - lo + 1) { ok = false; return; }
        is.set(b, lo);
      }
    }finally{$run.rule=$r;$run.thing=$t}};
    const jobs = []; for (let k = Math.min(SLOTS, Math.ceil((total - b0.length) / SPAN)); k-- > 0; ) jobs.push(go());
    $woke($held(),await $caught( Promise.all(jobs),$r,$t));
    return ok ? is : null;
  }
  const all = [b0]; let n = b0.length - 1;
  for (let b = b0; b.length === PIECE; n += b.length - 1) { b = $woke($held(),await $caught( asksOf(e, `${e.file}.${n}_${n + PIECE - 1}`),$r,$t)); if (!(b?.length > 0)) return null; all.push(b); }
  if (all.length === 1) return b0;
  const is = new Uint8Array(n + 1); n = 0; for (const b of all) { is.set(b, n); n += b.length - 1; } return is;
}finally{$run.rule=$r;$run.thing=$t}}

const EARLY = 4, wanted = [], came = [];
let ranked = 0, turn = false, coming = 0, taken = 0, resident = 0, full = false;
const roomy = () => taken + coming < VOICES;

context.wants = (file) => { for (const e of cache.values()) if (e.first > 0 && e.file === file) return true; return false; };
function fetches(e) { const b = e.was?.deref(); coming++; if (b !== undefined) return brings(e, b); e.state = 0; e.at = time.now; e.asks = null; if (e.held === null) wanted.push(e); else { came.push([e, e.held]); turns(); } }
function pumps() {
  wanted.sort((a, b) => b.first - a.first);
  for (const e of wanted) brought(e).then((bytes) => (bytes?.length ? comes_(e, bytes) : lacks(e)), (x) => lacks(e, x));
  wanted.length = 0;
}

function comes_(e, bytes) { filed(e, bytes); if (full && e.first === 0) { coming--; e.state = 4; refill(); } else { came.push([e, bytes]); turns(); } }

function filed(e, bytes) {
  e.held = bytes; let sum = 0; for (const o of cache.values()) sum += o.held?.length ?? 0;
  if (sum > KEPT) { early = null; for (const o of [...cache.values()].filter((o) => o.held && o !== e).sort((a, b) => a.used - b.used)) { if (sum <= KEPT) break; sum -= o.held.length; o.held = null; } }
}
function lacks(e, x = "its file did not come") { coming--; e.was = null; e.state = 3; e.at = time.now; again = freed = true; console.warn(`lib/sound: no sound at ${e.file}: ${x}`); refill(); }

function turns() {
  if (!came.length) return;
  let k = 0; for (let i = 1; i < came.length && came[k][0].first < 2; i++) if (came[i][0].first > came[k][0].first) k = i;
  const at = +(came[k][0].first < 2); if (at && turn) return;
  const [e, bytes] = came.splice(k, 1)[0], n = bytes.length; if (at) turn = true;
  
  const own = e.held === bytes ? bytes.slice() : bytes;
  Object.assign(context.decodeAudioData(own.buffer), { file: e.file }).then((buffer) => lands(e, buffer, n), (x) => lacks(e, x)).catch((x) => { if (e.state === 0) lacks(e); console.warn(`lib/sound: the sound at ${e.file} threw as it landed: ${x}`); }).finally(() => { if (own.length) own.buffer.transfer?.(0); if (at) turn = false; turns(); });
}



function charge(e, size) { if (cache.get(e.name) === e) resident += size - (e.buffer ? e.size : 0); }
function lets(e) {
  let sum = resident;
  if (sum <= KEPT) return;
  const busy = new Set([e]), idle = [];
  for (const v of voices) busy.add(v.e);
  for (const o of cache.values()) if (o.buffer) { if (busy.has(o)) sum -= o.size; else idle.push(o); }
  if (sum <= KEPT) return;
  full = true;
  idle.sort((a, b) => a.used - b.used);
  for (const o of idle) { if (sum <= KEPT) return; sum -= o.size; resident -= o.size; if (o.size) o.was = new WeakRef(o.buffer); o.buffer = null; o.state = 4; o.first = 0; alls.delete(o); }
}
function lands(e, buffer, n) {
  
  const size = n + 4 * buffer.numberOfChannels * Math.min(buffer.sampleRate, buffer.length);
  e.a = buffer.loopStart ?? 0; e.b = buffer.loopEnd ?? 0;
  const { loudest: rms, mean } = buffer;
  e.norm = Math.min(10, 1 / Math.max(1e-4, buffer.peak), rms > 1e-4 ? LOUD / rms : 1); e.bed = mean > 1e-4 ? Math.min(e.norm, BED / mean) : e.norm; e.soft = Math.abs(buffer.first) < 0.004; e.rms = rms; e.mean = mean;
  brings(e, buffer, size); refill();
}

function brings(e, buffer, size = e.size) { const was = e.buffer; charge(e, size); e.size = size; coming--; e.buffer = buffer; e.was = null; e.long = e.b > 0 ? e.b - e.a : buffer.duration; e.state = 2; again = freed = true; if (was !== null && was !== buffer) lost_(e); lets(e); }
function lost_(e) { alls.delete(e); voices.filter((v) => v.e === e && v.loop).forEach(cedes); }
function anew(e, bytes) { charge(e, 0); e.size = 0; e.was = e.held = null; if (e.buffer === null) { if (e.state === 3) fetches(e); return; } coming++; if (bytes !== null && bytes.length > 0) { filed(e, bytes); came.push([e, bytes]); turns(); } else { e.held = null; e.buffer = null; lost_(e); lacks(e); } }



let making = null; const started = new WeakMap();
const MAKERS = ["createBufferSource", "createOscillator", "createConstantSource"].map((name) => { const makes = Object.getPrototypeOf(context)[name]; return [name, makes, function () { const s = makes.apply(context, arguments); making.push(s); watches(s); const starts = s.start; s.start = function () { if (started.get(s) === 0) { started.set(s, 1); if (arguments[0] || arguments[1] || arguments[2]) Promise.reject(unfit("lib/sound: a source a program's sound answers with samples in it has begun with that sound, so the moment, offset and length of a later start are not kept: start it before the function answers it, or lay its samples as it is started")); } else { started.set(s, 1); return starts.apply(s, arguments); } }; return s; }]; });

const makers = (k) => { for (const M of MAKERS) context[M[0]] = M[k]; }, unfit = (words) => sentence("sound-ask", new Error(words)); makers(1);

const loosed = new WeakSet(), heeded = new WeakSet();
function watches(n) { if (heeded.has(n)) return; heeded.add(n); const leaves = n.disconnect, joins = n.connect; n.disconnect = function () { if (arguments.length === 0) { loosed.add(n); overs(n); } return leaves.apply(n, arguments); }; n.connect = function () { loosed.delete(n); return joins.apply(n, arguments); }; }
const gone_ = (v) => loosed.has(v.src) || (v.made !== null && v.made.length !== 0 && v.made.every((s) => s.over || loosed.has(s)));
function overs(n) { for (const v of voices) if (v.kind === 3 && !v.loop && v.dies === 0 && (v.src === n || v.made?.includes(n)) && gone_(v)) ends(v, v.id); }


export const voices = [];
const spare = [], OUT = new Float64Array(7), W = new Float64Array(4), held = new Set();
let again = true, freed = false, acts = 0;


const wholeTo = (v) => v.near || v.grp.near;
const VOICE = { slot: null, near: 0, grp: null, e: null, was: null, kind: 0, all: null, thing: null, of: null, h: null, wide: null, bed: null, src: null, audio: null, play: null, own: null, row: null, gate: null, made: null,
  on: false, loop: false, over: false, fed: false, off: false, snap: true, stirred: false, stepped: false, keep: false, placed: false, box: false, inbox: false, sounds: false, state: 2, echoes: 0, es: 0, ps: -1, hs: -1, ws: -1, rq: -1, mid: 0, how: 4,
  due: -0, until: -0, dies: -0, space: -0, x: -0, y: -0, z: -0, gain: -0, norm: -0, loud: -0, nigh: -0, hg: NaN, lv: NaN, sx: NaN, sy: NaN, sz: NaN, gs: NaN, front: -0, across: -0, lead: -0, to: -0, far: -0, wx: -0, wy: -0, wz: -0, when: -0, rests: -0, retry: -0, failed: -0, rate: -0, from: -0, t0: -0, dated: -0, had: -0, drift: -0, goes: Infinity, skin: 0.45, tau: 0.03, tail: 0.02 };
function voice(e, kind = e.fn !== null ? 3 : +(e.stream !== null), h = null, p = null) {
  const v = Object.assign(spare.pop() ?? { ...VOICE, p: path(), id: 1, b: new Float64Array(6), c: new Float64Array(9) }, VOICE);
  v.e = e; v.kind = kind; v.h = h; v.loop = h?.loop ?? false; v.front = h?.front ?? 0; v.rate = h?.r ?? 1; v.gain = h ? e.gain * h.g : 1; v.norm = !h || kind !== 0 ? 1 : v.loop ? e.bed : e.norm;
  if (p !== null) { v.space = p[0]; v.x = p[1]; v.y = p[2]; v.z = p[3]; }
  v.grp = group(e !== null ? e.group : "voice"); fresh(v.p);
  voices.push(v);
  return v;
}

const ridden = new Map(), bare = new Map();
let fronts = false;
function rides(v, t) { v.thing = t; v.stirred = false; let r = ridden.get(t); if (r === undefined) { ridden.set(t, (r = { t, of: [v], s: NaN, x: -0, y: -0, z: -0 })); DUE[13] = NaN; } else r.of.push(v); if (!t.sound?.source && !(v.h ?? v).of?.at) bare.set(t, r); }

function lost(t) {
  const r = ridden.get(t); if (r === undefined) return; acts++; ridden.delete(t); bare.delete(t);
  for (const v of r.of) { v.thing = null; if (v.where !== undefined) { if (v.loop) v.stop(); else v.where = [v.space, v.x, v.y, v.z]; } else if (v.h !== null && v.loop) v.h.stop(0.1); else if (v.of !== null || v.loop) quits(v, 0.1); }
}
function alights(v) { const t = v.thing, r = ridden.get(t); v.thing = null; if (r === undefined) return; r.of.splice(r.of.indexOf(v), 1); if (r.of.length === 0) { ridden.delete(t); bare.delete(t); } }

function rode(r) {
  if (!r) return; const t = r.t, a = t.at; if (a === undefined) return void lost(t);
  let s = a.space, x = a.x, y = a.y, z = a.z; if (a.parent !== null) { if (!worldPosition(t, W)) return; s = W[0]; x = W[1]; y = W[2]; z = W[3]; }
  if (s === r.s && x === r.x && y === r.y && z === r.z) return;
  r.s = s; r.x = x; r.y = y; r.z = z; DUE[15] = NaN;
  for (let i = 0; i < r.of.length; i++) { const v = r.of[i]; v.stirred = true; if (v.where === undefined) { v.due = DUE[0] = 0; continue; } const was = v.space; v.space = s; v.x = x; v.y = y; v.z = z; if (was !== space ? s === space : v.asked !== undefined && (x - lx) ** 2 + (y - ly) ** 2 + (z - lz) ** 2 <= v.reach * v.reach) freed = true; }
}
const lulls = (b) => { for (const src of b.srcs) src.stop(); b.srcs.length = b.dies = 0; b.out?.disconnect(); b.out = null; };
function frees(v, now = context.currentTime) {
  const i = voices.indexOf(v); if (i < 0) return;
  voices[i] = voices[voices.length - 1]; voices.pop();
  if (v.of !== null) for (const u of voices) if (u.was === v) { u.was = null; u.gs = NaN; u.due = DUE[0] = 0; }
  if (v.sounds) { v.sounds = false; $z(v.grp.n -= $adds(1)); if (v.grp.by) duckers--; }
  if (v.grp.spoken && v.src !== null) people.speaks?.(null, v.src, true);
  
  if (v.src !== null && (v.until === 0 || now < v.until)) { if (v.kind === 0) v.src.stop(); if (v.fed && v.slot.v === v) v.src.disconnect(v.slot.inn); else v.src.disconnect(); if (v.audio !== null) { v.audio.pause(); if (v.failed !== 2) v.e.audio ??= v.audio; } }
  if (v.bed !== null) lulls(v.bed);
  
  if (v.gate !== null) { v.gate.disconnect(); v.gate.port.close(); v.gate.goes?.(); }
  
  if (v.own !== null) { v.own.disconnect(); v.own.goes?.(); }
  for (const n of v.wide?.of ?? NO) n.disconnect();
  
  if (v.made !== null) { for (const s of v.made) { try { s.stop(); } catch {  } } v.made = null; }
  if (v.slot !== null) { const s = v.slot; if (v.dies === 0 || now < v.dies) drops(s, 0); s.v = null; s.free = now; if (taken-- === VOICES) freed = true; }
  if (v.thing !== null) alights(v);
  if (v.of !== null && byThing.get(v.of) === v) byThing.delete(v.of);
  if (v.all !== null) v.all.v = null;
  if (v.h !== null && v.h.voice === v) v.h.voice = null;
  v.p.dead = true; $z(v.id += $adds(1)); v.src = v.audio = v.play = v.gate = v.own = v.slot = v.bed = v.wide = v.h = v.of = v.all = v.thing = v.was = v.row = null;
  spare.push(v);
}

function comes(v) { let t = 0; const s = v.slot; if (s !== null) for (let w = 0; s.on >> w; w++) if ((s.on >> w) & 1) t = Math.max(t, HAD[16 * (s.k * WAYS + w) + 13]); return t; }
function ends(v, id) { if (v.id === id && v.dies === 0) { v.dies = context.currentTime + comes(v) + v.tail; v.due = DUE[0] = 0; } }
function paces(v, rate, t) { if (v.until !== 0) { const n = Math.max(v.when, context.currentTime); v.until = n + ((v.until - n) * v.rate) / rate; if (!v.over) v.dies = 0; } v.rate = rate; if (v.src) ease(v.src.playbackRate, rate, t); }

function follows(v, seconds = v.e.bar > 0 ? v.e.bar / 4 : v.loop || v.was.loop ? IN : 0.25) { quits(v.was, seconds, v.when); v.was = null; v.tau = seconds / 4; v.gs = NaN; }
function quits(v, seconds, when = 0) {
  if (v.over) return;
  if (v.was !== null) { quits(v.was, seconds, when); v.was = null; }
  const now = Math.max(context.currentTime, when), g = v.slot !== null ? v.slot.inn.gain : v.own.gain;
  v.over = true; v.dies = now + seconds + comes(v) + 0.02; v.due = DUE[0] = 0;
  g.cancelScheduledValues(now);
  for (const p of [g, v.bed?.out?.gain, ...(v.wide?.of ?? NO).map((n) => n.gain)]) p?.setTargetAtTime(0, now, seconds / 4);
}



let B = new Float64Array(NUMBERS);

let space = 0, lx = null, ly = null, lz = null, ox = 0, oy = 0, oz = 0, heard = 0, faced = 0, looked = -1, eyeAt = 0;
lx = ly = lz = 0;
const apart = (x, y, z) => { const a = x - lx, b = y - ly, c = z - lz; return Math.sqrt(a * a + b * b + c * c); };

const from = (p) => { p[0] = space; p[1] = lx; p[2] = ly; p[3] = lz; return p; }, far = (p) => p[0] !== space || Math.abs(lx - p[1]) + Math.abs(ly - p[2]) + Math.abs(lz - p[3]) > 1;

const heads = (b) => {
  if (worn()) { let turned = false; for (let k = 0; k < 9; k++) if (b[k] !== HEAD[k]) { b[k] = HEAD[k]; turned = true; } return turned; }
  const ct = Math.cos(eye.turn), st = Math.sin(eye.turn), cp = Math.cos(eye.tilt), sp = Math.sin(eye.tilt);
  if ((sp + ct) * 0 !== 0 || (b[0] === ct && b[2] === -st && b[4] === cp && b[7] === sp)) return false;
  b[0] = ct; b[1] = 0; b[2] = -st; b[3] = sp * st; b[4] = cp; b[5] = sp * ct; b[6] = -cp * st; b[7] = sp; b[8] = -cp * ct; return true;
};
function ears() {const $r=$run.rule,$t=$run.thing;try{
  eyeAt = eye.space; looked = -1;
  $run.rule=2;if (heads(B)) faced++;;$run.rule=$r;
  if (!listens()) { if (space !== 0) again = true; space = 0; if (eyeAt === 0) looked = eye.looks | 0; return; }
  const x = EAR[1], y = EAR[2], z = EAR[3], back = flat();
  const dx = x - B[6] * back, dy = y - B[7] * back, dz = z - B[8] * back, all = dx + dy + dz + eye.turn + eye.tilt;
  
  if (all - all !== 0) return;
  looked = eye.looks | 0;
  if (eye.space === space && x === lx && y === ly && z === lz && dx === ox && dy === oy && dz === oz) return;
  if (space !== eye.space) again = freed = true;
  DUE[5] += Math.sqrt((x - lx) ** 2 + (y - ly) ** 2 + (z - lz) ** 2) + Math.sqrt((dx - ox) ** 2 + (dy - oy) ** 2 + (dz - oz) ** 2);
  space = eye.space; lx = x; ly = y; lz = z; ox = dx; oy = dy; oz = dz; heard++; acts++;
  if (far(P)) again = true;
  hears(space, lx, ly, lz);
}finally{$run.rule=$r;$run.thing=$t}}


function away(v) { return space !== 0 && v.space !== space; }


function places(v, r) {
  const t = v.thing;
  if (r !== undefined && r.s === r.s) { W[0] = r.s; W[1] = r.x; W[2] = r.y; W[3] = r.z; }
  else { if (t.at === undefined) return lost(t); if (!worldPosition(t, W)) return; }
  if (v.slot && v.h !== null && !v.loop && W[0] !== v.space && !away(v)) return alights(v);
  v.space = W[0]; v.x = W[1]; v.y = W[2]; v.z = W[3];
  
  if (v.box) { const c = v.c, x = (c[6] = t.size.x) / 2, y = (c[7] = t.size.y) / 2, z = (c[8] = t.size.z) / 2; v.across = (x + y + z - Math.min(x, y, z)) / 2; c[0] = v.x - x; c[1] = v.y - y; c[2] = v.z - z; c[3] = v.x + x; c[4] = v.y + y; c[5] = v.z + z; nears(v); }
}
function nears(v) { const c = v.c; v.x = Math.max(c[0], Math.min(c[3], lx)); v.y = Math.max(c[1], Math.min(c[4], ly)); v.z = Math.max(c[2], Math.min(c[5], lz)); v.inbox = v.x === lx && v.y === ly && v.z === lz && v.loop; }


const LAID = new Float64Array(NUMBERS), WAY = [LAID, new Float64Array(NUMBERS), new Float64Array(NUMBERS)], SKY = new Float64Array(6).fill(1e9).fill(-1e9, 0, 3);

const THIN = Math.log(air(1, BANDS[0])), PART = [0.3, 0.6, 0.9, 1];
function dulls(a) { a *= a; a *= a; a *= a; return a * a; }

function ahead(v, x, y, z) {
  if (v.thing === null || v.thing.rotation === undefined) return 0;
  const r = v.thing.rotation, c = Math.cos(r.x);
  return (1 + c * Math.sin(r.y) * x - Math.sin(r.x) * y + c * Math.cos(r.y) * z) / 2;
}
function tune(v, now, gain = v.grp.gain) {const $r=$run.rule,$t=$run.thing;try{
  const s = v.slot, p = v.p;
  if (s === null) { const on = v.state === 2 && !v.over && v.was === null; v.loud = on ? v.norm * v.gain : 0; $run.rule=2;if (on && v.gs !== v.gain) { v.gs = v.gain; ease(v.own.gain, v.norm * v.gs, v.tau); v.tau = 0.03; } return; }
  const snap = v.snap; v.snap = false;
  
  
  const g = DUE[5] - v.hg, still = v.all !== null ? v.hs === +ROOM.skies : g >= 0 && g <= v.nigh * (v.loud * gain < (v.on ? FLOOR / 2 : FLOOR) ? 1 / 16 : STEP);
  if (v.thing !== null) { if (v.stirred) { v.stirred = false; places(v, ridden.get(v.thing)); } else {$run.rule=2;if (v.box && !still) nears(v);;$run.rule=$r;} }
  
  const deaf = v.off, off = (v.off = away(v)), lv = off ? 0 : v.norm * v.gain * gain * v.grp.now;
  if (lv !== v.lv && !snap && !v.over && v.was === null && v.state === 2) { const from = v.when + (v.of !== null && v.loop ? 1 : 0.02); if (now >= from) { v.lv = lv; $run.rule=2;ease(s.inn.gain, lv, v.tau); v.tau = 0.03;;$run.rule=$r; } else if (from < v.due) v.due = from; }
  
  if (off) {
    if (deaf) return;
    drops(s, 0);
    $run.rule=2;v.loud = v.to = 0; stirred(p); if (v.of !== null && !v.over) again = true;;$run.rule=$r;
    for (const n of v.wide?.of ?? NO) ease(n.gain, (v.wide.s = v.wide.d = 0), 0.05);
    return;
  }
  const wideNow = v.inbox || v.all !== null, same = !snap && !deaf && still && v.ps === p.stamp && v.sx === v.x && v.sy === v.y && v.sz === v.z && v.ws === here.stamp && v.rq === rings;
  if (same && v.gs === v.gain) return;
  v.ps = p.stamp; v.hs = +ROOM.skies; v.sx = v.x; v.sy = v.y; v.sz = v.z; v.gs = v.gain; v.ws = here.stamp; v.rq = rings;
  
  
  const ringOf = here.level * REVERB;
  let E = 0, ux = 0, uy = 0, uz = 0, share = 1, how = 3, d = 0, best = -1, mid = 0, nigh = 0;
  
  $run.rule=2;if (wideNow) {
    const all = v.all, b = all !== null ? SKY : v.c; wide(b[0], b[1], b[2], b[3], b[4], b[5], OUT); E = OUT[0]; ux = OUT[1]; uz = OUT[3]; share = OUT[4];
    if (all !== null) { E *= all.e; if (OUT[0] > 0.5) { ux = all.x; uz = all.z; share = all.r; } }
    share = share > 1 ? 1 : share < 0 ? 0 : share;
    const a = Math.sqrt(E), one = v.bed === null ? a : a * Math.sqrt(share), ring1 = ringOf > 0 ? Math.min(Math.min(1, a), (MOST_RING * a) / ringOf) / (one || 1) : 0;
    LAID.fill(one, 2, 6); LAID[1] = LAID[10] = 0; LAID[6] = ux * share; LAID[7] = uy * share; LAID[8] = uz * share; LAID[9] = one > 0 ? ring1 : 0; lays(s, 0, 1, LAID, snap);
    drops(s, 1);
    v.loud = v.norm * v.gs * a; v.to = one;
  } else {
    const dx = v.x - lx, dy = v.y - ly, dz = v.z - lz, ex = v.x - ox, ey = v.y - oy, ez = v.z - oz, el = Math.sqrt(ex * ex + ey * ey + ez * ez);
    d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const nr = wholeTo(v), fall = Math.max(nr, Math.sqrt(d * d + v.across * v.across)) / nr, k = el > 0.05 ? 1 / el : 0;
    
    if (k > 0) { ux = ex * k; uy = ey * k; uz = ez * k; } else mid = 1;
    const direct = LAID; direct[6] = ux; direct[7] = uy; direct[8] = uz;
    
    const none = p.unknown && v.loop && v.of !== null, hid = 1 - p.vis, dense = hid > 0 ? LOSES[p.of] : 0;
    if (none) v.tau = 0.3;
    const front = v.front, back = front === 0 ? 0 : ahead(v, k > 0 ? -ux : -B[6], k > 0 ? -uy : -B[7], k > 0 ? -uz : -B[8]);
    for (let b = 0, left = Math.exp(THIN * d); b < 4; b++) {
      if (b) left = dulls(left);
      const a = left / fall, t = hid > 0 ? through(+p.thick, dense, BANDS[b]) / fall : 0, in_ = none ? 0 : p.vis * a * a, by = none || t === 0 ? 0 : hid * t * t * (p.far ? 1 + here.closed * (1 / Math.max(0.05, here.keeps) - 1) : 1);
      direct[2 + b] = (1 - front * PART[b] * back) * Math.sqrt(in_ + by); if (b === 1) { E = in_ + by; how = by > in_ ? 1 : 0; }
    }
    
    let sum = E, whole = E, most = direct[3], wx = ux * E, wy = uy * E, wz = uz * E; best = 0; nigh = d;
    const ways = hid === 0 || none ? 1 : MAIN;
    if (ways === 1) drops(s, 1, MAIN);
    
    for (let w = 1; w < ways; w++) {
      const R = WAY[w], q = p.ways[w - 1];
      
      if (q.n === 0) { drops(s, w, w + 1); R[0] = 0; continue; }
      const bx = q.w[0] - lx, by = q.w[1] - ly, bz = q.w[2] - lz, bm = Math.sqrt(bx * bx + by * by + bz * bz), bl = bm || 1, e = 3 * (q.n - 1), ax = q.w[e] - v.x, ay = q.w[e + 1] - v.y, az = q.w[e + 2] - v.z, am = Math.sqrt(ax * ax + ay * ay + az * az), al = am || 1;
      if (bm < nigh) nigh = bm;
      let m = bm; for (let k = 0; k < e; k += 3) m += Math.sqrt((q.w[k + 3] - q.w[k]) ** 2 + (q.w[k + 4] - q.w[k + 1]) ** 2 + (q.w[k + 5] - q.w[k + 2]) ** 2);
      m += am; q.len = m; const more = Math.max(0, m - d), len = Math.max(nr, m) / nr;
      const back = front === 0 ? 0 : ahead(v, ax / al, ay / al, az / al), less = Math.sqrt(hid) / len;
      for (let b = 0, left = Math.exp(THIN * m); b < 4; b++) {
        if (b) left = dulls(left);
        const level = (1 - front * PART[b] * back) * less;
        R[2 + b] = level * bent(more, BANDS[b]) * left;
        if (b === 1) { const open = level * left; whole += open * open; }
      }
      R[6] = bx / bl; R[7] = by / bl; R[8] = bz / bl; R[1] = arrives(v, m); R[0] = q.made; const e1 = R[3] * R[3]; sum += e1; wx += R[6] * e1; wy += R[7] * e1; wz += R[8] * e1;
      if (R[3] > most) { most = R[3]; best = w; } if (e1 > E && e1 > 0) how = 2;
    }
    const amp = Math.sqrt(sum), into = Math.sqrt(whole);
    
    v.loud = v.norm * v.gs * amp; v.to = amp;
    const of = v.e, mean = of?.mean, rms = of?.rms, heardAs = Math.min(1, (v.loud * ((v.loop ? mean : rms) ?? LOUD)) / LOUD);
    const sent = most > 1e-6 ? Math.min(Math.min(1, into * Math.min(here.radius, Math.max(nr, d) / nr)), ringOf > 0 ? (MOST_RING * into) / ringOf : 1e9) / most : 0, echo = most > 1e-6 ? (Math.min(1, (amp * Math.max(nr, Math.min(d, 8))) / nr) * heardAs * heardAs) / most : 0;
    direct[0] = 1; direct[1] = arrives(v, d);
    for (let w = 0; w < ways; w++) { const g = WAY[w]; if (g[0] !== 0) { g[9] = best === w ? sent : 0; g[10] = best === w ? echo : 0; lays(s, w, g[0], g, snap); } }
    if (v.es !== v.echoes || (v.es > 0 && !same)) echoes_(v, s, snap);
    if (sum > 1e-12) { const l = Math.sqrt(wx * wx + wy * wy + wz * wz); if (l > 1e-9) { ux = wx / l; uy = wy / l; uz = wz / l; } }
  }
  v.hg = DUE[5]; v.nigh = nigh; v.how = how; v.far = d; v.wx = ux * share; v.wy = uy * share; v.wz = uz * share; v.mid = mid;
  if (v.wide !== null) { const on = v.over || v.state !== 2 || v.was !== null ? 0 : lv * v.to, w = v.wide, side = on * Math.min(1, v.across / Math.max(d, 0.5)); if (other(side, w.s)) ease((w.over ??= wider(v, 1)).gain, Math.round((w.s = side) * WHOLE), 0.05); if (other(on, w.d)) ease((w.under ??= wider(v, 0)).gain, 0 - Math.round((w.d = on) * WHOLE), 0.05); }
  if (v.bed !== null) { const b = v.bed, l = v.over ? 0 : lv * Math.sqrt((E * (1 - share) * 2) / b.n), to = l < FLOOR ? 0 : l / (gain * v.grp.now || 1); if (other(to, b.g)) { if (b.out === null) b.wakes(); b.g = to; ease(b.out.gain, b.k ? Math.round(to * b.k) : to, 0.3); b.dies = to ? 0 : now + 1.2; } };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const other = (to, was) => !(Math.abs(to - was) <= 0.01 * Math.abs(was));




function echoes_(v, s, snap) {
  const on = (v.es = v.echoes) > 0 && v.p.vis > 0 ? here.planes : NO;
  let w = MAIN; const nr = v.grp.near, x = v.x, y = v.y, z = v.z, seen = Math.sqrt(v.p.vis) * nr, wide2 = v.across * v.across;
  
  for (let i = 0; i < on.length && w < WAYS && v.grp.late > 0; i++) {
    const f = on[i], fx = f.x, fy = f.y, fz = f.z, fo = f.o, up = x * fx + y * fy + z * fz - fo, mine_ = lx * fx + ly * fy + lz * fz - fo;
    if (up < 0.05 || mine_ < 0.05) continue;
    const up2 = 2 * up, ix = x - up2 * fx - lx, iy = y - up2 * fy - ly, iz = z - up2 * fz - lz, len = Math.sqrt(ix * ix + iy * iy + iz * iz); if (len > HELD * SPEED) continue;
    const ux = LAID[6] = ix / len, uy = LAID[7] = iy / len, uz = LAID[8] = iz / len, t = mine_ / Math.max(1e-3, -(ux * fx + uy * fy + uz * fz)), m = nearest(ux, uy, uz);
    if (m < 0 || Math.abs(m - t) > 2 * DEEP + 0.15 * t) continue;
    const kept = Math.sqrt((1 - f.keeps) * (1 - SPREAD) * Math.min(1, f.w / 8)) * seen / Math.max(nr, Math.sqrt(len * len + wide2));
    const back = v.front === 0 ? 0 : ahead(v, (lx + ux * t - x) / up, (ly + uy * t - y) / up, (lz + uz * t - z) / up);
    for (let b = 0, left = Math.exp(THIN * len); b < 4; b++) { if (b) left = dulls(left); LAID[2 + b] = (1 - v.front * PART[b] * back) * kept * left; }
    LAID[1] = arrives(v, len); LAID[9] = LAID[10] = 0; lays(s, w, f.id + 1, LAID, snap); w++;
  }
  drops(s, w);
}
const NO = [];

const LOUDEST = [];
function echoed() {
  fronts = false; let n = 0;
  for (let i = 0; i < voices.length; i++) {
    const v = voices[i]; v.echoes = 0; if (v.front > 0) { fronts = true; DUE[13] = NaN; }
    if (here.planes.length === 0 || v.slot === null || v.inbox || v.all !== null || !(v.p.vis > 0)) continue;
    let j = n; if (n < ECHOED) n++; else if (v.loud > LOUDEST[--j].loud) LOUDEST[j].echoes = 0; else continue;
    for (; j > 0 && LOUDEST[j - 1].loud < v.loud; j--) LOUDEST[j] = LOUDEST[j - 1];
    (LOUDEST[j] = v).echoes = 1;
  }
}



function beds(v, e, when, offset, length) {
  const srcs = [], n = v.all !== null ? Math.max(2, Math.min(VOICES, Math.round((e.rms / e.mean) ** 2))) : 2, { lo, hi } = v.all ?? { lo: v.rate, hi: v.rate };
  v.bed = { srcs, out: null, g: -0, n, k: WHOLE, dies: -0, wakes: () => {
    const both = context.createChannelMerger(2), out = (v.bed.out = context.createGain()), t = Math.max(when, context.currentTime);
    for (let k = 0; k < n; k++) { const r = lo * (hi / lo) ** (k / (n - 1)), src = source(e, r, true); src.connect(both, 0, k & 1); src.start(t, e.a + Math.max(0, (offset + (t - when) * r + length * ((0.31 + 0.618 * k) % 1)) % length)); srcs.push(src); }
    out.gain.value = 0; both.connect(out); out.connect((v.grp.beds ??= thin(v.grp)));
  } };
}
function program(v, e, to) {
  
  const made = [], id = v.id, late = v.loop ? v.lead : Math.max(0, v.when - context.currentTime); let left = 0;
  
  let src, threw = null; making = made; makers(2); try { src = e.fn(context); } catch (x) { threw = x; } finally { making = null; makers(1); }
  if (typeof src?.connect !== "function") { e.state = 3; e.at = time.now; Promise.reject(threw ?? unfit(`lib/sound: "${e.name}" gives no node: a program's sound answers the node it is heard by`)); return false; }
  
  if (made.includes(src) && !started.has(src) && src.buffer !== null) { src.start(); started.set(src, 0); }
  v.src = src;
  v.made = made; watches(src);
  v.tail += late + (made.includes(v.src) ? 0 : HELD);
  if (!v.loop) for (const s of made) { left++; s.addEventListener("ended", () => { s.over = true; if (--left === 0 || (v.id === id && gone_(v))) ends(v, id); }); }
  if (v.slot !== null && late > 0 && !v.loop) { v.own = context.createDelay(late + 0.01); v.own.delayTime.value = late; v.src.connect(v.own); v.own.connect(to); } else if (v.slot !== null) v.src.connect(to); else { const node = (v.gate = new AudioWorkletNode(context, "own", { outputChannelCount: [2] })); node.port.onmessage = () => none(e); v.src.connect(node); node.connect(to); }
  return true;
}
function begins(v, when, offset, now = context.currentTime) {
  if (v.kind === 3 && airs === null) return false;
  const e = v.e;
  let to = null; v.when = when;
  if (v.placed) {
    const s = v.space === space ? takes(v, now) : null;
    if (s === null) return false;
    v.slot = s; s.v = v; taken++; parks(false); s.side = 1 - (s.side & 1) + (v.kind === 2 ? 2 : 0); to = s.inn = s.ins[s.side] ??= door(); NONE[0] = s.side; NONE[1] = +(!v.loop && (v.kind === 0 || v.kind === 3)); says(CLEAR + s.k, NONE); s.on = 0;
    if (s.inn.sum !== v.grp.sum) { if (s.inn.sum !== null) s.inn.disconnect(s.inn.sum); else s.inn.connect(s.side < 2 ? airs : friends(), 0, 2 * s.k + (s.side & 1)); s.inn.connect((s.inn.sum = v.grp.sum)); for (const name of DIALS) s.inn[name] = v.grp === groups[name]; }
    if (!v.inbox && v.all === null) {
      look(v.p, space, lx, ly, lz, v.x, v.y, v.z, v.skin, v.thing); if (v.p.owes) owing = true;
      if (v.p.vis < 1 && v.p.ways[0].n === 0) for (const u of voices) if (u !== v && u.slot !== null && u.space === space && u.p.ways[0].n > 0 && !u.p.far && Math.abs(u.x - v.x) + Math.abs(u.y - v.y) + Math.abs(u.z - v.z) < 3) { lends(u.p, v.p); acts++; break; }
    }
  } else {
    to = v.own = context.createGain(); to.connect(v.grp.node);
    if (v.loop && (v.kind === 1 || v.was !== null)) { to.gain.value = 0; v.tau = 0.4; } else { v.gs = v.gain; to.gain.value = v.norm * v.gain; }
  }
  if (v.kind === 0) {
    const length = e.long; v.t0 = offset;
    if (!v.loop) v.until = when + (length - (offset % length)) / v.rate; if (v.slot === null) sings(v, to, when);
    if (v.loop && (v.box || v.all !== null)) beds(v, e, when, offset, length);
  } else if (v.kind === 1) {
    v.src = context.createGain(); v.src.connect(to); if (v.loop) v.state = 0; else { v.rests = Infinity; streams(v); }
  } else if (v.kind === 3) {
    if (!program(v, e, to)) return false;
  } else v.src.connect(to);
  
  if (v.slot !== null && (v.kind === 1 || (v.kind === 0 && e.buffer.numberOfChannels === 2))) v.wide = { over: null, under: null, s: -0, d: -0 };
  v.sounds = true; $z(v.grp.n += $adds(1)); if (v.grp.by) duckers++;
  
  if (v.grp.spoken && v.thing !== null && v.src !== null) people.speaks?.(v.thing, v.src, false);
  
  if (v.slot !== null) { const g = v.slot.inn.gain; g.cancelScheduledValues(0); g.value = 0; v.echoes = 1; hushes(v, now); sends(); v.lv = v.kind === 1 ? 0 : v.norm * v.gain * v.grp.gain * v.grp.now; if (v.kind !== 1) g.setTargetAtTime(v.lv, Math.max(when, now), v.of !== null && v.loop ? 0.3 * IN : e !== null && e.soft && offset === 0 ? 0.0005 : 0.004); }
  if (v.slot !== null && v.kind !== 1 && v.was === null && !(v.front > 0) && !v.p.owes) { boxedIn = -1; DUE[0] = Math.min(DUE[0], (v.due = (v.dies = v.until && v.until + comes(v) + v.tail) || Infinity)); } else DUE[0] = 0;
  return true;
}




function plays1(v, now = context.currentTime) {
  if (v.play !== null || now < v.retry) return;
  const a = v.audio; if (v.failed === 2) { v.failed = 1; a.src = v.e.stream; } const p = a.play();
  if (p?.then) {
    v.play = p;
    p.then(
      () => { if (v.play === p) { v.play = null; v.retry = a.paused ? Math.max(now, context.currentTime) + 1 : 0; } },
      () => { if (v.play === p) { v.play = null; v.retry = Math.max(now, context.currentTime) + 1; } }
    );
  } else v.retry = a.paused ? now + 1 : 0;
}

function streamFails(v, id) { if (v.id !== id) return; if (!v.loop) { v.failed = 2; v.tail = 1; ends(v, id); } else if (v.state === 2 || v.failed !== 0) { v.retry = v.failed === 0 ? 0 : context.currentTime + 1; v.failed = 2; v.state = v.rests = v.due = DUE[0] = 0; } }
function streams(v) {
  let a = v.audio;
  if (a === null) { const e = v.e, id = v.id; a = v.audio = e.audio ?? new Audio(e.stream); e.audio = null; a.loop = v.loop; a.currentTime = 0; a.onended = () => ends(v, id); a.onerror = () => streamFails(v, id); const out = context.createMediaElementSource(a); out.disconnect(); out.connect(v.src); }
  v.stepped = false; v.t0 = 0; v.play = null; v.retry = 0; if (v.loop) a.dated = v.dated = date(); plays1(v);
}
function audible(v) {
  const on = (v.slot === null ? v.gain : v.loud) * v.grp.gain >= (v.on ? FLOOR / 2 : FLOOR);
  if (on !== v.on) { v.on = on; v.state = v.rests = 0; if (on) streams(v); else { v.play = null; v.retry = 0; v.audio.pause(); ease(v.slot === null ? v.own.gain : v.slot.inn.gain, 0, 0.03); v.lv = 0; } }
  return on;
}

const source = (e, rate, loop) => { const s = context.createBufferSource(); s.buffer = e.buffer; if (rate !== 1) s.playbackRate.value = rate; if (loop) { s.loop = true; if (e.b > 0) { s.loopStart = e.a; s.loopEnd = e.b; } } return s; };
function sings(v, to, when) {
  const e = v.e, s = (v.src = source(e, v.rate, v.loop)); v.on = true;
  s.connect(to); for (const n of v.wide?.of ?? NO) s.connect(n);
  s.start(when, e.a + Math.max(0, (v.t0 + (when - v.when) * v.rate) % e.long));
}
function hushes(v, now) {const $r=$run.rule,$t=$run.thing;try{
  const gain = v.slot && v.grp.gain; $run.rule=2;tune(v, now, gain); if (v.kind !== 0 || v.over || v.slot === null) return;;$run.rule=$r;
  if (v.loud * gain >= (v.on ? FLOOR / 2 : FLOOR)) { v.rests = 0; if (!v.on && (v.loop || now < v.until)) sings(v, v.slot.inn, Math.max(now, v.when)); }
  else if (v.on) { if (now < (v.rests ||= now + 1)) { if (v.rests < v.due) v.due = v.rests; } else { v.src.stop(); v.on = false; } }
}finally{$run.rule=$r;$run.thing=$t}}



const NUDGE = 0.0005, AGAIN = 0.25, WAITS = 0.1, date = () => Date.now() / 1000 - context.currentTime;
function steps(v, now) {
  const a = v.audio, length = a.duration, at = a.currentTime; v.rests = now + WAITS;
  if (a.paused) {
    if (v.loop && v.on && !v.over) {
      if (v.play === null && now >= v.retry) { a.playbackRate = 1; a.dated = v.dated = date(); v.drift = undefined; v.t0 = now; plays1(v, now); }
      else if (v.retry > v.rests) v.rests = v.retry;
    }
    return;
  }
  if (!(length > 0)) { if (at > 0.2) v.state = 2; return; }
  const d = date(), slept = Math.abs(d - v.dated) > AGAIN; v.dated = d;
  if (slept || v.state === 0) { a.playbackRate = 1; a.dated = d; v.drift = undefined; if (v.state === 0) { v.state = 1; v.t0 = now; } return; }
  
  const still = now - v.t0 < 0.5 || at === v.had; v.had = at; if (still) return;
  let ahead = at - ((Date.now() / 1000) % length); if (ahead > length / 2) ahead -= length; else if (ahead < -length / 2) ahead += length;
  v.state = 2; v.rests = now + 1;
  v.drift = v.drift === undefined ? ahead : v.drift + (ahead - v.drift) / 4;
  a.playbackRate = Math.abs(v.drift) < 0.02 ? 1 : 1 - Math.max(-NUDGE, Math.min(NUDGE, v.drift / 40));
}

export function loads(name) { const e = sound(name, 1); if (e.stream !== null) e.audio ??= new Audio(e.stream); }

export function recorded(name) {
  if (game.sounds?.[name] === undefined) return 2;
  const e = sound(name, 1); if (e.fn !== null || e.stream !== null) return 2; if (e.state !== 2) return e.state === 3 ? 1 : 0;
  const d = e.buffer.getChannelData(0, 1); return d.late ? 0 : { samples: d, length: d.length, gain: e.norm * e.gain };
}

export function fed(node, sp, x, y, z) {
  const v = voice({ name: "effects", file: "", first: 0, state: 2, fn: () => node, stream: null, gain: 1, group: "sfx", norm: 1, bed: 1, rms: LOUD, mean: LOUD, soft: true, bar: 0, a: 0, b: 0, used: 0, size: 0, buffer: null }, 3);
  v.placed = v.loop = v.fed = true; v.space = sp; v.x = x; v.y = y; v.z = z; v.lead = lates(apart(x, y, z));
  if (!begins(v, context.currentTime, 0)) { frees(v); return null; }
  return v;
}

export function feeds(v, x, y, z) { if (v.fed && Math.abs(v.x - x) + Math.abs(v.y - y) + Math.abs(v.z - z) > 0.01 * Math.max(1, Math.abs(x - lx) + Math.abs(y - ly) + Math.abs(z - lz))) { v.x = x; v.y = y; v.z = z; acts++; } }
export function starves(v) { if (v.fed && !v.over) quits(v, 0.1); }

const untaken = new Map(), refused = (t, words) => { if (untaken.get(t) !== words) { untaken.set(t, words); Promise.reject(unfit(words)); } };   
function refuses(e, rate, from, front, t) {
  if (front > 0 && (t?.rotation === undefined || t.at === undefined || (t.at.parent === null && t.at.space === 0))) return `lib/sound: "${e.name}" has a front: it plays on a thing in the world with a rotation, which says the way`;
  return (e.stream !== null || e.fn !== null) && (rate !== 1 || from > 0) ? `lib/sound: "${e.name}" is ${e.fn !== null ? "a program's sound" : "a track"}: it takes no rate and no from` : "";
}

const thingOf = (at) => (at !== undefined && at !== null && typeof at.at === "object" ? at : null), lacks1 = (h) => refuses(named_(h.name), h.r, 0, h.front, thingOf(h.where));
export function plays(h) {
  const now = context.currentTime, at = h.where, thing = thingOf(at), was = h.loop ? null : named_(h.name), no = was === null ? "" : refuses(was, h.r, 0, h.front, thing); if (no !== "") throw unfit(no);
  ceases(h);
  if (h.gone) return;
  if (was !== null && context.state !== "running") { sound(h.name, 2, true, was); return void stays(h, thing); }
  
  
  
  let p = null, d;
  if (thing !== null) { if (was && thing.at !== undefined && lies(thing)) p = FROM; }
  else if (at?.x === undefined && at?.length >= 4) p = at;
  if (was && p && (thing !== null || Array.isArray(p))) {
    const g = group(h.group ?? was.group);
    if (p[0] !== space && p[0] !== 0) return;
    if (p[0] === space) {
      
      d = apart(p[1], p[2], p[3]); const r = reaches(was, g, h.g), late = (g.late * d) / SPEED, waits = was.fn === null ? 0 : (h.asked ?? now) + late - SOON - now;
      if (d > r || waits > 0) {
        h.reach = r;
        if (h.asked === undefined) { h.asked = now; h.born = time.now + late; }
        stays(h, thing); if (waits > 0) DUE[12] = Math.min(DUE[12], time.now + waits); return;
      }
    }
  }
  const e = sound(h.name, h.loop ? 1.95 : 2, true, was ?? undefined), born = h.asked ?? h.mute ?? now; if (e.state === 3 || lapsed(h)) return;
  if ((h.loop && (h.mute = !h.g && !e.fn ? born : undefined) >= 0) || e.state === 0) return void stays(h, thing);
  const v = voice(e, undefined, h, p);
  if (h.group != null) v.grp = group(h.group);
  if (thing !== null) {
    rides(v, thing); const a = thing.size; if (a !== undefined) v.skin = Math.max(0.45, Math.min(a.x, a.y, a.z) / 2 + 0.2);
    if (!p) places(v);
  } else if (!p && at?.x !== undefined) { v.space = at.space; v.x = at.x; v.y = at.y; v.z = at.z; }
  v.placed = v.space !== 0;
  v.lead = leads_(v, d);
  
  const soon = now + (v.placed ? Math.min(AHEAD, v.lead) : 0), due = born + v.lead, when = Math.max(soon, due), past = Math.max(0, soon - due) * v.rate;
  if (past > 0 && past >= e.long && !h.loop) frees(v); else if (begins(v, when, past, now)) { h.voice = v; h.id = v.id; } else { frees(v); if (h.loop || airs === null) stays(h, thing); }
}

const reaches = (e, g, gain) => (e.size > 0 && e.fn === null && e.stream === null ? Math.max(g.near, (((e.norm * e.rms) / LOUD) * e.gain * gain * g.near) / (FLOOR / 2)) : Infinity);

export const heardAt = (name, gain, s, x, y, z) => { const e = named_(name); return s === space && !(apart(x, y, z) > reaches(e, group(e.group), gain)); };


const endOf = (h, e = named_(h.name)) => (h.loop || e.state === 0 ? Infinity : h.born + Math.max(SOON, e.long / h.r)), lapsed = (h) => time.now > endOf(h), dues = (h) => { DUE[12] = Math.min(DUE[12], endOf(h)); };

function tries(now) {
  let n = held.size, least = -1; DUE[12] = Infinity;
  for (const h of held) {
    if (n-- === 0) return;
    if (h.gone || lapsed(h)) { ceases(h); continue; } dues(h);
    if (h.mute >= 0) continue;
    const e = named_(h.name), on = h.thing != null, p = h.where, s = on ? h.space : Array.isArray(p) ? p[0] : 0; if (e.state === 0) continue;
    if (s !== 0 && space !== 0) {
      if (s !== space) { if (h.loop) continue; } else {
        const d = apart(on ? h.x : p[1], on ? h.y : p[2], on ? h.z : p[3]), near = group(h.group ?? e.group).near;
        if (h.asked !== undefined ? d > h.reach : taken === VOICES && ((e.fn !== null || e.stream !== null ? 1 : e.bed) * e.gain * h.g * near) / Math.max(near, d) <= 2 * (least < 0 ? (least = weakest()) : least)) continue;
      }
    }
    plays(h); least = -1;
  }
}

const worth = (v) => (v.h !== null && away(v) ? 0 : v.loop || v.was !== null ? Infinity : v.loud);
function weakest() { let most = Infinity; for (const { v } of slots) most = Math.min(most, v === null ? 0 : worth(v)); return most; }

function leads_(v, d) { return v.placed && v.space === space ? Math.max((v.kind === 0 || v.kind === 3) && !v.loop ? AHEAD : 0, (v.grp.late * (d ?? apart(v.x, v.y, v.z))) / SPEED - 0.6 * HELD) : 0; }

function stays(h, thing) { if (!h.loop && h.asked === undefined) { const e = named_(h.name); h.born ??= time.now; ceases(e.waits); e.waits = h; } held.add(h); dues(h); if (thing !== null) { rides(h, thing); places(h); } }
function cedes(v) { const h = v.h, t = v.thing; frees(v); if (h !== null && h.loop && !h.gone) stays(h, t); }
function ceases(h) { if (held.delete(h) && h.thing != null) alights(h); }


let renamed = []; const given = [], keyOf = (h) => `${h.name}\n${h.group ?? ""}\n${h.where ?? ""}`, starts = (h) => { const no = lacks1(h); if (no === "") plays(h); else refused(h.of, no); };
function parts(h, key = keyOf(h)) {
  const v = h.voice; ceases(h);
  if (v !== null && v.id === h.id) { v.h = null; h.voice = null; if (!v.over) given.push(key, v); }
}
function loops(t) {
  const h = loop(t); if (h.gone) return; const key = keyOf(h);
  if (retold(h, t)) parts(h, key); else if (h.gone || h.voice !== null || held.has(h)) return;
  renamed.push(h);
}
function others() {
  const all = renamed; renamed = [];
  for (const h of all) {
    if (h.gone || h.voice !== null || held.has(h)) continue; const key = keyOf(h);
    if (!given.includes(key)) for (const o of looped.values()) if (o.voice !== null && o.g === h.g && o.r === h.r && (o.where == h.where || Array.isArray(h.where)) && keyOf(o) === key && !all.includes(o)) { parts(o, key); renamed.push(o); DUE[13] = DUE[15] = NaN; break; }
    const i = given.indexOf(key); if (i < 0) { starts(h); continue; } const v = given.splice(i, 2)[1]; v.h = h; h.voice = v; h.id = v.id; sets(h);
  }
  for (let i = 1; i < given.length; i += 2) quits(given[i], all.length === 0 ? 0.1 : 0.25);
  given.length = 0;
}
export function stops(h, seconds) { const v = h.voice; ceases(h); if (v !== null && v.id === h.id) quits(v, seconds); else if (h.loop) lapses(h.name); }

function lapses(name) { const e = cache.get(name); if (e === undefined || e.state !== 0 || e.first >= 2) return; for (const h of held) if (h.name === name) return; e.first = 0; nearOf(e, Infinity); }

export function sets(h) { const v = h.voice; if (v === null || v.id !== h.id) { if (h.mute >= 0 && h.g) starts(h); else if (h.asked !== undefined) { h.reach = Infinity; freed = true; } return; } const said = h.of?.sound?.loop; if (said !== undefined && said.name !== h.name) return; const no = refuses(v.e, h.r, 0), g = v.e.gain * h.g, r = v.rate !== h.r && v.kind === 0; if (no !== "") throw unfit(no); if (r) paces(v, h.r, 0.03); if (r || g !== v.gain) { v.gain = g; v.due = DUE[0] = 0; pending = true; } }



const HOW = ["seen", "through", "round", "around", "everywhere"];
function ranks(rows, r) { let j = rows.length; for (; j > 0 && rows[j - 1].level < r.level; j--) rows[j] = rows[j - 1]; rows[j] = r; }
function heardOf(v) {
  const on = v.state === 2 && v.was === null, s = v.slot !== null, x = v.wx, y = v.wy, z = v.wz, e = v.e, r = v.row; let name = "voice", mean = LOUD, rms = LOUD; if (e !== null) { name = e.name; mean = e.mean; rms = e.rms; }
  const level = on ? (v.loud * v.grp.gain * v.grp.now * (v.loop ? mean : rms)) / LOUD : 0, right = s ? x * B[0] + y * B[1] + z * B[2] : 0, behind = s ? -(x * B[6] + y * B[7] + z * B[8]) - v.mid : 0, how = on ? HOW[s ? v.how : 4] : "loading";
  return r != null && r.name === name && r.thing === v.thing && r.level === level && r.meters === v.far && r.right === right && r.behind === behind && r.how === how && r.once === !v.loop ? r : (v.row = { name, thing: v.thing, level, meters: v.far, right, behind, how, once: !v.loop });
}
export function hearing() {
  const rows = [];
  for (const v of voices) if (!v.over && (v.slot !== null ? !away(v) : v.own !== null) && (v.audio === null ? v.kind !== 1 : v.on || !v.loop)) ranks(rows, heardOf(v));
  for (const e of cache.values()) if (e.state !== 2 && e.state !== 4) ranks(rows, { name: e.name, thing: null, level: 0, meters: 0, right: 0, behind: 0, how: e.state === 0 ? "loading" : "missing", once: false });
  return rows;
}



const byThing = new Map(), alls = new Map(), gave = new Map(), nowhere = new Set(), large = new Set(), onces = [], tops = new Array(STEADY + 1).fill(null), topE = new Float64Array(STEADY + 1), topW = new Float64Array(3 * STEADY + 3), P =[0, 0, 0, 0];
const owed = [];

const GAVE = [], GE = [], GT = [];
let topN = 0, most = 1, gaveN = 0;

const sounded = new Map(), its = (t) => { const e = sounded.get(t); return e === undefined ? finds(t) : e; };
function finds(t) { const name = t.sound.source.name, e = name ? named_(name) : null; sounded.set(t, e); return e; }





function remixes() {
  sounded.clear();
  for (const e of cache.values()) {
    const w = named(e.name), was = e.gain;
    if (w.file !== e.file || (w.fn === null) !== (e.fn === null)) { charge(e, 0); cache.delete(e.name); lost_(e); continue; }
    e.fn = w.fn; e.gain = w.gain; e.group = w.group; e.ungrouped = w.ungrouped;
    if (w.gain !== was) for (const v of voices) if (v.e === e && v.all === null) { v.gain = was > 0 ? (v.gain * w.gain) / was : v.h !== null ? w.gain * v.h.g : v.gain; v.due = DUE[0] = 0; pending = true; }
  }
}

function folds(k) {
  const t = tops[k], e = its(t), rate = t.sound.source.rate || 1;
  if (e.state !== 4 && (e.state !== 2 || e.buffer === null)) return;
  let a = alls.get(e), g = gave.get(t); if (a === undefined) alls.set(e, (a = { e: 0, x: 0, y: 0, z: 0, r: 0, sx: 0, sy: 0, sz: 0, lo: 9, hi: 0, v: null }));
  if (rate < a.lo) a.lo = rate; if (rate > a.hi) a.hi = rate;
  if (g < gaveN && GT[g] === t) unfolds(t, e); else { gave.set(t, (g = gaveN++)); GT[g] = t; }
  const x = topW[3 * k] - lx, y = topW[3 * k + 1] - ly, z = topW[3 * k + 2] - lz, w = (topE[k] / e.bed) ** 2, c = w / (Math.sqrt(x * x + y * y + z * z) || 1);
  GE[g] = e; a.e += GAVE[4 * g] = w; a.sx += GAVE[4 * g + 1] = c * x; a.sy += GAVE[4 * g + 2] = c * y; a.sz += GAVE[4 * g + 3] = c * z;
}
function unfolds(t, to) {
  const g = gave.get(t), e = g < gaveN && GT[g] === t ? GE[g] : null, a = e && alls.get(e);
  if (a) { GE[g] = null; a.e = Math.max(0, a.e - GAVE[4 * g]); a.sx -= GAVE[4 * g + 1]; a.sy -= GAVE[4 * g + 2]; a.sz -= GAVE[4 * g + 3]; if (e !== to) alled(a, e); }
}
function alled(a, e) {
  
  const l = Math.sqrt(a.sx * a.sx + a.sz * a.sz);
  if (a.e > 0) { a.x = l ? a.sx / l : 0; a.z = l ? a.sz / l : -1; a.r = l / a.e; }
  
  if (e.state !== 2) { if (e.state === 4 && a.e >= FLOOR * FLOOR && roomy()) sound(e.name, 1); return; }
  if (a.e >= FLOOR * FLOOR && a.v === null) { const v = voice(e, 0); v.all = a; v.loop = v.placed = true; v.norm = e.bed; v.gain = 1; v.space = space; if (begins(v, context.currentTime, (Date.now() / 1000) % 7)) a.v = v; else frees(v); }
  else if (a.e < FLOOR * FLOOR && a.v !== null && !a.v.over) quits(a.v, 0.25);
  else if (a.v !== null) { a.v.space = space; a.v.ws = -2; a.v.due = DUE[0] = 0; }
}

function weight(t) {
  const s = t.sound.source, e = its(t); if (!e) return false;
  if (s.gain > most) most = s.gain;
  
  louds(t, e.group); const est = LEVEL[0] * (s.from > 0 ? e.norm : e.bed) * e.gain * s.gain * (byThing.has(t) ? 1.5 : 1);
  tops[STEADY] = t; topE[STEADY] = est; for (let i = 0; i < 3; i++) topW[3 * STEADY + i] = FROM[4 + i];
  return est >= FLOOR;
}
function weighs(t) {
  if (!weight(t)) return;
  if (t.sound.source.from > 0) return void onces.push(t);
  const est = topE[STEADY]; let k = topN;
  if (topN === STEADY) { if (est <= topE[STEADY - 1]) return void folds(STEADY); folds((k = STEADY - 1)); } else topN++;
  while (k > 0 && topE[k - 1] < est) { tops[k] = tops[k - 1]; topE[k] = topE[k - 1]; topW[3 * k] = topW[3 * k - 3]; topW[3 * k + 1] = topW[3 * k - 2]; topW[3 * k + 2] = topW[3 * k - 1]; k--; }
  tops[k] = t; topE[k] = est; topW.copyWithin(3 * k, 3 * STEADY);
}

function sounds(t, was = null) {
  const s = t.sound.source, rate = s.rate || 1, from = s.from > 0 ? s.from : 0, past = from > 0 ? time.now - from : 0, had = its(t);
  
  const e = from > 0 && had.long > 0 && past >= had.long / rate ? had : sound(had.name, 1), now = context.currentTime;
  if (e.state !== 2) return null;
  const no = refuses(e, rate, from, s.front, t), length = e.buffer === null ? Infinity : e.long / rate;
  if (no !== "") refused(t, no); else untaken.delete(t);
  if (no !== "" || past >= length) { if (was !== null) quits(was, 0.25); return null; }
  const v = voice(e), a = t.at;
  v.of = t; v.was = was; v.front = s.front; v.from = from; v.loop = from === 0; v.norm = v.kind !== 0 ? 1 : v.loop ? e.bed : e.norm; v.rate = rate; v.gain = e.gain * s.gain;
  
  if (nowhere.has(t) && e.ungrouped) v.grp = group("music");
  if (!nowhere.has(t)) { rides(v, t); v.placed = true; v.box = t.size !== undefined; v.skin = 0.45; }
  let when = now, offset = 0;
  if (!v.loop) { if (past < 0) when = now - past; else offset = past * rate; }
  else if (v.kind === 0) offset = (((Date.now() / 1000) % length) + (v.placed ? ((a.x * 0.37 + a.y * 0.71 + a.z * 0.53) % 1 + 1) * length : 0)) * rate;
  if (v.kind !== 1) v.goes = when;
  if (v.placed) { places(v); if (!v.loop) when += v.lead = leads_(v); }
  if (!begins(v, when, offset, now)) return void frees(v), null;
  byThing.set(t, v);
  return v;
}

const same = (v, t, s) => v.e === its(t) && v.from === (s.from > 0 ? s.from : 0);

function tends(t) {
  const s = t.sound.source; let v = byThing.get(t);
  if (v !== undefined && v.was !== null && !same(v, t, s)) { if (context.currentTime >= v.goes) follows(v); else { const late = v; byThing.set(t, (v = late.was)); frees(late); } }
  if (v === undefined || v.over) return sounds(t);
  return same(v, t, s) ? v : sounds(t, v) ?? v;
}

const holds = (t) => { if (t.sound === undefined || t.sound.source === undefined) return; const v = tends(t); if (v !== null) v.keep = true; };
function scans() {const $r=$run.rule,$t=$run.thing;try{
  for (const a of alls.values()) a.e = a.sx = a.sy = a.sz = 0;
  gaveN = topN = 0; from(P); again = false;
  if (space !== 0) { for (const t of $nearAt($s0, P, most / FLOOR, "sound/source")) {let $g0=$run.rule=$runs($run.thing=t);if (!large.has(t) && t.at !== undefined) weighs(t);;};$run.rule=$r;$run.thing=$t; for (const t of large) if (t.at !== undefined) weighs(t); }
  for (const v of byThing.values()) v.keep = false;
  owed.length = 0;
  for (let k = topN; k-- > 0; tops[k] = null) { const t = tops[k]; if (byThing.get(t)?.over === false) holds(t); else { owed.push(t); sound(its(t).name, 1); } }
  for (let k = 0; k < onces.length; k++) holds(onces[k]); onces.length = 0;
  for (const t of nowhere) if (t.sound === undefined || t.sound.source === undefined) nowhere.delete(t); else if (its(t)) holds(t);
  for (const v of byThing.values()) if (!v.keep && !v.over) quits(v, 0.25);
  alls.forEach(alled);
  led();
}finally{$run.rule=$r;$run.thing=$t}}

function writes(t) {
  const s = t.sound.source, size = t.size; let v = byThing.get(t);
  const off = t.at === undefined || (t.at.parent === null && t.at.space === 0);
  if (off) nowhere.add(t); else nowhere.delete(t);
  if (!off && size !== undefined && Math.max(size.x, size.y, size.z) >= 32) large.add(t); else large.delete(t);
  if (v === undefined || v.over) {
    const e = its(t);
    if (!e) return void unfolds(t);
    if (context.state !== "running") { again = true; return; }
    if (off) return void (unfolds(t), tends(t));
    if (space === 0 || !weight(t)) return void unfolds(t);
    if (s.from > 0) return void (unfolds(t), tends(t));
    if (topN < STEADY || topE[STEADY] > topE[STEADY - 1]) { unfolds(t); if (topN < STEADY) topE[topN++] = topE[STEADY]; owed.push(t); return; }
    folds(STEADY);
    const a = alls.get(e); if (a !== undefined) alled(a, e);
    return;
  }
  if (!its(t)) return void quits(v, 0.25);
  v = tends(t); if (!same(v, t, s)) return;
  const no = refuses(v.e, s.rate || 1, s.from, s.front, t); if (no !== "") { refused(t, no); return void quits(v, 0.25); }
  untaken.delete(t);
  if (v.front !== s.front || (v.box ? !size || v.c[6] !== size.x || v.c[7] !== size.y || v.c[8] !== size.z : size)) { v.front = s.front; v.box = !!size; v.stirred = true; v.ps = -1; }
  v.gain = v.e.gain * s.gain; v.due = DUE[0] = 0;
  if (v.kind === 0 && v.rate !== (s.rate || 1)) paces(v, s.rate || 1, 0.05);
}





const talk = new Map(), FEW = 10;
let folk = false, mixed = null, here_ = 0, counts = true;

const inPlace = (b) => !worldPosition(b, W) || W[0] !== 0;
function alone() { for (const b of $havingAt($s1, "at", "size", "player")) if (b.player !== null && inPlace(b)) return false; return true; }
function chats() {
  if (GROUPS !== mixed) { mixed = GROUPS; folk = true; }
  if (counts && talk.size !== 0) { counts = false; const all = new Set(); for (const t of $havingAt($s2, "player")) if (t.player !== null) all.add(t.player); here_ = all.size; }
  const whole = GROUPS.voice.near ?? (here_ > FEW ? 4 : 1e6);
  let none = false;
  for (const [t, c] of talk) {
    if (GROUPS.voice.placed === false) { if (c.v !== null && c.v.id === c.id) frees(c.v); c.v = null; if (c.node !== null) for (const track of c.node.mediaStream.getTracks()) track.stop(); c.node = null; continue; }
    c.node ??= context.createMediaStreamSource(t);
    if (c.body !== null && (c.body.at === undefined || c.body.player !== t.voice.player || !inPlace(c.body))) { c.body = null; folk = true; }
    if (c.body === null && folk) { const b = whose(t.voice.player); if (b !== null && b.size !== undefined && inPlace(b)) c.body = b; }
    const b = c.body, near = b !== null && worldPosition(b, W) && W[0] === space && apart(W[1], W[2], W[3]) < whole / FLOOR, on = near || (b === null && alone());
    if (c.v !== null && c.v.id !== c.id) c.v = null;
    if (c.v !== null && (!on || c.v.over || c.v.thing !== b)) { frees(c.v); c.v = null; }
    if (c.v !== null && c.v.near !== whole) { c.v.near = whole; c.v.stirred = true; acts++; }
    if (on && c.v === null) {
      const v = voice(null, 2); v.src = c.node; v.loop = true; v.near = whole;
      if (near) { rides(v, b); places(v); v.placed = true; v.skin = Math.max(0.45, Math.min(b.size.x, b.size.z) / 2 + 0.2); }
      if (begins(v, context.currentTime, 0)) { c.v = v; c.id = v.id; } else { v.src = null; frees(v); none = true; }
    }
  }
  
  folk = none;
}



const PLACED = [0, 0, 0, 0], kept = new Map();
let soft = 0, bodiedAt = -Infinity;
function keeps(t) { const b = t.physics?.body; if (b === undefined || b.fixed) return 0; const s = t.size, a = t.at; return s !== undefined && a !== undefined && a.space === space && apart(a.x, a.y, a.z) < here.radius + 2 ? 2 * BODY * (s.x * s.y + s.y * s.z + s.z * s.x) : 0; }
function body(t) { const k = keeps(t), was = kept.get(t) ?? 0; if (k !== was) { owing = true; soft = Math.max(0, soft + k - was); if (k > 0) kept.set(t, k); else kept.delete(t); } }
function bodies() {
  soft = 0; kept.clear(); bodiedAt = here.radius; owing = true; if (space === 0) return;
  for (const t of $nearAt($s3, from(PLACED), here.radius + 2, "physics/body")) { const k = keeps(t); if (k > 0) { soft += k; kept.set(t, k); } }
}

const landKeeps = (sp, x, y, z) => KEEPS[(MATTER[LAND.matter(sp, x, y, z, 0)] ?? -1) + 1];



const ALL = new Float64Array(6), AT = new Float64Array(4), OWED = new Float64Array(VOICES), lined = [], sought = (p) => p.vis < 1 && p.ways[0].n === 0 && !p.far;
let lineN = 0, beat = 0, boxedIn = -1;
function lines() {
  const k = DUE[0] !== 0 ? acts : ~beat; if (boxedIn === k) return; boxedIn = k; lineN = 0; ALL[0] = ALL[1] = ALL[2] = 1e9; ALL[3] = ALL[4] = ALL[5] = -1e9;
  for (let i = 0; i < voices.length; i++) {
    const v = voices[i]; if (v.slot === null || v.inbox || v.all !== null || v.space !== space) continue;
    const b = v.b, p = v.p, wide = sought(p) ? 3 : 0.5; let x0 = Math.min(lx, v.x), y0 = Math.min(ly, v.y), z0 = Math.min(lz, v.z), x1 = Math.max(lx, v.x), y1 = Math.max(ly, v.y), z1 = Math.max(lz, v.z);
    for (let k = 0; k < 2; k++) for (let w = p.ways[k], q = 0; q < 3 * w.n; q += 3) { const x = w.w[q], y = w.w[q + 1], z = w.w[q + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    b[0] = x0 - wide; b[1] = y0 - wide; b[2] = z0 - wide; b[3] = x1 + wide; b[4] = y1 + wide; b[5] = z1 + wide; lined[lineN++] = v;
    for (let k = 0; k < 3; k++) { if (b[k] < ALL[k]) ALL[k] = b[k]; if (b[k + 3] > ALL[k + 3]) ALL[k + 3] = b[k + 3]; }
  }
}
const inside = (b) => { const half = AT[3]; return AT[0] > b[0] - half && AT[0] < b[3] + half && AT[1] > b[1] - half && AT[1] < b[4] + half && AT[2] > b[2] - half && AT[2] < b[5] + half; };

function strikes(t) {
  const stops = physics.asks?.stops; let n = 0;
  for (let k = 0; k < lineN; k++) {
    const v = lined[k]; if (v.thing === t || !inside(v.b) || !touches(v)) continue;
    const d = apart(v.x, v.y, v.z);
    if (v.p.vis < 1 || !stops || (t && d > v.skin && stops(t, lx, ly, lz, (v.x - lx) / d, (v.y - ly) / d, (v.z - lz) / d, d - v.skin, n++ > 0) > -2)) { acts++; breaks(v.p); }
  }
}


let newsAt = 0;
function shaped(R) {
  if (R.sdfAt === undefined) return;
  if (S !== R) { S = R; shape(S); newsAt = 0; }
  const news = S.news, n = news.n, b = news.boxes;
  owing = true;
  
  let did = 0; if (n - newsAt > 64) { ages(0, 0, 0, Infinity); did++; }
  rows: for (let i = Math.max(newsAt, n - 64); i < n; i++) {
    const at = i % 64, o = at * 8, l = b[o + 7], kind = news.kinds[at], own = news.of && news.moved[at] === 1 ? news.of[at] : 0;
    if (b[o] !== space) continue;
    const x0 = b[o + 1], y0 = b[o + 2], z0 = b[o + 3], x1 = b[o + 4], y1 = b[o + 5], z1 = b[o + 6], wx = x1 - x0, wy = y1 - y0, wz = z1 - z0;
    AT[0] = (x0 + x1) / 2; AT[1] = (y0 + y1) / 2; AT[2] = (z0 + z1) / 2; AT[3] = Math.sqrt(wx * wx + wy * wy + wz * wz) / 2; ages(AT[0], AT[1], AT[2], AT[3]);
    if (x0 < lx && x1 > lx && y0 < ly && y1 > ly && z0 < lz && z1 > lz) did++;
    if (kind === 2) continue;
    lines();
    const by = x0 < lx + FAR && x1 > lx - FAR && y0 < ly + FAR && y1 > ly - FAR && z0 < lz + FAR && z1 > lz - FAR, on = lineN > 0 && inside(ALL); if (!by && !on && !posted()) continue;
    if (kind === 0) for (const t of $havingAt($s4, "at", "size", "player")) {
      const a = t.at, s = t.size, r = 2 * (S.REACH + 2) * S.CELL[l], w = Math.sqrt(s.x * s.x + s.z * s.z) + r;
      if (a.space === space && a.x > x0 && a.x < x1 && a.y > y0 && a.y < y1 && a.z > z0 && a.z < z1 && wx <= w && wy <= s.y + r && wz <= w) continue rows;
    }
    if (by) stirs();
    if (on) for (let k = 0; k < lineN; k++) { const v = lined[k]; if (v.thing !== own && (kind === 0 || v.p.vis < 1) && inside(v.b) && touches(v)) { did++; stirred(v.p); } }
    opens(x0, y0, z0, x1, y1, z1);
  }
  acts += did; newsAt = n;
}

function touches(v) {
  const p = v.p, half = AT[3], r = (half + 0.5) * (half + 0.5), ax = AT[0], ay = AT[1], az = AT[2];
  
  for (let i = -1; i < 2; i++) {
    const w = p.ways[i < 0 ? 0 : i], n = i < 0 ? 0 : w.n; if (i >= 0 && n === 0) continue;
    for (let k = 0, x = lx, y = ly, z = lz; k <= n; k++) {
      const q = 3 * k, e = k === n, tx = e ? v.x : w.w[q], ty = e ? v.y : w.w[q + 1], tz = e ? v.z : w.w[q + 2], dx = tx - x, dy = ty - y, dz = tz - z, l = dx * dx + dy * dy + dz * dz, t = l > 0 ? Math.max(0, Math.min(1, ((ax - x) * dx + (ay - y) * dy + (az - z) * dz) / l)) : 0;
      x += dx * t - ax; y += dy * t - ay; z += dz * t - az; if (x * x + y * y + z * z < r) return true; x = tx; y = ty; z = tz;
    }
  }
  return sought(p);
}


const bulk = (s) => (s !== undefined ? Math.sqrt(s.x * s.x + s.y * s.y + s.z * s.z) / 2 : 0.5);
function moved() {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s5, "size", "physics/body")) {let $g1=$run.rule=$runs($run.thing=t);body(t);;};$run.rule=$r;$run.thing=$t;
  let sp, ex, ey, ez, r, rim;
  for (const t of $changedAt($s6, CELL[0] / 2, "at", "physics/body")) {let $g2=$run.rule=$runs($run.thing=t);
    if (r === undefined) { sp = space; ex = lx; ey = ly; ez = lz; r = here.radius + 2; }
    const a = t.at; if (a.space !== sp) { if (kept.has(t)) body(t); continue; }
    const x = a.x;
    if (!t.physics.body.fixed) { const dx = x - ex, dy = a.y - ey, dz = a.z - ez; if (dx * dx + dy * dy + dz * dz < r * r !== kept.has(t)) body(t); }
    if (t.player != null) continue;
    if (rim === undefined) { lines(); rim = ALL; }
    if (!lineN) continue;
    const h = bulk(t.size);
    if (!(x > rim[0] - h && x < rim[3] + h)) continue;
    const y = a.y, z = a.z;
    if (y > rim[1] - h && y < rim[4] + h && z > rim[2] - h && z < rim[5] + h) { AT[0] = x; AT[1] = y; AT[2] = z; AT[3] = h; strikes(t); }
  };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}


let early = Object.keys(game.sounds ?? {}), earlied = 0;
function earlies() {
  while (early !== null && coming < EARLY && roomy()) {
    if (earlied >= early.length) { early = null; return; }
    const e = sound(early[earlied++], 0, false); if (e.state === 4 && e.held === null) { e.used = -earlied; fetches(e); }
  }
}
function refill() { if (early !== null && coming < EARLY && roomy()) { earlies(); if (wanted.length) pumps(); } }
function asks() {const $r=$run.rule,$t=$run.thing;try{
  const here = [];
  for (const t of $havingAt($s7, "sound/source")) {let $g3=$run.rule=$runs($run.thing=t);
    const e = its(t); if (!e) continue;
    const each = e.gain * t.sound.source.gain;
    if (nowhere.has(t)) { if (e.stream === null) sound(e.name, 1); else if (each * group(e.group).gain > 0 && !byThing.has(t)) e.audio ??= new Audio(e.stream); }
    else if (space !== 0) { louds(t, e.group); const l = LEVEL[0] * each; if (l > 0) here.push([l, e]); }
  };$run.rule=$r;$run.thing=$t;
  here.sort((a, b) => b[0] - a[0]);
  for (const [l, e] of here.slice(0, STEADY)) { sound(e.name, 1); if (e.state === 0) e.first = Math.max(e.first, 1 + Math.min(0.9, l)); }
}finally{$run.rule=$r;$run.thing=$t}}

function led() {
  const f = leads(); if (f === null || ranked < 2) return;
  for (const e of cache.values()) if (e.file === f.file && e.state === 0) return;
  yields(f.file, IN);
}

function waits(v, now = v.p.at) {
  if (v.slot === null || v.inbox || v.all !== null || v.space !== space) return -1;
  const p = v.p, nr = wholeTo(v), x = v.x - lx, y = v.y - ly, z = v.z - lz, level = v.norm * v.gain;
  if (!(2 * level * v.grp.gain * nr >= FLOOR * Math.max(nr, Math.sqrt(x * x + y * y + z * z)))) return (p.owes = false), -1;
  const step = Math.max(0.2, (Math.abs(x) + Math.abs(y) + Math.abs(z)) / 16);
  if (!(p.dirty || p.space !== space || Math.abs(lx - p.lx) + Math.abs(ly - p.ly) + Math.abs(lz - p.lz) >= step || Math.abs(v.x - p.sx) + Math.abs(v.y - p.sy) + Math.abs(v.z - p.sz) >= step)) return -1;
  const w = ((level + 1e-6) * (now - p.at)) / (1 + Math.abs(x) + Math.abs(y) + Math.abs(z)); return w > 0 ? w : 0;
}

let madeIn = null;
function resumes() {
  if (airs !== null && airs.context !== context) airs = null;
  for (const v of [...voices]) if (v.slot !== null ? slots[v.slot.k].v !== v || !v.slot.ins.includes(v.slot.inn) || v.slot.inn.sum === null : v.own?.context !== context) cedes(v);
  for (const c of talk.values()) if (c.node !== null && c.node.context !== context) c.node = null;
  taken = duckers = 0; for (const s of slots) if (s.v !== null) taken++;
  for (const name in groups) groups[name].n = 0; for (const v of voices) if (v.sounds) { $z(v.grp.n += $adds(1)); if (v.grp.by) duckers++; }
  if (airs === null) said = 1; again = freed = folk = true; madeIn = slots[0].ins[0];
}

const DUE = new Float64Array(16).fill(1, 4, 5).fill(NaN, 6, 7).fill(-1, 8);
let can = false, went = false, pending = false, chatHeard = -1, skyWas = -1, rings = 0, hitsAsked = false, echoAt = -9, frames = 0, rests = Infinity, landAt = -1, landOwes = 0, owing = true, share = 1, shareAt = 0, shareOf = 0;
on("frame", () => { const p = physics; if (p.broken.length !== 0) went = true; p.frames = (p.frames ?? 0) + 1; p.clock ??= () => performance.now(); return "tick"; });


on("end", () => { physics.frames = null; eye.ear = null; for (const h of [...held, ...voices.map((v) => v.h)]) if (h && !h.loop) h.gone = true; });
function written() {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  if (looped.size !== 0) {
    for (const t of $goneAt($s8, "sound/loop")) {let $g4=$run.rule=$runs($run.thing=t); const h = loopEnds(t); if (h !== undefined) { h.gone = true; parts(h); } };$run.rule=$r;$run.thing=$t;
    for (const t of $changedAt($s9, "sound/loop")) {let $g5=$run.rule=$runs($run.thing=t);loops(t);;};$run.rule=$r;$run.thing=$t;
    if (renamed.length + given.length !== 0) others();
  }
  
  for (const t of $changedAt($s10, "sound/hit")) {let $g6=$run.rule=$runs($run.thing=t);if (t.sound.hit) loads(t.sound.hit);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s11, "sound/source")) {let $g7=$run.rule=$runs($run.thing=t); finds(t); bare.delete(t); if (t.at === undefined) writes(t); };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s12, 2, "at", "sound/source")) {let $g8=$run.rule=$runs($run.thing=t);if (t.size === undefined) writes(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s13, 2, "at", "size", "sound/source")) {let $g9=$run.rule=$runs($run.thing=t);writes(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s14, "sound/source")) {let $g10=$run.rule=$runs($run.thing=t); const v = byThing.get(t), r = ridden.get(t); if (r) bare.set(t, r); nowhere.delete(t); large.delete(t); untaken.delete(t); unfolds(t); gave.delete(t); sounded.delete(t); if (v !== undefined) quits(v, 0.1); };$run.rule=$r;$run.thing=$t;
  
  let n = ridden.size;
  if (n > bare.size) { for (const t of $changedAt($s15, 0, "at", "sound/source")) {let $g11=$run.rule=$runs($run.thing=t); if (!n--) {$run.rule=$r=$g11;break;} rode(ridden.get(t)); };$run.rule=$r;$run.thing=$t; }
  if (n < 0) ridden.forEach(rode);
  for (const t of $changedAt($s16, 0, "at", "sound/loop")) {let $g12=$run.rule=$runs($run.thing=t);rode(ridden.get(t.sound.loop.of));;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s17, "at")) {let $g13=$run.rule=$runs($run.thing=t); lost(t); if (talk.size !== 0) folk = true; };$run.rule=$r;$run.thing=$t;
  if (fronts) { for (const t of $changedAt($s18, 0, "rotation")) { const r = ridden.get(t); if (r !== undefined) for (const v of r.of) if (v.front > 0) { v.ps = -1; acts++; } } }
  
  if (talk.size !== 0) { for (const t of $changedAt($s19, 0, "at", "player")) folk = true; }
  for (const t of $changedAt($s20, "player")) counts = folk = true; for (const t of $goneAt($s21, "player")) counts = folk = true;
  for (const t of $changedAt($s22, "voice")) {let $g14=$run.rule=$runs($run.thing=t);if (t.voice.player !== null && !talk.has(t)) { talk.set(t, { v: null, id: 0, node: null, body: null }); t.voice.gain = 1; t.voice.send = true; folk = true; };};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s23, "voice")) {let $g15=$run.rule=$runs($run.thing=t); const c = talk.get(t); talk.delete(t); folk = true; if (c !== undefined && c.v !== null && c.v.id === c.id) frees(c.v); };$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s24, "size", "camera")) looked = -1;
  for (const t of $goneAt($s25, "size")) if (t.camera !== undefined) looked = -1;
  
  for (const t of $goneAt($s26, "physics/body")) {let $g16=$run.rule=$runs($run.thing=t);
    const k = kept.get(t), s = t.size; if (k !== undefined) { owing = true; soft = Math.max(0, soft - k); kept.delete(t); }
    if (t.at !== undefined && t.at.space === space) { AT[0] = t.at.x; AT[1] = t.at.y; AT[2] = t.at.z; AT[3] = bulk(s); lines(); if (inside(ALL)) strikes(null); }
  };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$q;$run.thing=$t}}
$run.rule=2;const news = on("draw", (at) => {const $r=$run.rule,$t=$run.thing;try{
  const D = DUE, k = news?.("sound/core.js"); beat++; if (madeIn !== slots[0].ins[0]) resumes();
  
  if (!hitsAsked && physics.asked !== null) { hitsAsked = true; $later("sound/hits.js", () => import("./hits.js")); }
  D[15] = 0; if (k !== D[13]) { D[13] = k; written(); }
  if (bare.size) rove(bare, rode);
  const stood = eye.looks === looked && eye.space === eyeAt && page.head === null; $run.rule=2;if (!stood) ears();
  const sounds = context.state === "running", sp = space, eyed = sp !== 0 ? 2 : 1;;$run.rule=$r;
  if (ranked < eyed) { ranked = eyed; asks(); }
  earlies();
  if (wanted.length) pumps();
  if (!sounds) { D[6] = NaN; freed = true; return "rest"; }
  const tick = !(Math.abs(at + D[7] - D[6]) <= 0.25);
  if (tick) D[7] = (D[6] = context.currentTime) - at;
  const now = (asked.now = at + D[7]);
  
  if (!can && taken !== 0 && sp !== 0 && (can = ready())) acts++;
  const went1 = again; if (went1) scans();
  while (owed.length !== 0) { const t = owed.pop(); if (t.at !== undefined && t.sound?.source !== undefined && its(t) && tends(t) !== null) break; }
  if (freed || time.now > D[12] || (went1 && held.size !== 0)) { freed = false; tries(now); }
  if (tick) { if (folk || heard !== chatHeard || GROUPS !== mixed) { chatHeard = heard; chats(); } if (duckers > 0 || ducked) ducked = ducks(now); if (S !== null && here.whole && (Math.abs(bodiedAt - here.radius) > 0.5 || far(PLACED))) bodies(); }
  if (sp !== 0) { const R = SHAPE.sdf; if (R !== null && (R !== S || R.news.n !== newsAt)) shaped(R); if (k !== D[14]) { D[14] = k; moved(); } }
  const stamp = here.stamp;
  if (airs !== null) {
    if (D[8] !== stamp) { D[8] = stamp; rung(); rings = Math.round(16 * here.level * REVERB); }
    if (D[9] !== faced) { D[9] = faced; if (B.buffer instanceof ArrayBuffer) says(TURN, B); }
  }
  
  if (now >= rests) drifts(now);
  const all = acts !== D[10] || stamp !== D[11], busy = all || now >= D[0];
  if (all) { D[10] = acts; D[11] = stamp; }
  if (busy) { tunes(now, all); boxedIn = -1; }
  if (said !== 1) sends();
  
  if (sp !== 0 && ((all && (S !== null || taken !== 0 || LAND.depth !== null)) || went || owing)) { asked.clock ??= () => performance.now(); paced(now, busy, all); }
  if (D[15] === 0 && stood && !all && !again && !freed && !owed.length && said === 1 && acts === D[10] && now < D[0] && (sp === 0 || !owing)) return "rest";
}finally{$run.rule=$r;$run.thing=$t}}, "sound/core.js")?.news;

function drifts(now) { rests = Infinity; for (let i = 0; i < voices.length; i++) { const v = voices[i]; if (v.kind === 1 && v.state === 2) { if (now >= v.rests) steps(v, now); if (v.rests < rests) rests = v.rests; } } }
function tunes(now, all) {const $r=$run.rule,$t=$run.thing;try{
  let due = echoAt + 0.25; if (now > due) { due = Infinity; echoAt = now; echoed(); }
  DUE[0] = Infinity;
  for (let i = voices.length - 1, v; i >= 0; i--, due = v.due < due ? v.due : due) {$run.rule=$r;
    v = voices[i]; if (!all && now < v.due) continue;
    
    if (v.until !== 0 && v.dies === 0 && now >= v.until) { v.dies = now + comes(v) + v.tail; if (!all && v.due === v.until) { v.due = v.dies; continue; } }
    v.due = v.dies || v.until || Infinity;
    $run.rule=2;if (now >= v.dies && v.dies !== 0) { frees(v, now); v.due = Infinity; continue; }
    
    if (v.kind === 1) {
      if (v.loop && (v.over ? !v.on : (tune(v, now), !audible(v)))) { if (v.was !== null) follows(v, IN); continue; }
      if (v.state === 0 || now >= v.rests) steps(v, now);
      if (v.state !== 2) v.due = Math.min(v.due, v.rests); else if (v.rests < rests) rests = v.rests;
      if (!v.stepped) { if (v.state !== 2) continue; v.stepped = true; v.goes = v.e.bar > 0 ? now + v.e.bar - ((Date.now() / 1000) % v.e.bar) : now; v.tau = 0.4; v.when = now - 1; v.gs = NaN; }
    }
    if (v.was !== null) { if (now >= v.goes) follows(v); else if (v.goes < v.due) v.due = v.goes; }
    if (v.fed) v.lead = lates(apart(v.x, v.y, v.z));
    hushes(v, now);
    if (!all && waits(v) >= 0) pending = owing = true;
    if (v.bed !== null && v.bed.dies && now >= v.bed.dies) lulls(v.bed);;$run.rule=$r;
  };$run.rule=$r;
  if (due < DUE[0]) DUE[0] = due;
}finally{$run.rule=$r;$run.thing=$t}}

function paced(now, busy, all) {const $r=$run.rule,$t=$run.thing;try{
  
  for (; beat - frames > 60; frames += 60, DUE[3] = 0) { const each = DUE[3] / 60; DUE[4] = each > 1.2 * BUDGET ? Math.max(0.1, DUE[4] * 0.8) : each < 0.6 * BUDGET ? Math.min(1, DUE[4] * 1.25) : DUE[4]; }
  const t0 = asked.clock(), pace = DUE[4], lines = LINES * pace;
  if (beat - shareOf >= 60) { share = Math.min(1, (0.06 * (t0 - shareAt)) / (beat - shareOf)); shareAt = t0; shareOf = beat; }
  asked.n = 0; DUE[1] = Math.min(DUE[1] + BUDGET / 2, BUDGET); DUE[2] = Math.min(DUE[2] + BUDGET / 2, BUDGET);
  if (busy) { let boxed = null; for (const t of own) if (within(t, lx, ly, lz)) { boxed = t; break; } $run.rule=2;stands(mineOf(), boxed);;$run.rule=$r; ear(space, lx, ly, lz); }
  const opened = went;
  if (opened) { went = false; acts++; for (const v of voices) if (v.slot !== null && v.p.vis < 1) breaks(v.p); }
  const depth = LAND.depth;
  $z(asked.n += $adds(probe(Math.max(1, Math.round(Math.ceil(12 * pace) * share)), soft, depth)));
  if (depth !== null && (landOwes > 0 || landAt !== heard) && context.destination.maxChannelCount !== 0) { landAt = heard; $z(asked.n += $adds(landOwes = echoes(depth, space, lx, ly, lz, landKeeps))); }
  
  let waited = 0, t1 = asked.clock(); const placed = ROOM.skies === skyWas ? asked.n : 0; skyWas = +ROOM.skies;
  if (can && (all || pending || opened)) for (const { k, v } of slots) if ((OWED[k] = v === null ? -1 : waits(v, now)) >= 0) waited++;
  for (; waited > 0 && asked.n < lines && DUE[1] > 0; waited--) {
    let j = 0; for (let i = 1; i < VOICES; i++) if (OWED[i] > OWED[j]) j = i;
    const first = slots[j].v; OWED[j] = -1;
    first.p.want = first.norm * first.gain;
    look(first.p, space, lx, ly, lz, first.x, first.y, first.z, first.skin, first.thing); acts++;
    const t = asked.clock(); DUE[1] -= t - t1; t1 = t;
  }
  if (can && DUE[2] > 0) search(lines, t1 + DUE[2]);
  const t2 = asked.clock(); DUE[2] -= t2 - t1;
  
  if (asked.n > placed) acts++;
  owing = (pending = waited > 0) || asked.n > 0 || (S !== null && !(here.known && here.whole)) || Math.min(DUE[1], DUE[2]) < BUDGET / 2;
  DUE[3] += Math.min(1, t2 - t0);
}finally{$run.rule=$r;$run.thing=$t}};$run.rule=3;

remixes(SAID);
works({ plays, lacks: (h) => ((DUE[13] = NaN), lacks1(h)), sets, stops, comes: (h) => (h.loop ? sound(h.name).state !== 3 : held.has(h) && !lapsed(h)) });

;$run.rule=2;$module("sound/core.js",$m,{});
