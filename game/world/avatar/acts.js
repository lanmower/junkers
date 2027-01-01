import{WeakMap}from"../../../spawn/core/weak.mjs";import{changedAt as $changedAt,destroy,goneAt as $goneAt,groupOf,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt,time,watch,within as $within}from"../../../spawn/core/world.mjs";import{Worker,canvas,page}from"../../../spawn/device/device.mjs";import{hasAuthority,runs as $runs,withAuthority}from"../../../spawn/net/authority.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./acts.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("avatar/acts.js",171,0),$s1=$site("avatar/acts.js",180,1),$s2=$site("avatar/acts.js",215,2),$s3=$site("avatar/acts.js",216,3),$s4=$site("avatar/acts.js",246,4),$s5=$site("avatar/acts.js",294,5),$s6=$site("avatar/acts.js",302,6),$s7=$site("avatar/acts.js",303,7),$s8=$site("avatar/acts.js",304,8);



import { lays, motion, stop } from "../motion/motion.js";
import { bodies } from "../lib/bodies.mjs";
import { personOf, rigOf } from "./motion.js";
import * as fours from "./fours.js";
import { BONES, held, styleOf } from "./person.js";
import { bodyOf, ENDS, keysIn } from "./drawn.js";
import { read } from "./says.js";
import { feels } from "./moods.js";
import { sentence } from "../lib/sentence.mjs";
import { euler as eulerOf } from "./angles.js";

lays();

const SETS = {
  hello: [["0 right hand wide, settle, lean left a little, head tilt right a little, wave x4"], ["0 left hand hip, right hand high, settle, lean left a little, head tilt right a little, wave x4"], ["0 left hand hip fist, right hand up, settle, lean left a little, chest out a little, wave x3"]],
  cheer: [["0 crouch, hands low fist", "0.35 jump, hands up fist", "1.2 left hand guard, right hand up fist, feet wide a little, lean left a little, look up a little, pump x3, bounce"], ["0 crouch a little, hands chest fist, feet together", "0.35 jump a little, hands up open, head back a little", "1.15 hands high open, tiptoe a little, bounce x3, head tilt right a little"], ["0 crouch, right hand low fist, left hand guard, feet wide a little", "0.35 jump, right hand up fist, left hand guard", "1.2 left hand guard, right hand beside fist, feet wide a little, pump x3, look up a little"]],
  no: [["0 hands stop, lean back a little, shake head x3", "1.1 hands crossed, look away"], ["0 right hand high one a little, left hand hip, hip left a little, wag x4, shake head x3", "1.5 hands crossed, hip right a little, look away right"], ["0 hands crossed, feet wide a little, shake head slowly x2", "1.5 chest out, feet wide a little, look away a little"]],
  laugh: [["0 lean back, hands wide, head back", "0.6 double over, hands belly, heave x6", "2 right hand slap knee x3, heave x3"], ["0 right hand mouth open, left hand belly, feet together, lean ahead a little, giggle x6", "1.4 right hand chest, lean back a little, head back a little, giggle x5"], ["0 hands hip, feet wide a little, lean back, head back, heave x5", "1.5 double over a little, right hand slap knee x3, heave x3"]],
  dance: [
    ["0 two step, hands guard fist", "0.95 two step, right hand up point, left hand side fist", "1.9 kick steps, hands side fist", "2.86 kick steps, hands out fist", "3.8 step touch, right hand high open, left hand low open", "4.75 step touch, left hand high open, right hand low open", "5.7 right hand up fist, left hand side fist, feet wide a little, look up a little"],
    ["0 step touch, right hand high open, left hand hip", "0.95 step touch, left hand high open, right hand hip", "1.9 two step, hands up open", "2.86 two step, hands nape", "3.8 spin, hands out", "4.75 heel steps, hands hip", "5.7 right hand up open, left hand hip, settle"],
    ["0 two step, hands guard fist", "0.95 two step, right hand ahead fist, left hand guard fist", "1.9 running man, hands guard fist", "2.86 running man, hands side fist", "3.8 kick steps, right hand up fist, left hand side fist", "4.75 kick steps, left hand up fist, right hand side fist", "5.7 hands crossed, feet wide a little, lean back a little"],
    ["0 step touch, right hand out point, left hand guard fist", "0.95 step touch, left hand out point, right hand guard fist", "1.9 running man, hands guard fist", "2.86 running man, hands side fist", "3.8 heel steps, right hand ahead point, left hand side fist", "4.75 heel steps, left hand ahead point, right hand side fist", "5.7 hands crossed, feet wide a little"],
    ["0 two step, hands high open", "0.95 two step, hands low open", "1.9 box steps, right hand out open, left hand hip", "2.86 box steps, left hand out open, right hand hip", "3.8 two step, hands nape", "4.75 two step, hands side open", "5.7 hands hip, settle, head tilt right a little"],
    ["0 heel steps, hands side fist", "0.95 heel steps, hands flex", "1.9 box steps, right hand out point, left hand guard fist", "2.86 box steps, left hand out point, right hand guard fist", "3.8 high knees, hands guard fist", "4.75 high knees, hands low fist", "5.7 hands flex, chest out, feet wide a little"],
    ["0 heel steps, hands guard fist", "0.95 heel steps, hands out open", "1.9 box steps, hands side open", "2.86 box steps, hands high open", "3.8 spin, hands out", "4.75 high knees, hands guard fist", "5.7 hands wide open, feet wide a little"],
    ["0 grapevine, hands side open", "1.9 grapevine, right hand up open, left hand out open", "3.8 twist feet, hands guard a little", "4.75 spin, hands up open", "5.7 left hand nape, right hand hip, settle"],
    ["0 grapevine, hands guard fist", "1.9 grapevine, hands side fist", "3.8 twist feet, hands low fist", "4.75 spin, hands guard fist", "5.7 right hand up fist, left hand hip fist, feet wide a little"],
    ["0 grapevine, hands side open", "1.9 grapevine, right hand up fist, left hand side fist", "3.8 twist feet, right hand ahead fist, left hand guard fist", "4.75 twist feet, left hand ahead fist, right hand guard fist", "5.7 left hand up point, right hand side fist, lean right a little"],
    ["0 heel steps, hands hip", "0.95 heel steps, hands out open", "1.9 step touch, hands up open", "2.86 step touch, right hand ahead open, left hand hip", "3.8 two step, left hand ahead open, right hand hip", "4.75 spin, hands out", "5.7 right hand heart, left hand out open, settle"],
    ["0 step touch, right hand low fist, left hand guard fist", "0.95 step touch, left hand low fist, right hand guard fist", "1.9 kick steps, hands guard fist", "2.86 kick steps, hands out fist", "3.8 running man, hands side fist", "4.75 running man, hands guard fist", "5.7 right hand ahead point, left hand hip fist, feet wide a little"],
  ],
  bow: [["0 right hand belly, left hand behind, bow slowly", "1.5 stand"], ["0 curtsy slowly, hands low open, look down a little", "1.6 stand"], ["0 right hand chest fist, left hand behind, feet together, bow slowly, look down a little", "1.5 stand"]],
};

const BLOWS = {
  slash: [["0 right hand beside fist, twist right, lean back a little", "0.2 right hand across fist fast, twist left, lean ahead a little, lean left a little", "0.5 right hand across fist, twist left a little", "0.72 stand"], ["0 right hand beside fist, twist right a little, lean back a little", "0.2 right hand across fist fast, twist left, lean ahead a little", "0.5 right hand across fist, twist left a little", "0.72 stand"], ["0 right hand beside fist, twist right, lean back", "0.22 right hand across fist fast, twist left, lean ahead, lean left a little", "0.54 right hand across fist, twist left a little", "0.78 stand"]],
  chop: [["0 right hand up fist, lean back a little, look up a little", "0.22 right hand ahead fist fast, bow a little", "0.42 right hand low fist, bow a little, lean ahead a little", "0.7 stand"], ["0 right hand up fist, lean back a little", "0.22 right hand ahead fist fast, bow a little", "0.42 right hand low fist, bow a little", "0.7 stand"], ["0 right hand up fist, lean back, look up a little", "0.24 right hand ahead fist fast, bow", "0.46 right hand low fist, bow", "0.76 stand"]],
  stab: [["0 right hand side fist, twist right, lean back a little", "0.16 right hand ahead fist fast, twist left, lean ahead", "0.45 right hand guard fist, twist left a little", "0.65 stand"], ["0 right hand side fist, twist right a little, lean back a little", "0.16 right hand ahead fist fast, twist left, lean ahead a little", "0.45 right hand guard fist", "0.65 stand"], ["0 right hand side fist, twist right, lean back", "0.18 right hand ahead fist fast, twist left, lean ahead", "0.48 right hand guard fist, twist left a little", "0.7 stand"]],
  block: [["0 right hand high fist fast, left hand guard fist, lean back a little, head down a little", "0.7 stand"], ["0 right hand high fist fast, left hand guard fist, lean back a little, head down a little, twist left a little", "0.7 stand"], ["0 right hand high fist fast, left hand guard fist, lean back a little, head down a little, twist right a little", "0.7 stand"]],
  dodge: [["0 hunch fast, lean left a lot, twist left a little, hands guard fist, head down a little", "0.45 stand"], ["0 hunch fast, lean left a lot, twist left, hands guard fist, head tilt left a little", "0.45 stand"], ["0 hunch fast, lean left a lot, twist left a little, hands guard fist, head down", "0.5 stand"]],
  hit: [["0 lean back fast, head back, twist right a little, hands low open", "0.28 hunch, look down a little, hands guard", "0.7 stand"], ["0 lean back fast, head back, twist right, hands low open", "0.28 hunch, look down a little, hands guard", "0.7 stand"], ["0 lean back fast, head back a little, twist right a little, hands low fist", "0.28 hunch a little, look down a little, hands guard fist", "0.7 stand"]],
  throw: [["0 right hand beside fist, twist right a lot, lean back, left hand ahead open", "0.25 right hand reach open fast, left hand low, twist left, lean ahead", "0.6 right hand low open, twist left a little", "0.8 stand"], ["0 right hand beside fist, twist right, lean back a little, left hand ahead open", "0.25 right hand reach open fast, left hand low, twist left, lean ahead a little", "0.6 right hand low open", "0.8 stand"], ["0 right hand beside fist, twist right a lot, lean back, left hand ahead open", "0.27 right hand reach open fast, left hand low, twist left, lean ahead", "0.62 right hand low open, twist left a little", "0.84 stand"]],
}

const LEGS = 1, TRUNK = 2, HEADS = 4, ARM = { left: 8, right: 16 }, ARMS = 24, WHOLE = 31, SHIFT = 32, OF = { nod: HEADS, turn: HEADS, tip: HEADS, bow: TRUNK, twist: TRUNK, side: TRUNK, shrug: TRUNK, hx: SHIFT, hz: SHIFT, hroll: SHIFT, hpitch: SHIFT, hyaw: SHIFT }, TO = { nod: HEADS, no: HEADS, headroll: HEADS };

const keysOf = (beats) => {
  let k = 0; const arms = (list) => list.reduce((is, s) => is | ARM[s], 0);
  for (const b of beats) { k |= arms(Object.keys(b.hands)) | arms(Object.keys(b.grips)); for (const c of Object.keys(b.set)) k |= OF[c] ?? LEGS; for (const o of b.osc) k |= o.hands !== undefined ? arms(o.hands) : TO[o.kind] ?? LEGS; if (b.settle || b.sink) k |= SHIFT | TRUNK; if (b.leap || b.spin || b.flip || b.fall || b.go || Object.keys(b.feet.left).length + Object.keys(b.feet.right).length > 0) k |= LEGS; }
  return (k === 0 && !beats.some((b) => b.sits)) || k & LEGS ? WHOLE : k;
};
const ACTS = new Map([...Object.entries(SETS).map(([name, lines]) => [name, { name, lines, s: [] }]), ["sit", { name: "sit", s: Infinity }],  ...Object.entries(BLOWS).map(([name, lines]) => [name, { name, lines, s: [], wields: true }])]), SIT = ACTS.get("sit"), WAS = [...ACTS.keys()], NAMES = [...WAS, "stand"];


const OWN = 64, own = new Map();
function actOf(words) { const w = String(words ?? "").toLowerCase().trim(); let a = ACTS.get(w) ?? own.get(w); if (a !== undefined || w === "") return a; const lines = w.split("|"), said = read(lines); a = { name: w, lines: [lines, lines, lines], s: [], own: true, unread: said.unread ?? [], idle: said.beats.every((b) => !(Object.keys(b.hands).length + Object.keys(b.grips).length + Object.keys(b.set).length + Object.keys(b.feet.left).length + Object.keys(b.feet.right).length + b.osc.length) && !(b.leap || b.spin || b.flip || b.fall || b.go || b.sink || b.sits || b.rest || b.freeze)), told: false }; if (own.size >= OWN) own.delete(own.keys().next().value); own.set(w, a); return a; }

const unread = (a) => sentence("act-unread", new Error(`act: ${a.unread.map((p) => JSON.stringify(String(p).trim())).join(", ")} ${a.unread.length > 1 ? "are no phrases" : "is no phrase"} lib/avatar/says.js reads${a.idle ? ", and these words say nothing it does: nobody acts" : ": the rest of the words are done"}. Its head lists the phrases`));

const saidBy = (A) => A.words || WAS[A.n], sat = (A) => saidBy(A) === "sit";

const BARE = /\b(?:hips?|chest|belly|bust|seat|rump|bottom|butt|thrusts?|shimm(?:y|ies)|grinds?|twerks?|jiggles?|wobbles?)\b/;

const theirs = new WeakMap();
function of(t) {
  const who = personOf(t); if (who === undefined) return null; let x = theirs.get(who); if (x !== undefined) return x;
  
  
  if (who.key !== undefined) {
    const s = slots.find((s) => s.x?.who.key === who.key && s.x.who.who.brim === who.who.brim && s.x.who.body.rig === who.body.rig);
    if (s) { theirs.set(who, s.x); return s.x; }
  }
  const P = who.P, w = bodyOf(P, who.who), style = styleOf(P);
  x = { who, w, plan: P.body.plan ?? null, set: [2, 0, 1][1 + style[0]], own: (7 * style[2]) % 1, held: !!held(P) };
  theirs.set(who, x); return x;
}

const nth = (a, x) => (x?.set ?? 0) + 3 * Math.floor(((x?.own ?? 0) * a.lines.length) / 3);

const boned = (t) => !!t && $within("avatar" , t);

const other = (t) => bodies.acts?.(t) ?? null, SEATS = ["sit", "stand"];
export const acts = (t) => { if (!boned(t)) return []; const o = of(t) === null ? other(t) : null; return o !== null ? [...Object.keys(o), ...SEATS] : [...NAMES]; };





const slots = [], RUN = crypto.getRandomValues(new Uint32Array(1))[0] * 2 ** 20; let named = 0, drawer = null, bell = 0;
const TURNS = BONES.map((_, b) => b).filter((b) => b !== 0 && b !== 18 && b !== 19), WIDE = TURNS.length * 3 + 16;


const OTHER = { left: "right", right: "left" }, mirrored = (lines) => lines.map((s) => s.replace(/\b(left|right)\b/g, (w) => OTHER[w]));
function slotOf(x, a, low) {
  for (const s of slots) if (s.x === x && s.a === a && s.low === low) return s;
  let s = null; for (const c of slots) if (c.on.size === 0 && c.baked && time.now >= c.rest && (s === null || c.rest < s.rest) && !(c.kept && slots.some((o) => o.on.size > 0 && o.x === c.x && o.a === c.a))) s = c;
  if (s === null) slots.push((s = { n: named++, id: 0, rest: 0, on: new Map() }));
  
  
  if (a === null) {
    s.id = motion(rigOf(x.plan), "sits " + s.n, 1, (p, _, b) => fours.sits(p, x.who.who.sk, 0.5 * b, eulerOf), { loop: true, keys: 1, blends: 2, lib: true });
    Object.assign(s, { x, a, low, baked: true, kept: false }); return s;
  }
  const h = x.w.frees ? x.w.holds : [], big = x.w.big ?? []; let lines = a.own && x.held ? a.lines[nth(a, x)].map((l) => { const m = /^\s*\d*\.?\d+\s*s?\b[:,]?\s*/.exec(l), at = m ? m[0] : ""; return at + l.slice(at.length).split(/[,;+]| then | and /).filter((p) => /\bhands?\b/.test(p) || !BARE.test(p)).join(", "); }) : a.lines[nth(a, x)], k = keysOf(read(lines).beats);
  
  if (a.wields && (big[1] === 2 || (x.w.holds?.[0] && !x.w.holds[1]))) k = keysOf(read((lines = mirrored(lines))).beats);
  
  const waves = read(lines).beats.flatMap((b) => b.osc.flatMap((o) => (o.kind === "wave" ? o.hands : []))).reduce((is, s) => is | ARM[s], 0) || (a.own || a.wields ? 0 : k & ARMS), one = waves === ARM.left ? 0 : 1;
  if (!(waves & ARM.left) !== !(waves & ARM.right) && h[one] && !h[1 - one]) { k = keysOf(read((lines = mirrored(lines))).beats); if (k !== WHOLE) k &= one ? ~ARM.right : ~ARM.left; }
  const light = !(k & LEGS) && k & SHIFT ? !low : false; k = light ? k | LEGS : k;
  k = [ARM.left, ARM.right].reduce((is, arm, e) => ((big[e] === 2 ? (k & ARMS) === ARMS : h[e] && big[e] && !a.own && !a.wields) ? is & ~arm : is), k);
  const keys = x.plan ? WHOLE : k & (low ? WHOLE & ~LEGS : WHOLE), turns = turned(keys, x.w.holds); Object.assign(s, { x, a, low, light, keys, turns, baked: false, kept: false });
  s.job = [RUN + slots.indexOf(s), x.who.P, x.who.who, lines, a.name === "dance", keys, turns, TURNS, WIDE]; draws1(s); return s;
}

const awaited = []; function draws1(s) { clearTimeout(bell); awaited.push(s); if (drawer === null) (drawer = new Worker("avatar/keys.js", { apart: true })).onmessage = bakes; drawer.postMessage(s.job); }
function bakes({ data: [i, R, seconds, first] }) {
  const s = slots[i - RUN]; if (s === undefined) return; const { low, keys, turns: T } = s; s.baked = true; s.job = null; for (const c of awaited.splice(0, awaited.indexOf(s) + 1)) if (c !== s) draws1(c); s.first = first ?? 0; if (slots.every((c) => c.baked)) clearTimeout(bell), bell = setTimeout(() => { drawer?.terminate(); drawer = null; }, 1e4); if (s.on.size === 0 && !s.kept) return void (s.x = s.a = null);
  const keys1 = keysIn(seconds), plan = s.x.plan, chain = plan && s.x.who.who.sk.stance.spec.chain;  s.id = motion(rigOf(plan), "does" + s.n, seconds, (p, t) => (plan ? fours.keyed : keyed)(p, R, Math.round(t * keys1) * WIDE, plan ? low : T, plan ? chain : keys), { loop: false, keys: keys1, lib: true });
}

const right = (b) => (b < 30 ? b > 24 : b > 39), PART = TURNS.map((b) => (b === 1 || (b > 11 && b < 18) ? LEGS : b < 4 ? TRUNK : b < 6 ? HEADS : (b < 12 ? b > 8 : right(b)) ? ARM.right : ARM.left));

const turned = (keys, holds) => TURNS.flatMap((b, i) => (keys & PART[i] && (b < 20 || !holds[+right(b)]) ? [i] : []));
function keyed(p, R, o, T, keys) {
  for (let n = 0; n < T.length; n++) { const i = o + 3 * T[n]; p.turn(BONES[TURNS[T[n]]], R[i], R[i + 1], R[i + 2]); } o += WIDE - 16;
  if (keys & (TRUNK | ARM.left)) p.move("leftUpperArm", R[o + 3], R[o + 4], R[o + 5]); if (keys & (TRUNK | ARM.right)) p.move("rightUpperArm", R[o + 6], R[o + 7], R[o + 8]); if (!(keys & LEGS)) return;
  p.move("hips", R[o], R[o + 1], R[o + 2]); p.ik("leftFoot", R[o + 9], R[o + 10] - 0.5, R[o + 11]); p.ik("rightFoot", R[o + 12], R[o + 13] - 0.5, R[o + 14]); p.scale("hips", 1 / Math.sqrt(R[o + 15]), R[o + 15]);
}

const doing = new Map(), all = [];
bodies.does = (t) => {const $r=$run.rule,$t=$run.thing;try{ const d = doing.get(t); $run.rule=2;return (d !== undefined && !over(d) ? d : unshown(t))?.a.name ?? (bodies.sits(t) ? "sit" : null); }finally{$run.rule=$r;$run.thing=$t}};

$run.rule=2;canvas.pending(() => all.some((d) => d.on !== 2));



const ahead = (d) => (d.led ? d.s.first ?? 0 : 0), way = (d) => d.slow || ahead(d) || 0.18;
function begins(t, x, a, since, low = bodies.sits(t), slow = 0) {
  const had = doing.get(t), again = had !== undefined && had.a === a && had.since === since, base = again || had?.on !== 2 ? had?.under : had, led = again ? had.led === true : base !== undefined && !over(base);
  const s = slotOf(x, a, low), d = { t, s, a, since, on: 0, x: t.at.x, z: t.at.z, led, under: led ? base : undefined, seats: seatsOf(a, x), slow }; ends(t, slow || (led && !again ? way(d) + 0.2 : 0.2)); s.on.set(t, since); doing.set(t, d); all.push(d); feels(t, a, nth(a, x), since); bodies.lain?.wake?.(); if (s.keys & LEGS || d.seats.length) rouses(t); if (s.light) slotOf(x, a, true).kept = true; }
function releases(t, s, fade) { s.on.delete(t); s.rest = Math.max(s.rest, time.now + fade); }
function ends(t, fade) { const d = doing.get(t), i = all.indexOf(d); if (d === undefined) return; doing.delete(t); feels(t, null); if (i >= 0) all.splice(i, 1); releases(t, d.s, fade); if (t.motion?.body !== undefined && (d.on === 1 || (fade > 0 && d.on === 2 && !over(d)))) stop(t, d.s.id, d.on === 1 ? 0 : fade); }
const lasts = (a, x) => { const n = nth(a, x); return (a.s[n] ??= read(a.lines[n]).beats.reduce((s, b) => s + b.s, ENDS)); };

const seatsOf = (a, x) => { const n = nth(a, x); return ((a.seats ??= [])[n] ??= read(a.lines[n]).beats.reduce(([l, at], b) => { if (b.sits) { if (l.at(-1)?.[1] === at) l.at(-1)[1] += b.s; else l.push([at, at + b.s]); } return [l, at + b.s]; }, [[], 0]).reduce((l, all) => { if (l.at(-1)?.[1] === all) l.at(-1)[1] += ENDS; return l; })); };





const sitting = new Map(), up = new Map(), SOON = 0.3, LOWER = 0x3f003, TURN = 3.5; let seat = null;

const puts = (t) => { const x = of(t); return x === null ? other(t) !== null : x.plan !== null; }, rose = (t) => (!puts(t) && t.avatar?.aft > 0 ? 1.1 : 0.4);;$run.rule=3;

$later("avatar/sits.js", () => Promise.all([import("./sits.js"), import("./act.js")]).then((m) => m[0])).then((m) => { seat = m; });


const stirred = new Set(), asked = new Set(), over = (d) => d.on !== 1 && time.now > d.since + lasts(d.a, d.s.x) + 0.1, moved = (a, s, turn) => s.d || s.owed || Math.abs(a.x - s.x) + Math.abs(a.y - s.y) + Math.abs(a.z - s.z) >= 0.02 || Math.abs(turn - s.turn) >= 0.1;
const rouses = (t) => { stirred.add(t); bodies.heard?.wake?.(); }, lined = (t, ended, s = sitting.get(t), a = t.at) => !ended && s && (s.ride || !bodies.moves?.(t)) && a?.parent === s.ride && !moved(a, s, t.rotation?.y) && t.motion?.body?.keeps === LOWER ? watch(t, lined) : (asked.delete(t), rouses(t));
bodies.sat = (t) => { const s = sitting.get(t); return s?.rising ? undefined : s; }; bodies.sits = (t) => bodies.sat(t) !== undefined; bodies.soles = (t) => (t.avatar?.sit?.x === 1 ? t.avatar.sit.z : 0);


const made = (t, since, here) => { const m = bodies.moves?.(t); rouses(t); return { t, since, here, wx: m?.x ?? 0, wz: m?.z ?? 0, ride: t.at?.parent ?? null, by: null, g: null, l: new Float64Array(4), f: new Float64Array(4), ax: NaN, az: NaN, x: 0, y: 0, z: 0, turn: 0, d: 2, owed: false, to: 0, asis: false, put: false, from: undefined, set due(v) { if (v) { this.d = 2; rouses(t); } }, set stirs(v) { if (v) { this.d ||= 1; rouses(t); } }, open: false, on: new Set(), lay: new Map(), waits: [], asks: null, goes: null, rides: null }; };
const KIND = "seat owner"; let kind = "";
function renews() {const $r=$run.rule,$t=$run.thing;try{ const first = !kind; kind = KIND; asked.clear(); for (const [t, s] of sitting) { seat?.ends(s); unseats(t, s, 0); sitting.set(t, Object.assign(made(t, s.since, s.here ?? false), { words: s.words, asis: s.words === true, rising: s.rising })); } for (const t of doing.keys()) rouses(t); for (const o of $havingAt($s0, "avatar/act")) {let $g0=$run.rule=$runs($run.thing=o);if (first || (o.avatar.act?.body && sat(o.avatar.act))) hears(o);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}
function sits(t, since, here) { const was = sitting.get(t); if (was !== undefined) { was.here &&= here; was.words = false; return; } if (t.at === undefined) return; sitting.set(t, made(t, since, here)); const d = doing.get(t); if (d !== undefined && !d.s.x.plan && d.s.keys & LEGS && !over(d)) begins(t, d.s.x, d.a, d.since, true, d.seats?.length ? 0.6 : 0); }
function unseats(t, s, fade) {
  if (s.slot) { releases(t, s.slot, fade); s.slot = undefined; }
  if (s.pose !== undefined && t.motion?.body !== undefined) stop(t, s.pose, fade);
  s.pose = undefined;
}
function leaves(t) { const s = sitting.get(t); if (s === undefined) return false; sitting.delete(t); seat?.ends(s); unseats(t, s, 0.3); up.set(t, time.now + rose(t)); bodies.lain?.wake?.(); return true; }
function stands(t) { if (!leaves(t)) return; const s = t.avatar?.sit; if (s !== undefined && s.x !== 0) s.x = 0; bodies.chaired?.(t); }
function rises(t) {const $r=$run.rule,$t=$run.thing;try{ const words = sitting.get(t)?.words; if (words) ends(t, 0.25); stands(t); for (const o of $havingAt($s1, "avatar/act")) {let $g1=$run.rule=$runs($run.thing=o);if (o.avatar.act?.body === t && (words || sat(o.avatar.act)) && (o["motion/here"] || hasAuthority(t))) destroy(o);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}

function seated(t) {
  const d = doing.get(t), s = sitting.get(t), at = time.now - d?.since, on = d?.seats?.some(([from, to]) => at >= from && at < to) === true;
  if (on && s === undefined) { sits(t, time.now, false); const now = sitting.get(t), e = doing.get(t); if (now !== undefined) { now.words = now.asis = true; if (e.s.x.plan && !e.s.low) begins(t, e.s.x, e.a, e.since); } }
  else if (!on && s?.words) { stands(t); if (d?.s.low && !over(d)) begins(t, d.s.x, d.a, d.since, false, rose(t)); }
  return at < (d?.seats?.at(-1)?.[1] ?? 0);
}

export const turns = (s, to) => { s.to = to; s.tick = undefined; s.stirs = true; };
function seats(t, s) {
  const a = t.at, turn = t.rotation?.y ?? 0; if (a === undefined || !boned(t)) return; const m = bodies.moves?.(t), leads = s.here || hasAuthority(t), soon = time.now - s.since < SOON;
  if (a.parent !== s.ride) { if (a.parent === null && leads) return rises(t); s.ride = a.parent; s.ax = NaN; s.d = 2; }
  
  if (t.avatar.sit.x === 1) {
    const x = personOf(t)?.P.body.plan ? of(t) : null;
    if (x === null) { if (s.pose !== undefined) unseats(t, s, 0.2); bodies.keeps?.(t, LOWER); }
    else if (t.size !== undefined && t.motion?.body !== undefined) {
      const high = Math.min(1, Math.max(0, t.avatar.sit.y / t.size.y / 0.5));
      if (s.slot?.x !== x || !(Math.abs(s.high - high) < 0.02)) {
        unseats(t, s, 0.2); s.high = high;
        const slot = s.slot = slotOf(x, null); slot.on.set(t, s.since);
        s.pose = slot.id; bodies.lone(t, s.pose, { fade: 0.3, blend: high });
      }
    }
  }
  if (m !== undefined && s.ride === null) { if (soon || (m.x === 0 && m.z === 0)) { s.wx = m.x; s.wz = m.z; } if (leads && !soon && (m.y > 0 || Math.hypot(m.x - s.wx, m.z - s.wz) > 0.7 * Math.hypot(s.wx, s.wz))) return rises(t); }
  
  if (s.to) { const now = time.now, dt = now - (s.tick ?? now); s.tick = now; if (now - (s.from ??= now) > (2 * Math.PI) / TURN || t.rotation === undefined) { s.to = 0; s.asis = true; s.d = 2; } else if (!leads) { if (Math.abs(turn - s.turn) >= 0.1) { s.to = 0; s.d = 2; } else { rouses(t); return; } } else { const by = Math.sign(s.to) * Math.min(Math.abs(s.to), TURN * dt); $z(t.rotation.y += $adds(by)); $z(s.to -= $adds(by)); if (s.to === 0) { s.from = undefined; s.d = 2; } else { s.d ||= 1; rouses(t); return; } } }
  if (seat === null || !(moved(a, s, turn) || seat.comes(s))) return;
  if (seat.gone(s, soon) && leads && m === undefined) return rises(t);
  
  const due = s.d > 1 || s.owed || seat.comes(s) || !seat.holds(s); s.d = 0; s.x = a.x; s.y = a.y; s.z = a.z; s.turn = turn; if (due) { s.owed = true; s.put = puts(t); seat.finds(t, s); s.owed = false; }
}

const says = (t, o, own = false) => withAuthority([t], (b) => own || hasAuthority(b)).forEach(() => $spawnAt($s2, o));
const looped = (t, n, since) => { for (const o of $havingAt($s3, "avatar/act")) { const A = o.avatar.act; if (A?.body === t && A.n === n && Math.abs(A.since - since) < 0.01) return true; } return false; };

const whose = (t, mine) => (mine ? { "motion/here": true } : { heldWith: t });


export function act(t, words, { here = false, start = time.now } = {}) {const $r=$run.rule,$t=$run.thing;try{
  if (!boned(t)) return 0; const x = of(t), word = String(words).toLowerCase().trim(); const o = x === null && !SEATS.includes(word) ? other(t) : null; if (o !== null) return Object.hasOwn(o, word) ? o[word](start) : 0;
  
  
  const sittingNow = sitting.get(t);
  if (word === "stand") {
    if (!sittingNow || sittingNow.rising) return 0;
    if (sittingNow.words) rises(t);
    else { sittingNow.rising = true; rouses(t); }
    return rose(t);
  }
  const a = actOf(word), tells = a?.own === true && a.unread.length !== 0 && !a.told;
  
  if (tells) a.told = true;
  if (a === undefined || a.idle) { if (tells) throw unread(a); return 0; }
  
  page.used?.(NAMES.includes(word) ? "act_name" : "act_words");
  const mine = here || groupOf(t) === 0;
  
  if (sittingNow?.rising) {
    const s = sittingNow;
    if (word === "sit" && mine === s.here && t.at?.parent === s.ride && !moved(t.at, s, t.rotation?.y ?? 0)) s.rising = false;
    else rises(t);
  }
  if (word === "sit") { if (!sitting.has(t) || sitting.get(t).words) { sits(t, start, mine); says(t, { "avatar/act": { body: t, n: WAS.indexOf("sit"), since: start }, ...whose(t, mine) }); } return a.s; }
  for (const o of $havingAt($s4, "avatar/act")) {let $g2=$run.rule=$runs($run.thing=o);if (o.avatar.act?.body === t && !sat(o.avatar.act) && (!here || o["motion/here"])) destroy(o);;};$run.rule=$r;$run.thing=$t;
  
  const n = a.own ? 65535 : WAS.indexOf(a.name), own = mine || !hasAuthority(t);
  says(t, { "avatar/act": a.own ? { body: t, n, since: start, words: a.name } : { body: t, n, since: start }, ...whose(t, own), ends: start + lasts(a, x) + 0.3 }, own);
  if (looped(t, n, start)) { if (x === null) later(t, a, start); else begins(t, x, a, start); } if (tells) throw unread(a); return lasts(a, x);
}finally{$run.rule=$r;$run.thing=$t}}

const said = new Map(), spoken = new Map(), hears = (o) => {
  const A = o.avatar.act, t = A?.body, a = boned(t) ? actOf(saidBy(A)) : undefined; if (a === undefined || a.idle) return;
  
  if (a === SIT) {
    const here = o["motion/here"] === true && bodies.still === null;
    said.set(o, t); sits(t, A.since, here);
    const s = sitting.get(t);
    if (s) {
      if (s.claim === null) { s.here = here; s.since = A.since; s.ax = NaN; }
      s.claim = o;
    }
    return;
  }
  const d = doing.get(t), x = of(t); if (seatsOf(a, x).length) spoken.set(o, [t, a]); if (time.now - A.since >= lasts(a, x) || (d?.a === a && Math.abs(d.since - A.since) < 0.5)) return; if (x === null) later(t, a, A.since); else begins(t, x, a, A.since);
};

const waits = new Map(), later = (t, a, since) => waits.set(t, { a, since, x: t.at?.x, z: t.at?.z });

const blank = () => canvas.getContext === undefined;
const unshown = (t) => {const $r=$run.rule,$t=$run.thing;try{ const w = blank() ? waits.get(t) : undefined; $run.rule=2;return w !== undefined && time.now - w.since <= lasts(w.a, null) && (!(keysOf(read(w.a.lines[0]).beats) & LEGS) || Math.abs(t.at?.x - w.x) + Math.abs(t.at?.z - w.z) <= 0.15) ? w : undefined; }finally{$run.rule=$r;$run.thing=$t}};
bodies.stood = (t) => {const $r=$run.rule,$t=$run.thing;try{
  if (sitting.size && personOf(t)?.P.body.plan) seat?.rouse(t, bodies.sat); 
  const w = waits.get(t), d = doing.get(t), x = w ?? d ? of(t) : null; waits.delete(t); if (x === null) return;
  if (w !== undefined) {
    const late = time.now - w.since >= lasts(w.a, x);
    $run.rule=2;if (!late || !blank()) begins(t, x, w.a, late ? time.now : w.since);;$run.rule=$r;
  } else if (x !== d.s.x) { if (over(d)) ends(t, 0); else begins(t, x, d.a, d.since); }
}finally{$run.rule=$r;$run.thing=$t}};


const heard = (behind) => {const $r=$run.rule,$t=$run.thing;try{
  if (behind === true) {
    for (const t of [...doing.keys()]) ends(t, 0);
    for (const t of [...sitting.keys()]) leaves(t);
    
    
    for (const s of slots) s.rest = 0;
    for (const t of up.keys()) bodies.keeps?.(t, 0);
    up.clear(); waits.clear(); said.clear(); kind = "";
  }
  if (kind !== KIND) renews();
  for (const o of $goneAt($s5, "avatar/act")) {let $g3=$run.rule=$runs($run.thing=o);
    const t = said.get(o);
    if (t !== undefined) {
      said.delete(o); const s = sitting.get(t);
      
      if (s?.claim === o) { s.claim = null; rouses(t); }
    }
    
    const [w, a] = spoken.get(o) ?? []; if (w === undefined) continue; spoken.delete(o); if (doing.get(w)?.a === a && ![...$havingAt($s6, "avatar/act")].some((p) => p.avatar.act?.body === w && actOf(saidBy(p.avatar.act)) === a)) ends(w, 0.25); rouses(w); };$run.rule=$r;$run.thing=$t;
  for (const o of $changedAt($s7, "avatar/act")) {let $g4=$run.rule=$runs($run.thing=o);hears(o);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s8, "avatar")) {let $g5=$run.rule=$runs($run.thing=t); ends(t, 0); waits.delete(t); if (leaves(t)) for (const [o, of] of said) if (of === t && (o["motion/here"] || hasAuthority(o))) destroy(o); };$run.rule=$r;$run.thing=$t;
  for (const t of stirred) {
    const pending = sitting.get(t);
    if (pending?.rising) rises(t);
    else if (pending?.claim === null) stands(t);
    const goes = seated(t), s = sitting.get(t), w = asked.has(t); let d = w ? undefined : doing.get(t);
    
    if (d !== undefined) { const a = t.at; if (!a || over(d)) d = ends(t, 0); else if (!(d.s.keys & LEGS)) d = undefined; else if (s === undefined && Math.abs(a.x - d.x) + Math.abs(a.z - d.z) > (d.s.light && t["skeleton/still"] === false ? 0.01 : 0.15)) d = d.s.light ? begins(t, d.s.x, d.a, d.since, true) : ends(t, 0.25); }
    if (!w && (s ?? d) !== undefined) { asked.add(t); watch(t, lined); }
    if (s === undefined) { if (!goes) stirred.delete(t); continue; } if (!w || s.d || s.owed || seat?.comes(s)) seats(t, s); if (!(goes || s.words || s.d || !s.asks || s.waits.length)) stirred.delete(t);
  }
  if (!stirred.size) return ear.wake && "loop";
}finally{$run.rule=$r;$run.thing=$t}}, ear = ((bodies.lain = on("frame", () => {
  if (kind !== KIND) renews();
  for (const [t, at] of up) if (time.now > at || sitting.has(t)) { up.delete(t); if (!sitting.has(t)) bodies.keeps?.(t, 0); }
  lies(); if (!(up.size + all.length)) return ear.wake && "loop";
})), bodies.heard = on("tick", heard));
bodies.still?.push(heard);

const lies = () => {const $r=$run.rule,$t=$run.thing;try{
  for (let i = all.length - 1; i >= 0; i--) {$run.rule=$r;
    const d = all[i], t = d.t; $run.rule=2;d.from ??= time.now;;$run.rule=$r;
    if (!boned(t) || t.motion?.body === undefined || over(d)) { ends(t, 0); continue; }
    
    
    $run.rule=2;const is = (blank() || lays() || bodies.still !== null || bodies.unposed(t) > 0) ? 2 : 1;
    if (d.on < is && d.s.baked) {
      
      if (d.on === 1) { stop(t, d.s.id, 0); if (time.now - d.from > way(d)) d.since = d.from = time.now; }
      d.on = is; bodies.lone(t, d.s.id, is === 2 ? { fade: Math.max(0, way(d) + d.from - time.now), out: 0.35, start: d.since - ahead(d) } : { fade: 0, rate: 0, weight: 0 });
    }
    if (d.on === 2) all.splice(i, 1);;$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};
bodies.still?.push(lies);

;$run.rule=2;$module("avatar/acts.js",$m,{});
