import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,groupOf,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt,time,watch,worldPosition}from"../../../spawn/core/world.mjs";import{gpu,mainCamera,parts}from"../../../spawn/draw/gpu.mjs";import{WeakMap}from"../../../spawn/core/weak.mjs";import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{files}from"../../../spawn/device/device.mjs";import{me}from"../../../spawn/net/players.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./motion.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("motion/motion.js",91,0),$s1=$site("motion/motion.js",120,1),$s2=$site("motion/motion.js",121,2),$s3=$site("motion/motion.js",185,3),$s4=$site("motion/motion.js",372,4),$s5=$site("motion/motion.js",379,5),$s6=$site("motion/motion.js",507,6),$s7=$site("motion/motion.js",836,7),$s8=$site("motion/motion.js",840,8),$s9=$site("motion/motion.js",842,9),$s10=$site("motion/motion.js",848,10),$s11=$site("motion/motion.js",851,11),$s12=$site("motion/motion.js",854,12),$s13=$site("motion/motion.js",858,13),$s14=$site("motion/motion.js",866,14),$s15=$site("motion/motion.js",868,15),$s16=$site("motion/motion.js",869,16),$s17=$site("motion/motion.js",877,17),$s18=$site("motion/motion.js",880,18),$s19=$site("motion/motion.js",1041,19),$s20=$site("motion/motion.js",1196,20),$s21=$site("motion/motion.js",1328,21),$s22=$site("motion/motion.js",1375,22),$s23=$site("motion/motion.js",1510,23),$s24=$site("motion/motion.js",1898,24),$s25=$site("motion/motion.js",1995,25),$s26=$site("motion/motion.js",2186,26),$s27=$site("motion/motion.js",2191,27),$s28=$site("motion/motion.js",2194,28),$s29=$site("motion/motion.js",2199,29),$s30=$site("motion/motion.js",2202,30),$s31=$site("motion/motion.js",2205,31),$s32=$site("motion/motion.js",2218,32),$s33=$site("motion/motion.js",2227,33),$s34=$site("motion/motion.js",2232,34),$s35=$site("motion/motion.js",2233,35),$s36=$site("motion/motion.js",2234,36),$s37=$site("motion/motion.js",2236,37),$s38=$site("motion/motion.js",2246,38),$s39=$site("motion/motion.js",2251,39),$s40=$site("motion/motion.js",3001,40),$s41=$site("motion/motion.js",3004,41),$s42=$site("motion/motion.js",3029,42),$s43=$site("motion/motion.js",3039,43),$s44=$site("motion/motion.js",3040,44),$s45=$site("motion/motion.js",3041,45),$s46=$site("motion/motion.js",3042,46);motionPhase.wgsl=`fn motionPhase(rate: f32, age: f32, lead: f32) -> f32 {
  return ((rate * age) + lead);
}`;motionFade.wgsl=`fn motionFade(age: f32, fade: f32) -> f32 {
  let x: f32 = min(1.0, max(0.0, (age / max(abs(fade), 1e-9))));
  let s: f32 = ((x * x) * (3.0 - (2.0 * x)));
  return select(select((1.0 - s), s, (fade > 0.0)), 1.0, (fade == 0.0));
}`;motionWeight.wgsl=`fn motionFade_1cxc7x9(age: f32, fade: f32) -> f32 {
  let x: f32 = min(1.0, max(0.0, (age / max(abs(fade), 1e-9))));
  let s: f32 = ((x * x) * (3.0 - (2.0 * x)));
  return select(select((1.0 - s), s, (fade > 0.0)), 1.0, (fade == 0.0));
}
fn motionWeight(weight: f32, fade: f32, age: f32, out: f32, left: f32, gone: f32) -> f32 {
  return (((weight * motionFade_1cxc7x9(age, fade)) * motionFade_1cxc7x9(left, max(out, 0.0))) * (1.0 - motionFade_1cxc7x9(gone, max(fade, 0.000001))));
}
fn motionFade(age: f32, fade: f32) -> f32 {
  let x: f32 = min(1.0, max(0.0, (age / max(abs(fade), 1e-9))));
  let s: f32 = ((x * x) * (3.0 - (2.0 * x)));
  return select(select((1.0 - s), s, (fade > 0.0)), 1.0, (fade == 0.0));
}`;motionDies.wgsl=`fn motionDies(pull: f32, long: f32) -> f32 {
  return sqrt(((1.5 * pull) / long));
}`;














import { bodies } from "../lib/bodies.mjs";
import { eye } from "../lib/eye.mjs";
import { riders } from "../lib/riders.mjs";
import { mul, turns, ordered, asFiled, timesX, timesY, timesZ, timesW, axis } from "../lib/rests.mjs";
import { shaped } from "../lib/shaped.mjs";
import { sentence } from "../lib/sentence.mjs";
import { own } from "../physics/share.js";
import { larger, grown } from "../lib/larger.mjs";
import { ROWS, SEATS, home, lengthens } from "./skin.js";
import { GROUP, CAME, listed as lanes } from "./bones.js";
import { KEPT, FOOT, ALIVE, handsOver, hears, tallOf } from "./goes.js";
import { SOUGHT, many, posed as tallied, tallies, untallied } from "./tally.js";
import { sides, faults } from "./words.js";
import { motionLeap } from "./leap.js";
import { PARTS, PARTROWS } from "./limp.js";
import "./palm.js";
import "./footed.js"; import "./solver.js"; import "./went.js";
import { idOf, motionId, lowId, wideId, idIn } from "./ids.js";
export { idOf };
import "../lib/beside.mjs";


const yet = (() => { let shut = false; on("end", () => { shut = true; }); return (f) => (a, b) => { if (!shut) f(a, b); }; })();






const RIG = 8, BONE = 16, LIMB = 8, LOOSE = 8, GIVE = 8, HEAD = 8, NONE = 0xffffffff, HELD = 3, WALK = 4, VIEWS = idOf("/views");



const BLOCKS = 1;
const tableLeft = on("end", () => ({ blocks: BLOCKS, data, rooms, freed, loose, unfits, roomOf, spans, raised, fits }));
const tableWas = tableLeft?.blocks === BLOCKS ? tableLeft : undefined;
const tabled = () => {
  let d = tableWas?.data; try { d = buffers.motionData; } catch {  }
  if (d === undefined) { d = new Uint32Array(4096); d[0] = 10; d[1] = 63; d[7] = 10 + 128; d[9] = VIEWS; }
  else if (d[7] === 0) { d[7] = d.length; for (let i = 0; i <= d[1]; i++) if (d[d[0] + i * 2] !== 0) d[6]++; }
  return d;
};
let data = tabled(), f32 = new Float32Array(data.buffer), i16 = new Int16Array(data.buffer), u8 = new Uint8Array(data.buffer);

const spans = tableWas?.spans ?? (data[9] === VIEWS ? [0, 2, 8, 2] : [0, 2]), raised = tableWas?.raised ?? [];
function span(a, at, n) { const k = a.length; if (k && a[k - 2] + a[k - 1] === at) a[k - 1] += n; else a.push(at, n); }
let sampleRevision = 0;
function wrote(at, n) { span(spans, at, n); sampleRevision++; rouses(); }
function send(v, a) { for (let i = 0; i < a.length; i += 2) gpu.writeBuffer(v, a[i], a[i + 1]); a.length = 0; }

const rouses = () => bodies.frame?.wake?.();

const single = (at) => { while (Math.fround(at) !== at) at++; return at; };

const rooms = tableWas?.rooms ?? new Map(), freed = tableWas?.freed ?? [], loose = tableWas?.loose ?? [], unfits = tableWas?.unfits ?? new Map();
function rids(at) { const n = rooms.get(at); if (n === undefined) return; rooms.delete(at); loose.push(at, at + n); rouses(); }
function roomed(t) {
  const release = (from, to) => {
    data[from] = 0; wrote(from, 1);
    let k = 0; while (freed[k + 1] < from) k += 2;
    if (freed[k + 1] === from) [from] = freed.splice(k, 2);
    if (freed[k] === to) [, to] = freed.splice(k, 2);
    freed.splice(k, 0, from, to);
  };
  if (t !== undefined) {
    const cur = t["motion/body"]?.own ?? 0, had = unfits.get(t);
    if (had !== undefined && had !== cur) {
      unfits.delete(t);
      const rec = unfits.get(had);
      if (rec?.by) { rec.by.delete(t); if (rec.by.size === 0) { unfits.delete(had); release(had, rec.to); } }
    }
    if (cur !== 0 && cur !== had) { const add = unfits.get(cur); if (add?.by) { add.by.add(t); unfits.set(t, cur); } }
    return;
  }
  const byOwn = new Map();
  for (const b of $havingAt($s0, "motion/body")) { const o = b.motion.body.own; if (o !== 0) { let s = byOwn.get(o); if (s === undefined) byOwn.set(o, (s = new Set())); s.add(b); } }
  for (let i = 0; i < loose.length; i += 2) {
    const from = loose[i], to = loose[i + 1], by = byOwn.get(from);
    if (by !== undefined) { unfits.set(from, { to, by }); for (const b of by) unfits.set(b, from); continue; }
    release(from, to);
  }
  loose.length = 0;
}
function takes(n) {
  if (!(n >= 0 && n % 1 === 0)) throw sentence("motion-count", new Error(`motion: a rig or a motion of ${n} words: it has bones, keys and blends by whole numbers`));
  for (let i = 0; i < freed.length; i += 2) { const at = single(freed[i]), top = at + n; if (top > freed[i + 1]) continue; if (top === freed[i + 1]) freed.splice(i, 2); else freed[i] = top; data.fill(0, at, top); rooms.set(at, n); return at; }
  const at = single(data[7]), top = at + n; rooms.set(at, n);
  if (top > data.length) { data = buffers.motionData = larger(data, top); f32 = new Float32Array(data.buffer); i16 = new Int16Array(data.buffer); u8 = new Uint8Array(data.buffer); }
  data.fill(0, at, top); data[7] = top; return at;
}


const sizes = new Map(), roomOf = tableWas?.roomOf ?? new Map(), names = new Map();



const olden = new Set(tableWas?.rooms.keys()), leaving = { held: true };

function leaves(gone) {
  if (leaving.held || olden.size === 0 || (gone !== undefined && !olden.has(roomOf.get(gone)))) return;
  
  const holds = new Set([data[0]]), saying = new Set([VIEWS, ...names.keys()]), worn = new Set();
  for (const id of said.keys()) saying.add(-id);
  for (const m of [...motions.values(), ...cut.values(), ...orders.values()]) holds.add(m.at);
  for (const t of $havingAt($s1, "motion/body")) { const { own: n, rig: id } = t.motion.body, f = fits.get(n); if (f !== undefined) holds.add(n); worn.add(f?.id ?? id); }
  for (const o of $havingAt($s2, "motion/over")) worn.add(-idIn(o.motion.over));
  for (const n of [...fits.keys()]) if (olden.has(n) && !holds.has(n)) unfit(n);
  let went = false;
  for (const [id, at] of [...roomOf]) if (saying.has(id)) holds.add(at); else if (!worn.has(id) && !holds.has(at)) { roomOf.delete(id); went ||= id > 0; }
  const stay = new Set(roomOf.values());
  for (const at of olden) if (holds.has(at) || !stay.has(at)) { olden.delete(at); if (!holds.has(at)) rids(at); }
  if (!went) return;
  
  const dir = data[0], n = data[1] * 2 + 2, was = data.slice(dir, dir + n); data.fill(0, dir, dir + n); data[6] = 0;
  for (let i = 0; i < n; i += 2) if (roomOf.has(was[i])) { data.set(was.subarray(i, i + 2), paired(dir, data[1], was[i])); data[6]++; }
  wrote(dir, n); widens(0);
}

const paired = (dir, mask, id) => { let slot = id & mask; while (data[dir + slot * 2] !== 0 && data[dir + slot * 2] !== id) slot = (slot + 1) & mask; return dir + slot * 2; };
function blocks(id, name, n) {
  if (names.has(id) && names.get(id) !== name) throw sentence("motion-twin", new Error(`motion: "${name}" and "${names.get(id)}" share an id: rename one`));
  names.set(id, name); sizes.set(id, n);
  const had = roomOf.get(id); if (rooms.get(had) >= n) return had;
  const at = takes(n); roomOf.set(id, at); if (id < 0) return at;
  let pair = paired(data[0], data[1], id);
  if (data[pair] === 0) { data[pair] = id; if (++data[6] * 4 > data[1] + 1 || ((pair - data[0]) / 2 - id & data[1]) >= WALK) widens(WALK); pair = paired(data[0], data[1], id); }
  data[pair + 1] = at; wrote(pair, 2);
  return at;
}

function widens(f) {
  for (;; f = 0) {
    const was = data[0], mask = data[1];
    for (let i = 0; i <= mask; i++) if (data[was + i * 2] !== 0) f = Math.max(f, i - data[was + i * 2] & mask);
    if (f < WALK) return;
    const dir = takes(mask * 4 + 4);
    for (let i = was; i < was + mask * 2 + 2; i += 2) if (data[i] !== 0) data.copyWithin(paired(dir, mask * 2 + 1, data[i]), i, i + 2);
    data[0] = dir; data[1] = mask * 2 + 1; wrote(0, 2); wrote(dir, mask * 4 + 4);
  }
}
widens(0);


const Q = new Float64Array(4), A = new Float64Array(4), V = new Float64Array(3);
function euler(x, y, z, out, o = 0) {
  const cx = Math.cos(x / 2), sx = Math.sin(x / 2), cy = Math.cos(y / 2), sy = Math.sin(y / 2), cz = Math.cos(z / 2), sz = Math.sin(z / 2);
  out[o] = cy * sx * cz + sy * cx * sz; out[o + 1] = sy * cx * cz - cy * sx * sz; out[o + 2] = cy * cx * sz - sy * sx * cz; out[o + 3] = cy * cx * cz + sy * sx * sz;
}
const unit = () => { const l = Math.hypot(Q[0], Q[1], Q[2], Q[3]) || 1; Q[0] /= l; Q[1] /= l; Q[2] /= l; Q[3] /= l; };
const back = (q, o, out) => { out[0] = -q[o]; out[1] = -q[o + 1]; out[2] = -q[o + 2]; out[3] = q[o + 3]; };
function listOf(map, key) { let list = map.get(key); if (list === undefined) map.set(key, (list = [])); return list; }
const mannered = (to, how) => [how?.heft, how?.lively, how?.mood].forEach((m, i) => { f32[to + 3 + i] = Math.max(-1, Math.min(1, m ?? 0)); });
const copied = (from, at, n, to, into = f32) => { for (const end = Math.min(at + n, from.length); at < end; ) into[to++] = from[at++]; };
const sliced = (at, n, of = data) => { const a = []; for (let i = 0; i < n; i++) a[i] = of[at + i]; return a; };
const far = (a, b) => Math.hypot(f32[a] - f32[b], f32[a + 1] - f32[b + 1], f32[a + 2] - f32[b + 2]);
const sized = (t, r) => { const z = t.size, y = tallOf(t); return r.tall || z === undefined ? [y, y, y] : [z.x, y, z.z]; };

export const heldOf = (r) => data[r.at + 5] + r.count * GIVE;
const tipOf = (R, o) => { const c = (data[o + 15] & 4095) - 1; return c < 0 ? o : R + RIG + c * BONE; };
export { mul, turns };


const rigs = new Map(), waits = new Map();
const UNPOSED = ROWS - 1, bare = new Map();

const seatsFor = (key) => { const all = waits.get(key) ?? empty; waits.delete(key); for (const t of all) seats(t); };

const unposes = (t) => { const rig = t.motion.body.rig, is = boned(t) && (modelsOf(t).length > 1 ? bare.get(rig) !== true : !bare.has(rig)); if (t.skeleton === (is ? 0 : UNPOSED)) t.skeleton = is ? UNPOSED : 0; };

export function rigless(id, none) {const $r=$run.rule,$t=$run.thing;try{ bare.set(id, none); for (const t of $havingAt($s3, "motion/body")) {let $g0=$run.rule=$runs($run.thing=t); const b = t.motion.body; if (b.rig !== id) { if (none && modelsOf(t).includes(id)) seats(t, true); } else if (t.skeleton === UNPOSED && (none || modelsOf(t).length < 2)) t.skeleton = 0; };$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}


const STRAIGHT = 0.05, RIGGED = 0.2;
const SMALL = 0.1;

const DEEP = 32;

const HIP = 0.6;

const HEEL = 0.6;

const rowsOf = (bones, loose, holds) => ROWS + bones * 2 + loose * 2 + CAME + (holds === 0 ? 0 : 2 + holds * 6);


const bonesAs = (A, a, B, b, n) => { for (let i = 0; i < n; i++) if ((i & 15) < 14 && A[a + i] !== B[b + i]) return false; return true; };
export function rig(name, bones, how) {
  const id = idOf(name), list = ordered(name, bones), was = rigs.get(id), wrong = (why) => new Error(`rig ${name}: ${why}`);
  const count = list.length, index = Object.create(null), limbs = [], lax = (n) => bones[n].loose > 0, loose = list.filter(lax), fold = how?.fold ?? 0.4, high = !!how?.high, tall = high || !!how?.tall;
  if (count === 0) throw sentence("motion-bone", wrong("has no bones: bones is a plain object mapping each bone's name to { at, parent }"));
  if (!(fold >= 0 && fold <= 1)) throw sentence("motion-fold", wrong(`fold ${fold}: it is 0 to 1`));
  list.forEach((n, i) => { index[n] = i; });
  const numbered = (n) => { if (index[n] === undefined) throw sentence("motion-bone", wrong(`no bone "${n}"`)); return index[n]; };
  [how?.legs, how?.arms, how?.wings].forEach((all, i) => { for (const l of all ?? []) limbs.push([l, [1, 0, 2][i]]); });
  const chains = (how?.chains ?? []).map((c) => c.map(numbered)), wheels = (how?.wheels ?? []).map(numbered);
  
  
  const of = (kind) => limbs.filter(([, k]) => k === kind), spot = (n) => bones[list[numbered(n)]].at, lies = [1, 0, 2].flatMap((kind) => sides(of(kind).map(([l]) => [spot(l[0]), spot(l[l.length > 3 ? 3 : 2])])));
  
  
  
  const up = (n) => (bones[n].parent === undefined ? -1 : index[bones[n].parent]), kidsOf = new Map(), kids = (n) => kidsOf.get(n) ?? [], overs = [], over = (b) => (b < 0 ? [] : (overs[b] ??= [b, ...over(up(list[b]))])), kin = list.map(() => []); list.forEach((n, j) => { const by = bones[n].parent; kidsOf.get(by)?.push(n) ?? kidsOf.set(by, [n]); for (let p = up(n); p >= 0; p = up(list[p])) kin[p].push(j); });
  const kinOf = (b, k = kin[b]) => { const bits = [0, 0, 0, 0], runs = []; if (k.every((c) => c < 128)) for (const c of k) { bits[c >> 5] |= 1 << (c & 31); const r = runs.length - 2; if (r >= 0 && runs[r] + runs[r + 1] === c) runs[r + 1]++; else runs.push(c, 1); } return [...bits, runs.length / 2, ...runs]; };
  const handOf = (hand, fingers) => {
    if (fingers === undefined) return [];
    const H = bones[hand].at, from = (n) => bones[n].at.map((x, i) => x - H[i]), way = from(fingers), T = kinOf(index[hand]), long = (v) => Math.hypot(...v), off = (n) => { const d = from(n), along = d.reduce((s, x, i) => s + x * way[i], 0) / long(way); return long(d) ** 2 - along * along; }, most = (list, f) => list.reduce((a, b) => (f(b) > f(a) ? b : a)), thumb = most(kids(hand), (n) => -long(from(n))), side = most(kids(hand).filter((n) => n !== thumb || kids(hand).length === 1), off);
    const lines = kids(hand).map((n) => { const line = [n]; for (let k = kids(n); k.length; k = kids(k[0])) line.push(...k); return line; }), plain = T[4] && lines.every((l) => l.length < 4 && l.every((n, i) => i === 0 || bones[n].parent === l[i - 1]));
    return [numbered(fingers), numbered(thumb), ...T, numbered(side), ...(plain ? [lines.length, ...lines.flatMap((l) => [0, 1, 2].map((i) => (l[i] === undefined ? NONE : index[l[i]])))] : [0])];
  };
  
  const live = how?.live, most = live?.laid ?? count, fallsBy = live?.falls?.map(numbered), goes = live === undefined && limbs.length + chains.length + wheels.length !== 0, ends = of(1), pairs = Math.max(0, ...ends.map((_, i) => lies[i].row + 1));
  if (live !== undefined) {
    if (!(live.rows >= 0 && live.pass > 1 && live.pass < 16)) throw sentence("motion-live", wrong(`live is { rows, settles, pass }: the rows a pass of your own keeps a body, and its number, 2 to 15 (1 is the going's)`));
    if (live.laid !== undefined && !(Number.isInteger(live.laid) && live.laid >= 0 && live.laid <= count)) throw sentence("motion-live", wrong(`live.laid is the number of the first of its bones that pass stores itself, 0 to ${count}`));
    (() => { for (const r of rigs.values()) if (r.pass === live.pass && r.id !== id) throw sentence("motion-live", wrong(`its pass's number, ${live.pass}, is rig ${r.name}'s`)); })();
  }
  
  const alone = !goes && live === undefined && list.every((n, i) => over(i).length <= DEEP && ((bones[bones[n].parent]?.loose > 0) ? lax(n) : bones[n].parent !== undefined || !lax(n)));
  if (fallsBy?.length > PARTS) throw sentence("motion-live", wrong(`a limp body falls by ${PARTS} bones at most, and live.falls names ${fallsBy.length}`));
  const held = how?.holds ?? [], holds = held.map((l) => l.map(numbered)); (() => { if (alone) for (const l of held) limbs.push([l, HELD]); })();
  const limbsAt = RIG + count * BONE, looseAt = limbsAt + limbs.length * LIMB, goesAt = looseAt + loose.length * LOOSE, going = [...chains.flatMap((c) => [c.length, ...c]), ...wheels], givesAt = goesAt + 6 + going.length, heldAt = givesAt + count * GIVE, handsAt = heldAt + 1 + holds.length * 3, hands = limbs.map(([l, ground]) => (ground === 0 ? handOf(l[2], live?.palms?.[l[2]]) : [])), bad = list.map((_, a) => [a, ...kin[a]].some((d) => d >= most || limbs.some(([l]) => l.slice(0, 3).includes(list[d])))), below = list.map((_, i) => { const T = kinOf(i, kin[i].filter((c) => !over(c).some((a) => a > i && bad[a]))); return i && T[4] ? T : []; }), len = handsAt + [...hands, ...below].flat().length, hadBones = was !== undefined && was.count === count ? data.slice(was.at + RIG, was.at + limbsAt) : null, at = blocks(id, name, len), bone = (i) => at + RIG + i * BONE;
  data[at] = count; f32[at + 1] = how?.scale ?? 1; data[at + 2] = limbs.length; f32[at + 3] = how?.lean ?? 1; data[at + 4] = loose.length | (tall ? 0x10000 : 0) | (goes || live !== undefined ? 0x20000 : 0) | ((live?.pass ?? +goes) << 20) | (high ? 0x40000 : 0) | (alone ? 0x80000 : 0); data[at + 5] = at + givesAt;
  
  if (goes && !ends.length) data[at + 4] |= Math.min(255, Math.ceil(16 * Math.max(...list.flatMap((n) => bones[n].at.map(Math.abs))))) << 24;
  data[at + 6] = at + limbsAt; data[at + 7] = at + looseAt;
  
  
  const onto = (kind) => of(kind).map(([l]) => Math.max(up(l[0]), 0)), tops = onto(1), trunk = tops.length === 2 ? over(tops[0]).find((b) => [...tops, ...onto(0)].every((c) => over(c).includes(b))) ?? 0 : tops.length !== 0 && tops.every((b) => b === tops[0]) ? tops[0] : 0;
  mannered(at + goesAt, how);
  data.set(going, at + goesAt + 6); data[at + goesAt] = chains.length; data[at + goesAt + 1] = wheels.length | (how?.restless ? 0x10000 : 0); data[at + goesAt + 2] = trunk;
  
  let lame = "";
  list.forEach((n, i) => {
    const b = bones[n], o = bone(i), p = up(n), po = bone(p), r = b.rotation, size = b.size > 0 && b.size < Infinity ? b.size : 1; if (b.size !== undefined && size !== b.size) lame = n;
    for (let k = 0; k < 3; k++) if (b.at[k] - b.at[k] === 0) f32[o + k] = b.at[k]; else { lame = n; f32[o + k] = p < 0 ? 0 : f32[po + k]; }
    data[o + 3] = p;
    if (b.turn) for (let k = 0; k < 4; k++) Q[k] = b.turn[k]; else euler(r ? r[0] : 0, r ? r[1] : 0, r ? r[2] : 0, Q);
    if (!(Q[0] ** 2 + Q[1] ** 2 + Q[2] ** 2 + Q[3] ** 2 > 0)) { lame = n; Q[0] = Q[1] = Q[2] = 0; Q[3] = 1; }
    f32.set(Q, o + 4);
    if (p < 0) f32.set(Q, o + 8);
    else { back(f32, po + 4, A); mul(A, 0, Q, 0, f32, o + 8); }
    f32[o + 12] = size; f32[o + 13] = size / (p < 0 ? 1 : f32[po + 12]);
    data[o + 14] = 0;
    
    data[o + 15] = 0; if (p >= 0 && data[po + 15] === 0 && Math.hypot(b.at[0] - f32[po], b.at[1] - f32[po + 1], b.at[2] - f32[po + 2]) > 1e-5) data[po + 15] = i + 1;
  });
  if (lame) faults(new Error(), `rig ${name}: bone "${lame}": its place, its turn and its size are numbers, its turn not nought and its size over 0: it has its parent's place, no turn and a size of 1 where they are not`);
  let lo = handsAt;
  limbs.forEach(([l, ground], j) => {
    const o = at + limbsAt + j * LIMB, [u, m, e] = l.map(numbered), A = bone(u), K = bone(m), E = bone(e);
    
    const d = [0, 1, 2].map((k) => f32[E + k] - f32[A + k]), dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1, s = [0, 1, 2].reduce((x, k) => x + (f32[K + k] - f32[A + k]) * d[k], 0) / dd, first = far(K, A);
    const rests = [0, 1, 2].map((k) => f32[K + k] - f32[A + k] - s * d[k]), off = Math.hypot(...rests), front = [0, 0, ground ? -1 : 1].map((x, k) => x - ((ground ? -d[2] : d[2]) * d[k]) / dd), wide = Math.hypot(...front) || 1, fore = rests.reduce((x, v, k) => x + (v * front[k]) / wide, 0);
    const pole = Math.sqrt(Math.max(off * off - fore * fore, 0)) > RIGGED * first ? rests.map((x) => x / off) : front.map((x) => (fore < -RIGGED * first ? -x : x) / wide);
    data[o] = u; data[o + 1] = m; data[o + 2] = e; data[o + 3] = ground; f32.set(pole, o + 4);
    data[o + 7] = ((lies[j]?.side ?? 0) + 1) | (ground === 1 ? (lies[j].row << 2) | (pairs << 9) | ((l.length > 3 ? numbered(l[3]) + 1 : 0) << 16) : ((hands[j].length && lo) << 4)); data.set(hands[j], at + lo); lo += hands[j].length;
    if (ground !== HELD) [u, m, e].forEach((b, part) => { data[bone(b) + 14] |= ((j + 1) << 21) | ((part + 1) << 4); });
  });
  
  data[at + heldAt] = holds.length;
  holds.forEach((l, j) => l.forEach((b, part) => { data[at + heldAt + 1 + j * 3 + part] = b; if (alone) data[bone(b) + 15] |= ((j + 1) << 14) | ((part + 1) << 12); }));
  
  
  let lulls = 1.5, settles = live !== undefined ? Math.max(1.5, live.settles ?? 0) : goes ? ALIVE + 1 : 1.5;
  const long = list.map((n, i) => { const o = bone(i), c = tipOf(at, o), p = data[o + 3]; return c !== o ? far(c, o) : p !== NONE ? far(bone(p), o) : 1; });
  
  
  const tips = list.map((n, i) => (kids(n).length ? 0 : long[i]));
  list.forEach((_, i) => { const all = [i, ...kin[i]]; if (data[bone(i) + 3] !== NONE && !all.some((d) => data[bone(d) + 14] >>> 21 !== 0) && Math.max(...all.map((d) => tips[d] + far(bone(d), bone(i)))) <= SMALL) data[bone(i) + 14] |= 1 << 20; });
  (() => { for (let i = most; i < count; i++) data[bone(i) + 14] |= 1 << 17; })();
  
  if (goes) { const turned = [trunk, ...chains.flat(), ...wheels, ...(how.wings ?? []).flat().map(numbered)]; list.forEach((_, i) => { if (!turned.includes(i)) data[bone(i) + 14] |= 1; }); }
  loose.forEach((n, j) => {
    const b = bones[n], i = index[n], o = at + looseAt + j * LOOSE, bo = bone(i), child = kids(n)[0], p = b.parent === undefined ? null : bones[b.parent];
    const tip = b.tip ?? (child ? bones[child].at : p ? b.at.map((x, k) => 2 * x - p.at[k]) : [b.at[0], b.at[1] - 0.1, b.at[2]]);
    for (let k = 0; k < 3; k++) f32[o + k] = tip[k] - b.at[k];
    
    
    const keeps = b.sways ?? 0, ln = Math.log(keeps), damps = keeps > 0 ? -ln / Math.sqrt(4 * Math.PI ** 2 + ln * ln) : 1;
    if (!(keeps >= 0 && keeps < 1)) throw sentence("motion-fold", wrong(`"${n}" sways ${keeps}: it is 0 to under 1 (a bone that keeps all of a swing never settles)`));
    f32[o + 3] = 2 / b.loose; f32[o + 4] = damps; f32[o + 5] = b.drag ?? 1; f32[o + 6] = b.swing ?? Math.PI / 2;
    data[bo + 14] |= (j + 1) << 8;
    
    settles = Math.max(settles, (lulls = Math.max(lulls, (6.9 * b.loose) / (2 * damps))));
  });
  
  
  
  list.forEach((n, i) => { const g = at + givesAt + i * GIVE; f32[g + 1] = bones[n].swing ?? Math.PI / 2; f32[g + 2] = long[i]; data[g + 3] = below[i].length && (lo | 0xa5000000); data.set(below[i], at + lo); lo += below[i].length; });
  massed(at);
  wrote(at, len);
  
  const made = Object.assign(lastStart.olds?.rigs.get(id) ?? {}, { id, name, at, len, give: GIVE, count, alone, roles: how?.roles && Object.fromEntries(Object.entries(how.roles).map(([role, n]) => [role, numbered(n)])), gives: how?.gives, stands: how?.stands, model: how?.scale !== undefined, says: how?.says, falls: () => [list.map((n, i) => ({ name: n, parent: up(n), at: bones[n].at, loose: lax(n), laid: i >= (live?.laid ?? count) })), [...(alone ? [] : limbs), ...held.filter((l) => alone || !limbs.some(([m]) => m[0] === l[0])).map((l) => [l, 1])].map(([l, kind], j) => [l.map(numbered), kind, alone || j >= limbs.length ? undefined : sliced(at + limbsAt + j * LIMB + 4, 3, f32)]), { falls: fallsBy, fold }], bones: index, limbs: limbs.map(([l]) => numbered(l[2])), goesAt, stood: ends.map(([l]) => numbered(l[2])), high, tall, live: live !== undefined ? live.rows : goes ? KEPT + ends.length * FOOT + limbs.length : undefined, pass: live?.pass ?? 1, aims: live?.aims === true, treads: alone && holds.length !== 0 ? holds.flatMap((l) => sliced(bone(l[2]), 3, f32)) : null, said: 2 + count * 2 + limbs.length * 2, rows: rowsOf(count, loose.length, holds.length), settles, lulls, hears: live?.hears });
  lates(id, how?.lib, name, bones, how);
  
  
  on("made", made); return rigged(made, was, hadBones !== null && bonesAs(hadBones, 0, data, at + RIG, hadBones.length));
}

function massed(at) {
  const count = data[at], G = data[at + 5], bone = (i) => at + RIG + i * BONE, long = [], kin = Array.from({ length: count }, () => []), firsts = [];
  for (let j = 0; j < count; j++) { long.push(f32[G + j * GIVE + 2]); for (let p = data[bone(j) + 3]; p !== NONE; p = data[bone(p) + 3]) kin[p].push(j); }
  for (let j = 0; j < data[at + 2]; j++) { const o = data[at + 6] + j * LIMB; if (data[o + 3] !== HELD) firsts.push([data[o], data[o + 3]]); }
  const all = long.reduce((s, l) => s + l ** 3, 0) || 1; let moves = 0, first = 0;
  for (let i = 0; i < count; i++) {
    const io = bone(i), g = G + i * GIVE, W = [0, 0, 0]; let I = 0, B = 0, M = 0;
    for (const j of [i, ...kin[i]]) {
      const o = bone(j), co = tipOf(at, o), m = long[j] ** 3 / all, limb = firsts.find(([u]) => u !== i && kin[i].includes(u) && (u === j || kin[u].includes(j))), e = [0, 1, 2].map((k) => (f32[o + k] + f32[co + k]) / 2 - f32[io + k]), c = limb ? [0, 1, 2].map((k) => f32[bone(limb[0]) + k] - f32[io + k]) : e, w = limb?.[1] === 1 ? m / 2 : m, own = long[j] ** 2 / 12;
      I += m * (c[0] ** 2 + c[1] ** 2 + c[2] ** 2 + (limb ? 0 : own)); B += m * (e[0] ** 2 + e[1] ** 2 + e[2] ** 2 + own); M += w; for (let k = 0; k < 3; k++) W[k] += w * c[k];
    }
    f32[g] = I; f32.set(W, g + 4); f32[g + 7] = B; if (i === 0) first = B; if (data[io + 3] === NONE) moves += M;
  }
  if (count !== 0) { f32[G + 7] = moves; f32[G + count * GIVE - 4] = first; }
  if (count > 1) f32[G + count * GIVE - 1] = legOf(at);
}



function gave(r) {
  if (r.give !== undefined) return r.give;
  const G = data[r.at + 5], c = r.count, h = data[G + c * 4];
  if (c === 1) return r.len - (G - r.at) === 5 ? 4 : GIVE;
  if (f32[G + c * 4 - 1] !== Math.fround(legOf(r.at, fillOf(r.manner))) || h > 64) return GIVE;
  for (let k = 0; k < h * 3; k++) if (data[G + c * 4 + 1 + k] >= c) return GIVE;
  return 4;
}


function regiven(r, was) {
  const from = r.at, c = r.count, G = data[from + 5] - from, grow = (GIVE - was) * c, to = blocks(r.id, r.name, r.len + grow);
  data.copyWithin(to, from, from + G); data[to + 5] = to + G; data[to + 6] += to - from; data[to + 7] += to - from;
  for (let i = 0; i < c; i++) { const a = from + G + i * was, b = to + G + i * GIVE, lo = data[a + 3]; f32[b + 1] = f32[a + 1]; f32[b + 2] = f32[a + 2]; data[b + 3] = lo >>> 24 === 0xa5 ? lo + grow : i === 0 ? lo : 0; }
  data.copyWithin(to + G + c * GIVE, from + G + c * was, from + r.len);
  for (let j = 0; j < data[to + 2]; j++) { const o = data[to + 6] + j * LIMB, w = data[o + 7]; if (data[o + 3] !== 1 && w >>> 4 !== 0) data[o + 7] = ((w & 15) | (((w >>> 4) + grow) << 4)) >>> 0; }
  r.at = to; r.len += grow; r.give = GIVE; massed(to); wrote(to, r.len);
}



const orders = new Map();
function leveled(r) {
  if (!r.alone || r.count === 0) return;
  const R = r.at, held = heldOf(r) + 1, level = new Int32Array(r.count), rows = [];
  for (let i = 0; i < r.count; i++) {
    const o = R + RIG + i * BONE, p = data[o + 3], role = data[o + 14], mark = data[o + 15], part = mark >>> 14 !== 0 ? (mark >> 12) & 3 : 0, on = part > 1 ? data[held + ((mark >>> 14) - 1) * 3] : NONE;
    let l = p === NONE ? 0 : level[p] + 1; if (on < i) l = Math.max(l, level[on] + 1);
    while (rows[l]?.length === GROUP) l++;
    level[i] = l; (rows[l] ??= []).push((i | (p === NONE ? 1 << 24 : p << 12) | (role & (1 << 20) ? 1 << 25 : 0) | ((role >> 8) & 255 ? 1 << 26 : 0) | (part === 1 ? 1 << 27 : 0)) >>> 0);
  }
  const wide = Math.max(...rows.map((l) => l.length)), n = 2 + rows.length * wide; let is = orders.get(r.id); if (is === undefined || is.n < n) orders.set(r.id, (is = { at: takes(n), n }));
  data[is.at] = rows.length; data[is.at + 1] = wide; data.fill(NONE, is.at + 2, is.at + n); rows.forEach((l, k) => data.set(l, is.at + 2 + k * wide)); wrote(is.at, n);
  for (const f of [r, ...fits.values()]) if (f.id === r.id) { const g = data[f.at + 5] + 3; data[g] = is.at; wrote(g, 1); }
}
function anews() { bodies.rigged = (bodies.rigged | 0) + 1; }
function rigged(made, was, same) {
  const { id, len } = made; rigs.set(id, made); anews(); leveled(made); pairs.clear(); if (made.roles !== undefined || made.model) bodies.roled?.(made);
  
  (() => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $havingAt($s4, "motion/body")) {let $g1=$run.rule=$runs($run.thing=t); const b = t.motion.body; if (b.rig !== id ? modelsOf(t).includes(id) || regains(t, b, id) : (b.first === 0 || !rode.has(t)) && drawn) seats(t, true); if (rigOf(t)?.id === id) rests(t); };$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}})();
  (() => { for (const [o, R] of told) if (R.kind === "over" && bonedBy(R.S.t) === id) { const m = motions.get(R.id); if (m !== undefined) misfits(R.S.t, m, R.id, made, askers.get(o)); else if (!owed.has(R.id)) keysOf(o); } })();
  
  for (const R of told.values()) if (R.kind === "over" && said.get(R.id)?.rig.id === id) wants(R.id);
  
  (() => { for (const [n, f] of fits) if (f.id === id) { if (f.len === len) { fitted(n, made, f.own, f.manner, f.lib); seatsFor(-n); } else if (!was) unfit(n); } })();
  if (was) {
    (() => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $havingAt($s5, "motion/body")) {let $g2=$run.rule=$runs($run.thing=t);if (rigOf(t)?.id === id) { if (was.rows !== made.rows || was.alone !== made.alone || was.tall !== made.tall) reseats(t); else if (t.motion.limp?.first && !(same && !reparted(made))) refalls(t); stirs(t); soils(laid.get(t)); rests(t); };};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}})();
  }
  return made;
}

export const rigAt = (id) => rigs.get(id);
export const lies = (r) => Object.assign(Array.from({ length: r.count }, (_, b) => { const o = r.at + RIG + b * BONE; return { at: sliced(o, 3, f32), turn: sliced(o + 4, 4, f32), from: sliced(o + 8, 4, f32), parent: data[o + 3] | 0, size: f32[o + 12] }; }), { scale: f32[r.at + 1] });




const fillOf = (how) => (how?.fills > 0 && how.fills < Infinity ? how.fills : 1);
function legOf(R, fills = 1) { for (let j = 0; j < data[R + 2]; j++) { const o = data[R + 6] + j * LIMB, at = (k) => R + RIG + data[o + k] * BONE; if (data[o + 3] === 1) return far(at(0), at(1)) + far(at(2), at(1)); } return fills; }
const fits = tableWas?.fits ?? new Map(), rigOf = (t, b = t["motion/body"]) => b === undefined ? undefined : fits.get(b.own) ?? rigs.get(b.rig);

bodies.fits = fits;
function fitted(n, r, at, manner, lib) {
  data.copyWithin(n, r.at, r.at + r.len); data[n + 5] += n - r.at; data[n + 6] += n - r.at; data[n + 7] += n - r.at;
  for (let i = 0; i < r.count; i++) for (let k = 0; k < 3; k++) f32[n + RIG + i * BONE + k] = at[i * 3 + k];
  if (manner && (manner.heft !== undefined || manner.lively !== undefined || manner.mood !== undefined)) mannered(n + r.goesAt, manner);
  if (r.count > 1) f32[data[n + 5] + r.count * GIVE - 1] = legOf(n, fillOf(manner)); wrote(n, r.len); fits.set(n, { ...r, at: n, own: at, manner, lib }); anews();
}

function fitLaid(r, at, manner, lib) {
  
  r = rigs.get(r.id) ?? r; let n; do n = takes(r.len); while (lastStart.olds?.fits.has(n)); rooms.set(n, r.len);
  fitted(n, r, at, manner, lib);
  return n;
}
export function fit(r, at, manner, lib) { const n = fitLaid(r, at, manner, lib); seatsFor(-n); return n; }

const rests1 = new WeakMap();
const restOf = (r) => {
  const c = r.at + r.goesAt, H = heldOf(r), chains = []; let o = c + 6; for (let j = 0; j < data[c]; j++) { chains.push(sliced(o + 1, data[o])); o += 1 + data[o]; }
  const B = f32.slice(r.at + RIG, r.at + RIG + r.count * BONE), ups = new Uint32Array(B.buffer), at = (b, k) => B[b * BONE + k]; return { rig: rigs.get(r.id) ?? r, tall: r.tall, names: Object.keys(r.bones), turn: (b) => [at(b, 4), at(b, 5), at(b, 6), at(b, 7)], parent: (b) => (b >>> 0 < r.count ? ups[b * BONE + 3] | 0 : -1), place: (b) => [at(b, 0), at(b, 1), at(b, 2)], limbs: Array.from({ length: data[r.at + 2] }, (_, j) => { const o = data[r.at + 6] + j * LIMB; return { kind: data[o + 3], side: (data[o + 7] & 3) - 1, bones: sliced(o, 3) }; }).filter((l) => l.kind !== HELD), holds: Array.from({ length: data[H] }, (_, j) => sliced(H + 1 + j * 3, 3)), chains, wheels: sliced(o, data[c + 1] & 0xffff) };
};
bodies.rest = (t) => { const r = rigOf(t); if (r === undefined) return null; let is = rests1.get(r); if (is === undefined) rests1.set(r, (is = restOf(r))); return is; };
bodies.waits = (t) => boned(t) && rigOf(t) === undefined && !bare.has(t.motion.body.rig);
export function unfit(n) {
  if (fits.delete(n)) { anews(); rids(n); }
}

export const fit1 = (n) => fits.has(n);




const TURN = 1, PLACE = 2, IK = 4, SIZE = 8, AIM = 16, POLE = 32, PAW = 64;
let reaches = false;
const motions = new Map(), said = new Map(), wanted = [];
let drawn = false, stood = 0;




function sits(rig, did) {
  if (rig.live === undefined || !(did[0] & (TURN | PLACE | IK))) return false;
  const B = restOf(rig);
  return B.limbs.every((l) => did[l.bones[0]] & TURN || did[l.bones[2]] & IK) && [...B.chains.flat(), ...B.wheels].every((b) => did[b] & TURN);
}
const turned = (posed, b) => { for (let i = 0; i < posed.length; i++) { const L = posed[i].motion.posed; if (L !== undefined && !L.over && L.weight >= 0.5 && L.bone === b) return true; } return false; };

const walks = (rig, did, posed) => {
  const R = rig.at, count = data[R + 2]; let legs = 0;
  for (let j = 0, o = data[R + 6]; j < count; j++, o += LIMB) if (data[o + 3] === 1) { if (!(posed === undefined ? (did[data[o]] & TURN) !== 0 || (did[data[o + 2]] & IK) !== 0 : turned(posed, data[o]))) return false; legs++; }
  return legs !== 0;
};
function keyed(rig, name, n, K, U, loop, seconds, did, marks, still) {
  const tracks = new Uint32Array(n * 2); let nt = 0, np = 0, ns = 0, na = 0, named = 0, poles = 0, from = 0, paws = 0;
  for (let b = 0; b < n; b++) {
    if (did[b]) { if (!named) from = Math.min(b >> 2, 31); else if (tracks[named - 1]) tracks[named - 1] |= (b - named) << 21; named = b + 1; } const pole = did[b] & POLE ? ++np : 0; if (pole) poles = 1;
    tracks[b] = (did[b] & TURN ? ++nt : 0) | ((did[b] & (PLACE | IK) ? ++np : 0) << 9) | (did[b] & IK ? 1 << 18 : 0) | (did[b] & PAW ? 1 << 20 : 0);
    tracks[n + b] = (did[b] & SIZE ? ++ns : 0) | ((did[b] & AIM ? ++na : 0) << 9) | (pole << 18); if (did[b] & PAW) paws = 1;
  }
  
  
  na += paws;
  const id = motionId(rig.name + "/" + name), len = HEAD + n * 2 + U * K * (nt * 2 + np * 3 + ns * 2 + na * 4), at = blocks(-id, rig.name + "/" + name, len), whole = loop && (did[0] & (TURN | PLACE)) !== 0;
  data[at] = rig.id; data[at + 1] = K; data[at + 2] = U; data[at + 3] = (loop ? 1 : 0) | (whole ? 2 : 0) | (from << 3) | (named << 8); data[at + 4] = nt; data[at + 5] = np; f32[at + 6] = seconds; data[at + 7] = ns | (na << 16) | (poles << 31); data.set(tracks, at + HEAD);
  wrote(at, len);
  moves(id, { rig: rig.id, at, seconds, loop, marks, whole, aims: na !== 0, paws: paws !== 0, touches: rig.limbs.some((b) => (did[b] & IK) !== 0), still, walks: walks(rig, did), sat: sits(rig, did) });
  const turnsAt = at + HEAD + n * 2, placesAt = turnsAt + U * K * nt * 2, sizesAt = placesAt + U * K * np * 3;
  return { id, nt, np, ns, na, turnsAt, placesAt, sizesAt, aimsAt: sizesAt + U * K * ns * 2 };
}


function paces(o, t, seconds) {
  const L = o.motion.over; if (L === undefined || L.waits || L.secs < 0 || L.secs === Math.fround(seconds) || !ours(o, t)) return;
  
  const was = L.rate; if (L.secs === 0 && was === 0) return void (L.secs = -1); if (was !== Math.fround(1 / seconds)) { const p = phaseOf(L); L.rate = 1 / seconds; L.lead = p - L.rate * (time.now - L.since); if (o.ends > time.now && L.rate > 0) o.ends = time.now + ((o.ends - time.now) * was) / L.rate; }
  L.secs = seconds;
}

function needsSolver(m, rig) { return m?.aims === true && (rig?.aims !== true || m.paws); }
function moves(id, m) {
  
  if (m.touches || needsSolver(m, rigs.get(m.rig))) reaches = true;
  const was = motions.get(id)?.at; motions.set(id, m); owed.delete(id); if (was !== undefined && was !== m.at && ![...motions.values()].some((x) => x.at === was)) rids(was);
  
  sweeps(); for (const [o, R] of told) if (R.kind === "over" && R.id === id) {
    begins(o, m); if (!told.has(o)) continue; keysOf(o); if (!told.has(o)) continue; rings(o); relays(R.S); }
}



const later = new Set(), lent = new Map(), lentFits = new Map(); let given = null, lends = [];

const calls = new Map(), lates = (id, lib, ...call) => { if (!on("made", id)) return; if (!lib) later.add(id); calls.set(id, call); };

const spelt = (W, from, n) => { let s = ""; for (const end = from + n; from < end; from += 4096) s += String.fromCharCode(...W.subarray(from, Math.min(end, from + 4096))); return JSON.parse(s); };


export const kept = {
  says() {
    const parts = [], models = []; let size = 0; for (const r of rigs.values()) if (r.model) models.push([r.name, r.says]);
    const adds = (is, n, at) => { parts.push(is, n, at); size += 2 + is.length + n; };
    if (models.length !== 0) adds(JSON.stringify([idOf("models"), "models", false, { at: 0, models }]), 0, 0);
    for (const id of later) {
      const m = id < 0 ? motions.get(-id) : rigs.get(id); if (m === undefined) continue;
      adds(JSON.stringify([Math.abs(id), names.get(id), id > 0, { ...m, marks: [] }]), sizes.get(id), m.at);
    }
    
    const out = new Uint32Array(size); let o = 0;
    for (let k = 0; k < parts.length; k += 3) { const is = parts[k], n = parts[k + 1]; out[o++] = is.length; for (let i = 0; i < is.length; i++) out[o++] = is.charCodeAt(i); out[o++] = n; out.set(data.subarray(parts[k + 2], parts[k + 2] + n), o); o += n; }
    return out;
  },
  
  names() {
    const all = []; for (const t of $havingAt($s6, "motion/body")) { const f = fits.get(t.motion.body.own); if (f !== undefined && !f.lib) all.push([t, f.id, Array.from(f.own), f.manner ?? null]); }
    return all;
  },
  named(all) { lends.push(...all); rouses(); },
  
  owns: (x) => rigs.get(x.id) === x,
  
  claims(t, prop) { const b = t.motion.body; return (prop !== "motion/body" && prop !== "skeleton" && prop !== "skeleton/still") || (b !== undefined && (b.rig !== 0 || b.own !== 0)); },
  
  takes(words = NONE_GIVEN) {
    given = words; lends = []; rouses(); if (words.length === 0) return; const { models } = spelt(words, 1, words[0])[3];
    if (models !== undefined) $later("motion/stored.js", () => import("./stored.js")).then(yet(({ stored }) => { for (const [path, says] of models) stored(path, says ? JSON.parse(says) : undefined); }));
  },
};
const NONE_GIVEN = new Uint32Array(0), owned = new Map(), sameWords = (was, n, at = 0, words) => { if (n !== words.length) return false; for (let i = 0; i < n; i++) if (was[at + i] !== words[i]) return false; return true; };
function gives1() {
  const W = given, ids = new Set(); given = null;
  for (let o = 0; o < W.length; ) {
    const c = W[o++], [its, name, rig, m] = spelt(W, o, c), id = rig ? its : -motionId(name), n = W[(o += c)], words = W.subarray(++o, (o += n)), had = lent.get(id), was = rig ? rigs.get(id) : motions.get(-id);
    
    ids.add(id); if (m.models !== undefined || (had !== undefined ? sameWords(had, had.length, 0, words) : rig ? was !== undefined : was !== undefined && sameWords(data, sizes.get(id), was.at, words))) continue;
    if (had === undefined && was !== undefined) owned.set(id, [was, data.slice(was.at, was.at + sizes.get(id))]);
    const at = blocks(id, name, n); lent.set(id, words); data.set(words, at); wrote(at, n);
    if (rig) for (let k = 5; k < 8; k++) data[at + k] += at - m.at;
    m.at = at; if (rig) rigged(m, was); else moves(-id, m);
  }
  for (const id of lent.keys()) {
    if (ids.has(id)) continue; const own = owned.get(id); owned.delete(id);
    if (own !== undefined) { const [m, words] = own, at = blocks(id, names.get(id), words.length); lent.delete(id); data.set(words, at); wrote(at, words.length); moves(-id, { ...m, at }); } else { lent.delete(id); if (said.has(-id)) wants(-id); }
  }
}

function bones1() {
  lends = lends.filter(([t, id, at, manner, lib = true]) => {
    const b = t.motion.body, r = rigs.get(id); if (b === undefined) return false; if (r === undefined) return true;
    const says = JSON.stringify([id, at, manner, lib]); let n = lentFits.get(says); if (n === undefined) lentFits.set(says, (n = fit(r, at, manner, lib)));
    b.own = n; return false;
  });
}


const letsOf1 = new Map(), letsOf = (o) => { const f = () => bodies.asked?.lets(f); f.o = o; f.again = false; return f; };
function letsGo(f) { const { o } = f, R = told.get(o); if (R?.lets !== f || !ours(o, R.S.t)) return; const L = o.motion.over; if (L !== undefined) outs(R.S.t, o, L, L.fade); else { untells(o); destroy(o); } }

const letsOf2 = (o, t, id) => { const f = letsOf(o), mine = heres.has(o); on("asks", f, [id, t], (to, by, said) => bodies.asked?.resays(f, t, mine, said)); return f; };
function resays(f, t, mine, said) { const R = told.get(f.o); if (R?.lets !== f || !ours(f.o, t)) return; const how = said[2] ?? (mine ? { here: true } : undefined); if (said[1] === undefined || asOf(t, said[1], false) === R.id) { f(); play(t, said[1], how); } else try { play(t, said[1], how); } finally { f(); } }
function lets(o, R = told.get(o)) {
  if (R === undefined) return;
  if (R.lets === null && R.kind === "over" && !(o.ends > 0) && !o["motion/lone"]) R.lets = letsOf2(o, R.S.t, R.id); else on("asks", (R.lets ??= letsOf(o)));
  R.lets.again = true;
}





const forgets = new Map();
const fading = new Map(), lying = (id) => { for (const [o, R] of told) if (R.kind === "over" && R.id === id && o.motion?.over !== undefined && ours(o, R.S.t)) return true; return false; };
function forgets1(id) {
  fading.delete(id); unmade.add(id); calls.delete(-id); motions.delete(id); said.delete(id); owed.delete(id); const i = wanted.indexOf(id); if (i >= 0) wanted.splice(i, 1);
  for (const [o, R] of told) if (R.kind === "over" && R.id === id) keysOf(o);
}
function forgot(id) {
  if (lent.has(-id)) { owned.delete(-id); said.delete(id); return; }
  for (const [o, R] of [...told]) if (R.kind === "over" && R.id === id) { const L = o.motion.over; if (L !== undefined && ours(o, R.S.t)) outs(R.S.t, o, L, L.fade); }
  if (lying(id)) fading.set(id, [motions.get(id), said.get(id)]); else forgets1(id);
}
const whole = (n, unsaid) => (n >= 1 && n < Infinity ? Math.ceil(n) : unsaid);
bodies.asked = { lets: letsGo, resays, forgot, motion };
export function motion(rig, name, seconds, pose, how) {
  const id = motionId(rig.name + "/" + name);
  const marks = how?.marks ?? [], ts = marks.map((m) => m[0]);
  for (const m of marks) if (!(m[0] >= 0 && m[0] <= 1) || typeof m[1] !== "function" || ts.indexOf(m[0]) !== ts.lastIndexOf(m[0])) throw sentence("motion-mark", new Error(`motion ${name}: a mark is [t, function], t 0 to 1 through the motion, and no two at one t`));
  
  const keys = whole(how?.keys, 24), blends = whole(how?.blends, 1), long = seconds > 0 && seconds < Infinity ? seconds : 1;
  if (keys !== (how?.keys ?? 24) || blends !== (how?.blends ?? 1) || long !== seconds) faults(new Error(), `motion ${name}: its seconds are over 0, and its keys and its blends whole numbers of 1 or more: it is made of ${long} s, ${keys} keys and ${blends} blends`);
  let f = forgets.get(id); if (f === undefined) forgets.set(id, (f = () => bodies.asked?.forgot(id)));
  
  on("asks", f, [id, pose, ...marks.map((m) => m[1])], how?.lib ? undefined : (to, by, said) => bodies.asked?.motion(rig, name, by === "motion" ? said[2] ?? seconds : seconds, to.get(pose) ?? pose, by !== "motion" ? how?.marks && { ...how, marks: how.marks.map(([t, g]) => [t, to.get(g) ?? g]) } || how : said.length > 4 ? said[4] ?? how : undefined));
  const is = { rig, name, seconds: long, pose, how, keys, blends }; if (layable(rig) === undefined) owes(id, rig.id); lates(-id, how?.lib, false, rig, name, seconds, pose, how);
  
  if (motions.has(id)) Promise.resolve().then(yet(() => { said.set(id, is); wants(id); })); else said.set(id, is);
  keysFor(id);
  return id;
}
const boneIn = (r, bone) => { const b = typeof bone === "number" ? bone : r.bones[bone]; return b >= 0 && b < r.count ? b : -1; }, boneless = (r, bone, says) => `${says}: rig ${r.name} has no bone "${bone}". its bones: ${Object.keys(r.bones).join(", ")}`;
const boneOf = (r, bone, says) => { const b = boneIn(r, bone); if (b < 0) throw sentence("motion-bone", new Error(boneless(r, bone, says))); return b; };

const hers = (f, a) => { try { f(a); } catch (e) { Promise.reject(e); } };

let odd = null; const no = (v) => (v - v === 0 ? v : ((odd ??= new Error()), 0)), oddly = (why) => { if (odd !== null) faults(odd, why); odd = null; };

const layable = (rig) => (rig?.count === undefined ? undefined : rigs.get(rig.id));
const poses = (id) => { const rig = layable(said.get(id)?.rig); if (rig !== undefined) hers(() => posed(id, rig)); };
const wants = (id) => { if (said.has(id) && !wanted.includes(id)) wanted.push(id); };
let keys0 = null;
function posed(id, rig) {
  if (lent.has(-id)) return void owned.delete(-id);   
  const it = said.get(id); said.delete(id); if (it.lays) return it.lays(rig);
  const { name, seconds, pose, how, blends: U } = it, n = rig.count, K = it.keys + 1;
  
  let o = 0; const W = n * 16, L = U * K * W, did = new Uint8Array(n), ks = keys0?.length >= L ? keys0.fill(0, 0, L) : new Float32Array(L), lays = (b, is, at, x, y, z) => { const i = o * W + b * 16 + at; did[b] |= is; ks[i] = x; ks[i + 1] = y; ks[i + 2] = z; return i; };
  const whose = `motion ${name}`, numbered = (bone) => boneOf(rig, bone, whose); odd = null;
  
  const limbBase = data[rig.at + 6], limbMap = new Int32Array(n).fill(-1);
  for (let j = 0, o = limbBase; j < data[rig.at + 2]; j++, o += LIMB) {
    const e = data[o + 2]; if (e < n && limbMap[e] < 0) limbMap[e] = j;
    if (data[o + 3] === 1 && data[o + 7] >>> 16) { const paw = (data[o + 7] >>> 16) - 1; if (paw < n && limbMap[paw] < 0) limbMap[paw] = j; }
  }
  const limbOf = (b, bone, word) => {
    const j = limbMap[b];
    if (j < 0) {
      const ends = []; for (let k = 0; k < n; k++) if (limbMap[k] >= 0) ends.push(Object.keys(rig.bones).find((nm) => rig.bones[nm] === k));
      throw sentence("motion-asked", new Error(`motion ${name}: "${bone}" ends no limb of rig ${rig.name}: p.${word} takes the end of a leg, an arm or a wing, ${ends.length ? "on this rig: " + ends.join(", ") : "and this rig names none"}`));
    }
    return limbBase + j * LIMB;
  };
  const p = {
    turn(bone, x, y, z) { const b = numbered(bone); did[b] |= TURN; euler(no(x), no(y), no(z), ks, o * W + b * 16); },
    move(bone, x, y, z) { lays(numbered(bone), PLACE, 4, no(x), no(y), no(z)); },
    
    ik(bone, x, y, z) { const b = numbered(bone), e = data[limbOf(b, bone, "ik") + 2]; lays(e, IK, 4, no(x), no(y), no(z)); did[e] = b === e ? did[e] & ~PAW : did[e] | PAW; },
    
    pole(bone, x, y, z) { const b = numbered(bone); lays(data[limbOf(b, bone, "pole") + 1], POLE, 13, no(x), no(y), no(z)); },
    scale(bone, wide, tall = wide, more) { const b = numbered(bone), i = o * W + b * 16; if (more !== undefined || !(wide > 0 && tall > 0)) throw sentence("motion-scale", new Error(`motion ${name}: p.scale takes a bone's size across and along the body's up, each over 0`)); did[b] |= SIZE; ks[i + 7] = wide; ks[i + 8] = tall; },
    
    aim(bone, x, y, z, weight = 1, face) { ks[lays(numbered(bone), AIM, 9, no(x), no(y), no(z)) + 3] = Math.max(no(weight), 0) * (face ? -1 : 1); },
  };
  for (let i = 0; i < W; i += 16) ks[i + 3] = ks[i + 7] = ks[i + 8] = 1;
  keys0 = null; for (let i = W; i < L; i *= 2) ks.copyWithin(i, 0, Math.min(i, L - i));
  for (let u = 0; u < U; u++) for (let k = 0; k < K; k++, o++) pose(p, k / (K - 1), U > 1 ? u / (U - 1) : 0);
  oddly(`motion ${name}: a turn, a place or an aim of it is no number: 0 is taken for it`);
  const marks = (how?.marks ?? []).slice().sort((a, b) => a[0] - b[0]);
  
  let still = true; for (let i = W; still && i < L; i++) still = Math.floor(i / W) % K === 0 || ks[i] === ks[i - W];
  const { nt, np, ns, na, turnsAt, placesAt, sizesAt, aimsAt } = keyed(rig, name, n, K, U, how?.loop ?? still, seconds, did, marks, still);
  const B = []; for (let b = 0; b < n; b++) if (did[b]) B.push(b);
  for (let s = 0; s < U * K; s++) for (let j = 0, t = 0, q = 0, z = 0, a = 0; j < B.length; j++) {
    const b = B[j], bo = rig.at + RIG + b * BONE, i = s * W + b * 16;
    if (did[b] & SIZE) copied(ks, i + 7, 2, sizesAt + (s * ns + z++) * 2);
    if (did[b] & AIM) copied(ks, i + 9, 4, aimsAt + (s * na + a++) * 4);
    if (did[b] & TURN) {
      
      mul(f32, bo + 8, ks, i, Q, 0);
      const w = (turnsAt + (s * nt + t++) * 2) * 2;
      for (let k = 0; k < 4; k++) i16[w + k] = Math.round(Q[k] * 32767);
    }
    if (did[b] & POLE) copied(ks, i + 13, 3, placesAt + (s * np + q++) * 3);
    if (did[b] & (PLACE | IK)) {
      const parent = data[bo + 3], po = rig.at + RIG + parent * BONE, w = placesAt + (s * np + q++) * 3;
      
      if (did[b] & IK) { copied(ks, i + 4, 3, w); continue; }
      for (let k = 0; k < 3; k++) V[k] = (f32[bo + k] - (parent === NONE ? 0 : f32[po + k]) + ks[i + 4 + k]) / (f32[rig.at + 1] * (parent === NONE ? 1 : f32[po + 12]));
      if (parent === NONE) f32.set(V, w);
      else { back(f32, po + 4, A); turns(A, 0, V, 0, f32, w); }
    }
  }
  keys0 = ks;
}






export function clip(rig, name, seconds, keys, loop, order, moves, bytes, blends = 1, grows = [], lib, strides, placed) {
  const id = motionId(rig.name + "/" + name); [order, moves, grows] = [order, moves, grows].map((list) => list.map((b) => (typeof b === "string" ? boneOf(rig, b, `clip ${name}`) : b)));
  if (layable(rig) === undefined) owes(id, rig.id);
  said.set(id, { rig, lays(rig) {
  const n = rig.count, did = new Uint8Array(n), all = keys * blends, places = all * order.length * 8;
  for (const b of order) if (b < n) did[b] = TURN; for (const b of moves) if (b < n) did[b] |= PLACE; for (const b of grows) if (b < n) did[b] |= SIZE;
  const { nt, np, ns, turnsAt, placesAt, sizesAt } = keyed(rig, name, n, keys, blends, loop, seconds, did); if (strides && n > 1) data[motions.get(id).at + 3] |= 4;
  
  const tracks = turnsAt - n * 2, nth = (b, at, by) => (b >= 0 && b < n ? ((data[tracks + at + b] >> by) & 511) - 1 : -1); if (!(ArrayBuffer.isView(bytes) && bytes.BYTES_PER_ELEMENT === 1)) bytes = Uint8Array.from(all ? bytes : []);
  
  const stretches = (list, at, by) => { const S = []; for (let j = 0; j < list.length; j++) { const t = nth(list[j], at, by), e = S.length - 3; if (t < 0) continue; if (e >= 0 && S[e] + S[e + 2] === j && S[e + 1] + S[e + 2] === t) S[e + 2]++; else S.push(j, t, 1); } return S; };
  const lays = (list, at, by, from, w, to, per) => { const S = stretches(list, at, by); for (let k = 0; k < all; k++) for (let i = 0; i < S.length; i += 3) { const s = from + (k * list.length + S[i]) * w; if (s < bytes.length) u8.set(bytes.subarray(s, Math.min(s + S[i + 2] * w, bytes.length)), (to + (k * per + S[i + 1]) * (w >> 2)) * 4); } };
  lays(order, 0, 0, 0, 8, turnsAt, nt); lays(moves, 0, 9, places, 12, placesAt, np); lays(grows, n, 0, places + all * moves.length * 12, 8, sizesAt, ns);
  
  
  const I = i16, F = f32, T = order.map((b) => nth(b, 0, 0)), per = order.length, whole = Math.min(bytes.length >> 3, all * per), even = bytes.byteOffset % 8 === 0, D = new Float64Array(even ? bytes.buffer : bytes.slice(0, whole * 8).buffer, even ? bytes.byteOffset : 0, whole);
  const noughts = (i) => { const t = T[i % per]; if (t < 0) return; const w = (turnsAt + (((i / per) | 0) * nt + t) * 2) * 2; if (I[w] | I[w + 1] | I[w + 2] | I[w + 3]) return; const bo = rig.at + RIG + order[i % per] * BONE + 8; for (let q = 0; q < 4; q++) I[w + q] = Math.round(F[bo + q] * 32767); };
  for (let i = D.indexOf(0); i >= 0; i = D.indexOf(0, i + 1)) noughts(i); for (let i = whole; i < all * per; i++) noughts(i);
  
  for (let b = 0; b < T.length; b++) {
    const t = T[b], o = order[b]; if (t < 0 || !did[o]) continue; const bo = rig.at + RIG + o * BONE + 8, i0 = turnsAt + t * 2, a0 = data[i0], a1 = data[i0 + 1];
    const x0 = F[bo] * 32767, x1 = F[bo + 1] * 32767, x2 = F[bo + 2] * 32767, x3 = F[bo + 3] * 32767, l0 = Math.floor(1.5 - x0), l1 = Math.floor(1.5 - x1), l2 = Math.floor(1.5 - x2), l3 = Math.floor(1.5 - x3), h0 = Math.floor(x0 + 1.5), h1 = Math.floor(x1 + 1.5), h2 = Math.floor(x2 + 1.5), h3 = Math.floor(x3 + 1.5);
    for (let k = 0, i = i0; k < all; k++, i += nt * 2) { if (k !== 0 && data[i] === a0 && data[i + 1] === a1) continue; const w = i * 2; if (l0 + I[w] < 0 || I[w] > h0 || l1 + I[w + 1] < 0 || I[w + 1] > h1 || l2 + I[w + 2] < 0 || I[w + 2] > h2 || l3 + I[w + 3] < 0 || I[w + 3] > h3) { did[o] = 0; break; } }
  }
  
  const role = (r) => order.includes(rig.roles?.[r]), legs = role("LeftUpLeg") && role("RightUpLeg"); if (legs) rig.stands?.(); data[motions.get(id).at + 3] |= ((strides || placed) && !loop && legs ? 0x1000000 : 0) | (placed ? 0x2000000 : 0);
  const hips = rig.gives && legs && (loop || strides) ? nth(rig.roles.Hips, 0, 9) : -1; if (hips >= 0) { const high = (b) => F[rig.at + RIG + b * BONE + 1], gives = (rig.gives * (high(rig.roles.LeftUpLeg) - high(rig.roles.LeftFoot))) / F[rig.at + 1]; for (let k = 0; k < all; k++) F[placesAt + (k * np + hips) * 3 + 1] -= gives; }
  
  for (let b = 0; b < n; b++) if (did[b] === TURN) data[tracks + b] |= 0x80000;
  } });
  lates(-id, lib, true, rig, name, seconds, keys, loop, order, moves, bytes, blends, grows, lib, strides, placed); keysFor(id); if (motions.has(id) || wanted.includes(id)) poses(id);
  return id;
}

export function playsAs(id, to, name) {
  poses(id);
  const m = motions.get(id), did = Array.from({ length: to.count }, (_, b) => (data[m.at + HEAD + b] & 511 ? TURN : 0));
  moves(motionId(to.name + "/" + name), { ...m, rig: to.id, walks: walks(to, did), sat: sits(to, did) });
}












export const MS = 1000; const HOLDS = 0xffffff, mills = (out) => Math.min(Math.round(out * MS), HOLDS);

const laid = new Map(), told = new Map(), heres = new Set(), early = new Map(), soiled = [], unlaid = []; let dirtied = 0;
const empty = [], lain = (t) => laid.get(t)?.over ?? empty;
export const motionOf = (o) => motions.get(told.get(o).id);

const unlisted = new Map();

const listedOn = new Map();
function lists(t, o) { const on = listedOn.get(o); if (on !== undefined) { listedOn.delete(o); t = on; } const all = unlisted.get(t) ?? empty, i = all.indexOf(o); if (i >= 0) all.splice(i, 1); if (all.length === 0) unlisted.delete(t); }
function waits1(t, id) { const all = unlisted.get(t) ?? empty; for (let i = 0; i < all.length; i++) { const L = all[i].motion.over; if (L !== undefined && idIn(L) === id) return all[i]; } return null; }
let saying = 0, laidFrom = 0, contacts = false;
const soils = (S) => { if (S && !S.dirty) { S.dirty = true; soiled[dirtied++] = S; rouses(); } }, ours = (o, t) => heres.has(o) || hasAuthority(t);
let resaid = false, sweep = 0; const reads = (R, at, w, out, m) => { out = 4 * (w >= 0.5 && m?.walks === true ? out : ~out) + (R.whole ? 1 + 2 * +(w < 1) : 0); const is = R.at !== at || R.out !== out || R.aim !== R.to; R.at = at; R.out = out; R.aim = R.to; return is; };
const toOf = (o) => o.motion.over?.to ?? null;

const alone = (t) => groupOf(t) === 0;


const tos = new Map();
function aims(o) {
  const to = toOf(o), R = told.get(o); if (R === undefined || R.to === to) return;
  unaims(o, R); if (!to || to.at === undefined) return;
  R.to = to; let s = tos.get(to); if (s === undefined) { tos.set(to, (s = new Set())); to["motion/aimed"] = true; } s.add(o); R.own = ridden(to, R.S.t);
}

const ridden = (x, t) => { for (let c = x, p = x.at?.parent; p; c = p, p = p.at?.parent) if (p === t) return c.bone !== undefined; return false; };
function unaims(o, R) { if (R.to === undefined) return; const s = tos.get(R.to); if (s !== undefined && s.delete(o) && s.size === 0) { tos.delete(R.to); if (R.to["motion/aimed"] !== undefined) $drop(R.to, "motion/aimed"); } R.to = undefined; R.own = false; }

export const anothers = (t) => { if (hasAuthority(t)) return false; while (t.heldWith) t = t.heldWith; return t.player !== undefined; };


export const swelled = new Set(); const keyed1 = (t, id) => { if (swelled.has(id) && t.motion.morphs === undefined && !anothers(t)) t.motion.morphs = { weights: [] }; };

function begins(o, m) {
  const L = o.motion.over, t = told.get(o)?.S.t; if (L === undefined || t === undefined) return; paces(o, t, m.seconds);
  if (!L.waits) { if (!m.loop && L.rate > 0 && L.out === 0 && !(o.ends > 0) && ours(o, t)) outs(t, o, L, 0.2); return; }
  if (!ours(o, t)) return;
  
  if (m.whole && overs(t, o, L) === 2) return void (o.ends = time.now);
  misfits(t, m, idIn(L), rigOf(t), askers.get(o)); keyed1(t, idIn(L)); L.waits = false; L.since = time.now; L.secs = L.lead < 0 ? m.seconds : -1; L.rate = L.lead < 0 ? 1 / m.seconds : L.lead; L.lead = 0; if (m.loop && !(o.ends > 0)) L.out = 0;
  
  if (!m.loop && L.rate > 0 && L.out !== HOLDS) { const whole = time.now + 1 / L.rate; if (!(o.ends > 0 && o.ends < whole)) o.ends = whole; }
}


export function lays(onto = false) { if (onto) reaches = true; if (saying === 0) { saying = 1; $later("motion/overlaid.js", () => import("./overlaid.js")); files.nears("motion/overlaid.js"); } return saying === 2; }
export const overlaid = () => { saying = 2; laidFrom = time.now; }, overlain = [];

export const drew = null;

const wholly = (o) => { const L = o.motion.over; if (L === undefined) return false; const id = idIn(L), m = motions.get(id); return m === undefined ? (owed.has(id) || offered.has(id)) && !bodies.once?.(id) : m.whole; };

const bears = (S) => S.over.length + S.posed.length + S.knock.length;
const asksBones = (t, S) => { if (typeof t["skeleton/said"] === "boolean") t["skeleton/said"] = bears(S) !== 0 && riders.of.get(t) === undefined; };
function tells(o, kind, t, id) {
  if (!o) return; unlinks(o);
  let S = laid.get(t); if (S === undefined) { laid.set(t, (S = unlaid.pop() ?? { t, over: [], posed: [], local: null, shared: null, knock: [], e: null, first: null, held: false, legs: false, bids: false, rows: 0, n: 0, dirty: false, dead: false, came: false, onto: false })); S.t = t; }
  const R = { S, kind, id, whole: false, in: false, lets: letsOf1.get(o) ?? null, at: undefined, out: 0, aim: undefined, to: undefined, own: false, from: time.now, begun: begunIn.get(o) ?? sweep, asked: begunIn.get(o) ?? sweep };
  if (kind === "posed") indexes(o, R);
  S[kind].push(o); told.set(o, R); letsOf1.delete(o); begunIn.delete(o); asksBones(t, S); relays(S);
  lays();
  
  if (kind === "over") { const m = motions.get(id); if (m !== undefined) begins(o, m); if (!told.has(o)) return; keysOf(o); if (!told.has(o)) return; rings(o); aims(o); const R = told.get(o), L = o.motion?.over; if (R !== undefined && L !== undefined) reads(R, L.since, L.weight, L.out, motions.get(id)); }
}



function indexes(o, R) {
  const S = R.S, by = heres.has(o) ? (S.local ??= []) : (S.shared ??= []);
  R.o = o; R.by = by; R.newer = undefined; R.older = by[R.id];
  if (R.older) R.older.newer = R;
  by[R.id] = R;
}
function untells(o) { heres.delete(o); early.delete(o); letsOf1.delete(o); begunIn.delete(o); askers.delete(o); if (listedOn.has(o)) lists(null, o); unlinks(o); }

function unlinks(o) {
  unrings(o); const R = told.get(o); if (R === undefined) return; unaims(o, R);
  if (R.kind === "posed") {
    if (R.older) R.older.newer = R.newer;
    if (R.newer) R.newer.older = R.older;
    
    else if (R.by !== undefined) R.by[R.id] = R.older;
    if (R.S.posed.length === 1) R.S.local = R.S.shared = null;
  }
  told.delete(o); stays.delete(o); if (R.kind === "over") leaves(-R.id); const S = R.S, L = S[R.kind], i = L.indexOf(o); if (i >= 0) { for (let j = i + 1; j < L.length; j++) L[j - 1] = L[j]; L.pop(); }
  if (!S.dead) { soils(S); if (S.t["motion/body"] !== undefined) { asksBones(S.t, S); reposes(S.t); } frees(S); }
  if (R.kind === "over" && fading.has(R.id) && !lying(R.id)) { const was = fading.get(R.id); if (motions.get(R.id) === was[0] && said.get(R.id) === was[1]) forgets1(R.id); else fading.delete(R.id); }
}
const said1 = (o, kind) => (kind === "over" ? o.motion?.over : kind === "posed" ? o.motion?.posed : o.motion?.knock), named1 = (P, kind) => (kind === "over" ? idIn(P) : kind === "posed" ? P.bone : 0);

for (const S of laid.values()) if (S.posed.some((o) => told.get(o)?.by === undefined)) {
  S.local = S.shared = null;
  for (const o of S.posed) { const R = told.get(o); if (R === undefined) continue; if (said1(o, "posed") !== undefined && o.heldWith === undefined) heres.add(o); indexes(o, R); }
}
function gone1(o, kind) { const R = told.get(o), P = said1(o, kind); if (R === undefined ? P === undefined : R.kind === kind && (P === undefined || R.S.t !== P.body || R.id !== named1(P, kind))) untells(o); }

function comes(o, kind) {
  const P = said1(o, kind); if (P === undefined || (o.ends > 0 && o.ends <= time.now)) return void untells(o);
  const t = P.body, stands = !!t && t["motion/body"] !== undefined;
  
  
  if (t === null && (heres.has(o) || hasAuthority(o))) { lists(t, o); return void destroy(o); }
  if (o.heldWith === undefined && !heres.has(o)) { if (!(o["motion/here"] || o["motion/lone"])) return void destroy(o); if (stands) heres.add(o); }
  lists(t, o); if (!stands) return void early.set(o, kind);
  early.delete(o); tells(o, kind, t, named1(P, kind));
}

const made = new Set(), swept = new Float64Array([-1, 0, 0, 0]), beat = new Int32Array([-1, 0]), clocks = () => { swept[1] = time.now; };

const stillAsked = (o, R) => heres.has(o) && R.lets?.again === true && R.S.t.motion?.body !== undefined;
function asksOn(o, R, here, lone, ends, how, row) { const { kind, lets: f, S: { t }, id } = R; f.again = false; const n = laysAgain(o, f, here, lone, ends, t, kind === "over" ? id : 0, how, row); if (n) comes(n, kind); }
function laysAgain(o, f, here, lone, ends, t, id, how, row) {
  const n = id ? laysOver(t, id, how, true, here, lone, row, ends) : $spawnAt($s7, { "motion/posed": { body: t, ...row }, "motion/here": true }); untells(o);
  if (n) { heres.add(n); if (f !== undefined) { f.o = n; letsOf1.set(n, f); } } return n;
}
function lapses() {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $goneAt($s8, "motion/body")) {let $g3=$run.rule=$runs($run.thing=t); const all = unlisted.get(t); if (all !== undefined) for (const o of all.slice()) { destroy(o); untells(o); } const S = laid.get(t); if (S !== undefined) drops(S); };$run.rule=$r;$run.thing=$t;
  
  for (const o of $goneAt($s9, "motion/over")) {let $g4=$run.rule=$runs($run.thing=o);
    const x = rung.get(o), L = o.motion.over, R = told.get(o); if (x !== undefined && x.k >= 0) lasts(o, x.k, motionPhase(L.rate, time.now - L.since, L.lead));
    if (R?.kind === "over" && stillAsked(o, R) && L.gone === 0 && !(o.ends > 0 && o.ends <= time.now)) asksOn(o, R, !!o["motion/here"], !!o["motion/lone"], o.ends, { to: L.to, blend: L.blend, weight: L.weight }, { since: L.since, lead: L.lead, rate: L.rate, fade: L.fade, out: L.out, late: L.late, waits: L.waits, secs: L.secs, nth: L.nth });
    else gone1(o, "over");
  };$run.rule=$r;$run.thing=$t;
  
  for (const x of $goneAt($s10, "motion/aimed")) {let $g5=$run.rule=$runs($run.thing=x);
    const s = tos.get(x); if (s === undefined || x.at === undefined) continue;
    let most = 0; for (const o of s) most = Math.max(most, o.motion.over?.fade ?? 0);
    const a = x.at, r = x.rotation, z = x.size, stand = most > 0 ? $spawnAt($s11, { at: [a.space, a.x, a.y, a.z], rotation: r === undefined ? [0, 0, 0] : [r.x, r.y, r.z], size: z === undefined ? [1, 1, 1] : [z.x, z.y, z.z], ends: time.now + most }) : null;
    for (const o of [...s]) { const L = o.motion.over, R = told.get(o); if (L === undefined || R === undefined) continue; if (stand) L.to = stand; outs(R.S.t, o, L, stand ? L.fade : 0); }
  };$run.rule=$r;$run.thing=$t;
  for (const o of $goneAt($s12, "motion/posed")) {let $g6=$run.rule=$runs($run.thing=o);
    const P = o.motion.posed, R = told.get(o);
    if (R?.kind === "posed" && stillAsked(o, R)) asksOn(o, R, !!o["motion/here"], !!o["motion/lone"], 0, null, { bone: P.bone, turn: [P.turn.x, P.turn.y, P.turn.z, P.turn.w], weight: P.weight, over: P.over }); else gone1(o, "posed");
  };$run.rule=$r;$run.thing=$t;
  for (const o of $goneAt($s13, "motion/knock")) {let $g7=$run.rule=$runs($run.thing=o);gone1(o, "knock");;};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
function sweeps() {const $r=$run.rule,$t=$run.thing;try{
  const now = (swept[1] = time.now); if (beat[0] === frames && swept[0] === now) return;
  swept[0] = now; beat[0] = frames; beat[1] = Math.floor(now * 4); sweep++;
  
  if (told.size !== 0 || early.size !== 0 || rung.size !== 0 || unlisted.size !== 0) lapses();
  
  if (saids.size !== 0) { for (const e of $goneAt($s14, "motion/said")) {let $g8=$run.rule=$runs($run.thing=e); const S = laid.get(e.motion.said.body); if (S !== undefined && S.e === e) { unsaid(S); S.e = null; gives(S.rows, S.n); relays(S); } };$run.rule=$r;$run.thing=$t; }
  
  for (const o of $changedAt($s15, "motion/posed")) {let $g9=$run.rule=$runs($run.thing=o); const R = told.get(o), S = R?.S; if (S === undefined) comes(o, "posed"); else if (S.at !== sweep && S.at !== -sweep) { const legs = legged(S, rigOf(S.t)) !== S.legs; if (legs) soils(S); S.at = legs || S.quick ? sweep : -sweep; S.quick = false; reposes(S.t, S.at < 0); } };$run.rule=$r;$run.thing=$t;
  for (const o of $changedAt($s16, "motion/over")) {let $g10=$run.rule=$runs($run.thing=o);
    const R = told.get(o); if (!R) { comes(o, "over"); continue; }
    const L = o.motion.over, is = idIn(L), live = keysAt(o, is, L.keys, L.gone), m = is === R.id ? live : motions.get(R.id);
    if (R.whole || o.ends > 0 || m?.marks?.length || rung.has(o)) rings(o); if (R.to !== undefined || L.to) aims(o);
    if (reads(R, L.since, L.weight, L.out, m)) soils(R.S); resaid = true; rouses(); if (R.S.at !== sweep) { R.S.at = sweep; reposes(R.S.t); } frees(R.S);
  };$run.rule=$r;$run.thing=$t;
  
  if (made.size !== 0) { for (const o of made) { const R = told.get(o); if (R && !said1(o, R.kind)) untells(o); } made.clear(); }
  for (const o of $changedAt($s17, "motion/knock")) {let $g11=$run.rule=$runs($run.thing=o);if (!told.has(o)) comes(o, "knock");;};$run.rule=$r;$run.thing=$t;
  if (early.size !== 0) for (const [o, kind] of early) comes(o, kind);
  
  for (const x of $changedAt($s18, 0, "at", "motion/aimed")) {let $g12=$run.rule=$runs($run.thing=x);for (const o of tos.get(x) ?? []) { const R = told.get(o); if (R !== undefined && R.own !== ridden(x, R.S.t)) { R.own = !R.own; soils(R.S); } };};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}


const unmade = new Set();
function unmakes(id, since) {
  if (!drawn || since < stood || motions.has(id) || said.has(id) || owed.has(id) || unmade.has(id)) return; unmade.add(id);
  Promise.reject(sentence("motion-unmade", new Error("play: another device plays a motion its own line made over a body, and no line of this one makes it: it is not seen here. motion(...) at a file's top is made on every device"), true));
}


const layer = (o) => o.motion?.over;
function keysOf(o) { const L = layer(o); if (L) keysAt(o, idIn(L), L.keys, L.gone); }
function keysAt(o, id, at, was) {
  let m = motions.get(id);
  if (!m && !owed.has(id)) {
    const L = layer(o), t = told.get(o)?.S.t; if (t !== undefined && !offered.has(id)) bodies.lent?.(rigs.get(bonedBy(t))); id = idIn(L); offered.get(id)?.(id);
    m = motions.get(id); at = L.keys; was = L.gone;
  }
  const keys = m ? m.at : said.has(id) || owed.has(id) ? 1 : 0, gone = keys !== 0 ? 0 : was || time.now, R = told.get(o);
  if (!m) wants(id);
  if (R && was !== gone) { const L = layer(o); L.gone = gone; if (keys === 0 && at === 0 && L.late && L.rate > 0 && !ours(o, R.S.t)) setTimeout(yet(unmakes), 1000 / L.rate, id, L.since); relays(R.S); }
  
  if (R && gone === 0) R.whole = wholly(o);
  if (at !== keys && (keys !== 0 || at === 1)) layer(o).keys = keys;
  return m;
}
function keysFor(id) { for (const [o, R] of told) if (R.kind === "over" && R.id === id) keysOf(o); }

const link = [], loops = [];

const pairs = new Map(), bares = (r) => { const all = []; for (const n of Object.keys(r.bones)) all[r.bones[n]] = n.slice(Math.max(n.lastIndexOf(":"), n.lastIndexOf("|")) + 1); return all; };
function alike(a, b) {
  if (a.id === b.id) return true; if (a.count !== b.count) return false;
  const key = a.id + b.id * 16777216; let is = pairs.get(key); if (is !== undefined) return is;
  const A = bares(a), B = bares(b); let same = 0, hung = true;
  for (let i = 0; i < A.length; i++) { if (A[i] === B[i]) same++; if (data[a.at + RIG + i * BONE + 3] !== data[b.at + RIG + i * BONE + 3]) hung = false; }
  pairs.set(key, (is = same * 2 >= A.length || hung)); return is;
}
const suits = (m, r) => { const of = m === undefined ? undefined : rigs.get(m.rig); return of === undefined || r === undefined || alike(of, r); };

const onTop = (P, L) => (P.since - L.since || P.nth - L.nth || P.motion - L.motion) > 0;
function inserts(list, k, o, L) {
  for (; k > 0; k--) { const P = list[k - 1].motion.over; if (!onTop(P, L)) break; list[k] = list[k - 1]; } list[k] = o;
}
function links(link, n, whole) {
  let next = null; for (; n-- > 0; next = link[n]) { const L = link[n].motion.over; if (whole) L.above = next; else L.next = next; if (!rung.has(link[n])) rings(link[n]); } return next;
}




const hung = new Map(), saids = new Set(), ontos = new Set(), unsaid = (S) => { saids.delete(S); ontos.delete(S); }, LAYS = 4 * 4 + 3;


const hangers = [];
export const hanging = { get size() { return hangers.length; } }, hems = { size: 0 };
let hangSeats = new Uint32Array(1);
function hangSeat(i, s) {
  if (i === hangSeats.length) {
    const more = new Uint32Array(2 * i); more.set(hangSeats);
    buffers.motionHangs = hangSeats = more;
  }
  hangers[i] = s; s.hanger = i;
  hangSeats[i] = s.slot; gpu.writeBuffer(hangSeats, i, 1);
}
function hangKind(s, kind) {
  const i = s.hanger, old = i < 0 ? 0 : i < hems.size ? 2 : 1;
  if (kind === old) return;
  if (old) {
    const mid = old === 2 ? --hems.size : i;
    if (i !== mid) hangSeat(i, hangers[mid]);
    const last = hangers.pop();
    if (mid < hangers.length) hangSeat(mid, last);
    s.hanger = -1;
  }
  if (kind) {
    const end = hangers.length, at = kind === 2 ? hems.size++ : end;
    if (at !== end) hangSeat(end, hangers[at]);
    hangSeat(at, s);
  }
}
let goings = null, asked, strides;
function weighs(s) {
  tallies(s, s.had && (s.live || (s.rig.treads && s.had !== 1 && !s.off)) ? s.live : -1);
  if (s.tally !== 0 || s.rig.alone) asked ??= $later("motion/going.js", () => import("./going.js")).then(yet((m) => { goings = m.passes; }));
  if (s.had && s.live) strides ??= $later("motion/strides.js", () => import("./strides.js"));
  hangKind(s, s.had && s.slot >= 0 ? hung.get(s.t) ?? 0 : 0);
}
export function hangsOf(t, is, cloth = is) {
  const n = is ? (cloth ? 2 : 1) : 0;
  if ((hung.get(t) ?? 0) === n) return; if (n) hung.set(t, n); else hung.delete(t);
  const first = sat.get(t), s = awake.get(first); if (s !== undefined) weighs(s);
  if (first !== undefined) { home[first * 4 + LAYS] = n ? 0 : 2; gpu.writeBuffer(home, first * 4 + LAYS, 1); }
}

const holds = (S, s) => +(S?.held === true) + 2 * +(S?.legs === true) + 4 * +(S?.bids === true) + 8 * (s.news & 31);
function walking(m, o, L) { return m?.walks === true && L.gone === 0 && L.weight >= 0.5 && !goes(o, L); }
const legged = (S, r) => !!r && (S.over.some((o) => { const L = o.motion.over, m = motionOf(o); return L !== undefined && walking(m, o, L) && suits(m, r); }) || walks(r, null, S.posed));
function strung(S, list, blow) {
  let next = null; for (let i = list.length; i-- > 0; ) { const P = blow ? list[i].motion.knock : list[i].motion.posed; if (P === undefined) { made.add(list[i]); relays(S); } else { P.next = next; next = list[i]; } } return next;
}

function firsts(S, first, held, legs = false, bid = false) {
  S.first = first; S.held = held; S.legs = legs; S.bids = bid; const s = stateOf(S.t); if (s === undefined) return;
  seatSays(s); lives(s); plains(s);
}


function retells(o, t, came) {
  const { id, lets: f } = told.get(o) ?? {}, of = motions.get(id)?.rig ?? owed.get(id), r = rigOf(t); if (r === undefined || of === undefined || of === r.id) return;
  const L = o.motion.over; if (L === undefined || !ours(o, t)) return;
  
  if (stays.has(o)) { untells(o); destroy(o); return; }
  if (goes(o, L)) return;
  const mine = heres.has(o), own = (came && f?.again ? undefined : bodies.turned?.(id, of, r, (x) => plays(t, x, mine) !== null)) ?? null, as = own === null ? asOf(t, id, false) : own.id; if (as === id) return;
  const { since, fade, out, late, waits, nth } = L, m = motions.get(id); let { lead, rate } = L;
  if (own !== null && m?.loop === true && rate === Math.fround(1 / m.seconds)) { rate = Math.fround(1 / own.seconds); lead = phaseOf(L) - rate * (time.now - since); }
  const n = plays(t, as, mine) !== null ? 0 : laysOver(t, as, L, mine, o["motion/here"], o["motion/lone"], { since, lead, rate, fade, out, late, waits, secs: own !== null && rate === Math.fround(1 / own.seconds) ? own.seconds : L.secs, nth }, o.ends);
  if (n) { keyed1(t, as); if (f !== null) { f.o = n; letsOf1.set(n, f); } comes(n, "over"); } untells(o); destroy(o);
}
let bidding;
bodies.bidden = () => laid.forEach(relays);
function chains(S) {
  
  S.dirty = false; sweeps(); const t = S.t, b = t["motion/body"]; if (S.dead || t.at === undefined) return;
  let away = false, bid = false, legs = false, onto = false, whole = 0, linked = 0, any = S.posed.length + S.knock.length !== 0;
  
  if (bodies.as !== undefined) for (let i = 0, was = S.over.length; i < was; ) { const o = S.over[i]; retells(o, t, S.came); if (S.over[i] === o) i++; else was--; } S.came = false;
  const of = rigOf(t), held = of?.treads != null, rowed = of && b.first !== 0; standing.set(t); if (held) bidding ||= (void $later("motion/paths.js", () => import("./paths.js")), true);
  for (let i = 0; i < S.over.length; i++) {
    const o = S.over[i], L = o.motion.over, R = told.get(o), m = motions.get(R.id);
    if (L === undefined) { made.add(o); away = true; }
    if (!suits(m, of)) continue;
    if (R.whole) {
      if (held && !bid && m !== undefined) bid = bodies.bids?.(m, of) === true;
      if (L !== undefined) inserts(loops, whole++, o, L);
    }
    
    const touch = R.to !== undefined || needsSolver(m, of);
    if (touch) {
      onto = true;
      if (!contacts) { R.from = undefined; any = true; continue; }
      R.from ??= time.now;
    }
    if (!R.whole || m?.aims === true || (m?.touches === true && L?.to)) {
      any = true; if (rowed && L !== undefined) inserts(link, linked++, o, L);
    }
    legs ||= L !== undefined && walking(m, o, L);
  }
  any &&= b !== undefined; const r = any ? of : undefined;
  if (S.e !== null && itsSaid(S) !== undefined && (!r || S.n !== 1 + r.count * 8)) unsays(S);
  if (bears(S) === 0) { firsts(S, null, false); if (laid.get(t) === S) { laid.delete(t); unlaid.push(S); } return; }
  firsts(S, links(loops, whole, true), any, !!of && (legs || walks(of, null, S.posed)), bid);
  if (away) relays(S);
  
  if (!r || !rowed) return;
  if (S.e === null) {
    
    S.n = 1 + r.count * 8; S.rows = gets(S.n); const bare = (at, n) => { home.fill(0, at * 4, at * 4 + n); gpu.writeBuffer(home, at * 4, n); }; bare(S.rows, 4); if (time.now === stood) bare(b.first, 3);
    
    S.e = $spawnAt($s19, { "motion/said": { body: t, rows: S.rows, seat: again(S.rows), since: time.now }, "motion/solver": false }); saids.add(S);
  }
  if ((S.onto = onto)) ontos.add(S); else ontos.delete(S);
  
  const E = S.e.motion.said, rest = (rigs.get(r.id) ?? r).at, over = links(link, linked, false); let own = 0;
  
  for (let i = 0; i < linked && i < 24; i++) if (told.get(link[i])?.own === true) own |= 1 << i;
  S.e.motion.solver = contacts && onto; E.own = own; E.rest = rest; E.over = over;
  E.posed = strung(S, S.posed, false); E.knock = strung(S, S.knock, true);
}


const itsSaid = (S) => { const E = S.e.motion?.said; if (E !== undefined && E.rows === S.rows) return E; S.e = null; gives(S.rows, S.n); unsaid(S); return undefined; };
function unsays(S) { destroy(S.e); S.e = null; gives(S.rows, S.n); unsaid(S); }
function drops(S) {
  S.dead = true; laid.delete(S.t);
  if (S.e !== null && itsSaid(S) !== undefined) unsays(S);
  for (const o of [...S.over, ...S.posed, ...S.knock]) { if (heres.has(o)) destroy(o); untells(o); }
}



const owed = new Map();
export function owes(id, rig) { if (!motions.has(id)) owed.set(id, rig); }

const offered = new Map();
export function offers(ids, ask) { for (const id of ids) offered.set(id, ask); for (const [o, R] of told) if (R.kind === "over" && offered.get(R.id) === ask) { keysOf(o); relays(R.S); } }

export function unowes(id) { owed.delete(id); keysFor(id); }

const nears = (ends, out) => ends > 0 && (clocks(), (ends - swept[1]) * (2 * MS) <= 2 * out + 1);
const goes = (o, L) => stays.has(o) || (L.out !== 0 && L.out !== HOLDS && nears(o.ends, L.out));


export function motionPhase(rate, age, lead) { return rate * age + lead; }


export function motionFade(age, fade) { const x = Math.min(1, Math.max(0, age / Math.max(Math.abs(fade), 1e-9))), s = x * x * (3 - 2 * x); return fade === 0 ? 1 : fade > 0 ? s : 1 - s; }
export function motionWeight(weight, fade, age, out, left, gone) { return weight * motionFade(age, fade) * motionFade(left, Math.max(out, 0)) * (1 - motionFade(gone, Math.max(fade, 1e-6))); }
const phaseOf = (L) => motionPhase(L.rate, time.now - L.since, L.lead), offBy = (by, loop) => Math.abs(loop ? by - Math.round(by) : by);

const stays = new Map();
function overs(t, o, L) {
  let is = 0;
  for (let k = 0; k < 2; k++) {
    const list = k === 0 ? lain(t) : unlisted.get(t) ?? empty;
    for (let i = 0; i < list.length; i++) {
      const u = list[i], U = u.motion.over; if (U === undefined || !(U.since > L.since) || U.weight !== 1 || U.gone !== 0 || goes(u, U) || (heres.has(u) && !heres.has(o)) || !wholly(u)) continue;
      if (!U.waits && U.since + U.fade <= time.now) return 2;
      is = 1;
    }
  }
  return is;
}
function keeps(o, L, fade) { stays.set(o, fade); if (o.ends > 0) { L.out = 0; o.ends = 0; rings(o); } }

function keepsOn(t) {
  const over = lain(t); for (let i = 0; i < over.length; i++) { const o = over[i], L = o.motion.over; if (L !== undefined && !stays.has(o) && !L.waits && wholly(o) && goes(o, L) && (o.ends - time.now) * MS >= L.out - 1 && overs(t, o, L) !== 0) keeps(o, L, L.out / MS); }
}

function frees(S) {
  if (stays.size !== 0) for (const o of S.over.slice()) { const fade = stays.get(o), L = o.motion.over; if (fade !== undefined && L !== undefined && overs(S.t, o, L) === 0) { stays.delete(o); outs(S.t, o, L, fade); } }
}

function outs(t, o, L, fade, at = time.now) {
  const is = (stays.has(o) || (!(at > time.now) && !goes(o, L))) && !L.waits && wholly(o) ? overs(t, o, L) : 0;
  
  
  if (is === 1) return keeps(o, L, fade);
  if ((!(fade > 0) && !(at > time.now)) || is === 2) { const S = told.get(o)?.S; untells(o); o.ends = Math.max(time.now, 1e-3); if (S !== undefined) relays(S); return; }
  stays.delete(o);
  if (L.out !== 0 && L.out !== HOLDS && o.ends > 0 && o.ends <= at + fade && (at <= time.now || goes(o, L) || motions.get(idIn(L))?.loop !== true)) return;
  
  o.ends = at + fade; const kept = o.ends - at; L.out = kept > 0 ? Math.max(1, mills(kept)) : mills(fade); rings(o); reposes(t);
}

function plays(t, id, mine, going = false) {
  const over = lain(t); let last = null, away = null, at = -Infinity;
  for (let i = over.length; i-- > 0; ) {
    const o = over[i]; if (told.get(o)?.id !== id || heres.has(o) !== mine) continue;
    
    const L = o.motion?.over; if (L === undefined) { if (mine) untells(o); else away = o; } else { const since = L.since; if (since > at && goes(o, L) === going) { last = o; at = since; } }
  }
  if (last === null && !going && (last = away) === null && early.size !== 0) for (const [o, kind] of early) { const L = o.motion.over; if (kind === "over" && L !== undefined && L.body === t && idIn(L) === id && heres.has(o) === mine) return o; }
  return last ?? (mine && !going ? waits1(t, id) : null);
}

const saidHere = (o) => heres.has(o) && o["motion/lone"] !== true;

const begunIn = new Map();

function covered(t, R, its, here) {
  const over = lain(t);
  for (let i = 0; i < over.length; i++) { const o = over[i], L = o.motion.over; if (L !== undefined && onTop(L, its) && (here ? L.weight === 1 && saidHere(o) : !heres.has(o)) && !goes(o, L)) { const O = told.get(o); if (O.whole && (O.begun > R.asked || O.asked < R.asked)) return true; } }
  return false;
}

export function looped(t) {
  for (const o of lain(t)) { const L = o.motion.over; if (L !== undefined && motionOf(o)?.loop === true && !goes(o, L)) return true; }
  return false;
}

const bonedBy = (t, of) => { const b = t.motion?.body, own = fits.get(b?.own)?.id; if (own !== undefined) return own; const person = bodies.rig?.(t); return (of === undefined ? b?.rig : onto(t, of, person)) || person; };
const asOf = (t, id, line) => { const of = bodies.as === undefined ? undefined : motions.get(id)?.rig ?? owed.get(id); if (of === undefined) return id; const its = bonedBy(t, of); return its === of || its === undefined ? id : bodies.as(id, its, t, line); };
export function playing(t, id) { sweeps(); id = asOf(t, id); const o = plays(t, id, false) ?? plays(t, id, true), m = o?.motion.over?.waits ? motions.get(id) : undefined; if (m !== undefined) begins(o, m); return o !== null; }


const misfitted = new Map(), askers = new Map();

function misfits(t, m, id, r, at) {
  const of = rigs.get(m.rig); if (at === undefined || r === undefined || of === undefined || alike(of, r) || listOf(misfitted, id).includes(r.id) || asOf(t, id, false) !== id) return;
  misfitted.get(id).push(r.id); faults(at ?? new Error(), `play: the motion is of rig ${of.name} (${of.count} bones), and its body has rig ${r.name} (${r.count} bones): it moves none of them`, "motion-rig");
}

const listed1 = new WeakMap(), modelsOf = (t) => {
  const ps = parts(t); let ids = listed1.get(ps); if (ids !== undefined) return ids;
  listed1.set(ps, (ids = [])); for (let k = 0; k < ps.length; k++) if (ps[k].model !== undefined) ids.push(idOf(ps[k].model));
  return ids;
};


const dueOf = (t) => { for (const i of modelsOf(t)) if (!rigs.has(i) && !bare.get(i)) return i; return 0; };

const bonesOf = (t, id) => { for (const p of parts(t)) if (p.model !== undefined && idOf(p.model) === id) return void $later("motion/stored.js", () => import("./stored.js")).then(yet(({ stored }) => stored(p.model, undefined, true))); };

const apartAt = (a, b) => { let d = 0; for (let i = 0; i < a.count; i++) for (let k = 0; k < 3; k++) d += (f32[a.at + RIG + i * BONE + k] - f32[b.at + RIG + i * BONE + k]) ** 2; return d; };

const worn = (t, rig) => {
  const ids = modelsOf(t), of = rigs.get(rig), n = of?.count; if (ids.includes(rig) || of?.model === false) return rig;
  let is = 0, most = 0, near = Infinity;
  for (const i of ids) {
    const r = rigs.get(i), s = r === undefined ? 0 : r.count === n ? 1e9 : r.count, d = s === 1e9 ? apartAt(of, r) : 0;
    if (s > most || (s === 1e9 && s === most && d < near)) { most = s; is = i; near = d; }
  }
  return is || (ids.find((i) => !bare.has(i)) ?? rig);
};


const twinned = (a, b) => a !== undefined && b !== undefined && a.count === b.count && bonesAs(data, a.at + RIG, data, b.at + RIG, a.count * BONE);

const had = new Map(), regains = (t, b, id) => { const h = had.get(t); if (h === undefined || h[0] !== id) return false; had.delete(t); if (b.rig !== h[1] || b.own !== 0 || !hasAuthority(t) || !twinned(rigs.get(id), rigs.get(b.rig))) return false; left.delete(t); b.rig = id; return true; };
const swapped = (t, old, rig) => { const ids = modelsOf(t); return ids.includes(rig) && (!ids.includes(old) || bare.has(old)) && rigs.get(old)?.model !== false && !twinned(rigs.get(old), rigs.get(rig)); };

export const strays = (t) => { const b = t.motion.body; return b.first !== 0 && b.said === 0 && b.rig !== 0 && rigs.get(b.rig)?.model !== false && !modelsOf(t).includes(b.rig); };

const left = new Map(), astray = (t, old) => (left.get(t) === old || (modeled.has(t) && rode.get(t) === old)) && !modelsOf(t).includes(old);

const chose = new Map(), picked = (t, rig, of) => { if (rig === of && modelsOf(t).includes(rig)) chose.delete(t); else chose.set(t, rig); return rig; };

const nearer = (t, old, of, rig) => { const ids = modelsOf(t); return chose.get(t) === old && ids.includes(rig) && rigs.has(rig) && rigs.has(old); };

const onto = (t, of, rig = worn(t, of)) => { const b = t.motion?.body, ids = modelsOf(t); if ((b === undefined || b.own === 0) && ids.includes(rig) && dueOf(t) !== 0) return b !== undefined && rigs.has(b.rig) ? b.rig : ids.find((i) => rigs.has(i) || !bare.get(i)); return b === undefined || (b.own === 0 && b.rig !== rig && (b.rig === 0 || left.get(t) === b.rig || ((astray(t, b.rig) || swapped(t, b.rig, rig)) && rigs.has(rig)) || nearer(t, b.rig, of, rig))) ? rig : b.rig; };


const laysOver = (t, id, how, mine, here, lone, L, ends) => {
  const over = { body: t, to: how?.to ?? null, motion: lowId(id), wide: wideId(id), blend: how?.blend ?? 0, weight: how?.weight ?? 1, late: later.has(-id), ...L }, n = $spawnAt($s20, { "motion/over": over, ends, heldWith: mine ? undefined : t, "motion/here": here ? true : undefined, "motion/lone": lone ? true : undefined });
  if (n && Math.abs(n.ends - ends) * 60 > 1) { untells(n); n.ends = ends; n["motion/over"] = over; }
  return n;
};
function begun(n, t, id, mine, lone, asks) {
  untells(n); begunIn.set(n, sweep); if (asks) askers.set(n, new Error()); if (mine) heres.add(n); if (!lone && !(n.ends > 0)) letsOf1.set(n, letsOf2(n, t, id));
  
  if (mine) { listOf(unlisted, t).push(n); listedOn.set(n, t); resaid = true; rouses(); } else { made.add(n); comes(n, "over"); }
  keepsOn(t);
}

const nths = new Float64Array([-1, 0]), nthOf = (now) => { if (nths[0] !== now) { nths[0] = now; nths[1] = 0; } return nths[1]++; };
let loned = false;
export function play(t, id, how) {
  if (how?.lone !== undefined && !loned) { loned = true; faults(new Error(), "play: lone is no word of play's: here: true lays a motion on this device alone, and its moments and the pictures of a play keep it. a copy of avatar/acts.js that says it is as it is written now behind spawn eject lib/avatar/acts"); }
  return layed(t, id, how, false);
}

bodies.lone = (t, id, how) => layed(t, id, how, true);

function layed(t, id, how, lone) {
  if (t.at === undefined) return true; sweeps(); const now = swept[0], asked = motions.get(id)?.rig ?? owed.get(id); id = asOf(t, id); poses(id);
  const m = motions.get(id), of = m?.rig ?? owed.get(id), mine = lone || how?.here === true; if (of === undefined) return true;
  
  if (how?.weight === 0 && how.fade > 0) { const o = plays(t, id, mine), L = o?.motion.over; if (L !== undefined && told.has(o)) outs(t, o, L, how.fade); else if (o !== null) { lists(t, o); destroy(o); } return true; }
  
  
  const b = t.motion.body, bones = onto(t, asked ?? of, bodies.rig?.(t)), fade = how?.fade ?? (b === undefined ? 0 : 0.2);
  if (left.size !== 0) left.delete(t);
  
  if (b === undefined) t.motion.body = { rig: picked(t, bones, asked) }; else if (b.rig !== bones && (!mine || hasAuthority(t))) b.rig = picked(t, bones, asked);
  if (!lone) keyed1(t, id);
  const own = mine || alone(t);
  if (m === undefined) {
    if (plays(t, id, mine) !== null) return true;
    const n = laysOver(t, id, how, mine, own && !lone, lone, { since: now, lead: how?.rate ?? -1, rate: 0, fade, out: mills(how?.out ?? 0.2), waits: true, nth: nthOf(now) }, how?.end === undefined ? 0 : how.end + (how.out ?? 0.2));
    if (n) begun(n, t, id, mine, lone, of !== bones);
    return true;
  }
  const start = how?.start, end = how?.end, rate = Math.fround(how?.rate ?? 1 / m.seconds), out = m.loop && end === undefined ? 0 : how?.out ?? 0.2;
  if (!(rate >= 0 && rate < Infinity && fade >= 0 && fade < Infinity && out >= 0 && (start === undefined || start - start === 0) && (end === undefined || end - end === 0))) throw sentence("motion-number", new Error("play: rate, fade, out, start and end are numbers, and rate, fade and out are not under 0"));
  const ended = start !== undefined && !m.loop && rate * (now - start) >= 1;
  
  if (ended && out !== Infinity) return false;
  let o = plays(t, id, mine), L = o?.motion.over;
  
  if (o === null && start !== undefined) {
    const g = plays(t, id, mine, true), G = g?.motion.over; if (G !== undefined && G.lead === Math.fround(G.rate * (G.since - start))) return true;
    if (G !== undefined && end === undefined && !m.loop && Math.abs(g.ends - G.since - (1 - G.lead) / G.rate) < 0.02 && offBy(rate * (now - start) - phaseOf(G)) <= rate / 20) { o = g; L = G; }
  }
  
  const turned = L !== undefined && how?.to !== undefined && L.to !== how.to;
  
  const R = L === undefined ? undefined : told.get(o), under = !lone && R?.whole === true && (!mine || (how?.weight ?? L.weight) === 1) && covered(t, R, L, mine); if (R !== undefined) R.asked = sweep;
  
  const anew = L !== undefined && !L.waits && start !== undefined && fade > 0 && rate > 0 && now - L.since >= L.fade && offBy(rate * (now - start) - phaseOf(L), m.loop) > rate / 20;
  
  if (o !== null && !turned && !under && !anew) {
    if (L === undefined) return true;
    lets(o); if (L.waits) begins(o, m);
    
    let paced = false, lead = L.lead, pace = L.rate;
    if (how?.rate !== undefined && pace !== rate) { const age = now - L.since; lead = motionPhase(pace, age, lead) - rate * age; pace = rate; }
    if (start !== undefined && pace !== 0) lead = pace * (L.since - start);
    if (L.rate !== pace) { L.rate = pace; paced = true; }
    if (how?.rate !== undefined) L.secs = -1;
    if (L.lead !== Math.fround(lead)) { L.lead = lead; paced = true; }
    if (how?.blend !== undefined) L.blend = how.blend;
    if (how?.weight !== undefined) L.weight = how.weight;
    if (how?.out !== undefined && !m.loop && L.out !== mills(out)) { L.out = mills(out); paced = true; }
    if (paced && !m.loop) o.ends = L.out === HOLDS || !(L.rate > 0) ? 0 : L.since + (1 - L.lead) / L.rate;
    if (end !== undefined && out !== Infinity) outs(t, o, L, out, Math.max(end, now));
    return !ended;
  }
  
  let lead = start === undefined ? 0 : (rate || 1) * (now - start);
  if (start === undefined && (m.loop || turned)) { const g = turned || under ? o : plays(t, id, mine, true), G = g?.motion.over; if (G !== undefined) lead = phaseOf(G); }
  if (turned && !m.whole) outs(t, o, L, fade);
  if (anew) { L.out = 0; o.ends = o.ends > 0 ? Math.min(o.ends, now + fade) : now + fade; rings(o); }
  
  const r = fits.get(b?.own) ?? (dueOf(t) === 0 ? rigs.get(bones) : undefined); misfits(t, m, id, r, null);
  
  const n = laysOver(t, id, how, mine, own && !lone, lone, { since: now, lead, rate, fade, out: mills(out), secs: how?.rate === undefined ? m.seconds : -1, nth: nthOf(now) }, !m.loop && rate > 0 && out !== Infinity ? now + (1 - lead) / rate : 0); if (!n) return true;
  begun(n, t, id, mine, lone, r === undefined && of !== bones);
  
  const nl = n.motion?.over; if (end !== undefined && out !== Infinity && nl !== undefined) outs(t, n, nl, out, Math.max(end, now));
  return !ended;
}
export function stop(t, id, fade = 0.2) {
  sweeps(); id = asOf(t, id);
  for (let all = lain(t), i = 0; i < all.length; i++) {
    
    const o = all[i], R = told.get(o); if (R === undefined || R.id !== id) continue;
    if (all === lain(t)) { all = all.slice(i); i = 0; }
    const L = o.motion.over; if (L !== undefined) outs(t, o, L, fade);
  }
  const n = waits1(t, id); if (n !== null) { lists(t, n); heres.delete(n); destroy(n); }
}


const turnsAbout = (L, long) => { const s = motionFade(time.now - L.since, L.till - L.since || 1e-9); L.since = time.now - (0.5 - Math.sin(Math.asin(1 - 2 * (1 - s)) / 3)) * long; L.till = L.since + long; L.up = !L.up; };

const limped = new Map(); let limpedAt = -1;
export function limp(t, on = true, seconds = 0.7) {
  if (t.motion.body === undefined) return;
  const L = t.motion.limp;
  if (L === undefined) { if (on) { sweeps(); if (limpedAt !== sweep) { limped.clear(); limpedAt = sweep; } if (!limped.has(t)) { const F = { since: time.now, till: time.now + 0.06 }; limped.set(t, F); t.motion.limp = F; } } }
  else if (!!on === L.up) { if (on || seconds > 0) turnsAbout(L, on ? 0.06 : seconds); else $drop(t.motion, "limp"); }
}

const bonesOf1 = (t, body) => rigOf(t, body) ?? rigs.get(bodies.rig?.(t));


const saidAhead = new Map();
function aheadSeated(t, who) {
  const M = saidAhead.get(t), r = M && bonesOf1(t); if (!r) return; saidAhead.delete(t); const heldHere = who != null && hasAuthority(t);
  for (const a of M.values()) { if (a[6] !== true && !heldHere) continue; if (boneIn(r, a[0]) < 0) faults(new Error(), boneless(r, a[0], "pose")); else pose(t, ...a); }
}
export function pose(t, bone, x, y, z, weight = 1, over = false, here = false) {
  sweeps(); odd = null; x = no(x); y = no(y); z = no(z); weight = no(weight); if (odd !== null) oddly(`pose: a turn or the weight of bone "${bone}" is no number: 0 is taken for it`);
  
  const B = t.motion?.body; if (B === undefined || (B.rig === 0 && B.own === 0 && bodies.rig?.(t) === undefined)) { const id = worn(t, 0); if (rigs.has(id) && !anothers(t)) { if (B === undefined) t.motion.body = { rig: picked(t, id) }; else B.rig = picked(t, id); } else if (B === undefined) return; }
  const r = bonesOf1(t, B);
  if (!r || saidAhead.size !== 0) {
    const key = (here === true ? "here " : "") + bone; let M = saidAhead.get(t);
    if (r || weight === 0) M?.delete(key); else { if (M === undefined) saidAhead.set(t, (M = new Map())); M.set(key, [bone, x, y, z, weight, over, here]); }
    if (!r) return;
  }
  const b = boneOf(r, bone, "pose"), mine = here === true;
  const S = laid.get(t), R = (mine ? S?.local : S?.shared)?.[b];
  if (weight === 0) { if (R) { untells(R.o); destroy(R.o); } return; }
  euler(x, y, z, Q);
  if (!R) { const o = $spawnAt($s21, { "motion/posed": { body: t, bone: b, turn: [Q[0], Q[1], Q[2], Q[3]], weight, over: !!over }, heldWith: mine ? undefined : t, "motion/here": mine || alone(t) ? true : undefined }); if (o) (mine ? heres : made).add(o); return void tells(o, "posed", t, b); }
  const o = R.o, P = o.motion.posed; if (P === undefined) return;
  lets(o, R);
  const T = P.turn;
  if (T.x !== Math.fround(Q[0]) || T.y !== Math.fround(Q[1]) || T.z !== Math.fround(Q[2]) || T.w !== Math.fround(Q[3]) || P.weight !== Math.fround(weight) || P.over !== !!over) { T.x = Q[0]; T.y = Q[1]; T.z = Q[2]; T.w = Q[3]; P.weight = weight; P.over = !!over; if (!(time.now - R.at >= 0.03)) R.S.quick = true; R.at = time.now; reposes(t, !R.S.quick, B); }
}



export function motionDies(pull, long) { return Math.sqrt((1.5 * pull) / long); }
const W = new Float64Array(3);
export function knock(t, at, v) {
  sweeps();
  const r = bonesOf1(t), a = t.at; if (!r || a === undefined) return;
  const [sx, sy, sz] = sized(t, r);
  
  if (!(sx > 0 && sy > 0 && sz > 0)) return;
  
  const up = [t.rotation ?? { x: 0, y: 0, z: 0 }];
  for (let c = t, p = c.at.parent; p && p.at !== undefined; c = p, p = c.at.parent) { const L = p.skeleton && riders.on.get(c) === p ? riders.of.get(p) : undefined; if (L !== undefined) up.push((p.skeleton + 2 + 2 * L[L.indexOf(c) + 1]) * 4); if (p.rotation !== undefined) up.push(p.rotation); }
  W[0] = v[0]; W[1] = v[1]; W[2] = v[2];
  for (let i = up.length - 1; i >= 0; i--) {
    const u = up[i]; if (typeof u === "number") { copied(home, u, 4, 0, Q); unit(); } else euler(u.x, u.y, u.z, Q);
    back(Q, 0, A); turns(A, 0, W, 0, W, 0);
  }
  let bone = 0, ox = 0, oy = 0, oz = 0;
  if (typeof at === "string" || typeof at === "number") {
    bone = boneOf(r, at, "knock");
    const o = r.at + RIG + bone * BONE, co = tipOf(r.at, o);
    ox = (f32[co] - f32[o]) / 2; oy = (f32[co + 1] - f32[o + 1]) / 2; oz = (f32[co + 2] - f32[o + 2]) / 2;
  } else {
    const n = at.length - 3; let best = Infinity;
    V[0] = at[n] - a.x; V[1] = at[n + 1] - a.y; V[2] = at[n + 2] - a.z; turns(A, 0, V, 0, V, 0);
    for (let i = 0; i < r.count; i++) {
      const o = r.at + RIG + i * BONE, co = tipOf(r.at, o);
      const jx = f32[o] * sx, jy = f32[o + 1] * sy, jz = f32[o + 2] * sz, ex = f32[co] * sx - jx, ey = f32[co + 1] * sy - jy, ez = f32[co + 2] * sz - jz, ee = ex * ex + ey * ey + ez * ez;
      const s = ee > 0 ? Math.min(1, Math.max(0, ((V[0] - jx) * ex + (V[1] - jy) * ey + (V[2] - jz) * ez) / ee)) : 0, d = Math.hypot(V[0] - jx - s * ex, V[1] - jy - s * ey, V[2] - jz - s * ez);
      if (d < best) { best = d; bone = i; ox = (V[0] - jx) / sx; oy = (V[1] - jy) / sy; oz = (V[2] - jz) / sz; }
    }
  }
  
  const N = t.motion.limp === undefined && limpedAt === sweep ? limped.get(t) : undefined;
  if (N !== undefined) { if (N.struck === undefined || N.bone === bone) { N.struck = time.now; N.bone = bone; N.kick = [W[0], W[1], W[2]]; delete N.kick2; } else { N.bone2 = bone; N.kick2 = [W[0], W[1], W[2]]; } t.motion.limp = N; return void stirs(t); }
  const F = t.motion.limp; if (F !== undefined && !F.up) { const two = Math.abs(F.struck - time.now) < 1e-3 && F.bone !== bone, K = two ? F.kick2 : F.kick; if (two) F.bone2 = bone; else { F.bone = bone; F.kick2.x = F.kick2.y = F.kick2.z = 0; } K.x = W[0]; K.y = W[1]; K.z = W[2]; F.struck = time.now; return void stirs(t); }
  const pull = Math.hypot(...own.gravity), long = f32[data[r.at + 5] + bone * GIVE + 2] * sy;
  if (!(pull > 0)) throw sentence("motion-gravity", new Error("knock: this world has no gravity, and a blow comes back by it"));
  if (!(long > 0)) return;
  const o = $spawnAt($s22, { "motion/knock": { body: t, bone, at: [ox, oy, oz], v: [W[0], W[1], W[2]], since: time.now }, heldWith: t, "motion/here": alone(t) ? true : undefined, ends: time.now + 10.3 / motionDies(pull, long) }); if (o) made.add(o); tells(o, "knock", t, 0);
}


const heap = [], rung = new Map(), LEAVES = -2, LETS = -3;
const sinks = (x, i) => { for (let p; i > 0 && heap[(p = (i - 1) >> 1)].at > x.at; i = p) (heap[i] = heap[p]).i = i; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].at < heap[c].at) c++; if (heap[c].at >= x.at) break; (heap[i] = heap[c]).i = i; i = c; } (heap[i] = x).i = i; };
const lifts = (x) => { const end = heap.pop(); if (end !== x) sinks(end, x.i); x.i = -1; };
const unrings = (o) => { const x = rung.get(o); if (x?.i >= 0) lifts(x); rung.delete(o); };

function rings(o, x) {
  const L = o.motion.over, m = L === undefined ? undefined : motions.get(idIn(L)), n = m?.marks?.length ?? 0, was = rung.get(o) ?? x;
  if (m === undefined) return void unrings(o);
  const R = told.get(o), hides = R !== undefined && R.whole && !R.in && L.weight === 1 && (stays.has(o) || !goes(o, L)) ? L.since + L.fade : Infinity;
  let phase; const k = n !== 0 && L.rate > 0 ? nextMark(m, (phase = phaseOf(L)), was === undefined ? phase - 1e-9 : was.done) : -1;
  const due = k < 0 ? Infinity : L.since + (Math.floor(k / n) + m.marks[k % n][0] - L.lead) / L.rate;
  
  const ends = o.ends, leaves = R !== undefined && ends > 0 ? ends : Infinity;
  
  let lets = Infinity; if (leaves !== Infinity && L.out !== 0 && L.out !== HOLDS && (lets = leaves - L.out / MS) <= (clocks(), swept[1])) lets = Infinity;
  if (hides === Infinity && due === Infinity && leaves === Infinity) return void unrings(o);
  const e = was ?? { o, k: -1, at: 0, done: n === 0 ? -1e-9 : (phase ?? phaseOf(L)) - 1e-9, i: -1 };
  e.at = Math.min(due, hides, leaves, lets); e.k = due < hides && due <= Math.min(leaves, lets) ? k : lets <= hides && lets !== Infinity ? LETS : leaves < hides ? LEAVES : -1;
  rung.set(o, e); sinks(e, e.i < 0 ? heap.push(e) - 1 : e.i);
}

function nextMark(m, phase, done) {
  const n = m.marks.length; let k = m.loop ? Math.max(0, Math.floor(done), Math.floor(phase - 1)) * n : 0;
  while ((m.loop || k < n) && Math.floor(k / n) + m.marks[k % n][0] <= done) k++;
  return !m.loop && k >= n ? -1 : k;
}
function lasts(o, k, phase) {
  const R = told.get(o), m = motions.get(R?.id), t = R?.S.t; if (m === undefined || m.loop || t === undefined || t.motion.body === undefined) return;
  for (; k < m.marks.length && m.marks[k][0] <= phase + 1e-6; k++) hers(m.marks[k][1], t);
}
function toll(x) {
  lifts(x);
  const R = told.get(x.o), L = x.o.motion.over, m = L === undefined ? undefined : motions.get(idIn(L)), n = m?.marks?.length ?? 0, t = R?.S.t, b = t?.motion.body;
  if (m === undefined || b === undefined || (x.k >= 0 && n === 0)) return void rung.delete(x.o);
  if (x.k === LETS) { relays(R.S); frees(R.S); }
  else if (x.k === LEAVES) {
    if (x.o.ends <= swept[0] && x.o.ends > 0) {
      const k = n !== 0 && L.rate > 0 ? nextMark(m, phaseOf(L), x.done) : -1; if (k >= 0) lasts(x.o, k, phaseOf(L));
      return void untells(x.o);
    }
  } else if (x.k < 0) {
    R.in = true; soils(R.S);
    
    for (const u of R.S.over.slice()) { const U = u.motion.over; if (u !== x.o && U !== undefined && U.since < L.since && !U.waits && told.get(u)?.whole && (heres.has(u) ? stays.has(u) || (told.get(u).id === R.id && saidHere(u) && saidHere(x.o)) : !heres.has(x.o))) { untells(u); destroy(u); } }
  } else { x.done = Math.floor(x.k / n) + m.marks[x.k % n][0]; hers(m.marks[x.k % n][1], t); }
  rings(x.o, x);
}


export const shape = { looks: null };
const grounds = () => { shaped.sdf.grounds(); $later("motion/ground.js", () => import("./ground.js")); };
if (shaped.sdf !== null) grounds(); else shaped.asks.push(grounds);

let ran1 = 0, gx = NaN, gy = NaN, gz = NaN;

function beats() {
  sweeps(); if (wanted.length !== 0 && drawn) poses(wanted.shift());
  const g = own.gravity; if (g[0] !== gx || g[1] !== gy || g[2] !== gz) { f32[2] = gx = g[0]; f32[3] = gy = g[1]; f32[4] = gz = g[2]; wrote(2, 3); }
  if (!homing && carrying.length !== 0) homes();
  if (saying === 0 && drawn && (said.size !== 0 || motions.size !== 0)) lays();
}
on("tick", () => {
  resumes();
  
  if (bodies.still !== null) { bodies.still = null; for (let i = 0; i < states.length; i++) listens(states[i], 2); }
  { const ran = ((ran1 & 1) === 0 && (posing + last || (bared && !bodies.posed)) && passes[0].ran ? 1 : 0) | ((ran1 & 2) === 0 && many[0] !== 0 && goings?.[0].ran ? 2 : 0); if (ran !== 0) { ran1 |= ran; bodies.footed?.(1); } }
  beats();
  while (heap.length !== 0 && heap[0].at <= swept[0]) toll(heap[0]);
  const k = beat[1];
  if (dueAt !== k) {
    dueAt = k;
    for (let i = 0; i < states.length;) {
      const page = i >> 5, end = i + 32;
      if (!(soon[page] <= k)) { i = end; continue; }
      soon[page] = Infinity;
      for (; i < end && i < states.length; i++) {
        const s = states[i], at = s.due;
        if (at > k) { if (at < soon[page]) soon[page] = at; }
        else if (at >= 0) { s.due = -1; settles(s); }
      }
    }
    heeds(2);
  }
  if (saying === 1 && overlain[0]?.()) overlaid();
});





const free = new Map(), seated = new Map(), sat = new Map(), rode = new Map(), satOwn = new Map(), modeled = new Set(), limpRows = new Map(), saidOf = new Map();







let saidRows = 1;
let rows = ROWS, frames = 0, last = 0, rested = 0, ragdoll;

let rest1 = 0;






const WOKEN = 0xffff;

const LAST = 2;
let words = new Uint32Array(64); const wordOf = new Map(), spare = [], put = [], queued = [];
let serial = 0, wordN = 2, plain = 0; const astir = { n: 0, said: 0 };
const says = (w, n) => { words[w] = n; if (queued[w] !== serial) { queued[w] = serial; span(put, w, 1); } rouses(); };




const seeker = { on: 0, at: -9, is: new Uint32Array(4) }, came = () => { seeker.on = 3; seeker.at = frames; rouses(); }, soughts = new Set(); let boneAsks = new Uint32Array(64), seeking = 0, seekHi = 0;
const seeks = (s, is) => { if (s.sought === is) return; s.sought = is; if (is) soughts.add(s); else soughts.delete(s); seatSays(s); };
function marks(scan) {
  if (states.length === 0) { seeking = 0; for (const s of soughts) s.sought = false; soughts.clear(); return; }
  const now = time.now;
  if (scan) {
    for (let i = 0; i < states.length; i++) { const s = states[i], mark = boneAsks[s.first >> 3]; if (mark !== s.mark) { s.mark = mark; s.markAt = now; } seeks(s, now - s.markAt < SOUGHT); }
  } else {
    for (const s of soughts) if (!(now - s.markAt < SOUGHT)) seeks(s, false);
  }
  seeking = soughts.size;
}
export const buffers = { motionData: data, motionHangs: hangSeats, motionSaid: () => (saidRows + states.length) * 16, motionAwake: words, motionSought: boneAsks, motionSeeker: () => { if (!seeker.on) { seeker.on = 1; rouses(); } return seeker.is; } };
export const motionStirs = $havingAt($s23, "motion/stirs");

export const firstOf = (t) => sat.get(t);
export const stillAt = (t) => stateOf(t)?.whole !== false;
export const nearSoles = (t) => { const s = stateOf(t); return (s !== undefined && s.slot >= 0 && s.near !== 0) || (limps.size !== 0 && limps.has(t)); };
let strodes = () => 0;
let unstrode = null;
export function strodeBy(f, went) { strodes = f; unstrode = went ?? null; awake.forEach(seatSays); }


let lone = 0;


let posing = 0, bared = false;
const owning = [];
export function owns(pass, is = true) { owning[pass] = is; states.forEach(plains); if (is) on("end", () => owns(pass, false)); }


const stirAt = [], ownAt = []; let went = 0;
export const counts = { get hems() { return hems.size; }, get reaches() { return reaches; }, stirred: stirAt, moved: ownAt, get went() { return went; }, get stirs() { return states.length; }, get waiting() { return hearing[2][0]; }, get lone() { return lone; }, get bones() { return lone * GROUP; }, get limp() { return limps.size; }, get posed() { return tallied; }, get said() { return saids.size; }, get onto() { return ontos.size; } };


export const passes = [{ label: "body poses", shader: "motionPose", count: () => (posing === 0 && frames >= last && (!bared || bodies.posed || passes[0].ran) ? 0 : states.length), awake: "motionAwake", ahead: "wake" }];

const turnsOf = new Map(), again = (first) => { const g = ((turnsOf.get(first) ?? 0) % SEATS) + 1; turnsOf.set(first, g); return g; };
let seatsLength = 0;
export const gets = (n, key = n) => { const had = free.get(key)?.pop(); if (had !== undefined) return had; rows += n; if (rows * 4 > home.length) lengthens(Math.max(seatsLength, rows * 4)); if (rows > boneAsks.length * 8) boneAsks = buffers.motionSought = larger(boneAsks, Math.ceil(rows / 8)); return rows - n; };
export const gives = (first, n) => { listOf(free, n).push(first); };
let unfell = null;

const floored = new Set();
const limps = new Set(), fallen = new Map(), rises = (t, first) => {
  fallen.delete(t); if (unfell !== null) unfell(t); const n = limpRows.get(first); if (n === undefined) return;
  limpRows.delete(first); gives(first, n);
  const w = wordOf.get(first); wordOf.delete(first); spare.push(w); says(w, 0);
};



const LAID = 1, downs = new Set();

const alone1 = (o) => { const L = o.motion?.over, P = o.motion?.posed, is = [o, !!o["motion/here"], !!o["motion/lone"], o.ends];
  if (L !== undefined && L.gone === 0) { const { body, to, blend, weight, since, lead, rate, fade, out, late, waits, secs, nth } = L; return [[...is, body, idIn(L), { to, blend, weight }, { since, lead, rate, fade, out, late, waits, secs, nth }]]; }
  return P === undefined ? [] : [[...is, P.body, 0, null, { bone: P.bone, turn: [P.turn.x, P.turn.y, P.turn.z, P.turn.w], weight: P.weight, over: P.over }]]; };


const lastStart = { before: on("end", () => lastStart.before ?? { laid: LAID, free, seated, sat, awake, rested, limpRows, saidOf, turnsOf, fallen, wordOf, spare, words, rows, saidRows, wordN, calls, rigs, fits, names: kept.names(), forgets, heres, lets: [...told].filter(([, R]) => R.lets !== null).map(([o, R]) => [o, R.lets]), saids: [...laid.values()].filter((S) => S.e !== null).map((S) => [S.rows, S.n]), alones: [...heres].flatMap((o) => alone1(o)) }), olds: null };
if (lastStart.before?.laid === LAID && lastStart.before.sat !== sat) {
  const was = (lastStart.olds = lastStart.before); ({ rows, saidRows, wordN } = was); lastStart.again = was.awake; rested = was.rested ?? rested; spare.push(...was.spare); words = buffers.motionAwake = was.words; boneAsks = buffers.motionSought = larger(boneAsks, Math.ceil(rows / 8));
  for (const [to, of] of [[free, was.free], [seated, was.seated], [sat, was.sat], [limpRows, was.limpRows], [saidOf, was.saidOf], [turnsOf, was.turnsOf], [fallen, was.fallen], [wordOf, was.wordOf], [forgets, was.forgets], [letsOf1, was.lets]]) for (const [k, v] of of) to.set(k, v);
  for (const o of was.heres) heres.add(o);
  for (const [at, n] of was.saids) gives(at, n);
} else lastStart.before = null;

function resumes() {
  if (lastStart.before === null) { leaving.held = false; return; } const { calls: was, names, alones } = lastStart.before; lastStart.before = null;
  
  for (const [id, [, r]] of was) if (id < 0 && r.path !== undefined && !rigs.has(r.id)) { r.rig = r.byName = null; $later("motion/stored.js", () => import("./stored.js")); }
  for (const [id, [a, b, ...more]] of was) if (id > 0 ? !rigs.has(id) : !said.has(-id) && !motions.has(-id)) hers(() => (id > 0 ? rig(a, b, ...more) : (a ? clip : motion)(b, ...more)));
  for (const [t, ...is] of names) { const b = t["motion/body"]; if (b !== undefined && !fits.has(b.own)) lends.push([t, ...is, false]); } bones1();
  for (const [t, first] of [...fallen]) { const L = t["motion/limp"]; if (L === undefined) rises(t, first); else { downs.add(t); L.parts = L.fell = 0; } }
  for (const t of [...sat.keys()]) if (t["motion/body"] === undefined) unseats(t); else seats(t);
  
  
  lastStart.olds = null;
  for (const [o, here, lone, ends, t, id, how, row] of alones ?? []) {
    if (said1(o, id ? "over" : "posed") !== undefined || t?.motion?.body === undefined || (ends > 0 && ends <= time.now)) continue;
    laysAgain(o, letsOf1.get(o), here, lone, ends, t, id, how, row);
  }
  leaving.held = false;
}


const basePose = new WeakMap();


let standWas = new Float32Array(256);

const past = (at, r) => new RangeError(`offset is out of bounds: seat ${at / 4 - ROWS} of ${r.count} bones, a table of ${home.length}, ${rows} rows, ${seatsLength} said, ${seated.size} seated, ${free.size} free`);
let poseRows, poseChanged, diagram, precise;
function traceLimbs(r, rows, rest, limbs, wide, tall) {
  
  if (!diagram) { diagram = new Float32Array(93); precise = new Float64Array(70); }
  const was = rest || home;
  for (let i = 0; i < limbs.length; i++) {
    const l = limbs[i], bone = boneIn(r, l[0]) * 8 + 4, j = rows + bone, k = rest ? bone : j;
    const ax = home[j], ay = home[j+1], az = home[j+2], aw = home[j+3];
    const bx = -was[k], by = -was[k+1], bz = -was[k+2], bw = was[k+3];
    const x = timesX(ax,ay,az,aw,bx,by,bz,bw) || 0, y = timesY(ax,ay,az,aw,bx,by,bz,bw) || 0;
    const z = timesZ(ax,ay,az,aw,bx,by,bz,bw) || 0, w = timesW(ax,ay,az,aw,bx,by,bz,bw) || 0;
    const u = l[2] * wide * tall, v = l[3] * tall, p = l[1], at = 7*i;
    let px = u, py = v, pz = 0, dx = 0, dy = 0, dz = 0;
    if (p >= 0 && p < i) {
      const b = 7*p, h = precise[b], q = precise[b+1], t = precise[b+2], s = precise[b+3];
      px = axis(h,q,t,s,u,v,0); py = axis(q,t,h,s,v,0,u); pz = axis(t,h,q,s,0,u,v);
      dx = precise[b+4]; dy = precise[b+5]; dz = precise[b+6];
    }
    precise[at] = x; precise[at+1] = y; precise[at+2] = z; precise[at+3] = w;
    precise[at+4] = px - axis(x,y,z,w,u,v,0) + dx;
    precise[at+5] = py - axis(y,z,x,w,v,0,u) + dy;
    precise[at+6] = pz - axis(z,x,y,w,0,u,v) + dz;
  }
  diagram.set(precise,23);
  return diagram;
}


function bends(r, S, at, arms, m, key, row, part = 0, w = 1, stand) {
  const n = r.count, R = r.at + RIG, len = 8*n;
  if (at + len > home.length) throw past(at, r);
  
  
  
  const saved = stand && (stand.sample ??= { rows: new Float32Array(len) });
  if (saved && saved.revision === sampleRevision && saved.rig === R &&
      saved.track === m && saved.key === key && saved.row === row &&
      saved.part === part && saved.weight === w) {
    home.set(saved.rows, at);
    return;
  }
  if (saved) saved.revision = -1;
  else if (!poseRows || poseRows.length < len) poseRows = new Float32Array(len);
  if (!poseChanged || poseChanged.length < n) poseChanged = new Uint8Array(n);
  const to = saved ? saved.rows : poseRows;
  const from = stand ? stand.bones : home, first = stand ? 0 : at;
  to.set(stand ? from : from.subarray(first, first + len));
  let parent = -1, dx = 0, dy = 0, dz = 0, dw = 0;
  for (let i = 0; i < n; i++) {
    const b = R + BONE*i, o = 8*i, j = first + o;
    const joint = arms && arms[i], t = arms ? (joint ? 1 : 0) : data[m+HEAD+i] & 511;
    const up = data[b+3], root = up === NONE;
    if (!(poseChanged[i] = t !== 0 || (up < i && poseChanged[up]))) continue;
    if ((!root && up >= n) || t > n) throw new RangeError("invalid bone or track");
    const p = root ? o : 8*up, prior = first + p;
    const vx = S[0]*f32[b], vy = S[1]*f32[b+1], vz = S[2]*f32[b+2];
    const x = from[j+4], y = from[j+5], z = from[j+6], s = from[j+7];
    const px = to[p+4], py = to[p+5], pz = to[p+6], pw = to[p+7];
    
    if (p !== parent) {
      const ax = -from[prior+4], ay = -from[prior+5], az = -from[prior+6], aw = from[prior+7];
      dx = timesX(px,py,pz,pw,ax,ay,az,aw); dy = timesY(px,py,pz,pw,ax,ay,az,aw);
      dz = timesZ(px,py,pz,pw,ax,ay,az,aw); dw = timesW(px,py,pz,pw,ax,ay,az,aw);
    }
    
    parent = p === o ? -1 : p;
    const sx = axis(x,y,z,s,vx,vy,vz) + (from[j]-from[prior]);
    const sy = axis(y,z,x,s,vy,vz,vx) + (from[j+1]-from[prior+1]);
    const sz = axis(z,x,y,s,vz,vx,vy) + (from[j+2]-from[prior+2]);
    const hx = axis(dx,dy,dz,dw,sx,sy,sz), hy = axis(dy,dz,dx,dw,sy,sz,sx), hz = axis(dz,dx,dy,dw,sz,sx,sy);
    let rx = 0, ry = 0, rz = 0, rw = 0;
    if (!t || w < 1) {
      rx = Math.fround(timesX(dx,dy,dz,dw,x,y,z,s)); ry = Math.fround(timesY(dx,dy,dz,dw,x,y,z,s));
      rz = Math.fround(timesZ(dx,dy,dz,dw,x,y,z,s)); rw = Math.fround(timesW(dx,dy,dz,dw,x,y,z,s));
    }
    if (t) {
      let qx, qy, qz, qw;
      if (joint) {
        qx = joint[0]; qy = joint[1]; qz = joint[2]; qw = joint[3];
      } else {
        const a = 2*key + 4*t;
        let mx = i16[a], my = i16[a+1], mz = i16[a+2], mw = i16[a+3];
        if (part > 0) {
          const e = a + 2*row, ex = i16[e], ey = i16[e+1], ez = i16[e+2], ew = i16[e+3];
          const sign = mx*ex + my*ey + mz*ez + mw*ew < 0 ? -1 : 1;
          mx += part*(sign*ex-mx); my += part*(sign*ey-my); mz += part*(sign*ez-mz); mw += part*(sign*ew-mw);
        }
        
        const bx = -f32[b+4], by = -f32[b+5], bz = -f32[b+6], bw = f32[b+7];
        qx = timesX(mx,my,mz,mw,bx,by,bz,bw); qy = timesY(mx,my,mz,mw,bx,by,bz,bw);
        qz = timesZ(mx,my,mz,mw,bx,by,bz,bw); qw = timesW(mx,my,mz,mw,bx,by,bz,bw);
        if (!root) {
          const h = R + BONE*up + 4, ux = f32[h], uy = f32[h+1], uz = f32[h+2], uw = f32[h+3];
          const lx = timesX(ux,uy,uz,uw,qx,qy,qz,qw), ly = timesY(ux,uy,uz,uw,qx,qy,qz,qw);
          const lz = timesZ(ux,uy,uz,uw,qx,qy,qz,qw), lw = timesW(ux,uy,uz,uw,qx,qy,qz,qw);
          qx = timesX(px,py,pz,pw,lx,ly,lz,lw); qy = timesY(px,py,pz,pw,lx,ly,lz,lw);
          qz = timesZ(px,py,pz,pw,lx,ly,lz,lw); qw = timesW(px,py,pz,pw,lx,ly,lz,lw);
        }
      }
      let norm = Math.hypot(qx,qy,qz,qw) || 1;
      qx /= norm; qy /= norm; qz /= norm; qw /= norm;
      if (w < 1) {
        const a = qx*rx + qy*ry + qz*rz + qw*rw < 0 ? -w : w, b = 1 - w;
        qx = qx*a + rx*b; qy = qy*a + ry*b; qz = qz*a + rz*b; qw = qw*a + rw*b;
        norm = Math.hypot(qx,qy,qz,qw) || 1;
        qx /= norm; qy /= norm; qz /= norm; qw /= norm;
      }
      rx = Math.fround(qx); ry = Math.fround(qy); rz = Math.fround(qz); rw = Math.fround(qw);
    }
    to[o] = hx + to[p] - axis(rx,ry,rz,rw,vx,vy,vz);
    to[o+1] = hy + to[p+1] - axis(ry,rz,rx,rw,vy,vz,vx);
    to[o+2] = hz + to[p+2] - axis(rz,rx,ry,rw,vz,vx,vy);
    to[o+4] = rx; to[o+5] = ry; to[o+6] = rz; to[o+7] = rw;
  }
  home.set(to.length === len ? to : to.subarray(0,len), at);
  if (saved) {
    saved.rig = R; saved.track = m; saved.key = key; saved.row = row;
    saved.part = part; saved.weight = w; saved.revision = sampleRevision;
  }
}

const standing = new Map();
function swings(r, S, at, o, base) {
  const L = o.motion.over, m = L.keys, p = phaseOf(L), y = Math.min(Math.max(L.blend, 0), 1) * (data[m + 2] - 1), low = Math.floor(y), part = y - low, row = 2 * data[m + 1] * data[m + 4], key = m + 6 + 2 * (r.count + Math.round((data[m + 3] & 1 ? p - Math.floor(p) : Math.min(p, 1)) * (data[m + 1] - 1)) * data[m + 4]) + low * row, w = motionWeight(L.weight, L.fade, time.now - L.since, L.out / MS, (o.ends || Infinity) - time.now, L.gone && time.now - L.gone);
  if (w > 0) bends(r, S, at, null, m, key, row, part, w, base);
  else if (base) home.set(base.bones, at);
}

const S3 = [0, 0, 0];
function hangs(t, r, first) {
  const R = r.at, la = data[R + 6], z = t.size, sy = tallOf(t), rows = (first + ROWS) * 4;
  if (r.tall || z === undefined) { S3[0] = sy; S3[1] = sy; S3[2] = sy; } else { S3[0] = z.x; S3[1] = sy; S3[2] = z.z; }
  const S = S3, kept = standing.size !== 0 ? standing.get(t) : undefined, g = kept ? null : bodies.hangs?.(t), told = g && !r.alone ? Math.min(r.count, (g.length - 6) / 7) : 0;
  let any = told > 0;
  
  for (let i = 0; any && i < r.count; i++) {
    const o = R + RIG + i * BONE, w = rows + i * 8, at = 6 + i * 7; if (i >= told) { const p = rows + data[o + 3] * 8; home.copyWithin(w, p, p + 8); continue; }
    home[w + 4] = g[at + 3]; home[w + 5] = g[at + 4]; home[w + 6] = g[at + 5]; home[w + 7] = g[at + 6];
    for (let k = 0; k < 3; k++) V[k] = S[k] * f32[o + k]; turns(home, w + 4, V, 0, V, 0); for (let k = 0; k < 3; k++) home[w + k] = S[k] * g[at + k] - V[k]; home[w + 3] = 1;
  }
  
  const pose = kept ?? (g ? null : basePose.get(r)), pS = pose?.S;
  let original;
  if (pS !== undefined && Object.is(pS[0], S[0]) && Object.is(pS[1], S[1]) && Object.is(pS[2], S[2])) { if (rows + pose.bones.length > home.length) throw past(rows, r); if (pose.bones.length === 8*r.count) original = pose; else home.set(pose.bones, rows); any = true; }
  const rests = () => { any = true; for (let i = 0; i < r.count; i++) { const w = rows + i * 8; home[w + 3] = home[w + 7] = 1; } };
  if (!any) {
    
    const arms = []; let out = false; for (let i = 0; i < r.count; i++) { const o = R + RIG + i * BONE; if (f32[o + 1] > (r.tall ? 0.5 : 0) && Math.abs(f32[o]) * S[0] > ((0.11 + 0.34) / 2) * S[1]) out = true; }
    if (!out || r.stood.length > 2 || r.alone) rests();
    for (let j = 0; j < data[R + 2]; j++) {
      const o = la + j * LIMB; if (data[o + 3] !== 0) continue;
      if (!any) rests();
      
      const u = data[o], U = R + RIG + u * BONE, E = R + RIG + data[o + 2] * BONE, x = S[0] * (f32[E] - f32[U]), y = S[1] * (f32[E + 1] - f32[U + 1]), w = S[2] * (f32[E + 2] - f32[U + 2]), l = Math.hypot(x, y, w) || 1;
      const s = f32[U] < 0 ? 0 : 3, dx = g ? Math.sign(f32[U]) * g[s] : 0, dy = g ? g[s + 1] : -1, dz = g ? g[s + 2] : 0;
      arms[u] = [y * dz - w * dy, w * dx - x * dz, x * dy - y * dx, l + x * dx + y * dy + w * dz];
    }
    if (any) bends(r, S, rows, arms);
    if (any && !g) basePose.set(r, original = { S: [S[0], S[1], S[2]], bones: home.slice(rows, rows + 8 * r.count) });
  }
  
  
  let stand;
  
  if (laid.size !== 0) for (const o of lain(t)) if (o.motion.over?.keys > 1 && suits(motionOf(o), r)) {
    const firstClip = !stand;
    if (firstClip) {
      if (!any) rests();
      
      if (original && original === kept) stand = kept;
      else {
        stand = original ? { S: original.S, bones: original.bones }
          : { S: [S[0], S[1], S[2]], bones: home.slice(rows, rows + 8*r.count) };
        standing.set(t, stand);
      }
    }
    swings(r, S, rows, o, firstClip ? stand : undefined);
  }
  
  if (!stand && original) home.set(original.bones, rows);
  bodies.limbed?.(t, traceLimbs, r, rows, stand?.bones);
  
  if (any) { home[rows - 1] = r.count; if (!r.alone) { const h = first * 4; home[h + 1] = r.count; home[h + 2] = turnsOf.get(first); } }
  return any;
}


function firstly(t, r, first) {
  home.fill(0, first * 4, (first + r.rows) * 4); if (r.high) { const w = (first + ROWS - 1) * 4, o = r.at + RIG; home[w - 1] = f32[r.at + 1]; home[w] = f32[o]; home[w + 1] = f32[o + 1] + 2; home[w + 2] = f32[o + 2]; }
  if (!hung.has(t)) home[first * 4 + LAYS] = 2; return (r.alone || !riders.on.has(t)) && hangs(t, r, first) ? r.rows : ROWS;
}
function stood1(t, r, first, batch) {
  const n = firstly(t, r, first) * 4;
  if (batch) span(batch, first * 4, n); else gpu.writeBuffer(home, first * 4, n);
}


const wentOn = new Set();
const unposed = (t, r) => { if (wentOn.has(t)) return false; if (r.alone) return !goings?.at(-1).ran; const by = goesBy(t, r); return owning[by] || bodies.posed?.late === by ? bodies.posed?.() === false : !passes[0].ran; };

bodies.unposed = (t) => { const first = sat.get(t), r = rigOf(t); return r !== undefined && !unposed(t, r) ? 0 : awake.has(first) ? 1 : 2; };
const saysOf = (r) => (r.live === undefined ? 0 : r.said + r.live), keyOf = (r) => r.rows + saysOf(r) * 65536;
function seats(t, came, batch) {
  const b = t.motion.body;
  if (b === undefined || (lastStart.before !== null && b.first !== 0 && sat.get(t) === b.first)) return;
  
  if (b.own !== 0 && !fits.has(b.own)) { bodies.refits?.(t); if (!fits.has(b.own) && !unfits.has(b.own) && (b.first !== 0 || rigs.has(b.rig))) b.own = 0; }
  
  const stood = b.first !== 0 && sat.get(t) === b.first; if (b.first !== 0 && !stood) { b.first = 0; b.said = 0; if (t.skeleton) t.skeleton = 0; }
  
  
  const ms = b.own === 0 ? modelsOf(t) : empty;
  if (b.own === 0 && b.rig !== 0 && (astray(t, b.rig) || (ms.length === 1 && swapped(t, b.rig, worn(t, 0))))) { const due = dueOf(t), to = ms.length === 1 ? ms[0] : worn(t, 0); if (due !== 0) bonesOf(t, due); else { modeled.delete(t); if (hasAuthority(t)) { if (!rigs.has(b.rig) && left.get(t) !== b.rig) had.set(t, [b.rig, to]); b.rig = to; left.set(t, to); const S = laid.get(t); if (S !== undefined) S.came = came; } } }
  
  const fit1of = stood && b.own !== 0 && b.rig !== 0 && rode.get(t) !== b.rig ? fits.get(b.own) : undefined; if (fit1of !== undefined && fit1of.id !== b.rig) b.own = 0;
  
  
  if (stood && !rode.has(t)) {
    const r = rigOf(t); if (!r) return void bonesOf(t, b.rig);
    rode.set(t, b.rig); satOwn.set(t, b.own); wentOn.add(t); if (b.own === 0 && ms.includes(b.rig)) modeled.add(t); if (b.tall !== !!r.tall) b.tall = !!r.tall;
    if (seated.get(sat.get(t)) !== keyOf(r)) return reseats(t, batch); bonesCome(t); return;
  }
  if (stood) {
    const r = rigOf(t); if (r && b.tall !== !!r.tall) b.tall = !!r.tall;
    let own = satOwn.get(t); if (own === undefined) { const r0 = stateOf(t)?.rig; satOwn.set(t, (own = r0?.own !== undefined ? r0.at : 0)); }
    return own === b.own && (b.own !== 0 || rode.get(t) === b.rig) ? undefined : reseats(t, batch);
  }
  if (sat.has(t)) return reseats(t, batch);
  
  if (b.rig === 0 && b.own === 0) return;
  const r = rigOf(t);
  if (!r) { unposes(t); bonesOf(t, b.rig); if (b.own !== 0) { const list = listOf(waits, -b.own); if (!list.includes(t)) list.push(t); } return; }
  
  
  
  const m = saysOf(r), key = keyOf(r);
  
  const first = gets(r.rows, key); b.first = first; b.seat = again(first); b.tall = !!r.tall; seated.set(first, key); sat.set(t, first); rode.set(t, b.rig); satOwn.set(t, b.own); if (b.own === 0 && ms.length !== 0 && ms.includes(b.rig)) modeled.add(t);
  if (m !== 0) { let at = saidOf.get(first); if (at === undefined) { at = saidRows; saidRows += m; saidOf.set(first, at); } b.said = at; }
  standing.delete(t); stood1(t, r, first, batch); t.skeleton = first + ROWS - 1;
  if (homing) late.push(t);
  
  if (t.motion.limp !== undefined) falls(t);
  bonesCome(t);
  if (shape.looks !== null) shape.looks(t);
  return true;
}

const bonesCome = (t) => {const $r=$run.rule,$t=$run.thing;try{ stirs(t); soils(laid.get(t)); if (saidAhead.size !== 0) {$run.rule=2;aheadSeated(t, me);;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}};










const slots = [], states = [];


const awake = new Map(), stateOf = (t) => awake.get(sat.get(t));


const trod = [];
let landing;
export const footsteps = new Proxy(trod, { get: (l, k) => (hears(), (landing ||= (void $later("motion/lands.js", () => import("./lands.js")), true)), l[k]) });

export { lain, goes, phaseOf, HEAD, LIMB, HEEL };
export const turnedBy = (t, v) => { const q = t.rotation; euler(q?.x ?? 0, q?.y ?? 0, q?.z ?? 0, Q); turns(Q, 0, v, 0, v, 0); };
handsOver({ awake, footsteps: trod, seatSays, astir, stirred: stirAt });

const relaid = new Set(), woken = new Map();
let dueAt = -1;

const soon = [];
function sooner(i, k) { const p = i >> 5; if (k >= 0 && !(soon[p] <= k)) soon[p] = k; }
function dues(s, at) { sooner(s.slot, s.due = Math.ceil(at * 4)); }

const still = (s, is) => { const t = s.t, was = t["skeleton/still"]; if (typeof was !== "boolean" || was === is) return; if (is || s.watched) $z(s.own += $adds(1)); t["skeleton/still"] = is; };

function touches(s, ground) {
  if (ground) { s.news++; seatSays(s); }
  if (s.whole && s.unseen) return; still(s, false);
  const r = rigOf(s.t), at = (stirAt[s.rig.pass] = (Math.floor(time.now * 4) + 1) / 4), to = s.unseen ? 0 : at + (r === undefined ? 0 : (ground || s.live === 0) && r.lulls ? r.lulls : r.settles ?? 0); s.until = Math.max(ground ? s.until : 0, to); s.marked = false; if (!ground) ownAt[s.rig.pass] = went = at;
  if (s.whole) { s.whole = false; s.lies = 0; seatSays(s); follows(s.t); }
  carries(s); plains(s);
  if (s.due < 0 || s.due > s.until * 4) dues(s, s.until);
  listens(s, 2);
}

const resting = [0];
const hearing = [0, [0], [0]], listens = (s, k) => { if (!(s.heeds & k) && (k === 1 || bodies.still === null)) { s.heeds |= k; const H = hearing[k]; H[++H[0]] = s; if (k === 1) rouses(); } };

const written = (s, t = s.t) => (t["motion/limp"]?.up === false ? listens(s, 1) : s.rig.hears && !t.at?.parent && stands(s, true) ? listens(s, 2) : stirs(t));
function heeds(k) { const H = hearing[k]; for (let i = 1; i <= H[0]; i++) { const s = H[i], L = limps.has(s.t) ? s.t.motion?.limp : undefined; if (s.slot >= 0 && L?.up === false && !stands(s, true)) stirs(s.t); s.heeds &= ~k; if (s.slot < 0) continue; const S = laid.get(s.t); if (L !== undefined || S === undefined || !goesOn(S)) watches(s); } H[0] = 0; }

export function stirs(t, ground) {
  const L = t.motion.limp; if (reposes(t, ground) && L !== undefined && wordOf.has(L.first)) { says(L.word, WOKEN); floored.add(t); }
}

bodies.stirs = stirs;
bodies.unseen = (t, is, off) => { const s = stateOf(t); if (!s) return; if (s.unseen ^ is) { s.unseen = is; touches(s); } if (s.off ^ (s.off = off)) { weighs(s); const w = (s.first + s.rig.rows) * 4 - 5 - 8 * s.rig.treads?.length; if (w) { home[w] = 0; gpu.writeBuffer(home, w, 1); } } };
const SEEN = 2;
bodies.seen = SEEN;



const splits = $havingAt($s24, "camera", "at"), LOOKS = new Float64Array(7), ONE = { x: 1, y: 1 }, SAID = 10, NOW = new Float64Array(SAID); let SAW = new Float64Array(SAID), viewed = 0, moved = false;

function views(n) { const i = n * SAID; if (i === SAW.length) { const was = SAW; (SAW = new Float64Array(2 * i)).set(was); } for (let k = 0; k < SAID; k++) if (SAW[i + k] !== NOW[k]) { SAW[i + k] = NOW[k]; moved = true; } }
function viewLaid(o, i) {
  const a = Math.cos(SAW[i + 4]), b = Math.sin(SAW[i + 4]), c = Math.cos(SAW[i + 5]), d = Math.sin(SAW[i + 5]), e = Math.cos(SAW[i + 6]), f = Math.sin(SAW[i + 6]), fov = SAW[i + 9];
  f32[o] = SAW[i + 1]; f32[o + 1] = SAW[i + 2]; f32[o + 2] = SAW[i + 3]; f32[o + 3] = SAW[i]; f32[o + 4] = -a * d; f32[o + 5] = b; f32[o + 6] = -a * c; f32[o + 7] = fov > 0 ? 2 * Math.tan(fov / 2) : 0;
  f32[o + 8] = c * e + b * d * f; f32[o + 9] = a * f; f32[o + 10] = b * c * f - d * e; f32[o + 11] = SAW[i + 7] / 2; f32[o + 12] = b * d * e - c * f; f32[o + 13] = a * e; f32[o + 14] = d * f + b * c * e; f32[o + 15] = SAW[i + 8] / 2;
}
$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const all = gpu.cameras; let n = 0; moved = false;
  for (let i = 0; i < all.length; i++) { const c = all[i]; if (c.fov >= 0) { NOW[0] = c.space; NOW.set(c.at, 1); NOW.set(c.rotation, 4); NOW.set(c.size, 7); NOW[9] = c.fov; views(n++); } }
  for (const v of splits) if (v !== mainCamera && (groupOf(v) === 0 || v.player === me)) { const { x, y } = v.size ?? ONE; if (!worldPosition(v, LOOKS)) LOOKS[0] = 0; NOW.set(LOOKS); NOW[4] = LOOKS[5]; NOW[5] = LOOKS[4]; NOW[7] = x; NOW[8] = y; NOW[9] = v.camera; views(n++); }
  if (n === viewed && !moved) return "rest"; viewed = n;
  $run.rule=2;const at = blocks(VIEWS, "/views", 1 + n * 16); for (let i = 0; i < n; i++) viewLaid(at + 1 + i * 16, i * SAID);
  data[at] = n; gpu.writeBuffer(data, at, 1 + n * 16);
  if (data[9] === VIEWS) { const v = n ? at : 0; if (data[8] !== v) { data[8] = v; gpu.writeBuffer(data, 8, 1); } };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});

function reposes(t, ground) {
  const first = sat.get(t); if (first === undefined) return false;
  const s = awake.get(first);
  if (s !== undefined) touches(s, ground);
  else { woken.set(first, t); rouses(); }
  return true;
}
function relays(S) { soils(S); reposes(S.t); }

function plains(s) {
  const t = s.t, stir = s.slot >= 0 && !s.whole, limp = stir && t.motion.limp !== undefined, p = stir && !limp && riders.on.get(t)?.motion?.limp === undefined, o = stir && (owning[s.live] || bodies.posed?.late === s.live) && !limp && !laid.get(t)?.first, w = stir && !s.rig.alone && !o, had = stir || (s.slot >= 0 && (frames < s.rest + LAST || (s.rig.treads && !goings?.at(-1).ran))) ? 2 : +(s.slot >= 0 && s.live < 2);
  if (stir !== s.stir) { s.stir = stir; astir.n += stir ? 1 : -1; }
  if (p !== s.plain) { s.plain = p; plain += p ? 1 : -1; rouses(); }
  if (w !== s.poses) { s.poses = w; posing += w ? 1 : -1; }
  bared ||= o;
  if (had !== s.had) { s.had = had; weighs(s); }
}

const stirred = (t, gone) => {
  if (gone || t["motion/body"] === undefined) return;
  const s = stateOf(t); if (s === undefined) return void stirs(t);
  
  
  const own = s.own > 0; if (own) $z(s.own -= $adds(1));
  if ((own || (s.whole && s.rig.alone && !t.at?.parent && t.motion.limp === undefined && !riders.on.has(t))) && stands(s, false)) return void watch(t, stirred);
  s.own = 0; s.watched = false; written(s);
};
const watches = (s) => {
  const t = s.t;
  if (!s.watched) { s.watched = true; watch(t, stirred); }
  const over = lain(t);
  for (let k = -1; k < over.length; k++) for (let c = k < 0 ? t.at?.parent : toOf(over[k]); c; c = c.at?.parent) if (!(s.rode ??= new Set()).has(c)) awaits(s, c);
};

const awaits = (s, c) => { s.rode.add(c); watch(c, () => { s.rode.delete(c); if (awake.get(s.first) === s) written(s); }); };


function goesBy(t, r) {
  if (r.live === undefined || riders.on.has(t)) return 0;
  if (t.motion.body.keeps) return r.pass;
  const over = lain(t); let low = Infinity, hid = false;
  for (let i = 0; i < over.length; i++) {
    const o = over[i], R = told.get(o), L = o.motion.over; if (L === undefined || !R.whole || L.gone !== 0) continue;
    if (motions.get(R.id)?.sat !== true || L.out !== 0 || L.weight < 1) return r.pass;
    if (L.since < low) { low = L.since; hid = R.in; }
  }
  return hid ? 0 : r.pass;
}
function lives(s) {
  const live = goesBy(s.t, s.rig); if (live === s.live) return;
  s.live = live; seatSays(s); touches(s); plains(s); weighs(s);
};$run.rule=3;

bodies.apart = (t, bits) => { const b = t.motion?.body; if (b !== undefined && b.apart !== undefined && b.apart !== bits) b.apart = bits; };
bodies.keeps = (t, bits) => { const b = t.motion?.body; if (b === undefined || b.keeps === bits) return; b.keeps = bits; const s = stateOf(t); if (s !== undefined) lives(s); };

const handed = (t) => +(me != null && t.player === me);
function wakes(t, first) {
  woken.delete(first); if (downs.has(t)) return;
  const b = t.motion.body; if (b === undefined || sat.get(t) !== first || awake.has(first)) return;
  const r = rigOf(t); if (!r) return;
  const s = { t, first, rig: r, hanger: -1, slot: -1, seatSaid: false, lies: 0, near: 0, feet: 0, live: goesBy(t, r), until: 0, due: -1, marked: false, whole: false, stir: false, plain: false, poses: false, had: 0, homes: false, heeds: 0, watched: false, sought: false, mark: boneAsks[first >> 3], markAt: -SOUGHT, rest: -1, rests: false, asked: 0, was: [], tally: 0, posed: 0, own: 0, news: 0 };
  places(s, 0); awake.set(first, s);
  
  
  
  const was = lastStart.again?.get(first);
  if (was?.whole && was.t === t && was.rig === r && was.live === s.live && wentOn.has(t) && !t.motion.limp && sameBody(was, b)) {
    s.was = was.was; s.atRest = was.atRest; s.marked = true; settles(s, time.now);
    if (s.whole) return;
  }
  touches(s); follows(t);
}



const seatsOwe = []; let seated1 = 0;
function seatSays(s) { astir.said++; if (s.seatSaid) return; s.seatSaid = true; seatsOwe.push(s); bodies.seated?.wake?.(); }
function seatsSaid() {const $r=$run.rule,$t=$run.thing;try{
  while (slots.length < states.length) slots.push($spawnAt($s25, { "motion/stirs": {} }));
  
  if (motionStirs.length > slots.length) { const own = new Set(slots); for (const e of [...motionStirs]) {let $g13=$run.rule=$runs($run.thing=e);if (!own.has(e)) destroy(e);;};$run.rule=$r;$run.thing=$t; }
  for (let i = 0; i < seatsOwe.length; i++) {$run.rule=$r; const s = seatsOwe[i], S = laid.get(s.t); s.seatSaid = false; if (s.slot >= 0) {$run.rule=2;slotted(slots[s.slot], s.t, s.lies, s.near, s.feet, s.sought, s.live, S?.first ?? null, holds(S, s), handed(s.t), strodes(s.t));;$run.rule=$r;} };$run.rule=$r;
  seatsOwe.length = 0;
  
  for (let i = states.length; i < seated1; i++) slotted(slots[i], null, 0, 0, 0, false, 0, null, 0, 0, 0);
  seated1 = states.length;
}finally{$run.rule=$r;$run.thing=$t}}
function places(s, lies) {
  const end = states.length, at = s.rig.alone ? lone : end;
  if (at !== end) { states[end] = states[at]; takesPlace(end); }
  if (s.rig.alone) lone++;
  states[at] = s; s.lies = lies; s.near = s.feet = 0; const sw = s.first >> 3; if (sw > seekHi) seekHi = sw; takesPlace(at);
}

function takesPlace(at) { const s = states[at]; s.slot = at; if (s.hanger >= 0) hangSeat(s.hanger, s); sooner(at, s.due); seatSays(s); }
function slotted(slot, t, lies, near, feet, sought, live, over, held, hand, strode) { slot["motion/stirs"] = { body: t, lies, near, feet, sought, live, over, held, hand, strode }; }

function sleeps(s) {
  
  const at = s.slot, mid = at < lone ? --lone : at, last = states.length - 1; states[at] = states[mid]; states[mid] = states[last]; states.pop(); awake.delete(s.first); s.slot = -1;
  if (mid !== at) takesPlace(at);
  if (last !== mid) takesPlace(mid);
  seeks(s, false); s.live = 0; plains(s);
  rouses();
}


const F = new Float64Array(11);
function sameBody(s, b, keep = false) {
  if (b === undefined) return false;
  const w = s.atRest ??= [];
  F[0] = b.rig; F[1] = b.first; F[2] = b.own; F[3] = b.said; F[4] = b.seat;
  F[5] = b.keeps; F[6] = b.stood; F[7] = b.apart; F[8] = b.still; F[9] = b.neck; F[10] = b.tall;
  for (let i = 0; i < 11; i++) {
    if (keep) w[i] = F[i]; else if (!Object.is(w[i], F[i])) return false;
  }
  return true;
}

function stands(s, keep) {
  let same = true, n = 0; const over = lain(s.t), w = s.was ??= [];
  for (let k = -1; k < over.length; k++) for (let c = k < 0 ? s.t : toOf(over[k]); c != null && c.at !== undefined; c = c.at.parent) {
    F[0] = c.at.x || 0; F[1] = c.at.y || 0; F[2] = c.at.z || 0; F[3] = c.at.space;
    F[4] = c.rotation?.x || 0; F[5] = c.rotation?.y || 0; F[6] = c.rotation?.z || 0;
    F[7] = c.size?.x || 0; F[8] = c.size?.y || 0; F[9] = c.size?.z || 0;
    for (let i = 0; i < 10; i++, n++) if (!Object.is(w[n], F[i])) { if (!keep) return false; same = false; w[n] = F[i]; }
  }
  if (w.length !== n) { same = false; if (keep) w.length = n; }
  return same;
}



const holding = (m, L) => m !== undefined && !m.still && !m.loop && L.out === HOLDS && L.rate > 0;

function goesOn(S) {
  if (S.knock.length !== 0) return true;
  for (let i = 0; i < S.over.length; i++) { const o = S.over[i], L = o.motion.over; if (L === undefined || L.gone !== 0) continue; const m = motions.get(idIn(L)); if ((L.rate !== 0 && !holding(m, L) && !m?.still) || (L.out !== 0 && L.out !== HOLDS && o.ends > 0)) return true; }
  return false;
}
function settles(s, now = swept[0]) {
  if (s.slot < 0) return;
  const t = s.t, b = t.motion.body, L = t.motion.limp;
  if (b === undefined || sat.get(t) !== s.first) return;
  
  if (L !== undefined) { if (!L.up) return; if (now < L.till) return dues(s, L.till); $drop(t.motion, "limp"); return; }
  
  if (t.at === undefined) return dues(s, now + (rigOf(t)?.settles ?? 0));
  if (now < s.until) return dues(s, s.until);
  
  if (s.rig.alone && unposed(t, s.rig)) return dues(s, now + 0.25);
  const S = laid.get(t);
  if (S !== undefined) {
    if (S.held && saying !== 2) return dues(s, now + 0.25);
    if (!s.unseen && goesOn(S)) return;
    for (let i = 0; i < S.over.length; i++) {
      const L = S.over[i].motion.over; if (L === undefined) continue;
      
      const at = Math.max(Math.max(L.since, laidFrom, told.get(S.over[i]).from ?? 0) + L.fade, holding(motions.get(idIn(L)), L) ? L.since + (1 - L.lead) / L.rate : 0);
      if (now < at) return dues(s, at); if (L.keys === 1) return dues(s, now + (rigOf(t)?.settles ?? 0));
    }
  }
  
  const it = stateOf(riders.on.get(t)); if (it !== undefined && !it.whole) return;
  
  if (!s.marked) { stands(s, true); s.marked = true; return dues(s, now + 0.25); }
  if (!stands(s, false)) { s.marked = false; went = now + 0.25; dues(s, went); return watches(s); }
  
  
  sameBody(s, b, true);
  rest1 = frames + LAST; rouses(); if (s.poses) last = rest1; s.whole = true; if (!s.rests) { s.rests = true; resting[++resting[0]] = s; } s.rest = frames; s.lies = rested = (rested % 16777215) + 1; seatSays(s); plains(s); still(s, true); watches(s); follows(t);
}

function follows(t) { const L = riders.of.get(t) ?? empty; for (let i = 0; i < L.length; i += 2) { const r = L[i]; if (sat.has(r)) stirs(r); } }



const boned = (c) => {
  const b = c["motion/body"]; if (b === undefined) return false;
  if (b.own !== 0) return true;
  const rig = b.rig; if (rig === 0) return false;
  if (rigs.has(rig)) return true;
  const ids = modelsOf(c); return !ids.length || (ids.includes(rig) && left.get(c) !== rig);
};

function rest(t, c, bone, comes) {
  const R = rigOf(c), is = t["bone/rest"]; if (is === undefined || R === undefined) return;
  if (bone >= R.count) return void (comes && Promise.reject(sentence("motion-bone", new Error(`bone: ${bone} is no bone of rig ${R.name}, which has ${R.count}`))));
  const o = R.at + RIG + bone * BONE, [sx, sy, sz] = sized(c, R);
  is.x = f32[o] * sx; is.y = f32[o + 1] * sy; is.z = f32[o + 2] * sz;
}
function rests(c, t) { const L = riders.of.get(c); if (!L) return; if (!boned(c)) return asFiled(c); for (let i = 0; i < L.length; i += 2) rest(L[i], c, L[i + 1], L[i] === t); }

function heard(t, was) {
  const c = riders.on.get(t), b = t.motion?.body;
  for (const x of [was, c]) { const S = x && laid.get(x); if (S) asksBones(x, S); }
  if (c !== undefined) { rests(c, t); const s = stateOf(c); if (s !== undefined) carries(s); }
  if (b === undefined || !sat.has(t)) return;
  const s = stateOf(t);
  if (s !== undefined) lives(s);
  stirs(t);
}
riders.heard = heard; riders.posed = boned;

const carrying = [], late = [];
let homing = 0;
const carries = (s) => { if (!s.homes && riders.of.has(s.t)) { s.homes = true; carrying.push(s); } };

const homed = yet(() => { if (--homing > 0) return; for (const t of late) { const first = sat.get(t), r = first !== undefined && t.at !== undefined ? rigOf(t) : undefined; if (r) firstly(t, r, first); } late.length = 0; if (swept[2] !== time.now) homes(); });

const homeSpans = [];
const HOME_GAP = 1024;
function homes() {
  swept[2] = time.now;
  let sn = 0;
  for (let i = carrying.length - 1; i >= 0; i--) {
    const s = carrying[i], R = s.slot < 0 ? undefined : riders.of.get(s.t), head = s.first + ROWS - 1;
    if (R === undefined || (s.whole && s.asked > LAST && home[head * 4 + 3] > 0)) { s.homes = false; carrying[i] = carrying[carrying.length - 1]; carrying.pop(); continue; }
    s.asked = s.whole ? s.asked + 1 : 0; let hi = head;
    for (let j = 1; j < R.length; j += 2) if (head + 3 + 2 * R[j] > hi) hi = head + 3 + 2 * R[j];
    const a = head * 4, b = hi * 4;
    if (b > a) { homeSpans[sn++] = a; homeSpans[sn++] = b; }
  }
  if (sn === 0) return;
  for (let i = 2; i < sn; i += 2) {
    const a = homeSpans[i], b = homeSpans[i + 1]; let j = i - 2;
    while (j >= 0 && homeSpans[j] > a) { homeSpans[j + 2] = homeSpans[j]; homeSpans[j + 3] = homeSpans[j + 1]; j -= 2; }
    homeSpans[j + 2] = a; homeSpans[j + 3] = b;
  }
  let s0 = homeSpans[0], e0 = homeSpans[1];
  for (let i = 2; i < sn; i += 2) {
    const a = homeSpans[i], b = homeSpans[i + 1];
    if (a <= e0 + HOME_GAP) { if (b > e0) e0 = b; }
    else { homing++; gpu.readBuffer(home, s0, e0 - s0).then(homed); s0 = a; e0 = b; }
  }
  homing++; gpu.readBuffer(home, s0, e0 - s0).then(homed);
}

function unseats(t) {
  const first = sat.get(t), n = seated.get(first), s = awake.get(first), rig = fits.get(satOwn.get(t))?.id ?? rode.get(t); if (n === undefined) return 0;
  sat.delete(t); rode.delete(t); satOwn.delete(t); wentOn.delete(t); modeled.delete(t); chose.delete(t); seated.delete(first); gives(first, n); leaves(rig); if (s !== undefined) sleeps(s); if (t.at !== undefined && t.skeleton) t.skeleton = 0;
  if (unstrode !== null) unstrode(t);
  return first;
}
export function reseats(t, batch) {
  const b = t.motion.body, L = t.motion.limp; if (!unseats(t)) return;
  b.first = 0; const woke = seats(t, undefined, batch);
  if (L !== undefined) refalls(t);
  return woke;
}


let parted = null; const cut = new Map();
function refalls(t) { const L = t.motion.limp; rises(t, L.first); L.first = 0; falls(t); }

function reparted(r) { const is = cut.get(r.id); if (parted === null || is === undefined) return true; const w = parted.partsOf(...r.falls()); if (w.length !== is.len || w.some((x, i) => x >>> 0 !== data[is.at + i])) return true; is.falls = r.falls; return false; }
function parts1(r, L) {
  if (parted === null) return;
  let is = cut.get(r.id); if (is?.falls !== r.falls) { const w = parted.partsOf(...r.falls()), at = is?.len === w.length ? is.at : takes(w.length); data.set(w, at); gpu.writeBuffer(data, at, w.length); cut.set(r.id, (is = { falls: r.falls, at, len: w.length })); }
  L.parts = is.at;
}
function falls(t) {
  const L = t.motion.limp, r = rigOf(t); if (!r) return;
  parts1(r, L); if (L.first !== 0 && fallen.get(t) === L.first) return;
  const n = 1 + Math.max(r.count * 2, PARTROWS * PARTS); L.first = gets(n); L.seat = again(L.first); limpRows.set(L.first, n); fallen.set(t, L.first);
  if (spare.length === 0 && wordN === words.length) words = buffers.motionAwake = larger(words, wordN + 1);
  L.word = spare.pop() ?? wordN++; wordOf.set(L.first, L.word); L.late = Math.max(time.now - L.since, 0); L.fell = fells(t);
}
let fells = () => 0;
export function fellBy(f, went) {const $r=$run.rule,$t=$run.thing;try{ fells = f; unfell = went ?? null; for (const t of $havingAt($s26, "motion/limp", "motion/body")) {let $g14=$run.rule=$runs($run.thing=t);if (t.motion.limp.first !== 0) t.motion.limp.fell = f(t);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}
on("kind", (t) => { if (t.motion?.body !== undefined) seats(t); rests(t); });
let worded = -1;

function arrives() {const $r=$run.rule,$t=$run.thing;try{
  drawn = true; stood = time.now; for (const e of [...$havingAt($s27, "motion/said")]) {let $g15=$run.rule=$runs($run.thing=e);destroy(e);;};$run.rule=$r;$run.thing=$t; let on = false; resumes(); leaves();
  
  let n = rows; seatsLength = home.length;
  for (const t of $havingAt($s28, "motion/body")) {let $g16=$run.rule=$runs($run.thing=t);
    unposes(t); on ||= t.motion.body.first !== 0; if (!sat.has(t)) n += rigOf(t)?.rows ?? 0;
    if (4 * n > seatsLength) seatsLength = grown(home, 4 * n, seatsLength);
  };$run.rule=$r;$run.thing=$t;
  for (const c of riders.of.keys()) rests(c);
  if (on) {for (const o of $havingAt($s29, "motion/over")) {let $g17=$run.rule=$runs($run.thing=o); const id = idIn(o.motion.over), i = wanted.indexOf(id); if (i >= 0) { wanted.splice(i, 1); poses(id); } };$run.rule=$r;$run.thing=$t;}
  return on;
}finally{$run.rule=$r;$run.thing=$t}}
function partsAll(m) {const $r=$run.rule,$t=$run.thing;try{ parted = m; downs.clear(); for (const t of $havingAt($s30, "motion/limp", "motion/body")) {let $g18=$run.rule=$runs($run.thing=t); const r = rigOf(t); if (r) parts1(r, t.motion.limp); stirs(t); };$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}


on("draw", () => {const $r=$run.rule,$t=$run.thing;try{ for (const e of $goneAt($s31, "motion/stirs")) {let $g19=$run.rule=$runs($run.thing=e);if (slots.includes(e) && seatsMade()) seatsAnew(true);;};$run.rule=$r;$run.thing=$t; return "loop"; }finally{$run.rule=$r;$run.thing=$t}});
const beating = (bodies.frame = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  frames++; if (hearing[1][0] !== 0) heeds(1); if (given !== null) gives1(); if (lends.length !== 0) bones1(); if (bodies.still !== null) { const behind = time.now < swept[3]; swept[3] = time.now; if (behind) for (const o of heres) if (o["motion/lone"]) { untells(o); destroy(o); } for (const f of bodies.still) f(behind); beats(); }
  if (seeker.on === 3) { marks(true); if (states.length !== 0) { seeker.on = 2; gpu.readBuffer(boneAsks, 0, Math.min((rows >> 3) + 1, seekHi + 1), true, came); } else seeker.on = 1; }
  else if (seeking !== 0) marks(false);
  else if (seeker.on === 1 && states.length !== 0) { seeker.on = 2; gpu.readBuffer(boneAsks, 0, Math.min((rows >> 3) + 1, seekHi + 1), true, came); }
  const seek = seeking !== 0 || seeker.on === 3;
  if (loose.length !== 0) roomed(); if (spans.length !== 0) { data[5] = (data[5] & 0xffffff) + 1; spans.push(5, 1); send(data, spans); }
  if (drawn || arrives()) {
  
  const end = rows;
  try {
    let anyBody = false;
    for (const t of $changedAt($s32, "motion/body")) {let $g20=$run.rule=$runs($run.thing=t);
      anyBody = true;
      if (!seats(t, undefined, raised)) {
        const s = stateOf(t);
        if (!s?.whole || !sameBody(s, t.motion.body)) stirs(t);
      }
      rests(t); if (unfits.size !== 0) roomed(t);
    };$run.rule=$r;$run.thing=$t;
    if (anyBody) sweeps();
    for (const t of $changedAt($s33, "size", "motion/body.rig", "motion/body.own")) {let $g21=$run.rule=$runs($run.thing=t); if (sat.get(t) < end) standing.set(t); rests(t); };$run.rule=$r;$run.thing=$t;
    
    
    for (const [t] of standing) { const first = sat.get(t), r = first && rigOf(t), hand = r && home[first * 4] < 0 && unposed(t, r), on = r && !hand && unposed(t, r), copy = !on && !hand && r && bodies.rough?.(t) > 1; if (on) stood1(t, r, first, raised); else if (copy) { const n = r.rows * 4; if (standWas.length < n) standWas = new Float32Array(n); standWas.set(home.subarray(first * 4, first * 4 + n)); firstly(t, r, first); home.set(standWas.subarray(0, n), first * 4); } if ((!on && !copy && !hand) || !lain(t).length) standing.delete(t); }
  } finally {$run.rule=$r; send(home, raised); }
  if (relaid.size !== 0) { for (const t of $havingAt($s34, "motion/body")) {let $g22=$run.rule=$runs($run.thing=t);if (relaid.has(rigOf(t)?.id)) reseats(t);;};$run.rule=$r;$run.thing=$t; relaid.clear(); }
  for (const t of $changedAt($s35, "player", "motion/body")) {let $g23=$run.rule=$runs($run.thing=t); const s = stateOf(t); if (s !== undefined) seatSays(s); };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s36, "motion/body")) {let $g24=$run.rule=$runs($run.thing=t); if (shape.looks !== null) shape.looks(t); unseats(t); left.delete(t); had.delete(t); saidAhead.delete(t); if (unfits.size !== 0) roomed(t); };$run.rule=$r;$run.thing=$t;
  
  for (const t of $goneAt($s37, "skeleton")) {let $g25=$run.rule=$runs($run.thing=t); const first = sat.get(t); if (first !== undefined) { t.skeleton = first + ROWS - 1; stirs(t); } };$run.rule=$r;$run.thing=$t;
  
  if (resaid) { resaid = false; sweeps(); }
  
  
  if ((dirtied || ontos.size) && contacts !== (bodies.still !== null || overlain[1]?.ran === true)) {
    contacts = !contacts;
    for (const body of ontos) soils(body);
  }
  if (dirtied !== 0) { const n = dirtied; for (let i = 0; i < n; i++) if (soiled[i].dirty) chains(soiled[i]); soiled.copyWithin(0, n, dirtied); dirtied -= n; }
  for (const t of $changedAt($s38, "motion/limp")) {let $g26=$run.rule=$runs($run.thing=t);
    const L = t.motion.limp; limps.add(t);
    ragdoll ??= ($later("motion/fell.js", () => import("./fell.js")), $later("motion/ragdoll.js", () => import("./ragdoll.js")).then(yet(partsAll))); bodies.flooring ??= $later("motion/floors.js", () => import("./floors.js")).then(yet(() => { limps.forEach((one) => floored.add(one)); rouses(); })); falls(t); stirs(t); follows(t);
    const s = stateOf(t); if (L.up && s !== undefined) dues(s, L.till);
  };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s39, "motion/limp")) {let $g27=$run.rule=$runs($run.thing=t); limps.delete(t); rises(t, t.motion.limp.first); stirs(t); follows(t); };$run.rule=$r;$run.thing=$t;
  
  if (floored.size !== 0) { if (bodies.floors) for (const t of floored) if (limps.has(t) && bodies.floors(t)) { const L = t.motion.limp; if (wordOf.has(L.first)) says(L.word, WOKEN); } floored.clear(); }
  if (woken.size !== 0) woken.forEach(wakes); lastStart.again = null;
  
  const w = 2 * plain + +(frames < rest1); if (w !== worded) { worded = w; says(0, plain); says(1, w & 1); }
  if (resting[0] !== 0) { let n = 0; for (let i = 1; i <= resting[0]; i++) { const s = resting[i]; plains(s); if ((s.rests = s.whole && s.had > 1)) resting[++n] = s; } resting[0] = n; }
  if (put.length) { send(words, put); serial++; }
  }
  
  if (!(hearing[1][0] + spans.length + standing.size + dirtied + resaid + woken.size + resting[0] + (worded & 1) || bodies.still)) return seek || lends.length !== 0 || !beating.wake ? "pace" : "loop";
}finally{$run.rule=$r;$run.thing=$t}}));

bodies.seated = on("draw", () => { seatsSaid(); return "loop"; });


export const listed = ["boneAt", "boneTurn", "motionGround", "motionSunk", "motionFine", "motionWall", "motionRests", "motionStrides", "motionPulls", "motionLaid", "motionFind", "motionRig", "motionBy", "motionSince", "motionLeapt", "motionSeen", "motionEvery", "motionFalling", "motionMul", "motionV3", "motionV4", "motionF", "motionFade", "motionLifts", "motionOnIt", "motionUpright", "motionWay", "motionFromTo", "motionNear", "MotionAt", "motionWhen", "motionTurnAt", "motionPlaceAt", "motionSizeAt", "motionBends", "motionHinge", "motionAbout", "motionBack", "motionOver", "motionAsked", "motionPuts", "motionBare", "motionCarries", "motionStands","motionFollows", "motionWaist", "motionIth", "motionFollowed", "motionCameKeeps", "motionTreads", "motionTrod", "motionEyed", "motionDue", "motionTakes", "MotionCame", "motionCame", "motionCameBy", "motionHere", "motionRootQ", "motionRootAt", "motionRound", "MotionFoot", "motionWaits", "motionHolds", "motionSpins", "MotionRide", "motionRide", "motionAboard", "motionAshore", "motionCameAt", "motionHeldAt", "motionMakes", "motionOwns", "MotionBody", "motionP", "MotionSlot", "motionSlot", "motionLies", "motionFirst", "motionSwings", "motionTop", "motionBelow", "motionTopIs", "motionBelowIs", "motionDeep", "motionOwn", "motionKeeps", "motionRow", "motionStays", "motionSeenIn"];

const WAYS = `let bx = rotate(vec3f(1.0, 0.0, 0.0), k); let by = rotate(vec3f(0.0, 1.0, 0.0), k);`, ROOT = `let came = motionCameBy(k, R, O, bx, bz); motionRootQ = came.turn; motionRootAt = came.off;`, RODE = (to, on) => `let bz = rotate(vec3f(0.0, 0.0, 1.0), p); ${to} MotionRide(${on}, motionSpot(vec3f(0.0), p), rotate(vec3f(1.0, 0.0, 0.0), p), rotate(vec3f(0.0, 1.0, 0.0), p), bz, atan2(bz.x, bz.z));`, CAMED = "let first = u32(motion_body_first(k)); let c = motionCameAt(first, R);", SEATED = "first != 0u && skeletons[c + 2u].w == motion_body_seat(k)";
export const cameLag = (to) => CAMED + " if (" + SEATED + ") { let lag = skeletons[c].zw; " + to + " }";

const keyAt = (name, type, at, n, wide, of, ahead = "", gives = (v) => v) => `fn motion${name}At(w: MotionAt, track: u32) -> ${type} {
  let a = w.${at} + (w.k0 * w.${n} + track) * ${wide}u; let b = w.${at} + (w.k1 * w.${n} + track) * ${wide}u; ${ahead}let one = mix(${of("a")}, ${of("b")}, w.kf); if (w.uf <= 0.0) { return ${gives("one")}; }
  let up = w.row * w.${n} * ${wide}u; return ${gives(`mix(one, mix(${of("a + up")}, ${of("b + up")}, w.kf), w.uf)`)};
}`;

const H2 = "let h2 = skeletons[first + 2u]; ", MOVED = (rows) => `let h1 = skeletons[first + 1u]; ${rows}let come = skeletons[first + 4u].w; let since = motionSince(${rows ? "h2.w" : "skeletons[first + 2u].w"});
  let dt = clamp(select(since, camera.dt, since < 0.0 || since > 0.25), 1.0e-6, 0.07);
  let leapt = fresh || since > 0.5 || since < 0.0 || motionLeapt(distance(O, h1.xyz), dt);
  let moved = select(O - h1.xyz, vec3f(0.0), leapt);`;
const SPED = `let velocity = select(mix(h2.xyz, moved / dt, 1.0 - exp(-dt * 14.0)), vec3f(0.0), leapt);`;
const OWN = `motionOwnRows(first, seat, n, shown, O, select(h1.w, 1.0, told == 2u), velocity, lies, bx, come, by, scale, select(0u, limpFirst, limpStarts), limpSeat);`;
const STANDS = (whole) => `${whole ? "" : "  let went = motionSaid[arrayLength(&motionSaid) - 1u - nth]; if (went.z == camera.time && went.y < 0.0) { return 0u; }\n"}  let s = motionStirs_k(nth); let live = u32(motion_stirs_live(s)); let k = motion_stirs_body(s);
  // (lies: its rest, nought while it stirs; whole: it is posed whatever the eye sees of it)
  let lies = f32(motion_stirs_lies(s)); let whole = lies > 0.0; let over = motionAtop(motion_stirs_over(s)); let held = (u32(motion_stirs_held(s)) & 1u) != 0u; let first = u32(motion_body_first(k));
  // (TWO WAYS OUT BEFORE ITS POSE, this and the eye's: a device lays at each what the pose tells its caller, 70 instructions; the going asks the eye of none that bones pose)
  var R = 0u; if (nth < motionStirs_count() && has(k) && first != 0u && !motionLaid(k, lies)) { R = motionRig(k); }
  if (R == 0u || ((motionData[R + 4u] & 0x80000u) != 0u) != ${whole}) { return 0u; }
  let n = motionData[R]; let limpFirst = u32(motion_limp_first(k)); let scale = motionF(R + 1u);
  // (a rig said by its body's height, every way sized by it: tall, in its size box; high, as a stored model stands, from its
  // floor: the thing's place, not the foot of its size box)
  let byHeight = (motionData[R + 4u] & 0x10000u) != 0u; var S = vec3f(size_x(k), size_y(k), size_z(k)); if (byHeight) { S = vec3f(S.y); }
  let h0 = skeletons[first];
  let seat = motion_body_seat(k); let fresh = h0.x != seat;
  motionOwn = u32(motion_body_own(k)) != 0u; motionKeeps = u32(motion_body_keeps(k));
  // ITS PLACE AND WAYS IN THE WORLD
  // (small on the glass, its small bones ride their parents: under 0.07 of it a bone a tenth of its body is under 0.007)
  let O = motionSpot(vec3f(0.0), k); let seen = motionDue(k, R, O, whole, fresh, motion_stirs_sought(s), nth); if (seen < 0.0) { return 0u; } let plain = seen < 0.07;
  ${WAYS} let bz = cross(bx, by);
  // (one no law moves follows here, unless its feet's thread has)
  if (live == 0u) { motionFollowed(k, first, R, motion_stirs_hand(s), 0.0, O, by, bz); }
  { ${ROOT} }
  // (its pose is the going's to say, in its own pass: till then it stands as seated. One whose pass stores its bones has none said: its said row's seat is under nought, or nought where that pass wrote these rows)
${whole ? "  let made = false; let saidAt = 0u;" : `
  // (saidAt: its rig's said rows: a sitter's limbs' turns alone lie there. ONE THE GOING SAYS IS POSED BY WHAT THE GOING LAST LEFT THERE, this frame or the last: the engine orders no two files' passes on one buffer, and a world that lists lib/motion runs this file's ahead of going.js's)
  let saidAt = select(0u, u32(motion_body_said(k)) + 2u, (motionData[R + 4u] & 0x20000u) != 0u); let says = select(saidAt, 0u, live == 0u); motionSaidAt = says;
  let made = live > 1u && motionBare(over, k);
  if (says != 0u && motionSaid[says - 2u].x != select(seat, -seat, made)) { return 0u; }`}
  // (one that goes by nothing and plays only loops whose keys are on their way, 1, is not posed yet: nobody sees it at rest)
  if (!motionCounts(over) && saidAt == 0u) { return 0u; }
  ${MOVED(whole ? H2 : "")}${whole ? "\n  " + SPED : ""}
${whole ? "" : `  let high = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * S.y, 0.0, high);
  // (hereAt, hereQ: ITS FRAME AS THE GOING HAS IT, in which the going says each limb's end: leaned about its feet, as its first bone is. It lies over every motion)
  var hereQ = motionRootQ; if (says != 0u) { hereQ = motionMul(hereQ, motionSaid[says - 1u]); } let stood = vec3f(0.0, foot, 0.0); let feet = motionHere(stood); var hereAt = feet - motionTurns(hereQ, stood);
`}  // (WHETHER A FALL'S FIRST FRAME IS TOLD: its two tests joined by &, never &&. An Adreno 710 and 830 take the branch if (limpStarts) of the bones' loop where this bool was made by a short circuit behind a test that loads, while the same bool reads false in a select: they wrote a fall's first-frame rows for bodies that never fell, limp nought, so the even rows from 2 on of the bone buffer, the first-seated body's own places, and that body was drawn as a shard with spikes. The kernel's page, "a short circuit behind")
  var limpSeat = 0.0; if (motion_limp_first(k) >= 1.0) { limpSeat = motion_limp_seat(k); } let limpStarts = (motion_limp_first(k) >= 1.0) & (skeletons[limpFirst].x != limpSeat);
  let shown = !held || h0.z == seat;
  // (one whose tool's pass stores its bones; and one that fell lies as its fall laid it, posed anew only as it gets up: it does not stand up while the fall's program is on its way again)
  // (the limp asked of the float itself: an Adreno 710 and 830 read u32(f) != 0u && (a test that loads) as the test that loads, whatever f is, and posed no body: the kernel's page, "a short circuit behind")
  let told = select(2u, 1u, made || (motion_limp_first(k) >= 1.0 && !motionFalling(k)));`;
const TOLD = `${OWN} motionCameKeeps(); motionP = MotionBody(k, over, R, n, first, select(0u, limpFirst, limpStarts), u32(plain), u32(leapt), S, scale, bx, dt, by, bz, moved); return told;`;
export const shader = `
${motionPhase.wgsl}
${motionFade.wgsl}
${motionWeight.wgsl}
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read> motionAwake: array<u32>;
var<storage, read_write> motionSought: array<atomic<u32>>;
var<uniform> motionSeeker: vec4u;
fn motionPulls() -> vec3f { return bitcast<vec3f>(vec3u(motionData[2u], motionData[3u], motionData[4u])); }
// -> the ground under a place, looked for straight down for far meters: the way it faces (xyz, up) and
// its height (w; under -1e29: none there; under -1.5e30: nothing is known of the place). This text knows nothing: lib/sdf's
// ground.js says the world's shape in its place.
fn motionGround(from: vec3f, far: f32) -> vec4f { return vec4f(0.0, 1.0, 0.0, -2.0e30); }
fn motionSunk() -> f32 { return 0.0; }
// -> meters the ground told at a place is fine to, where some lies within as much of it (nought: what is told is so to the letter, or nothing is known there)
fn motionFine(at: vec3f) -> f32 { return 0.0; }
// -> what is solid along a way from a place, within far meters: the way out of its face (xyz) and how far it
// is (w, under nought: none). This text knows none, as of the ground.
fn motionWall(from: vec3f, way: vec3f, far: f32) -> vec4f { return vec4f(0.0, 0.0, 0.0, -1.0); }
// motionCarries(k) -> xz: meters a second its floor carries a body, y: 1 while it stands. motionStands(k) -> 1 while its mover has a floor under its
// feet, whatever that is: what it stands on is where its feet are, and no look of a shape's says another. motion/move says both.
fn motionCarries(k: Thing) -> vec3f { return vec3f(0.0, 1.0, 0.0); }
fn motionStands(k: Thing) -> f32 { return 0.0; }
fn motionF(i: u32) -> f32 { return bitcast<f32>(motionData[i]); }
// NO MOTION LAYS A FOOT UNDER THE FLOOR ITS BODY STANDS ON: how far up an ankle is brought that lies y over it (high: how high it rests). One whose leg no motion turns goes no lower
// than least; one whose leg a motion turns (took) lies as that has it down to the height of one on its heel, and from under that by its own height is laid flat. Its leg bends.
fn motionLifts(y: f32, least: f32, high: f32, took: f32) -> f32 { let deep = mix(least, ${HEEL} * high, took) - y; return max(deep, 0.0) + ${1 - HEEL} * took * high * smoothstep(0.0, high, deep); }
// (how much a foot turned so, A, still stands on its sole as B has it: no more by two turns of a hip)
fn motionOnIt(A: vec4f, B: vec4f) -> f32 { return smoothstep(${Math.cos(HIP)}, ${Math.cos(HIP / 2)}, abs(dot(A, B)) / max(length(A) * length(B), 1.0e-6)); }
// (it stands: upright, held up by what is under it and carried by nothing)
fn motionUpright(k: Thing, by: vec3f) -> bool { return motionCarries(k).y > 0.5 && by.y > 0.9 && u32(at_space(k)) != 0u && !has(at_parent(k)); }
// HOW A BODY COMES ABOUT. A game turns and sends its thing at once, and a thing that is told lands where it
// is told; a body on legs does neither. It stands on a foot, comes about on it, and goes: so it has a way it faces and a place of
// its own, which come to its thing's (the last three of its rows: how far its face is from its thing's, and how fast that goes; how far
// its place is, east and north; how fast it goes; which way its thing faced, when, and where). What its thing turns past what a body
// turns (a radian in a third of its own time, the root of half its height over gravity) it has yet to turn, and does in
// three of those times, or as its feet walk it round (motionHolds): it turns over the feet it stands on as far as a hip does, and no further till one has stepped. It goes the way it faces: so it stops while it faces another way, is off as it comes round, and makes up what it is
// behind by then. One with no leg, in air or liquid, comes round as it goes; with no limb at all, and posed by no going, it is where its thing is: no foot of it stands or steps, and it slid home behind every stop. hand: it is drawn as its thing goes, its turn nought and unasked. gait: 1, the
// going poses it, whose feet take a moment to set off. motionCameKeeps stores it, not motionFollowed. motionWhere: its place and ways, as its pose reads them, kept with its rig, unread: the going's text stands.
fn motionCameAt(first: u32, R: u32) -> u32 { return first + motionHead + motionData[R] * 2u + (motionData[R + 4u] & 0xffffu) * 2u; }
fn motionFollows(k: Thing, hand: f32, gait: f32) { let w = motionWhere(k); let R = motionRig(k); motionCameFrom = w; motionCameRig = R; motionFollowed(k, u32(motion_body_first(k)), R, hand, gait, w[0], w[2], w[3]); motionCameKeeps(); }
fn motionWhere(k: Thing) -> array<vec3f, 4> { let O = motionSpot(vec3f(0.0), k); ${WAYS} return array<vec3f, 4>(O, bx, by, cross(bx, by)); }
var<private> motionCameIs: mat3x4f;
var<private> motionCameOn: u32;
var<private> motionCameFrom: array<vec3f, 4>;
var<private> motionCameRig: u32;
var<private> motionIth: u32;
// (how far a body turns from its own hips, radians: none of one that is of one piece, whose hips face as it does. One with a waist, lib/avatar's people, looks where its thing looks, and its hips are where its feet stand: motionHolds)
var<private> motionWaist: f32;
fn motionCameKeeps() { let c = motionCameOn; if (c != 0u) { skeletons[c] = motionCameIs[0]; skeletons[c + 1u] = motionCameIs[1]; skeletons[c + 2u] = motionCameIs[2]; } }
fn motionFollowed(k: Thing, first: u32, R: u32, hand: f32, gait: f32, at: vec3f, up: vec3f, back: vec3f) {
  if (first == 0u || R == 0u) { return; }
  let c = motionCameAt(first, R); let r0 = skeletons[c]; let r1 = skeletons[c + 1u]; let r2 = skeletons[c + 2u]; let seat = motion_body_seat(k); let now = camera.time;
  if (r2.w == seat && r1.w == now && distance(at.xz, r2.xz) < 1.0e-5) { return; }
  let h = atan2(back.x, back.z);
  // (HOW LONG IT TOOK TO GET HERE. One its own hand walks: its way by the pace the walk says it had (motion/went). The hand goes on over a tick whose step is late, where the picture's clock stands at that tick's end and makes it up after: by that
  // clock one who ran at 5 m/s went 9 cm in 9 ms, and their body stood still for a frame, 7 cm behind their thing. A picture between two of its places shows it part of the way, and the pace tells that part's time. The two clocks lie apart by no more than the longest frame a hand goes in, 0.1 s (move.js): by more, or back, the place went by something else than the walk, and the picture's clock is asked)
  let gap = motionSince(r1.w); let way = vec2f(motion_went_x(k), motion_went_z(k)); let took = dot(at.xz - r2.xz, way) / max(dot(way, way), 1.0e-6);
  let dt = clamp(select(motionSpan(gap), took, (took > 0.0) & (abs(took - gap) < 0.1)), 1.0e-6, 0.07);
  var d = 0.0; var dd = 0.0; var e = vec2f(0.0); var u = vec2f(0.0); var head = h + 64.0; let mover = motionCarries(k);
  if (r2.w == seat && gap >= 0.0 && gap < 0.5 && up.y > 0.7 && u32(at_space(k)) != 0u && !has(at_parent(k)) && !motionLeapt(distance(at, r2.xyz), dt)) {
    let tall = max(size_y(k), 0.05); let pull = max(length(motionPulls()), 0.01); let own = sqrt(0.5 * tall / pull); let v = (at.xz - r2.xz - mover.xz * dt) / dt; let free = hand < 0.5 && motionData[motionData[R + 7u] + (motionData[R + 4u] & 0xffffu) * ${LOOSE}u + 1u] == 0u;
    let n = motionData[motionHeldAt(R)]; let limbed = motionData[R + 2u] != 0u || n != 0u; e = r0.zw; u = r1.xy; head = h; let speed = length(v); var s = 0.0; var co = 1.0; var faces = 1.0; var homes = 8.0;
    if (free) {
      d = r0.x; dd = r0.y; let dh = motionRound(h - r1.z); let most = 3.2 * dt / own;
      // (it goes on round the way it began: what it has yet to turn is rounded to the other way past 2/3 of a circle, so one turned about, as far either way, is of one mind)
      d += clamp(dh, -most, most) - dh; if (abs(d) > 4.1888) { d = motionRound(d); }
      var to = 0.0;
      if (n != 0u) { let stood = skeletons[c + ${CAME}u]; if (stood.w == seat && abs(motionSince(stood.z)) < 0.1) { for (var i = 0u; i < n; i++) { let f = skeletons[c + ${CAME + 1}u + i * 3u]; if (f.w == 0.0) { let o = d + motionRound(f.z - h - d); to = clamp(to, o - ${HIP} - motionWaist, o + ${HIP} + motionWaist); } } } }
      // (ONE THAT GOES BY THE ONE LAW SAYS, AS IT STANDS, BETWEEN WHICH WAYS ITS FEET LET IT FACE (goes.js, the number beside its seat). It goes round with its thing and makes up what it is behind, no faster than such a turn and no further than they let it: the last of either way over a twentieth of a second)
      if (gait == 1.0) { let said = motionSaid[u32(motion_body_said(k))]; let says = select(-1.0, said.y - 8.0, said.x == seat); if (says >= 0.0) {
        let was = d - clamp(dh, -most, most); let o = was + motionRound(floor(says) * 0.001 - h - was); let soon = 1.0 - exp(-20.0 * dt);
        d = was + clamp(clamp(dh - (was + dh) * soon, -most, most), min((o - fract(says) - was) * soon, 0.0), max((o + fract(says) - was) * soon, 0.0)); to = d; dd = 0.0; } }
      let rate = 2.6 / own; let j = dd + rate * (d - to); let dies = exp(-rate * dt); d = to + (d - to + j * dt) * dies; dd = (dd - rate * j * dt) * dies;
      // (aside: how far its way is from its face, as much as its face comes round to it: a thing sent off at once and turned bit by bit)
      let m = select(0.0, motionRound(atan2(-v.x, -v.y) - h), speed > 0.1 * tall / own); let aside = m * smoothstep(0.3, 1.0, sign(m) * dh * own / dt);
      s = sin(d - aside); co = cos(d - aside); faces = select(1.0, smoothstep(0.1, 0.95, co), limbed && mover.y > 0.5); homes = mix(4.0, 2.2, min(speed * own / (0.2 * tall), 1.0));
    }
    let face = -vec2f(sin(h + d), cos(h + d)); let home = -e * homes; let on = dot(home, face);
    var want = (vec2f(v.x * co + v.y * s, v.y * co - v.x * s) + face * select(0.3 * on, on, on > 0.0 || speed < 0.1 * tall / own) + 0.5 * (home - face * on)) * faces;
    // (what it is behind by it makes up a quarter faster than its thing goes, at the most)
    let fast = 1.25 * speed + 0.12 * tall / own; want *= min(1.0, fast / max(length(want), 1.0e-6));
    // (one put somewhere has no pace of its own, nor has it the frame after, nor one whose following begins, whose heading is kept as no heading is, past 32: it goes as its thing does)
    if (r1.z > 32.0 || max(speed, length(u)) > 5.0 * sqrt(pull * tall)) { d = 0.0; dd = 0.0; want = v; u = v; }
    // (one whose rig says no leg, arm or chain is posed by its clips alone, whose keys set its feet by where its thing is: it goes as its thing does)
    if (!limbed && gait != 1.0) { e = vec2f(0.0); want = v; u = v; }
    u = want + (u - want) * exp(-dt / (own * select(select(0.1, 0.2, co < 0.98), select(select(0.07, 0.33, gait == 1.0), 0.5, co < 0.98), dot(want, want) > dot(u, u))));
    // (never further from its thing than 0.12 of its height, whoever moves it: a ray, a touch and a blow meet the thing's box, and a body drawn past it is aimed at and not hit)
    e += (u - v) * dt; let leash = tall * 0.12; e *= min(1.0, leash / max(length(e), 1.0e-6));
  }
  motionCameIs = mat3x4f(vec4f(d, dd, e), vec4f(u, head, now), vec4f(at, seat)); motionCameOn = c;
}
fn motionRound(a: f32) -> f32 { return a - 6.2831853 * round(a / 6.2831853); }
// (a body as it came about: its place, its ways; in its thing's frame its turn, how far off; yet to turn. Faced as its thing, no sine. R: its rig)
struct MotionCame { O: vec3f, bx: vec3f, bz: vec3f, turn: vec4f, off: vec3f, yet: f32 }
fn motionCame(k: Thing, O: vec3f, bx: vec3f, bz: vec3f) -> MotionCame { return motionCameBy(k, motionRig(k), O, bx, bz); }
fn motionCameBy(k: Thing, R: u32, O: vec3f, bx: vec3f, bz: vec3f) -> MotionCame {
  ${CAMED} var r0 = vec4f(0.0); if (c == motionCameOn) { r0 = motionCameIs[0]; } else if (${SEATED}) { r0 = skeletons[c]; }
  let e = vec3f(r0.z, 0.0, r0.w); var x = bx; var z = bz; var turn = vec4f(0.0, 0.0, 0.0, 1.0);
  if (r0.x != 0.0) { let s = sin(r0.x); let co = cos(r0.x); x = bx * co - bz * s; z = bx * s + bz * co; turn = vec4f(0.0, sin(0.5 * r0.x), 0.0, cos(0.5 * r0.x)); }
  // (its feet's ground lifts it: motionTreads)
  var up = 0.0; let n = motionData[motionHeldAt(R)]; if (n != 0u && (motionData[R + 4u] & 0x80000u) != 0u) { let d = skeletons[c + ${CAME + 1}u + n * 4u]; if (first != 0u && d.z == motion_body_seat(k) && abs(motionSince(d.y)) < 0.1) { up = d.x; } }
  return MotionCame(O + e, x, z, turn, vec3f(dot(e, bx), up, dot(e, bz)), -r0.x);
}
var<private> motionRootQ: vec4f = vec4f(0.0, 0.0, 0.0, 1.0);
var<private> motionRootAt: vec3f = vec3f(0.0);
// A FOOT IS HELD WHERE IT STANDS as its body turns over it: its pose asks it on (at, in the world; face: the way the body faces; lift: how
// far off the ground it is asked, in legs), and while a body that stands or all but stands (pace: its speed, of the root of gravity times its
// leg) turns, a foot on the ground stays. THE FEET WALK A TURN ROUND: as soon as the body has further to turn than a foot may be left, by half of what it turns over that step, the foot furthest behind steps,
// the one on the side it turns to first, no more than half of them at once, in nine tenths of the body's own time or as long as the body takes to turn over a foot that stands, and comes down as far ahead of the body as a hip turns and
// the turn goes; one left further than an eighth of its leg steps too, past two ninths whichever feet are up (let go where it stands it would slide), and as the turn is over each steps home. (A thing turned little by little and faster than feet step is turned
// with, and a foot of it swivels on its ball past a hip's turn.) As its gait takes it up, or it is home, it is its pose's again. Of its three rows the first two are
// kept here: where it is held (x, z), which way it points, where it is in its step (0: held; under nought: its pose's); and how
// far from its pose it was when let go (x, z, its turn), which dies away. (A step is no more than a fifth of a leg behind where it comes down, from a third of it on: one left further comes there over that third, and in no one frame.) feet: the first of its body's n feet's rows, j: which. O: the body's place. turns: how
// far its thing turns it in its own time, and what it has yet to turn.
struct MotionFoot { at: vec3f, yaw: f32, lift: f32 }
// (a place on the ground from its body's middle, as the body turns by that)
fn motionWheels(v: vec2f, by: f32) -> vec2f { let s = sin(by); let co = cos(by); return vec2f(v.x * co + v.y * s, v.y * co - v.x * s); }
// (x: half its body's feet are up; y: that, or one further behind goes first. face: the body's facing; yet: what it has yet to turn. A foot is behind by that and by how far it
// points from the body's face, THE WAY THE BODY TURNS: a body goes on round the way it began, up to two thirds of a circle (motionFollows), and reckoned the short way round the foot ahead was the one
// further behind from half a circle on: it stepped where it stood, the other never, and the body, held by it, came no further)
fn motionWaits(feet: u32, n: u32, j: u32, face: f32, yet: f32, inside: bool) -> vec2<bool> {
  let mine = abs(yet + motionRound(face - skeletons[feet + j * 3u].z)) + select(-0.02, 0.02, inside); var up = 0u; var first = 0u;
  for (var o = 0u; o < n; o++) { let f = skeletons[feet + o * 3u]; if (o == j || f.w < 0.0) { continue; } if (f.w > 0.0) { up++; } else if (abs(yet + motionRound(face - f.z)) > mine) { first++; } }
  return vec2<bool>(up * 2u >= n, (up + first) * 2u >= n);
}
fn motionHolds(feet: u32, n: u32, j: u32, at: vec3f, O: vec3f, face: f32, lift: f32, turns: vec2f, pace: f32, leg: f32, own: f32, dt: f32, fresh: bool) -> MotionFoot {
  let row = feet + j * 3u; let turn = max(abs(turns.x), abs(turns.y)); let rim = at.xz - O.xz;
  // (hips: how far its hips are turned from its face: the middle of the ways its held feet point, of one with a waist. So a foot it stands on is never turned with it by a thing that comes round faster than feet step: the hips wait for the next step, and the body over them has gone ahead)
  var hips = 0.0; if (motionWaist > 0.0 && !fresh) { for (var o = 0u; o < n; o++) { let f = skeletons[feet + o * 3u]; hips += select(0.0, motionRound(f.z - face), f.w >= 0.0) / f32(n); } hips = clamp(hips, -motionWaist, motionWaist); }
  // (yet: what they have yet to turn, and will have by the end of a step. over: how far they turn over one step: no further than over a foot that stands, two turns of a hip, so a longer turn has quicker steps)
  let yet = 0.9 * turns.x + turns.y - hips; let ahead = hips + clamp(yet, -${HIP}, ${HIP}); let over = min(abs(yet), ${2 * HIP}); let took = 0.9 * own * select(1.0, over / abs(yet), over < abs(yet));
  var f = skeletons[row]; var c = skeletons[row + 1u].xyz; if (fresh | (distance(f.xy, at.xz) > leg)) { f = vec4f(at.xz, face, -1.0); c = vec3f(0.0); }
  c *= exp(-dt / (0.3 * own)); var high = 0.0;
  if (f.w < 0.0) {
    // (held where it last stood: its pose has turned with the body since)
    let stood = f.xyz; f = vec4f(at.xz + c.xy, face + c.z, -1.0);
    if (lift < 0.04 && turn > 0.2 && pace < 0.2 && length(c.xy) < 0.1 * leg) { f = vec4f(select(f.xyz, stood, length(stood.xy - f.xy) < 0.1 * leg), 0.0); }
  } else {
    let twist = motionRound(face - f.z); let far = length(O.xz + motionWheels(rim, hips) - f.xy);
    if (f.w == 0.0) {
      f.z = face + hips - clamp(twist + hips, -${HIP}, ${HIP}); let waits = motionWaits(feet, n, j, face, turns.y, (rim.x * cos(face) - rim.y * sin(face)) * ahead < 0.0); let away = far > 0.03 * leg || abs(twist) > 0.12;
      if (lift > 0.08 || pace > 0.35) { f.w = -1.0; }
      else if (far > 0.22 * leg || (!waits.x && far > 0.12 * leg) || (!waits.y && (abs(twist + turns.y) + 0.5 * over > 0.5 || (turn < 0.1 && away)))) { f.w = 1.0e-3; }
      else if (turn < 0.1 && !away) { f.w = -1.0; }
    } else {
      let is = min(f.w + dt / took, 1.0); let was = motionFade(f.w, 1.0); let share = clamp((motionFade(is, 1.0) - was) / max(1.0 - was, 1.0e-3), 0.0, 1.0);
      let to = O.xz + motionWheels(rim, ahead); let left = (to - f.xy) * (1.0 - share); high = 0.09 * leg * sin(3.14159 * is);
      let most = 0.2 * leg; let lies = max(length(left), 1.0e-6); let stays = (1.0 - smoothstep(0.0, 0.35, is)) / max(1.0 - smoothstep(0.0, 0.35, f.w), 1.0e-3);
      f = vec4f(to - left * (min(lies, most + max(lies - most, 0.0) * stays) / lies), f.z + motionRound(face + ahead - f.z) * share, is);
      if (lift > 0.08 || pace > 0.35) { f.w = -1.0; } else if (is >= 1.0) { f.w = select(-1.0, 0.0, turn > 0.1); }
    }
    if (f.w < 0.0) { c = vec3f(f.xy - at.xz, motionRound(f.z - face)); c = vec3f(c.xy * min(1.0, 0.18 * leg / max(length(c.xy), 1.0e-6)), c.z); }
  }
  skeletons[row] = f; skeletons[row + 1u] = vec4f(c, 0.0);
  return MotionFoot(vec3f(f.x, at.y + high, f.y), motionRound(f.z - face), high);
}
// WHAT CARRIES A BODY IS NONE OF ITS TURNING AND NONE OF ITS GOING: one whose place is told from a thing turns and goes with it. So its turns are counted (motionSpins) and its feet held
// (motionHolds) in that thing's frame: a driver in a car that comes round has turned nowhere, one who turns on a deck is held on it. motionRide(k, rides): the thing's place, ways
// and facing (none: the world's own; on says which, and its seat in motionSpins's row is another: one who gets on or off is new there). motionAboard: a place of the world in that frame. motionAshore: back.
struct MotionRide { on: bool, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, yaw: f32 }
fn motionRide(k: Thing, rides: bool) -> MotionRide {
  if (!rides) { return MotionRide(false, vec3f(0.0), vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), 0.0); }
  let p = at_parent(k); ${RODE("return", "true")}
}
fn motionAboard(r: MotionRide, v: vec3f) -> vec3f { let d = v - r.O; return vec3f(dot(d, r.bx), dot(d, r.by), dot(d, r.bz)); }
fn motionAshore(r: MotionRide, v: vec3f) -> vec3f { return r.O + r.bx * v.x + r.by * v.y + r.bz * v.z; }
// (how far its thing turns the body in its own time, as it came on, no further than a body turns with its thing: motionFollows; seconds since its last pose; 1: new here. row: its thing's facing, its spin, when, its seat)
fn motionSpins(row: u32, face: f32, seat: f32, own: f32) -> vec3f {
  let r = skeletons[row]; let gap = motionSince(r.z); let dt = clamp(motionSpan(gap), 1.0e-6, 0.07); let fresh = r.w != seat || gap < 0.0 || gap > 0.5;
  let spin = select(mix(r.y, clamp(motionRound(face - r.x) * own / dt, -3.2, 3.2), 1.0 - exp(-dt / (0.2 * own))), 0.0, fresh); skeletons[row] = vec4f(face, spin, camera.time, seat); return vec3f(spin, dt, f32(fresh));
}
fn motionHeldAt(R: u32) -> u32 { return motionData[R + 5u] + motionData[R] * ${GIVE}u; }
// THE FEET OF A BODY ITS CLIPS POSE, ahead of its pose: where each foot goes and is held. A leg's third row: where in its thing's
// frame, how turned (w: 9: its clip's; 10: on its ground, its pose's to lay and keep). Its pose bends it there (motionLegs).
// THE GROUND UNDER THEM IS THE WORLD'S SHAPE, as under every body (motionGround): a foot stands on its own (footed.js), lies as that
// lies while it stands, and the body comes to the lowest. Behind the legs' rows, a leg's: its ground's way in that frame, its height
// over the floor (w); then how far up the pose is moved, when, its seat, its leg (motionCame); then a leg's: how much it stands where and as it stood (x), where its knee points. Near the eye alone: who rides, flies or lies is its clip's. Its frame, then its carrier's, by one read (of no thing: the world's).
fn motionTreads(k: Thing, over: Thing, near: u32, bids: bool) { motionTrod(k, over, near, bids); }
fn motionTrod(k: Thing, loops: Thing, near: u32, bids: bool) {
  let R = motionRig(k); let held = motionHeldAt(R); let n = motionData[held]; let how = motionData[R + 4u]; var of = k; var w: MotionRide; var ride = w;
  for (var t = 0u; t < 2u; t++) { let p = of; ${RODE("ride =", "has(p)")} if (t == 0u) { w = ride; of = at_parent(k); if (motionIth != 0u) { let s = motionStirs_k(~motionIth); if (motionDue(k, R, w.O, motion_stirs_lies(s) > 0.0, false, motion_stirs_sought(s), ~motionIth) < 0.0) { return; } motionFollowed(k, u32(motion_body_first(k)), R, motion_stirs_hand(s), 0.0, w.O, w.by, cross(w.bx, w.by)); motionCameKeeps(); } if (R == 0u || n == 0u || (how & 0x80000u) == 0u) { return; } }
  }
  ${CAMED} let row = c + ${CAME}u; let seat = motion_body_seat(k); let O = w.O; let bx = w.bx; let by = w.by; let bz = cross(bx, by);
  var S = motionSize(k); if ((how & 0x10000u) != 0u) { S = vec3f(S.y); } let foot = select(-0.5 * S.y, 0.0, (how & 0x40000u) != 0u);
  ${ROOT} let face = atan2(came.bz.x, came.bz.z);
  let thigh = motionData[held + 1u]; let leg = S.y * (motionF(R + 8u + thigh * 16u + 1u) - motionF(R + 8u + motionData[held + 3u] * 16u + 1u)); let g = max(length(motionPulls()), 0.01); let own = sqrt(leg / g);
  let spins = motionSpins(row, face - ride.yaw + came.yet, seat + 0.5 * f32(ride.on), own); let turns = vec2f(spins.x, came.yet); let pace = length(skeletons[row - ${CAME - 1}u].xy) / sqrt(g * leg); let eases = 1.0 - exp(-spins.y / (0.3 * own));
  let lieAt = row + 1u + n * 3u; let floorY = O.y + foot; var uneven = false; var lower = 1.0e9; var upper = -1.0e9; let mover = motionCarries(k); let stands = mover.y > 0.5 && by.y > 0.9 && at_space(k) == f32(camera.space) && !ride.on; let looks = stands && motionSeenIn(O, S.y, at_space(k)) > 0.06; var none = 0u; var shifted = false; var asks = bids || (max(abs(turns.x), abs(turns.y)) > 0.2 && pace < 0.2);
  for (var j = 0u; j < n; j++) {
    var is = vec4f(0.0, 1.0, 0.0, 0.0); let was = skeletons[lieAt + j]; let aim = skeletons[row + 3u + j * 3u];
    if (looks) {
      var G = vec4f(-2.0e30);
      // (near the eye her thread tells its tread to the edge, goes.js soles: where a laid foot was last, not how far it moved; a clip's rests; else the shape)
      for (var t = u32(near == 0u); t < 2u && G.w < -1.5e30; t++) {
        var r = aim.xyz; let rests = t != 0u || spins.z > 0.5 || aim.w == 9.0; if (rests) { r = motionHere(S * motionV3(R + 8u + motionData[held + 3u + j * 3u] * 16u)); } let P = O + bx * r.x + bz * r.z;
        if (t != 0u) { G = motionGround(vec3f(P.x, floorY + 0.4 * leg, P.z), 0.8 * leg); } else { let A = motionSole(near + j * 4u, P.xz - select(motionMoved(near + j * 4u), vec2f(0.0), rests), face, S.y, spins.y); if (A.w > -1.0e29 && abs(A.w - floorY) < 0.4 * leg) { G = A; } }
      }
      if (G.w < -1.0e29 && G.w > -1.5e30) { none++; }
      // (the shape tells no floor within 0.01 leg of its own, nor a slope of 3 deg)
      if (G.w > -1.0e29) { let d = clamp(G.w - floorY, -0.35 * leg, 0.35 * leg); is = vec4f(normalize(mix(vec3f(0.0, 1.0, 0.0), vec3f(dot(G.xyz, bx), dot(G.xyz, by), dot(G.xyz, bz)), smoothstep(0.0008, 0.004, 1.0 - dot(G.xyz, by)))), d * smoothstep(0.008, 0.03, abs(d) / leg)); }
    }
    if (spins.z < 0.5 && was.y > 0.1) { is = vec4f(normalize(mix(was.xyz, is.xyz, eases)), mix(was.w, is.w, eases)); }
    if (any(is != was)) { skeletons[lieAt + j] = is; } uneven = uneven || abs(is.w) > 0.002 * leg || is.y < 0.9995; lower = min(lower, is.w); upper = max(upper, is.w);
    if (near != 0u) { let M = motionMoved(near + j * 4u); shifted = shifted || dot(M, M) > 1.0e-6; } if (!(asks || shifted)) { let c = skeletons[row + 2u + j * 3u].xyz; asks = skeletons[row + 1u + j * 3u].w >= 0.0 || dot(c, c) > 1.0e-5; }
  }
  // (and no lower than its highest foot's leg folds: down a steep hill a hind foot came to its hip, and the leg lay over its back)
  let up = select(0.0, clamp(max(lower, upper - 0.4 * leg), -0.35 * leg, 0.2 * leg), uneven); motionRootAt.y = up;
  // (its legs go down only where a loop bids, a foot is held, steps or was let go, it turns in place, her thread moves one, or a pose fades)
  asks = asks || shifted; let over = motionAtop(loops); let lain = has(over);
  motionDeep = 0u; if (asks || (lain && (has(motion_over_above(over)) || camera.time - motion_over_since(over) < motion_over_fade(over)))) { _ = motionCounts(over); }
  skeletons[lieAt + n] = vec4f(select(0.0, up, lain), camera.time, seat, leg);
  // (the feet of a body no loop poses are held nowhere: a foot that was, or a new body's rows, which read as one that stands facing 0, held the body itself to within a hip's turn of it (motionFollowed), and it went and stood turned from its thing)
  // (a bone no loop moves has its parent's rows, as in its pose; the legs' trunk is laid once, a foot's joint alone. Turn 0 reads the last two loops, keyless. chain: two bones a word, the first stored whole: a var keeps its last turn's)
  motionEnds = true; motionUnread = true; let rig = u32(motion_body_rig(k)); let hip = motionData[R + 8u + thigh * 16u + 3u]; var trunk = motionFirst();
  for (var t = u32(motionDeep == 0u); t <= n; t++) {
    let j = max(t, 1u) - 1u; let at = row + 1u + j * 3u; let kept = lieAt + n + 1u + j; motionDry = t == 0u; let flat = motionDeep == 0u;
    if (flat) { let form = select(9.0, 10.0, uneven && lain); if (skeletons[at + 2u].w != form) { skeletons[at].w = -1.0; skeletons[at + 2u].w = form; skeletons[kept] = vec4f(0.0); skeletons[kept + n] = vec4f(0.0); } continue; }
    let end = motionData[held + 3u + j * 3u]; var chain: array<u32, ${DEEP / 2}>; var deep = 0u; var rows = motionFirst(); let many = motionDeep > 2u;
    for (var c = end; t != 0u && c != 0xffffffffu && deep < ${DEEP}u; c = motionData[R + 8u + c * 16u + 3u]) {
      if (j != 0u && c == hip) { rows = trunk; break; }
      if (many || motionData[R + 8u + c * 16u + 15u] > 0x3fffu || !motionSpares(motionTop, c, motionData[R], rig) || !motionSpares(motionBelow, c, motionData[R], rig)) { chain[deep / 2u] = select(c, chain[deep / 2u] | (c << 16u), deep % 2u != 0u); deep++; }
    }
    var tip: MotionSlot; for (var d = max(deep, 1u); d > 0u; d--) { var b = end; if (d > 1u) { let e = d - 1u; b = (chain[e / 2u] >> (16u * (e % 2u))) & 0xffffu; if (b == thigh) { trunk = rows; } } tip = motionSlotOf(R, b, S, motionLocal(R, b, 0xffffffffu, over, select(0xffffffffu, motionData[held + 2u + j * 3u], d == 1u && (bids || motionDeep > 1u || motionTop.poled != 0u)), O, bx, by, bz, S)); if (d > 1u) { rows = motionLies(rows[0], rows[1], tip); } }
    if (t == 0u) { if (!asks && motionTop.w >= 1.0) { motionDeep = 0u; } continue; }
    let rests = tip.rest.xyz; var p = motionPut(rows[0], rows[1], tip.at.xyz);
    // (one with no ground under it is on no floor)
    let high = rests.y - foot; let took = motionTurned(motionData[held + 1u + j * 3u]); var sunk = 0.0; if (stands && none < n) { sunk = motionLifts(p.y - up - foot, high, high, took); }
    // (one no motion turns stands where and as it stood)
    let stays = (1.0 - took) * smoothstep(0.0, high, sunk) * motionOnIt(motionMul(rows[1], tip.turn), motionRootQ); let stood = motionHere(rests); p = vec3f(mix(p.x, stood.x, stays), p.y, mix(p.z, stood.z, stays)); skeletons[kept] = vec4f(stays, 0.0, 0.0, 0.0); let asked = motionEnded[0]; skeletons[kept + n] = motionEnded[1]; let y = p.y + sunk - up; let G = motionFooted(R, S.y, y, rests.y, leg, skeletons[lieAt + j]);
    var moved = vec3f(0.0); if (near != 0u) { let M = motionMoved(near + j * 4u); moved = vec3f(M.x, 0.0, M.y); }
    let F = motionHolds(row + 1u, n, j, motionAboard(ride, moved + O + bx * p.x + by * (y + G.y) + bz * p.z), motionAboard(ride, came.O), face - ride.yaw, max(G.z, 1.0 - mover.y), turns, pace, leg, own, spins.y, spins.z > 0.5);
    let c = skeletons[at + 1u].xyz; skeletons[at + 1u].w = G.x; let d = motionAshore(ride, F.at) - O; skeletons[at + 2u] = vec4f(mix(vec3f(dot(d, bx), dot(d, by), dot(d, bz)), asked.xyz, asked.w), select(F.yaw, 9.0, !uneven && !shifted && sunk == 0.0 && asked.w == 0.0 && skeletons[at].w < 0.0 && dot(c, c) < 1.0e-5));
  }
}
// (a place in the body's own frame, in its thing's)
fn motionHere(p: vec3f) -> vec3f { return motionRootAt + motionTurns(motionRootQ, p); }
fn motionV3(i: u32) -> vec3f { return bitcast<vec3f>(vec3u(motionData[i], motionData[i + 1u], motionData[i + 2u])); }
fn motionV4(i: u32) -> vec4f { return bitcast<vec4f>(vec4u(motionData[i], motionData[i + 1u], motionData[i + 2u], motionData[i + 3u])); }
fn motionFind(id: u32) -> u32 {
  let dir = motionData[0]; let mask = motionData[1]; var h = id & mask;
  // (every turn runs, its answer kept: left where the pair is found, by return or break, a Windows RTX 50 desk lost its device at a program's first run)
  var out = 0u;
  for (var n = 0u; n < ${WALK}u; n++) { if (motionData[dir + h * 2u] == id) { out = motionData[dir + h * 2u + 1u]; } h = (h + 1u) & mask; }
  return out;
}
// (a body's rig: its own block where it has one, once its bones are here: a body fitted behind lib/motion's frame names it a frame before it comes, and stands by its rig's till then, as one whose fit is not made yet does)
fn motionRig(k: Thing) -> u32 { let own = u32(motion_body_own(k)); let its = motionFind(u32(motion_body_rig(k))); return select(its, own, (own != 0u) & (motionData[own] != 0u)); }
// (which pass says a rig's poses, loops of the whole body over them or not: 1 the going, nought none. Only a body of its own number has the rows a pass keeps)
fn motionBy(R: u32) -> u32 { return (motionData[R + 4u] >> 20u) & 15u; }
// HOW A BODY WENT. motionSince: seconds from a moment of camera.time to now, across the end of the clock's hour.
// motionLeapt: it lies further from where it was dt seconds ago than a thing goes: it was put there.
fn motionSince(then: f32) -> f32 { let d = camera.time - then; return d + select(0.0, 3600.0, d < -1800.0); }
// (HOW LONG A POSE WAS, by the clock its things are drawn at: the frame's own length says the same but for this clock's grain, late in its hour, and is taken where it does. Where a frame comes late or early the two are apart by up to a half, and till 14 Dec the frame's was taken there: a body at one speed was read as slowing and speeding, and who runs at 10 m/s in uneven frames braked with every second one, their legs half as quick again)
// (AND ONLY WHERE THAT LENGTH IS ONE. Two pictures laid at one moment of the glass are none apart by it while their poses are a hair, and a body that lay under a clip was then told by nought: no numbers, and its rows begun anew)
fn motionSpan(gap: f32) -> f32 { return select(gap, camera.dt, (camera.dt > 0.0) & (abs(gap - camera.dt) < 5.0e-4)); }
${motionLeap.wgsl}
fn motionLeapt(went: f32, dt: f32) -> bool { return went > motionLeap(dt); }
// THE EYE. motionSeen: how tall a body at a place stands on the glass, as a share of the glass's height, by the pixels a meter
// covers there; under nought: out of the view, by as much as it would stand that far before the eye. Two words, as a game's own pose text calls it: a word here keeps the arguments it was given.
// motionSeenIn: the same and the most of any view that is drawn of its space (VIEWS): who is seen in a mirror alone moves there
// (how wide a picture of a field of view is, no camera says: whoever is before it, between its top and its foot, is seen). motionEvery: seconds between the poses of a body that small: what a walking
// foot (1.7 of its body's height a second) takes to cross 0.0022 of the glass, two pixels of a thousand; a quarter more or less
// by a number its caller says (by), so a crowd's poses fall in different frames, and of nought just that: the first sixty-four that stir, all of most worlds, go by the law's own seconds.
fn motionSeen(at: vec3f, tall: f32) -> f32 {
  let eye = at - camera.at; let meter = pixels(1.0, at); let wide = 0.5 * camera.resolution.xy / meter + ${SEEN}.0 * tall;
  if (dot(eye, camera.forward) < -${SEEN}.0 * tall || abs(dot(eye, camera.right)) > wide.x || abs(dot(eye, camera.up)) > wide.y) { return -tall * pixels(1.0, camera.at + length(eye) * camera.forward) / camera.resolution.y; }
  return tall * meter / camera.resolution.y;
}
fn motionSeenIn(at: vec3f, tall: f32, space: f32) -> f32 {
  var seen = -tall / camera.resolution.y; if (!motionElsewhere(space)) { seen = motionSeen(at, tall); }
  var views = 0u; if (motionData[9u] == ${VIEWS}u) { views = motionData[8u]; } else { views = motionFind(${VIEWS}u); } let many = select(0u, motionData[views], views != 0u);
  for (var i = 0u; i < many; i++) {
    let v = views + 1u + i * 16u; let way = at - motionV3(v); let deep = dot(way, motionV3(v + 4u)); let flat_ = motionF(v + 7u) == 0.0; let high = select(motionF(v + 7u) * max(deep, tall), 2.0 * motionF(v + 15u), flat_);
    let in_ = (motionF(v + 3u) == space) & (deep > -${SEEN}.0 * tall) & (abs(dot(way, motionV3(v + 12u))) < 0.5 * high + ${SEEN}.0 * tall) & (!flat_ | (abs(dot(way, motionV3(v + 8u))) < motionF(v + 11u) + ${SEEN}.0 * tall));
    seen = select(seen, max(seen, tall / max(high, 1.0e-3)), in_);
  }
  return seen;
}
fn motionEvery(by: u32, seen: f32) -> f32 { let s = abs(seen); return (0.75 + 0.5 * fract(0.5 + f32(by) * 0.61803)) * select(select(0.0, 0.03, s < 0.043), 0.06, s < 0.022); }
fn motionMul(a: vec4f, b: vec4f) -> vec4f { return vec4f(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
fn motionBack(q: vec4f) -> vec4f { return vec4f(-q.xyz, q.w); }
// (the least turn that takes one way to another, each of length 1)
fn motionFromTo(a: vec3f, b: vec3f) -> vec4f {
  let d = dot(a, b); if (d < -0.9999) { let o = normalize(cross(a, select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(a.x) > 0.9))); return vec4f(o, 0.0); }
  return normalize(vec4f(cross(a, b), 1.0 + d));
}
fn motionAbout(axis: vec3f, angle: f32) -> vec4f { return vec4f(axis * sin(angle * 0.5), cos(angle * 0.5)); }
fn motionWay(v: vec3f, other: vec3f) -> vec3f { let l = length(v); if (l < 1.0e-6) { return other; } return v / l; }
fn motionTurnKey(at: u32) -> vec4f {
  let a = motionData[at]; let b = motionData[at + 1u];
  return vec4f(f32(bitcast<i32>(a << 16u) >> 16u), f32(bitcast<i32>(a) >> 16u), f32(bitcast<i32>(b << 16u) >> 16u), f32(bitcast<i32>(b) >> 16u));
}
// (where a motion is read at a phase and a blend: two keys along each, and how far between them)
// (poled: it says where a limb points, which no motion that says none reads a word for)
struct MotionAt { m: u32, turns: u32, places: u32, nt: u32, np: u32, k0: u32, k1: u32, kf: f32, uf: f32, row: u32, w: f32, sizes: u32, aims: u32, ns: u32, na: u32, poled: u32 }
fn motionWhen(m: u32, n: u32, phase: f32, blend: f32, weight: f32) -> MotionAt {
  if (m <= 1u || weight <= 0.0) { return MotionAt(); }
  let K = motionData[m + 1u]; let U = motionData[m + 2u]; let nt = motionData[m + 4u]; let np = motionData[m + 5u]; let more = motionData[m + 7u]; let ns = more & 0xffffu; let na = (more >> 16u) & 0x7fffu;
  var p = phase; if ((motionData[m + 3u] & 1u) != 0u) { p = fract(p); }
  let x = clamp(p, 0.0, 1.0) * f32(K - 1u); let k0 = min(u32(x), K - 1u); let k1 = min(k0 + 1u, K - 1u);
  let y = clamp(blend, 0.0, 1.0) * f32(U - 1u); let u0 = min(u32(y), U - 1u);
  let turns = m + 8u + n * 2u; let places = turns + U * K * nt * 2u; let sizes = places + U * K * np * 3u;
  return MotionAt(m, turns + u0 * K * nt * 2u, places + u0 * K * np * 3u, nt, np, k0, k1, x - f32(k0), select(y - f32(u0), 0.0, u0 + 1u >= U), K, weight, sizes + u0 * K * ns * 2u, sizes + U * K * ns * 2u + u0 * K * na * 4u, ns, na, more >> 31u);
}
fn motionNear(a: vec4f, b: vec4f) -> vec4f { return select(b, -b, dot(a, b) < 0.0); }
${keyAt("Turn", "vec4f", "turns", "nt", 2, (i) => (i === "a" ? "q0" : `motionNear(q0, motionTurnKey(${i}))`), "let q0 = motionTurnKey(a); ", (v) => `normalize(${v})`)}
${keyAt("Place", "vec3f", "places", "np", 3, (i) => `motionV3(${i})`)}
${keyAt("Size", "vec2f", "sizes", "ns", 2, (i) => `bitcast<vec2f>(vec2u(motionData[${i}], motionData[${i} + 1u]))`)}
// (a motion over a body now: it comes in over its fade, from when this device could first lay it (laid: seconds since), and one
// that goes out, over its last seconds before it ends)
fn motionOver(l: Thing, n: u32, laid: f32) -> MotionAt {
  let m = u32(motion_over_keys(l)); if (m <= 1u) { return MotionAt(); }
  return motionWhen(m, n, motionPhase(motion_over_rate(l), camera.time - motion_over_since(l), motion_over_lead(l)), motion_over_blend(l), motionWeighs(l, laid));
}
// (one that holds its end, or stands at no rate, has no end said: it does not go out)
fn motionWeighs(l: Thing, laid: f32) -> f32 {
  let out = motion_over_out(l) / ${MS}.0; let till = ends(l); let gone = motion_over_gone(l);
  return motionWeight(motion_over_weight(l), motion_over_fade(l), min(camera.time - motion_over_since(l), laid), out, select(out, till - camera.time, till > 0.0), select(-1.0, camera.time - gone, gone > 0.0));
}
// (A LOOP OF THE WHOLE BODY THAT IS WHOLLY IN SHOWS NOTHING OF THOSE UNDER IT, each bone mixed to its own by one: so a body's loops are read from the last that is. They stay laid, to show again as it goes out: a person who walked, stood and talked had eight, each read at every bone. ITS TWO TESTS ARE JOINED BY &, THE FIRST ASKED OF THE FLOAT: a short circuit behind a whole number made of a float is taken wrongly by an Adreno 710 and 830)
fn motionAtop(over: Thing) -> Thing {
  var top = over; if (has(over)) { for (var l = motion_over_above(over); has(l); l = motion_over_above(l)) { if ((motion_over_keys(l) >= 2.0) & (motionWeighs(l, 1.0e9) >= 1.0)) { top = l; } } }
  return top;
}
// (of the posed body: its whole body's loops' count and the last two begun, read once a body: a fade is
// two. One deeper is read at each bone. motionUnread: the first bone's walk reads them, motionDry: no key; motionEnds: limbs' ends asked; motionIth: ~the feet's place in the list: motionTrod asks its due and follows:
// THE LINKER CUTS AN if OF A WORD ITS PROGRAM NEVER STORES TO. motionTopIs, motionBelowIs: an older bones.js's)
var<private> motionDeep: u32;
var<private> motionTop: MotionAt;
var<private> motionBelow: MotionAt;
var<private> motionTopIs: Thing;
var<private> motionBelowIs: Thing;
var<private> motionUnread: bool;
var<private> motionDry: bool;
var<private> motionEnds: bool;
// (the said rows of the posed body's bones: nought where the going does not say its pose)
var<private> motionSaidAt: u32;
// (the posed body has bones of its own: a fit of its rig)
var<private> motionOwn: bool;
// (and those no loop moves: motion/body's keeps)
var<private> motionKeeps: u32;
// (how much of a leg, by its thigh, the last two of those turn)
fn motionTurned(b: u32) -> f32 {
  var took = 0.0; if (motionDeep > 1u && motionBelow.w > 0.0 && (motionData[motionBelow.m + 8u + b] & 511u) != 0u) { took = min(motionBelow.w, 1.0); }
  if (motionDeep != 0u && motionTop.w > 0.0) { took = mix(took, select(0.0, 1.0, (motionData[motionTop.m + 8u + b] & 511u) != 0u), min(motionTop.w, 1.0)); }
  return took;
}
fn motionFree(b: u32) -> u32 { return select(motionDeep, 0u, b < 32u && ((motionKeeps >> (b & 31u)) & 1u) != 0u); }
// A bone's turn from its parent, where its joint lies in its rig's box, and its size across and along the body's up: as
// the going says it (else its rest), under each loop of the whole body from "over" on, as they began: each takes the bone by its
// weight, to its key or, where it does not pose the bone, to what the going says. For the end of a limb whose first bone is
// "upper": how much of that limb those loops pose themselves (took: one turns its first bone), and so take of it from the going;
// AND WHERE THEY ASK THAT END (mid: its limb's middle bone, or none; the body's frame -> motionEnded: the end in it, w how much; where its knee or elbow points): each by its weight, to none where it asks none. The limb alone bends
// there: a loop that poses the first bone says where the body is.
struct MotionLocal { q: vec4f, p: vec3f, size: vec2f, took: f32 }
var<private> motionEnded: array<vec4f, 2>;
fn motionRests(R: u32, b: u32) -> vec3f {
  let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; var Pp = vec3f(0.0); var Qp = vec4f(0.0, 0.0, 0.0, 1.0); var sizeP = 1.0;
  if (parent != 0xffffffffu) { let po = R + 8u + parent * 16u; Pp = motionV3(po); Qp = motionV4(po + 4u); sizeP = motionF(po + 12u); }
  return motionTurns(motionBack(Qp), motionV3(o) - Pp) / (sizeP * motionF(R + 1u));
}
// (motionRests, back: a place from b's parent laid in the rig's box. p.w: how much of it is the bone's rest)
fn motionFrom(R: u32, b: u32, p: vec4f) -> vec3f {
  let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; var at = p.xyz * motionF(R + 1u);
  if (parent != 0xffffffffu) { let po = R + 8u + parent * 16u; at = (1.0 - p.w) * motionV3(po) + motionF(po + 12u) * motionTurns(motionV4(po + 4u), at); }
  return p.w * motionV3(o) + at;
}
// (of a motion that says so, how long a leg of a body's own bones is of one of its rig's: its hips go down as far as that body's knees let them, and its feet stay)
fn motionStrides(m: u32, R: u32) -> f32 { if ((motionData[m + 3u] & 4u) == 0u) { return 1.0; } return motionF(motionHeldAt(R) - 1u) / max(motionF(motionHeldAt(motionFind(motionData[m])) - 1u), 1.0e-6); }
// (a bone as the going has it, else its rest: its turn, and its place from its parent, w nought, or w 1: its rest's)
struct MotionAsGoing { q: vec4f, p: vec4f }
fn motionAsGoing(R: u32, b: u32) -> MotionAsGoing {
  if (motionSaidAt == 0u || (motionData[R + 22u + b * 16u] & 1u) != 0u) { return MotionAsGoing(motionV4(R + 16u + b * 16u), vec4f(0.0, 0.0, 0.0, 1.0)); }
  let a = motionSaid[motionSaidAt + b * 2u + 1u]; return MotionAsGoing(a * inverseSqrt(dot(a, a)), vec4f(motionSaid[motionSaidAt + b * 2u].xyz, 0.0));
}
fn motionLocal(R: u32, b: u32, upper: u32, over: Thing, mid: u32, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, S: vec3f) -> MotionLocal {
  let n = motionData[R]; let is = motionAsGoing(R, b); var q = is.q; var p = is.p; var size = vec2f(1.0); var took = 0.0; var placed = p.w == 0.0;
  let goes = q; let lies = p; var l = over; var free = 0u; if (has(over)) { free = motionFree(b); } let ends = mid != 0xffffffffu; var asks = vec4f(0.0); var points = asks;
  var laps = 0u; for (var i = 1u; i <= free; i++) { laps++; if (laps > motionDeep) { break; }
    var at = motionTop; let it = l; if (i < motionDeep) { at = motionBelow; l = motion_over_above(l); }
    if (i + 1u < motionDeep || motionUnread) { at = motionOver(it, n, 1.0e9); if (motionUnread) { motionBelow = motionTop; motionTop = at; motionUnread = i < motionDeep; } }
    if (motionDry) { continue; } let w = min(at.w, 1.0); if (w <= 0.0) { continue; }
    let track = motionData[at.m + 8u + b]; let ti = track & 511u; let pi = (track >> 9u) & 511u; let si = select(0u, motionData[at.m + 8u + n + b] & 511u, at.ns != 0u);
    // (a select, no if round the call: an Adreno 620, 642L, 660 and 740 lose a turn that an if lays again by a call, and the first bone a loop moves, the hips, is laid by no turn: the kernel's page, "a variable that an if lays again by a call")
    let turn = select(goes, motionTurnAt(at, max(ti, 1u) - 1u), ti != 0u);
    var place = lies; let asked = (track & 0x40000u) != 0u;
    // (1: where its limb points, read of motions that say so alone; skipped when no place or end target is active)
    if (pi != 0u || (ends && (asks.w > 0.0 || at.poled != 0u || points.w > 0.0))) {
      for (var c = 0u; c < select(1u, 2u, ends && (at.poled != 0u || points.w > 0.0)); c++) {
        var key = pi; var a = asks; var on = asked; if (c == 1u) { key = (motionData[at.m + 8u + n + mid] >> 18u) & 511u; a = points; on = key != 0u; }
        if (key != 0u && (ends || !on)) {
          let to = motionPlaceAt(at, key - 1u);
          if (on) { if (motionEnds) { let is = motionAsked(it, to, O, bx, by, bz, S); a = vec4f(select(mix(a.xyz, is, w), is, a.w == 0.0), a.w); } }
          // (a body of its own bones is moved as far from its rest as the key moves its rig's)
          else { place = vec4f(to, 0.0); placed = true; if (motionOwn) { place = vec4f((to - motionRests(motionFind(motionData[at.m]), b)) * motionStrides(at.m, R), 1.0); } }
        }
        a.w = mix(a.w, f32(on), w); if (c == 1u) { points = a; } else if (ends) { asks = a; }
      }
    }
    var wide = vec2f(1.0); if (si != 0u) { wide = motionSizeAt(at, si - 1u); }
    var takes = 0.0; if (upper != 0xffffffffu && (motionData[at.m + 8u + upper] & 511u) != 0u) { takes = 1.0; }
    if (w >= 1.0) { q = turn; p = place; size = wide; took = takes; }
    else { q = normalize(mix(q, motionNear(q, turn), w)); p = mix(p, place, w); size = mix(size, wide, w); took = mix(took, takes, w); }
  }
  var lain = motionV3(R + 8u + b * 16u); if (placed) { lain = motionFrom(R, b, p); } motionEnded = array<vec4f, 2>(asks, points);
  return MotionLocal(q, lain, size, took);
}
// (a place a key asks, in a body's frame, its place O, its ways and its size S: of the size box of the thing the motion is played
// to, else of the body's own)
fn motionAsked(l: Thing, key: vec3f, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, S: vec3f) -> vec3f {
  let to = motion_over_to(l);
  if (has(to)) { let d = motionSpot(key, to) - O; return vec3f(dot(d, bx), dot(d, by), dot(d, bz)); }
  return motionHere(S * key);
}
// WHICH WAY A LIMB (lo, of rig R, its body S) BENDS WHERE ITS TURNS ARE ITS REST'S, as motionBends weighs a hint: its rig's way; and what its rest lies off its line any other way is how it was rigged, and no bend
fn motionHinge(R: u32, lo: u32, S: vec3f) -> vec3f {
  let a = S * motionV3(R + 8u + motionData[lo] * 16u); let k = S * motionV3(R + 8u + motionData[lo + 1u] * 16u) - a; let d = S * motionV3(R + 8u + motionData[lo + 2u] * 16u) - a;
  let dd = max(dot(d, d), 1.0e-12); let off = k - d * (dot(k, d) / dd); var way = S * motionV3(lo + 4u); way = motionWay(way - d * (dot(way, d) / dd), vec3f(0.0, 0.0, -1.0));
  return way - (off - way * max(dot(off, way), 0.0)) / max(${STRAIGHT} * length(k), 1.0e-6);
}
// A LIMB BENT TO BRING ITS END TO A PLACE: its first two bones' turns in the world, by bends of the way. WHICH WAY IT BENDS: the
// way its own turns bend it, off the line from its first joint to its end as those turns lay it: never off the line to where its
// end is asked, which a straight limb leaves by any way at all. Where its turns lay it straight, the way its rig says (hint): a
// knee is a hinge. That way goes round with the limb to where its end is asked.
fn motionBends(t: vec3f, knee: vec3f, tip: vec3f, to: vec3f, q: vec4f, qm: vec4f, hint: vec3f, bends: f32, points: vec4f) -> array<vec4f, 2> {
  let l1 = distance(knee, t); let l2 = distance(tip, knee); let d = to - t; let far = clamp(length(d), abs(l1 - l2) + 1.0e-4, l1 + l2 - 1.0e-4); let way = motionWay(d, vec3f(0.0, -1.0, 0.0));
  let own = motionWay(tip - t, way);
  var pole = (knee - t) - own * dot(knee - t, own) + ${STRAIGHT} * l1 * (hint - own * dot(hint, own));
  pole = motionTurns(motionFromTo(own, way), pole); pole = motionWay(pole - way * dot(pole, way), vec3f(0.0, 0.0, -1.0));
  // (said a place, it bends round its line toward it, by its share)
  if (points.w > 0.0) { let off = points.xyz - t; let side = off - way * dot(off, way); if (dot(side, side) > 1.0e-8) { pole = motionTurns(motionAbout(way, points.w * atan2(dot(cross(pole, side), way), dot(pole, side))), pole); } }
  let c = clamp((l1 * l1 + far * far - l2 * l2) / (2.0 * l1 * far), -1.0, 1.0);
  let bent = t + l1 * (c * way + sqrt(1.0 - c * c) * pole);
  let turn1 = motionFromTo(motionWay(knee - t, way), motionWay(bent - t, way)); let q1 = motionMul(turn1, q);
  let turn2 = motionFromTo(motionWay(motionTurns(turn1, tip - knee), way), motionWay(t + way * far - bent, way));
  return array<vec4f, 2>(normalize(mix(q, motionNear(q, q1), bends)), normalize(mix(qm, motionNear(qm, motionMul(turn2, motionMul(turn1, qm))), bends)));
}
// (its share of the glass where it is posed now, else under nought: a limp one at rest, one unseen, a small one between its
// turns by the clock, alike for a frame's calls. fresh: never posed)
fn motionDue(k: Thing, R: u32, O: vec3f, whole: bool, fresh: bool, sought: f32, nth: u32) -> f32 {
  if (u32(motion_limp_first(k)) != 0u) { return select(1.0, -1.0, motionAwake[u32(motion_limp_word(k))] == 0u); }
  return motionEyes(k, R, O, whole, fresh, sought, nth);
}
// (motionFalling: of one that is limp, its pose is made whether or not it is seen: till its fall begins from it, and as it gathers itself)
fn motionFalling(k: Thing) -> bool { let L = u32(motion_limp_first(k)); return L != 0u && (skeletons[L].x != motion_limp_seat(k) || motion_limp_up(k) > 0.5); }
// (motionEyes: of one not limp, by what the eye sees of it. R: its rig; nth: its place of all that stir)
// THE SMALL ONES OF ONE SIXTY-FOUR OF THE LIST ARE POSED IN THE SAME FRAMES, each sixty-four in its own: a GPU runs a call's threads in bands (an M4: 32), each as long as its longest thread.
// motionEyed, the going's ask, LAYS ITS ANSWER A ROW TO EACH OF THE LIST, back from motionSaid's end (y; z: the frame's clock): the pose reads it before a thing's row.
fn motionEyed(k: Thing, O: vec3f, whole: bool, fresh: bool, sought: f32, nth: u32) -> f32 { let seen = motionEyes(k, motionRig(k), O, whole, fresh, sought, nth); motionSaid[arrayLength(&motionSaid) - 1u - nth] = vec4f(0.0, seen, camera.time, 0.0); return seen; }
fn motionEyes(k: Thing, R: u32, O: vec3f, whole: bool, fresh: bool, sought: f32, nth: u32) -> f32 {
  if (whole) { return 1.0; }
  // (one on the screen: the share of it that the longest of its box takes. One that lies long, a wyrm, a pair of arms ahead of the eye, is in view as far as it is long)
  let tall = max(max(size_x(k), size_z(k)), max(size_y(k), 0.1)) * f32(max(motionData[R + 4u] >> 24u, 8u)) / 8.0; var seen = tall / camera.resolution.y; if (u32(at_space(k)) != 0u) { seen = abs(motionSeenIn(O, tall, at_space(k))); }
  let every = motionEvery(nth >> 6u, seen); if (fresh || sought < 0.0 || every == 0.0) { return seen; }
  return select(-max(seen, 1.0e-5), seen, motionTurn(every));
}
// (one that lies still is passed by once its last pose is made)
fn motionLaid(k: Thing, lies: f32) -> bool { let first = u32(motion_body_first(k)); return lies > 0.0 && first != 0u && skeletons[first].x == motion_body_seat(k) && skeletons[first + 3u].w == lies; }
// (a bone's rows. t: its joint, A: its turn from rest, in the body's frame; at: its joint at rest, m)
fn motionRow(t: vec3f, A: vec4f, wide: f32, long: f32, at: vec3f) -> array<vec4f, 2> { return array<vec4f, 2>(vec4f(t - wide * motionTurns(A, vec3f(at.x, at.y * long, at.z)), wide), A * sqrt(long)); }
fn motionPuts(row: u32, t: vec3f, A: vec4f, wide: f32, long: f32, at: vec3f) { let rows = motionRow(t, A, wide, long, at); skeletons[row] = rows[0]; skeletons[row + 1u] = rows[1]; }
// WHAT A BONE STANDS ON, by its parent's rows (Tp, Ap): the parent's whole turn, turn from rest, rest place and size (wq, Au, P, size), its own
// joint's place and size before its keys (wt, ws), and how much longer a key makes the parent along the body's up (tall: the bone
// lies so much further along it). A first bone stands where the body does (motionCame).
struct MotionOn { wq: vec4f, Au: vec4f, wt: vec3f, ws: f32, P: vec3f, size: f32, tall: f32 }
fn motionOn(R: u32, parent: u32, Tp: vec4f, Ap: vec4f, S: vec3f, keyed: bool) -> MotionOn {
  if (parent == 0xffffffffu) { return MotionOn(motionRootQ, motionRootQ, motionRootAt, 1.0, vec3f(0.0), 1.0, 1.0); }
  let po = R + 8u + parent * 16u; let s = dot(Ap, Ap); let Au = Ap * inverseSqrt(s); let P = motionV3(po); let size = motionF(po + 12u);
  return MotionOn(motionMul(Au, motionV4(po + 4u)), Au, Tp.xyz + Tp.w * motionTurns(Au, S * vec3f(P.x, P.y * s, P.z)), Tp.w * size, P, size, select(1.0, s, keyed));
}
// WHAT A BONE IS BY ITS LOOPS, before where its parent has come to: of one no limb, lean or said pose moves. turn: its turn on its parent's, as long, squared, as a key makes it longer. at: its joint from its parent's frame at rest, m; w: how wide a key makes it. rest: its joint at rest, m; w: at's
struct MotionSlot { turn: vec4f, at: vec4f, rest: vec4f }
fn motionSlot(R: u32, b: u32, S: vec3f, scale: f32, over: Thing) -> MotionSlot { return motionSlotOf(R, b, S, motionLocal(R, b, 0xffffffffu, over, 0xffffffffu, S, S, S, S, S)); }
fn motionSlotOf(R: u32, b: u32, S: vec3f, L: MotionLocal) -> MotionSlot {
  let o = R + 8u + b * 16u; let parent = motionData[o + 3u];
  var Qp = vec4f(0.0, 0.0, 0.0, 1.0); if (parent != 0xffffffffu) { Qp = motionV4(R + 12u + parent * 16u); }
  return MotionSlot(motionMul(normalize(motionMul(Qp, L.q)), motionBack(motionV4(o + 4u))) * sqrt(L.size.y / L.size.x), vec4f(S * L.p, L.size.x), vec4f(S * motionV3(o), L.size.x));
}
// (and its two rows, on its parent's (T, A). A first bone stands where the body does: motionFirst)
fn motionLies(T: vec4f, A: vec4f, is: MotionSlot) -> array<vec4f, 2> {
  let s = dot(A, A); let Au = A * inverseSqrt(s); let turn = motionMul(Au, is.turn); let long = dot(turn, turn);
  return motionRow(T.xyz + T.w * motionTurns(Au, vec3f(is.at.x, is.at.y * s, is.at.z)), turn * inverseSqrt(long), T.w * is.rest.w, s * long, is.rest.xyz);
}
fn motionFirst() -> array<vec4f, 2> { return array<vec4f, 2>(vec4f(motionRootAt, 1.0), motionRootQ); }
// (a loop that leaves bone b at its rest: of no weight, or of the body's own rig, whose clip says so. bones.js asks it, and a world may keep its own older copy of this file beside a newer one of that: what it takes stays as it is)
fn motionStays(at: MotionAt, b: u32, rig: u32) -> bool { return (at.w <= 0.0) | ((motionData[at.m] == rig) & ((motionData[at.m + 8u + b] & 0x80000u) != 0u)); }
// (and so does one that names no such bone, of n; skips reads when inactive or unsized)
fn motionSpares(at: MotionAt, b: u32, n: u32, rig: u32) -> bool {
  if (at.w <= 0.0) { return true; }
  let tr = motionData[at.m + 8u + b];
  return ((motionData[at.m] == rig) & ((tr & 0x80000u) != 0u)) | (((tr & 0x7ffffu) | select(0u, motionData[at.m + 8u + n + b] & 511u, at.ns != 0u)) == 0u);
}
// (no loop lies over the whole of k, and it is not limp: its tool's pass stores its bones)
fn motionBare(over: Thing, k: Thing) -> bool { return !has(over) && u32(motion_limp_first(k)) == 0u; }
// (its whole body's loops -> false: every one's keys are on their way; motionReads: the last two)
fn motionCounts(over: Thing) -> bool {
  var is = 0u; motionDeep = 0u;
  for (var l = over; has(l); l = motion_over_above(l)) { motionDeep++; is |= min(u32(motion_over_keys(l)), 2u); }
  return is != 1u;
}
fn motionReads(over: Thing, n: u32) { var l = over; for (var d = motionDeep; d > 0u; d--) { if (d < 3u) { motionBelow = motionTop; motionTop = motionOver(l, n, 1.0e9); } l = motion_over_above(l); } }
// HOW A BODY STANDS AS ITS POSE IS MADE, as motionMakes says it to a group's threads (bones.js): whose it is, the first loop over it, its rig, its bones' count, its rows, its limp row where its fall begins at this pose, small on the glass
// (plain), its size, its rig's unit, its ways, and how it moved since the frame before (dt, moved, leapt)
struct MotionBody { k: Thing, over: Thing, R: u32, n: u32, first: u32, limp: u32, plain: u32, leapt: u32, S: vec3f, scale: f32, bx: vec3f, dt: f32, by: vec3f, bz: vec3f, moved: vec3f }
var<private> motionP: MotionBody;
// (a body's own rows, as its pose is made: motionCameKeeps follows it. An Adreno 642's and 660's driver, V@0530.0, poses nobody by motionPose with rows written ahead of its bones' loop: the kernel's page, "lib/motion's pose")
fn motionOwnRows(first: u32, seat: f32, n: u32, shown: bool, O: vec3f, laid: f32, velocity: vec3f, lies: f32, bx: vec3f, come: f32, by: vec3f, scale: f32, limp: u32, limpSeat: f32) {
  // (its fall may begin: from a pose made for it, ragdoll.js)
  if (limp != 0u) { skeletons[limp + 1u] = vec4f(0.0, 0.0, 0.0, limpSeat); }
  // (IT IS SHOWN: z of its first row is the seat it is shown for, w of its seventh the bones the engine draws a model by, once a pose of it is made. A person the pass has yet to
  // lay over is shown by the pass: nobody sees them bare. w of its second: 1 where its bones lie as a pose left them, nought once the pass has laid over them)
  skeletons[first].x = seat; skeletons[first].y = f32(n); skeletons[first].z = select(0.0, seat, shown); skeletons[first + 1u] = vec4f(O, laid); skeletons[first + 2u] = vec4f(velocity, camera.time);
  // (one whose pose a pass says lies still once the pass has said it for this rest: its number, in its said row)
  skeletons[first + 3u] = vec4f(vec3f(0.0), select(lies, 0.0, motionSaidAt != 0u && motionSaid[motionSaidAt - 2u].y != lies));
  skeletons[first + 4u] = vec4f(bx, come); skeletons[first + 5u] = vec4f(by, scale); skeletons[first + 6u].w = f32(n);
}
fn motionOwns(k: Thing, R: u32, lies: f32, held: bool) {
  let first = u32(motion_body_first(k)); let seat = motion_body_seat(k); let h0 = skeletons[first]; let fresh = h0.x != seat; let w = motionWhere(k); let O = w[0];
  ${MOVED(H2)}
  ${SPED}
  motionOwnRows(first, seat, motionData[R], !held || h0.z == seat, O, 1.0, velocity, lies, w[1], come, w[2], motionF(R + 1u), 0u, 0.0);
}
// -> 0: no pose of it is made now; 1: its rows are written, its bones another's to lay; 2: its pose lays them.
// nth: of this device's things that each name a body that stirs
fn motionPoses(nth: u32) -> u32 { motionEnds = true;
${STANDS(false)}
  let end = select(n, 0u, told == 1u); let looped = has(over); let rig = u32(motion_body_rig(k));
  // (trunk: the bone its legs hang from, where a loop lies over the going's pose; reached: how far under their rest its legs ask its hips to ride, goes.js)
  var trunk = 0xffffffffu; var reached = 0.0; if (looped && saidAt != 0u && live == 1u) { trunk = motionData[motionData[R + 7u] + (motionData[R + 4u] & 0xffffu) * 8u + 2u]; let legs = motionSaid[saidAt + (n + motionData[R + 2u]) * 2u + 5u]; reached = (1.0 - legs.y) * min(legs.w, 0.0); }
  // (THAT FRAME IS MOVED AND TURNED AS A LOOP LAYS ITS HIPS, from where the going has them, and a hand goes with it. stays: a foot stands where it stood as far as a leg turns in its hips; from there it goes too, whole from twice that: who is laid down or spun by their hips is one piece)
  var stays = 1.0;
  // (THE STEP READS THE TOP BIT OF A WORD OF THE DATA, NOUGHT (under it: how often the table was sent, 1 to 2^24, goes.js): the driver motionOwnRows names poses nobody where the step is b + 1u and the kind a constant, everybody with this word in it.
  // laps, here and in motionLocal's loop over the plays: Intels of gen-9 to gen-12 under Windows take 0.4 to 1.8 s in this pass in some frames, as long as ONE thread takes to turn one of the two 65,535 times, the count the linker lays; which, and why its end is not seen there,
  // is not known. So each counts its turns apart from what its end reads: a bone has rows of its own in skeletons, so a body has no more bones than that has rows; and motionFree gives motionDeep, the plays counted, or none)
  if (looped && end > 0u) { motionReads(over, n); }
  let rowed = arrayLength(&skeletons); var laps = 0u; for (var b = 0u; b < end; b += 1u + (motionData[5] >> 31u)) { laps++; if (laps > rowed) { break; }
    let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; let role = motionData[o + 14u];
    let row = first + motionHead + b * 2u;
    // (a bone its body's pass lays, whatever lies over the body, rig's live.laid, and every one behind it: from where that pass has come; till then it rides its parent)
    let laid = (role & 0x20000u) != 0u; /* (asked where it is read, not once ahead: a Galaxy S25 lost that word on its way here through this long a text, and posed the bones a pass of their own lays over what that pass had laid, 2026-12-21) */ if (laid && skeletons[first + 4u].w != 0.0) { break; }
    var rows = array<vec4f, 2>(vec4f(0.0), vec4f(0.0, 0.0, 0.0, 1.0));
    if (parent != 0xffffffffu) { let above = first + motionHead + parent * 2u; rows = array<vec4f, 2>(skeletons[above], skeletons[above + 1u]); }
    // (said: a pass sized its parent, which sizes no bone after it)
    let said = parent != 0xffffffffu && says != 0u && (motionData[R + 22u + parent * 16u] & 1u) == 0u;
    // (A BONE NOTHING TURNS HAS ITS PARENT'S ROWS, where no pass and no loop sized those: a body under two loops at most asks them, read by then. A person's loops turn eighteen bones of fifty, and each finger's keys were looked for in every frame. In & and |: with && and || an NVIDIA Blackwell under Vulkan never answers this pass)
    let still = !looped | ((motionDeep < 3u) & (b != trunk) & (abs(dot(rows[1], rows[1]) - 1.0) < 1.0e-4) & motionSpares(motionTop, b, n, rig) & motionSpares(motionBelow, b, n, rig));
    let rests = still & !said & !limpStarts & (parent != 0xffffffffu) & ((says == 0u) | ((role & 1u) != 0u)) & ((role & 0xffe0ff00u) == 0u);
    if (laid || (plain && (role & 0x100000u) != 0u) || rests) { skeletons[row] = rows[0]; skeletons[row + 1u] = rows[1]; continue; }
    let limb = role >> 21u; let part = (role >> 4u) & 3u; let lo = motionData[R + 6u] + (max(limb, 1u) - 1u) * 8u; let limbLow = (limb != 0u) & (part > 1u);
    // (rides: read again, as the going alone has it)
    let rides = (trunk != 0xffffffffu) & ((b == trunk) | (parent == 0xffffffffu));
    // A BONE BY ITS LOOPS LIES IN ITS OWN TWO ROWS till it is laid (its turn, as long, squared, as a key makes it longer; its place, w how wide), and a limb's first lays its two below so with it: what a pose holds while it reads a loop is what an AMD card of GCN has no registers left for under
    // Windows, and it took ten times a newer card's time for this pass alone (production, 2026-12-21)
    var mid = b; var low = b; var takes = 1u; var took = 0.0; if (limb != 0u && part == 1u && !rides) { mid = motionData[lo + 1u]; low = motionData[lo + 2u]; takes = 3u; }
    for (var j = 0u; j < 3u; j++) { if (limbLow || j >= takes) { break; }
      let c = select(select(b, mid, j == 1u), low, j == 2u); let co = R + 8u + c * 16u; let cr = first + motionHead + c * 2u; var it: MotionLocal;
      if (looped || (says != 0u && (motionData[co + 14u] & 1u) == 0u)) { it = motionLocal(R, c, select(0xffffffffu, b, j == 2u), over, select(0xffffffffu, mid, j == 2u), O, bx, by, bz, S); } else { it = MotionLocal(motionV4(co + 8u), motionV3(co), vec2f(1.0), 0.0); }
      // (one that goes limp at this frame keeps where each joint was the frame before: it falls on as it moved)
      if (limpStarts) { skeletons[limpFirst + 2u + c * 2u] = vec4f(motionPut(skeletons[cr], skeletons[cr + 1u], S * motionV3(co)), 0.0); }
      skeletons[cr] = it.q * sqrt(it.size.y); skeletons[cr + 1u] = vec4f(it.p, it.size.x); took = it.took;
    }
    rows = motionFirst(); if (parent != 0xffffffffu) { let above = first + motionHead + parent * 2u; rows = array<vec4f, 2>(skeletons[above], skeletons[above + 1u]); }
    let turns = skeletons[row]; let at = skeletons[row + 1u];
    let P = motionV3(o); let Q = motionV4(o + 4u); let size = motionF(o + 12u);
    var on = motionOn(R, parent, rows[0], rows[1], S, saidAt == 0u); if (parent == 0xffffffffu) { on.wq = hereQ; on.Au = hereQ; on.wt = hereAt; }
    var ws = on.ws; if (said) { let a = motionSaid[says + parent * 2u + 1u]; ws /= dot(a, a); } let s1 = ws * motionF(o + 13u);
    let lies = S * (at.xyz - on.P) / on.size;
    var t = on.wt + ws * motionTurns(on.Au, vec3f(lies.x, lies.y * on.tall, lies.z));
    var q: vec4f; if (limbLow) { q = motionSaid[saidAt + (n + limb) * 2u + part - 4u]; } else { q = normalize(motionMul(on.wq, turns)); }
    // (THE HIPS RIDE NO HIGHER THAN ITS LEGS REACH, WHATEVER LAYS THEM: a loop that keys them knows no slope, and a foot down it hung 0.1 m over the ground. One that lifts them off a flat floor lifts them as far off this)
    if (b == trunk) { let key = t.y - S.y * P.y; t.y += min(key, reached + max(key, 0.0)) - key; }
    if (rides) { let goes = motionAsGoing(R, b); let was = t + ws * motionTurns(on.Au, S * (motionFrom(R, b, goes.p) - at.xyz) / on.size); let went = motionMul(on.wq, goes.q); let by = normalize(motionMul(q, motionBack(went))); hereAt = t + motionTurns(by, hereAt - was); hereQ = motionMul(by, hereQ); stays = min(stays, motionOnIt(q, went)); }
    if (takes == 3u) {
      // A LIMB: from its first bone, where its end would be by its turns, where it is asked to be, and the bend that reaches it. The going says where its end is and how it is turned: a foot where it stands in the world, a hand where it hangs from the trunk as it leans. A LOOP OF THE WHOLE BODY THAT POSES THE LIMB ITSELF takes it, by its weight, from how the going has it, each bone's turn: a limb that fades is bent as the going has it first (lap 0), and laid under the loop by that
      let j = limb - 1u; let mo = R + 8u + mid * 16u; let eo = R + 8u + low * 16u; let Qm = motionV4(mo + 4u);
      let s2 = s1 * motionF(mo + 13u);
      var goes = vec4f(0.0); var ends = vec4f(0.0); if (says != 0u) { let at = says + (n + j) * 2u; goes = motionSaid[at]; ends = motionSaid[at + 1u]; }
      let carried = saidAt != 0u && dot(ends, ends) < 0.5; let fades = goes.w > 0.0 && took > 0.0 && took < 1.0;
      var qe = q; var lowQ = q; let mr = first + motionHead + mid * 2u; let lr = first + motionHead + low * 2u;
      for (var lap = select(1u, 0u, fades); lap < 2u; lap++) {
        // (its three bones by its loops, or, of one that fades, as the going has them, then between the two: worked out in the lap that reads them, for nothing to be held from one to the next)
        var by0 = normalize(turns); var by1 = normalize(skeletons[mr]); var by2 = normalize(skeletons[lr]); let midAt = skeletons[mr + 1u].xyz; let lowAt = skeletons[lr + 1u].xyz;
        if (fades) {
          let said0 = normalize(motionSaid[says + b * 2u + 1u]); let said1 = normalize(motionSaid[says + mid * 2u + 1u]); let said2 = normalize(motionSaid[says + low * 2u + 1u]);
          if (lap == 0u) { by0 = said0; by1 = said1; by2 = said2; }
          else {
            by0 = normalize(by0 + (1.0 - took) * (motionNear(said0, motionMul(motionBack(on.wq), q)) - said0));
            by1 = normalize(by1 + (1.0 - took) * (motionNear(said1, motionMul(motionBack(q), lowQ)) - said1));
            by2 = normalize(by2 + (1.0 - took) * (motionNear(said2, motionMul(motionBack(lowQ), qe)) - said2));
          }
        }
        q = normalize(motionMul(on.wq, by0));
        let qm = normalize(motionMul(q, by1));
        qe = normalize(motionMul(qm, by2));
        let own = select(0.0, goes.w, lap == 0u || took == 0.0);
        let needLeg = lap == 1u && took > 0.0 && motionData[lo + 3u] == 1u && motionUpright(k, by);
        let needAsk = looped && lap == 1u && motionEnded[0].w > 0.0;
        lowQ = qm;
        if (own > 0.0 || needLeg || needAsk) {
          let knee = t + s1 * motionTurns(q, motionTurns(motionBack(Q), S * (midAt - P) / size));
          let tip = knee + s2 * motionTurns(qm, motionTurns(motionBack(Qm), S * (lowAt - motionV3(mo)) / motionF(mo + 12u)));
          var to = tip; var bends = own;
          if (own > 0.0) {
            let stands = select(stays, 0.0, carried); let here = normalize(mix(hereQ, motionNear(hereQ, motionRootQ), stands)); to = mix(tip, mix(hereAt, motionRootAt, stands) + motionTurns(here, goes.xyz), own);
            if (!carried) { qe = normalize(mix(qe, motionNear(qe, motionMul(here, motionMul(ends, motionV4(eo + 4u)))), own)); }
          }
          // (a leg a loop of the whole body turns)
          if (needLeg) { let high = S.y * motionF(eo + 1u) - foot; let sunk = motionLifts(tip.y - feet.y, high, high, took); if (sunk > 0.0) { to = tip + vec3f(0.0, sunk, 0.0); bends = 1.0; } }
          // (where a loop of the whole body asks the end lies over that)
          var palm = 0.0; var points = vec4f(0.0); if (needAsk) { let asked = motionEnded[0]; points = motionEnded[1]; to = mix(to, asked.xyz, asked.w); bends = max(bends, asked.w); palm = motionPalm(R, lo, S, asked.w); }
          if (bends > 0.0) { let bent = motionBends(t, knee, tip + palm * motionWay(tip - knee, vec3f(0.0, -1.0, 0.0)), to, q, qm, motionTurns(q, motionTurns(motionBack(Q), motionHinge(R, lo, S))), bends, points); q = bent[0]; lowQ = bent[1]; }
          // (an end the going leaves to its limb lies as the limb's last bone carries it)
          if (carried && bends > 0.0) { qe = normalize(mix(qe, motionNear(qe, motionMul(lowQ, by2)), bends)); }
        }
      }
      // (a forearm rolls as its hand is turned: palm.js)
      if (looped && motionHand(R, lo) != 0u) { lowQ = motionMul(motionRolls(motionMul(q, motionBack(Q)), motionMul(lowQ, motionBack(Qm)), motionMul(qe, motionBack(motionV4(eo + 4u))), motionWay(S * (motionV3(eo) - motionV3(mo)), vec3f(0.0, -1.0, 0.0))), Qm); }
      // (the limb's two lower bones read their turns where the going said its end: read above, theirs to keep)
      let at = saidAt + (n + j) * 2u; motionSaid[at] = lowQ; motionSaid[at + 1u] = qe;
    }
    let hangs = (role >> 8u) & 255u;
    if (hangs != 0u) { q = motionMul(motionSwings(motionData[R + 7u] + (hangs - 1u) * 8u, first + motionHead + n * 2u + (hangs - 1u) * 2u, t, motionMul(q, motionBack(Q)), s1 / size, S, bx, by, bz, moved, leapt, dt), q); }
    let s = s1 * at.w;
    let A = motionMul(q, motionBack(Q)); let by1 = s / size;
    if (limpStarts & leapt) { skeletons[limpFirst + 2u + b * 2u] = vec4f(t, 0.0); }
    // (how much wider its pass says the bone is, and how much longer for that)
    var wide = 1.0; var long = on.tall * dot(turns, turns) / at.w; if (says != 0u && (role & 1u) == 0u) { let a = motionSaid[says + b * 2u + 1u]; wide = dot(a, a); long *= motionSaid[says + b * 2u].w / wide; }
    motionPuts(row, t, A, by1 * wide, long, S * P);
  }

  ${H2}${SPED} ${OWN} motionCameKeeps();
  return told;
}
// A LOOSE BONE (ho: its words, hr: its rows): how its turn goes round, of one at t turned by A0 from its rest, as wide as it is. Its far end is a weight on a spring, kept in the world's own ways from the body's place, so it lags and settles
fn motionSwings(ho: u32, hr: u32, t: vec3f, A0: vec4f, wide: f32, S: vec3f, bx: vec3f, by: vec3f, bz: vec3f, moved: vec3f, leapt: bool, dt: f32) -> vec4f {
  let arm = wide * motionTurns(A0, S * motionV3(ho)); let span = max(length(arm), 1.0e-5);
  let joint = bx * t.x + by * t.y + bz * t.z; let home = joint + bx * arm.x + by * arm.y + bz * arm.z;
  var x = skeletons[hr].xyz - moved * motionF(ho + 5u); var v = skeletons[hr + 1u].xyz;
  // (its far end lies within twice its length of its rest: further, or no number, it is put back)
  if (leapt || skeletons[hr].w == 0.0 || !(distance(x, home) <= 2.5 * span)) { x = home; v = vec3f(0.0); }
  // (taken at the middle of the frame: no pace throws it, and it rests at one place whatever the frame's length)
  let pace = motionF(ho + 3u); let half = 0.5 * pace * dt; let damps = half * (2.0 * motionF(ho + 4u) + half);
  let to = (v * (1.0 - damps) + (pace * pace * (home - x) + motionPulls()) * dt) / (1.0 + damps); x += 0.5 * dt * (v + to); v = to;
  var way = motionWay(x - joint, vec3f(0.0, -1.0, 0.0)); let was = motionWay(home - joint, way);
  // (it swings no further from where its turn points than its rig lets it, and stops there: right behind, about any line across)
  let most = motionF(ho + 6u); let off = acos(clamp(dot(way, was), -1.0, 1.0));
  if (off > most) { let side = cross(was, way); way = motionTurns(motionAbout(motionWay(side, motionWay(cross(was, vec3f(1.0, 0.0, 0.0)), vec3f(0.0, 0.0, 1.0))), most), was); v = vec3f(0.0); }
  x = joint + way * span;
  skeletons[hr] = vec4f(x, 1.0); skeletons[hr + 1u] = vec4f(v, 0.0);
  return motionFromTo(motionWay(arm, vec3f(0.0, -1.0, 0.0)), vec3f(dot(way, bx), dot(way, by), dot(way, bz)));
}
// (of bones.js's lanes: how the body stands, no bone's loop; its loops too where bones.js lists none)
fn motionMakes(nth: u32, bones: bool) -> u32 {
${STANDS(true)}
  ${lanes[1] ? "" : "motionReads(over, n); "}${TOLD} }
// (16 threads per workgroup matches Mali 16-wide warps and distributes 16-64 bodies across 4x more shader cores on phones while keeping nth >> 6u warp-coherent)
@compute @workgroup_size(16) fn motionPose(@builtin(global_invocation_id) g: vec3u, @builtin(num_workgroups) gs: vec3u) { _ = motionPoses(g.x + g.y * gs.x * 16u); }
// boneAt(k, nth): where bone nth of a body is, in the world. boneTurn: how it is turned from its rest, in the body's own frame.
// (a body with no pose yet stands as it rests. Where a shader of rows calls them, its body is marked: seeker)
fn motionBoneAt(k: Thing, nth: u32) -> vec3f {
  let R = motionRig(k); if (R == 0u) { return toWorld(vec3f(0.0), k); }
  let own = motionSize(k); let S = select(own, vec3f(own.y), (motionData[R + 4u] & 0x10000u) != 0u); var at = S * motionV3(R + 8u + nth * 16u);
  let first = u32(motion_body_first(k)); if (motionShown(k, first, skeletons[first])) { let row = first + motionHead + nth * 2u; at = motionPut(skeletons[row], skeletons[row + 1u], at); }
  return toWorld(at / own, k);
}
fn motionBoneTurn(k: Thing, nth: u32) -> vec4f {
  let first = u32(motion_body_first(k)); if (!motionShown(k, first, skeletons[first])) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  return normalize(skeletons[first + motionHead + 1u + nth * 2u]);
}
fn boneAt(k: Thing, nth: u32) -> vec3f { return motionBoneAt(k, nth); }
fn boneTurn(k: Thing, nth: u32) -> vec4f { return motionBoneTurn(k, nth); }
fn motionSeeks(k: Thing) { _ = motionSeeker; let first = u32(motion_body_first(k)); if (first != 0u) { atomicStore(&motionSought[first >> 3u], bitcast<u32>(camera.time)); } }
fn boneAt_rows(k: Thing, nth: u32) -> vec3f { motionSeeks(k); return motionBoneAt(k, nth); }
fn boneTurn_rows(k: Thing, nth: u32) -> vec4f { motionSeeks(k); return motionBoneTurn(k, nth); }
`;

function seatsMade() { const live = new Set(motionStirs); if (slots.every((e) => live.has(e))) return false; for (const e of live) destroy(e); for (let i = 0; i < slots.length; i++) slots[i] = $spawnAt($s40, { "motion/stirs": {} }); return true; }

function seatsAnew(fresh) {
  const here = new Set($havingAt($s41, "motion/body")), lain = new Map();
  for (const [first, s] of awake) {
    s.hanger = -1;
    if (s.whole) lain.set(first, fresh ? (rested = (rested % 16777215) + 1) : s.lies ?? 0);
  }
  hearing[1][0] = hearing[2][0] = resting[0] = soiled.length = dirtied = 0;
  states.length = lone = 0; untallied(awake); seekHi = 0; soughts.clear(); posing = astir.n = 0; hangers.length = hems.size = 0; for (const S of laid.values()) { S.dirty = false; soils(S); if (S.e !== null) { saids.add(S); if (S.onto) ontos.add(S); } }
  for (const [first, s] of awake) {
    if (!here.has(s.t)) { awake.delete(first); continue; }
    
    if (s.t.skeleton === 0) { relaid.add(s.rig.id); rouses(); }
    places(s, lain.get(first) ?? 0); weighs(s); s.poses = s.stir = s.sought = false; plains(s); s.heeds = 0; listens(s, 2); if ((s.rests = s.whole)) resting[++resting[0]] = s;
  }
  
  seatsOwe.length = 0; for (const s of states) { s.seatSaid = false; seatSays(s); } seated1 = slots.length; rouses();
}

{
  
  
  for (const r of rigs.values()) { const was = gave(r); if (was !== GIVE) { regiven(r, was); relaid.add(r.id); rouses(); } else { r.give = GIVE; if (r.count !== 0) { massed(r.at); gpu.writeBuffer(data, data[r.at + 5], r.count * GIVE); } } }
  for (const [n, f] of [...fits]) {$run.rule=3;
    const R = rigs.get(f.id);
    if (gave(f) === GIVE) { f.give = GIVE; if (R !== undefined && R.count === f.count && f.count !== 0) { const g = data[R.at + 5], F = data[n + 5]; data.copyWithin(F, g, g + f.count * GIVE - (f.count > 1 ? 1 : 0)); gpu.writeBuffer(data, F, f.count * GIVE); } continue; }
    const to = R !== undefined && !f.lib ? fitLaid(R, f.own, f.manner, false) : 0, own = []; fits.delete(n); relaid.add(f.id); rouses();
    for (const t of $havingAt($s42, "motion/body")) {let $g28=$run.rule=$runs($run.thing=t);if (t.motion.body.own === n) { if (to !== 0) t.motion.body.own = to; else own.push(t); };};$run.rule=3;$run.thing=null;
    for (const t of own) bodies.refits?.(t);
  };$run.rule=3;
  for (const r of [...rigs.values(), ...fits.values()]) if (r.count > 1) { const g = heldOf(r) - 1; f32[g] = legOf(r.at, fillOf(r.manner)); wrote(g, 1); }
  for (const r of rigs.values()) { leveled(r); const rows = rowsOf(r.count, data[r.at + 4] & 0xffff, data[heldOf(r)]); if (rows !== r.rows) { for (const f of [r, ...fits.values()]) if (f.id === r.id) f.rows = rows; relaid.add(r.id); rouses(); } }
  
  seatsAnew(seatsMade());
  
  if (drawn) {
    const own = new Set(); for (const S of laid.values()) own.add(S.e);
    for (const e of [...$havingAt($s43, "motion/said")]) {let $g29=$run.rule=$runs($run.thing=e);if (!own.has(e)) destroy(e);;};$run.rule=3;$run.thing=null;
    for (const o of [...$havingAt($s44, "motion/over")]) {let $g30=$run.rule=$runs($run.thing=o);if (!told.has(o)) comes(o, "over");;};$run.rule=3;$run.thing=null;
    for (const o of [...$havingAt($s45, "motion/posed")]) {let $g31=$run.rule=$runs($run.thing=o);if (!told.has(o)) comes(o, "posed");;};$run.rule=3;$run.thing=null;
    for (const o of [...$havingAt($s46, "motion/knock")]) {let $g32=$run.rule=$runs($run.thing=o);if (!told.has(o)) comes(o, "knock");;};$run.rule=3;$run.thing=null;
    for (const [t, first] of sat) {
      if (t.motion?.body) seats(t);
      if (!awake.has(first)) reposes(t);
    }
  }
}

;$run.rule=2;$module("motion/motion.js",$m,{});
