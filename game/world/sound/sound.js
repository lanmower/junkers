import{AudioContext,canvas}from"../../../spawn/device/device.mjs";import{destroy,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt,time}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./sound.js";$run.rule=3;const $s0=$site("sound/sound.js",74,0),$s1=$site("sound/sound.js",74,1),$s2=$site("sound/sound.js",85,2);

import { sentence } from "../lib/sentence.mjs";
let core = null, asked = false, context = null, hears = null;


let odd = false;
const waits = [], LOOPS = /-loop\.\w+$/, says = (name, e) => { odd = true; Promise.reject(sentence(name, e)); return NaN; }, no = (name, of, v) => says("sound-number", new Error(`lib/sound: "${name}" is asked at ${of} that is no number: ${v}`)),
  short = (name, n) => says("sound-place", new Error(`lib/sound: "${name}" is asked at a place of ${n} numbers: a place is a thing or [space, x, y, z]`));

export function speaker() { (context ??= new AudioContext({ latencyHint: "balanced" })).onstatechange = wakes; return context; }

export let MUSIC, GROUPS, named, EAR = [0, 0, 0, 0], listens = () => false, lies = listens, loud = () => 0;
export const BED = 0.08, FROM = new Float64Array(8), mixed = (m) => ({ MUSIC, GROUPS, named } = m), eared = (m) => ({ EAR, listens, lies, loud } = m),
  
  told = (name, of, v) => (typeof v === "number" && v < 1 / 0 && v > -1 / 0 ? v : no(name, of, v)),
  
  first = { set hears(f) {const $r=$run.rule,$t=$run.thing;try{ hears = f; $run.rule=2;wakes();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}} };
export const leads = () => first.leads?.() ?? null, yields = (file, seconds) => first.yields?.(file, seconds);


function place(n, w) {
  if (w == null || typeof w.at === "object") return w;
  const l = w.x === undefined; if (l && !(w.length >= 4)) return Array.isArray(w) || ArrayBuffer.isView(w) ? short(n, w.length) : w;
  const p = !l ? [w.space, w.x, w.y, w.z] : w.length === 4 && Array.isArray(w) ? w : [w[0], w[1], w[2], w[3]];
  for (let k = 0; k < 4; k++) told(n, "a place", p[k]);
  return p;
}

class Sound {
  constructor(name, where, how) {
    odd = false; const n = (this.name = `${name}`); this.where = place(n, where); let g = 1, r = 1, v;
    if (how != null) { if ((v = how.gain) != null) g = told(n, "a gain", v); if ((v = how.rate) != null) r = told(n, "a rate", v); }
    this.g = g; this.r = r;
    const loop = how?.loop ?? LOOPS.test(n), group = how?.group, front = told(n, "a front", how?.front ?? 0); this.voice = null; this.id = 0;
    if (loop !== false) { this.loop = loop; this.group = group; this.front = front; this.of = null; } else { if (group !== undefined) this.group = group; if (front !== 0) this.front = front; }
    if (odd) { this.gone = true; this.where = undefined; this.g = this.r = 1; if (front !== front) this.front = 0; }
  }
  get gain() { return this.g; }
  set gain(to) { const v = told(this.name, "a gain", +to), s = this.of?.sound?.loop; if (v !== v) return; this.g = v; if (s && s.gain !== Math.fround(v)) s.gain = v; core?.sets(this); }
  get rate() { return this.r; }
  set rate(to) { const v = told(this.name, "a rate", +to), s = this.of?.sound?.loop, was = this.r; if (v !== v) return; this.r = v; try { core?.sets(this); } catch (e) { this.r = was; throw e; } if (s && s.rate !== Math.fround(v)) s.rate = v; }
  get playing() { return !this.gone && (this.voice !== null ? this.voice.id === this.id && !this.voice.over : core === null || core.comes(this)); }
  stop(seconds = 0.03) { this.gone = true; core?.stops(this, seconds); if (this.of !== null) destroy(this.of); }
}
Object.assign(Sound.prototype, { loop: false, front: 0, gone: false, of: null });

export const looped = new Map(),
  
  kept = { holds() {}, takes(words) { kept.words = words; } };
export function loop(t, mine) {
  const s = t.sound.loop, gain = s.gain, rate = s.rate; let h = looped.get(t);
  if (!h || h.gone) looped.set(t, (h = mine ?? new Sound(s.name, undefined, { loop: true })));
  
  h.of = t;
  if (Math.fround(h.g) !== gain || Math.fround(h.r) !== rate) { h.g = gain; h.r = rate; core?.sets(h); }
  h.front = s.front; return h;
}
export function retold(h, t = h.of) {
  const s = t.sound.loop; if (s.of === null && t.at !== undefined) return h.stop(0.1), false;
  const where = s.of ?? (s.space === 0 ? undefined : [s.space, s.x, s.y, s.z]), group = s.group || undefined;
  if (h.name === s.name && h.group === group && `${h.where ?? ""}` === `${where ?? ""}`) return false;
  h.name = s.name; h.group = group; h.where = where; return true;
}


export function sound(name, where, how) {
  const h = new Sound(name, where, how), at = h.where;
  if (name == null) { Promise.reject(sentence("sound-ask", new Error(`lib/sound: a sound is asked for by no name: ${name}`))); h.gone = true; return h; }
  if (h.gone) return h;
  if (!h.loop) { if (kept.holds(h)) return h; if (core !== null) core.plays(h); else { h.born = time.now; waits.push(h); } if (!h.voice && Array.isArray(at)) h.where = at.slice(); return h; }
  const no = core?.lacks(h); if (no) throw sentence("sound-ask", new Error(no));
  const on = (h.where = typeof at?.at === "object" ? at : null), p = (on ? null : at) ?? [0, 0, 0, 0];
  const l = { name: h.name, group: h.group ?? "", gain: h.g, rate: h.r, front: h.front, of: on, space: p[0], x: p[1], y: p[2], z: p[3] }, t = on ? $spawnAt($s0, { "sound/loop": l, at: [on, 0, 0, 0] }) : $spawnAt($s1, { "sound/loop": l }), s = t.sound.loop, was = looped.get(t);
  
  
  if (was !== undefined && was.name !== h.name) { if (s.gain !== Math.fround(h.g)) s.gain = h.g; if (s.rate !== Math.fround(h.r)) s.rate = h.r; if (s.front !== Math.fround(h.front)) s.front = h.front; }
  const is = loop(t, h);
  
  if (s.gain === Math.fround(h.g)) is.g = h.g; if (s.rate === Math.fround(h.r)) is.r = h.r; return is;
}
export function loopEnds(t) { const h = looped.get(t); looped.delete(t); return h; }
export function works(m) { core = m; waits.splice(0).forEach(m.plays); }

for (const t of $havingAt($s2, "sound/loop")) {let $g0=$run.rule=$runs($run.thing=t);loop(t);;};$run.rule=3;$run.thing=null;

const wakes = () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  heard?.wake?.();}finally{$run.rule=$r;$run.thing=$t}};
$run.rule=2;const heard = on("frame", () => {const $r=$run.rule,$t=$run.thing;try{
  
  $run.rule=2;if (!asked && canvas.drawn && ((context ?? speaker()).state === "running" || canvas.painted || waits.length !== 0 || looped.size !== 0)) { asked = true; $later("sound/once.js", () => import("./once.js")); $later("sound/core.js", () => import("./core.js")); $later("sound/eared.js", () => import("./eared.js")).then(eared); }
  if (asked && (!hears || (leads() && context.state !== "running"))) return wakes() ?? "tick";
  hears?.(core === null);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});;$run.rule=3;

;$run.rule=2;$module("sound/sound.js",$m,{});
