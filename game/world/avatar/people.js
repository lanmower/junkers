import{me,room}from"../../../spawn/net/players.mjs";import{canvas,files,page}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt,time,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{gpu,mainCamera,parts}from"../../../spawn/draw/gpu.mjs";import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./people.js";$run.rule=3;const $s0=$site("avatar/people.js",111,0),$s1=$site("avatar/people.js",111,1),$s2=$site("avatar/people.js",140,2),$s3=$site("avatar/people.js",142,3),$s4=$site("avatar/people.js",188,4),$s5=$site("avatar/people.js",188,5),$s6=$site("avatar/people.js",188,6),$s7=$site("avatar/people.js",189,7),$s8=$site("avatar/people.js",189,8),$s9=$site("avatar/people.js",189,9),$s10=$site("avatar/people.js",190,10),$s11=$site("avatar/people.js",190,11),$s12=$site("avatar/people.js",190,12),$s13=$site("avatar/people.js",191,13),$s14=$site("avatar/people.js",192,14),$s15=$site("avatar/people.js",275,15),$s16=$site("avatar/people.js",285,16),$s17=$site("avatar/people.js",333,17),$s18=$site("avatar/people.js",412,18),$s19=$site("avatar/people.js",466,19),$s20=$site("avatar/people.js",561,20),$s21=$site("avatar/people.js",584,21),$s22=$site("avatar/people.js",586,22),$s23=$site("avatar/people.js",588,23),$s24=$site("avatar/people.js",588,24),$s25=$site("avatar/people.js",590,25),$s26=$site("avatar/people.js",592,26),$s27=$site("avatar/people.js",609,27),$s28=$site("avatar/people.js",614,28),$s29=$site("avatar/people.js",614,29),$s30=$site("avatar/people.js",618,30),$s31=$site("avatar/people.js",619,31),$s32=$site("avatar/people.js",644,32);


import "./somebody.js";
import { body, nobody, roll, moves } from "./art.js";
import * as art from "./art.js";
import { head as HEAD_LODS } from "./sizes.js";
import { BASE } from "./bins.js";
import { dressed, emptyHanded, FACE, FI, FACE_WORN, farTone, inline, madeWorn, SAVI, surely, textOf, unworn } from "./person.js";
import { isText } from "./savi.js";
import { wordAt } from "./words.js";
import { overOf } from "./overskin.js";
import { easedAt } from "./eased.js";
import { bodies } from "../lib/bodies.mjs";
import { worn, specs } from "./wears.js";
import { arrived, known as seen, lost, tableHome, faceSaid, FIRST } from "./made.js";
import { firstMade } from "./firsts.js";
import { cardJob, outfit, readerOf } from "./reader.js";
import { eye as sight, seconds } from "../lib/eye.mjs";
import { LIMBS, TALL } from "./outline.js";
import { turns as swung } from "../lib/rests.mjs";
import { thrownBy } from "./throws.js";
import { dry, whose, glimpsed } from "./who.js";
import { broadAs } from "./builds.js";
import "./next.js";
import { facesOf } from "./faces.js";
import { clearIn } from "./madeof.js";
import { factsOn, storeSays, told as heard } from "./packs.js";
import "./met.js";
import * as sums from "./sums.js";
import { numbers, coatOf } from "./skins.js";
import "./skinned.js";
import "./spins.js";
import { rolledBy } from "./spun.js";

import "./pieced.js";

import { MADE, home as bones } from "../motion/skin.js";
import { shaped } from "../lib/shaped.mjs";
import { sentence } from "../lib/sentence.mjs";
import { lull } from "../lib/lull.mjs";




const BUILT = "Where the game is built this line says which", kindOf = (t) => `thing ${t} (${t.player === undefined ? "a game's own" : t.player === me ? "the player's own" : "another player's"})`, fieldOf = (t, s) => { let k = 0; for (const w of t.avatar.wears) { if (w === s) return `wears[${k}]`; k++; } return "person"; };
const tellsText = (is, t, place, name, words, [one, many, tail, quotes]) => {const $r=$run.rule,$t=$run.thing;try{ const n = room.build ? 0 : words.filter(quotes).length; $run.rule=2;says(is, name, n === 0 ? words : [...words.filter((w) => !quotes(w)), `${n} ${n === 1 ? one : many}. ${BUILT}${tail}`], false, room.build && name ? name : `${kindOf(t)}, its ${place}`);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
const TURNS = "spin: this art draws what turns as it stands", UNREAD = ["of its words is not read as written", "of its words are not read as written", "; the head of lib/avatar/person.js says how one is written", (w) => w !== TURNS], LATE = ["file of what they wear has not come: they stand without it, and wear it when it does", "files of what they wear have not come: they stand without them, and wear them when they do", "", (w) => w[0] === '"'];
const said = new Map(), says = (is, name, words, note = false, of = name) => { if (!note || room.build) for (const w of words) { const [text, on] = typeof w === "string" ? [w] : w, had = said.get(name) ?? said.set(name, new Set()).get(name); if (!had.has(text)) { had.add(text); Promise.reject(sentence(is, new Error(`lib/avatar: the person's text${of && " of " + of}: ${text}`), note, on)); } } };


const eyeHeld = (t, moves) => (t["camera/inside"] === true ? (moves?.[11] >= 1 || moves?.[61] < 0 ? 256 : 0) | (moves?.[15] >= 1 || moves?.[62] < 0 ? 2048 : 0) : 0);
let motion = null, moving = false; const moved = () => { if (!moving) { moving = true; moves().then((m) => { motion = m; $later("motion/soles.js", () => import("../motion/soles.js")); files.nears("motion/soles.js"); }, (e) => { moving = false; Promise.reject(e); }); } }, fits = (t, k = whom(t, laid.get(t))) => { if (k === undefined) owe(asked, t); else { k.hands = rows ?? k.hands; motion.fits(t, k); bodies.apart?.(t, eyeHeld(t, t.avatar.move)); } };


let due = 2, stirred = false, each = false; const wakes = () => bodies.rings?.wake?.(); const dues = () => { due = 2; wakes(); }; const owe = (S, t) => { dues(); S.add(t); }, madeCame = arrived, artCame = art.came ?? [];
for (const l of [madeCame, artCame]) l.push = (...n) => (dues(), [].push.apply(l, n));
const owed = new Set();
const laid = new Map(), asked = new Set(), late = new Map();

const turning = new Map(), anew = (t) => turning.get(t) > 0, relays = (t) => { if (late.has(t)) late.set(t, true); else if (!anew(t)) owe(asked, t); };
let theirs = 0;

let alls = false, olds; const gives = (t, has) => {
  const g = (p) => has.includes(p) && t[p] === undefined;
  if (g("avatar/fx")) t["avatar/fx"] = {};
  if (g("avatar/through")) t["avatar/through"] = {};
  if (g("avatar/sheer")) t["avatar/sheer"] = {};
  if (g("avatar/coat")) t["avatar/coat"] = {};
  if (g("avatar/woven")) t["avatar/woven"] = {};
  if (g("avatar/wovencoat")) t["avatar/wovencoat"] = {};
  if (g("avatar/lookcoat")) t["avatar/lookcoat"] = {};
  if (g("avatar/sheercoat")) t["avatar/sheercoat"] = {};
  if (g("avatar/headcoat")) t["avatar/headcoat"] = {};
  if (g("avatar/turning")) t["avatar/turning"] = alls ? { all: +(art.wholly === true) } : {};
  if (g("avatar/eyearms")) t["avatar/eyearms"] = {};
};
const takes = (t, has) => {
  const g = (p) => !has.includes(p) && t[p] !== undefined;
  if (g("avatar/fx")) $drop(t, "avatar/fx");
  if (g("avatar/through")) $drop(t, "avatar/through");
  if (g("avatar/sheer")) $drop(t, "avatar/sheer");
  if (g("avatar/coat")) $drop(t, "avatar/coat");
  if (g("avatar/woven")) $drop(t, "avatar/woven");
  if (g("avatar/wovencoat")) $drop(t, "avatar/wovencoat");
  if (g("avatar/lookcoat")) $drop(t, "avatar/lookcoat");
  if (g("avatar/sheercoat")) $drop(t, "avatar/sheercoat");
  if (g("avatar/headcoat")) $drop(t, "avatar/headcoat");
  if (g("avatar/turning")) $drop(t, "avatar/turning");
  if (g("avatar/eyearms")) $drop(t, "avatar/eyearms");
};


const holdsOf = (P) => art.holds?.(P) ?? {}, holdsNew = (P, holds = holdsOf(P)) => Object.keys(holds).some((w) => holds[w] !== undefined && P.holds?.[w] === undefined);









const artOf = () => [art.holds, art.words, art.homed, art.none, art.wears, art.unworn, art.warms, art.weaves, art.stirs]; let artAt = null;
const one = (f, x, y) => { try { f(x, y); } catch (e) { if (x?.avatar !== undefined) { owe(failed, x); artAt ??= artOf(); } Promise.reject(e); } };
const retries = () => { for (const t of failed) { owe(unread, t); if (t.avatar?.drawn) owe(asked, t); } failed.clear(); };
const told = new Map(), untold = (t, w = told.get(t)) => { if (w !== undefined) told.set(t, [null, w[1]]); }, asking = new Map(), flights = new Map(), again = new Map(), after = new Set(), failed = new Set(), unread = new Set(), read = new Map(); let readBy, reader = null, nth = 0, rest = 0, resting = false, began = false, fell = false, here = false, handless = true, beforehand = null, rows; const handed = (is) => { if (is === null) { handless = true; return; } rows = is.hands; for (const [t, text] of laid) if (text && moves) { owe(owed, t); break; } }, ends = () => { reader?.terminate(); reader = null; if (readBy === undefined) read.clear(); }, lets = () => { if ((fell || flights.size === 0) && reader !== null && !resting) { resting = true; rest = setTimeout(() => { resting = false; if (fell && flights.size !== 0) startsReader(); else ends(); }, lull()); } };

const person = (is) => (is.P && is.who ? { drawn: is.drawn, headed: is.headed ?? "", bodied: is.bodied ?? "", P: is.P, who: is.who, rests: is.rests, key: is.key, moves: is.moves, hang: is.hang, hands: is.hands, hues: is.hues, spins: is.spins ?? 0 } : null);
  
function begins(is) {const $r=$run.rule,$t=$run.thing;try{ for (const [t, text] of laid) if (text) relays(t); for (const t of $havingAt($s0, "avatar")) {let $g0=$run.rule=$runs($run.thing=t);if (t.avatar.drawn === "") owe(unread, t);;};$run.rule=$r;$run.thing=$t; on("end", () => {const $r=$run.rule,$t=$run.thing;try{ clearTimeout(rest); resting = false; ends(); stopWaiting(); read.clear(); for (const t of $havingAt($s1, "avatar")) {let $g1=$run.rule=$runs($run.thing=t);if (stale(t) || landing.has(t)) { waited(t); owe(unread, t); };};$run.rule=$r;$run.thing=$t; const all = [...flights.values()]; flights.clear(); for (const f of all) f.hears(null); seen.clear(); told.clear(); asking.clear(); again.clear(); }finally{$run.rule=$r;$run.thing=$t}}); return is; }finally{$run.rule=$r;$run.thing=$t}}
const how = begins(body(), person);


const blank = canvas.getContext === undefined; $run.rule=2;if (!blank) { if (moves) moved(); $later("avatar/pass.js", () => import("./pass.js")); files.nears("avatar/pass.js"); }


const EYE = new Float64Array(7), PLACE = new Float64Array(4); let most = 2, busy = 0, back = 0;
const offOf = (t, sees) => (t === null ? -2 : t.player === me ? -1 : sees && worldPosition(t, PLACE) && PLACE[0] === EYE[0] ? (PLACE[1] - EYE[1]) ** 2 + (PLACE[2] - EYE[2]) ** 2 + (PLACE[3] - EYE[3]) ** 2 : 1e30);
const wait = []; let next = 0, ranked = false;
const hands = () => {
  if (reader === null || fell || busy >= most) return;
  if (!ranked) { ranked = true; wait.length = next = 0; for (const f of flights.values()) if (!f.out) wait.push(f); if (wait.length > 1) { const sees = mainCamera !== null && worldPosition(mainCamera, EYE); for (const f of wait) f.off = f.job.hands ? Infinity : offOf(f.t, sees); wait.sort((a, b) => a.off - b.off); } }
  for (; next < wait.length && busy < most; next++) { const f = wait[next]; f.out = true; try { reader.postMessage(f.job); busy++; } catch (e) { flights.delete(f.job.n); Promise.reject(e); one(f.hears, null); } }
};
const tells = () => { busy = 0; ranked = false; for (const f of flights.values()) f.out = false; hands(); };
const answered = (e) => { const d = e.data, f = flights.get(d.n); if (d.began) { const fresh = began || fell; began = true; fell = false; if (d.by === undefined || d.by !== readBy) { read.clear(); if (readBy !== undefined) for (const t of told.keys()) { untold(t); owe(unread, t); } readBy = d.by; } if (fresh) tells(); retries(); return lets(); } if (d.n === 0) { if (beforehand !== null) read.set(beforehand, d); beforehand = null; return; } if (busy > 0) busy--; back++; dues(); const is = f?.reads ? person(d.is ?? d) : d.is; if (f === undefined || (f.reads && is === null && !d.threw)) return hands(); flights.delete(d.n); if (f.key && is) { if (read.size > 63) read.clear(); read.set(f.key, d); }  for (const w in d.store) { storeSays(w, d.store[w]); if (d.store[w] === null && art.tables) bids(w); } try { f.hears(is, d.said); } catch (e) { const { t } = f; if (t !== null) { asking.delete(t); again.delete(t); untold(t); owe(after.delete(t) ? unread : failed, t); } Promise.reject(e); } hands(); lets(); };





let firstCard, awaitingCard;
const stopWaiting = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (awaitingCard) { destroy(awaitingCard); awaitingCard = undefined; };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
const prepared = (k) => { firstCard = undefined; if (k && art.words) { waitsFor(null, k.drawn, k.P, true, { k }); comesTo(null, nexts.get(null)); } };


let early, asCard; const letsEarly = () => { if (early) { destroy(early); early = undefined; } }, asksEarly = (k) => {
  letsEarly(); asCard = k; $later("avatar/nextbody.js", () => import("./nextbody.js")); const t = { avatar: { home: true, lies: 0 } }, a = t.avatar; art.wears?.(t, k.P, false); art.unworn?.(t); Object.assign(a, namesOn(k, k.drawn)); factsIn(a, k.P, a.headed === k.drawn);
  const is = early = $spawnAt($s2, { "avatar/nextbody": { home: true, bodied: a.bodied, lies: 0, l0: a.l0, l1: a.l1, l2: a.l2, facts: a.facts } });
  
  if (art.head) $later("avatar/nexthead.js", () => import("./nexthead.js")).then(() => { if (early !== is) return; if (![...$havingAt($s3, "avatar/nextbody")].includes(is)) { early = undefined; return; } faceSaid.of?.(t, k.drawn, k.P); if (a.cells !== undefined) is["avatar/nexthead"] = { home: true, headed: a.headed, cells: a.cells, factsHead: a.factsHead }; });
};


const inPicture = (t) => {
  if (!worldPosition(t, PLACE)) return false;
  if (PLACE[0] === sight.space) return sight.space !== 0;
  for (const view of seconds) if (view.space === PLACE[0]) return true;
  return false;
};
const dressing = () => {
  let n = unread.size;
  if (firsts.size) for (const t of firsts.keys()) if (inPicture(t)) n++;
  if (robes.size) for (const t of robes) if (!firsts.has(t) && inPicture(t)) n++;
  return n;
};
const keyOf = (job) => JSON.stringify({ ...job, own: 0 }) + job.own;
const asksOf = (job, hears, t = null) => {
  job.heads = !!art.heads; const key = !job.place && !job.held && !job.hands && keyOf(job), was = key && read.get(key); job.how = how; job.n = ++nth;
  
  const take = (k, said) => { const holds = k?.P ? holdsOf(k.P) : {}; if (k?.P && holdsNew(k.P, holds)) return void asksOf({ ...job, holds: { ...job.holds, ...holds }, n: 0 }, hears, t); hears(k, said); };
  
  
  if (key && firstCard?.key === key) { firstCard.t = t; firstCard.hears = take; firstCard = undefined; return; }
  const f = { job, t, key, off: 0, out: !!was, reads: !!key, hears: take };
  if (hears === prepared) firstCard = f;
  dues(); ranked = false; flights.set(nth, f);
  if (was) { busy++; answered({ data: { ...was, n: job.n } }); if (reader !== null && !fell) return; }
  if (resting) clearTimeout(rest); resting = false;
  const mine = t?.["avatar/changing"] !== undefined; if (reader !== null && !fell && (here || !mine)) { if (t === null) hands(); return; }
  here = mine; startsReader();
};
function startsReader() {
  ends(); began = fell = false; const [is, had, job] = readerOf(here); reader = is; reader.onmessage = answered; reader.onerror = (e) => { if (!began) { fell = true; if (!e.lineno) e.preventDefault(); lets(); } };
  
  beforehand = job !== null && !art.heads && JSON.stringify(how) === "{}" ? keyOf({ ...job, heads: false }) : null; for (const e of had) answered(e); tells(); if (handless) { handless = false; asksOf({ hands: true }, handed); }
}

const turnsFor = (k, shut) => (k.spins ?? 0) !== 0 || !shut && k.P.marks.some((m) => m.eye);
let rowed = null; const whom = (t, text) => seen.get(t)?.find((k) => k.drawn === text), stood = (t) => { if (rowed !== FACE) rows1(); const a = t.avatar; for (const k of seen.get(t) ?? NONE) if (a.drawn === k.drawn) return k; }, readAs = (t) => t.avatar !== undefined && laid.get(t) ? stood(t) : undefined, forgets = (t, drawn) => (seen.get(t) ?? []).filter((o) => o.drawn !== drawn && (t.avatar.drawn === o.drawn || o.drawn === nexts.get(t)?.drawn || o.drawn === behind.get(t) || o.drawn === landing.get(t))), keeps = (t, k) => seen.set(t, [k, ...forgets(t, k.drawn)]);;$run.rule=3;
on("end", () => { for (const asks of ways.values()) destroy(asks); ways.clear(); comes.clear(); waited(null); letsEarly(); });



const ways = new Map(), lines = new Map(), ran = new Set(), waits = new Set(), comes = new Map();
const WAYS = {
  "avatar/fx": [() => $later("avatar/fx.js", () => import("./fx.js")).then((m) => () => m.pipeline), () => $spawnAt($s4, { "avatar/fx": {} })], "avatar/through": [() => $later("avatar/through.js", () => import("./through.js")).then((m) => () => m.pipeline), () => $spawnAt($s5, { "avatar/through": {} })], "avatar/sheer": [() => $later("avatar/sheer.js", () => import("./sheer.js")).then((m) => () => m.pipeline), () => $spawnAt($s6, { "avatar/sheer": {} })],
  "avatar/coat": [() => $later("avatar/coat.js", () => import("./coat.js")).then((m) => () => m.pipeline), () => $spawnAt($s7, { "avatar/coat": {} })], "avatar/woven": [() => $later("avatar/woven.js", () => import("./woven.js")).then((m) => ((olds = !m.lone), () => m.pipeline)), () => $spawnAt($s8, { "avatar/woven": {} })], "avatar/headcoat": [() => $later("avatar/headcoat.js", () => import("./headcoat.js")).then((m) => () => m.pipeline), () => $spawnAt($s9, { "avatar/headcoat": {} })],
  "avatar/wovencoat": [() => $later("avatar/wovencoat.js", () => import("./wovencoat.js")).then((m) => () => m.pipeline), () => $spawnAt($s10, { "avatar/wovencoat": {} })], "avatar/lookcoat": [() => $later("avatar/lookcoat.js", () => import("./lookcoat.js")).then((m) => () => m.pipeline), () => $spawnAt($s11, { "avatar/lookcoat": {} })], "avatar/sheercoat": [() => $later("avatar/sheercoat.js", () => import("./sheercoat.js")).then((m) => () => m.pipeline), () => $spawnAt($s12, { "avatar/sheercoat": {} })],
  "avatar/turning": [() => $later("avatar/turning.js", () => import("./turning.js")).then((m) => ((alls = !!m.schema?.all), () => m.pipeline)), () => $spawnAt($s13, { "avatar/turning": {} })],
  "avatar/eyearms": [() => $later("avatar/eyearms.js", () => import("./eyearms.js")).then((m) => () => m.pipeline), () => $spawnAt($s14, { "avatar/eyearms": {} })],
}, halted = new Set();

const piped = (its, again) => { try { const p = its(); return p.ran ? true : !again && $within("whole" , p) ? p.whole : null; } catch { return null; } };



const runs = (t, part, stood) => {const $r=$run.rule,$t=$run.thing;try{ if (halted.has(part)) return false; if (blank) ran.add(part); $run.rule=2;if (ran.has(part) && (stood || !lines.has(part) || piped(lines.get(part), true) === true)) return true; waits.add(t); if (!ways.has(part)) { ways.set(part, WAYS[part][1]()); WAYS[part][0]().then((its) => {const $r=$run.rule,$t=$run.thing;try{ dues(); lines.set(part, its); $run.rule=2;piped(its, ran.has(part)) === true ? ready(part) : comes.set(part, its);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}, (e) => {const $r=$run.rule,$t=$run.thing;try{ const asks = ways.get(part); $run.rule=2;ways.delete(part); if (asks !== undefined) destroy(asks); Promise.reject(e);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}); } return stood; }finally{$run.rule=$r;$run.thing=$t}};
const ready = (part) => { const asks = ways.get(part); if (asks === undefined) return; ways.delete(part); ran.add(part); destroy(asks); const all = new Set([...waits, ...soon]); waits.clear(); for (const t of all) relies(t); };

const lain = (a, v, p = v % 4) => { if (a.lies !== v) a.lies = v; if (a.paint !== p) a.paint = p; };
const relies = (t) => { if (late.has(t)) return void waits.add(soon.add(t) && t); const k = readAs(t); if (k !== undefined) { const was = t.avatar.lies; coats(t, k); if (t.avatar.lies !== was && draws) turns(t, anew(t)); } };

const landing = new Map(), everDrawn = new Set(), stands = new Map();
const PARTS = Object.keys(WAYS), lacks = (t, k) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  parted(t, k).has.filter((part) => t[part] === undefined);}finally{$run.rule=$r;$run.thing=$t}};

const ART = 1 << PARTS.length, bitsOf = (t) => { let b = t["avatar/art"] !== undefined ? ART : 0; for (let i = 0; i < PARTS.length; i++) if (ran.has(PARTS[i]) && t[PARTS[i]] !== undefined) b |= 1 << i; return b; };
















const firstWorn = [], ownAt = [page.elapsed, null, null, null, null], comes1 = (t, k) => { if (t?.player === me) ownAt[k] ??= page.elapsed; }, standing = (hid) => {const $r=$run.rule,$t=$run.thing;try{
  const now = page.elapsed; let first = now, up = 0, n = 0, who = null, since = now, near = Infinity; const fov = mainCamera?.camera, on = plain.size !== 0 && fov >= 0 && worldPosition(mainCamera, EYE), [space, x0, y0, z0, turn, tilt] = EYE, ct = Math.cos(turn), st = Math.sin(turn), cp = Math.cos(tilt), sp = Math.sin(tilt), half = fov > 0 ? Math.tan(fov / 2) : (mainCamera?.size?.y ?? 0) / 2;
  for (const [t, at] of plain) {$run.rule=$r; if (t["avatar/stead"] !== true) continue; up++; first = Math.min(first, at); $run.rule=2;if (!on || t["camera/inside"] || hid?.(t) || !worldPosition(t, PLACE) || PLACE[0] !== space) continue; const x = PLACE[1] - x0, y = PLACE[2] - y0, z = PLACE[3] - z0, flat = -x * st - z * ct, ahead = flat * cp + y * sp, far = (fov > 0 ? ahead : 1) * half, s = (t.size?.y ?? 0) / 2; if (ahead > 0 && Math.abs(x * ct - z * st) < (far * canvas.width) / canvas.height + s && Math.abs(y * cp - flat * sp) < far + s) { n++; if (who === null || at < since) { since = at; who = t; } near = Math.min(near, ahead); };$run.rule=$r; };$run.rule=$r;
  let stiff = 0, still = 0, drawn = now; for (const [t, at] of bodied) { const is = t.avatar && t["avatar/stead"] !== true && !hid?.(t) && bodies.unposed?.(t); if (is) { stiff++; still += is - 1; drawn = Math.min(drawn, at); } }
  return [up, now - first, n, now - since, n ? near : 0, stiff, now - drawn, still, firstWorn[0], firstWorn[1], who ? +(who.player === me) + 2 * !!who.avatar?.home + 4 * bodied.has(who) + 8 * crowned.has(who) + 16 * far.has(who) + 32 * stale(who) + 64 * firsts.has(who) + 128 * isDrawn(who, "avatar/art") + 256 * everDrawn.has(who) : undefined, ...ownAt];
}finally{$run.rule=$r;$run.thing=$t}};




const whole = art.head === true && art.whole === true, crowned = Object.assign(new Map(), { add: (t) => (draws1(t, crownOf(t)), crowned.set(t, crownOf(t))) }), drawnAs = new Map(), ended = new Set(), draws1 = (t, part) => (ended.forEach((w) => w.avatar === undefined && drawnAs.delete(w)), ended.clear(), comes1(t, part.startsWith("avatar/head") ? 4 : 3), drawnAs.get(t) ?? drawnAs.set(t, new Set()).get(t)).add(part), isDrawn = (t, part) => drawnAs.get(t)?.has(part) === true, trunks = new Set(), recast = new Set(), crownOf = (t) => (t.avatar.paint ? "avatar/headcoat" : "avatar/head"), headOf = (t) => parts(t).find((p) => p.property === crownOf(t))?.mesh;


const held = new Map(), stale = (t) => { const is = laid.get(t); return asking.has(t) || nexts.has(t) || behind.has(t) || (!!is && is !== t.avatar.drawn); }, bodyOf = (t) => laid.get(t) || t.avatar.drawn, selfs = (t) => bodyOf(t) === asCard?.drawn && told.get(t)?.[0] === "", comesOut = (t) => { const was = held.get(t); if (t.avatar === undefined || !stale(t) || selfs(t) || (was !== undefined && was !== bodyOf(t))) return leaves(t); trunks.delete(t); if (was === undefined) { held.set(t, bodyOf(t)); wakes(); } };
const asksHead = (t) => {const $r=$run.rule,$t=$run.thing;try{ const its = headOf(t); if (typeof its !== "function") return comesOut(t); $run.rule=2;const was = homes(t);;$run.rule=$r; gpu.mesh(its, t).then((n) => {const $r=$run.rule,$t=$run.thing;try{ if (t.avatar === undefined || (n !== 0 && !isDrawn(t, crownOf(t))) || !trunks.has(t) || recast.has(t)) return; $run.rule=2;if ((!was && homes(t)) || headOf(t) !== its) asksHead(t); else comesOut(t);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}, () => comesOut(t)); }finally{$run.rule=$r;$run.thing=$t}};




const FAR = 32, far = new Map(), eyed = () => { const fov = mainCamera?.camera; return fov >= 0 && worldPosition(mainCamera, EYE) ? (fov > 0 ? 2 * Math.tan(fov / 2) : -(mainCamera.size?.y ?? 1)) : 0; };



const LAID = Array(93).fill(0), LA = [0, 0, 0], LB = [0, 0, 0];
bodies.limbed = (t, at) => {
  const n = t["avatar/stead"] && t["avatar/glimpse"]?.n; if (!n) return; const tall = n[22] / TALL, L = LAID, a = LA, b = LB;
  for (let i = 0; i < LIMBS.length; i++) {
    const [bone, of, x, y] = LIMBS[i], q = at(bone), o = 23 + 7 * i;
    for (let k = 0; k < 4; k++) L[o + k] = q[k] || 0;
    a[0] = b[0] = x * n[21] * tall; a[1] = b[1] = y * tall; a[2] = b[2] = 0;
    if (of >= 0) swung(L, 23 + 7 * of, a, 0, b, 0);
    swung(L, o, a, 0, a, 0); for (let k = 0; k < 3; k++) L[o + 4 + k] = b[k] - a[k] + L[27 + 7 * of + k];
  }
  const was = t["avatar/outline"]?.n; let same = was?.length === 93; for (let j = 0; same && j < 93; j++) same = Math.fround(L[j]) === was[j];
  if (!same) t["avatar/outline"] = { n: L.slice() };
};
bodies.rough = (t) => (t["avatar/stead"] ? 2 : +far.has(t));
const tooNear = (most) => { const L = [...new Set(art.lods)].filter((n) => n >= most && n < 1e9).sort((a, b) => a - b); return (most > Math.min(...art.lods) && L[2]) || L[1] || Infinity; };
const looms = (t, lens) => { const from = far.get(t); if (from === undefined || lens === 0 || t["camera/inside"] || t["motion/body"]?.stood > 0 || !worldPosition(t, PLACE)) return false; if (PLACE[0] !== EYE[0]) return true; const px = ((t.size?.y ?? 1) * canvas.height) / Math.abs(lens); return px > from * (lens < 0 ? 1 : Math.hypot(PLACE[1] - EYE[1], PLACE[2] - EYE[2], PLACE[3] - EYE[3])); };

const asRead = (t) => { const text = bodyOf(t), P = whom(t, text)?.P; return P?.told ? JSON.stringify({ ...P.raw, wear: P.told.map((a, i) => ({ tone: farTone(P, P.wear[i]), hem: wordAt(madeWorn(P, i))?.low, ...a })) }) : text; };
const rises = (t) => { glimpsed(t, asRead(t), broad); t["avatar/stead"] = true; plain.set(t, page.elapsed); };

const nears = (t, lens = eyed()) => {const $r=$run.rule,$t=$run.thing;try{ const is = looms(t, lens), on = t["avatar/stead"]; $run.rule=2;if (is && on === false && !plain.has(t)) rises(t); else if (!is && on === true && bodied.has(t) && t.avatar?.home) goes(t);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
const BODIES = ["avatar/coat", "avatar/woven", "avatar/wovencoat", "avatar/lookcoat"];


const isHead = (part) => part === "avatar/head" || part === "avatar/headcoat";
const falls = (t, part) => {const $r=$run.rule,$t=$run.thing;try{
  const crown = isHead(part);
  if (part in WAYS && !halted.has(part)) { halted.add(part); ran.delete(part); for (const u of $havingAt($s15, part)) {let $g2=$run.rule=$runs($run.thing=u);if (u.avatar !== undefined) one(relies, u);;};$run.rule=$r;$run.thing=$t; }
  if (t.avatar === undefined || (part === "avatar/turning" && !t[part]?.all)) return;
  drawnAs.get(t)?.delete(part);
  if (crown) { crowned.delete(t); if (bodied.has(t)) trunks.add(t); } else { bodied.delete(t); trunks.delete(t); }
  held.delete(t); if (t["avatar/stead"] === false) rises(t);
}finally{$run.rule=$r;$run.thing=$t}};

const plain = new Map(),  onCards = art.stead === "avatar/seat"; const figures = !blank && (art.stead === true || onCards); const broad = broadAs(body()), drops = (t) => { plain.delete(t); held.delete(t); trunks.delete(t); recast.delete(t); }, leaves = (t) => {
  if (!firstWorn.length && t.player === me && t.avatar?.home && bodied.has(t)) { const at = plain.get(t); if (at !== undefined) firstWorn.push(at, page.elapsed - at); }
  drops(t); if (t["avatar/stead"]) t["avatar/stead"] = false; bodies.smooths?.(t); },  seated = (t) => !onCards || t["avatar/seat"] > 0,  bodied = new Map(), bodies1 = (t) => bodied.has(t) || bodied.set(t, page.elapsed), goes = (t) => {const $r=$run.rule,$t=$run.thing;try{ if (!seated(t)) bodies1(t); else if (!whole || t["avatar/stead"] !== true) leaves(t); else {$run.rule=2;if (looms(t, eyed())) return; else if (crowned.has(t) || far.has(t)) comesOut(t); else if (!trunks.has(t)) { trunks.add(t); asksHead(t); };$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}}, drawnOwn = (t, lod, part) => {const $r=$run.rule,$t=$run.thing;try{ draws1(t, part); bodies1(t);  if (!t.avatar) return letGo(t); const most = whole && !onCards && lod > 0 ? art.lods?.[lod - 1] : undefined; if (most <= FAR) { far.set(t, tooNear(most)); if (t.avatar.home && t["avatar/stead"] === true) glimpsed(t, asRead(t), broad); near?.wake?.(); nears(t); } else if (far.delete(t)) bodies.smooths?.(t); if (t.avatar.home) {$run.rule=2;goes(t);;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}},  steads = (t, text, list, worn, grips, dries) => {const $r=$run.rule,$t=$run.thing;try{ if (!figures || ((!whole || t["avatar/stead"] !== true) && (t.avatar.drawn !== "" || (bodied.has(t) && everDrawn.has(t))))) return; $run.rule=2;const look = list ? dressed(text, list, worn, grips, dries) : text; glimpsed(t, look, broad); if (t["avatar/stead"] === false) t["avatar/stead"] = true; if (t["avatar/stead"] === true && !plain.has(t)) plain.set(t, page.elapsed);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
$run.rule=2;if (figures) { for (const part of ["avatar/art", ...BODIES, "avatar/turning"]) on("drawn", (mesh, of, lod) => {const $r=$run.rule,$t=$run.thing;try{ if (lod < 0) {$run.rule=2;falls(of, part);;$run.rule=$r;} else {$run.rule=2;if (part !== "avatar/turning" || of["avatar/turning"]?.all) drawnOwn(of, lod, part);;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}}, part); if (whole) for (const part of ["avatar/head", "avatar/headcoat"]) on("drawn", (mesh, of, lod) => {const $r=$run.rule,$t=$run.thing;try{ if (lod < 0) {$run.rule=2;return falls(of, part);} $run.rule=2;draws1(of, part); crowned.set(of, part); if (trunks.has(of)) comesOut(of);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}, part); page.counts?.("standins", standing); } else if (!blank) {for (const t of $havingAt($s16, "avatar")) {$run.thing=t;leaves(t);;};$run.thing=null;}
const dirty = new Set(), drawnOnce = (t) => { if (!everDrawn.has(t)) { everDrawn.add(t); owe(dirty, t); ahead = false; } };


const firsts = new Map(), parting = new Set(), asksFirst = (t, part = "avatar/art") => {const $r=$run.rule,$t=$run.thing;try{ if ((everDrawn.has(t) && t["avatar/stead"] !== true) || firsts.has(t)) return; $run.rule=2;const was = homes(t); if (!firstMade(firsts, t, part, (n, art1) => {const $r=$run.rule,$t=$run.thing;try{ if (t.avatar === undefined) return; if (n !== 0) { comes1(t, 2); $run.rule=2;if (t.player === me) letsEarly();;$run.rule=$r; } $run.rule=2;if (n === 0 && art1.third === true && homes(t)) { if (!was) return asksFirst(t, part); if (part === "avatar/art") return owe(parting, t); leaves(t); } else if (art1.third !== true) goes(t); else if (n !== 0 && isDrawn(t, part)) { bodies1(t); goes(t); } drawnOnce(t);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}})) { goes(t); drawnOnce(t); };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
const drawnBy = (t) => {const $r=$run.rule,$t=$run.thing;try{ const by = t["avatar/turning"]?.all ? "avatar/turning" : t.avatar.lies % 16 !== 0 && (BODIES.find((p) => t[p] !== undefined) ?? landing.has(t)); if (by === true) return dues(); parting.delete(t); if (by) asksFirst(t, by); else {$run.rule=2;goes(t);;$run.rule=$r;} drawnOnce(t); }finally{$run.rule=$r;$run.thing=$t}};
const watch = (t) => { if (t.avatar === undefined || !laid.get(t)) return; const b = bitsOf(t), s = stands.get(t); if (s !== b && (everDrawn.has(t) || (s & ~b) !== 0 || (b & ~s & ART) !== 0)) one(relies, t); };;$run.rule=3;

on("kind", watch);
const lands = () => {const $r=$run.rule,$t=$run.thing;try{ for (const [t, text] of landing) {$run.rule=$r; if (t.avatar === undefined) { landing.delete(t); continue; } const k = whom(t, text); if (k === undefined) continue; $run.rule=2;const need = lacks(t, k); if (need.length !== 0) { if (t.avatar.drawn === text) one(relies, t); else gives(t, need); continue; } landing.delete(t); if (t.avatar.drawn === text) one(relies, t); else { one(changes, t, text); one(shows, t); };$run.rule=$r; };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};


const strips = (t) => { takes(t, []); if (t["avatar/skinned"] !== undefined) $drop(t, "avatar/skinned"); }, undressed = new Set(), letGo = (t) => { bodied.delete(t); crowned.delete(t); far.delete(t); };

const sheds = (t) => { made(t, null); art.unworn?.(t); stirred = true; owe(undressed, t); for (const of of [shaped.hues, late, turning, behind, landing, people]) of.delete(t); };
const bares = (t) => {
  sheds(t); laid.set(t, ""); needs.set(t, 0); heads(t); lain(t.avatar, 0);
  shaped.hued++; motion?.unfits(t); owed.delete(t);
  
  everDrawn.delete(t); firsts.delete(t); letGo(t); drawnAs.delete(t);
};





const parted = (t, k, only = false) => {const $r=$run.rule,$t=$run.thing;try{
  const asks = (part, stood = t[part] !== undefined) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  t["avatar/art"] !== undefined && (only ? stood && ran.has(part) : runs(t, part, stood));}finally{$run.rule=$r;$run.thing=$t}}, { P, who } = k, n = (k.skin ??= numbers(P, who) ?? 0), kind = n ? coatOf(P) : 0, look = kind & 2 && !worn(P), weave = !!(art.weaves?.(P) || (art.dyes && (kind === 4 || look))), clear = art.clear && clearIn(P), off = !!art.head && (kind & 3) === 1 && worn(P)?.own < 0 && !P.skin.over.some((o) => o.onto | o.bits & 1835011), headed = (kind & 3) !== 0 && !!art.head && !!worn(P, art.lacks) && !off, wc = t["avatar/wovencoat"] !== undefined, has = [];
  
  const bare = headed && (weave ? !olds > (only && wc) : kind < 4) && !clear && !turnsFor(k) && !P.skin.over.some((o) => o.onto | o.bits & ~262145) && worn(P)?.own < 0 && art.bares?.(P) > 1;
  
  $run.rule=2;const head = headed && asks("avatar/headcoat"), both = !bare && (weave && art.dyes ? kind & 3 : kind) !== 0 && (weave || !!art.coat), clad = both ? (look ? "avatar/lookcoat" : "avatar/wovencoat") : "avatar/woven", cloth = weave && asks(clad), veil = clear && (both ? asks("avatar/sheercoat") : weave ? asks("avatar/sheer") : asks("avatar/through")), paint = both && !weave && asks("avatar/coat"),  spins = !!art.turns && turnsFor(k, art.lids && (both || (weave && (art.hides & 2))) && !P.skin.over.some((o) => o.onto)), spin = spins && asks("avatar/turning");
  
  const whole = (!clear || veil) && head === headed && spin === spins, wove = cloth && whole, coated = paint && whole, seen = clear && (weave ? wove : both ? coated : veil), by = wove ? (both ? kind : kind & 3) + 8 : coated || (bare > weave && whole) || (!weave && !art.coat) ? kind : 0;
  
  if (P.also.some((x) => x.over || (x.fx && x.fx !== "gel")) && asks("avatar/fx")) has.push("avatar/fx");
  if (spin) has.push("avatar/turning");
  
  if (art.painted && bodies.fade?.(t) !== 1 && eyeHeld(t, k.moves) !== 0 && asks("avatar/eyearms")) has.push("avatar/eyearms");
  if (seen) has.push(both ? "avatar/sheercoat" : weave ? "avatar/sheer" : "avatar/through");
  if (wove) has.push(clad); else if (coated) has.push("avatar/coat");
  if (headed && by & 3) has.push("avatar/headcoat");
  
  return { n, coat: by + (clear && !seen ? 16 : 0), has, off };
}finally{$run.rule=$r;$run.thing=$t}};

const spinning = new Map(), AT9 = [0, 0, 0, 0, 0, 0, 0];
const rolls = () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s17, 0, "at", "avatar")) {let $g4=$run.rule=$runs($run.thing=t);
    const T = spinning.get(t), is = T && t["avatar/spins"]; if (is === undefined || t.avatar === undefined || !worldPosition(t, AT9)) { if (T && t.avatar === undefined) spinning.delete(t); continue; }
    const x = AT9[1], z = AT9[3], yaw = t.rotation?.y ?? 0, dx = x - T.x, dz = z - T.z; T.x = x; T.z = z; const meters = -dx * Math.sin(yaw) - dz * Math.cos(yaw);  if (!meters) continue;
    for (let i = 0; i < T.s.rolls.length; i++) if (T.s.rolls[i][0] !== 0) is.a[i] = (is.a[i] + rolledBy(T.s.rolls[i], meters, Math.max(t.size.y, 0.01))) % 6.283185307179586;
  };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}};


const knows = (t, P) => { const f = headsOf(P), two = f ?? [-1, -1]; needs.set(t, specs(P) + 1 + 16 * (two[0] + 1) + 4096 * (two[1] + 1)); people.set(t, P); heads(t); made(t, P, f); return f; };

let wore = null;
const wears9 = (t, P, laying) => { wore = art.wears ? art.wears(t, P, !t.avatar.home) : null; const f = laying || !wore ? undefined : t.avatar.face; if (f && wore.some((v, j) => f[FACE_WORN + j] !== v)) {  const g = Float32Array.from(FACE, (_, i) => f[i] ?? 0); wore.forEach((v, j) => { g[FACE_WORN + j] = v; }); t.avatar.face = g; } };

const faced = (t, { P, who }) => { t.avatar.face = Float32Array.from(FACE, (_, i) => (i < FI.headX ? (wore && i >= FACE_WORN && i < FACE_WORN + 4 ? wore[i - FACE_WORN] : i === FI.over ? overOf(P, who.glance?.worn) : who.face[i]) : i < FI.headS ? who.headC[i - FI.headX] : i === FI.headS ? who.headS : i === FI.bloom ? +surely(P) : easedAt(P, who.sk)[i - FI.elbow])); };
const coats = (t, k, first) => {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const all = parted(t, k), own = hasAuthority(t), coat = first && own && !as(k.drawn) && all.has.every((part) => ran.has(part)) ? all.coat : parted(t, k, true).coat; stands.set(t, bitsOf(t));
  if (!own || coat === all.coat) soon.delete(t); else { soon.add(t); if (first) { late.set(t, false); waits.add(t); gpu.readBuffer(bones, 0, 4).then(() =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  late.delete(t) && turned(t, false);}finally{$run.rule=$r;$run.thing=$t}}); } }
  const given = all.has.some((part) => t[part] === undefined); gives(t, all.has); lain(t.avatar, coat, all.off ? 0 : coat % 4);;$run.rule=$r;
  
  { const its = t["avatar/turning"], whole = +(art.wholly === true && ran.has("avatar/turning") && !(coat % 16 !== 0 && coat % 16 < 4 && t["avatar/coat"] === undefined) && (coat % 16 === 0 || all.has.includes("avatar/turning"))); $run.rule=2;if (its !== undefined && (alls || its.all) && its.all !== whole) its.all = whole;;$run.rule=$r; }
  
  
  $run.rule=2;if (first && own && coat === all.coat && all.has.length !== 0) { landing.set(t, k.drawn); dues(); } else if (given && !own) owe(dirty, t);;$run.rule=$r;
  
  if (k.skin && t["avatar/skinned"] === undefined) t["avatar/skinned"] = { n: Array.from(k.skin) };
  {  const s = k.spins ?? 0, had = t["avatar/spins"], some = s !== 0 && s.rolls.some((v) => v[0] !== 0); if (!some) spinning.delete(t); else if (spinning.get(t)?.s !== s) spinning.set(t, { s, x: NaN, z: NaN }); if (s === 0) { if (had) $drop(t, "avatar/spins"); } else { const r = Array.from({ length: 8 }, (_, i) => s.rolls[i]?.[1] ?? 0); if (!had) t["avatar/spins"] = { n: Array.from(s.n), a: new Array(8).fill(0), r }; else if (had.n) { had.n = s.n; had.r = r; } } }
}finally{$run.rule=$r;$run.thing=$t}};
const makes = (t, k, first, laying) => {
  coats(t, k, first); const f = knows(t, k.P); wears9(t, k.P, laying); stirred = true; wakes(); faceSaid.of?.(t, k.drawn, k.P, f, f);
};
const lays = (t) => {const $r=$run.rule,$t=$run.thing;try{
  
  const a = t.avatar; if (a.drawn === "") { owe(unread, t); return laid.get(t) ? bares(t) : laid.set(t, ""); }
  const k = stood(t); if (k === undefined) { const text = a.drawn; if (again.get(t) !== text) { again.set(t, text); asksOf({ drawn: text, grips: given.get(t)?.grips, beside: true }, (k) => { again.delete(t); if (k === null) owe(failed, t); else if (t.avatar?.drawn === text) { keeps(t, k); owe(asked, t); } }, t); } return; }
  const first = !everDrawn.has(t) && !firsts.has(t); laid.set(t, k.drawn);
  $run.rule=2;if (!blank) {
    asksFirst(t); makes(t, k, first, true);
    faced(t, k);
    
    shaped.hues.set(t, k.hues);
    shaped.hued++;
  }
  
  
  
  else coats(t, k, first);;$run.rule=$r;
  { const s = t["avatar/skinned"], n = k.skin; if (s && !n) $drop(t, "avatar/skinned"); else if (s?.n) s.n = n; }
  if (motion !== null && bodies.rig) return fits(t, k);
  
  if (!moves) { if (t.motion.body.seat !== MADE) t.motion.body.seat = MADE; return; }
  moved(); owe(owed, t);
}finally{$run.rule=$r;$run.thing=$t}};





const behind = new Map(), soon = new Set(), as = (text) => { for (const o of soon) if (laid.get(o) === text) return true; }; let draws = false, turnN = 0;
const turns = (t, lay = true) => { const n = lay ? ++turnN : -++turnN; turning.set(t, n); gpu.readBuffer(bones, 0, 4).then(() => { if (turning.get(t) === n && !late.has(t)) turned(t, lay); }); };
const turned = (t, lay) => {const $r=$run.rule,$t=$run.thing;try{ turning.delete(t); if (t.avatar === undefined) return; if (lay) lays(t); const text = behind.get(t); if (text !== undefined && whom(t, text) !== undefined) { $run.rule=2;changes(t, text);;$run.rule=$r; shows(t); } else if (lay && hasAuthority(t) && !late.has(t) && !turning.has(t)) { const k = stood(t); if (k !== undefined) { $run.rule=2;takes(t, [...parted(t, k).has, ...parted(t, k, true).has]); stands.set(t, bitsOf(t));;$run.rule=$r; } } if (waits.delete(t)) { soon.add(t); gpu.readBuffer(bones, 0, 4).then(() => relies(t)); } }finally{$run.rule=$r;$run.thing=$t}};

const headsOf = (P) => { const W = art.head ? worn(P, art.lacks) : null; return W ? facesOf(P, W, art.heads) : null; };
const headIn = (P, f = headsOf(P)) => (f ? [...(f[0] < FIRST ? ["avatar/head"] : []), "avatar/face/" + (f[0] + 1), "avatar/face/" + (f[1] + 1), ...(specs(P) < 0 ? [] : ["avatar/glasses/" + (specs(P) + 1)])] : []), headHome = (P) => { const f = headsOf(P); return f === null || (tableHome(specs(P), f[0], f[1]) & 64) !== 0; };

let ahead = !blank; const wanted = new Set();


const once = (t) => !!art.byText && t?.["avatar/changing"] === undefined, bid = new Set(), bids = (w) => bid.has(w) || (bid.add(w), art.tables["p8/w/" + w]?.().catch(() => {})), isHome = (t, P, all) => (once(t) ? heard(P, bids) : art.homed(P, undefined, all) && headHome(P));
const nexts = new Map(), wordsIn = (P, all) => [...BASE, ...art.words(P).filter((n) => all || !n.startsWith("p8/n/")), ...headIn(P)];


const waitsFor = (t, drawn, P, all, n) => {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!n && t?.player === me) { n = nexts.get(null); if (n) nexts.delete(null); }
  n ??= {}; n.drawn = drawn; n.P = P; n.all = all;;$run.rule=$r; if (!once(t)) {$run.rule=2;wants(n);;$run.rule=$r;} nexts.set(t, n);
}finally{$run.rule=$r;$run.thing=$t}};
const wants = (n) => {const $r=$run.rule,$t=$run.thing;try{
  const names = wordsIn(n.P, n.all), list = names.join("\n");
  if (n.asks?.["avatar/next"] === list) return;
  $run.rule=2;if (ahead) for (const n of names) { const at = sums.fileOf?.(n, art.heads, art.tones); if (at !== undefined && !wanted.has(at)) { wanted.add(at); files.bytes(at).catch(() => {}); } };$run.rule=$r;
  if (n.asks) n.asks["avatar/next"] = list; else n.asks = $spawnAt($s18, { "avatar/next": list });
}finally{$run.rule=$r;$run.thing=$t}};
const waited = (t) => { const n = nexts.get(t); if (n !== undefined) { nexts.delete(t); if (n.asks) destroy(n.asks); } }, changes = (t, text) => {const $r=$run.rule,$t=$run.thing;try{
  if (text !== "" && (turning.has(t) || late.has(t))) return void behind.set(t, text); behind.delete(t);
  const a = t.avatar; $run.rule=2;if (a.drawn === text && !nexts.has(t)) { if (landing.get(t) !== text) landing.delete(t); return; }
  const P = text !== "" && art.words && t["avatar/art"] !== undefined && (a.drawn === "" ? t["avatar/stead"] === true : a.home) && whom(t, text)?.P, n = nexts.get(t), all = a.drawn !== "" || t.player === me;
  if (P && !isHome(t, P, all)) {
    if (n?.drawn === text) return; if (a.drawn === "") art.wears?.(t, P, true); else art.warms?.(P);
    return waitsFor(t, text, P, all, n);
  }
  waited(t);
  
  if (a.drawn !== text) {
    if (text !== "" && laid.get(t) && hasAuthority(t)) {
      const k = whom(t, text), now = stood(t), had = ways.size, need = lacks(t, k); if (need.length !== 0 || ways.size > had) { gives(t, need); dues(); return void landing.set(t, text); }
      
      if (now !== undefined) takes(t, draws ? [...parted(t, now).has, ...parted(t, k).has] : parted(t, k).has);
    }
    
    landing.delete(t); { const { headed, bodied } = namesOn(whom(t, text), art.byText ? text : ""); a.drawn = text; if (text !== "") comes1(t, 1); if (a.headed !== headed) a.headed = headed; if (a.bodied !== bodied) a.bodied = bodied; } if (text !== "" && laid.get(t)) { makes(t, whom(t, text)); if (draws) turns(t); } else if (text !== "" && (a.lies & 16) === 0) lain(a, a.lies + 16);
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};


const robes = new Set(), robed = (t) => { const lets = (n) => { if (n === 0 && robes.delete(t) && t.avatar !== undefined) { asking.delete(t); after.delete(t); owe(unread, t); } }; if (!firstMade(firsts, t, "avatar/art", lets)) lets(0); };

$run.rule=2;canvas.pending((full) => !fell && flights.size - (firstCard ? 1 : 0) + nexts.size - nexts.has(null) + (full ? dressing() : 0));;$run.rule=3;
on("mesh", (mesh, of) => { if (whole && plain.has(of) && of.avatar !== undefined && headOf(of) === mesh) recast.add(of); if (of?.avatar !== undefined) { if (laid.get(of)) late.set(of, asked.delete(of) || late.get(of) === true); else lays(of); } });
on("meshed", (mesh, of) => { if (recast.size !== 0 && recast.has(of) && of.avatar !== undefined && headOf(of) === mesh) { recast.delete(of); if (trunks.has(of)) asksHead(of); } if (robes.has(of)) robed(of); if (of?.avatar !== undefined) { stirred = true; wakes(); drawnOnce(of); } const laying = late.get(of); if (late.delete(of)) turned(of, laying || anew(of) || laid.get(of) !== of.avatar?.drawn); });



const filed = new Map(), by = new Map(), names = new Map(), came = [], letters = new TextDecoder();
const nofile = (name) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  void Promise.reject(sentence("person-nofile", new Error(room.build ? `avatar: "${name.slice(0, 80)}" is no file of yours and no JSON text of a person: the head of lib/avatar/person.js says how one is written` : `avatar: ${[...(by.get(name) ?? [])].filter((t) => t.avatar !== undefined).map((t) => { const at = fieldOf(t, name); return `${at === "person" ? "the person" : at} of ${kindOf(t)}`; }).join(", ") || "a field of a person"} is no file of the game's and no JSON text of a person. ${BUILT}; the head of lib/avatar/person.js says how one is written`)));}finally{$run.rule=$r;$run.thing=$t}};
const asks = (name) => {
  let saved = false;
  const comes = (b) => { said.delete(name); dues(); came.push(name, b ? letters.decode(b) : null); };
  
  if (inline(name)) comes(null); else files.bytes(name, (b) => { saved = true; comes(b); }).then((b) => saved || comes(b), () => comes(null));
};

const NONE = [], named = (t, list) => {
  const was = names.get(t) ?? NONE; if (was.length === list.length && was.every((n, i) => n === list[i])) return;
  for (const n of was) if (!list.includes(n)) by.get(n)?.delete(t);
  if (list.length) names.set(t, list); else names.delete(t);
  for (const n of list) { if (!by.has(n)) { by.set(n, new Set()); asks(n); } by.get(n).add(t); }
};



const thrown = new Map(), ownOf = (person, s) => { const a = { person, shown: s }; if (person !== "" || s[0] !== "~") return textOf(a, nobody, roll); let is = thrown.get(s); if (is === undefined) { if (thrown.size > 63) thrown.clear(); thrown.set(s, (is = textOf(a, nobody, roll))); } return is; };

const asides = new Map(), asidesOf = (name, list) => { if (room.build) for (const [at, why] of list ?? []) { const had = said.get(name) ?? said.set(name, new Set()).get(name), w = `${at}: ${why}`; if (!had.has(w)) { had.add(w); dues(); (asides.get(why) ?? asides.set(why, []).get(why)).push(`${name || "a person"} (${at})`); } } };

const carded = (text) => { if (text === SAVI) return true; for (const p of $havingAt($s19, "player")) { const is = p.player?.person; if (is && (is === text || bare(is) === text)) return true; } return false; }, hers = (t, p = t.avatar.person) => (p ? !isText(p) || (p[0] !== "=" && !carded(p)) : !whose(t)?.person);

const given = new Map();

const worn1 = (s) => { const text = inline(s) ? s : filed.get(s), why = text && unworn(text); if (!why) return text; says("person-unread", inline(s) ? "" : s, [why]); return ""; }, overs = (W) => { const out = []; for (const s of W) { const text = worn1(s); if (text === undefined) return null; out.push(text); } return out; };




const none = (s) => s === "{ }" || (!isText(s) && (s.trim() === "" || s.includes("…"))), awaits = (t) => none(t.avatar.person) && t.avatar.named && !hasAuthority(t), personOf = (t) => { const p = t.avatar.person; return awaits(t) ? told.get(t)?.[0] ?? "" : p !== "{ }" && none(p) ? "" : p; };
const texts = (t) => { const W = [], at = awaits(t) ? ["person"] : []; let k = 0; for (const s of t.avatar.wears) { if (none(s)) at.push(`wears[${k}]`); else W.push(s); k++; } if (at.length !== 0 && !hasAuthority(t)) says("wears-wait", "", [`${at.join(", ")} of another player's thing: drawn here once Spawn's check has passed the words, and not before. A text in quotes in a file of yours, or a file's name in quotes, waits for nothing`], true); return W; };

const shownOf = (t, was = told.get(t), p = personOf(t)) => { const a = t.avatar; return (isText(p) ? "" : p ? filed.get(p) : awaits(t) ? undefined : own(whose(t))) ?? (was === undefined && a.drawn !== "" ? undefined : was?.[1] || "?"); };
const sees = (t, W = texts(t), p = personOf(t)) => {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (awaitingCard && t.player === me) stopWaiting();
  const a = t.avatar, g = given.get(t), list = overs(W), was = told.get(t), s = shownOf(t, was, p); if (list === null) return;
  const is = [p, s, g?.said ?? "", ...list], dries = (is.dry = dry(t, [p, s ?? "", ...list], a.drawn !== "")); if (dries === null) { told.set(t, Object.assign(was ?? ["", "?", ""], { dry: null })); return; }
  
  const moved = s !== undefined && (was === undefined || is.length !== was.length || is.dry !== was.dry || is.some((x, i) => x !== was[i]));
  if (moved || a.drawn === "") {
    const own = ownOf(is[0], s), none = own === nobody, as = asking.get(t); if (own !== "" && as !== undefined && (none || !as.none)) { if (moved) after.add(t); else if (!none && t["avatar/stead"] === false && !plain.has(t)) steads(t, own, list, g?.worn, g?.grips, dries); return; }
    told.set(t, is); { const who = whose(t); if (p === "" && who?.guest !== null) is.who = who; }  const said = (!p || isText(p) || filed.has(p)) && (was?.[0] !== is[0] || was[1] !== is[1]) && hers(t, p), wears = W.filter((s) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  worn1(s) && !was?.includes(worn1(s), 3);}finally{$run.rule=$r;$run.thing=$t}});
    if (own === "") { asking.delete(t); after.delete(t); changes(t, "");  if (s === "?" && (whose(t) !== undefined || awaits(t))) steads(t); else leaves(t); }
    
    else if (blank) { const text = dressed(own, list, g?.worn, g?.grips, dries); if (a.drawn !== text) a.drawn = text; if (!a.home) a.home = true; }
    
    else { if (none) leaves(t); else if (was?.none && a.drawn !== "") { changes(t, ""); lays(t); firsts.delete(t); everDrawn.delete(t); letGo(t); robes.add(t); asking.set(t, {}); robed(t); return; } else steads(t, own, list, g?.worn, g?.grips, dries); if (asCard && t.player === me && p === "" && a.drawn === "" && asCard.drawn === dressed(own, [], [], null, dries)) { keeps(t, asCard); changes(t, asCard.drawn); } const mine = { none }; is.none = none; asking.set(t, mine); asksOf(outfit(own, list, g, dries, said || wears.length ? { own: said, stands: hers(t, p), list: wears.map(worn1) } : null), (k, words) => {const $r=$run.rule,$t=$run.thing;try{
      if (t.avatar === undefined || asking.get(t) !== mine) return; $run.rule=2;asking.delete(t); if (after.delete(t)) owe(unread, t); if (k === null) { untold(t); return void owe(failed, t); } failed.delete(t); if (laid.get(t) === k.drawn) relays(t); keeps(t, k);
      const name = isText(is[0]) ? k.P.name : is[0];  tellsText("person-unread", t, "person", name, [...(words?.own ?? []), ...(said && k.spins && !art.turns ? [TURNS] : [])], UNREAD);
      
      asidesOf(name, words?.aside);
      wears.forEach((s, i) => { const [own, all] = words.list[i], name = isText(s) ? own : s; tellsText("person-unread", t, fieldOf(t, s), name, all, UNREAD); });
      changes(t, (is.drawn = k.drawn)); shows(t);;$run.rule=$r;
    }finally{$run.rule=$r;$run.thing=$t}}, t); }
  }
  shows(t);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};

const shows = (t) => {
  const a = t.avatar, had = laid.get(t); if (had === undefined || (a.drawn !== had && (!had || a.drawn === ""))) lays(t); else if (a.drawn !== had && !late.has(t) && !anew(t)) owe(asked, t);
};

const cardCame = (t) => { const was = told.get(t); if (was !== undefined && !after.has(t) && (was.dry === null || was.dry !== dry(t, was) || (t.avatar.person === "" && was[1] !== own(whose(t)) && !awaits(t)))) one(sees, t); };

const bared = new Map(), bare = (text) => { let b = bared.get(text); if (b === undefined) { if (bared.size > 256) bared.clear(); bared.set(text, (b = emptyHanded(text))); } return b; };
const card = (who) => (who ? (who.person && bare(who.person)) || cardOf(thrownBy(who)) : ""), cardOf = (n) => (n === undefined ? "?" : "~" + n);

let own = card; const went = new Map(), stoodAs = (is) => (is?.who && is[1] && is[1] !== "?" ? [[is.who, is[1]]] : []);
export const kept = {
  says(begins, earliest) { for (const [who, [, left]] of went) if (left < earliest) went.delete(who); const all = [...[...went].flatMap(([who, [text, left]]) => (left < begins ? [] : [[who, text]])), ...[...told.values()].flatMap(stoodAs)], b = new TextEncoder().encode(JSON.stringify(all)), out = new Uint32Array(Math.ceil(b.length / 4)), bytes = new Uint8Array(out.buffer).fill(32); bytes.set(b); return out; },
  takes(words) { const then = new Map(words?.length ? JSON.parse(letters.decode(words)) : []); own = then.size ? (who) => then.get(who) ?? card(who) : card; for (const [t, was] of told) if (t.avatar?.person === "" && was[1] !== own(whose(t))) owe(unread, t); },
};





const lostOf = (P) => (P && art.words && lost.size !== 0 ? [...BASE, ...art.words(P)].filter((n) => lost.has(n)) : NONE);
const needs = new Map(), people = new Map(), tabled = (n) => tableHome((n & 15) - 1, ((n >> 4) & 255) - 1, ((n >> 12) & 255) - 1), homes = (t, n = needs.get(t) ?? 0, P = people.get(t), T = tabled(n)) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  blank || (P !== undefined && once(t)) || (P === undefined ? t.avatar.home : (art.homed?.(P) ?? true) && (((n >> 4) & 255) === 0 || (T & 64) !== 0));}finally{$run.rule=$r;$run.thing=$t}};

const NAUGHT = [0, 0], namesOn = (k, own) => ({ headed: k?.headed || own, bodied: (art.head && k?.bodied) || own }), factsIn = (a, P, whole) => { const [facts, head] = P !== undefined && art.byText ? factsOn(P) : NAUGHT, factsHead = whole ? facts : head; if (a.facts !== facts) a.facts = facts; if (a.factsHead !== factsHead) a.factsHead = factsHead; }, heads = (t) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;const a = t.avatar, n = needs.get(t) ?? 0, P = people.get(t), T = tabled(n), gone = lostOf(P).length, none = Math.min(7, (P && art.none?.(P).length) || 0), without = (gone % 16) + 16 * +(lost.size !== 0 && P !== undefined && headIn(P).some((n) => !n.startsWith("avatar/glasses") && lost.has(n))) + 32 * none, home = homes(t, n, P, T), now = (home ? (once(t) && (T & 64) === 0 ? 1 : T & 1) : 0) + 2 * none + 32 * (gone % 8);;$run.rule=$r; factsIn(a, P, a.headed === a.drawn); $run.rule=2;if (a.head !== now) a.head = now;;$run.rule=$r; if (a.lost !== without) a.lost = without; $run.rule=2;if (a.home !== home) a.home = home;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

const losts = (P) => [...new Set([...lostOf(P), ...headIn(P).filter((n) => lost.has(n))].filter((n) => !P.both?.some((a) => "p8/w/" + a.like === n)).map((n) => { if (BASE.includes(n)) return "a file everybody's body is made of has not come: a few solids in the tones of what they wear stand for them till it does"; const w = /^p8\/[wt]\/(?:piece-(?:plain)?[a-z]+-)?(.+)$/.exec(n); return `${w ? `"${w[1].replaceAll("-", " ")}"` : n.startsWith("avatar/") ? "their head's file" : "their body's file"} has not come: they stand without it, and wear it when it does`; }))];
const tellsOf = (t, P) => { const none = art.none && room.build ? art.none(P).filter(([why]) => why) : NONE, late = lost.size !== 0 ? losts(P) : NONE; if (none.length + late.length === 0 || !hers(t)) return; const who = isText(t.avatar.person) ? P.name : t.avatar.person; says("piece-none", who, none, true); tellsText("piece-late", t, "person", who, late, LATE); };

const madeOf = new Map(), namesOf = new Map(), looked = new Set();
const made = (t, P, f) => {
  const was = namesOf.get(t) ?? NONE, now = P !== null && art.words ? [...art.words(P), ...headIn(P, f)] : NONE; if (was.length === now.length && was.every((n, i) => n === now[i])) return;
  for (const n of was) { const all = madeOf.get(n); all?.delete(t); if (all?.size === 0) madeOf.delete(n); }
  for (const n of now) { const all = madeOf.get(n); if (all) all.add(t); else madeOf.set(n, new Set([t])); }
  if (!now.length) return void namesOf.delete(t); namesOf.set(t, now);
};
const visit = (t) => {const $r=$run.rule,$t=$run.thing;try{ heads(t); const P = people.get(t); $run.rule=2;if (P && !blank && laid.get(t)) { made(t, P); wears9(t, P, false); if (t.avatar.cells === 128) faceSaid.of?.(t, t.avatar.drawn, P); if (holdsNew(P)) { seen.set(t, forgets(t, t.avatar.drawn)); owe(asked, t); } tellsOf(t, P);  if (t.avatar.home && t["avatar/stead"] === true) asksFirst(t); };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}, comesTo = (t, n) => {const $r=$run.rule,$t=$run.thing;try{
  if (!isHome(t, n.P, n.all)) return void (once(t) || wants(n));
  if (t === null) { waited(t); return once(t) ? asksEarly(n.k) : undefined; }
  if (n.read !== n.drawn && holdsNew(n.P)) { if (n.reads !== n.drawn) { const text = (n.reads = n.drawn); asksOf({ drawn: text, grips: given.get(t)?.grips, beside: true }, (k) => { n.read = text; if (nexts.get(t) !== n || n.drawn !== text || t.avatar === undefined) return; if (k !== null) { keeps(t, k); n.P = k.P; } one(comesTo, t, n); }, t); } return; }
  if (lost.size !== 0) tellsOf(t, n.P); $run.rule=2;changes(t, n.drawn);;$run.rule=$r; if (!laid.get(t)) shows(t);
}finally{$run.rule=$r;$run.thing=$t}};
const visits = () => {
  let all = !art.words; looked.clear(); for (const list of [madeCame, artCame]) { for (const n of list) if (/^(?:p8|avatar)\//.test(n)) for (const t of madeOf.get(n) ?? NONE) looked.add(t); else all = true; list.length = 0; }
  for (const t of all ? people.keys() : looked) if (t.avatar !== undefined && !anew(t)) one(visit, t);
  for (const [t, n] of nexts) if (t === null || t.avatar !== undefined) one(comesTo, t, n);
};
const looks = (t) => {const $r=$run.rule,$t=$run.thing;try{
  const p = personOf(t), file = isText(p) ? "" : p, list = file ? [file] : [], W = texts(t); for (const s of W) if (!inline(s) && !list.includes(s)) list.push(s);
  named(t, list); $run.rule=2;sees(t, W, p);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};





const prepare = () => {const $r=$run.rule,$t=$run.thing;try{
  if (!me) return;
  $run.rule=2;const s = own(me);
  if (s === "?") { awaitingCard ??= $spawnAt($s20, { "avatar/awaited": me }); return; }
  stopWaiting();
  asksOf(cardJob(me, ownOf("", s)), prepared);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};
const lists = () => {
  
  if (failed.size !== 0) { const is = artOf(); if (artAt === null) artAt = is; else if (is.some((x, i) => x !== artAt[i])) { artAt = is; retries(); } } else artAt = null;
  if (back >= most) most *= 2; back = 0;
  for (const t of unread) { unread.delete(t); if (t.avatar !== undefined) one(sees, t); }
  for (const t of undressed) if (t.avatar === undefined) letGo(t); else if (t.avatar.drawn === "") strips(t); undressed.clear();
  if (madeCame.length + artCame.length) visits();
  draws = true; for (const [why, of] of asides) Promise.reject(sentence("person-aside", new Error(`lib/avatar: ${of.join(", ")}: ${why}`), true)); asides.clear();
  if (owed.size && motion !== null && bodies.rig) { for (const t of owed) if (t.avatar !== undefined) one(fits, t); owed.clear(); }
  for (const t of asked) if (t.avatar !== undefined) one(lays, t); asked.clear();
  lands(); for (const t of dirty) watch(t); dirty.clear(); for (const t of parting) t.avatar === undefined ? parting.delete(t) : drawnBy(t);
};

const eyes = (bodies.eyes = (t) => {const $r=$run.rule,$t=$run.thing;try{ const k = readAs(t); if (k === undefined) return; bodies.apart?.(t, eyeHeld(t, t.avatar.move)); $run.rule=2;if (parted(t, k).has.includes("avatar/eyearms")) t["avatar/eyearms"] ??= {}; else $drop(t, "avatar/eyearms");;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}});

bodies.arms = (t) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  t.avatar && art.painted && t["camera/inside"] && runs(t, "avatar/eyearms");}finally{$run.rule=$r;$run.thing=$t}};

bodies.showsCard = (t, seat) => { t["avatar/seat"] = seat; if (bodied.has(t)) leaves(t); };
const rings = () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s21, "camera/inside")) {let $g5=$run.rule=$runs($run.thing=t);eyes(t);;};$run.rule=$r;$run.thing=$t;
  if (due) lists();
  for (const t of $goneAt($s22, "avatar")) {let $g6=$run.rule=$runs($run.thing=t); for (const [who, text] of stoodAs(told.get(t))) { went.delete(who); went.set(who, [text, time.now]); } strips(t); sheds(t); drops(t); if (drawnAs.has(t)) ended.add(t); waited(t); named(t, NONE); for (const of of [laid, asked, waits, stands, dirty, everDrawn, firsts, soon, needs, given, seen, told, asking, robes, after, failed, again, spinning]) of.delete(t); bodies.bares?.(); };$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s23, "player", "avatar.person")) {let $g7=$run.rule=$runs($run.thing=t);cardCame(t);;};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s24, "avatar.double")) {let $g8=$run.rule=$runs($run.thing=t);cardCame(t);;};$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s25, "avatar.person", "avatar.wears", "avatar.named")) {let $g9=$run.rule=$runs($run.thing=t); if (t.player === me && !laid.has(t)) theirs++; one(looks, t); };$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s26, "avatar.drawn")) {let $g10=$run.rule=$runs($run.thing=t); const is = t.avatar?.drawn; if (is !== laid.get(t)) { if (is !== told.get(t)?.drawn) untold(t); one(looks, t); } };$run.rule=$r;$run.thing=$t;
  if (due || stirred || each) {
    if (spinning.size !== 0) rolls();
    if (due) {

      for (let i = 0; i < came.length; i += 2) {$run.rule=$r; const name = came[i], on = by.get(name); filed.set(name, came[i + 1] ?? ""); if (on === undefined) continue; if (came[i + 1] === null && on.size !== 0) {$run.rule=2;nofile(name);;$run.rule=$r;} for (const t of on) if (t.avatar !== undefined) one(sees, t); };$run.rule=$r;
      came.length = 0;
      
      ranked = false; hands(); for (const [part, its] of comes) { const w = piped(its, ran.has(part)); if (w !== null) { comes.delete(part); w === true ? ready(part) : w.then(() => ready(part)); } }
    }
    
    const S = art.stirs; if (stirred || (S?.owed?.size !== 0 && S?.owes?.())) { stirred = false; S?.(); if (artCame.length) visits(); }
    
    if (due) due = failed.size + owed.size + landing.size + flights.size + comes.size ? 2 : due - 1;
    each = spinning.size !== 0 || (!!S?.owes && S.owed?.size !== 0);
  }
  if (held.size !== 0) {for (const [t, was] of held) if (t.avatar === undefined || t["avatar/stead"] !== true) held.delete(t); else if (!stale(t) || bodyOf(t) !== was) {$run.rule=2;goes(t);;$run.rule=$r;};$run.rule=$r;}
  $run.rule=2;if (awaitingCard) {for (const t of $changedAt($s27, "avatar/awaited")) {$run.thing=t;if (t === awaitingCard) prepare();;};$run.thing=$t;}
  if (!(due || stirred || each || held.size)) return ear?.wake ? "loop" : "tick";;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}, ear = (bodies.rings = on("draw", rings));
let eye = null; const near = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  if (far.size === 0) return near?.wake ? "hand" : "tick"; let all = eye !== mainCamera; eye = mainCamera; const lens = eyed();
  for (const t of $changedAt($s28, 0, "at", "camera")) all ||= t === eye; for (const t of $changedAt($s29, 0, "at", "avatar")) {let $g12=$run.rule=$runs($run.thing=t);{$run.rule=2;if (!all && far.has(t)) nears(t, lens);;$run.rule=$g12;};};$run.rule=$r;$run.thing=$t; $run.rule=2;if (all) for (const t of far.keys()) nears(t, lens);
  return near?.wake ? "loop" : "tick";
}finally{$run.rule=$r;$run.thing=$t}});

{ const says = numbers; for (const t of $havingAt($s30, "avatar")) {let $g13=$run.rule=$runs($run.thing=t);for (const k of seen.get(t) ?? []) if (k.skin !== undefined) { const n = (k.skin = says(k.P, k.who) ?? 0), s = t["avatar/skinned"]; if (n && s !== undefined && t.avatar.drawn === k.drawn) s.n = n; };};$run.rule=3;$run.thing=null; }
on("flush", () => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $changedAt($s31, "avatar.person")) {let $g14=$run.rule=$runs($run.thing=t); const a = t.avatar, is = !none(a.person); if (a.named !== is && hasAuthority(t)) a.named = is; };$run.rule=$r;$run.thing=$t; return "loop"; }finally{$run.rule=$r;$run.thing=$t}}); $run.rule=2;if (blank) on("flush", () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (me) rings();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}});;$run.rule=3;

bodies.wears = (t, worn, grips) => {const $r=$run.rule,$t=$run.thing;try{ const g = given.get(t), now = JSON.stringify([worn, grips]); if ((g?.said ?? "[[],[]]") === now) return; if (now === "[[],[]]") given.delete(t); else given.set(t, { worn, grips: grips.length ? grips : null, said: now }); $run.rule=2;sees(t);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

bodies.holds = (t, side, H) => new Promise((ok) => { if (t.avatar === undefined) return ok(null); const g = given.get(t); asksOf({ own: ownOf(personOf(t), shownOf(t) ?? "?"), list: overs(texts(t)) ?? [], worn: g?.worn, grips: [[side, H]], dry: told.get(t)?.dry || undefined, holds: stood(t)?.P.holds, held: [side, t.size.y] }, ok); });

bodies.people = (t) => t.avatar !== undefined;

bodies.card = (t) => t.avatar !== undefined && t.avatar.person === ""; bodies.seat = (t) => (t.avatar?.sit?.x === 1 ? t.avatar.sit.y : null);
bodies.came = () => theirs; bodies.tells = true;
bodies.drawn = (t) => t.avatar !== undefined && (t.avatar.drawn !== "" || shownOf(t) === SAVI);
bodies.cards = art.cards === true;

const fitLodOf = (L) => { if (!L?.length) return 1; const i = L.findIndex((s, j) => s === L[j + 1]); return (i >= 0 ? i : Math.max(0, L.findIndex((s) => s < 1e9))) + 1; };
bodies.fitLod = (part) => (isHead(part) ? fitLodOf(HEAD_LODS) : part?.startsWith("avatar/") ? fitLodOf(art.lods) : undefined);
bodies.person = (t, word) => new Promise((ok) => {
  if (!bodies.drawn(t)) return ok(null);
  const tall = t.size.y, asks = (k) => asksOf({ drawn: k.drawn, holds: k.P.holds, place: [tall, !!art.head && worn(k.P, art.lacks) !== null, !!moves, word] }, (is) => ok({ tall: true, part: is })), k = stood(t);
  
  const has = (k) => {const $r=$run.rule,$t=$run.thing;try{ if (k === null || t.avatar === undefined) return ok(null); $run.rule=2;if (blank && t.avatar.drawn === k.drawn) knows(t, k.P);;$run.rule=$r; asks(k); }finally{$run.rule=$r;$run.thing=$t}}; if (k) has(k); else asksOf({ drawn: t.avatar.drawn }, has);
});
bodies.stand();

const rows1 = () => {const $r=$run.rule,$t=$run.thing;try{
  const was = rowed, placed = new Set(); rowed = FACE; if (was !== null) read.clear();
  for (const t of $havingAt($s32, "avatar")) {let $g15=$run.rule=$runs($run.thing=t);
    if (was !== null) for (const k of seen.get(t) ?? NONE) if (!placed.has(k.who)) { placed.add(k.who); const f = k.who.face; k.who.face = Float32Array.from({ length: FI.headX }, (_, i) => f[was.indexOf(FACE[i])] ?? 0); }
    const k = laid.get(t) ? stood(t) : undefined; if (k !== undefined) { wears9(t, k.P, true); faced(t, k); }
  };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}};
on("flush", () => { if (rowed !== FACE) rows1(); return "loop"; });

$run.rule=2;if (!blank && (me || unread.size)) {
  startsReader(); const asked = nth;
  for (const t of unread) if (t.player === me) { unread.delete(t); one(sees, t); }
  if (nth === asked) prepare();
};$run.rule=3;

;$run.rule=2;$module("avatar/people.js",$m,{});
