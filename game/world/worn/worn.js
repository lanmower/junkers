import{me}from"../../../spawn/net/players.mjs";import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{gpu,parts}from"../../../spawn/draw/gpu.mjs";import{Worker,canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{adds as $adds,caught as $caught,held as $held,run as $run,site as $site,woke as $woke}from"../../../spawn/core/run.mjs";import*as $m from"./worn.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("worn/worn.js",148,0),$s1=$site("worn/worn.js",170,1),$s2=$site("worn/worn.js",187,2),$s3=$site("worn/worn.js",188,3),$s4=$site("worn/worn.js",197,4),$s5=$site("worn/worn.js",198,5);


import { bodies } from "../lib/bodies.mjs";
import { sentence } from "../lib/sentence.mjs";
import { lull } from "../lib/lull.mjs";
import { tree } from "../lib/tree.mjs";
import { turnOf, E, quat } from "../lib/turn.mjs";
import { wears, ears } from "./by.js";




const worns = new Map(), alone = new Set(), due = new Set(), owed = new Set(), flying = new Set(), others = new Set(), laid = new Map();
let left = false; const owes = (by) => { owed.add(by); left = true; }, dueIn = (t) => { due.add(t); left = true; }, dues = (t) => { dueIn(t); if (!flying.has(t)) ear?.wake?.(); };

const ours = (t) => (t.player !== undefined && t.player !== null ? t.player === me : hasAuthority(t));
function leaves(t) {
  const by = worns.get(t); if (by === undefined) return;
  worns.delete(t); const L = wears.get(by); if (L === undefined) return;
  L.delete(t); if (L.size === 0) wears.delete(by); owes(by);
}
const three = (v) => [v.x, v.y, v.z];

const holdOf = (t) => { const h = t["worn/hold"]; return h === undefined || h.side === 0 ? null : [h.side, { said: 1, kind: h.kind, lo: three(h.lo), hi: three(h.hi), r: h.r, roll: [h.roll.x, h.roll.y], ...(h.two !== undefined && (h.two.x || h.two.y) ? { two: three(h.two) } : null) }]; };
function holds1(t, side, H, two) {
  const h = t["worn/hold"], roll = H?.roll ?? [0, 0]; if (h.side !== side) h.side = side; if (h.two !== undefined) puts(h.two, two); if (H === null) return;   
  if (h.kind !== H.kind) h.kind = H.kind; puts(h.lo, H.lo); puts(h.hi, H.hi); if (h.r !== Math.fround(H.r)) h.r = H.r; if (h.roll.x !== roll[0]) h.roll.x = roll[0]; if (h.roll.y !== roll[1]) h.roll.y = roll[1];
}
bodies.gloved = (t, side) => { for (const x of wears.get(t) ?? []) if (x.worn?.on === side + "Glove") return true; return false; };

function yields(by) {
  if (by.avatar === undefined || bodies.wears === null) return; const list = [], grips = [];
  for (const t of wears.get(by) ?? []) if (t.worn !== undefined) { list.push(t.worn.on === "bothHands" ? "rightHand" : t.worn.on, t.worn.covers); const g = holdOf(t); if (g !== null) grips.push(g); }
  bodies.wears(by, list, grips);
}



async function formed(t, size, lod) {const $r=$run.rule,$t=$run.thing;try{
  const drawn = parts(t).filter((p) => p.model !== undefined || typeof p.mesh === "function"), solid = drawn.filter((p) => p.pointerEvents !== "none"), ps = solid.length ? solid : drawn, ns = $woke($held(),await $caught( Promise.all(ps.map((p) => gpu.mesh(p.mesh ?? p.model, t, lod ?? bodies.fitLod?.(p.property) ?? 1))),$r,$t));
  return { ps, ns, key: ns.join() + "|" + size.join() };
}finally{$run.rule=$r;$run.thing=$t}}

const shape = async ({ ps, ns }, size, tall) => ({ trees: $woke($held(),await $caught( Promise.all(ns.map((n) => (n === 0 ? null : tree(n)))))), sizes: ps.map((p) => (tall || p.model !== undefined ? [size[1], size[1], size[1]] : size)), box: size });
const cloneTree = (T) => (Array.isArray(T) ? T.map((v) => (ArrayBuffer.isView(v) ? v.slice() : Array.isArray(v) ? cloneTree(v) : v)) : T);
const cloneShape = (s) => ({ ...s, trees: s.trees.map((t) => (t ? cloneTree(t) : t)) });
const buffersOf = (T, out) => { if (!Array.isArray(T)) return; for (let k = 0; k < T.length; k++) { const v = T[k]; if (ArrayBuffer.isView(v)) { if (v.buffer instanceof ArrayBuffer && v.buffer.byteLength > 0) out.add(v.buffer); } else if (Array.isArray(v)) buffersOf(v, out); } };

const reading = new Map(), bodyOf = (f, size, tall) => { const k = f.key + tall; let r = reading.get(k); if (r === undefined) { const p = shape(f, size, tall), done = () => reading.delete(k); p.then(done, done); reading.set(k, (r = { p, n: 0 })); } $z(r.n += $adds(1)); return r.p.then((v) => ($z(r.n -= $adds(1)) === 0 ? v : cloneShape(v))); };
const NOBODY = { key: '', ns: [], ps: [] }, NOTHING = { trees: [], sizes: [], box: null }, grips = new Map(), out = new Map();

let files = null; const later = () => (files ??= Promise.all([$later("worn/places.js", () => import("./places.js")), $later("worn/wearer.js", () => import("./wearer.js")), $later("worn/unseen.js", () => import("./unseen.js"))]).catch((e) => { files = null; throw e; }));
let thread = null, nth = 0;

const asked = new Map(), sent = [], gones = [];

let rest = 0, heard = false, owns = 0; const ends = () => { thread.terminate(); thread = null; sent.length = gones.length = 0; };
function works(d) {
  clearTimeout(rest);
  
  if (thread === null) { const it = (thread = new Worker("worn/fit.js")); heard = false; owns = 0; it.onmessage = (e) => { heard = true; if (e.data.threw === true) owns++; asked.get(e.data.id)(e.data); asked.delete(e.data.id); if (asked.size === 0) rest = setTimeout(ends, lull()); }; it.onerror = (e) => { if (!e.lineno) e.preventDefault(); owns--; setTimeout(() => { if (thread === it && owns < 0) { const all = [...asked.values()], is = heard ? { lost: true } : { at: null, threw: true, why: e.message }; asked.clear(); clearTimeout(rest); ends(); for (const ok of all) ok(is); } }); }; }
  const own = new Set(); if (d.body?.trees) buffersOf(d.body.trees, own); if (d.thing?.trees) buffersOf(d.thing.trees, own);
  return new Promise((ok) => { d.id = ++nth; asked.set(nth, ok); thread.postMessage(d, [...own]); });
}


const told = new Map(), tells = (t, by, e) => { if (!stands(t) || t.worn.by !== by) return; const is = `${t.worn.on} ${e?.message ?? e}`; if (told.get(t) !== is) { told.set(t, is); Promise.reject(sentence("worn-unfit", new Error(`worn: what is worn at a body's ${t.worn.on} is not laid: ${e?.message ?? e}`))); } };
const stands = (t) => t.worn !== undefined && t.worn.by !== null && t.worn.by.at !== undefined && t.size !== undefined && t.worn.by.size !== undefined;


let hung = null; const swings = () => (hung ??= $later("worn/hung.js", () => import("./hung.js")).catch((e) => { hung = null; throw e; }));
const hungBy = (t) => { const h = t.at?.parent; return h && h["worn/hangs"] === t ? h : null; }, hungOn = (t, by) => { const h = hungBy(t); return h !== null && h.at?.parent === by ? h : null; }, carried = (t, by) => t.at.parent === by || hungOn(t, by) !== null;
const rides = (t) => t.worn.by !== null && t.at !== undefined && carried(t, t.worn.by) && t.worn.laid.x !== 0;

async function fit(f, b, key, given, S, tall, lone, part, spin) {const $r=$run.rule,$t=$run.thing;try{
  const W = $woke($held(),await $caught( bodyOf(f, given, false),$r,$t)); let B = lone || sent.includes(key) ? null : $woke($held(),await $caught( bodyOf(b, S, tall),$r,$t));
  
  if (B !== null && sent.includes(key)) B = null;
  E[0] = spin[0]; E[1] = spin[1]; E[2] = spin[2]; turnOf(M, 0); const at = spin.slice(3);
  const r = $woke($held(),await $caught( works({ key, gone: gones.splice(0), body: lone ? NOTHING : B, thing: W, part: { ...part, one: f.ps.some((p) => p.model !== undefined), at: at.some((v) => v !== 0) ? at : null }, turn: [[M[0], M[3], M[6]], [M[1], M[4], M[7]], [M[2], M[5], M[8]]] }),$r,$t));
  
  if (B !== null && thread !== null && r.lost !== true && r.threw !== true && !sent.includes(key)) { sent.push(key); if (sent.length > 8) gones.push(sent.shift()); }
  return r;
}finally{$run.rule=$r;$run.thing=$t}}

const M = new Float64Array(9), puts = (f, v) => { if (!(f.x === Math.fround(v[0]) && f.y === Math.fround(v[1]) && f.z === Math.fround(v[2]))) { f.x = v[0]; f.y = v[1]; f.z = v[2]; } };

const said = (t) => { const s = t.size, { laid, size, rotation, grip } = t.worn; return [three(laid.x !== 0 && s.x === laid.x && s.y === laid.y && s.z === laid.z ? size : s), [...three(rotation), ...(grip ? three(grip) : [0, 0, 0])]]; };

const gripName = (f, spin, part) => [f.key, spin.join(), ...(part.hand ? [part.scale, part.palm, part.tall, part.both] : [JSON.stringify(part)])].join(" "), gripKeep = (name, text) => { if (grips.size > 31) grips.clear(); grips.set(name, text); };
const gripText = (name, fitting) => { const text = grips.get(name); if (text !== undefined) return text; let p = out.get(name); if (p === undefined) { out.set(name, (p = fitting().then(JSON.stringify))); const done = () => out.delete(name); p.then(done, done); } return p; };

bodies.warms = async (t, by, on) => {const $r=$run.rule,$t=$run.thing;try{
  const [{ placed }] = $woke($held(),await $caught( later(),$r,$t)); if (t === undefined) return; const here = $woke($held(),await $caught( placed(by, on),$r,$t)), part = here?.part; if (!part || (part.way !== 'held' && part.way !== 'gloved') || t.size === undefined || by.size === undefined) return;
  const given = three(t.size), spin = [0, 0, 0, 0, 0, 0], f = $woke($held(),await $caught( formed(t, given, 1),$r,$t)), name = gripName(f, spin, part);
  const text = $woke($held(),await $caught( gripText(name, () => fit(f, NOBODY, NOBODY.key, given, three(by.size), here.tall, true, part, spin)),$r,$t)), r = JSON.parse(text); if (r.threw !== true && r.lost !== true) gripKeep(name, text);
}finally{$run.rule=$r;$run.thing=$t}};
async function fits(t) {const $r=$run.rule,$t=$run.thing;try{
  const by = t.worn.by, on = t.worn.on, [given, spin] = said(t);
  
  const still = () => stands(t) && t.worn.by === by && t.worn.on === on;
  const [{ placed }] = $woke($held(),await $caught( later(),$r,$t)); if (!still()) return;
  const S = three(by.size), here = $woke($held(),await $caught( placed(by, on),$r,$t)); if (!still() || here === null) return;
  const { part, tall } = here;
  if (part === null) throw new Error("its wearer could not be read for where it goes");
  const lone = part.way === 'held' || part.way === 'gloved', [b, f] = $woke($held(),await $caught( Promise.all([lone ? NOBODY : formed(by, S), formed(t, given, 1)]),$r,$t)); if (!still()) return;
  
  if (!lone && by.avatar?.home === false && canvas.getContext === undefined) return;
  const all = [lone && by.avatar !== undefined ? by.avatar.drawn : b.key, f.key, on, spin.join(), here.name ?? JSON.stringify(part)].join(" ");
  if (laid.get(t) === all && carried(t, by)) return;
  
  $run.rule=2;const key = b.key, name = lone ? gripName(f, spin, part) : all, text = $woke($held(),await $caught( gripText(name, () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  fit(f, b, key, given, S, tall, lone, part, spin);}finally{$run.rule=$r;$run.thing=$t}}),$r,$t));
  const r = JSON.parse(text);
  
  if (r.lost === true) { const i = sent.indexOf(key); if (i >= 0) sent.splice(i, 1); dues(t); return; }
  if (lone && r.threw !== true) gripKeep(name, text);
  if (!still() || !ours(t)) return;
  if (r.threw === true) throw new Error(`its fitting threw: ${r.why}`);
  
  
  if (r.at === null) { if (b.ns.includes(0) || f.ns.includes(0) || (by.avatar?.home === false && part.hides !== true)) return; throw new Error(part.hides === true ? `the person who wears it hides their ${on}` : f.ns.length ? `what it is worn by has nothing drawn at its ${on}` : "it draws nothing itself"); }
  
  let hold = null;
  if (r.grip && by.avatar !== undefined && bodies.holds) {
    const g = r.grip, side = part.palm, scale = part.hand, to = (L) => L?.map((v) => Math.round(v / scale * 200) / 200), H = { said: 1, kind: g.kind, lo: to(g.lo), hi: to(g.hi), r: Math.round(g.r / scale * 500) / 500, roll: g.roll ?? undefined, two: to(g.two) }, K = $woke($held(),await $caught( bodies.holds(by, side, H),$r,$t)); if (!still() || !ours(t)) return;
    if (K !== null) {
      hold = [side, H];
      const { told, off } = g; r.at = K.turn.map((row, i) => K.at[i] + row[0] * off[0] + row[1] * off[1] + row[2] * off[2]); r.turn = K.turn.map((row) => [0, 1, 2].map((j) => row[0] * told[0][j] + row[1] * told[1][j] + row[2] * told[2][j]));
    }
  }
  
  const sw = (r.hangs || r.grip?.kind === "hangs") && part.bone !== null ? ($woke($held(),await $caught( swings(),$r,$t)))[r.hangs ? "WAIST" : "HUNG"] : null; if (!still() || !ours(t)) return;
  const w = t.worn; if (w.covers !== r.covers) w.covers = r.covers;
  holds1(t, hold?.[0] ?? 0, hold?.[1] ?? null, (hold === null ? r.other : hold[1].two) ?? [0, 0, 0]);
  { const h = t["worn/hold"], kind = sw !== null ? "hangs" : h.side === 0 && h.kind === "hangs" ? "up" : h.kind; if (h.kind !== kind) h.kind = kind; }
  yields(by); laid.set(t, all);
  
  const n = given.map((x, i) => x * r.by[i]), q = quat(r.turn), at = r.at.map((v, i) => v - (part.joint ?? [0, 0, 0])[i]), a = t.at, R = t.rotation;
  puts(w.size, given); puts(w.laid, n); puts(t.size, n);
  
  const was = hungBy(t);
  if (sw !== null) {
    let pv = part.o.map((v, i) => v - (part.joint ?? [0, 0, 0])[i]), to = at.map((v, i) => v - pv[i]), up = q;
    
    if (!r.hangs) { const T = r.grip.told, o = r.grip.off, c = [0, 1, 2].map((j) => -(T[0][j] * o[0] + T[1][j] * o[1] + T[2][j] * o[2])); pv = at.map((v, i) => v + r.turn[i][0] * c[0] + r.turn[i][1] * c[1] + r.turn[i][2] * c[2]); up = quat([T[0].map((v) => -v), T[1], T[2].map((v) => -v)]); to = [-o[0], o[1], -o[2]]; }
    const len = Math.max(0.05, Math.hypot(...to)); let H = was !== null && was.at.parent === by ? was : null;
    if (H === null) { H = $spawnAt($s0, { "motion/body": { rig: sw.id }, at: [by, pv[0], pv[1], pv[2]], bone: part.bone, size: [len, len, len], passable: true, "worn/hangs": t }); if (!H) return; }
    else { const h = H.at; if (Math.abs(h.x - pv[0]) + Math.abs(h.y - pv[1]) + Math.abs(h.z - pv[2]) > 1e-4) H.at = [by, pv[0], pv[1], pv[2]]; if (H.bone !== part.bone) H.bone = part.bone; if (Math.abs(H.size.x - len) > 1e-4) H.size = [len, len, len]; }
    if (t.bone !== sw.bones.hung) t.bone = sw.bones.hung;
    if (a.parent !== H || Math.abs(a.x - to[0]) + Math.abs(a.y - to[1]) + Math.abs(a.z - to[2]) > 1e-4) t.at = [H, to[0], to[1], to[2]];
    if (Math.abs(R.qx * up[0] + R.qy * up[1] + R.qz * up[2] + R.qw * up[3]) < 0.999999) t.rotation = up;
    if (was !== null && was !== H) destroy(was);
    return;
  }
  if (part.bone === null) { if (t.bone !== undefined) $drop(t, "bone"); } else if (t.bone !== part.bone) t.bone = part.bone;
  if (a.parent !== by || Math.abs(a.x - at[0]) + Math.abs(a.y - at[1]) + Math.abs(a.z - at[2]) > 1e-4) t.at = [by, at[0], at[1], at[2]];
  if (Math.abs(R.qx * q[0] + R.qy * q[1] + R.qz * q[2] + R.qw * q[3]) < 0.999999) t.rotation = q;
  if (was !== null) destroy(was);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function seeks(b) {const $r=$run.rule,$t=$run.thing;try{ for (const t of alone) if (t.worn === undefined || t.worn.by !== null) alone.delete(t); else {$run.rule=2;if (t.player === b.player && ours(t)) { t.worn.by = b; alone.delete(t); };$run.rule=$r;};$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}

const mine = (t) => stands(t) && ours(t), meshes = (t) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  mine(t) && dues(t);}finally{$run.rule=$r;$run.thing=$t}};
on("meshed", (mesh, of) => {const $r=$run.rule,$t=$run.thing;try{ wears.get(of)?.forEach(meshes); if (worns.has(of)) {$run.rule=2;meshes(of);;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}});
const lays = (t) => {const $r=$run.rule,$t=$run.thing;try{ const by = t.worn.by; flying.add(t); $run.rule=2;fits(t).catch((e) => due.has(t) || tells(t, by, e)).finally(() => { flying.delete(t); if (due.delete(t)) (mine(t) ? lays : dues)(t); });;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

const laysDue = () => {const $r=$run.rule,$t=$run.thing;try{
  if (!left) return;
  
  $run.rule=2;if (alone.size !== 0) {for (const b of $havingAt($s1, "player", "motion/body")) {$run.thing=b;seeks(b);;};$run.thing=$t;} for (const t of others) if (!stands(t) || rides(t)) others.delete(t); else if (ours(t)) { others.delete(t); dueIn(t); }
  for (const by of owed) { owed.delete(by); yields(by); }
  for (const t of due) if (!flying.has(t)) { due.delete(t); if (mine(t)) lays(t); else if (stands(t) && !t.player && !rides(t)) { others.add(t); ear.wake?.(); } }
  left = due.size + alone.size + others.size !== 0;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};

export { owes, dueIn, seeks, laysDue };

const comes = (t) => {
  const w = t.worn, by = w.by;
  if (worns.get(t) !== by) { later().catch(() => {}); leaves(t); if (by !== null) { worns.set(t, by); let L = wears.get(by); if (L === undefined) wears.set(by, (L = new Set())); L.add(t); } for (const hears of ears.values()) hears(t, by); }
  
  else if (!flying.has(t) && rides(t) && laid.get(t)?.includes(`|${said(t).join(` ${w.on} `)} `)) return;
  if (by !== null) { alone.delete(t); owes(by); dues(t); } else if (t.player) { alone.add(t); left = true; }
  if (hung === null && t["worn/hold"].kind === "hangs") swings().catch(() => {});
};
const ear = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s2, "worn.by", "worn", "worn/hold", "size")) {let $g1=$run.rule=$runs($run.thing=t);comes(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s3, "worn")) {let $g2=$run.rule=$runs($run.thing=t);
    leaves(t); due.delete(t); others.delete(t); laid.delete(t); told.delete(t); if (t.at === undefined) continue;
    $run.rule=2;for (const hears of ears.values()) hears(t, null);
    if (ours(t) && t.worn.laid.x !== 0 && t.size !== undefined) t.size = [t.worn.size.x, t.worn.size.y, t.worn.size.z];
    
    { const H = hungBy(t); if (H !== null && ours(t)) { const h = H.at; t.at = [h.parent, h.x, h.y, h.z]; destroy(H); } }
    if (t.bone !== undefined) $drop(t, "bone");;$run.rule=$g2;
  };$run.rule=$r;$run.thing=$t;
  
  for (const h of $changedAt($s4, "worn/hangs")) {let $g3=$run.rule=$runs($run.thing=h);if (h["worn/hangs"] === null && hasAuthority(h)) destroy(h);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s5, "player", "worn.by")) {let $g4=$run.rule=$runs($run.thing=t);if (!rides(t)) comes(t);;};$run.rule=$r;$run.thing=$t;
  $run.rule=2;laysDue(); return others.size !== 0 || !ear.wake ? "rest" : "loop";
}finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("worn/worn.js",$m,{});
