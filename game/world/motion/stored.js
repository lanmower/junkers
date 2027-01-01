import{canvas,files}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,havingAt as $havingAt,later as $later,module as $module,on,time}from"../../../spawn/core/world.mjs";import{parts}from"../../../spawn/draw/gpu.mjs";import{hasAuthority}from"../../../spawn/net/authority.mjs";import{caught as $caught,held as $held,run as $run,site as $site,woke as $woke}from"../../../spawn/core/run.mjs";import*as $m from"./stored.js";$run.rule=3;const $s0=$site("motion/stored.js",79,0),$s1=$site("motion/stored.js",247,1);



import { rig, clip, owes, unowes, offers, rigless, rigAt, lies, playsAs, anothers, swelled } from "./motion.js";
import { laid } from "../lib/rests.mjs";
import { bodies } from "../lib/bodies.mjs";
import { sentence } from "../lib/sentence.mjs";
import { sides, faults, MIDDLE } from "./words.js";
import { idOf, motionId } from "./ids.js";

$later("motion/retold.js", () => import("./retold.js"));


export const buffers = { morphTargetRows: new Uint32Array(64) };
const models = new Map(), SAID = 0.1;

export const kept = { owns: (x) => models.get(x.path) === x };


let drawn = canvas.getContext === undefined;

const asked = [], telling = [], begins = () => { if (asked.length !== 0) for (const ask of asked.splice(0)) ask(); telling.shift()?.(); retells(); }, wakes = (list, ask) => { list.push(ask); bodies.store?.wake?.(); };
$run.rule=2;if (drawn) on("tick", begins);

let coming = 0;
canvas.pending(() => coming + asked.length + telling.length);

const comes = (r, word, late, fileBytes) => { const { ids } = r; let on = true; coming++; const ends = () => { if (on) { on = false; coming--; } }; return files.bytes(r.path + word, undefined, () => { ends(); late?.(); }, undefined, undefined, fileBytes).finally(ends).then((bytes) => (r.ids === ids ? bytes : new Promise(() => {}))); };




export function stored(path, how, quiet = false) {
  if (typeof path !== "string") throw sentence("motion-asked", new Error(`stored(${path}): a path of the store, as "cdn/name.glb"`));
  let r = models.get(path); const says = how === undefined || quiet ? undefined : JSON.stringify(how);
  
  if (r !== undefined) {
    if (quiet) { if (how !== undefined) { r.under = how; r.forms?.(new Error()); } return r; }
    if (r.quiet) { r.quiet = false; if (r.fault) faults(new Error(), r.fault, r.named); }
    if (says === undefined || says === r.says) { if (says !== undefined) r.heard = time.now; return r; }
    if (r.ways.has(says) && time.now - r.heard < SAID) { if (!r.ways.get(says)) { r.ways.set(says, true); faults(new Error(), `${path} is said two ways by turns: a stored model has one rig, and the way said last holds. Say one, or store the file again as a second model`); } return r; }
    r.ways.set(says, false); r.says = says; r.how = how; r.heard = time.now; r.forms?.(new Error()); return r;
  }
  models.set(path, (r = { path, quiet, under: quiet ? how : undefined, says, how: quiet ? undefined : how, ways: new Map([[says, false]]), heard: time.now, forms: null, id: idOf(path), order: null, mid: null, early: [], odd: new Map(), motion: null, name: path, get at() { return r.rig?.at; }, get count() { return r.rig?.count; }, get bones() { return r.rig?.bones; }, get limbs() { return r.rig?.limbs; }, get clips() { return r.byName === null ? undefined : named(r); }, keys: null, turns: null, frame: null, rest: null, swells: false, get morphs() { return r.keys === null ? undefined : [...r.keys.keys()]; } }));
  on("made", r); starts(r); return r;
}

const starts = (r) => { r.line ??= new Error(); r.motion = (name = "", how) => { asks(r, name, how); return motionOf(r, name, how?.loop === false); }; r.fault = ""; r.rig = r.byName = null; r.ids = [new Map(), new Map()]; r.tales = new Map(); wakes(asked, () => loads(r).catch((e) => fails(r, `${r.path}: ${e.message}: what wears its rig is drawn at rest, and it plays no clip`))); };;$run.rule=3;

const modelsLeft = { of: on("end", () => ({ models })) };   
if (modelsLeft.of !== undefined) { for (const [path, r] of modelsLeft.of.models) models.set(path, r); modelsLeft.of = undefined; }
for (const r of models.values()) if (!rigAt(r.id)) starts(r);

const named = (r) => [...r.byName].filter(([low]) => low !== "").map(([, c]) => c.name);

const plain = (n) => n.replace(/\s/g, "_").replace(/[[\].:/]/g, "");


const fails = (r, why, name) => { r.fault = why; r.named = name; for (const id of r.tales.keys()) unowes(id); if (!r.quiet) faults(r.early[2] ?? r.line, why, name); if (!r.rig) { rigless(r.id, true); bodies.roled?.(r); } };




const ARM = /fore.?arm|(upper|lower).?arm|hand|palm|wrist|elbow/i;
function legsOf(bones) {
  const all = [], y = (n) => bones[n].at[1];
  for (const n in bones) {
    const shin = bones[n].parent, thigh = shin === undefined ? undefined : bones[shin].parent;
    if (thigh === undefined || y(n) > 1 / 7 || y(shin) < y(n) + 0.08 || y(thigh) < y(shin) + 0.08) continue;
    all.push([thigh, shin, n]);
  }
  const own = all.filter((l) => !all.some((m) => m !== l && m.some((b) => l.includes(b)))), lies = sides(own.map(([thigh, , n]) => [bones[thigh].at, bones[n].at])), legs = own.filter((_, i) => Math.abs(lies[i].off) >= MIDDLE);
  return legs.length > 1 && legs.length < 9 && !legs.every((l) => l.some((n) => ARM.test(n))) ? legs : [];
}
async function loads(r) {const $r=$run.rule,$t=$run.thing;try{
  
  const bytes = $woke($held(),await $caught( comes(r, ".rig", () => rigless(r.id)),$r,$t)); if (!bytes) return rigless(r.id, true);
  const said = JSON.parse(new TextDecoder().decode(bytes)); r.keys = new Map((said.morphs ?? []).map((m, i) => [m.name, [i, m.rest]])); $havingAt($s0, "motion/morphs").forEach(turnsTo); retells();
  if (!said.bones.length) return fails(r, `${r.path} has no bones: nothing poses it and it plays no clip. spawn tripo rig ${r.path} stores it with bones (an animal: --rig_type quadruped)`, "motion-boneless");
  const { high, mid, names, bones, frame, uneven } = laid(said); if (uneven !== undefined) return fails(r, `${r.path}: its bone "${uneven}" rests at another size along each axis: it plays no clip`);
  r.mid = mid; r.frame = frame; r.rest = said.bones; r.roles = said.person?.roles; r.rests = frame.map((w, i) => [w.turn, said.bones[i].rest[7]]); r.turns = said.bones.flatMap((b) => b.rest.slice(3, 7));
  const roles = r.roles && Object.fromEntries(Object.entries(r.roles).map(([role, b]) => [role, names[b]]));
  const by = new Map(names.map((n) => [plain(n), n])), own = (n) => (Array.isArray(n) ? n.map(own) : typeof n !== "string" || bones[n] ? n : by.get(n) ?? n), of = (all, n) => all?.[n] ?? all?.[plain(n)];
  
  const person = said.person && Object.fromEntries(["legs", "arms", "chains"].map((word) => [word, said.person[word].map((l) => l.map((b) => names[b]))]));
  
  const stands = !person || person.legs.every((l) => bones[l[0]].at[1] + bones[l[2] ?? l.at(-1)].at[1] > 0);
  
  const lays = (how) => {
    for (const n of names) for (const word of ["loose", "sways", "drag", "swing"]) bones[n][word] = of(how[word], n);
    const lists = {}; for (const word of ["legs", "arms", "wings", "chains", "wheels", "holds"]) if (how[word]) { lists[word] = how[word] === true ? person?.[word] : own(how[word]); if (!lists[word]) throw new Error(`${r.path}: the store reads no ${word} of it, so ${word} is a list here, each from its root to its tip`); }
    r.rig = rig(r.path, bones, { holds: !stands ? [] : person ? person.legs.map((l) => l.slice(0, 3)) : legsOf(bones), ...(stands && person), ...(roles && { roles }), ...how, ...lists, scale: 1 / high, high: true, lib: true, says: r.says }); r.order = names.map((n) => r.rig.bones[n]);
    for (const [n, name] of by) if (r.rig.bones[n] === undefined) Object.defineProperty(r.rig.bones, n, { value: r.rig.bones[name] });
  };
  r.forms = (at) => { try { lays({ ...r.under, ...r.how }); } catch (e) { faults(at, `${e.message}. its bones: ${names.join(", ")}`); lays({}); } };
  r.forms(r.line);
  
  r.byName = new Map();
  said.clips.forEach((c, index) => { let name = c.name; for (let k = 2; r.byName.has(name.toLowerCase()); k++) name = `${c.name} ${k}`; r.byName.set(name.toLowerCase(), { index, name, seconds: Math.max(c.seconds, 1 / 30), keys: c.keys, moves: c.moves, grows: c.grows ?? [], morphs: c.morphs ?? [], bytes: null, asked: false, at: null, still: said.still?.includes(c.name) ? (said.still.length === said.clips.length ? 2 : 1) : 0 }); });
  if (said.clips.length) r.byName.set("", { ...r.byName.values().next().value });
  for (const early = r.early.splice(0); early.length; ) { const [name, once, at] = early.splice(0, 3), low = name.toLowerCase(); if (r.byName.has(low)) motionOf(r, low, once, at); else { r.ids[+once].set(name, 0); unowes(played(r, low, once)); for (const [id, w] of r.tales) if (w.low === low && w.once === once) unowes(id); faults(at, lacks(r, name), "motion-clip"); } }
  for (const to of sought.values()) lends(r, to);
  
  r.swells = said.clips.some((c) => c.morphs?.length);
  offersAll(r, (r, low, once) => { const id = played(r, low, once); if (r.byName.get(low).morphs.length) swelled.add(id); return id; }, (...clip) => motionOf(...clip, null));
}finally{$run.rule=$r;$run.thing=$t}}


const LEAST = 1 / 1024;
async function keyed(r, name, c) {const $r=$run.rule,$t=$run.thing;try{
  const root = c.moves.indexOf(0), n = r.order.length, m = c.moves.length, from = c.keys * (n * 8 + m * 12), floats = c.keys * (3 * c.grows.length + c.morphs.length);
  const bytes = $woke($held(),await $caught( comes(r, `.clip.${c.index}`, undefined, from + floats * 4),$r,$t)); if (!bytes) { for (const once of [false, true]) unowes(played(r, name, once)); return faults(new Error(), `${r.path}: the keys of its clip "${c.name}" did not come`); }
  const sizes = new Float32Array(bytes.slice(from).buffer);
  if (sizes.length < c.keys * c.grows.length * 3) c.grows = [];
  const g = c.grows.length, own = new Uint8Array(from + c.keys * g * 8), P = new Float32Array(own.buffer, c.keys * n * 8, c.keys * m * 3), Z = new Float32Array(own.buffer, from); own.set(bytes.subarray(0, from));
  for (let k = 0; root >= 0 && k < c.keys; k++) for (let a = 0; a < 3; a++) P[(k * m + root) * 3 + a] -= r.mid[a];
  c.grows.forEach((b, j) => { const [[x, y, z, w], s] = r.rests[b], up = [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)]; for (let k = 0; k < c.keys; k++) { const i = k * g + j; let all = 0, tall = 0; for (let a = 0; a < 3; a++) { const of = Math.abs(sizes[i * 3 + a]) / s; all += of; tall += up[a] * up[a] * of; } Z[i * 2] = Math.max(LEAST, (all - tall) / 2); Z[i * 2 + 1] = Math.max(LEAST, tall); } });
  const from1 = c.keys * g * 3, rests = [...r.keys.values()]; if (c.morphs.length !== 0 && sizes.length - from1 >= c.keys * c.morphs.length) c.weights = sizes.slice(from1, from1 + c.keys * c.morphs.length).map((w, i) => w - rests[c.morphs[i % c.morphs.length]][1]);
  
  
  
  const turns = new Int16Array(own.buffer, 0, c.keys * n * 4), twos = new Int32Array(own.buffer, 0, c.keys * n * 2), R = r.turns, alike = (n * 4) % R.length === 0, far = (w) => Math.abs(turns[w] - R[w % R.length] * 32767) > 2; c.turned = new Uint8Array(n);
  for (let j = 0; j < n; j++) for (let k = 0, w = j * 4; k < c.keys; k++, w += n * 4) { if (alike && k !== 0 && twos[w >> 1] === twos[j * 2] && twos[(w >> 1) + 1] === twos[j * 2 + 1]) continue; if (far(w) || far(w + 1) || far(w + 2) || far(w + 3)) { c.turned[j] = 1; break; } }
  c.face = c.weights !== undefined && m + g === 0 && !c.turned.includes(1);
  c.bytes = own; forms(r, name, c, false); forms(r, name, c, true);
  if (c.still && c.at !== null) stills(r, c);
  for (const id of r.tales.keys()) tells(r, id);
}finally{$run.rule=$r;$run.thing=$t}}



const whose = new Map(), nameOf = (r, low, once) => r.path + "/" + low + (once ? " once" : ""), idAs = (r, low, once, to) => motionId(to.name + "/" + nameOf(r, low, once));
const asRests = (r, to) => { const A = lies(r.rig), B = lies(to); return A.length === B.length && A.every((a, i) => { const b = B[i]; return a.parent === b.parent && Math.abs(a.turn.reduce((s, x, k) => s + x * b.turn[k], 0)) > 0.9998 && Math.hypot(...a.at.map((x, k) => x / A.scale - b.at[k] / B.scale)) * A.scale < 0.01 && Math.abs(a.size / b.size - 1) < 0.01; }); };
bodies.as = (id, its, t, line = true) => {
  const is = whose.get(id); if (is === undefined || is[0].fault) return id; if (its === is[0].id) return played(...is);
  const known = (is[3] ??= new Map()).get(its); if (known !== undefined) return known;
  let to = rigAt(its); if (to === undefined) for (const p of parts(t)) if (p.model !== undefined && idOf(p.model) === its) to = stored(p.model, undefined, true);
  if (to === undefined || (to.count !== undefined && to.roles === undefined && !to.model)) return id;
  const as = told(is[0], is[1], is[2], to, line ? undefined : null); if (!line) return as;
  const w = is[0].tales.get(as), all = parts(t).flatMap((p) => p.model === undefined ? [] : [p.model]); if (w.all === undefined || all.length < w.all.length) w.all = all; w.at = new Error(); if (w.none) faults(w.at, w.none, w.named);
  is[3].set(its, as); return as;
};

bodies.once = (id) => whose.get(id)?.[2];

bodies.turned = (id, of, to, lies) => {
  const [was, low, once] = whose.get(id) ?? [], r = models.get(to.name), c = r?.byName?.get(low);
  return c === undefined || was.id !== of || r.fault || lies(idAs(was, low, once, to)) ? null : { id: motionOf(r, low, once, null), seconds: c.seconds };
};
function told(r, low, once, { id: its, name }, at) {
  const id = idAs(r, low, once, { name }); if (r.tales.has(id)) return id;
  r.tales.set(id, { low, once, to: { id: its, name }, none: "" }); if (!whose.has(id)) whose.set(id, [r, low, once]); owes(id, its); motionOf(r, low, once, at); tells(r, id); return id;
}
function tells(r, id) {
  const w = r.tales.get(id), c = r.byName?.get(w.low), to = rigAt(w.to.id), none = (why, name) => { unowes(id); if (w.none) return; w.none = why; w.named = name; if (w.at) faults(w.at, why, name); };
  
  if (to === undefined) { const b = models.get(w.to.name); if (b?.fault) { if (b.quiet && !w.all?.some((p) => !models.get(p)?.fault)) none(b.fault, b.named); else unowes(id); } return; }
  if (!c?.bytes || w.laid) return; w.laid = true; w.none = ""; const name = nameOf(r, w.low, w.once);
  if (asRests(r, to)) return playsAs(played(r, w.low, w.once), to, name);
  $later("motion/retold.js", () => import("./retold.js")).then(({ retold }) => new Promise((tell) => wakes(telling, tell)).then(() => { const to = rigAt(w.to.id), is = retold(r, c, to, w.once); if (typeof is === "string") return none("play: " + is, "motion-rig"); clip(to, name, c.seconds, c.keys, !w.once, is.order, is.moves, is.bytes, 1, is.grows, true, true, w.once); })).catch((e) => none(`${r.path}: ${e.message}`));
}


const offersAll = (r, idOf, plays) => { const ids = new Map(); for (const low of r.byName.keys()) for (const once of [false, true]) ids.set(idOf(r, low, once), [r, low, once]); offers(ids.keys(), (id) => plays(...ids.get(id))); };
const sought = new Map(), lends = (r, to) => { if (r.byName !== null && to.id !== r.id) offersAll(r, (...clip) => idAs(...clip, to), (...clip) => told(...clip, to, null)); };
bodies.lent = (to) => { if (to === undefined || (to.roles === undefined && !to.model) || sought.has(to.id)) return; sought.set(to.id, { id: to.id, name: to.name }); for (const r of models.values()) lends(r, to); };

bodies.roled = (to) => { for (const r of models.values()) for (const [id, w] of r.tales) if (w.to.id === to.id) { w.laid = false; tells(r, id); } };

on("end", () => { bodies.as = bodies.once = bodies.turned = bodies.lent = bodies.roled = undefined; });


function forms(r, name, c, once) {
  const id = clip(r.rig, once ? name + " once" : name, c.seconds, c.keys, !once, once ? r.order.map((b, j) => (c.turned[j] ? b : r.rig.count)) : c.face ? [] : r.order, c.moves.map((b) => r.order[b]), c.bytes, 1, c.grows.map((b) => r.order[b]), true, undefined, once);
  if (r.swells) swells().then((m) => m.track(id, { keys: c.keys, loop: !once, whole: !once && !c.face, morphs: c.weights === undefined ? [] : c.morphs, weights: c.weights, count: r.keys.size }));
}


const fresh = new Map(), odd = new Set(), tellsOnce = (why) => { if (!odd.has(why)) { odd.add(why); faults(new Error(), why); } };

const hers = new Map(), waits = (t, name, weight) => void (hers.get(t) ?? hers.set(t, new Map()).get(t)).set(name, weight);
const retells = () => { if (hers.size === 0) return; const all = [...hers]; hers.clear(); for (const [t, by] of all) if (parts(t).some((p) => p.model)) for (const [name, weight] of by) morph(t, name, weight); };
export function morph(t, name, weight) {
  if (anothers(t)) return;
  let of = null;
  for (const p of parts(t)) {
    if (p.model === undefined) continue; const r = stored(p.model, undefined, true);
    if (r.keys === null) return void (r.fault === "" && waits(t, name, weight));
    if (r.keys.has(name)) return lays(t, r, name, weight);
    of ??= r;
  }
  
  if (of !== null || canvas.getContext !== undefined) tellsOnce(of === null ? "morph: the thing is drawn as no model of spawn's store" : `${of.path} has no shape key "${name}". its keys: ${of.morphs.join(", ") || "none"}`);
}

function lays(t, r, name, weight) {
  if (!(Math.abs(weight) < Infinity)) return tellsOnce("morph: a weight is a number");
  const M = t.motion?.morphs; if (M !== undefined) { if (M.weights === undefined) return waits(t, name, weight); if (fresh.size !== 0) fresh.delete(t); hers.get(t)?.delete(name); turnsTo(t); }
  const k = (M === undefined || M.of === 0 ? r : modelOf(M.of))?.keys?.get(name); if (k === undefined) return; const i = k[0], by = weight - k[1];
  if (M !== undefined) { const W = M.weights; if (i < W.length ? W[i] !== Math.fround(by) : by !== 0) { W[i] = by; if (M.of === 0) M.of = r.id; } return; }
  
  let f = fresh.get(t); if (f === undefined || time.now - f.at > SAID) { if (by === 0) return; for (const [k, was] of fresh) if (time.now - was.at > SAID) fresh.delete(k); fresh.set(t, (f = { at: time.now, list: [] })); }
  while (f.list.length <= i) f.list.push(0);
  f.list[i] = by; t.motion.morphs = { weights: f.list, of: r.id };
}

const modelOf = (id) => { for (const r of models.values()) if (r.id === id) return r; };
function turnsTo(t) {
  const M = t.motion?.morphs; if (!M?.weights || M.of === 0 || !hasAuthority(t)) return; let to;
  for (const p of parts(t)) if (p.model !== undefined) { const r = stored(p.model, undefined, true); if (r.id === M.of) return; to ??= r; }
  if (!to?.keys) return; const was = modelOf(M.of);
  const list = []; for (const [name, [i, rest]] of was?.keys ?? []) { const k = to.keys.get(name); if (k !== undefined && M.weights[i]) { while (list.length <= k[0]) list.push(0); list[k[0]] = M.weights[i] + rest - k[1]; } }
  t.motion.morphs = { weights: list, of: to.id };
}
on("kind", turnsTo);

let swelling = null; const swells = () => (swelling ??= $later("motion/swells.js", () => Promise.all([import("./swells.js"), import("../skeleton/morph.js")]).then((m) => m[0])));




const played = (...clip) => motionId(nameOf(...clip));
const lacks = (r, name) => `${r.path} has no clip "${name}". its clips: ${named(r).join(", ") || "none"}`;

const asks = (r, name, how) => { for (const k in how) if (k !== "loop" && r.odd.get(`${k} ${name}`) !== time.now) { r.odd.set(`${k} ${name}`, time.now); const at = new Error(), { stack } = at; if (!r.odd.has(stack)) { r.odd.set(stack, 0); faults(at, `motion("${name}", how) of ${r.path}: a stored clip takes loop, and no ${k}: its pace is play's rate, and a motion of yours on stored(model) poses only the bones it turns`); } } };


const stills = (r, c) => {
  const T = r.turns, V = new Int16Array(c.bytes.buffer, 0, c.keys * T.length), all = c.still > 1 ? ". No clip of it moves any part of its mesh" : ""; let off = c.moves.length + c.grows.length > 0; c.still = 0;
  for (let i = 0; i < V.length && !off; i += 4) { let d = 0; for (let a = 0; a < 4; a++) d += (V[i + a] / 32767) * T[(i + a) % T.length]; off = Math.abs(d) < 0.9999; }
  faults(c.at, off ? `${r.path}: its clip "${c.name}" moves no part of its mesh: it turns only bones no vertex of it is skinned to${all}. Skin it to its skeleton in the tool it was made in and store it again` : `${r.path}: its clip "${c.name}" turns, moves and sizes no bone: each of its keys is the pose the file rests in${all}. If it should move, give it its keys in the tool it was made in and store it again`, off ? "motion-still" : "motion-rests");
};
function motionOf(r, name, once, at) {
  if (r.fault) return 0;
  
  const ids = r.ids[+once], known = ids.get(name); if (known !== undefined) return known;
  const low = String(name).toLowerCase(), id = played(r, low, once), c = r.byName?.get(low); whose.set(id, [r, low, once]);
  if (r.byName !== null && c === undefined) { ids.set(name, 0); faults(new Error(), lacks(r, name), "motion-clip"); return 0; }
  owes(id, r.id);
  if (r.byName === null) { if (!r.early.some((x, i) => x === name && r.early[i + 1] === once)) r.early.push(String(name), once, new Error()); return id; }
  if (c.still && at !== null) { c.at ??= at ?? new Error(); if (c.bytes !== null) stills(r, c); }
  if (!c.asked) { c.asked = true; wakes(asked, () => keyed(r, low, c)); }
  ids.set(name, id);
  return id;
}
const storing = (bodies.store = on("draw", () => { for (const t of $changedAt($s1, "motion/morphs")) swells(); begins(); if (storing.wake && telling.length === 0) return "loop"; }));

;$run.rule=2;$module("motion/stored.js",$m,{});
