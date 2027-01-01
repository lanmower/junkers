import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,worldPosition}from"../../../spawn/core/world.mjs";import{parts}from"../../../spawn/draw/gpu.mjs";import{me}from"../../../spawn/net/players.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./motion.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("avatar/motion.js",85,0),$s1=$site("avatar/motion.js",193,1),$s2=$site("avatar/motion.js",199,2),$s3=$site("avatar/motion.js",205,3),$s4=$site("avatar/motion.js",207,4),$s5=$site("avatar/motion.js",209,5),$s6=$site("avatar/motion.js",215,6),$s7=$site("avatar/motion.js",216,7);




import { rig, rigAt, fit, fit1, hangsOf, reseats, stirs, strays, unfit } from "../motion/motion.js";
import { bodies } from "../lib/bodies.mjs";
import { own } from "../physics/share.js";
import { BI, BONES, HANGS, HANDS, J0, TALL, bodyOf, skeleton } from "./person.js";
import { FAT } from "./fingers.js";
import { takesHand } from "./hand.js";
import { toeOf } from "./plans.js";
import { CHAINS, RIGGED, SOFTS, boxed, softJoint, SOFTROWS } from "./soft.js";
import * as rigged from "./rigged.js";
import { HALF, hangsOn } from "./halves.js";
import { TOES, footOf, toesAt } from "./toes.js";


const PLANTS = 6;


export const KEPT = 53 + 4 + 7 * HANDS + SOFTROWS + PLANTS, LIVES = 32, PASS = 2;

export const AT = { said: 2 + 2 * RIGGED + 8, own: KEPT - 4 - 7 * HANDS - SOFTROWS - PLANTS, soft: 4 * HANDS + 4, hung: rigged.HUNG ?? 12, laid: 4 * HANDS + 4 + SOFTROWS, plants: KEPT - PLANTS };
const bones = {};
BONES.forEach((n, i) => { bones[n] = { parent: i === 0 ? undefined : BONES[HANGS[i]], at: boxed(J0[i], 0, [0, 0, 0], 0) }; });

bones.spine.swing = 0.5; bones.chest.swing = 0.35;

for (const s of SOFTS) bones[s.name] = { parent: BONES[s.on], at: boxed(softJoint(skeleton(), s), 0, [0, 0, 0], 0) };

const rootOf = (c) => HALF.find((h) => h.bone === c)?.of ?? hangsOn(c);

for (let c = CHAINS; c < RIGGED; c++) {
  const on = hangsOn(c), at = footOf(c) < c ? toesAt((i) => J0[i], c - TOES) : c >= rigged.THIGHS ? rigged.thighAt((i) => J0[i], c - rigged.THIGHS) : J0[rootOf(c)];
  bones["chain" + c] = { parent: BONES[on], at: boxed(at, 0, [0, 0, 0], 0) };
}

const roles = { Hips: "hips", Spine: "spine", Spine3: "chest", Neck: "neck", Head: "head" };
for (const [S, s] of [["Left", "left"], ["Right", "right"]]) { Object.assign(roles, { [S + "Arm"]: s + "UpperArm", [S + "ForeArm"]: s + "LowerArm", [S + "Hand"]: s + "Hand", [S + "UpLeg"]: s + "UpperLeg", [S + "Leg"]: s + "LowerLeg", [S + "Foot"]: s + "Foot" }); for (const [F, f] of [["Thumb", "Thumb"], ["Index", "Index"], ["Middle", "Middle"], ["Ring", "Ring"], ["Pinky", "Little"]]) ["", "2", "3"].forEach((n, i) => { roles[S + "Hand" + F + (i + 1)] = s + f + n; }); }

export const GIVES = 0.0178; let plants;

const fitted = new Map(), rested = new Map(), shown = new Map(), MOVED = new Float32Array(64);

export const personOf = (t) => { const f = fitOf(t); return f?.P && f; };
const fitOf = (t) => (t.avatar === undefined ? undefined : fitted.get(shown.get(t)));

export const PERSON = rig("avatar", bones, {
  roles,
  
  gives: GIVES, stands: () => (plants ??= $later("motion/plants.js", () => import("../motion/plants.js"))),
  
  tall: true, lean: 0, live: { rows: KEPT, settles: LIVES + 1, pass: PASS, hears: true, palms: { leftHand: "leftMiddle", rightHand: "rightMiddle" }, laid: BONES.length, falls: BONES.slice(1, 18) },
  legs: [["leftUpperLeg", "leftLowerLeg", "leftFoot"], ["rightUpperLeg", "rightLowerLeg", "rightFoot"]],
  holds: [["leftUpperLeg", "leftLowerLeg", "leftFoot"], ["rightUpperLeg", "rightLowerLeg", "rightFoot"]],
  arms: [["leftUpperArm", "leftLowerArm", "leftHand"], ["rightUpperArm", "rightLowerArm", "rightHand"]],
});


const planned = new Map();
export const rigOf = (plan) => {
  if (!plan) return PERSON; let r = rigAt(planned.get(plan)?.id); if (r !== undefined) return r;
  const sk = bodyOf({ held: false, body: { tall: TALL, bulk: 1, wide: 1, belly: 0, muscle: 0, bust: 0, plan }, wear: [], hide: [] }), J = sk.stance.J, { chain, parent } = sk.stance.spec, own = {}, feet = (n) => ["left", "right"].map((s) => n.map((w) => s + w));
  BONES.forEach((n, i) => { own[n] = { parent: i === 0 ? undefined : parent?.[n] ?? BONES[HANGS[i]], at: boxed(J[i], 0, [0, 0, 0], 0), ...(n === "tail" ? { loose: 0.16, sways: 0.45 } : n === "tail2" ? { loose: 0.24, sways: 0.5 } : 0) }; });
  SOFTS.forEach((s, i) => { own[i < 2 && !chain ? ["leftToes", "rightToes"][i] : s.name] = { parent: i < 2 && !chain ? ["leftFoot", "rightFoot"][i] : "hips", at: boxed(toeOf(sk, i), 0, [0, 0, 0], 0) }; });
  for (let c = CHAINS; c < RIGGED; c++) { own["chain" + c] = { parent: BONES[hangsOn(c)], at: boxed(J[rootOf(c)], 0, [0, 0, 0], 0) }; }
  
  r = rig("avatar " + plan, own, chain ? { tall: true, lib: true, lean: 0, restless: true, heft: plan === "float" ? -1 : 0, arms: feet(["UpperArm", "LowerArm", "Hand"]), chains: [["root", ...chain], ["spine", "chest"], ["neck", "head"], ["tail", "tail2"]] } : { tall: true, lib: true, lean: 0.5, legs: [...feet(["UpperLeg", "LowerLeg", "Foot", "Toes"]), ...feet(["UpperArm", "LowerArm", "Hand", "Middle"])], chains: [["hips", "spine", "chest"], ["neck", "head"], ["tail", "tail2"]] });
  planned.set(plan, r); return r;
};




let lay = new Float32Array(6), asked = false, lacked = false, acted = false, owes = 3;
function leaves(who) { const f = fitted.get(who); if (f !== undefined && --f.uses === 0) { fitted.delete(who); if ($z(f.body.uses -= $adds(1)) === 0) { rested.delete(f.body.key); unfit(f.body.n); } } }


function forgets(t) {
  const was = shown.get(t); if (was === undefined) return false;
  shown.delete(t); bodies.dressed?.delete(t); if (chairs.delete(t) && t.avatar?.sit !== undefined) t.avatar.sit.x = 0; hangsOf(t, false); leaves(was); return true;
}
function went() {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $goneAt($s0, "avatar")) {let $g0=$run.rule=$runs($run.thing=t);if (forgets(t)) {
    const c = carried.get(t); if (c !== undefined) { under.get(c)?.delete(t); carried.delete(t); } bare.add(t);
  };};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

const bare = new Set();

function bareOf(t) { if (t.motion?.body !== undefined) { t.motion.body.own = 0; reseats(t); } }
function bares() { went(); for (const t of bare) bareOf(t); if (bare.size) bare.clear(); }
bodies.bares = bares;

const chairs = new Map();
bodies.chaired = (t) => { const s = t.avatar?.sit, high = chairs.get(t); if (s === undefined || bodies.sits?.(t)) return; if (high !== undefined) { s.y = (high * t.size.y) / TALL; s.z = 0; t.avatar.aft = 0; } s.x = high === undefined ? 0 : 1; };
const chair = (t, high) => { if (high > 0) chairs.set(t, high); else if (!chairs.delete(t)) return; bodies.chaired(t); };

function bodied({ key, rests, plan, manner, n, of }) {
  let body = rested.get(key); if (body === undefined) rested.set(key, (body = { key, rests, plan, manner, n, of, uses: 0, rig: rigOf(plan) }));
  if (body.of !== bodies.fits || !fit1(body.n)) { body.rig = rigOf(plan); body.of = bodies.fits; body.n = fit(body.rig, rests, manner, true); }
  return body;
}
function wears(t, key, made) { let f = fitted.get(key); if (f === undefined) { fitted.set(key, (f = { key, uses: 0, ...made() })); $z(f.body.uses += $adds(1)); } f.uses++; shown.set(t, key); return f; }

export function fits(t, k) {
  went(); bare.delete(t); if (k.hands !== undefined) takesHand(k.hands);
  
  const b = t.motion.body; if (b === undefined) return; const stray = strays(t); if (b.first !== 0 && b.said === 0 && !stray) return;
  
  const a = t.avatar, set = shown.has(t) && a.move[0]; for (let i = 0; i < 64; i++) MOVED[i] = k.moves[i]; if (bodies.cards) MOVED[4] = k.moves[4] | 2; MOVED[58] = winged(t, MOVED[58]); a.move = MOVED; b.still = (MOVED[4] & 6) !== 0; b.neck = (k.rests[3 * BI.neck + 1] + 0.5) * TALL; if (set !== false && MOVED[0] !== set) stirs(t);
  
  
  
  
  
  const key = k.key + k.drawn + (k.P.grips ? JSON.stringify(k.P.grips) : ""), had = shown.get(t), was = fitted.has(had) ? had : undefined; if (key === was) { const { n } = fitted.get(key).body; if (b.own !== n) b.own = n; if (stray) reseats(t); chair(t, k.P.move.sit); return; }
  const f = wears(t, key, () => {
    const spec = k.who.sk.stance?.spec,  manner = spec?.creeps || spec?.chain ? { ...(spec.creeps ? { lively: -1 } : undefined), ...(spec.chain ? { fills: (k.P.body.tall ?? TALL) / TALL } : undefined) } : undefined;
    return { body: bodied({ key: k.key, rests: k.rests, plan: k.P.body.plan, manner }), P: k.P, who: k.who, hang: k.hang };
  });
  
  const turns = was !== undefined && fitted.get(was).body.rig.id !== f.body.rig.id;
  (bodies.dressed ??= new Map()).set(t, f); swung(t, MOVED); if (was !== undefined) leaves(was);
  
  b.own = f.body.n; if (stray || turns || !posed()) reseats(t); leads(t); lacked = false; chair(t, k.P.move.sit); bodies.stood?.(t);
}





{
  bodies.rig = ((rig) => (t) => t.avatar === undefined ? undefined : (fitOf(t)?.body.rig ?? rig).id)(PERSON);
  bodies.hangs = (t) => fitOf(t)?.hang;
  
  bodies.trunkless = (t) => { const P = fitOf(t)?.P; return P !== undefined && P.hide.includes("trunk") && !P.within?.includes("trunk"); };
  bodies.hands = (t, b) => { const f = personOf(t); if (f === undefined || (b !== BI.leftHand && b !== BI.rightHand)) return null; const k = (f.who.sk.S[b][0] * t.size.y) / TALL, fat = t.avatar.move[56]; return FAT[0].map((x, i) => (x + (FAT[1][i] - x) * fat) * k); };
  bodies.refits = (t) => {
    const body = fitOf(t)?.body; if (body === undefined) return;
    const { n } = bodied(body), b = t.motion.body; if (b.own !== n) b.own = n;
  };
  on("end", () => { bodies.rig = bodies.hangs = bodies.trunkless = bodies.hands = bodies.refits = null; });
}

const winged = (t, w) => (w < 3 ? w : w - 1 + (w % 2) + (t["avatar/wings"] !== undefined ? 1 : 0));
const opens = (t) => { const m = shown.has(t) ? t.avatar?.move : undefined; if (m === undefined || m[58] < 3) return; const is = winged(t, m[58]); if (m[58] !== is) m[58] = is; stirs(t); };


let slack;
function swung(t, m = t.avatar.move) {
  const person = bodies.rig(t) === PERSON.id;
  const cloth = person && (m[20] !== 0 || m[24] !== 0);
  const hangs = cloth || (person && ((m[32] !== 2 && ((m[4] >>> 16) & 15) !== 0) || m[33] !== 2 || m[58] !== 2));
  if (hangs) slack ??= $later("motion/slack.js", () => import("../motion/slack.js"));
  hangsOf(t, hangs, cloth);
}


for (const [t, { key, body, hang }] of bodies.dressed ?? []) {
  if (t.avatar === undefined) bodies.dressed.delete(t);
  if (t.avatar === undefined || t.motion?.body === undefined || body.rests.length !== 3 * RIGGED) continue;
  if (fitOf(t) === undefined) bodies.dressed.set(t, { key, body: wears(t, "stood " + key, () => ({ body: bodied(body), hang })).body, hang });
  bodies.refits(t);
}
for (const t of shown.keys()) if (t.avatar !== undefined) swung(t);

export function unfits(t) { went(); if (forgets(t)) bareOf(t); }



let posers, pass; const asks = () => { pass = $later("avatar/pass.js", () => import("./pass.js")).then((m) => ((posers = m.passes.filter((p) => /Pose$|Bones$/.test(p.shader))), m)).finally(again); };
const posed = (bodies.posed = () => { if (pass === undefined) asks(); return !!posers?.every((p) => p.ran); }), again = () => { posed.late = null; for (const t of shown.keys()) if (t.motion?.body !== undefined) stirs(t); }; posed.late = PASS; on("end", () => { if (bodies.posed === posed) bodies.posed = null; });


let wetOf = null, wetAt = 0; const WET = new Float64Array(4);


const under = new Map(), carried = new Map();
function leads(t) {
  const p = t.at?.parent ?? null, was = carried.get(t) ?? null;
  if (p !== was) {
    if (was !== null) { const all = under.get(was); all?.delete(t); if (all?.size === 0) under.delete(was); carried.delete(t); }
    if (p !== null) { let all = under.get(p); if (all === undefined) under.set(p, (all = new Set())); all.add(t); carried.set(t, p); }
  }
  const is = p !== null && bodies.moves?.(p) !== undefined && parts(p).length === 0; if (t.avatar !== undefined && t.avatar.led !== is) t.avatar.led = is;
}
const each = (p) => { const all = under.get(p); if (all !== undefined) for (const t of all) leads(t); };
on("kind", each); bodies.moved = each; bodies.far = (t) => lay[(t.motion.body?.first >> 5) + 5];


const comes = () => {const $r=$run.rule,$t=$run.thing;try{ for (const _ of $havingAt($s1, "avatar")) {let $g1=$run.rule=$runs($run.thing=_); asks(); break; };$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}};

let ran = 0;
const wents = () => {const $r=$run.rule,$t=$run.thing;try{
  ran++;
  if (pass === undefined) comes();
  for (const _ of $changedAt($s2, "avatar/act")) acted = true;
  if (shown.size !== 0) {
    if (owes !== 0) { if (owes & 1 && posed()) { owes &= 2; again(); } if (owes & 2) { if (bodies.tells) owes &= 1; else if (bodies.still !== null) bares(); else { owes &= 1; on("draw", bares); } } }
    if (!asked && !lacked && (acted || bodies.still !== null)) { asked = true; $later("avatar/acts.js", () => Promise.all([import("./acts.js"), import("./act.js")]).then((m) => m[0])).catch((e) => { asked = false; lacked = true; Promise.reject(e); }); }
  }
  
  for (const t of $changedAt($s3, "at.parent", "avatar.led", "avatar.grounded", "avatar.move", "avatar.sit", "avatar.back")) {let $g2=$run.rule=$runs($run.thing=t); if (shown.has(t)) leads(t); stirs(t); };$run.rule=$r;$run.thing=$t;
  
  if (wetOf !== own.liquid || wetAt !== own.went) { wetOf = own.liquid; wetAt = own.went; for (const t of $havingAt($s4, "avatar", "at", "size")) {let $g3=$run.rule=$runs($run.thing=t);if (worldPosition(t, WET)) { const tall = t.size.y, y = WET[2] - tall / 2, under = wetOf === null || y > wetOf.high?.[0] ? 0 : wetOf.under(WET[0], WET[1], y, WET[3]), d = under > 0 ? Math.fround(Math.min(2, under / tall)) : 0; if (t.avatar.wet !== d) t.avatar.wet = d; };};$run.rule=$r;$run.thing=$t; }
  let trod = 0;
  for (const t of $changedAt($s5, 0, "at", "avatar.wet", "size")) {let $g4=$run.rule=$runs($run.thing=t);
    const a = t.at, lone = a.parent === null, i = t.motion.body?.first >> 5, lies = t["skeleton/still"] !== false; let h = lay, wet = t.avatar.wet; if (!(i + 5 < h.length)) { if (i < 0 || i > 4194304) { const b = t.motion?.body, a = t.at, z = t.size; throw new RangeError(`first ${i} again ${[b?.first, b?.rig, b?.own, b?.said, b?.seat, b?.keeps, b?.stood, b?.apart]} size ${[t.size.x, t.size.y]} again ${[z?.x, z?.y, z?.z]} at ${[a?.space, a?.x, a?.y, a?.z]} who ${[+(t.player != null), +(me != null && t.player === me), +shown.has(t), ran]}`); } (lay = new Float32Array(2 * i + 6)).set(h); h = lay; }
    if (wetOf !== null && (lone || worldPosition(t, WET))) { const tall = t.size.y, y = (lone ? a.y : WET[2]) - tall / 2; let d = 0; if (!(y > wetOf.high?.[0])) { const A = wetOf.asked, s = lone ? a.space : WET[0], x = lone ? a.x : WET[1], z = lone ? a.z : WET[3], under = wetOf.sinks ? ((A[0] = s), (A[1] = x), (A[2] = z), (A[3] = y), wetOf.sinks(), A[7]) : wetOf.under(s, x, y, z); if (under > 0) d = Math.fround(Math.min(2, under / tall)); } if (wet !== d) t.avatar.wet = wet = d; }
    if (trod && !lies) { h[i] = NaN; h[i + 5] = 11; continue; }
    const was = h[i + 5]; let far = 0, k; if (!((h[i] - (k = a.x)) ** 2 <= 1e-6)) { h[i] = k; far = 1; } if (!((h[i + 1] - (k = a.z)) ** 2 <= 1e-6)) { h[i + 1] = k; far = 1; } if (lone) { if (!((h[i + 2] - (k = a.y)) ** 2 <= 1e-6)) { h[i + 2] = k; far |= 2; } if (!((h[i + 3] - wet) ** 2 <= 1e-6)) { h[i + 3] = wet; far |= 2; } if (!far && !((h[i + 4] - (k = Math.fround(t.rotation ? t.rotation.y : NaN))) ** 2 <= 1e-6)) { h[i + 4] = k; far = 4; } } h[i + 5] = far; if (far & 1 && was < 8) trod = 1; if (far && lone && lies) stirs(t);
  };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s6, "avatar/wings")) {let $g5=$run.rule=$runs($run.thing=t);opens(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s7, "avatar/wings")) {let $g6=$run.rule=$runs($run.thing=t);opens(t);;};$run.rule=$r;$run.thing=$t;
  if (owes === 0 && (wetOf === null || wetOf.wakes)) return "loop";
}finally{$run.rule=$r;$run.thing=$t}}, ears = (own.wet = on("tick", wents));
bodies.still?.push(wents);
comes();

;$run.rule=2;$module("avatar/motion.js",$m,{});
