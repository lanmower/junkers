import{canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./light.js";$run.rule=3;const $s0=$site("light/light.js",98,0),$s1=$site("light/light.js",99,1),$s2=$site("light/light.js",100,2),$s3=$site("light/light.js",129,3),$s4=$site("light/light.js",129,4),$s5=$site("light/light.js",129,5),$s6=$site("light/light.js",129,6),$s7=$site("light/light.js",255,7),$s8=$site("light/light.js",257,8),$s9=$site("light/light.js",258,9),$s10=$site("light/light.js",261,10),$s11=$site("light/light.js",262,11),$s12=$site("light/light.js",263,12),$s13=$site("light/light.js",264,13),$s14=$site("light/light.js",265,14),$s15=$site("light/light.js",279,15);




import { eye, focusPlace, seconds } from "../lib/eye.mjs";
import { boxOf, lensOf } from "../lib/lens.mjs";
import { sentence } from "../lib/sentence.mjs";
import "../frame/surfaces.js";
import { DISC } from "./skies.js";
import { DEEP, MOVES, FOOT, ABOVE, SQUARE, OVER_PX, WIDES, OVER, OVER_MORE, inDepth, squareText, restsText, partsText } from "./stirred.js";
import "../gloss/gloss.js";
import "../gloss/grain.js";
import { linear, plane, ringNow, shone, through, affords, dear, gathers, FOLLOWED, FARS, BOXES, SUNS, TOPS, OVERS, WORDS, SHADES, SKIES } from "./now.js";
const LEVELS = 4;








const SUN_GRID = 688;
const RATIO = 4, SIDE = Object.freeze([24, 96, SQUARE, 1536]), PX = SUN_GRID * 2, OVER_SIDE = Object.freeze(SIDE.slice(0, OVERS)), MSIDE = Object.freeze([SIDE[0] / 8, SIDE[0] / 2, SIDE[1] / 2, SIDE[2] / 2, SIDE[0] / 2, ...OVER_SIDE]), MPX = [SUN_GRID, SUN_GRID, SUN_GRID, SUN_GRID / 2, OVER_PX, OVER_PX, OVER_PX, OVER_PX], MLEVELS = ABOVE + OVERS;


const AHEAD = (SUN_GRID * 4 * Math.tan(Math.PI / 6)) / 1080, STEP = 0.75, TURNS = Math.floor(2 * Math.log2(SIDE[LEVELS - 1] / SIDE[0] / 1.7 ** (LEVELS - 1))), sides = SIDE.slice(), leveled = { n: 0 }; let turns = 0, least = 0, most = 0;
const aheadAt = (t) => (SIDE[0] * 2 ** (t / 2)) / AHEAD, spans_ = () => { least = turns === 0 ? -1 : aheadAt(turns - STEP); most = turns === TURNS ? Infinity : aheadAt(turns + STEP); };
const levels = () => { const far = eye.ahead; if (!(far < least || far > most)) return; turns = Math.max(0, Math.min(TURNS, Math.round(2 * Math.log2(Math.max(SIDE[0], AHEAD * far) / SIDE[0])))); spans_(); const first = SIDE[0] * 2 ** (turns / 2), up = (SIDE[LEVELS - 1] / first) ** (1 / (LEVELS - 1)); for (let k = 0; k < LEVELS; k++) sides[k] = Math.fround(first * up ** k); leveled.n++; by[0] = NaN; };
spans_();
const EDGE = SIDE.map((side) => side / PX / 2);

const SIDE2 = Object.freeze([SIDE[1] / 2, SIDE[2] / 2]), PX2 = 512, MPX2 = 256, square = (px) => Object.freeze([px, px]), RES = Object.freeze([square(PX), square(PX2)]), MRES = Object.freeze([...MPX.map(square), square(MPX2)]);



const NARROW = 2, WIDE = NARROW * RATIO, LEAST = 1.25;

const LIFT = 2;


const HOLD = 0.125, SLIDE = 1 / 16, SOON = HOLD - 0.02, INSIDE = 0.36, BAND = 0.04, MHOLD = 1 / 64, MINSIDE = 0.5 - 2.5 * MHOLD;

const MHOLE = 2 * ((MINSIDE / RATIO - 12 / MPX[3]) / Math.SQRT2 - MHOLD);






const AGAIN = 1 / 1024, NEAR = 0.25, ALONG = 0.125, OLD = 2, AGED = ((0.5 - INSIDE - HOLD) * PX - WIDE / 2) / 2, DOWN = -Math.PI / 2, MDEEP = DEEP / 8;

const EDGE2 = SIDE2.map((side) => side / PX2 / 2);
export { SIDE, sides, leveled, EDGE, SIDE2, EDGE2, HOLD, INSIDE };
export const redo = Array(LEVELS + 1).fill(0);







const FOOT_BLOCKS = 64, BESIDE = 16, LEAN = 0.4, DARK = 0.75, FOOT_WAYS = [[0, 0], ...[0, 1, 2, 3, 4].map((k) => [0.3 * Math.cos((k * 2 * Math.PI) / 5), 0.3 * Math.sin((k * 2 * Math.PI) / 5)])], FOOT_RISES = [0.1, 0.35, 0.75, 1.3];
const FOOT_DEEP = 64, FOOT_HIGH = 0.25, BLOCK_PX = 128, SLANT = 0.6, SKY_TURN = 0.02;


const OVER_SIDE2 = OVER_SIDE[1], TAPS = 4;
const discOf = (reach) => 4 * reach * reach / Math.PI, DISC_12 = discOf(4 * OVER_SIDE[OVERS - 1] / OVER_PX);
const wideX = (k) => WIDES.slice(0, k).reduce((x, w) => x + w[1], OVERS * BLOCK_PX);

const UNDER = 0.1, FADE = 0.08, SLOPES = 0.8;

const STEPS = 20, MOST = 32, QUARTERS = [0, 1, 2, 3].map((k) => `vec2f(${(k & 1) - 0.5}, ${(k >> 1) - 0.5})`);
const NOWHERE = 2147483000, PIXEL = square(1);




const FLAT_PX = 512, WALK = 64, SINK = 0.8;
export const listed = ["printBlocked", "fogHides_", "castShadow", "openAt", "sunlight", "sunReach", "sunReaches", "ambient", "occlusion", "faceNormal", "facing_", "faced_", "soft_", "softly_", "softFill_", "opened_", "partTold", "skylight", "skyShare", "skyAbove", "lamplight", "reflection", "specular", "mirrorMet", "mirrorOver", "mirrorAir_", "lightAt", "lighted_", "pbr", "sunDirection", "sunColor", "environment", "sky", "fogShadow", "cloudShadow", "cloudOver_", "fogSeen", "fogged", "skyPlain_", "lampsAt", "lampsLaid", "lampsPlain_", "lampsRound", "flatLamp", "flatLit", "partOpen", "lightRow", "lightFlat", "lightBox", "eyeAt", "sunShade_", "keptOn_", "mirrorRound_", "lampsShow_", "partShut", "partFace", "partShade", "shadeNormal_", "Gathered_", "gathered_", "squaresAre_", "sunLifts_", "throughA", "throughB", "flatShades"];
export const textures = {
  sunDepth: { format: "depth16unorm", size: [PX, PX] },   
  sunMoving: { format: "depth16unorm", size: [MPX[0], MPX[0]] },
  overDepth: { format: "depth16unorm", size: [OVER_PX, OVER_PX] },
  overBlock: { format: "rgba16float", size: [FLAT_PX, BLOCK_PX] },   
  overStood: { format: "rgba16float", size: [FLAT_PX, BLOCK_PX] },
  footStands: { format: "rg16float", size: [FOOT_BLOCKS, FOOT_BLOCKS + BESIDE] }, footPools: { format: "rg16float", size: [FOOT_BLOCKS, FOOT_BLOCKS] },
  gatheredRound: { format: "rgba16float", size: 0.5, page: true },
  gatheredLamps: { format: "rgba16float", size: 0.5, page: true },
  gatheredSent: { format: "rgba16float", size: 0.5, page: true },
  gatheredBy: { format: "r32uint", size: 0.5, page: true },
  gatheredOpen: { format: "rg16float", size: 0.5, page: true },
  gatheredNear: { format: "rg16uint", size: 0.5, page: true },
  seenSmall: { format: "rgba16float", size: 0.25 },
  seenSoft: { format: "rgba16float", size: 0.0625 },
};
export const cascades = $havingAt($s0, "light/cascade");
export const movings = $havingAt($s1, "light/moving");
export const overs = $havingAt($s2, "light/over");





export const lightNow = new Float32Array(12), eyesNow = ringNow.subarray(0, FOLLOWED), followed = ringNow.subarray(FOLLOWED, FARS), farNow = ringNow.subarray(FARS, FARS + 4 + 4 * SKIES), sunsNow = ringNow.subarray(SUNS), topsNow = ringNow.subarray(TOPS);



const HERS = 12 * (LEVELS + MOVES) + 20, EYES = ((8192 / PX2) ** 2 - (LEVELS + 1) * 4) / 2, eyesSuns = new Float32Array(HERS + 48 * EYES), flatWoke = new Uint32Array(1);
export const skyNow = new Float32Array(8), buffers = { lightNow, skyNow, eyesSuns, flatWoke };
const inRoom = () => +!plane.flat, inStill = () => +(lightNow[3] === 0 && followed[0] !== 0);
export const passes = [
  { label: 'Project moving walker sun frames', shader:'computeWalkerSun', count:64 },
  
  { label: "sun shadows", shader: "castShadow", target: "sunDepth", camera: [cascades, "sunView"], pipeline: { cullMode: "none" }, moving: false },
  { label: "sun shadows of what moves", shader: "castShadow", target: "sunMoving", camera: [movings, "movingView"], pipeline: { cullMode: "none" }, moving: true },
  { label: "sky shade depth", shader: "castShadow", target: "overDepth", camera: [overs, "overView"], pipeline: { cullMode: "none" }, moving: false },
  { label: "sky shade of what stands smoothed", shader: "overStands", target: "overBlock", times: inStill },
  { label: "sky shade of what stands kept", shader: "overStands", target: "overStood", times: inDepth },
  { label: "sky shade smoothed", shader: "overBlocks", target: "overBlock", times: inDepth },
  { label: "what stands close over the ground", shader: "footBlocks", target: "footStands", times: inRoom },
  { label: "the shade it lays there", shader: "footPool", target: "footPools", times: inRoom },
  ...gathers,
  { label: "reflections", shader: "seenSmalls", target: "seenSmall", late: true },
  { label: "soft reflections", shader: "seenSofts", target: "seenSoft", late: true },
];

const sun1 = (k) => { mixed = true; return k === LEVELS ? $spawnAt($s3, { "light/cascade": { space: NOWHERE, deep: DEEP } }) : $spawnAt($s4, { "light/cascade": { level: k < LEVELS ? k : k - 1, space: NOWHERE } }); }, moving1 = (k) => { mixed = true; return $spawnAt($s5, { "light/moving": { level: k, space: NOWHERE } }); }, over1 = (k) => { mixed = true; return $spawnAt($s6, { "light/over": { level: k, space: NOWHERE, deep: OVER + OVER_MORE } }); };


const suns = [], moves = [], tops = []; let mixed = true;




const COMES = 8, lies = [0, 1, 2, 3, LEVELS], T0 = new Float64Array(8); let coming = -1, left = 0, over = 0, fading = -1, faded = 0, pitch0 = 0, yaw0 = 0;
const again = (list, t, one) => { const k = list.indexOf(t); if (k < 0) return false; list[k] = one(k); box[4] = NaN; return true; };


function sorts(list, set, anew) {
  const met = []; for (const t of set) if (list.includes(t)) met.push(t);
  if (met.length < list.length) return false;
  if (met.some((t, k) => t !== list[k])) { met.forEach((t, k) => { list[k] = t; anew(t, k); }); box[4] = NaN; }
  return true;
}
function sorted() {
  const a = sorts(suns, cascades, (t, k) => { const c = t.light.cascade; c.level = k < LEVELS ? k : k - 1; c.space = NOWHERE; c.deep = k === LEVELS ? DEEP : 0; c.frames = 0; if (k <= LEVELS) lies[k] = k; coming = fading = -1; });
  const b = sorts(moves, movings, (t, k) => { const c = t.light.moving; c.level = k; c.space = NOWHERE; c.deep = 0; }), d = sorts(tops, overs, (t, k) => { const o = t.light.over; o.level = k; o.space = NOWHERE; o.deep = 0; });
  mixed = !(a && b && d);
}
const parks = () => { const c = suns[lies[LEVELS]].light.cascade; coming = fading = -1; c.space = NOWHERE; c.frames = 0; };

function made() {
  box[4] = NaN; stirs = true;
  for (let k = 0; k < LEVELS; k++) if (suns[k]?.light?.cascade === undefined) suns[k] = sun1(k);
  for (let k = 0; k < ABOVE; k++) if (moves[k]?.light?.moving === undefined) moves[k] = moving1(k);
  for (let k = 0; k < OVERS; k++) if (tops[k]?.light?.over === undefined) tops[k] = over1(k);
}




const ROLL = Math.PI / 4, EIGHTH = Math.SQRT1_2, AXES = new Float64Array(9);
function axes(pitch, yaw, above) {
  const cq = Math.cos(pitch), sq = Math.sin(pitch), cz = Math.cos(yaw), sz = Math.sin(yaw), c = above ? 1 : EIGHTH, s = above ? 0 : EIGHTH;
  AXES[0] = c * cz + s * sq * sz; AXES[1] = s * cq; AXES[2] = s * sq * cz - c * sz; AXES[3] = c * sq * sz - s * cz; AXES[4] = c * cq; AXES[5] = c * sq * cz + s * sz; AXES[6] = -cq * sz; AXES[7] = sq; AXES[8] = -cq * cz;
}
const upon = (k, x, y, z) => x * AXES[k] + y * AXES[k + 1] + z * AXES[k + 2];



const LEFT = HERS - 12; let shifted = false;
function sideAt(k, wide) { const o = 12 * (LEVELS + MOVES) + k; if (sunsNow[o] !== Math.fround(wide)) { sunsNow[o] = wide; shifted = true; } }
function firstAt() { const o = 12 * (LEVELS + MOVES), by = sunsNow[o + 1] / sunsNow[o]; if (!(by > 1)) return; ROWS[0] = 1 / (INSIDE * sunsNow[o]); ROWS[1] = 1 / Math.log2(by); ROWS[2] = by; for (let k = 0; k < 3; k++) if (sunsNow[o + 4 + k] !== ROWS[k]) { sunsNow[o + 4 + k] = ROWS[k]; shifted = true; } }
function rowed(to, o, wide, lies, p, w, deep) {
  
  if (deep === 0) { if (to[o] === 0) { to[o] = 1; to[o + 3] = 1e9; shifted = true; } return; }
  axes(p, w, false); ROWS[0] = AXES[0] / wide; ROWS[1] = lies; ROWS[2] = AXES[2] / wide; for (let k = 0; k < 3; k++) { ROWS[4 + k] = -AXES[3 + k] / wide; ROWS[8 + k] = AXES[6 + k] / deep; }
  for (let k = 0; k < 12; k++) if (to[o + k] !== ROWS[k]) { to[o + k] = ROWS[k]; shifted = true; }
}
const across = (k, n, sides) => (k < n ? sides[k] : SIDE2[(k - n) & 1]);
function looks(space, x, y, z, pitch, yaw, roll, deep, wide, px, out) {
  out.at.space = space; out.at.x = x; out.at.y = y; out.at.z = z;
  out.rotation.x = pitch; out.rotation.y = yaw; out.rotation.z = roll;
  out.fov = 0;
  out.size.x = wide; out.size.y = wide; out.size.z = deep;
  out.resolution = px;
}
export function sunView(t, out) { const c = t.light.cascade, k = c.level; looks(c.space, c.x, c.y, c.z, c.pitch, c.yaw, ROLL, c.deep, c.wide || across(k, LEVELS, SIDE), RES[+(k >= LEVELS)], out); out.frames = c.frames; out.inner = 0 - c.far; }

export function movingView(t, out) { const c = t.light.moving, k = c.level, deep = c.deep; looks(c.space, c.x, c.y, c.z, c.pitch, c.yaw, k < MOVES || k >= MLEVELS ? ROLL : 0, deep, across(k, MLEVELS, MSIDE), c.space === NOWHERE ? PIXEL : MRES[Math.min(k, MLEVELS)], out); if (k > 1 && k < MOVES - (deep === 1)) out.inner = MHOLE * MSIDE[k]; if (k > 0 && k < MLEVELS) out.blur = k > FOOT ? 6 : 4; }
export function overView(t, out) {
  const o = t.light.over, k = o.level;
  out.at.space = o.space; out.at.x = o.x; out.at.y = o.y + OVER_MORE / 2; out.at.z = o.z;
  out.rotation.x = DOWN; out.rotation.y = 0; out.rotation.z = 0;
  out.fov = 0;
  out.size.x = out.size.y = k < OVERS ? OVER_SIDE[k] : OVER_SIDE2; out.size.z = o.deep;
}
const ROWS = new Float32Array(12), next = new Float32Array(12), far = new Float32Array(farNow.length), kept = [NaN, 0];

const foci = [], second = (n) => foci[n] ?? null;




function lays(focus, flat, now, turned, busy, hold, parts, slid, above) {
  axes(T0[4], T0[5], above); const side = box[0], deep = box[1], up = box[2], space = focus[0];
  const gx = focus[1], gy = focus[2], gz = flat ? +plane.z : focus[3], eu = upon(0, gx, gy, gz), ev = upon(3, gx, gy, gz), ew = upon(6, gx, gy, gz), down = deep / 2 - up, near = down !== 0;
  let ox = T0[1], oz = T0[3], oh = T0[2]; if (near) { ox += down * Math.cos(T0[6]) * Math.sin(T0[7]); oz += down * Math.cos(T0[6]) * Math.cos(T0[7]); oh -= down * Math.sin(T0[6]); }
  const cu = upon(0, ox, oh, oz), cv = upon(3, ox, oh, oz), cw = upon(6, ox, oh, oz);
  const off = Math.max(Math.abs(eu - cu), Math.abs(ev - cv)), on = Math.abs(ew - cw), most = near ? side * ALONG : deep * 0.2, far = off > side * hold || (flat ? ew !== cw : on > most);
  if (!far) box[3] = Math.min(box[3], side * hold - off, flat ? box[3] : most - on);
  if (T0[0] !== space) now = true;
  if (!now && (busy || !(turned || far))) return false;
  const step = side / parts, along = near ? step : deep / 16, from = now || flat ? 0 : 1, lies = !(far || from === 0), au = Math.abs(eu - cu) / hold, av = Math.abs(ev - cv) / hold, aw = (on * side) / most, way = !slid || now || turned || flat ? -1 : au >= av && au >= aw ? 0 : av >= aw ? 1 : 2, to = (k, e, c, step) => (lies || (way >= 0 && way !== k) ? c : from * c + Math.round((e - from * c) / step) * step), u = to(0, eu, cu, step), v = to(1, ev, cv, step), w = flat ? ew : to(2, ew, cw, along) + down;
  T0[0] = space; for (let k = 0; k < 3; k++) T0[1 + k] = u * AXES[k] + v * AXES[3 + k] + w * AXES[6 + k];
  return true;
}

function past(focus) {
  axes(T0[4], T0[5], false); const dx = focus[1] - T0[1], dy = focus[2] - T0[2], dz = focus[3] - T0[3], has = box[0] / 2 - Math.max(Math.abs(upon(0, dx, dy, dz)), Math.abs(upon(3, dx, dy, dz)));
  box[3] = Math.min(box[3], has); return T0[0] === focus[0] && has < 0;
}


function spans() {
  const z = plane.z, a = canvas.width / canvas.height, fov = lensOf(), size = boxOf(), lens = fov > 0, h = lens ? Math.tan(fov / 2) : Math.max(size?.x / a, size?.y) / 2;
  const cp = Math.cos(eye.tilt), sp = Math.sin(eye.tilt), cy = Math.cos(eye.turn), sy = Math.sin(eye.turn), fx = -cp * sy, fz = -cp * cy, cr = Math.cos(eye.roll), sr = Math.sin(eye.roll);
  let most = 0;
  for (let k = 0; k < 4; k++) {
    
    const p = k & 1 ? h * a : -h * a, q = k & 2 ? h : -h, r = cr * p - sr * q, u = sr * p + cr * q, x = cy * r + sp * sy * u, y = cp * u, w = sp * cy * u - sy * r;
    const ox = lens ? eye.x : eye.x + x, oy = lens ? eye.y : eye.y + y, oz = lens ? eye.z : eye.z + w, dx = lens ? fx + x : fx, dy = lens ? sp + y : sp, dz = lens ? fz + w : fz;
    const t = (z - oz) / dz;
    if (!(lens ? t > 0 : Math.abs(t) < Infinity)) return SIDE[LEVELS - 1];
    most = Math.max(most, Math.hypot(ox + dx * t - focusPlace[1], oy + dy * t - focusPlace[2]));
  }
  return Math.min(2 * most, SIDE[LEVELS - 1]);
}
let twice = false, lead = 0;


const by = new Float64Array(18 + 4 * EYES).fill(NaN), box = new Float64Array(6), rooms = new Float64Array(MOVES), eyed = new Float64Array(4 * (OVERS + EYES)).fill(NaN); let same = false, whole = false;
function held(i, v) { if (by[i] !== v) { by[i] = v; same = false; } }

const metBy = new Float64Array(4).fill(NaN); let walked = 0;
function roomy() { for (let k = 0; k < MOVES; k++) if (!(walked < rooms[k])) return false; return box[5] < box[4]; }


const lit = new Float32Array(8); let pitch = -1, yaw = 0, stirs = false, woke;
{ made(); $run.rule=2;const ear = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  if (woke === undefined) { woke = false; woken(plane, "flat"); woken(shone, "to"); woken(through, "of"); woken(dear, "benchmark"); for (const k in redo) woken(redo, k); eye.lit = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;woke = ear.wake();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}; }
  
  let ended = false; for (const t of $goneAt($s7, "light/cascade")) {let $g0=$run.rule=$runs($run.thing=t);if (again(suns, t, sun1)) ended = true;;};$run.rule=$r;$run.thing=$t;
  if (ended && suns[lies[LEVELS]]) parks();
  for (const t of $goneAt($s8, "light/moving")) {let $g1=$run.rule=$runs($run.thing=t);again(moves, t, moving1);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s9, "light/over")) {let $g2=$run.rule=$runs($run.thing=t);again(tops, t, over1);;};$run.rule=$r;$run.thing=$t;
  if (mixed) sorted();
  const { space } = eye, flat = plane.flat, given = affords(), open = +(shone.to !== null && given !== false), lone = seconds.length === 0, plain = !flat && through.of === null;
  for (const s of $changedAt($s10, 0, "light/sun", "rotation")) stirs = true;
  for (const s of $changedAt($s11, 0, "light/sun", "color")) stirs = true;
  for (const s of $goneAt($s12, "light/sun")) stirs = true;
  for (const s of $goneAt($s13, "rotation")) if (s.light?.sun !== undefined) stirs = true;
  for (const s of $goneAt($s14, "color")) if (s.light?.sun !== undefined) stirs = true;
  if (space !== 0) levels();
  same = true;
  
  
  held(12, +given); held(0, space === 0 ? NaN : focusPlace[0]); held(9, open); held(17, seconds.length);
  for (let e = 0; e < seconds.length; e++) { const f = seconds[e].focus, o = 4 * (seconds[e].n + OVERS - 1); if (!(followed[3] === tops.length - OVERS && f[0] === eyed[o] && Math.hypot(f[1] - eyed[o + 1], f[2] - eyed[o + 2], f[3] - eyed[o + 3]) < box[4])) same = false; }
  $run.rule=2;return asked(space, flat, open, lone, plain);
}finally{$run.rule=$r;$run.thing=$t}});
  const woken = (o, k, v = o[k]) => Object.defineProperty(o, k, { configurable: true, get: () => v, set: (x) => {const $r=$run.rule,$t=$run.thing;try{ if (v !== x) { v = x; by[9] = NaN; $run.rule=2;ear.wake();;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}} });;$run.rule=3; }
function asked(space, flat, open, lone, plain) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!same || !plain || stirs) {
  if (stirs) {
    let many = 0; pitch = -1; yaw = lit[4] = lit[5] = lit[6] = 0;
    for (const s of $havingAt($s15, "light/sun", "rotation")) { many++; pitch = s.rotation.x; yaw = s.rotation.y; linear(lit, 4, s.color, s.light.sun.intensity); lit[7] = s.light.sun.angle; }
    
    const cp = Math.cos(pitch); lit[0] = cp * Math.sin(yaw); lit[1] = -Math.sin(pitch); lit[2] = cp * Math.cos(yaw);
    if (many > 1 && !twice) Promise.reject(sentence("light-suns", new Error("light: a second thing has light/sun: a world has one sun, the last one met")));
    twice = many > 1;
  }
  next.set(lit); next[3] = +flat; next[8] = +(by[12] === 0 && !flat); if (flat && flatWoke[0] === 0) { flatWoke[0] = 1; gpu.writeBuffer(flatWoke); $later("light/flats.js", () => import("./flats.js")); }
  if (through.of !== null) through.of(next);
  const is = Math.max(next[4], next[5], next[6]); let alike = true;
  for (let k = 0; k < 12 && alike; k++) alike = next[k] === lightNow[k];
  if (!alike) { lightNow.set(next); gpu.writeBuffer(lightNow, 0, 12); }
  stirs = !alike || pitch !== by[4] || yaw !== by[5];
  { const was = Math.max(skyNow[4], skyNow[5], skyNow[6]);
    if (Math.abs(next[0] - skyNow[0]) + Math.abs(next[1] - skyNow[1]) + Math.abs(next[2] - skyNow[2]) > SKY_TURN || Math.abs(is - was) > 0.04 * Math.max(is, was) || (is === 0) !== (was === 0)) {
      const up = Math.min(Math.max((next[1] + 0.1) / 0.4, 0), 1); skyNow[0] = next[0]; skyNow[1] = next[1]; skyNow[2] = next[2]; skyNow[3] = up * up * (3 - 2 * up) * Math.min(is / 3, 1); skyNow[4] = next[4]; skyNow[5] = next[5]; skyNow[6] = next[6]; gpu.writeBuffer(skyNow);
    } }
  if (space === 0) return;
  let wide = followed[2];
  if (flat) {
    
    wide = spans();
    const line = wide / FLAT_PX, step = wide / WALK, cx = focusPlace[1], cy = focusPlace[2];
    if (!(Math.hypot(cx - kept[0], cy - kept[1]) <= wide)) { kept[0] = cx; kept[1] = cy; }
    for (let k = 0, o = 0; k <= SKIES; k++, o += 4) {
      const long = is === 0 ? 0 : Math.hypot(next[0], next[1]), slant = (k - 1 - (SKIES - 1) / 2) * SLANT;
      const wx = k ? Math.sin(slant) : long < 0.05 ? 0 : next[0] / long, wy = k ? Math.cos(slant) : long < 0.05 ? 0 : next[1] / long;
      const across = Math.round(((cy - kept[1]) * wx - (cx - kept[0]) * wy) / line) * line, along = Math.round(((cx - kept[0]) * wx + (cy - kept[1]) * wy) / step) * step;
      far[o] = wx; far[o + 1] = wy; far[o + 2] = kept[0] + wx * along - wy * across; far[o + 3] = kept[1] + wy * along + wx * across;
    }
    let alike = true;
    for (let i = 0; i < far.length && alike; i++) alike = far[i] === farNow[i];
    if (!alike) { farNow.set(far); gpu.writeBuffer(ringNow, FARS, far.length); }
  }
  const level = flat ? plane.z : followed[1];
  
  const eyes = flat || lone ? 0 : tops.length - OVERS;
  if (followed[0] !== open || followed[1] !== Math.fround(level) || followed[2] !== Math.fround(wide) || followed[3] !== eyes) { followed[0] = open; followed[1] = level; followed[2] = wide; followed[3] = eyes; gpu.writeBuffer(ringNow, FOLLOWED, 4); }
  foci.length = 0; for (let e = 0; e < seconds.length; e++) foci[seconds[e].n] = seconds[e].focus;
  
  if (!flat && (open === 0 || !lone)) while (moves.length < MLEVELS) moves.push(moving1(moves.length));
  for (let e = 0; e < seconds.length && !flat; e++) {
    suns[LEVELS] ??= sun1(LEVELS); while (suns.length <= LEVELS + 2 * seconds[e].n) { suns.push(sun1(suns.length)); moves.push(moving1(moves.length)); }
    while (tops.length < OVERS + seconds[e].n) tops.push(over1(tops.length));
  }
  held(4, pitch); held(5, yaw); held(6, !flat && is === 0 ? -1 : next[7]); held(7, +flat); held(8, flat ? plane.z : 0); held(10, suns.length - 1 + tops.length); held(11, moves.length); }
  const mine = followed[3] === 0 ? 0 : space; let said = eyesNow[3] !== Math.fround(mine);
  for (let k = 0; k < 3 && !flat; k++) if (eyesNow[k] !== Math.fround(focusPlace[k + 1])) { eyesNow[k] = focusPlace[k + 1]; said = true; }
  if (said) { eyesNow[3] = mine; gpu.writeBuffer(ringNow, 0, 4); }
  const went = box[5] = Math.hypot(focusPlace[1] - by[1], focusPlace[2] - by[2], focusPlace[3] - by[3]), to = (flat || eye.trackingRig ? null : eye.meets?.()) ?? focusPlace; walked = Math.hypot(to[1] - metBy[1], to[2] - metBy[2], to[3] - metBy[3]); if (walked !== walked) same = false;
  if (!(went < box[4] || (lone && box[4] >= 0))) same = false;
  if ((same && coming < 0 && roomy()) || canvas.getContext === undefined) return plain && lone && !stirs && woke && "loop";
  
  
  const dark = !flat && (!by[12] || Math.max(next[4], next[5], next[6]) === 0), count = Math.max(LEVELS, suns.length - 1), all = count + tops.length;
  sunLaid(flat, dark, open, count, all); if (!(same && dark)) movingLaid(flat, dark, open, to); footLaid(moves[FOOT].light.moving, flat); box[5] = walked = 0;
  if (same && roomy()) return;
  rowsSaid(flat);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


const yawBy = (d) => Math.abs(d) <= Math.PI ? d : d - 2 * Math.PI * Math.round(d / (2 * Math.PI));

function sunLaid(flat, dark, open, count, all) {
  by.set(focusPlace); box[4] = Infinity;
  const cp = Math.cos(pitch), turn = Math.abs(pitch - pitch0) + Math.abs(yawBy(yaw - yaw0) * cp); pitch0 = pitch; yaw0 = yaw; 
  if (fading >= 0 && (faded += turn / over) >= 1) parks();
  if (coming >= 0 && --left === 0) { const on = coming, was = lies[on]; lies[on] = lies[LEVELS]; lies[LEVELS] = was; same = false; coming = -1; fading = on; faded = 0; }
  whole = !same;
  for (let n = 0, on, laid, from = lead, moved = false; n < all; box[4] = Math.min(box[4], by[18 + on] = laid ? 0 : box[3]), n++) {
    on = n < count ? (from + n) % count : n; const k = on - count; laid = false;
    if (same && (box[3] = by[18 + on] - box[5]) > 0) continue;
    box[3] = Infinity;
    if (k < 0) {
      const own = on < LEVELS, t = suns[own ? lies[on] : on + 1], c = t.light.cascade, focus = dark ? null : own ? focusPlace : flat ? null : second(1 + ((on - LEVELS) >> 1));
      if (focus === null) { if (c.space !== NOWHERE) c.space = NOWHERE; if (own && (coming >= 0 || fading >= 0)) { parks(); box[4] = NaN; } continue; }
      
      const wide = box[0] = across(on, LEVELS, sides), deep = box[1] = flat ? 1 : DEEP + (redo[Math.min(on, LEVELS)] & 1) * AGAIN, other = Math.abs(c.deep - deep) > AGAIN, up = box[2] = flat || on >= LEVELS - 1 ? deep / 2 : Math.min(DEEP / 2, Math.max(NEAR * wide, NARROW * (sides[1] / sides[0]) * wide / PX / next[7]) + (INSIDE + ALONG) * wide), reach = 2 * up < deep ? 2 * up : 0;
      const dy = yawBy(yaw - c.yaw), off = Math.hypot(c.pitch - pitch, dy * cp), aside = PX * up / wide, old = Math.max(OLD, Math.min(AGED, next[7] / 2 * aside)) / aside, late = off + COMES * turn > 2 * old, turned = flat ? c.pitch !== 0 || c.yaw !== 0 : off > old;
      T0[0] = c.space; T0[1] = c.x; T0[2] = c.y; T0[3] = c.z; T0[4] = T0[6] = c.pitch; T0[5] = T0[7] = c.yaw;
      if (flat) T0[4] = T0[5] = 0; else if (turned) { T0[4] = pitch; T0[5] = yaw; }
      const leapt = own && !flat && c.deep !== 0 && (past(focus) || c.wide !== wide);
      const stands = own && !flat && c.deep !== 0 && c.space === focus[0] && !leapt, waits = stands && turned && !late;
      
      if (waits && !moved && coming < 0) {
        const mix = old / LEVELS, go = (old - mix) / off; T0[4] += (T0[4] - T0[6]) * go; T0[5] += dy * go;
        if (!lays(focus, false, other, fading < 0, false, SOON, 16, false, false)) { T0[4] = T0[6]; T0[5] = T0[7]; } else { const u = (suns[lies[LEVELS]] ??= sun1(LEVELS)), s = u.light.cascade; s.level = on; s.frames = COMES; s.space = T0[0]; s.x = +T0[1]; s.y = +T0[2]; s.z = +T0[3]; s.deep = deep; s.pitch = +T0[4]; s.yaw = +T0[5]; s.wide = wide; s.far = reach; coming = on; fading = -1; left = COMES; over = mix; laid = true; }
      } else if (waits) { T0[4] = T0[6]; T0[5] = T0[7]; }
      if (!laid && (laid = lays(focus, flat, !stands && (other || leapt), (turned && !waits) || other, moved, SLIDE, 16, true, false))) { c.space = T0[0]; c.x = +T0[1]; c.y = +T0[2]; c.z = +T0[3]; c.deep = deep; c.pitch = +T0[4]; c.yaw = +T0[5]; c.level = on; c.frames = 0; c.far = reach; if (own) c.wide = wide; if (fading === on || (coming === on && !waits)) parks(); }
      if (c.deep !== deep) { c.deep = deep; laid = true; }
    } else {
      const t = tops[k], o = t.light.over, focus = flat || by[12] !== by[12] || k < open ? null : k < OVERS ? focusPlace : second(k - OVERS + 1);
      if (focus === null) { if (o.space !== NOWHERE) o.space = NOWHERE; eyed[4 * k] = NaN; continue; }
      for (let i = 0; i < 4; i++) eyed[4 * k + i] = focus[i];
      const deep = OVER + OVER_MORE + (redo[k < OVERS ? k : LEVELS] & 1) * AGAIN;
      box[0] = k < OVERS ? OVER_SIDE[k] : OVER_SIDE2; box[1] = OVER; box[2] = OVER / 2;
      T0[0] = o.space; T0[1] = o.x; T0[2] = o.y; T0[3] = o.z; T0[4] = T0[6] = DOWN; T0[5] = T0[7] = 0;
      if ((laid = lays(focus, false, false, false, false, SLIDE, 16, true, true))) { o.space = T0[0]; o.x = +T0[1]; o.y = +T0[2]; o.z = +T0[3]; }
      if (o.deep !== deep) { o.deep = deep; laid = true; }
    }
    if (laid) { same = false; if (k < 0) { if (coming !== on) box[4] = NaN; if (!moved) { moved = true; lead = on + 1; } } }
  }
}



function footLaid(c, none) {
  const space = none ? NOWHERE : focusPlace[0]; if (c.space !== space) c.space = space; if (none) return; if (c.deep !== FOOT_DEEP) { c.deep = FOOT_DEEP; c.pitch = -DOWN; }
  
  for (let i = 0; i < 3; i++) { const by = MSIDE[FOOT] / FOOT_BLOCKS, a = Math.round(focusPlace[i + 1] / by) * by, n = "xyz"[i]; if (c[n] !== a) c[n] = a; }
}
function movingLaid(flat, dark, open, to) {
  for (let i = 0; i < 4; i++) metBy[i] = to[i];
  for (let level = 0; level < (same ? MOVES : moves.length); level++) {
    if (same && (rooms[level] -= walked) > 0) continue;
    const t = moves[level], c = t.light.moving, own = level < MOVES, was = c.deep;
    T0[0] = c.space; T0[1] = c.x; T0[2] = c.y; T0[3] = c.z; T0[6] = c.pitch; T0[7] = c.yaw;
    if (level === FOOT) continue;
    if (!own && level < MLEVELS) { const a = tops[level - ABOVE], o = a.light.over, y = o.y + OVER_MORE / 2, space = open === 0 ? o.space : NOWHERE; if (T0[0] !== space) c.space = space; if (T0[1] !== o.x) c.x = o.x; if (T0[2] !== Math.fround(y)) c.y = y; if (T0[3] !== o.z) c.z = o.z; if (was !== o.deep) { c.deep = o.deep; c.pitch = DOWN; } continue; }
    const focus = dark ? null : own ? to : flat ? null : second(1 + ((level - MLEVELS) >> 1));
    if (focus === null) { if (T0[0] !== NOWHERE) c.space = NOWHERE; rooms[level] = Infinity; continue; }
    const deep = flat ? 1 : Math.min(DEEP, MDEEP * 4 ** level), s = suns[own ? lies[level] : LEVELS + 1 + level - MLEVELS], q = s.light.cascade;
    const p = T0[4] = q.pitch, y = T0[5] = q.yaw;
    box[0] = across(level, MLEVELS, MSIDE); box[1] = deep; box[2] = own && !flat ? deep - (MINSIDE * MSIDE[MOVES - 1] + (0.5 - MINSIDE + ALONG) * MSIDE[level]) : deep / 2; box[3] = Infinity;
    if (lays(focus, flat, was !== deep, T0[6] !== Math.fround(p) || T0[7] !== Math.fround(y), false, MHOLD, 64, false, false)) { c.space = T0[0]; c.x = +T0[1]; c.y = +T0[2]; c.z = +T0[3]; c.deep = deep; c.pitch = p; c.yaw = y; box[3] = 0; }
    if (own) rooms[level] = box[3]; else box[4] = by[18] = Math.min(box[4], box[3]);
  }
}
function rowsSaid(flat) {
  shifted = false;
  for (let k = 0; k < MOVES; k++) if (whole || !(rooms[k] > 0)) { const t = moves[k], c = t.light.moving; ROWS[3] = c.x; ROWS[7] = c.y; ROWS[11] = c.z; rowed(sunsNow, 12 * (LEVELS + k), MSIDE[k], k, c.pitch, c.yaw, c.deep); }
  for (let k = whole || box[4] !== box[4] ? 0 : LEVELS; k < LEVELS; k++) { const t = suns[lies[k]], c = t.light.cascade; ROWS[3] = c.x; ROWS[7] = c.y; ROWS[11] = c.z; rowed(sunsNow, 12 * k, c.wide || sides[k], lies[k], c.pitch, c.yaw, c.deep); sideAt(k, c.wide || sides[k]); }
  firstAt();
  
  if (fading >= 0) { const t = suns[lies[LEVELS]], c = t.light.cascade; ROWS[3] = c.x; ROWS[7] = c.y; ROWS[11] = c.z; rowed(sunsNow, LEFT, c.wide || sides[fading], lies[LEVELS] + 8 * (fading + 1) + faded, c.pitch, c.yaw, c.deep); } else if (sunsNow[LEFT + 1] !== 0) { sunsNow[LEFT + 1] = 0; shifted = true; }
  
  if (shifted) { gpu.writeBuffer(ringNow, SUNS, HERS); shifted = false; for (let i = 0; i < HERS; i++) { const v = i === LEFT + 1 ? lies[LEVELS] : sunsNow[i]; if (eyesSuns[i] !== v) { eyesSuns[i] = v; shifted = true; } } }
  const most = seconds.length === 0 || flat ? 0 : Math.min(EYES, (suns.length - LEVELS - 1) >> 1);
  for (let j = 0, o = HERS; j < 2 * most && !same; j++, o += j & 1 ? 12 : 36) { const s = LEVELS + 1 + j, m = MLEVELS + j, a = suns[s], c = a.light.cascade, b = moves[m], d = b.light.moving; ROWS[3] = c.x; ROWS[7] = c.y; ROWS[11] = c.z; rowed(eyesSuns, o, SIDE2[j & 1], s, c.pitch, c.yaw, c.deep); ROWS[3] = d.x; ROWS[7] = d.y; ROWS[11] = d.z; rowed(eyesSuns, o + 24, SIDE2[j & 1], m, d.pitch, d.yaw, d.deep); }
  if (shifted) gpu.writeBuffer(eyesSuns, 0, HERS + 48 * most); shifted = false;
  for (let k = 0; k < OVERS && !same; k++) { const t = tops[k], o = t.light.over; ROWS[0] = o.x; ROWS[1] = o.y + OVER_MORE / 2; ROWS[2] = o.z; ROWS[3] = o.deep; for (let i = 0; i < 4; i++) if (topsNow[4 * k + i] !== ROWS[i]) { topsNow[4 * k + i] = ROWS[i]; shifted = true; } }
  if (shifted) gpu.writeBuffer(ringNow, TOPS, 4 * OVERS);
}


const DISC8 = Array.from({ length: 8 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 8), a = i * 2.39996323; return `vec2f(${(r * Math.cos(a)).toFixed(5)}, ${(r * Math.sin(a)).toFixed(5)})`; });

const GATHERS = (1 / 512 - 0.5).toFixed(8);

const exact = (x) => (Number.isInteger(x) ? x.toFixed(1) : String(x)), SHY = exact(0.03 / DEEP);
const sunTurn = (n, of, own = !of || n === "3u", next = `min(k + 2u - ${n}, end)`) => `let c = min(k + 3u - ${n}, end); ${of && own ? "var q = held; if (q.w < 0.0) { q = sunIn(from, c); } else { sunInView_ = heldView; }" : "let q = sunIn(from, c);"} ${of ? `let on = q.xy${n === "0u" ? "" : " + sunInView_ * lean"}` : "let lean = sunInAside(c, lightNow.toSun) * a.stood; let on = q.xy + sunInView_ * lean"}; let near = q.z - textureGather(sunDepth, nearestSampler, on);
    a = SunMet_(vec4f(0.0), vec2f(0.0${own ? ", step(0.0, q.w)" : ""}), 0.0);
    if (!all(near < vec4f(${SHY}))) { ${of ? "hit = true; " : ""}a = sunMet(near, on, ${own ? "a.seen.y" : "step(0.0, q.w)"}, lean, normal, c, select(0.35, 0.0, ${n} == 3u), past, ${next}); parts += a.parts; ${of && !own ? `lean = vec2f(0.0); if (a.stood > 0.0) { lean = sunInAside(${next}, lightNow.toSun) * a.stood; } } else { lean = vec2f(0.0); }` : "}"}
    if (${n} < 3u) { seen = a.seen; } if (${n} == 1u) { over = a.seen; }`;
const sunStandsText = (of) => `fn sunStands${of}(at: vec3f, normal: vec3f, up: vec3f, k: u32, last: u32, band: f32${of ? ", held: vec4f, heldView: vec2f" : ""}) -> f32 {
  let end = last - 1u; let half = 0.5 * lightNow.sunAngle; let four = k + 3u <= end; let many = select(3.0, 4.0, four); let k1 = min(k + 1u, end); let k2 = min(k + 2u, end); let texel = sunShare_(k);
  let own = sunSide(k); let wide = sunSide(k1); let wide2 = sunSide(k2); let span = sunSide(min(k + 3u, end)) * texel; let from = at + up * (own * texel);
  // (what its own picture sees is one part, what the wider see past that the other: in the hand-on band, by what the next level's sees)
  let past = mix(sunSees_(k, own), sunSees_(k1, wide), band);
  // (from the widest down, each by what the one over it met, as far off as its own sees; the last stands for those there are none of, asked once where it met nothing. ONE PLACE IN A LOOP; the gather's, Laid_, four in line: one that met says the next's lean and, over the place's own, its open share; a far place asks again behind one)
  var a = SunMet_(vec4f(0.0), vec2f(0.0), 0.0); var parts = a.parts; var seen = a.seen; var over = a.seen;
  ${of ? `var hit = false; var lean = vec2f(0.0);
  if (four) { ${sunTurn("0u", of)} }
  { ${sunTurn("1u", of)} }
  if (k1 < k2 || a.parts.y + a.parts.w > 0.0) { ${sunTurn("2u", of)} } else { lean = vec2f(0.0); }
  if (k < end || hit) { ${sunTurn("3u", of)} }` : `for (var n = u32(!four); n < 4u; n++) {
    if (n == 2u && !(k1 < k2 || a.parts.y + a.parts.w > 0.0)) { a.stood = 0.0; continue; }
    ${sunTurn("n")}
  }`}
  // (a place nothing stands before is lit; one with all round it met, nearer than half a texel of the widest of them, is shut. Neither reads the disc)
  if (parts.y >= many - 0.001 && half * parts.x < 0.25 * many * span) { return 0.0; }
  if (parts.y + parts.w <= 0.0) { return 1.0; } var lit = 1.0; var nigh = 1.0; let round = smoothstep(0.0, 0.5, parts.y + parts.w); let both = parts.y > 0.0 && parts.w > 0.0;
  let wider = sunRatio() * texel * ${NARROW / 2}.0; let sees = sunSeen_(k); let by = max(sunBehind_(a.seen), sunBehind_(seen)); let shows = 1.0 - (1.0 - a.seen.y) * vec2f(by, max(by, sunBehind_(over)));
  let least = ${LEAST / 2} * texel * mix(own, wide, band);
  // (what is far; what is near; and where there are both, how much of what the near's read met is the far's: what is near is known by what shows beside it)
  for (var i = 0; i < 3 && lit > 0.0; i++) {
    let met = select(parts.xy, parts.zw, i == 0); if (met.y <= 0.0 || (i == 2 && !both)) { continue; } let gap = met.x / met.y;
    // (where an edge is wider than what the gathers reach it narrows, as the place leaves what is met, to the level's least; in the hand-on band it widens to the next level's. It is read in a level that sees it)
    let soft = half * gap; let reach = max(soft * mix(1.0, round, smoothstep(0.5 * span, span, soft)), least); let asks = max(reach / wider, gap / sees);
    let j = min(k + u32(asks > own) + u32(asks > wide) + u32(asks > wide2), end);
    // (in the hand-on band the place's own level and the next share the edge, so a line of the eye's way shows in none)
    var part = 0.0; let next = select(j, k1, j == k && band > 0.0);
    for (var q = j; q <= next; q++) { let side = sunSide(q); part += sunInDisc(at, normal, q, side, clamp(reach, select(${NARROW / 2}.0, ${LEAST / 2}, j == k) * texel * side, wider * side), gap, past * select(select(1.33, 0.75, i == 0), 0.0, i == 1)) * select(1.0, abs(f32(k1 - q) - band), next > j); }
    if (i == 2) { part = mix(1.0, nigh / max(part, 0.0001), smoothstep(0.02, 0.1, part)); } else if (i == 1 && both) { nigh = part; continue; }
    if (j > k) { part *= select(shows.x, shows.y, j > k + 1u); }
    lit = min(lit, part);
  }
  // (what the gathers met little of shuts as little: a stud thinner than a texel is met in its own texel alone, and the disc, wider, ended at that texel's side)
  return mix(1.0, lit, round);
}
// Compare before interpolation. Depth rises in the opposite direction
// to InRise (which measures blocker gap), including sub-texel phase.
fn dustCoverage_(z:vec4f, xy:vec2f, shift:vec2f, ref:f32, rise:vec2f)->f32{
  let f=fract(xy+shift-${.5-1/512});
  let gap=vec4f(rise.y,rise.x+rise.y,rise.x,0.)+dot(rise,shift-f);
  let light=step(vec4f(ref)-clamp(gap,vec4f(-.005),vec4f(.005)),z);
  return mix(mix(light.w,light.z,f.x),mix(light.x,light.y,f.x),f.y);
}
`, sunShadesText = (of) => `fn sunShades${of}(at: vec3f, normal: vec3f) -> f32 {
  // (roofed: the sun has no picture on this device, and is shaded by what stands over the place)
  if (lightNow.roofed > 0.5) { return skyAbove(at + normal * 0.06); }
  var k = 0u; var last = ${LEVELS}u; var own = true; var m = 0u; var mLast = ${MOVES}u;
  if (!isEye) { let e = sunEye_(at); if (e != 0u) { if (e == NOEYE_) { return 1.0; } k = ${LEVELS - 2}u + 2u * e; last = k + 2u; m = ${MLEVELS - 2}u + 2u * e; mLast = m + 2u; own = false; } }
  let far = distance(at, followedAt()); let wide = movingWide_(at, far); let lean = dot(normal, lightNow.toSun); let off = ${exact(LIFT)} * (0.3 + 0.8 * (1.0 - clamp(lean, 0.0, 1.0))); let up = lightNow.toSun * (off * clamp(lean, 0.05, 1.0));
  // (A LEVEL ANSWERS WHERE ITS BOX HOLDS THE PLACE: behind a fast eye, one picture made at a time, it holds none of the road ahead and answers sun under a roof: the next wider is asked. held: the gather's place in it)
  ${of ? "var held = vec4f(-1.0); " : ""}if (own) { k = sunFirst(far); m = movingFirst(wide); for (var j = k; j < ${LEVELS - 1}u; j++) { ${of ? "let p = sunIn(at + up * sunTexel(j), j); if (!(p.w" : "if (!(sunIn(at, j).w"} < ${(0.5 - INSIDE - HOLD).toFixed(4)})) { ${of ? "held = p; " : ""}break; } k = j + 1u; } }
  // Antithetic strata: even when a world patch changes, the kernel's
  // centroid doesn't move. No frame index, cascade origin or screen seed.
  let soften=smoothstep(2.,7.,far);
  let cell=vec3i(floor(at*3.));
  let jitter=hash(bitcast<u32>(cell.x)^bitcast<u32>(cell.y)*1664525u,bitcast<u32>(cell.z)).xy;
  let axis=normalize(vec2f(1.,jitter.x*2.-1.));
  let crossAxis=vec2f(-axis.y,axis.x);
  var transmission=1.;
  let n = clamp(lean, 0., 1.);
  // A nearest texel can sit half a diagonal uphill of the receiver.
  // Use geometric slope for the clearance, not stochastic dust normals.
  let slopeBias=select(.78*(1.-n),.76*sqrt(max(0.,1.-n*n)),partShade);
  let push = normal * slopeBias + lightNow.toSun * .32;
  for(var layer=k; layer<last; layer++){
    let pitch=sunTexel(layer);
    let p=sunIn(at+push*pitch,layer);
    if(p.w<=0.){continue;}
    let ref=p.z-(.022+select(.22,.36,partShade)*pitch)/${DEEP}.0;
    let dims=vec2f(textureDimensions(sunDepth));
    let xy=p.xy*dims;
    let fade=soften;
    var openFraction=1.;
    if(fade>0. && p.w>2.5*sunShare_(layer)){
      let rise=sunInRise(layer,sunSide(layer),normal)*sunShare_(layer);
      if(fade<1.){
        let g=textureGather(sunDepth,nearestSampler,p.xy);
        let centre=step(ref,textureLoad(sunDepth,vec2i(floor(xy)),0));
        openFraction=mix(centre,dustCoverage_(g,xy,vec2f(),ref,rise),fade);
      }else{
        let radius=(mix(.48,1.18,smoothstep(5.,26.,far)))*(.92+.16*jitter.y)*smoothstep(7.,12.,far);
        let u=axis*radius;let v=crossAxis*radius;
        let g0=textureGather(sunDepth,nearestSampler,p.xy+(u)/dims);
        let g1=textureGather(sunDepth,nearestSampler,p.xy+(-u)/dims);
        let g2=textureGather(sunDepth,nearestSampler,p.xy+(v)/dims);
        let g3=textureGather(sunDepth,nearestSampler,p.xy+(-v)/dims);
        openFraction=.25*(dustCoverage_(g0,xy,u,ref,rise)+
                     dustCoverage_(g1,xy,-u,ref,rise)+
                     dustCoverage_(g2,xy,v,ref,rise)+
                     dustCoverage_(g3,xy,-v,ref,rise));
      }
    }else{openFraction=step(ref,textureLoad(sunDepth,vec2i(floor(xy)),0));}
    transmission=min(transmission,openFraction);
    if(transmission<=0.){return 0.;}
    // A low sun can put a distant caster outside the fine slice even
    // while its receiver is inside. Check the longer views for detached
    // blockers only; never multiply a coarse copy of contact shade.
    if(own && layer<2u){
      for(var outer=layer+1u;outer<last;outer++){
        let stepSize=sunTexel(outer);
        let sampleAt=sunIn(at+push*stepSize,outer);
        if(sampleAt.w<=2.*sunShare_(outer)){continue;}
        let roof=textureGather(sunDepth,nearestSampler,sampleAt.xy);
        let gap=(vec4f(sampleAt.z)-roof)*${DEEP}.0;
        let clearance=max(.55,stepSize*5./max(.16,n));
        if(all(gap<=vec4f(clearance))){continue;}
        let occluded=smoothstep(vec4f(clearance),vec4f(clearance*1.5),gap);
        let frac=fract(sampleAt.xy*dims-.5);
        let cover=mix(mix(occluded.w,occluded.z,frac.x),mix(occluded.x,occluded.y,frac.x),frac.y);
        transmission=min(transmission,1.-cover);
        if(transmission<=0.){return 0.;}
      }
    }
    break;
  }
  // The two finest moving maps have a short depth range: ask the
  // next level for blockers in front of the near plane, not for a blur.
  var point=at+normal*select(0.,.012,partTold>0.);
  for(var layer=m;layer<mLast;layer++){
    let pitch=movingTexel(layer);
    let p=movingIn(point+push*pitch,layer);
    if(p.w<=0.){continue;}
    let reach=movingDeep_(layer);
    let ref=p.z-max(movingShy_(layer),.000017*reach)/reach;
    let dims=vec2f(textureDimensions(sunMoving));
    let xy=p.xy*dims;
    let fade=smoothstep(4.,11.,far);
    var openFraction=1.;
    if(sandReceiver && p.w>3.*movingShare_(layer)){
      // Four overlapping bilinear footprints, fixed to light space. Keep
      // contact crisp, soften the outline of raised steel on the sand.
      let d=clamp(.049/pitch,.58,1.26);
      let rise=movingInRise(layer,movingSide(layer),normal)*movingShare_(layer);
      let u=vec2f(d,.37*d);let v=vec2f(-u.y,u.x);
      let a=textureGather(sunMoving,nearestSampler,p.xy+u/dims);
      let b=textureGather(sunMoving,nearestSampler,p.xy-u/dims);
      let c=textureGather(sunMoving,nearestSampler,p.xy+v/dims);
      let e=textureGather(sunMoving,nearestSampler,p.xy-v/dims);
      openFraction=.25*(dustCoverage_(a,xy,u,ref,rise)+dustCoverage_(b,xy,-u,ref,rise)+dustCoverage_(c,xy,v,ref,rise)+dustCoverage_(e,xy,-v,ref,rise));
    }else if(brassRadius>0. && p.w>2.5*movingShare_(layer)){
      // The walker casts from a coarser, parallel die. Resolve its depth
      // uncertainty before interpolation, not as jumping binary texel tests.
      let z4=textureGather(sunMoving,nearestSampler,p.xy);
      let gap=(vec4f(ref)-z4)*reach;
      let tolerance=brassRadius*(1.25+1.6*(1.-n))+.34*pitch;
      let cover=smoothstep(vec4f(.54*tolerance),vec4f(2.2*tolerance),gap);
      let f=fract(xy-.5);
      openFraction=1.-mix(mix(cover.w,cover.z,f.x),mix(cover.x,cover.y,f.x),f.y);
    }else if(fade>0. && p.w>2.5*movingShare_(layer)){
      let rise=movingInRise(layer,movingSide(layer),normal)*movingShare_(layer);
      if(fade<1.){
        let g=textureGather(sunMoving,nearestSampler,p.xy);
        let centre=step(ref,textureLoad(sunMoving,vec2i(floor(xy)),0));
        openFraction=mix(centre,dustCoverage_(g,xy,vec2f(),ref,rise),fade);
      }else{
        let radius=(mix(.28,.86,smoothstep(10.,40.,far)))*(.92+.16*jitter.y)*smoothstep(11.,18.,far);
        let u=axis*radius;let v=crossAxis*radius;
        let g0=textureGather(sunMoving,nearestSampler,p.xy+(u)/dims);
        let g1=textureGather(sunMoving,nearestSampler,p.xy+(-u)/dims);
        let g2=textureGather(sunMoving,nearestSampler,p.xy+(v)/dims);
        let g3=textureGather(sunMoving,nearestSampler,p.xy+(-v)/dims);
        openFraction=.25*(dustCoverage_(g0,xy,u,ref,rise)+
                     dustCoverage_(g1,xy,-u,ref,rise)+
                     dustCoverage_(g2,xy,v,ref,rise)+
                     dustCoverage_(g3,xy,-v,ref,rise));
      }
    }else{openFraction=step(ref,textureLoad(sunMoving,vec2i(floor(xy)),0));}
    transmission=min(transmission,openFraction);
    if(transmission<=0.){return 0.;}
    if(layer>=2u){break;}
    // Do not walk backwards into the preceding depth slice on rounding.
    point+=lightNow.toSun*max(0.,p.z*reach);
  }
  return transmission;
}`;

const times = (first, k) => `${exact(first)} * f32(1u << (${Math.log2(RATIO)}u * ${k}))`;
const sideText = (name, n, own, px, px2) => `fn ${name}Side(k: u32) -> f32 { if (!isEye) { return select(${own(`min(k, ${n - 1}u)`)}, ${times(SIDE2[0], "(k & 1u)")}, k >= ${n}u); } return ${own("k")}; }
fn ${name}Share_(k: u32) -> f32 { if (!isEye) { return select(${px}, ${exact(1 / px2)}, k >= ${n}u); } return ${px}; }
fn ${name}Texel(k: u32) -> f32 { return ${name}Side(k) * ${name}Share_(k); }
`;







const AT = [..."fghi"].flatMap((v) => [..."xyzw"].map((c) => v + "." + c)), four = (n) => (n > 4 ? `mat${n / 4}x4f` : "vec4f"), reads = (of, w, n) => AT.slice(0, n).map((p, i) => `let ${of[0]}${i} = ${of}InRead(${w}, ${p}); `).join(""), read = (c, n) => `${four(n)}(${AT.slice(0, n).map((p, i) => c + i)})`;
const LAID = "let a = sunLine_(o); let b = sunLine_(o + 1u); let c = sunLine_(o + 2u); let d = at - vec3f(a.w, b.w, c.w);", laid = (v) => `vec3f(dot(a.xz, ${v}.xz) - b.y * ${v}.y, dot(b.xyz, ${v}), dot(c.xyz, ${v}))`;
const inText = (of, tex, row, leaves, n, shy, deep, name = `${of}In`) => `var<private> ${name}View_: vec2f; var<private> ${name}Walk_: array<mat3x2f, ${n}>; var<private> ${name}Now_: mat3x2f;
fn ${name}(at: vec3f, k: u32) -> vec4f {
  let o = ${row}(k); ${LAID}
  let t = 0.5 + ${laid("d")}; let view = ${tex}_camera[sunLies_(a.y)].viewport; ${name}View_ = view.zw;
  return vec4f(view.xy + t.xy * view.zw, min(t.z, 1.0), select(0.5 - max(abs(t.x - 0.5), abs(t.y - 0.5)), 0.0, t.z <= 0.0));
}
fn ${name}Walk(at: vec3f, way: vec2f) { for (var k = 0u; k < ${n}u; k++) {
  // (a way along a side meets it nowhere near)
  let o = ${row}(k); ${LAID} let t = 0.5 + ${laid("d")}.xy; let m = ${laid("vec3f(way, 0.0)")}.xy; let i = 1.0 / select(m, vec2f(1e-9), abs(m) < vec2f(1e-9)); let on = (0.5 - t) * i; let off = abs(0.496 * i); let l = on - off; let h = on + off; let view = ${tex}_camera[sunLies_(a.y)].viewport;
  ${name}Walk_[k] = mat3x2f(view.xy + t * view.zw, m * view.zw, vec2f(max(l.x, l.y), min(h.x, h.y)));
} }
fn ${name}Read(w: mat3x2f, far: f32) -> f32 { return textureSampleCompareLevel(${tex}, shadowSampler, w[0] + w[1] * far, 0.9995); }
fn ${name}Holds(far: f32, end: f32) -> bool {
  var w = ${name}Now_;
  if (far < w[2].x || far >= w[2].y) {
    var to = 1e30; w[1] = vec2f(0.0);
    for (var k = 0u; k < ${n}u; k++) { let s = ${name}Walk_[k]; if (far < s[2].x) { to = min(to, s[2].x); } else if (far < s[2].y) { w = s; to = min(to, s[2].y); break; } }
    w[2] = vec2f(far, to); ${name}Now_ = w;
  }
  return (end < w[2].y) & (dot(w[1], w[1]) != 0.0);
}
fn ${name}Open(far: f32) -> f32 { if (${name}Holds(far, far)) { return ${name}Read(${name}Now_, far); } return 1.0; }
${[4, 8].map((n) => `fn ${name}Opens${n}(f: vec4f${n > 4 ? ", g: vec4f" : ""}) -> ${four(n)} { if (${name}Holds(f.x, ${AT[n - 1]})) { let w = ${name}Now_; ${reads(of, "w", n)}return ${read(of[0], n)}; } return ${four(n)}(${AT.slice(0, n).map((p) => `${name}Open(${p})`)}); }`).join("\n")}
fn ${name}Aside(k: u32, way: vec3f) -> vec2f { let o = ${row}(k); let a = sunLine_(o); let b = sunLine_(o + 1u); return vec2f(dot(a.xz, way.xz) - b.y * way.y, dot(b.xyz, way)); }
fn ${name}Rise(k: u32, side: f32, normal: vec3f) -> vec2f { return ${name}Aside(k, normal) * (-side * side / (max(dot(normal, lightNow.toSun), 0.05) * ${deep})); }
fn ${name}Gaps(nigh: vec4f, t: vec2f, k: u32, rise: vec2f, lean: vec2f) -> vec4f {
  let r = rise * ${of}Share_(k); let up = dot(rise, lean) - dot(r, t); return (nigh - max(vec4f(r.y, r.x + r.y, r.x, 0.0) + up, vec4f(0.0))) * ${deep} - ${shy};
}
fn ${name}Tap(v: vec2f, q: mat3x2f, e: vec3f) -> f32 { return textureSampleCompareLevel(${tex}, shadowSampler, q[0] + v * q[1], e.x - clamp(e.y + dot(q[2], v), 0.0, e.z)); }
fn ${name}Disc(at: vec3f, normal: vec3f, k: u32, side: f32, reach: f32, gap: f32, past: f32) -> f32 {
  let n = clamp(dot(normal, lightNow.toSun), 0.05, 1.0); let lift = (0.6 + 1.6 * (1.0 - n)) / n * side * ${of}Share_(k); let face = clamp(0.5 * gap - sqrt(1.0 - n * n) / n * reach, 0.0, lift); let before = max(face, past);
  ${leaves ? "let left = sunLeft_(k); var all = 0.0; for (var q = 0u; q <= u32(left > 0.0); q++) { sunOld_ = q == 1u; " : "var all = 1.0; {"} let p = ${name}(at + normal * ((lift - face) * n), k); var sum = 8.0; if (p.w > 0.0) {
    let d = reach / side; let lean = ${name}Aside(k, lightNow.toSun) * gap; let rise = ${name}Rise(k, side, normal);
    let q = mat3x2f(p.xy + ${name}View_ * lean, ${name}View_ * d, rise * d); let e = vec3f(p.z - (${shy} + before) / ${deep}, dot(rise, lean), max(0.5 * gap - before, 0.0) / ${deep});
    sum = ${DISC8.map((v) => `${name}Tap(${v}, q, e)`).join(" + ")};
  } ${leaves ? "all += sum * 0.125 * select(1.0 - left, left, sunOld_); } sunOld_ = false;" : "all = sum * 0.125; }"}
  return all;
}
fn ${name}Reads(at: vec3f, k: u32) -> vec2f {
  let p = ${name}(at, k); if (p.w <= 0.01) { return vec2f(0.0); }
  return vec2f(1.0, textureSampleCompareLevel(${tex}, shadowSampler, p.xy, p.z - (0.05 + 2.0 * ${of}Texel(k)) / ${deep}));
}
`;



const PER = OVER_PX / BLOCK_PX, REACH = (2 / BLOCK_PX).toFixed(7);
const overText = (name, moves) => `${squareText(`${name}Tops`, moves)}fn ${name}(p: Pixel) -> vec4f {
  let k = p.px.x / ${BLOCK_PX}u; let q = vec2u(p.px.x % ${BLOCK_PX}u, p.px.y);
  // (no load here: an Adreno 6xx reads nothing by one behind a road that samples)
  if (k >= ${OVERS}u) {
  ${WIDES.map(([reach, px, n], k) => {
    const on = `if (p.px.x >= ${wideX(k)}u && p.px.x < ${wideX(k + 1)}u && p.px.y < ${px}u)`, tile = `vec2u(p.px.x - ${wideX(k)}u, p.px.y)`;
    return moves ? `${on} { return ${partsText(k, tile)}; }` : `${on} { var sum = vec2f(0.0); for (var i = 0u; i < ${n * n}u; i += 4u) { sum += ${name}Tops(${OVERS - 1}u, (vec2f(${tile}) + 0.5) * ${(1 / px).toFixed(7)}, ${(reach / SQUARE).toFixed(7)}, ${n}.0, f32(i)); } return vec4f(sum / ${4 * n * n}.0, 0.0, 1.0); }`;
  }).join("\n  ")}
  return vec4f(0.0); }
  ${moves ? `if (overRests_(k, max(${PER}u * q, vec2u(${3 * PER / 2}u)) - ${3 * PER / 2}u, ${PER}u * q + ${2 * PER}u)) { return textureSampleLevel(overStood, nearestSampler, (vec2f(p.px) + 0.5) * vec2f(${1 / FLAT_PX}, ${1 / BLOCK_PX}), 0.0); }
  ` : ""}let t = (vec2f(q) + 0.5) * ${(1 / BLOCK_PX).toFixed(7)}; let own = ${name}TopsOne(k, t); let sum = ${name}Tops(k, t, ${REACH}, 3.0, 0.0) + ${name}Tops(k, t, ${REACH}, 3.0, 5.0) + vec2f(dot(own, vec4f(1.0)), dot(own, own));
  return vec4f(sum / 36.0, most4_(own), 1.0);
}
`;


const skyText = (name, told, adds = "", ends = "") => `fn ${name}(at: vec3f) -> f32 {
  if (lightNow.flat > 0.5) { return flatSky(at.xy); }
  if (!isEye) { let e = eyeAt(at); if (e != 0u) { return skySecond(at, e); } }
  let far = distance(at, followedAt()); var sum = 0.0; var had = 0.0; var shut = 0.0; var ups = 0.0;
  if (far >= ${(INSIDE * OVER_SIDE[OVERS - 1]).toFixed(1)}) { return 1.0; }
  for (var k = u32(ringNow[${FOLLOWED / 4}].x); k < ${OVERS}u; k++) {
    if (!(had < 1.0)) { break; }
    // (a picture the place lies past is left before the place is laid in it)
    let side = overSide[k]; if (far >= ${INSIDE} * side) { continue; }
    let p = overIn_(at, k); let t = p.xy;
    let edge = min(min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)), ${INSIDE} - far / side);
    // (A PLACE UNDER A PICTURE'S DEPTH IS UNDER THE TOPS THE PICTURE HOLDS OVER IT: overAt holds its depth to the picture's last.
    // Said open, as a place past the picture's sides is, every way of the light that comes round that left its box downward
    // through no surface brought the whole sky: the room behind a wall and under a floor was lit from below)
    if (edge <= 0.0 || p.z <= 0.0) { continue; }
    let r = textureSampleLevel(overBlock, linearSampler, vec2f((f32(k) + clamp(t.x, ${(0.5 / BLOCK_PX).toFixed(5)}, ${(1 - 0.5 / BLOCK_PX).toFixed(5)})) * ${BLOCK_PX / FLAT_PX}, t.y), 0.0);
    // (not filled yet: an open sky)
    var open = 1.0; var up = 0.0; ${told}
    let part = clamp(edge / ${FADE}, 0.0, 1.0) * (1.0 - had); let lost = (1.0 - open) * part; sum += lost; had += part; ${adds}
  }
  ${ends}
  return 1.0 - sum;
}
`;

const walk = (name, size, unit, read, ends, fours, halves, open, spot, shut, own = "") => `fn ${name}Half(h: vec3f, o: vec2f, along: vec2f, e: vec3f) -> vec3f { let size = ${size}; let mid = (h.x + h.y) * 0.5; let m = ${read}o + along * mid${ends}; return select(vec3f(mid, h.yz), vec3f(h.x, mid, m), m > e.x - e.y * mid && m < e.z); }
fn ${name}(at: vec3f, normal: vec3f, way: vec3f, rough: f32, fine: f32, dots: f32, count: i32) -> vec4f {
  // (NO OTHER CAMERA WALKS THE PICTURE: the walk is in no program of a pass that says one)
  if (isEye) {
  let d = at - mainCamera.at; let z = dot(d, mainCamera.forward); let ahead = dot(way, mainCamera.forward);
  if (fine <= 0.0 || lightNow.flat > 0.5 || mainCamera.fov == 0.0 || ahead <= 0.0 || z <= 0.0) { return vec4f(0.0); }
  let s = seenBy(); let size = ${size};${unit} let across = vec2f(dot(d, mainCamera.right), dot(d, mainCamera.up)); let goes = vec2f(dot(way, mainCamera.right), dot(way, mainCamera.up));
  let from = (s.middle + s.reach * across / z) * size; var along = (s.middle + s.reach * (across + goes) / (z + ahead)) * size - from; let long = length(along); if (long < 0.001) { return vec4f(0.0); }
  along /= long; let nigh = unit / z; let less = unit * ahead / (z * (z + ahead) * long); let leans = select(along, vec2f(0.00001), abs(along) < vec2f(0.00001)); let room = select(-from, size - from, leans > vec2f(0.0)) / leans;
  let ends = min(nigh / less, ${fours ? "room.y" : "min(room.x, room.y)"}) - 0.01; let px = vec2u(from * 4.0); let starts = select(0.0, dots * f32((((px.x & 3u) * 4u + (px.y & 3u)) * 7u) & 15u) / 16.0, dots > 0.0);
  // (THE WAY GOES FROM THE EYE: what stands nearer than where it begins, a lantern over the near water before a place far out, is met by none of it, however deep it may be. A two hundredth of that, two texels of a picture 400 high, and a tenth of a meter are the picture's own doubt)
  let most = nigh * (1.005 + 0.1 / z);
  let each = 1.0 / f32(count); ${fours ? `var i = count; var top = vec2f(0.0); var last = vec2f(0.0);
  // (a loop that ends at a number is counted once, and one whose end a compiler is not told twice more at every turn)
  for (var g = 0; g < ${MOST / 4}; g++) {
    if (4 * g >= count) { break; }
    let part = (vec4f(1.0, 2.0, 3.0, 4.0) + f32(4 * g) - starts) * each; let out = ends * part * part; let what = vec4f(${[..."xyzw"].map((k) => `${read}from + along * out.${k}${ends}`).join(", ")}); let asked = part < vec4f(1.0 + 0.5 * each); let is = (what > nigh - less * out) & asked;
    let seen = asked & !(is | vec4<bool>(false, is.x, is.x | is.y, is.x | is.y | is.z));
    ${[..."xyzw"].map((k) => `if (seen.${k}) { last = vec2f(out.${k}, what.${k}); if (what.${k} > 0.0) { top = last; } }`).join(" ")}
    if (any(is)) { i = 4 * g + select(select(select(3, 2, is.z), 1, is.y), 0, is.x); break; }
  }
  let by = max(f32(i) - starts, 0.0) * each; var was = ends * by * by;` : "var was = 0.0;"} var clear = was; var past = most; var hit = false; var lies = vec4f(0.0);
  for (${fours ? "" : "var i = 0"}; i < count; i++) {
    let part = (f32(i) + 1.0 - starts) * each; let out = ends * part * part; let stands = ${read}from + along * out${ends};
    ${fours ? "last = vec2f(out, stands); " : ""}if (stands <= nigh - less * out) { clear = out; past = most;${fours ? " if (stands > 0.0) { top = last; }" : ""} } else if (stands < past) {
      var h = vec3f(was, out, stands); let e = vec3f(nigh, less, past); ${`h = ${name}Half(h, from, along, e); `.repeat(halves)}let near = h.x; let far = h.y; let met = h.z;
      let first = nigh - less * near; let deep = unit / met; let gone = (nigh - met) / less; let spot = from + along * select(clamp(gone, near, far), far, gone < near); let uv = spot / size;
      // (a way that comes to the thing behind its face is laid at the thing's first pixel)
      // (how far behind the thing's face the way comes to it, past what the way gains of depth since it was last seen before all that stands: some meters a texel, low over a water. A THING IS AS DEEP AS IT IS LONG ALONG THE WAY: one that
      // ends sooner, an oar, is gone by, and neither it nor what lies within a tenth of it is asked again till the way is seen before all that stands. Within a texel's width of its face, which is all the picture tells, the way is at the face)
      let grain = deep / (abs(s.reach.y) * size.y); let behind = unit / first - deep - 2.0 * unit * (far - min(clear, near) + 1.0) * less / (first * first);
      if (behind > grain && ${read}from + along * min(far + behind / grain, ends)${ends} < 0.9 * met) { past = 0.9 * met; }
      // (what lies under the face's plane is not mirrored; of a face the picture itself shows, what it cannot tell from that: 6 cm and a texel's reach there)
      // (WHAT IS MET IS SHOWN BEHIND THE WALK, which ends there: a D3D compiler works longest over what a loop holds. lies: its pixel, what stands there, the pixels past it its own picture is read at)
      else if (dot(mainCamera.at + seenWay(uv, s) * deep - at, normal) > mix(-0.5, 1.0, dots) * grain + 0.06 * dots) { hit = true; lies = vec4f(spot, met, select(0.0, 3.0, gone < near)); break; }
    }
    was = out;
  }${fours ? `
  // (NO STEP LEAPS OVER A TOP. The steps grow, and the last is a sixth of the way: a hill whose top stood between two of them was met by none, and the sky lay on the water from there on, in a line as level as the steps are. So where nothing was met, what was seen last behind the way (top) is asked again where the way comes as far as that: there it is met, or the way is over it, or what stands there is farther and is asked in its turn.
  // WHERE THE WAY IS LOST before it comes so far, as it goes over the glass's top or behind what is nearer than where it began, what was seen last goes on, the less surely the farther the way has yet to go; and where a thing hides the way's whole end, the water at that thing's foot mirrors the thing. One that leaves by a side goes on up along that side. The sky there was a block beside the dark of a near hill and a band down each side of the glass, that moved as the eye did)
  var share = 1.0;
  if (!hit) {
    share = 0.0; var w = top;
    for (var k = 0; k < 3; k++) {
      if (w.y <= 0.0) { break; } let out = (nigh - w.y) / less; let on = out < ends; let stands = select(last.y, ${read}from + along * min(out, ends)${ends}, on);
      if (stands <= 0.0) { break; } if (!on || stands >= most) { share = w.y / (nigh - less * w.x); break; }
      let met = stands > 0.98 * w.y; w = vec2f(out, stands); if (met) { share = 1.0; break; }
    }
    if (last.y >= most) { let hides = smoothstep(0.5, 0.9, nigh / last.y); if (hides > share) { share = hides; w = last; } }
    if (share > 0.0) { let deep = unit / w.y; let spot = from + along * w.x; hit = dot(mainCamera.at + seenWay(spot / size, s) * deep - at, normal) > -0.5 * deep / (abs(s.reach.y) * size.y); lies = vec4f(spot, w.y, 0.0); }
  }` : ""}
  if (hit) {
        let spot = lies.xy; let met = lies.z; let uv = spot / size;
${open}        var soft = seenSoft_(${spot}, along, rough * abs(s.reach.y) * seenSize_().y, dots);${own}
        return vec4f(soft.rgb, soft.a * ${shut}${fours ? "share" : "clamp(min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)) / 0.05, 0.0, 1.0)"} * fine);
  }
  }
  return vec4f(0.0);
}`;
const seenOwn = `
        // (what stands in this frame's depth and not in the picture's meters is read in this frame's own picture, whole)
        if (unit * seenNigh(mine) < 0.85 * met) {
        let g4 = textureGather(3, seenSmall, linearSampler, clamp(mine, vec2f(0.5), seenSize_() - 0.5) / vec2f(textureDimensions(seenSmall))); let n4 = select(1.0 / max(g4, vec4f(0.001)), vec4f(0.0), (g4 >= vec4f(60000.0)) | (g4 < vec4f(0.0)));
        if (unit * most4_(n4) < 0.85 * met) {
          // (0.85: a seventh nearer than the kept picture shows there is what stands in none of it. A thing is broad where what lies three pixels off it each way stands within a tenth of its meters: what is thinner, a pine's tip, is in the picture's share, and a rim of one is no thing)
          let inner = spot + along * lies.w; var broad = 0.0;
          for (var j = 0; j < 4; j++) { let m = (1.0 - textureLoad(depth, vec2i(inner + 3.0 * vec2f(f32((j & 1) * 2 - 1) * f32(j >> 1u), f32((j & 1) * 2 - 1) * f32(1 - (j >> 1u)))), 0)); broad += select(0.0, 0.25, abs(m - met) < 0.1 * met); }
          let own = saturate(broad * 2.0 - 1.0); soft = vec4f(mix(soft.rgb * soft.a, seenAired_(scene(inner / size).rgb, inner / size), own) / max(mix(soft.a, 1.0, own), 0.0001), mix(soft.a, 1.0, own));
        }
        }`;
const seenOpen = `        // (before the sky a texel's edge is no stair: it goes over the texel's half)
        let held = clamp(spot, vec2f(0.5), size - 0.5); let g = textureGather(3, seenSmall, linearSampler, held / vec2f(textureDimensions(seenSmall))); let f = fract(held - 0.5);
        let open = dot(select(vec4f(0.0), fours_(f), (g >= vec4f(60000.0)) | (g < vec4f(0.0))), vec4f(1.0));
`;

const GIVEN = "irradiance_said || lamp_said";
const roundText = `let r = irradiance(overFoot_(at, normal), select(normal, way, more)); if (more) { along = vec4f(r.rgb, 1.0); } else { kept = r; if (roundSent__said) { along = roundSent_; } }
  // (ONE ASKING; more: its second turn, the mirror's way. What is spread 0.36 of a radian or more is sent the face's own round: one so rough sends a twentieth on)
  if (isEye) { if (mirrorRound__asked) { if (kept.a < 1.0) { if (rough > 0.6 || along.a > 0.0) { round = select(along, kept, rough > 0.6).rgb * (1.0 - kept.a); } else { more = true; } } } }`;
export const shader = `
struct LightNow { toSun: vec3f, flat: f32, sun: vec3f, sunAngle: f32, roofed: f32 }
var<uniform> lightNow: LightNow;
var<uniform> ringNow: array<vec4f, ${WORDS / 4}>;
var<uniform> skyCorners: array<vec4f, 8>;
fn most4_(v: vec4f) -> f32 { return max(max(v.x, v.y), max(v.z, v.w)); }
fn lightBox(l: i32) -> vec4f { return ringNow[${BOXES / 4} + l]; }
fn lightRow(i: u32) -> vec4f { return ringNow[i]; }
var<storage, read> eyesSuns: array<vec4f>;
fn lightFlat() -> bool { return lightNow.flat > 0.5; }
${sideText("sun", LEVELS, (k) => `rowSide_(${k})`, exact(1 / PX), PX2)}${sideText("moving", MLEVELS, (k) => times(MSIDE[0], k), `select(${exact(1 / MPX[0])}, ${exact(1 / MPX[3])}, k >= 3u)`, MPX2)}
fn sunDirection() -> vec3f { return lightNow.toSun; }
fn sunColor() -> vec3f { return lightNow.sun; }
fn sunIs_() -> bool { return lightNow.sun.x + lightNow.sun.y + lightNow.sun.z > 0.0; }

// THE PICTURES FROM ABOVE, SMOOTHED. overBlock: of the six by six depths round a texel's place, of what stands or what moves, whichever is higher, the mean of their tops, in eighths of a meter down from the picture's middle, and of their squares; and in a level's tile the lowest of the two by two in their middle.
// (a picture's depth as the number kept of it: eighths of a meter down from the followed height, held to OVER / 2 under it. A
// picture begins OVER_MORE nearer the sky, as far over that height as the sun's own pictures see: a roof the sun's shadow knows
// stands in it at its own height. Held to OVER / 2 over the followed height too, a dish 100 m up shut the sky of its arm to that height and of none of it above: a ruler's edge that went as the person went)
// overIn_: a place in one of them, its uv and depth, by its row of ringNow (topsNow: where its middle stands, and how deep it sees): by its camera's row it was seven loads
fn overIn_(at: vec3f, k: u32) -> vec3f { let o = ringNow[${TOPS / 4}u + k]; return 0.5 + vec3f((at.xz - o.xz) / overSide[k], (o.y - at.y) / o.w); }
fn overAt(z: f32) -> f32 { return clamp(z * ${OVER + OVER_MORE}.0 - ${OVER_MORE + OVER / 2}.0, -${OVER_MORE + OVER / 2}.0, ${OVER / 2}.0) * 0.125; }
${restsText}${overText("overBlocks", true)}${overText("overStands", false)}const overSide = array<f32, ${OVERS}>(${OVER_SIDE.map((s) => s.toFixed(1)).join(", ")});
// A SECOND EYE'S: of five places, the place and four TAPS texels round it, the share nothing stands over by more than a texel's
// rise on a slope of SLOPES. Past its picture: open.
fn skySecond(at: vec3f, e: u32) -> f32 {
  if (e == NOEYE_) { return 1.0; }
  let k = ${OVERS - 1}u + e; let p = project(at, overDepth_camera[k]); let view = overDepth_camera[k].viewport; let t = p.xy; let on = view.xy + t * view.zw;
  if (min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)) <= ${((TAPS + 2) / OVER_PX).toFixed(4)} || p.z <= 0.0 || p.z >= 1.0) { return 1.0; }
  let z = p.z - ${(SLOPES * OVER_SIDE2 / OVER_PX / (OVER + OVER_MORE)).toFixed(6)}; let d = view.zw * ${(TAPS / OVER_PX).toFixed(5)};
  return 0.2 * (textureSampleCompareLevel(overDepth, shadowSampler, on, z) + textureSampleCompareLevel(overDepth, shadowSampler, on + d, z) + textureSampleCompareLevel(overDepth, shadowSampler, on - d, z)
    + textureSampleCompareLevel(overDepth, shadowSampler, on + vec2f(d.x, -d.y), z) + textureSampleCompareLevel(overDepth, shadowSampler, on + vec2f(-d.x, d.y), z));
}
// THE SKY THAT COMES IN UNDER A ROOF'S EDGE, as a share of the half ball. up: meters the top stands over a place. The widest picture's texel holds the tops of 12 m round (eight texels of it a side): of two
// heights, the roof's and its surround's, its mean and squares say the roof's share (roof) and how high the other lies over the place (other). The roof is a disc of that area (wide: its
// radius, squared): of a half ball, under its edge lies the edge's height by its way off, less what lies under the other's top. A roof with no edge there, none of the 36 depths, lets in none.
// (A TOP HIGHER OVER THE PLACE THAN HALF A TEXEL'S WAY IS ASKED HOW FAR IT GOES ON: of the squares round the place, its own 12 m and WIDES, the share as high, each a ring of the sky by the top's height. So what stands far over one hides what it is wide of its sky,
// and little more as it nears the top. What hides three fourths is a room's roof and lets in none. Asked four ways at one slope, all of an arm under a dish was dark over a ruler's edge and light under it. NO LOOP SAYS THE WIDER SQUARES: a phone's driver lays a counted one out in memory)
fn skyRoof_(r: vec4f, z: f32, up: f32) -> vec2f { let mean = (z - r.x) * 8.0; let less = max(up - mean, 0.001); let spread = max(r.y - r.x * r.x, 0.0) * 64.0 + 0.0001; return vec2f(spread / (less * less + spread), max(mean - spread / less, 0.0)); }
fn skyWide_(s: vec4f, held: f32, w: vec4f, t: vec2f, z: f32, up: f32) -> vec4f {
  let h = skyRoof_(textureSampleLevel(overBlock, linearSampler, (vec2f(w.x, 0.0) + clamp(t * w.y, vec2f(0.5), vec2f(w.y - 0.5))) * vec2f(${1 / FLAT_PX}, ${1 / BLOCK_PX}), 0.0), z, up);
  let part = skyDisc_(w.z, up); return vec4f(s.x + clamp((h.x * w.z - held) * w.w, 0.0, 1.0) * (part - s.y), part, h);
}
fn skyRound(at: vec3f, up: f32) -> f32 {
  let p = overIn_(at, ${OVERS - 1}u); let t = p.xy; let z = overAt(p.z);
  let r = textureSampleLevel(overBlock, linearSampler, vec2f((${OVERS - 1}.0 + t.x) * ${BLOCK_PX / FLAT_PX}, t.y), 0.0); if (r.a < 0.5) { return 0.0; }
  let own = skyRoof_(r, z, up); let wide = own.x * ${DISC_12.toFixed(3)};
  let near = clamp(up / sqrt(up * up + wide) - own.y / sqrt(own.y * own.y + wide), 0.0, 1.0) * clamp(36.0 * (1.0 - own.x), 0.0, 1.0);
  let high = clamp(up * ${(OVER_PX / (4 * OVER_SIDE[OVERS - 1])).toFixed(5)} - 1.0, 0.0, 1.0); if (high == 0.0) { return near; }
  var s = vec4f(own.x * skyDisc_(${DISC_12.toFixed(3)}, up), skyDisc_(${DISC_12.toFixed(3)}, up), own.x, 0.0);
  ${WIDES.map(([reach, px], k) => `s = skyWide_(s, s.z * ${k ? discOf(WIDES[k - 1][0]).toFixed(1) : DISC_12.toFixed(3)}, vec4f(${wideX(k)}.0, ${px}.0, ${discOf(reach).toFixed(1)}, ${(1 / (discOf(reach) - discOf(k === 0 ? 6 : WIDES[k - 1][0]))).toFixed(8)}), t, z, up);${k ? "" : ` let walls = (1.0 - s.z) * s.w / sqrt(s.w * s.w + ${reach ** 2}.0);`}`).join(" ")}
  return mix(near, (1.0 - s.x) * clamp(3.0 - 4.0 * s.x, 0.0, 1.0) * (1.0 - walls), high);
}
fn skyDisc_(wide: f32, up: f32) -> f32 { return wide / (wide + up * up); }
${skyText("skyShare", `let under = (overAt(p.z) - r.x) * 8.0 - ${UNDER};
    if (r.a > 0.5 && under > 0.0) { let spread = max(r.y - r.x * r.x, 0.0) * 64.0 + 0.02; open = spread / (spread + under * under); if (k < ${OVERS - 1}u || under > ${(4 * OVER_SIDE[OVERS - 1]).toFixed(1)} / ${OVER_PX}.0) { up = under; } }`, "if (up > 0.0) { shut += lost; ups += lost * up; }", "if (shut > 0.0) { sum -= shut * skyRound(at, ups / shut); }")}${skyText("skyAbove", `if (r.a > 0.5) { open = clamp(1.0 - ((overAt(p.z) - r.z) * 8.0 - ${UNDER}) / (side * ${(SLOPES / OVER_PX).toFixed(6)}), 0.0, 1.0); }`)}fn followedAt() -> vec3f { return ringNow[0].xyz; }
fn movingWide_(at: vec3f, far: f32) -> f32 { let a = sunLine_(${3 * LEVELS}u); let b = sunLine_(${3 * LEVELS + 1}u); let d = at - vec3f(a.w, b.w, sunLine_(${3 * LEVELS + 2}u).w); return select(${exact(MSIDE[0])} * length(vec2f(dot(a.xz, d.xz) - b.y * d.y, dot(b.xyz, d))), far, far > ${(MINSIDE * MSIDE[MOVES - 1]).toFixed(2)}); }
fn movingFirst(far: f32) -> u32 { return ${MSIDE.slice(0, MOVES).map((s) => `u32(far > ${(MINSIDE * s).toFixed(2)})`).join(" + ")}; }
fn rowSide_(k: u32) -> f32 { return ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES)}u][k]; } fn sunRatio() -> f32 { return ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES) + 1}u].z; } fn sunFirst(far: f32) -> u32 { let a = ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES) + 1}u]; return u32(clamp(ceil(log2(max(far, 0.001) * a.x) * a.y), 0.0, ${LEVELS}.0)); }
// sunLeft_: how much of a level is still of the picture it leaves (light.js fading), sunOld_: whether that is read. sunRow_, movingRow_: where the rows a level is read by begin; sunLine_: one of them. sunLies_: which picture a row says it lies in
var<private> sunOld_: bool;
// sunLifts_: how many meters toward the sun a surface is kept from shading itself: LIFT texels of its level, from one level to the next as they are handed on; past the last, where no picture stands, more than anything is tall. What knows its own depth toward the sun (lib/geometry's crowns) shades itself by that much
fn sunLifts_(at: vec3f) -> f32 {
  let far = distance(at, followedAt()); let k = sunFirst(far); if (k >= ${LEVELS}u) { return 99.0; }
  return ${exact(LIFT)} * mix(sunTexel(k), select(sunTexel(k + 1u), 50.0, k == ${LEVELS - 1}u), clamp(1.0 - (${INSIDE} - far / sunSide(k)) / ${BAND}, 0.0, 1.0));
}
fn sunLine_(i: u32) -> vec4f { if (!isEye) { return eyesSuns[i]; } return ringNow[${SUNS / 4}u + i]; }
fn sunLies_(y: f32) -> u32 { if (!isEye) { return u32(y); } return u32(y) & 7u; }
fn sunLeft_(k: u32) -> f32 { let left = ringNow[${(SUNS + LEFT) / 4}].y; return select(0.0, 1.0 - fract(left), k + 1u == u32(left) >> 3u); }
${[["sunRow_", LEVELS, 0, HERS / 4], ["movingRow_", MLEVELS, 3 * LEVELS, HERS / 4 + 6]].map(([name, n, own, hers], moves) => { const left = (t) => (moves ? t : `select(${t}, ${LEFT / 4}u, sunOld_)`); return `fn ${name}(k: u32) -> u32 { if (!isEye) { let j = k - ${n}u; return ${left(`select(${own}u + 3u * k, ${hers}u + 12u * (j >> 1u) + 3u * (j & 1u), k >= ${n}u)`)}; } return ${left(`${own}u + 3u * k`)}; }`; }).join("\n")}
${inText("sun", "sunDepth", "sunRow_", true, LEVELS, "0.03", DEEP + ".0")}// (how far before a place what moves must stand to shade it, meters: a texel, and on a person, whose picture may be cast by a coarser form than the eye's, two. No more than what stands has)
fn movingShy_(k: u32) -> f32 { return min(select(1.0, 2.0, partTold > 0.0) * movingTexel(k), 0.03); }
fn movingDeep_(k: u32) -> f32 { return select(${DEEP}.0, select(${MDEEP}.0, ${4 * MDEEP}.0, k == 1u), k < 2u); }
${inText("moving", "sunMoving", "movingRow_", false, MOVES, "movingShy_(k)", "movingDeep_(k)")}
// WHAT STANDS BEFORE A PLACE, by the four depths round it in one level, each by how near it lies (a smoothed read's weights): the meters it stands off, and how much was met, 0 to 1, in two parts: what stands within past meters of it, and what stands
// farther (what stands about that far is of both: no line shows between).
// least: the edge's meters under which what is met softens nothing at that level. It grows from nought as the place nears what is met, so an edge ends at no texel's side.
// A LEVEL NONE OF WHOSE FOUR STANDS BEFORE THE PLACE SAYS SO AT ONCE, by depth alone where each is under SHY before it (a rise takes from a gap, adds to none), AND WHAT IS MET IS WHAT STANDS BEFORE IT, by its meters and not by how soft: a sun of no width softens
// nothing, and the mean of all four, which the disc leans by, is hundreds under nought where a texel holds nothing: a picture older than the sun's turn, read that far aside, stands each near shadow there twice.
// seen: of the four, by how near each lies, what stands so near that its edge is no wider than half a texel here, and what is open (sunBehind_): two numbers a level, held through the reads behind.
// (parts: what is near, its meters and how much it is, then what is far's)
struct SunMet_ { parts: vec4f, seen: vec2f, stood: f32 }
fn sunMet(near: vec4f, on: vec2f, has: f32, lean: vec2f, normal: vec3f, c: u32, least: f32, past: f32, next: u32) -> SunMet_ {
  let side = sunSide(c); let none = vec4f(0.0); let t = fract(on * vec2f(textureDimensions(sunDepth)) + ${GATHERS});
  let gap = sunInGaps(near, t, c, sunInRise(c, side, normal), lean); if (all(gap < none)) { return SunMet_(none, vec2f(0.0, has), 0.0); } let soft = gap * (0.5 * lightNow.sunAngle);
  let by = fours_(t) * has; let one = vec4f(1.0); let edge = vec4f(0.5 * side * sunShare_(c)); let met = select(none, by, (soft >= least * edge) & (gap >= none)); let seen = vec2f(dot(select(none, by, (gap >= edge) & (soft <= edge)), one), dot(select(none, by, gap <= none), one)); if (all(met == none)) { return SunMet_(none, seen, 0.0); }
  let far = met * smoothstep(vec4f(0.75 * past), vec4f(1.33 * past), gap); let nigh = met - far; let parts = vec4f(dot(nigh, gap), dot(nigh, one), dot(far, gap), dot(far, one)); return SunMet_(parts, seen, sunStood_(parts, next));
}
// the meters off what one level met stands, for the next finer, which sees it as far as it sees
fn sunStood_(parts: vec4f, c: u32) -> f32 { let side = sunSide(c); let gap = (parts.x + parts.z) / max(parts.y + parts.w, 0.0001); return select(0.0, gap, gap < sunSees_(c, side) + ${INSIDE + ALONG} * side); }
// the meters up the sun's way a level's picture sees from each place it answers for (a second eye's: all there is)
fn sunSees_(c: u32, side: f32) -> f32 { return select(side * sunSeen_(c), 1.0e6, c >= ${LEVELS - 1}u); }
// (those meters in sides of the level, of one that is not the last. Of a second eye's: past what any asks)
fn sunSeen_(c: u32) -> f32 { let seen = max(${NEAR}, ${exact(NARROW / 2 / PX)} * sunRatio() / max(0.5 * lightNow.sunAngle, 0.000001)); if (!isEye) { return select(seen, 1.0e6, c >= ${LEVELS}u); } return seen; }
// sunBehind_: how surely a place lies behind what stands near it, where something far stands over both: by what shows beside the far one, what stands so near that its edge is no wider than half a texel here against what is open.
fn sunBehind_(seen: vec2f) -> f32 { return smoothstep(0.5, 1.0, seen.x / max(seen.x + seen.y, 0.0001)) * min(4.0 * seen.x, 1.0); }
// sunStands: how much of the sun passes what stands. NO SEARCH: a gather of the place's own level and of the two over it, of the first level the three, says how far off what stands before it is; a disc
// of eight reads, as wide as the sun is at that distance, in the level whose texels it is NARROW to WIDE of, for each part of it: what the place's own level sees from each place it answers for, and what stands past that, which the wider see. Nearly every place has one. WIDE is the next level's NARROW, so where one level hands to the next the edge is as wide in both.
// (THE FIRST ASKS ALL FOUR: a wood's edge 100 m off under a low sun is 2 m wide, and the two over the first know none over 0.94: all within 9 m of who is followed would be sharp and black, soft past it)
// (up: toward the sun, the texels the gathers' place lies nearer it than the place: where the place lies in a picture, so what is met is what stands over the place itself; as much nearer as a rise of off texels along the normal is. HELD THROUGH A DISC'S READS is what the discs ask and no more: what each gather saw is said ahead of them as how much of a part shows, in two numbers. A level that answers is the first as wide as the edge asks and as far-seeing as what is met: one number, asks, against three sides)
${sunStandsText("")}
// what moves, in one level, by a search and the disc, each where what stands has its own (up): none read where no depth searched is nearer the sun
// THE SEARCH IS AS WIDE AS THE DISC: the sixteen texels round a place, each by its share of a square three texels wide and by how far before the place it stands (counted whole or not at all, a neck's shade ended at the picture's own texels, with hard edges).
// The four round it alone cut the disc off at their sides: steps of the picture's texels. A line a texel wide is a third of the square: met whole, and as faint as it is thin. ON A PERSON THE SQUARE ITSELF IS THE SHADE, from two fifths of it on: a wire, now one texel wide and now two,
// laid a zigzag on the cheek behind a pair of glasses, and a disc, laid by how far off its few texels' mean stands, went to and fro with it: a jaw's shade on a neck had teeth of a texel.
// On the ground keep the footprint that hides the texels round feet, 1.6 of the full picture's texels. Measuring it in the reduced picture doubled its width there
// and washed out the shade of what moved. As for what stands, the disc is at least LEAST across in the picture it reads.
// movingMet_: of one gather's four, how much of the square they fill, in texels, and that times the meters they stand off (s: how far the place lies from the first of them, texels)
fn movingMet_(near: vec4f, s: vec2f, m: u32, rise: vec2f, shy: f32) -> vec2f {
  let gap = movingInGaps(near, s, m, rise, vec2f(0.0)); let a = clamp(vec4f(2.0 - s, 1.0 + s), vec4f(0.0), vec4f(1.0)); let met = a.xzzx * a.wwyy * smoothstep(vec4f(0.0), vec4f(shy), gap); return vec2f(dot(met, vec4f(1.0)), dot(met, gap));
}
// A PERSON IS READ 12 MM OFF THEIR OWN FACE: who stands is seen to breathe and to sway by up to a centimeter, and their shade keeps still (avatar/corner.js avatarBreathes), so now and then a bare shoulder lay under its own and was patched by it. Off the face and not up the sun's way, along which that centimeter is three where the sun grazes
fn sunMoves(at: vec3f, normal: vec3f, up: vec3f, m: u32) -> f32 {
  let side = movingSide(m); let texel = side * movingShare_(m); let p = movingIn(at + up * texel + normal * select(0.0, 0.012, partTold > 0.0), m); if (p.w <= 0.0) { return 1.0; }
  let px = vec2f(textureDimensions(sunMoving)); let shy = movingShy_(m); let o = vec2f(1.0, -1.0);
  ${["yy", "xy", "yx", "xx"].map((v, i) => `let n${i} = p.z - textureGather(sunMoving, nearestSampler, p.xy + o.${v} / px);`).join(" ")}
  if (all(max(max(n0, n1), max(n2, n3)) < vec4f(shy / movingDeep_(m)))) { return 1.0; }
  let t = fract(p.xy * px + ${GATHERS}); let rise = movingInRise(m, side, normal);
  let met = ${["yy", "xy", "yx", "xx"].map((v, i) => `movingMet_(n${i}, t - o.${v}, m, rise, shy)`).join(" + ")}; if (met.x <= 0.0) { return 1.0; }
  if (partTold > 0.0) { return 1.0 - smoothstep(0.4, 1.0, met.x / 9.0); }
  let mean = met.y / met.x; let reach = clamp(0.5 * lightNow.sunAngle * mean, max(${exact(1.6 / MPX[0])} * side, ${LEAST / 2} * texel), ${WIDE / 2}.0 * texel);
  return mix(1.0, movingInDisc(at, normal, m, side, reach, mean, 0.0), min(met.x / 3.0, 1.0));
}
// both. A SECOND EYE'S two levels by the same. PAST THEM THE EYE'S OWN LEVELS ANSWER where the eye stands in the camera's space (sunEye_: the eye whose pictures of the sun a place is asked in), so the shade of what is far in a second eye's picture does not come and go as one eye or the other is the nearer (a second's wider level holds a place as a level of the eye's does); with no eye there, no shadow is known.
fn sunEye_(at: vec3f) -> u32 { let e = eyeAt(at); if (e == 0u || e == NOEYE_ || u32(ringNow[0].w) != camera.space || !(sunIn(at, ${LEVELS - 1}u + 2u * e).w < ${(0.5 - INSIDE - HOLD).toFixed(4)})) { return e; } return 0u; }
${sunShadesText("")}
${sunStandsText("Laid_")}
${sunShadesText("Laid_")}
fn sunReaches(at: vec3f) -> f32 {
  if (!sunIs_()) { return 0.0; }
  if (lightNow.flat > 0.5) { return flatFrom(0, at.xy); }
  if (lightNow.roofed > 0.5) { return skyAbove(at); }
  let far = distance(at, followedAt()); var k = sunFirst(far); var up = 0u; var m = movingFirst(movingWide_(at, far)); var mUp = 0u;
  if (!isEye) { let e = sunEye_(at); if (e == NOEYE_) { return 1.0; } if (e != 0u) { k = ${LEVELS - 2}u; up = 2u * e; m = ${MOVES - 2}u; mUp = up + ${MLEVELS - MOVES}u; } }
  var lit = 1.0;
  // (what stands far up the sun's way is in the wider levels alone: each holding the place is asked till one shuts it, AND A WIDER ONE FOR WHAT STANDS PAST WHAT THE FINER SEES, as sunStands asks it. past: those meters up that way. Asked from the place itself, each laid what stands right before it over the fine shade once more, in texels of 9 and of 37 cm and by a coarser form: leaves threw blots, and a wood's floor had no sun; up: to a second eye's two)
  var past = 0.0; for (var j = k; j < ${LEVELS}u; j++) { if (!(lit > 0.0)) { break; } let s = sunInReads(at + lightNow.toSun * past, j + up); if (s.x > 0.0) { lit *= s.y; past = sunSees_(j + up, sunSide(j + up)); } }
  if (lit > 0.0) { lit *= cloudShadow(at); }
  for (var j = max(m, 1u); j < ${MOVES}u; j++) { if (!(lit > 0.0)) { break; } let s = movingInReads(at, j + mUp); if (s.x > 0.0) { return min(lit, s.y); } }
  return lit;
}
// (through the air too; a flat place is seen through none)
fn sunReach(at: vec3f) -> f32 { let s = sunReaches(at); if (s <= 0.0 || lightNow.flat > 0.5) { return s; } return s * fogShadow(at); }
var<private> sandReceiver:bool;
var<private> castingPit:f32;
var<private> brassRadius:f32;
var<private> sunOf: f32;
var<private> sunHas: vec4f;
fn printBlocked()->bool {return sunHas.w>.5 && sunOf<=0.;}
var<private> sunFaced: vec3f;
fn sunOn_(at: vec3f, face: vec3f) -> f32 {
  if (sunHas.w < 0.5 || any(bitcast<vec3u>(sunHas.xyz) != bitcast<vec3u>(at)) || any(bitcast<vec3u>(sunFaced) != bitcast<vec3u>(face))) { sunOf = sunShades(at, face);
    if(brassRadius>0.){
      let tangent=normalize(cross(face,select(vec3f(0,1,0),vec3f(1,0,0),abs(face.y)>.89)));
      let u=tangent*brassRadius;let v=cross(face,u);
      // Keep a single copy of the cascade walk for all four outer taps.
      var total=2.*sunOf;
      for(var i=0u;i<4u;i++){
        let offset=select(u,v,i>=2u);
        total+=sunShades(at+select(offset,-offset,(i&1u)!=0u),face);
      }
      sunOf=total/6.;
    }
    if (sunOf > 0.0) { sunOf *= fogShadow(at) * cloudShadow(at) * select(plumeLight(at),1.,sandReceiver); } sunHas = vec4f(at, 1.0); sunFaced = face; }
  return sunOf;
}
fn sunShade_(at: vec3f, normal: vec3f) -> f32 { return sunOn_(at, faced_(normal)); }
// (a word and _once: whether what it answers is read, of what it is handed. The linker asks such a word once of the same values: a driver lays a function again at each call)
fn sunShade__once(at: vec3f, normal: vec3f) -> bool { return lightNow.flat < 0.5 && sunIs_() && (dot(normal, lightNow.toSun) > 0.0 || any(softly_(facing_(normal, lightNow.toSun)) > vec3f(0.0))); }
// (partShut, partFace, partShade: what a fragment says of its surface beside its answer. Where it is stored they are stored with it)
var<private> partShut: f32;
fn occlusion(open: f32) { partShut = 1.0 - open; }
fn partOpen(normal: vec3f) -> f32 { return 1.0 - partShut * step(0.25, dot(normal, normal)); }
fn partOpen_once(normal: vec3f) -> bool { return true; }
// underfoot_: WHAT STANDS CLOSE OVER A FACE THAT LOOKS UP SHUTS IT TO ALL BUT A LOW SKY: by the picture of what moves as the ground sees it, from below, four texels by four round the place, each by how little it stands over it (nought from FOOT_HIGH meters on), so a sole has its dark line and a lifted foot loses it.
// What lies under the place itself is what it is of; AND WHAT MOVES HAS ITS OWN FACE IN THAT PICTURE, at the place's own height where it is thin: a floor in the picture it comes in, a carpet that flies. Where the four texels nearest the place lie, by their mean there, at its own height, what is seen is either that (own), which shuts none of it, or a sole on the ground. IT IS ITS OWN WHERE IT LIES ALL ROUND, wider than a sole is, or where the sun's picture of what moves has the place itself (movingOwn_): over the ground at a sole that has the shoe.
// A BODY ASKS NOTHING OF IT: what lies lowest over or under a place of it is its own sole, and a foot was hatched by each texel where its side went from its own to another's. Its shade lies on what it stands on.
fn underfoot_(at: vec3f, normal: vec3f) -> f32 {
  if (!isEye || lightNow.flat > 0.5 || normal.y <= 0.0 || partTold > 0.0) { return 1.0; }
  let d = at - sunMoving_camera[${FOOT}u].at; let side = ${exact(MSIDE[FOOT])}; let t = vec2f(0.5 + d.x / side, 0.5 - d.z / side); let edge = min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)); if (edge < 0.02 || sunMoving_camera[${FOOT}u].space != camera.space) { return 1.0; }
  let pool = textureSampleLevel(footPools, linearSampler, t, 0.0).xy; if (pool.x < 0.004) { return 1.0; }
  let view = sunMoving_camera[${FOOT}u].viewport; let p = t * ${exact(OVER_PX)} - 0.5; let f = fract(p); let by = view.zw * ${1 / OVER_PX}; let o = view.xy + (floor(p) + 1.0) * by; let z = d.y / ${exact(FOOT_DEEP)};
  ${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => `let g${i} = textureGather(sunMoving, nearestSampler, o + vec2f(${x}.0, ${y}.0) * by) - z;`).join(" ")}
  let lies = vec4f(g0.y, g1.x, g2.z, g3.w) * ${exact(FOOT_DEEP / FOOT_HIGH)}; let fours = vec4f(1.0 - f.x, f.x, 1.0 - f.x, f.x) * vec4f(1.0 - f.y, 1.0 - f.y, f.y, f.y); let by4 = select(vec4f(0.0), fours, abs(lies) < vec4f(0.5)); let many = dot(by4, vec4f(1.0)); let high = dot(by4, lies) / max(many, 0.0001);
  var own = smoothstep(0.5, 0.75, many) * select(1.0 - smoothstep(0.02, 0.05, high), 0.0, high < -0.125); let thin = vec4f(${exact(0.5 * FOOT_HIGH / FOOT_DEEP)});
  if (own > 0.0) { if (!all((abs(g0) < thin) & (abs(g1) < thin) & (abs(g2) < thin) & (abs(g3) < thin))) { own *= movingOwn_(at, normal); } }
  let x = 0.25 * vec4f(1.0 - f.x, 2.0 - f.x, 1.0 + f.x, f.x); let y = 0.25 * vec4f(1.0 - f.y, 2.0 - f.y, 1.0 + f.y, f.y);
  let s0 = underBy_(g0); let s1 = underBy_(g1); let s2 = underBy_(g2); let s3 = underBy_(g3);
  let shut = y.x * (dot(x.xy, s0.wz) + dot(x.zw, s1.wz)) + y.y * (dot(x.xy, s0.xy) + dot(x.zw, s1.xy)) + y.z * (dot(x.xy, s2.wz) + dot(x.zw, s3.wz)) + y.w * (dot(x.xy, s2.xy) + dot(x.zw, s3.xy));
  // (a place that lies on what moves is shut by none of that: no block knows it from another's)
  let on = dot(select(vec4f(0.0), fours, lies < vec4f(-0.125)), vec4f(1.0)); let part = (1.0 - own) * normal.y * smoothstep(0.02, 0.18, edge);
  return (1.0 - shut * part) * (1.0 - ${exact(DARK)} * (1.0 - on) * part * pool.x * (1.0 - smoothstep(0.15, 0.7, abs(pool.y / pool.x - d.y + ${exact(FOOT_DEEP / 2)}))));
}
// footPool: A BLOCK'S SHADE, at the height the lowest of what stands by it stands at, told beside it (times the shade): a place so high has it whole, one a step higher or lower less, and one that is by nothing reads no more than this
fn footPool(p: Pixel) -> vec4f {
  let beside = textureLoad(footStands, vec2u(p.px.x / ${FOOT_BLOCKS / BESIDE}u, ${FOOT_BLOCKS}u + p.px.y / ${FOOT_BLOCKS / BESIDE}u), 0).xy; if (beside.x == 0.0) { return vec4f(0.0); }
  let shut = footShuts_((vec2f(p.px) + 0.5) / ${exact(FOOT_BLOCKS)}, beside.y); return vec4f(shut, shut * beside.y, 0.0, 1.0);
}
// footShuts_: WHO STANDS IN NO SUN HAS A SHADE ON THE GROUND STILL, soft and on the side away from the light: the light that comes round comes from above and most from the sun's side, and a body shuts what it stands in the way of. By the blocks, each way's rises one behind another: how much of each is shut.
fn footShuts_(t: vec2f, rise: f32) -> f32 {
  let sun = lightNow.toSun; let aside = length(sun.xz); var lean = vec2f(0.0); if (aside > 0.001 && sun.y > 0.0) { lean = vec2f(sun.x, -sun.z) * (${exact(LEAN / 12)} / aside); }
  return (${FOOT_WAYS.map(([x, z], i) => `footWay_(t, lean + vec2f(${exact(x / 12)}, ${exact(z / 12)}), rise)`).join(" + ")}) * ${exact(1 / FOOT_WAYS.length)};
}
fn footWay_(t: vec2f, way: vec2f, rise: f32) -> f32 { return 1.0 - ${FOOT_RISES.map((h) => `(1.0 - footBlock_(t + way * ${exact(h)}, rise, ${exact(h)}))`).join(" * ")}; }
// (a block: how much of it something is over, and that times how high over the picture's middle it lies. What lies lower than a slope does that far aside is not over the place)
fn footBlock_(t: vec2f, rise: f32, h: f32) -> f32 {
  let s = textureSampleLevel(footStands, linearSampler, vec2f(t.x, clamp(t.y, 0.0, ${exact(1 - 0.5 / FOOT_BLOCKS)}) * ${exact(FOOT_BLOCKS / (FOOT_BLOCKS + BESIDE))}), 0.0); let over = s.y / max(s.x, 0.001) - rise;
  return s.x * smoothstep(-0.35, -0.2, over) * (1.0 - smoothstep(h, h + 0.35, over));
}
fn footBlocks(p: Pixel) -> vec4f {
  let view = sunMoving_camera[${FOOT}u].viewport; let by = view.zw * ${1 / OVER_PX};
  if (p.px.y >= ${FOOT_BLOCKS}u) {
    let q = vec2f(p.px - vec2u(0u, ${FOOT_BLOCKS}u)); if (q.x >= ${exact(BESIDE)}) { return vec4f(0.0); } var low = 1.0;
    for (var i = 0u; i < 256u; i++) { let g = textureGather(sunMoving, nearestSampler, view.xy + clamp((q - 1.0) * ${exact(OVER_PX / BESIDE)} + vec2f(vec2u(i % 16u, i / 16u)) * 3.0 + 1.0, vec2f(1.0), vec2f(${OVER_PX - 1}.0)) * by); low = min(low, min(min(g.x, g.y), min(g.z, g.w))); }
    return vec4f(f32(low < 1.0), (low - 0.5) * ${exact(FOOT_DEEP)}, 0.0, 1.0);
  }
  let at = view.xy + (vec2f(p.px) * ${exact(OVER_PX / FOOT_BLOCKS)} + 1.0) * by; var sum = vec2f(0.0);
  for (var i = 0u; i < 4u; i++) { let g = textureGather(sunMoving, nearestSampler, at + vec2f(vec2u(i % 2u, i / 2u)) * 2.0 * by); let is = select(vec4f(0.0), vec4f(1.0), g < vec4f(1.0)); sum += vec2f(dot(is, vec4f(1.0)), dot(is, g - 0.5) * ${exact(FOOT_DEEP)}); }
  return vec4f(sum * 0.0625, 0.0, 1.0);
}
// movingOwn_: 1 where what the sun's picture of what moves holds at a place is the place's own surface, within what that rises in half a texel and 3 mm; 0 under another thing, and where it holds nothing
fn movingOwn_(at: vec3f, normal: vec3f) -> f32 {
  let m = movingFirst(movingWide_(at, distance(at, followedAt()))); if (m >= ${MOVES}u) { return 0.0; } let p = movingIn(at, m); if (p.w <= 0.0) { return 0.0; }
  return step(abs(textureSampleLevel(sunMoving, nearestSampler, p.xy, 0) - p.z), dot(abs(movingInRise(m, movingSide(m), normal)), vec2f(0.5 * movingShare_(m))) + ${exact(0.003 / DEEP)});
}
fn underBy_(over: vec4f) -> vec4f { let h = over * ${exact(FOOT_DEEP / FOOT_HIGH)}; return select(vec4f(0.0), saturate(1.0 - h), h > vec4f(-0.125)); }
// soft_: WHAT A SURFACE TAKES IN IT GIVES BACK BESIDE WHERE IT FELL (flesh, wax, a leaf, snow): so far round its turn from a light, in that light's own cosine, 0 to 1, the channel its color
// sends most of; another by its share of that one to a power between two and three, from 0.55 of the way on, less so the less it sends at all (what is dark gives back its own color). So an edge of light is as wide as that and as warm as the surface is, what is shut in is reached through it, and it gathers from wider than it faces. 0: none.
// FROM 0.48 TO 0.66 IT IS A SKIN THAT LIVES, a plainly grown woman's, whole at 0.612 (lib/avatar herskin.js; other flesh says 0.45, and a surface kept in four bits gives that back as 0.467): its shade is lifted further the paler it is and is redder, on dark skin where it is turned from what light there is and nowhere else, and its edge is its own red (partLives, 0.163 of hers whole: one number, and what follows from it is worked out where it is used. Three kept lay in a phone's memory and not in its registers)
// (takes_: 0 a surface that takes no light in, to 1. One that takes it in by a quarter or less, cloth, gives it back where it fell: it is filled, and what comes from all round is mixed in it. FROM AN EIGHTH TO A SIXTH IT IS CLOTH THAT IS A SHEET AND HAS NO EDGE, as a person of paper or of squares is: no line of the sun lies on it, rimmed_)
var<private> partTold: f32;
var<private> partGive: vec3f;
var<private> partLuma: f32;
var<private> partBlood: f32;
var<private> partLives: f32;
fn soft_(soft: f32, color: vec3f) {
  partTold = soft; if (soft <= 0.0) { return; } partLuma = dot(color, weighs); partLives = 0.0; if (soft <= 0.25) { return; } let most = max(color.r, max(color.g, color.b)); let share = color / max(most, 0.0001); let red = share * share * (0.5 + 0.5 * share);
  let lives = select(0.0, 1.23 * soft - 0.59, abs(soft - 0.57) < 0.09); partLives = lives; let pale = mix(color.r, share.g, 6.0 * lives);
  partGive = mix(vec3f(1.0), red, min(2.2 * most + 3.0 * lives, 1.0)); partBlood = mix(0.1, 0.5, smoothstep(0.4, 0.8, pale)) + 0.55 * lives;
}
// takes_: how much of a light it takes in, 0 to 1; goes_: how far it goes in what is flesh (nothing in cloth)
fn takes_() -> f32 { return min(8.0 * partTold, 1.0); }
fn goes_() -> f32 { return select(0.0, partTold, partTold > 0.25); }
fn wove_() -> bool { return partTold > 0.21; }
fn reach_() -> f32 { return select(0.35 * takes_(), partTold, partTold > 0.25); }
// how much of a light falls on a face it stands so far over (its cosine, under nought behind it). Cloth's threads stand off it and take a light in a little past where the face turns from it: a sleeve's round cut off at its cosine is a black stripe by one lamp
fn softly_(facing: f32) -> vec3f {
  if (partTold <= 0.0) { return vec3f(max(facing, 0.0)); } 
  let w = reach_() * select(vec3f(1.0), 0.55 + 0.45 * partGive, partTold > 0.25); let t = max(facing + w, vec3f(0.0)); return select(t * t / (4.0 * w), vec3f(facing), vec3f(facing) >= w);
}
// softFill_: WHAT TAKES LIGHT IN IS FILLED BY IT: the stronger a light and the paler what it falls on, the less of it more is given back, to under white (so dark skin keeps its sun's key, and a pale one is not blown; flesh by how pale it is alone and by all three channels' light as one: a dark brow keeps the light that shows its form, a lamp's red is not all that is left of it). A sun is three or four times white and of its
// own color: what gave all of it back stood at the glass's white whatever its tone, and in the sun's color more than its own. FLESH KEEPS ITS HUE: it takes a light's color by the less the further light goes in it, or a low sun's red on brown is brick.
fn softFill_(light: vec3f) -> vec3f { if (partTold <= 0.0) { return light; } let white = vec3f(dot(light, weighs)); let flesh = min(2.2 * goes_(), 1.0); let sent = mix(light, white, 0.66 * goes_()); return mix(sent, sent / (1.0 + 0.24 * (1.0 - flesh) * max(sent.r, max(sent.g, sent.b)) + mix(0.775, 1.2, flesh) * partLuma * mix(sent, white, flesh)), takes_()); }
// WHO STANDS WITH THE SUN BEHIND THEM IS A ROUND SHAPE AND NOT A CUT ONE. What comes from all round is alike on a cheek and a brow, so a face it alone lights is flat. edged_: flesh that turns aside from the eye sends back less, and a little redder: the light that would come to the eye
// there goes through more of it. rimmed_: a sun beyond them meets the edge of them at a glance and is sent on to the eye by it: a line of its light, wide on cloth's threads and fine on flesh, as strong on what is dark as on what is pale. Both are the eye's alone (no mirror's, no water's). eyeWay_: the way it looks to a place
fn eyeWay_(at: vec3f) -> vec3f { return select(normalize(at - camera.at), camera.forward, camera.fov == 0.0); }
fn edged_(at: vec3f, normal: vec3f) -> vec3f {
  if (partTold <= 0.0 || !isEye) { return vec3f(1.0); } let off = 1.0 - min(abs(dot(normal, eyeWay_(at))), 1.0); if (partTold <= 0.25) { return vec3f(1.0 + select(0.0, 0.16, wove_()) * off * sqrt(off) / (partLuma + 0.02)); } return mix(vec3f(1.0), mix(vec3f(0.62), 0.72 * partGive, 0.15 + partLives), 1.1 * off * sqrt(off));
}
fn rimmed_(at: vec3f, normal: vec3f, facing: f32) -> f32 {
  if (!isEye || partTold < 0.17) { return 0.0; } let way = eyeWay_(at); let on = dot(way, lightNow.toSun); if (on <= 0.4) { return 0.0; } let off = 1.0 - min(abs(dot(normal, way)), 1.0);
  return 0.9 * smoothstep(0.4, 0.8, on) * smoothstep(0.0, 0.5, facing) * off * off * mix(1.5 * off, off * off, min(2.2 * goes_(), 1.0)) * partOpen(normal) / (partLuma + 0.08);
}
// how open the pixel lies, by the channel
fn opened_(normal: vec3f) -> vec3f { let open = partOpen(normal); if (partTold <= 0.25) { return vec3f(open); } return open + (1.0 - open) * 0.9 * partTold * partGive; }
// faceNormal: the face's own normal. A LEAN ALONE TURNS NO TEXEL TO OR FROM A LIGHT: it counts as far as the face stands
// from the light's horizon, by the lean's own reach.
var<private> partFace: vec3f;
var<private> partShade: bool;
fn faceNormal(normal: vec3f) { partFace = normal; partShade = false; }
// (shadeNormal_: the land's. A relief painted on it is lit by its lean whole, as a low sun lights it, and its shadow alone is read by this, the slope the sun's picture holds: read by the lean a face that turned to a low sun lay within the picture's own step, and was striped. A face that is said stands)
fn shadeNormal_(normal: vec3f) { if (dot(partFace, partFace) < 0.25) { partFace = normal; partShade = true; } }
fn facing_(normal: vec3f, to: vec3f) -> f32 {
  let lean = dot(normal, to); if (partShade | (dot(partFace, partFace) < 0.25)) { return lean; }
  let own = dot(partFace, to); return mix(own, lean, min(abs(own) / max(length(cross(normal, partFace)), 0.000001), 1.0));
}
// (A SHADOW IS READ BY THE FACE where one is said: a picture's depth is the face's, and a lean would move the read from ripple to ripple)
fn faced_(normal: vec3f) -> vec3f { if (dot(normal, normal) < 0.25 || dot(partFace, partFace) < 0.25) { return normal; } return partFace; }
fn plain_() -> bool { return false; }
fn sunlight(at: vec3f, normal: vec3f) -> vec3f { if (plain_() & (partShade | (dot(partFace, partFace) < 0.25))) { return lightNow.sun * (max(dot(normal, lightNow.toSun), 0.0) * sunShade_(at, normal) * partOpen(normal)); } if (plain_()) { return lightNow.sun * (max(facing_(normal, lightNow.toSun), 0.0) * sunShade_(at, normal) * partOpen(normal)); } return sunlit_(at, normal); }
fn sunlit_(at: vec3f, normal: vec3f) -> vec3f {
  if (!sunIs_()) { return vec3f(0.0); }
  if (lightNow.flat > 0.5) { return lightNow.sun * (flatFrom(0, at.xy) * partOpen(normal)); }
  let facing = facing_(normal, lightNow.toSun); var turned = vec3f(facing);
  // (A FACE THAT TAKES NO LIGHT IN IS SAID AHEAD OF ONE THAT DOES, a plain said face's mix by its test: a device runs both sides of a short branch. Both ask their shade at one place)
  if (partTold <= 0.0) { if (!(facing > 0.0)) { return vec3f(0.0); } } else { turned = softly_(facing); if (all(turned <= vec3f(0.0))) { return vec3f(0.0); } }
  let shade = sunShade_(at, normal);
  if (partTold <= 0.0) { return lightNow.sun * (facing * shade * partOpen(normal)); } if (shade <= 0.0) { return vec3f(0.0); }
  // (threads stand up into what comes from all round: in the sun the edge of cloth is its rim's alone, or a black coat is gray and a raven's wing seen from the side, all edge, is white)
  var edge = vec3f(1.0); if (goes_() > 0.0) { edge = edged_(at, normal); }
  return softFill_(lightNow.sun) * turned * (shade + shade * (1.0 - shade) * goes_() * partGive) * opened_(normal) * edge + lightNow.sun * (shade * rimmed_(at, normal, facing));
}

fn flatLine(start: vec2f, way: vec2f) { let at = vec3f(start, ringNow[${FOLLOWED / 4}].y); movingInWalk(at, way); sunInWalk(at, way); }
fn flatShades(p: Pixel) -> vec4f { if (p.px.y > ${SHADES + SKIES}u) { return vec4f(0.0); } return vec4f(flatRow(p), 0.0, 0.0, 1.0); }
fn flatFirst(f: vec4f, on: vec4<bool>) -> f32 { return select(select(select(f.w, f.z, on.z), f.y, on.y), f.x, on.x); }
fn flatRow(p: Pixel) -> f32 {
  let px = vec2i(p.px); let u = (f32(px.x) + 0.5) / ${FLAT_PX}.0; var reach = ringNow[${FOLLOWED / 4}].z;
  if (px.y >= ${SHADES}) {
    // (r, a far light's four of farNow: its lines run across its way from half the rows' width toward it; where the last pictures hold something 96 m toward it, two a step, the line is all shade)
    let r = ringNow[${FARS / 4} + (px.y - ${SHADES})]; if (dot(r.xy, r.xy) < 0.5) { return 100000.0; }
    flatLine(r.zw + vec2f(-r.y, r.x) * ((u - 0.5) * reach) + r.xy * (reach * 0.5), -r.xy);
    let a = sunInWalk_[${LEVELS - 1}]; let b = movingInWalk_[${MOVES - 1}];
    for (var far = 0.0; far > -96.0; far -= 32.0) { let f = far - vec4f(0.0, 2.0, 4.0, 6.0); let g = f - 8.0; let h = f - 16.0; let i = f - 24.0; ${reads("sun", "a", 16)}${reads("moving", "b", 16)}let s = ${read("s", 16)}; let m = ${read("m", 16)}; if (any(${[..."fghi"].map((v, k) => `min(s[${k}], max(m[${k}], vec4f((${v} < b[2].xxxx) | (${v} >= b[2].yyyy))))`).reduce((x, y) => `min(${x}, ${y})`)} < vec4f(0.5))) { return -100.0; } }
  } else {
    let lamp = flatLamp(px.y); if (lamp.w < 0.5) { return 0.0; }
    let turn = u * 6.2831853; flatLine(lamp.xy, vec2f(cos(turn), sin(turn))); reach = lamp.z;
  }
  let step = reach / ${WALK}.0; var far = step;
  for (var i = 0; i < ${WALK / 8}; i++) {
    let b = far + step; let c = b + step; let f = vec4f(far, b, c, c + step); let d = f.w + step; let e = d + step; let h = e + step; let g = vec4f(d, e, h, h + step);
    let m = movingInOpens8(f, g); let s = sunInOpens8(f, g); let shut = min(m[0], s[0]) < vec4f(0.5); let then = min(m[1], s[1]) < vec4f(0.5);
    if (any(shut | then)) { far = select(flatFirst(g, then), flatFirst(f, shut), any(shut)); break; }
    far = g.w + step;
  }
  if (far > reach) { return reach + 1000.0; }
  var back = step * 0.5;
  for (var i = 0; i < 2; i++) { let h = back * 0.5; let a = far - back; let f = vec4f(a - h, a, far - h, far - h); let on = min(movingInOpens4(f), sunInOpens4(f)) < vec4f(0.5); far = select(select(far, f.z, on.z), select(a, f.x, on.x), on.y); back = h * 0.5; }
  return far;
}
fn flatLit(row: i32, u: f32, far: f32) -> f32 {
  let x = u * ${FLAT_PX}.0 - 0.5; let a = i32(floor(x)); let f = x - f32(a);
  let near = textureLoad(overBlock, vec2i((a + ${FLAT_PX}) % ${FLAT_PX}, row), 0).r; let next = textureLoad(overBlock, vec2i((a + 1) % ${FLAT_PX}, row), 0).r;
  if (near == 0.0 || next == 0.0) { return 1.0; }
  return mix(1.0 - smoothstep(0.0, ${SINK}, far - near), 1.0 - smoothstep(0.0, ${SINK}, far - next), f);
}
fn flatFrom(k: i32, at: vec2f) -> f32 {
  let r = ringNow[${FARS / 4} + (k)]; let wide = ringNow[${FOLLOWED / 4}].z; let off = at - r.zw; let u = dot(off, vec2f(-r.y, r.x)) / wide + 0.5;
  if (u <= 0.002 || u >= 0.998 || dot(r.xy, r.xy) < 0.5) { return 1.0; }
  return flatLit(${SHADES} + k, u, wide * 0.5 - dot(off, r.xy));
}
fn flatSky(at: vec2f) -> f32 { return (${Array.from({ length: SKIES }, (_, k) => `flatFrom(${k + 1}, at)`).join(" + ")}) / ${SKIES}.0; }
// (the lamps': none, where a world has none: lamps.js says these again)
fn lampsAt(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f { return vec3f(0.0); }
fn lamplight(at: vec3f, normal: vec3f) -> vec3f { return vec3f(0.0); }
fn lampsLaid(at: vec3f, normal: vec3f, soft: f32) -> vec3f { return vec3f(0.0); }
fn lampsPlain_(at: vec3f, normal: vec3f) -> vec3f { return vec3f(0.0); }
fn lampsRound(at: vec3f) -> mat2x4f { return mat2x4f(vec4f(0.0), vec4f(0.0)); }
fn flatLamp(row: i32) -> vec4f { return vec4f(0.0); }
// WHAT LIES ALONG THE MIRROR'S WAY: the picture of what the eye saw, walked across the glass, each step longer than the
// last (drawn out by the pixel's place): where the way first passes behind what a texel shows, that place's
// light; else the sky that way, its disc of the sun apart, and for a glint spread over sixteen texels or more.
// (sharp: the game's own sky along the way, the caller's, where rough is under 0.2 and some sky is seen: a glint spread 0.1 of a radian or less
// reads it, one spread 0.2 or more the sky's mean as skyGather keeps it, which one read of the game's sky is not; and that read can cost a pixel dear)
// (WHERE THE SKY IS SHUT OUT, THE LIGHT THAT COMES ROUND ALONG THE WAY: with nothing there, a cave's wet wall showed its lit floor
// while the floor was on the glass and went dark as the eye turned from it. kept: the face's own round and its share of the sky, keptOn_)
fn mirrorOpen(at: vec3f, way: vec3f, rough: f32, sharp: vec3f, kept: vec4f) -> vec3f {
  var sum = vec3f(0.0); if (kept.a > 0.0) { sum = mix(min(sharp, vec3f(${DISC}.0)), skyOn(way), clamp(rough * 10.0 - 1.0, 0.0, 1.0)) * kept.a; }
  if (kept.a < 1.0) { sum += mirrorRound_(at, way, kept); } return sum;
}
// (seenSize_: texels of the fine picture. seenNigh: what a texel shows, in shares of a meter along the eye's way, which a straight way crosses the glass by evenly, to nought where it goes off
// to, the walk's end. The sky, at nought, is never met)
fn fours_(t: vec2f) -> vec4f { return vec4f(1.0 - t.x, t.x, t.x, 1.0 - t.x) * vec4f(t.y, t.y, 1.0 - t.y, 1.0 - t.y); }
fn seenSize_() -> vec2f { return vec2f(textureDimensions(seenSmall)); }
fn seenNigh(spot: vec2f) -> f32 { let far = textureLoad(seenSmall, vec2i(spot), 0).a; return select(1.0 / max(far, 0.001), 0.0, far >= 60000.0 || far < 0.0); }
// (seenSoft_: the light of what stands at a spot of the picture and how much of it, spread over so many texels: all round, or where dots is 0 up the way alone, as a wave seen low leans to it. Over more than one: the coarse picture, four reads)
fn seenSoftTap(at: vec2f, size: vec2f, m: vec2f) -> vec4f { return textureSampleLevel(seenSoft, linearSampler, clamp(at / size * m, vec2f(0.5), m - 0.5) / m, 0.0); }
fn seenSoft_(spot: vec2f, along: vec2f, spread: f32, dots: f32) -> vec4f {
  let size = seenSize_(); let wide = min(0.5 * log2(max(spread, 1.0)), 1.0); var light = vec4f(0.0);
  if (wide < 1.0) { light = vec4f(textureSampleLevel(seenSmall, linearSampler, clamp(spot, vec2f(0.5), size - 0.5) / size, 0.0).rgb, 1.0) * (1.0 - wide); }
  if (wide > 0.0) {
    let m = vec2f(textureDimensions(seenSoft)); let r = max(0.5 * spread, 2.0) - 2.0;
    light += (${[0, 1, 2, 3].map((j) => `seenSoftTap(spot + mix(along * (spread * (0.1 + 0.35 * f32(${j}))), vec2f(${2 * (j & 1) - 1}.0, ${(j & 2) - 1}.0) * r, dots), size, m)`).join(" + ")}) * (0.25 * wide);
  }
  return vec4f(light.rgb / max(light.a, 0.0001), light.a);
}
// (mirrorMet, mirrorOver: what the walk met and how much of it counts, mirrorMet of the picture alone. MIRROROVER WALKS THIS FRAME'S OWN DEPTH, ALL THAT
// STANDS IN IT, at its own pixels: for what is drawn behind all that stands and reads it, a water, whose sky is its own (lib/water).
// count: its steps, out by their square. dots: 1 of a face the picture itself shows, whose walk starts at one of sixteen lengths by its pixel; 0 of one it does not, as a water, whose ripples would show the starts as
// a weave. ONE OVER THE METERS ALONG THE EYE'S WAY IS A STRAIGHT LINE ACROSS THE PICTURE: a step is a product, a division and a read. At nought the way meets the horizon)
${walk("mirrorMet", "seenSize_()", " let unit = 1.0;", "seenNigh(", ")", false, 4, seenOpen, "spot", "saturate(1.0 - 2.0 * open) * ")}
fn mirrorOverAt(p: vec2f, size: vec2f) -> f32 { return 1.0 - textureLoad(depth, vec2i(clamp(p, vec2f(0.0), size - 1.0)), 0); }
${walk("mirrorOver", "vec2f(textureDimensions(depth))", " let unit = mainCamera.deep_;", "mirrorOverAt(", ", size)", true, 6, "        let mine = uv * seenSize_();\n", "mine", "", seenOwn)}
// -> THE MOVING AIR A WATER MIRRORS BEFORE THE SKY, which stands in no depth: rgb the picture there, a how much of it counts. The picture says how far off it is (under nought: seenSmalls), and where the way
// comes that far is looked at again: what is far, a fire over the sea, is where the way points.
fn mirrorAir_(at: vec3f, way: vec3f, spread: f32) -> vec4f {
  let ahead = dot(way, mainCamera.forward); if (!isEye || !airSeen_() || lightNow.flat > 0.5 || mainCamera.fov == 0.0 || ahead <= 0.0) { return vec4f(0.0); }
  let s = seenBy(); let size = seenSize_(); let d = at - mainCamera.at; let z = dot(d, mainCamera.forward); let across = vec2f(dot(d, mainCamera.right), dot(d, mainCamera.up)); let goes = vec2f(dot(way, mainCamera.right), dot(way, mainCamera.up)); var spot = vec2f(0.0); var far = 60000.0;
  for (var i = 0; i < 2; i++) {
    spot = (s.middle + s.reach * (across + goes * far) / (z + ahead * far)) * size; if (any(spot < vec2f(0.5)) || any(spot > size - 0.5)) { return vec4f(0.0); }
    let m = -textureLoad(seenSmall, vec2i(spot), 0).a; if (m <= z) { return vec4f(0.0); } far = (m - z) / ahead;
  }
  let g = textureGather(3, seenSmall, linearSampler, spot / vec2f(textureDimensions(seenSmall))); let f = fract(spot - 0.5); let uv = spot / size;
  let is = dot(select(vec4f(0.0), fours_(f), g < vec4f(0.0)), vec4f(1.0));
  return vec4f(seenSoft_(spot, vec2f(0.0, -1.0), spread * abs(s.reach.y) * size.y, 0.0).rgb, saturate(2.0 * is - 1.0) * clamp(min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)) / 0.05, 0.0, 1.0));
}
// (skyAlong_: the game's sky along a way, kept for a way asked of it again: a look's second mirror of one face)
var<private> skyOf_: vec3f;
var<private> skyHas_: vec4f;
fn skyAlong_(way: vec3f) -> vec3f {
  if (skyHas_.w < 0.5 || any(bitcast<vec3u>(skyHas_.xyz) != bitcast<vec3u>(way))) { skyOf_ = sky(way); skyHas_ = vec4f(way, 1.0); }
  return skyOf_;
}
// (ONE CALL of mirrorOpen: a driver lays a function again at each call)
fn mirrored(at: vec3f, normal: vec3f, way: vec3f, rough: f32) -> vec3f {
  // (a walk starts at one of sixteen lengths by its pixel: where a pixel of the picture is 1.9 of the glass's an eye finds the
  // starts as dots, at 1.4 none: the picture is walked less from there, and not at all past it)
  var got = vec4f(0.0);
  if (isEye) {
    let size = seenSize_(); let fine = clamp(3.8 - 0.5 * mainCamera.display.y / size.y, 0.0, 1.0);
    if (fine > 0.0) { got = mirrorMet(at, normal, way, rough, fine * clamp(4.0 - log2(max(rough * abs(seenBy().reach.y) * size.y, 1.0)), 0.0, 1.0), 1.0, ${STEPS}); if (got.a >= 1.0) { return got.rgb; } }
  }
  let kept = keptOn_(at, normal); var sharp = vec3f(0.0); if (kept.a > 0.0 && rough < 0.2) { sharp = skyAlong_(way); }
  return mix(mirrorOpen(at, way, rough, sharp, kept), got.rgb, got.a);
}
// (the way a mirror at a place sends the eye's look on; and the sun's glint along such a way, through its shadow)
fn mirrorWay(at: vec3f, normal: vec3f) -> vec3f {
  if (!isEye) { return reflect(eyeWay_(at), normal); }
  return reflect(select(normalize(at - mainCamera.at), mainCamera.forward, mainCamera.fov == 0.0), normal);
}
// (THE LIGHTS' GLINTS ARE THE MAIN CAMERA'S: a pass with a camera of its own holds none, and one call each of the lamps, the sun's shadow and the light come round to a face. A driver lays a
// function again at each call: a part's program of such a camera held three of each, for points of light in a picture of a picture)
fn lampsShow_(at: vec3f, normal: vec3f, way: vec3f, rough: f32) -> vec3f { if (isEye) { return lampsAt(at, normal, way, rough); } return vec3f(0.0); }
fn sunGlint(at: vec3f, normal: vec3f, way: vec3f, rough: f32) -> vec3f {
  if (isEye) {
    let flat = lightNow.flat > 0.5;
    if (!sunIs_() | !(flat | (dot(normal, lightNow.toSun) > 0.0))) { return vec3f(0.0); }
    var lit = 0.0;
    if (flat) { lit = flatFrom(0, at.xy); } else { lit = sunShade_(at, normal); }
    var sun = lightNow.sun; if (partTold > 0.25) { sun = mix(sun, softFill_(sun), min(2.2 * partTold, 1.0)); }
    return sun * (lit * select(grained_(dot(normal, lightNow.toSun), rough), 1.0, flat) * glint(way, lightNow.toSun, rough * rough + 0.25 * lightNow.sunAngle * lightNow.sunAngle));
  }
  return vec3f(0.0);
}
// (what a mirror that rough sends the eye, white: every light's glint and what lies along its way)
fn reflection(at: vec3f, normal: vec3f, roughness: f32) -> vec3f {
  let way = mirrorWay(at, normal); let rough = roughness * roughness;
  return (lampsShow_(at, normal, way, rough) + mirrored(at, normal, way, rough) + sunGlint(at, normal, way, rough)) * partOpen(normal);
}

fn castShadow(c: VertexOutput) -> bool { return true; }

// (the sky's light on a face by 8 rows: skies.js. Nought: all alike. A row's step: a draw's)
fn skyRow_(k: i32, x: f32) -> vec3f { return skyCorners[k].rgb + (skyCorners[k + 1].rgb - skyCorners[k].rgb) * x; }
var<uniform> skySH: array<vec4f, 4>;
fn skyOn(n: vec3f) -> vec3f {
  let v = vec4f(1.0, n);
  return max(vec3f(0.0), vec3f(dot(v, skySH[0]), dot(v, skySH[1]), dot(v, skySH[2])));
}
fn skylight(normal: vec3f) -> vec3f { return skyOn(normal) * partOpen(normal); }
// (irradiance where no shape says it, the linker: none, and the sky's share)
fn openAt(at: vec3f, normal: vec3f) -> vec4f { return vec4f(0.0, 0.0, 0.0, skyShare(at + normal * 0.06)); }
// (keptOn_: irradiance, kept for a face asked of it twice: \`specular\`, \`ambient\`)
var<private> keptOf: vec4f;
var<private> keptHas: vec4f;
var<private> keptFaced: vec3f;
fn keptOn_(at: vec3f, normal: vec3f) -> vec4f {
  if (keptHas.w < 0.5 || any(bitcast<vec3u>(keptHas.xyz) != bitcast<vec3u>(at)) || any(bitcast<vec3u>(keptFaced) != bitcast<vec3u>(normal))) { keptOf = irradiance(overFoot_(at, normal), normal) * underfoot_(at, normal); keptHas = vec4f(at, 1.0); keptFaced = normal; }
  return keptOf;
}
fn keptOn__once(at: vec3f, normal: vec3f) -> bool { return true; }
// (WHAT LOOKS DOWN ON A PERSON HAS THE LIGHT OF WHERE IT IS: a cell's step along its face, under a sole, is in the floor or below it, and a sole's rim over a thin floor had the light of the room or the sky beneath)
fn overFoot_(at: vec3f, normal: vec3f) -> vec3f { if (partTold <= 0.0) { return at; } return vec3f(at.x, at.y + 0.25 * max(-faced_(normal).y, 0.0), at.z); }
// (the round a mirror's way, sky shut out; a game's own camera: the face's own; irradiance unsaid: none)
fn mirrorRound_(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { if (!irradiance_said) { return vec3f(0.0); } if (isEye) { return irradiance(overFoot_(at, way), way).rgb * (1.0 - kept.a); } return kept.rgb * (1.0 - kept.a); }
// WHAT CHANGES SLOWLY ACROSS THE PICTURE IS ASKED ONCE A SQUARE, its pictures' texel (page), two pixels wide, on a denser glass two of the page's, by uv (camera.resolution binds its own row): a stored surface's share of sun, lamps and
// round at its pixel nearest the eye (storedNear_; none under open sky; wider: four gathers half a square apart, and the nearest of them that stored one): one a page's pixel wide before another is always one. WHERE ONE LIES A TENTH OF THE WAY BEHIND ANOTHER, THE SQUARES TAKE TURNS as a chessboard's fields: the nearest, the farthest, so a pixel of either has its own among its four (all the nearest: grass between two legs had the legs' shade).
// gatheredRound: the round (NONE SAID: the eye's glints), the sky's share; gatheredLamps: a matte face's lamps, the sun's share; gatheredSent, a round said: what both send the mirror's way, the round's share;
// gatheredBy: that pixel's way and depth (squareBy_). The surfaces' light alone reads these (name_gathered).
// WHAT NO LIGHT OF THE WORLD READS IS IN NO LETTER OF THESE (the linker's name_asked); a picture read for it alone none draws (lamps asked, no sun's shade);
// NO LAMP, NO ROUND SAID: gatheredOpen, each share's lack of one; gatheredNear, the square.
struct Gathered_ { gatheredRound: vec4f, gatheredLamps: vec4f, gatheredSent: vec4f, gatheredBy: u32 }
const weighs = vec3f(0.2126, 0.7152, 0.0722);
// (a word: a surface's way, a byte each way over the octahedron from 1, nought facing none; one over its meters, a half float; a flat camera's share of depth, whole)
fn squareBy_(z: f32, v: vec3f) -> u32 {
  let m = abs(v.x) + abs(v.y) + abs(v.z); var q = vec2u(0u);
  if (m > 0.0001) { var o = v.xy / m; if (v.z < 0.0) { o = (1.0 - abs(o.yx)) * select(vec2f(-1.0), vec2f(1.0), o >= vec2f(0.0)); } q = vec2u(o * 127.0 + 128.5); }
  var far = pack2x16float(vec2f(z, 0.0)); if (camera.fov == 0.0) { far = u32(saturate(z) * 65535.0 + 0.5); } return q.x | (q.y << 8u) | (far << 16u);
}
struct Open_ { gatheredOpen: vec4f, gatheredNear: vec2u }
fn gathers(p: Pixel) -> Gathered_ { if (${GIVEN}) { return gathersAt_(p); } return Gathered_(); }
fn gathersOpen(p: Pixel) -> Open_ { if (${GIVEN}) { return Open_(); } let g = gathersAt_(p); return Open_(vec4f(1.0 - g.gatheredLamps.a, 1.0 - g.gatheredRound.a, 0.0, 0.0), vec2u(g.gatheredBy & 65535u, g.gatheredBy >> 16u)); }
fn which4_(v: vec4f, a: f32) -> u32 { return select(select(select(3u, 2u, v.z == a), 1u, v.y == a), 0u, v.x == a); }
fn gathersAt_(p: Pixel) -> Gathered_ {
  let n = vec2f(textureDimensions(depth)); let f = abs(bitcast<vec2f>(p.px | vec2u(0x4b000000u)) - 8388608.0); let k = max(0.5 * n * p.uv / (f + 0.5), vec2f(1.0)); let c = f * 2.0 * k + 0.5; let b = vec4u(vec4f(c, c + k)); var s: Stored_;
  // (a square two pixels wide is the first four alone: the others reach a pixel past it)
  let u = vec4f(b + 1u) / n.xyxy; let one = vec4f(1.0); var g = mat4x4f(textureGather(depth, nearestSampler, u.xy), one, one, one);
  if max(k.x, k.y) > 1.001 { ${["zy", "xw", "zw"].map((at, i) => `g[${i + 1}] = textureGather(depth, nearestSampler, u.${at});`).join(" ")} }
  let d = transpose(g); var m = min(min(d[0], d[1]), min(d[2], d[3])); let e = max(max(fract(d[0]), fract(d[1])), max(fract(d[2]), fract(d[3]))); let far = most4_(e); let near = min(min(m.x, m.y), min(m.z, m.w));
  // (THE FARTHEST PIXEL OF THE SQUARE, each second square: of the farthest of the four's nearest, every one a blade in thick grass, no square answered for the ground, and four lit blades laid the sun on the shaded ground between them)
  if ((p.px.x ^ p.px.y) & 1u) == 1u && select((0.9 - 0.9 * near) > (1.0 - far), (far - near) * camera.deep_ > 0.5, camera.fov == 0.0) { let q = which4_(e, far); let k = which4_(fract(g[q]), far); s = storedAt_(select(b.xy, b.zw, vec2<bool>((q & 1u) == 1u, q > 1u)) + vec2u(vec2<bool>(k - 1u < 2u, k < 2u))); }
  // (THE FOUR IN THEIR ORDER TILL ONE STORED A PIXEL: a square that stored none says full sun and open sky. Of the nearest four alone, what the Earth had taken out of the picture before lay there at a screen of 1.25 to 2 pixels to the page's, three squares in four, and every shaded street stood in pale dots, at 2 in the sun, 16 Dec)
  for (var i = 0; i < 4 && !s.is; i++) {
    let l = min(min(m.x, m.y), min(m.z, m.w)); if !(l < 1.0) { break; }
    let k = which4_(m, l); m = select(m, one, vec4u(0u, 1u, 2u, 3u) == vec4u(k)); s = storedNear_(select(b.xy, b.zw, vec2<bool>((k & 1u) == 1u, k > 1u)));
  }
  return gathered_(s.is, s.at, s.normal, s.rough, s.z);
}
fn gathered_(is: bool, at: vec3f, normal: vec3f, rough: f32, z: f32) -> Gathered_ {
  if (!is) { return Gathered_(vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0), 0u); }
  var glints = vec3f(0.0); var matte = vec3f(0.0); var kept = vec4f(0.0, 0.0, 0.0, 1.0); var round = vec3f(0.0); var sun = 0.0;
  // (the sun's shade first: no read of it holds the lamps' or the round's light)
  if (sunShade__asked) {
    let face = faced_(normal);
    if (lightNow.flat < 0.5 && sunIs_() && dot(face, lightNow.toSun) > -reach_()) { sun = sunShadesLaid_(at, face); if (sun > 0.0) { sun *= fogShadow(at) * cloudShadow(at); } }
  }
  let way = mirrorWay(at, normal);
  if (isEye) { if (lampsShow__asked) { glints = lampsAt(at, normal, way, rough * rough); } }
  if (lampsAt_asked || lampsShow__asked) { matte = lamplight(at, normal); }
  var along = vec4f(0.0); var more = false;
  if (keptOn__asked) { if (irradiance_said && mirrorRound__asked) { if (isEye) { if (roundSent__said) { if (rough <= 0.6 && all(faced_(way) == faced_(normal))) { roundWay_ = way; } } }
    for (var t = 0; t < 2; t++) { if (t < 1 || more) { ${roundText} } } } else { ${roundText} } }
  kept *= underfoot_(at, normal); if !irradiance_said { kept += vec4f(glints, 0.0); glints = vec3f(); } let sent = glints + round; return Gathered_(kept, vec4f(matte, sun), vec4f(sent, dot(round, weighs) / max(dot(sent, weighs), 0.000001)), squareBy_(z, normal));
}
var<private> gatheredA: vec4f;
var<private> gatheredB: vec4f;
var<private> gatheredC: vec4f;
var<private> gatheredLow: f32;
// lightsBy_: a pixel's own of the four squares round it, each by how far its surface is the pixel's: one over the meters, its way. ALL FOUR: the sampler mixes them, a read each, ASKED AHEAD OF THE FOUR'S SUMS; else each row by what they are, the rows by both: one test. NONE: the four a square up, down, before, behind, till one is of it. gatheredOpen's MIX IS READ FIRST: lacks are nought to one, so nought, or the sun's one, is each square's: none read.
// A ROUND SAID, THE MIRROR'S WAY IS READ ONCE, WHERE ASKED (sent_); else gatheredC: the glints. Till then both reads' places; gatheredLow: the second's share, nought of the four's mix, less once read. (sentRound_: a twin is laid uncut)
// (depth, normal: litAt_'s. One over the meters: straight over a plane's picture. A twentieth apart: two surfaces; a flat camera's share, two steps.
// A square's way: 127ths over the octahedron, folded facing down, past its corner facing none. ONLY HOW THE FOUR STAND TO EACH OTHER IS READ: four of one way, by depth. Whole numbers: single_'s bits. WHERE NONE IS OF THE SURFACE THE ONE LEAST FAR OFF IS TAKEN: level with far grass each second row of it found none of its own, and beside a leg had the leg's shade)
// (A PLACE IS IN SQUARES. gatheredIn_, a draw's: the window's last middle, a square's step over a pass's pictures, one size. a: a row's first middle; off it the edge)
// (A SQUARE'S LIGHT LIES WHERE IT WAS ASKED: at its pixel nearest the eye (gathersAt_), the one of its corners a surface leans to the eye by, which the pixel's own normal says across and down the glass. Laid at the square's middle, a ground's light lay half a pixel up the glass and half aside: the edge of a shadow along a street 1.5 pixels off its place, read, and far off, where a row is no square's neighbour by depth, each second row had the row before's)
fn squaresAre_(w: vec4u, z: f32, normal: vec3f) -> vec4f {
  var off = vec4f(0.0); let k = vec4u(0x4b000000u);
  if (camera.fov == 0.0) { off = abs(abs(bitcast<vec4f>((w >> vec4u(16u)) | k) - 8388608.0) / 65535.0 - z) * 32768.0; } else { let d = vec4f(unpack2x16float(w.x).y, unpack2x16float(w.y).y, unpack2x16float(w.z).y, unpack2x16float(w.w).y); off = abs(d - z) * 20.0 / max(d, vec4f(z)); }
  let by = 0.0001 / (1.0 + off * off * off * off) + max(1.0 - off, vec4f(0.0)); let way = w & vec4u(65535u); if (all(way == way.xxxx)) { return by; }
  var x = bitcast<vec4f>((way & vec4u(255u)) | k) - 8388736.0; var y = bitcast<vec4f>((way >> vec4u(8u)) | k) - 8388736.0; let a = 127.0 - abs(x); let b = 127.0 - abs(y); let up = a - abs(y); x = clamp(x, -b, b); y = clamp(y, -a, a);
  let turn = max(select(x * normal.x + y * normal.y + up * normal.z, vec4f(0.0), up < vec4f(-128.0)), vec4f(0.0)); let turn2 = turn * turn / (x * x + y * y + up * up); let turn4 = turn2 * turn2;
  return by * (0.01 + turn4 * turn4);
}
fn lightsBy__gathered(px: vec2u, z: f32, normal: vec3f) { lightsMixed_(px, z, normal); }
fn gatheredAt_(at: vec2f) -> mat2x4f {
  if (${GIVEN}) { var a = vec4f(0.0); var b = a; if (keptOn__asked) { a = textureSampleLevel(gatheredRound, linearSampler, there_(at), 0.0); } if (lampsAt_asked || sunShade__asked) { b = textureSampleLevel(gatheredLamps, linearSampler, there_(at), 0.0); } return mat2x4f(a, b); }
  let o = textureSampleLevel(gatheredOpen, linearSampler, there_(at), 0.0); return mat2x4f(vec4f(0.0, 0.0, 0.0, 1.0 - o.g), vec4f(0.0, 0.0, 0.0, 1.0 - o.r));
}
fn gatheredBy_(at: vec2f) -> vec4u { if (${GIVEN}) { return textureGather(0, gatheredBy, nearestSampler, there_(at)); } return textureGather(0, gatheredNear, nearestSampler, there_(at)) | (textureGather(1, gatheredNear, nearestSampler, there_(at)) << vec4u(16u)); }
fn gatheredIn_() -> vec4f { if (${GIVEN}) { let n = vec2f(textureDimensions(gatheredRound)); return vec4f(n - 0.5, gatheredRound_uv_(vec2f(0.5)) / (0.5 * n)); } let n = vec2f(textureDimensions(gatheredOpen)); return vec4f(n - 0.5, gatheredOpen_uv_(vec2f(0.5)) / (0.5 * n)); }
fn lightsMixed_(px: vec2u, z: f32, normal: vec3f) { if (keptOn__asked || sunShade__asked || lampsAt_asked || lampsShow__asked || mirrorRound__asked) {
  let n = gatheredIn_(); let k = vec2u(0x4b000000u); let sq = min((n.xy + 0.5) / abs(bitcast<vec2f>(textureDimensions(depth) | k) - 8388608.0), vec2f(0.5)); var at = abs(bitcast<vec2f>(px | k) - 8388607.5) * sq + select(0.5 * sq - 0.5, 0.5 - 0.5 * sq, vec2f(dot(normal, camera.right), -dot(normal, camera.up)) >= vec2f(0.0));
  // (OFF EVERY MIDDLE BY A HUNDREDTH OF A SQUARE: each of the four has a share of the mix, so what it says of all is said of each. On a middle it was one square's alone: a lit blade's, and the ground in shade behind it had sunlit dots and lines a pixel wide)
  var a = floor(at + 0.5) - 0.5; at = a + clamp(at - a, vec2f(0.01), vec2f(0.99)); var uv = min(at, n.xy) * n.zw; var c = vec4f(uv, uv); var low = 0.0;
  var m = gatheredAt_(uv); if (!(${GIVEN})) { gatheredA = m[0]; gatheredB = m[1]; if ((m[0].a == 1.0) & (fract(m[1].a) == 0.0)) { return; } }
  // (a device read short, by the line of now.js, as its program is made: the four squares' mix as the sampler gives it, no square weighed by how far its surface is the pixel's)
  if (gpuBenchmark <= ${dear.benchmark}) {
  var is = squaresAre_(gatheredBy_((a + 0.5) * n.zw).wzxy, z, normal); var most = most4_(is);
  if ((most < 0.000102) | !(min(min(is.x, is.y), min(is.z, is.w)) > 0.5 * most)) {
    let own = at; for (var i = 0u; i < 4u && most < 0.000102; i++) { let by = f32(i & 1u) * 2.0 - 1.0; let at2 = clamp(own + select(vec2f(by, 0.0), vec2f(0.0, by), i < 2u), vec2f(0.0), n.xy - 0.01); let a2 = floor(at2 + 0.5) - 0.5; let is2 = squaresAre_(gatheredBy_((a2 + 0.5) * n.zw).wzxy, z, normal); let most2 = most4_(is2); if (most2 > most) { at = at2; a = a2; is = is2; most = most2; } }
    let f = at - a; let g = 1.0 - f; let by = is * vec4f(g.x, f.x, g.x, f.x) * vec4f(g.yy, f.yy);
    let rows = by.xz + by.yw; low = rows.y / (rows.x + rows.y); c = min(vec4f(a.x + by.y / rows.x, a.y, a.x + by.w / rows.y, a.y + 1.0), n.xyxy) * n.zwzw;
    let p = gatheredAt_(c.xy) * (1.0 - low); m = gatheredAt_(c.zw) * low + p;
  }
  }
  if irradiance_said { gatheredC = c; gatheredLow = low; } else { gatheredC = vec4f(m[0].rgb, 0.0); m[0] = vec4f(0.0, 0.0, 0.0, m[0].a); } gatheredA = m[0]; gatheredB = m[1];
} }
fn sunShade__gathered(at: vec3f, normal: vec3f) -> f32 { return gatheredB.a; }
// (A ROUND WORLD'S PLAIN FACE: one test, 3 sums; \`&\`, \`|\` lay none, \`&&\` 1. A dark sun's light is nought)
fn plain__gathered() -> bool { return (partTold <= 0.0) & !(lightNow.flat > 0.5); }
fn keptOn__gathered(at: vec3f, normal: vec3f) -> vec4f { return gatheredA; }
fn sent_() { if irradiance_said { if gatheredLow >= 0.0 { var c = textureSampleLevel(gatheredSent, linearSampler, there_(gatheredC.xy), 0.0); if gatheredLow > 0.0 { c = mix(c, textureSampleLevel(gatheredSent, linearSampler, there_(gatheredC.zw), 0.0), gatheredLow); } gatheredC = c; gatheredLow = -1.0; } } }
fn sentRound_() -> vec3f { if (!irradiance_said) { return vec3f(0.0); } sent_(); return gatheredC.rgb * gatheredC.a; }
fn mirrorRound__gathered(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { return sentRound_(); }
fn lampsAt_gathered(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f { return gatheredB.rgb; }
fn lampsShow__gathered(at: vec3f, normal: vec3f, way: vec3f, rough: f32) -> vec3f { sent_(); return gatheredC.rgb * (1.0 - gatheredC.a); }
// (of a picture drawn as the eye's own from another place, by the light gathered for it: lib/portal says what of it a pixel takes, \`lightsBy__through\`; what goes along a mirror's way, as with none gathered)
var<private> throughA: vec4f;
var<private> throughB: vec4f;
fn sunShade__through(at: vec3f, normal: vec3f) -> f32 { return throughB.a; }
fn keptOn__through(at: vec3f, normal: vec3f) -> vec4f { return throughA; }
fn mirrorRound__through(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { return throughA.rgb * (1.0 - kept.a); }
fn lampsAt_through(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f { return throughB.rgb; }
// keyed_: WHAT TAKES LIGHT IN KEEPS ITS PLANES WHERE NO SUN IS. The sky's light lies on a face by a mix of eight corners, so slowly that nose, cheek and jaw came out one flat tone in shade: what comes from all round
// falls more on what is turned up and to the eye, less on what is turned down and away (a broad key from above, from the eye and from the sun's side, by the face's own normal), as much as the light goes in. Flat cameras have none.
fn keyed_(at: vec3f, normal: vec3f) -> f32 {
  if (partTold <= 0.0 || lightNow.flat > 0.5) { return 1.0; }
  var side = 0.0; if (sunIs_()) { side = dot(normal, lightNow.toSun); } let turned = smoothstep(0.1, 1.0, 0.5 + 0.264 * (normal.y + side) - 0.231 * dot(normal, eyeWay_(at)));
  return mix(1.0, 0.35 + 0.9 * turned, 0.85 * takes_());
}
fn ambient(at: vec3f, normal: vec3f) -> vec3f {
  let kept = keptOn_(at, normal); var sum = kept.rgb; if (plain_() & (kept.a > 0.0)) { return (sum + skyOn(normal) * kept.a) * partOpen(normal); }
  if (kept.a > 0.0) { sum += skyOn(select(normal, vec3f(0.0, 1.0, 0.0), lightNow.flat > 0.5)) * kept.a; }
  if (partTold <= 0.0) { return sum * partOpen(normal); }
  // (what comes from all round goes in on every side and comes out mixed, nearer white than the sky over it: white is white in its own shade.
  // OUT OF THE SUN'S REACH AN EYE OPENS TO WHO STANDS THERE: the darker what they send back, the more it is lifted, by a root of how far under a quarter of white it is, flesh by four ninths and hair by a fifth, or a dark face in shade, and by night, is a hole with eyes; dark cloth is dark there, and its form is the light its edges take (edged_); and flesh by more of its own color, by how much red its tone sends back (partBlood: where skin is pale its blood shows through, half of it; tan and brown a tenth: at six tenths they were brick red, and a pale face with a tenth was ash). All of it as the glass shows it, and never past their own tone in a white light. lit: how much of them the sun lights, where none is added, and half lit nearly all: a cheek the sun only grazes was grayer than the neck in shade)
  var fell = mix(sum, dot(sum, weighs) * vec3f(1.04, 1.0, 0.94), 0.85 * takes_()); let shows = max(dot(fell, weighs) * eyeOpen_(), 0.0001); let key = keyed_(at, normal); fell *= key * opened_(normal) * edged_(at, normal);
  var lit = 0.0; let sun = dot(lightNow.sun, weighs); if (sun > 0.0) { lit = saturate(1.5 * min(sun, 1.0) * dot(softly_(facing_(normal, lightNow.toSun)), weighs) * sunShade_(at, normal)); }
  if (partTold > 0.25) { let away = saturate(1.0 - key); fell *= 1.0 + (partGive - dot(partGive, weighs)) * (partBlood + partLives * max(14.0 - 35.0 * partLuma, 0.0) * away * away) * (1.0 - lit * lit); }
  return fell * mix(clamp(pow((0.25 + 3.4 * partLives * partLuma) / max(shows * partLuma, 0.0001), select(select(0.2, 0.0, wove_()), 0.44, partTold > 0.25)), 1.0, max(1.0 / shows, 1.0)), 1.0, lit);
}
fn lightAt(at: vec3f) -> vec4f {
  return vec4f(0.25 * lampsRound(at)[0].xyz, skyShare(at));
}
// THE PICTURE A MIRROR'S WAY IS WALKED ACROSS, read backwards by the eye's own lens (Seen: its glass's middle, and how far a meter
// aside reaches across it a meter out, each way). seenSmall: a texel's light (rgb; none where no number) and its meters along the eye's way
// (a; 60000: the sky; ALL OF IT, UNREAD, WHERE NO WAY IS WALKED: a flat place, an eye of no depth). seenSoft: a quarter as fine each way,
// a texel the mean of sixteen of seenSmall's. DRAWN BEHIND THE SCENE (late), its light and depth still near a GPU: a mirror reads the frame before's.
struct Seen { middle: vec2f, reach: vec2f }
fn seenBy() -> Seen {
  let t = tan(mainCamera.fov * 0.5); let half = 0.5 * mainCamera.viewport.zw;
  return Seen(mainCamera.viewport.xy + half, half / vec2f(t * mainCamera.resolution.x / mainCamera.resolution.y, -t));
}
fn seenLight_(c: vec3f) -> vec3f { return select(c, vec3f(0.0), bitcast<u32>(c.r + c.g + c.b) >= 2139095040u); }
fn seenAired_(c: vec3f, uv: vec2f) -> vec3f { let air = sceneAir_(uv); if (any(air != vec4f(0.0))) { return seenLight_(airLaid_(vec4f(c, 1.0), air).rgb); } return c; }
fn seenSmalls(p: Pixel) -> vec4f {
  // (THE METERS ARE THE EYE'S WAY'S, as the walk counts them: no pixel's own way is worked out but the air's; sky behind moving air: its midst's, under nought: mirrorAir_)
  if (lightNow.flat > 0.5 || mainCamera.fov == 0.0) { return vec4f(0.0, 0.0, 0.0, 60000.0); }
  let uv = (vec2f(p.px) + 0.5) / seenSize_(); let far = textureLoad(depth, vec2i(uv * vec2f(textureDimensions(depth))), 0); let c = seenLight_(scene(uv).rgb); var m = meters(far, mainCamera); if (m >= 60000.0) { m = 60000.0; let air = airFar_(uv); if (air > 0.0) { m = -air / length(seenWay(uv, seenBy())); } }
  return vec4f(seenAired_(c, uv), m);
}
fn seenSofts(p: Pixel) -> vec4f {
  // (no sky in it: a mirror's own sky lies beside it, and a pine's light mixed with the sky's is a pale pine. a: how much of it stands, moving air too)
  let wide4 = 0.5 / vec2f(textureDimensions(seenSoft)); let uv = (2.0 * vec2f(p.px) + 1.0) * wide4; ${QUARTERS.map((q, k) => `let t${k} = uv + ${q} * wide4;`).join(" ")}
  // (a read lies where four of its texels meet: their light's mean, counted where two stand. A BLOCK'S READS ARE ASKED TOGETHER, behind no test: a thread waits once)
  ${QUARTERS.map((_, k) => `let m${k} = textureGather(3, seenSmall, linearSampler, t${k}); let c${k} = textureSampleLevel(seenSmall, linearSampler, t${k}, 0.0).rgb;`).join(" ")}
  var on = vec4f(${QUARTERS.map((_, k) => `dot(vec4f((m${k} >= vec4f(0.0)) & (m${k} < vec4f(60000.0))), vec4f(1.0))`).join(", ")}) >= vec4f(2.0); var stands = dot(vec4f(on), vec4f(0.25));
  if (stands == 0.0) { if (dot(vec4f(${QUARTERS.map((_, k) => `m${k} < vec4f(0.0)`).join(") + vec4f(")}), vec4f(1.0)) < 8.0) { return vec4f(0.0); } stands = 1.0; on = vec4<bool>(true); }
  return vec4f(0.25 * (${QUARTERS.map((_, k) => `select(vec3f(0.0), c${k}, on[${k}])`).join(" + ")}), stands);
}
fn seenWay(uv: vec2f, s: Seen) -> vec3f {
  let off = (uv - s.middle) / s.reach;
  return mainCamera.forward + mainCamera.right * off.x + mainCamera.up * off.y;
}
// THE SKY is a game's own to say; this plain one is the start: blue by day as bright as its sun, dark by night.
struct SkyNow { toSun: vec4f, sun: vec4f }
var<uniform> skyNow: SkyNow;
fn sky(direction: vec3f) -> vec3f { return skyPlain_(direction); }
fn skyPlain_(direction: vec3f) -> vec3f {
  let day = skyNow.toSun.w; let high = mix(vec3f(0.0012, 0.002, 0.007), vec3f(0.06, 0.17, 0.52), day); let low = mix(vec3f(0.004, 0.007, 0.018), vec3f(0.42, 0.58, 0.84), day);
  // (under the horizon, where the first mix is low whole, it dims to three tenths: one factor)
  return mix(low, high, pow(max(direction.y, 0.0), 0.42)) * (0.3 + 0.7 * smoothstep(-0.3, 0.0, direction.y));
}
fn environment(direction: vec3f) -> vec3f { return sky(direction); }
fn fogShadow(at: vec3f) -> f32 { return 1.0; }
// (lib/clouds says these, and lib/fog the last)
fn cloudShadow(at: vec3f) -> f32 { return 1.0; }
fn cloudOver_(at: vec3f) -> vec4f { return vec4f(0.0); }
fn fogSeen(at: vec3f) -> vec4f { return vec4f(0.0); }
fn fogHides_(at: vec3f) -> f32 { return 1.0 - (1.0 - fogSeen(at).a) * (1.0 - cloudOver_(at).a); }
fn fogged(color: vec3f, at: vec3f) -> vec3f { let c = cloudOver_(at); return color * (1.0 - c.a) + c.rgb; }
// A FACE IN A WORLD WITH NO fn lit OF ITS OWN IS LIT BY THIS, and seen through the world's air (lib/fog).
fn lighted_(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return fogged(color * (sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal)), at); }
// (THE PLAINER LIGHT of what is seen through on a device read short, lib/frame/surfaces's: the sun and the sky by the face's turn to each, and each lamp by it (lampsPlain_). No shade of anything, no light come round: ONE READ OF THE PICTURES FROM ABOVE a pixel is dearer on such a GPU than all of this)
fn sunlight_plainer(at: vec3f, normal: vec3f) -> vec3f { if (lightFlat()) { return lightNow.sun * flatFrom(0, at.xy); } return lightNow.sun * max(dot(normal, lightNow.toSun), 0.0); }
fn ambient_plainer(at: vec3f, normal: vec3f) -> vec3f { return skyOn(select(normal, vec3f(0.0, 1.0, 0.0), lightFlat())); }
fn lamplight_plainer(at: vec3f, normal: vec3f) -> vec3f { return lampsPlain_(at, normal); }
// WHAT A FACE SENDS THE EYE OF ITSELF, beside its matte light: every light's glint and the sky along the mirror's way, the picture apart
// (\`reflection\` walks it, at a pass's cost). f0: what a face that looks at the eye sends, 0.04 of no metal, a metal's own color: more at a
// glancing eye. A glint's spread: the roughness squared, radians. All rough and no metal: none. The sky
// is the game's \`environment\`, which lights the world: its \`sky\` may read pictures, and a program holds sixteen.
// (MOST FACES, plain, no sharper than the sky's mean, PASS ONE TEST: their own arm; sky: first the sharp one)
fn specular(at: vec3f, normal: vec3f, roughness: f32, f0: vec3f) -> vec3f {
  let rough = roughness * roughness; var way: vec3f; var sky: vec3f;
  if (plain_() & (rough >= 0.2) & (rough < 1.0)) { way = mirrorWay(at, normal); sky = mirrorOpen(at, way, rough, sky, keptOn_(at, normal)); } else {
    if ((roughness >= 1.0) & all(f0 <= vec3f(0.04))) { return vec3f(0.0); } way = mirrorWay(at, normal); let kept = keptOn_(at, normal); if ((kept.a > 0.0) & (rough < 0.2)) { sky = environment(way); } sky = mirrorOpen(at, way, rough, sky, kept); sky*=1.-castingPit*(.28+.36*rough);
    // (what takes light in mirrors what comes from all round as it is lit by it, nearer white; and flesh sends a glancing eye no more of it than that)
    if (!plain_()) { let sent = mirrorSent(f0, roughness, mix(1.0, dot(normal, way), select(1.0, smoothstep(0.5, 1.0, partOpen(normal)), partTold > 0.25)), min(2.2 * goes_(), 1.0)); if (partTold > 0.0) { sky = mix(sky, dot(sky, weighs) * vec3f(1.04, 1.0, 0.94), 0.85 * takes_()); } return (lampsShow_(at, normal, way, rough) + sky + sunGlint(at, normal, way, rough)) * partOpen(normal) * sent; }
  }
  return (lampsShow_(at, normal, way, rough) + sky + select(vec3f(0.0), lightNow.sun * (sunShade_(at, normal) * grained_(dot(normal, lightNow.toSun), rough) * glint(way, lightNow.toSun, rough * rough + 0.25 * lightNow.sunAngle * lightNow.sunAngle)), dot(normal, lightNow.toSun) > 0.0)) * partOpen(normal) * mirrorSent(f0, roughness, dot(normal, way), 0.0);
}
// A PAINTED FACE (lib/mesh), a game's own to say again: its matte share by the world's \`lit\`, and what it sends of itself. (the glints are asked
// first: the lamps' matte light is kept for \`lit\`)
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f {
  let sent = specular(at, normal, roughness, mix(vec3f(0.04), color, metalness));
  return lit_(color * (1.0 - metalness), at, normal) + sent + emissive;
}

// eyeAt(at) -> the eye that holds a place: of those in the pass's camera's space, the one with the nearest focus over the ground, a second's as its
// picture from above lies round it (a picture of the sun sees as far up and down as the ground is wide). NOEYE_: none. 0: the eye.
const NOEYE_ = 0xffffffffu;
fn eyeAt(at: vec3f) -> u32 {
  if (ringNow[${FOLLOWED / 4}].w < 0.5) { return 0u; }
  var best = NOEYE_; var least = 1.0e30; if (u32(ringNow[0].w) == camera.space) { best = 0u; least = distance(at.xz, ringNow[0].xz); }
  for (var e = 1u; e <= u32(ringNow[${FOLLOWED / 4}].w); e++) { let k = ${OVERS - 1}u + e; if (overDepth_camera[k].space != camera.space) { continue; } let far = distance(at.xz, overDepth_camera[k].at.xz); if (far < least) { least = far; best = e; } }
  return best;
}
`;

import { shortLine as shortLine } from "./now.js";
Object.assign(textures, { overMoving: { format: "depth16unorm", size: [OVER_PX, OVER_PX] } });
passes.push({ label: "sky shade of what moves", quicker: shortLine, shader: "castShadow", target: "overMoving", camera: [overs, "overView"], pipeline: { cullMode: "none" }, moving: true });

;$run.rule=2;$module("light/light.js",$m,{"game":true});
