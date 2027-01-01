import{addEventListener,canvas,document,haptic,keys,pad,page,pointer,pointers,storage}from"../../../spawn/device/device.mjs";import{me}from"../../../spawn/net/players.mjs";import{destroy,drop as $drop,groupOf,havingAt as $havingAt,later as $later,module as $module,on,time,typedAt as $typedAt,worldPosition}from"../../../spawn/core/world.mjs";import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./input.js";$run.rule=3;const $s0=$site("input/input.js",49,0),$s1=$site("input/input.js",50,1),$s2=$site("input/input.js",156,2),$s3=$site("input/input.js",177,3),$s4=$site("input/input.js",206,4),$s5=$site("input/input.js",263,5),$s6=$site("input/input.js",265,6),$s7=$site("input/input.js",266,7),$s8=$site("input/input.js",267,8),$s9=$site("input/input.js",313,9),$s10=$site("input/input.js",379,10),$s11=$site("input/input.js",410,11),$s12=$site("input/input.js",444,12),$s13=$site("input/input.js",531,13);



import { box, covers, laid, sees, ahead, here, nth } from "../lib/box.mjs";
import { BOXES } from "../boxes/words.js";
import { along } from "../lib/raybox.mjs";
import { makes, footed, reaches, flung, rests } from "./ring.js";
import { locks } from "./lock.js";
import { LOOK, DRAG, THUMB, REST, thrown } from "./thumb.js";


const K = (code) => keys.indexOf(code), LEFT = K("KeyA") | (K("ArrowLeft") << 8), RIGHT = K("KeyD") | (K("ArrowRight") << 8), BACK = K("KeyS") | (K("ArrowDown") << 8), FORWARD = K("KeyW") | (K("ArrowUp") << 8), MOUSE0 = K("Mouse0"), PAD0 = K("PadA"), PAD_END = K("PadRight") + 1, PAD2 = K("Pad2");

const MOUSE_BIT = new Uint8Array([0, 2, 1, 3, 4]);



const PAD = 1250;
const TILT = 1.5533;                             


const AIM_REST = 0.15;

const POINTERS = pointers.length;
const doc = typeof canvas.requestPointerLock === "function" ? document : null;















let wanted = false, wantedWas = false, heard = false, rides = false, locked = false, skip = false, barred = 0, swallowed = 0, clicked = 0, ours = false;
const asking = () => wanted, refused = (e) => { swallowed = 0; if (!doc?.pointerLockElement) ours = false; if (barred === 0 && e?.name === "SecurityError") barred = 1; }, asks = () => {const $r=$run.rule,$t=$run.thing;try{ ours = true; $run.rule=2;locks(rides, asking, refused);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
let claimed = doc !== null && !!doc.pointerLockElement;
$run.rule=2;if (claimed) asks();


let seen = 0, owed = 0, waited = false, amid = false, unlaidDirty = true;
function unlaid() { let n = 0; for (const f of $typedAt($s0, "button")) if (f.name === "press") { const t = f.thing; if (t.size === undefined && laid.where(t) < 0) n++; } return n; }
const buttoned = (x, y) => { if (laid.at(x, y, false) === 2) return true; if (value.button) for (const f of $typedAt($s1, "button")) if (f.index === 0 && laid.where(f.thing) === 0 && covers(f.thing, BOX, x, y) !== -Infinity) return true; return false; };
function presses(e) {const $r=$run.rule,$t=$run.thing;try{
  if (!doc || e.pointerType !== "mouse" || doc.pointerLockElement) return;
  $run.rule=2;if (value.button) if (wanted && unlaid() > seen) { waited = true; return; }
  if (!wanted) { if (my === null || !lockFree || e.button !== 2 || claims("Mouse2") || buttoned(e.clientX, e.clientY)) return; rides = wanted = wantedWas = true; }
  else if (buttoned(e.clientX, e.clientY)) return;
  else if (!rides) swallowed |= e.buttons;
  stirs |= 8; asks();
  if (doc.pointerLockElement) swallowed = 0;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}





const SK = [], AK = [];
let sn = 0, bn = 0, aimed = 0, pads_ = null, named = true, saidN = -1;
const claims = (code) => { const k = K(code); for (let i = 0; k > 0 && i < sn + bn; i++) { const w = i < sn ? SK[i] : HELD[i - sn]; if ((w & 255) === k || ((w >>> 8) & 255) === k || ((w >>> 16) & 255) === k || w >>> 24 === k) return true; } return false; };
function stops(bound) {
  const C = claims("ControlLeft") || claims("ControlRight"), M = claims("MetaLeft") || claims("MetaRight");
  page.stops();
  for (let i = 0; i < sn + bn; i++) for (let w = i < sn ? SK[i] : HELD[i - sn]; w !== 0; w >>>= 8) { const k = w & 255; if (k >= MOUSE0 && k < PAD_END) continue; if (!/^F\d+$/.test(keys[k])) page.stops(k, M ? 3 : 1, C ? "" : "r"); else if (keys[k] !== "F11") page.stops(k); }
  for (let i = 0; i < aimed; i++) if (AK[i] !== 0) page.stops(AK[i]);
  if (!C && claims("KeyW")) { page.stops(K("ControlLeft")); page.stops(K("ControlRight")); }
  for (let b = 1; b < 5; b++) if (((bound >>> b) & 1) === 1) { page.stops(MOUSE0 + b); if (b > 2) page.stops(b === 3 ? "BrowserBack" : "BrowserForward"); }
};$run.rule=3;
addEventListener("pointerdown", presses, true);



const V = new Float64Array(10), THUMB_X = 0, THUMB_Y = 1, TURN_X = 2, TURN_Y = 3, THROW_X = 4, THROW_Y = 5, DT = 6, OWN_X = 7, OWN_Y = 8, MOVED = 9;

const spin = (long) => (long > AIM_REST ? (((Math.min(long, 1) - AIM_REST) / (1 - AIM_REST)) ** 2 * PAD * V[DT]) / long : 0);
let pressed = 0, finger = false, righted = false, right = false, theirs = false, lockAsked = false, lockFree = false;

let boundS = 0, boundB = 0, asked = false, B = null;
const mice = (held) => { let b = 0; for (; held !== 0; held >>>= 8) { const k = (held & 255) - MOUSE0; if (k === 1 || k === 3 || k === 4) b |= 1 << k; } return b; };





const LOOKS = "lib/input", STOOD = 0.1, PAIR = new Float32Array(2), half = (id, k) => parseInt(id.substr(8 * k, 8), 16);
let KEPT = new Float64Array(2), unread = false, whose = null, looks = false, turned = false, shifted = false;
$run.rule=2;storage.read(LOOKS).then((bytes) => { try { const was = bytes[0] ? JSON.parse(new TextDecoder().decode(bytes)) : null, is = was ? Float64Array.of(half(was[0], 0), half(was[0], 1), ...was.slice(1)) : new Float64Array(bytes.slice().buffer); if (is.length > 3) { KEPT = is; whose = null; unread = true; stirs |= 4; } } catch {  } });
const any = (held) => DOWN[held & 255] | DOWN[(held >>> 8) & 255] | DOWN[(held >>> 16) & 255] | DOWN[held >>> 24];
const padOf = (k) => (k >= PAD0 && k < PAD_END ? 1 << (k - PAD0) : 0);
const padsIn = (held) => padOf(held & 255) | padOf((held >>> 8) & 255) | padOf((held >>> 16) & 255) | padOf(held >>> 24);


const KEYS = [];
let kn = 0, stirs = 7, asksPads = true, reader = 2;
const SEEN = new Uint8Array(256), DOWN = new Uint8Array(256), AXES = new Float64Array(4);
function reads(held) {
  for (; held !== 0; held >>>= 8) {
    const k = held & 255, was = SEEN[k]; SEEN[k] = was | reader; if (was !== 0 || (k >= MOUSE0 && k < PAD0)) continue;
    DOWN[k] = keys.held(+k) ? 1 : 0; KEYS[kn++] = k;
    if (k >= PAD2 && asksPads) { asksPads = false; $later("input/pads.js", () => import("./pads.js")).then((m) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;pads_ = m.pads(V, spin, OWN_X, PAD2, K("Pad3") - PAD2); stirs = 7;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}); }
  }
};$run.rule=3;
for (let k = PAD0; k < PAD0 + 6; k++) reads(k);


let pads = false, lived = true, wrote = false, mouse = 0;



let clicks = 0;
function fresh(held) {
  for (; held !== 0; held >>>= 8) { const k = held & 255; if (k >= MOUSE0 && k < PAD0 ? ((clicks >>> (k - MOUSE0)) & 1) === 1 && !(page.carried() & 1) : DOWN[k] !== 0 && !page.carried(k)) return true; }
  return false;
}

const SIDES = [".keyLeft", ".keyRight", ".keyBack", ".keyForward"], SN = [], BN = [];
const SG = [], BG = [];
let gave = null, my = null;
const notMine = (f) => f.player !== undefined && (my === null || f.player !== me); 
const RAYS = POINTERS, hold = new Array(POINTERS + 1).fill(null), FRONT = new Float64Array(POINTERS), BEGAN = new Float64Array(POINTERS), BOX = new Float64Array(5), AT = new Float64Array(5);





const PICK = 65536;
let gripped = 0, waits = 0, tapped = 0, strikes = 0, near = 0, placed = false;
function stands() {const $r=$run.rule,$t=$run.thing;try{ placed = true; laid.placed = null; $run.rule=2;if (!pointer.touch) sees(); page.picked(here() ? 1 : 2);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}

const RAY = new Float64Array(11), FAR = 7;



let kept = 0, unsaid = 0, again = 0, late = 0;
function holds(t) { let by = 0; for (let q = gripped | tapped | unsaid; q !== 0; q &= q - 1) { const p = 31 - Math.clz32(q & -q); if (hold[p] === t) by |= 1 << p; } return by; }
function goesOn(was, t, on) {
  for (let q = on; q !== 0; q &= q - 1) {
    const p = 31 - Math.clz32(q & -q), bit = 1 << p; if (hold[p] !== was) continue;
    hold[p] = t; if ((waits & bit) !== 0) continue;
    stirs |= 2; if (((tapped & unsaid | late) & bit) !== 0) { again |= bit; late &= ~bit; } else kept |= bit;
  }
}



const inPlace = (f, t, where) => where === 1 || (where < 0 && f.name === "press" && t.size !== undefined && worldPosition(t, AT) && AT[0] > 0);
function places(drawn) {const $r=$run.rule,$t=$run.thing;try{
  hold[RAYS] = null; let seen = 0, least = Infinity;
  if (value.button) {for (const f of $typedAt($s2, "button")) {$run.rule=$r;
    if (f.player !== undefined) continue;
    const t = f.thing, where = laid.where(t); if (!inPlace(f, t, where)) continue;
    if (seen === 0) { RAY[FAR] = Infinity; $run.rule=2;pointer.ray(RAY); if (!(RAY[0] > 0)) return;;$run.rule=$r; seen = drawn ? ahead(RAY) : null; }
    if (!placed) stands();
    if (where === 1) { if (f.index === 0 && laid.along(t, RAY)) hold[RAYS] = t; continue; }
    const b = f.thing, s = b.size; BOX[2] = s.x; BOX[3] = s.y; if (box(AT, BOX) !== RAY[0]) continue;
    if (!drawn) {
      const x = BOX[0] - RAY[1], y = BOX[1] - RAY[2], z = BOX[2] - RAY[3], to = Math.max(0, (x * RAY[4] + y * RAY[5] + z * RAY[6]) / (RAY[4] * RAY[4] + RAY[5] * RAY[5] + RAY[6] * RAY[6]));
      if ((x - to * RAY[4]) ** 2 + (y - to * RAY[5]) ** 2 + (z - to * RAY[6]) ** 2 <= (s.x * s.x + s.y * s.y + s.z * s.z) / 4) hold[RAYS] = t;
      continue;
    }
    const n = seen === null ? Infinity : nth(t, seen);
    if (n < least) { least = n; hold[RAYS] = t; RAY[FAR] = -Infinity; } else if (along(t, AT, BOX, RAY)) hold[RAYS] = t;
  };$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}}


const PADS = [], NTH = [], HELD = [];
function names() {
  let n = 0, multi = false; last = -1;
  for (const f of $typedAt($s3, "button")) {
    const hers = f.keys; let own = hers, given = 0;
    if (gave !== null) { if (BN[n] !== f.name) { BN[n] = f.name; BG[n] = (gave[f.name] ?? -1) | 0; } if (BG[n] !== -1) { own = BG[n]; given = padsIn(own); } }
    if (HELD[n] !== own) { named = true; reads(HELD[n] = own); }
    if (f.held !== (own && any(own))) last = n;
    PADS[n] = (hers === 0 ? 0 : padsIn(hers)) | (given << 16); NTH[n++] = f.index; if (f.index !== 0) multi = true;
  }
  bn = n;
  if (multi) for (let v = 0; v < n; ) {
    while (v < n && NTH[v] === 0) v++;
    const b = v; while (v < n && NTH[v] === 1) v++;
    const many = v - b; while (v < n && NTH[v] > 1) v++;
    for (let j = 0; j < many; j++) { let all = PADS[b - many + j]; for (let k = b + j; k < v; k += many) all |= PADS[k]; PADS[b - many + j] = all; for (let k = b + j; k < v; k += many) PADS[k] = all; }
  }
}

laid.holds = holds; laid.took = goesOn; if (!placed) laid.placed = stands;




const STEP = Math.PI / 6, FLICK = 0.7;
let head = null, flicked = false, faced = NaN, steps = 0, turnTold = NaN, turnHeld = false, headWas = NaN;

let inside = null;
function heads() {const $r=$run.rule,$t=$run.thing;try{
  const now = page.head, c = now === null || my === null ? null : mainCamera, had = head;
  if (now !== null && inside === null) { inside = () => []; $later("lib/inside.mjs", () => import("../lib/inside.mjs")).then((is) => { inside = is.inside; }); }
  $run.rule=2;head = c !== null && inside().length !== 0 ? now : null; steps = 0;
  if (head === null) { if (had !== null) { stirs |= 4; faced = NaN; turnHeld = false; for (const t of $havingAt($s4, "input/heading")) {$run.thing=t;$drop(t, "input/heading");;};$run.thing=$t; } return; }
  const x = pad.axes[2], far = Math.abs(x);
  if (far > FLICK && !flicked) steps = x > 0 ? -STEP : STEP;
  flicked = far > (flicked ? FLICK / 2 : FLICK); stirs |= 4;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
const ROUND = 2 * Math.PI;




const P = new Float32Array(POINTERS * 2);
let padIn = false, under = null, takes = 0, ringed = false, took = 0, still = 0;

let wasDown = pointers[0].buttons & 1, wasFinger = pointers[0].pointerType !== "mouse";
for (let k = 1; k < POINTERS; k++) wasDown |= (pointers[k].buttons & 1) << k;


const LANDED = new Float32Array(POINTERS * 2), CONTROLS = [];
let carried = 0, came = 0, met = 0;
function tends(down, lands) {const $r=$run.rule,$t=$run.thing;try{
  const high = canvas.height, short = Math.min(canvas.width, high) || 1;
  for (let q = down | carried | lands; q !== 0; q &= q - 1) { const k = 31 - Math.clz32(q & -q); P[k * 2] = pointers[k].x / short; P[k * 2 + 1] = (high - pointers[k].y) / short; }
  takes = 0; V[THROW_X] = 0; V[THROW_Y] = 0;
  for (let i = 0; i < stood; i++) {$run.rule=$r;
    const c = CONTROLS[i], r = c["input/control"], was = r.by;
    let by = was & (down | carried);
    $run.rule=2;if (by === 0 && lands !== 0) for (let q = lands; q !== 0; q &= q - 1) {
      const k = 31 - Math.clz32(q & -q);
      if (reaches(c, LANDED[k * 2] / short, (high - LANDED[k * 2 + 1]) / short, true)) { by = 1 << k; still |= by; break; }
    }
    takes |= by;
    if (by !== was) r.by = by;
    if (by === 0) { if (was !== 0) rests(c); continue; }
    const k = 31 - Math.clz32(by), throws = r.radius || 1;
    flung(c, P[k * 2], P[k * 2 + 1]);
    V[THROW_X] = r.tx / throws; V[THROW_Y] = r.ty / throws;
    if (V[THROW_X] * V[THROW_X] + V[THROW_Y] * V[THROW_Y] >= REST * REST) still &= ~by;;$run.rule=$r;
  };$run.rule=$r;
  const tx = V[THUMB_X], ty = V[THUMB_Y];
  thrown(V[THROW_X], V[THROW_Y], V, THUMB_X);
  if (tx !== V[THUMB_X] || ty !== V[THUMB_Y]) stirs |= 1;
}finally{$run.rule=$r;$run.thing=$t}}



let others = 0, stood = 0, worn = false, keying = false, padSpoke = false, leaned = false, moved = false, calm = false, echo = 0, grip = 0, last = 0;

laid.read = null;
export function step(dt=$run.dt) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const own = page.keys ?? null, on = pointer.touch, typing = laid.typing();
  let all = 0, n = 0;
  moved = pointer.dx !== 0 || pointer.dy !== 0; V[DT] = dt;
  if (on || others !== 0 || pointers[0].pointerType !== "mouse") for (let k = POINTERS; --k > 0; all |= pointers[k].buttons << k);
  others = all; stood = 0; worn = page.head !== null;;$run.rule=$r; keying = keys.held(); wrote = keying && (wrote || typing);
  if (my !== me || own !== gave) { my = me; stirs = 7; }
  if (own !== gave) { gave = own; SN.length = BN.length = 0; }
  if (value.aim) if (doc) { const is = !!doc.pointerLockElement; if (is && (!locked || me.god)) skip = true; if (is !== locked) { stirs |= 8; if (!is) ours = false; } locked = is; if (is) barred = -1; else claimed = false; }
  if (value.stick) for (const f of $typedAt($s5, "stick", "changed")) stirs |= 1;
  if (value.button) if (laid.keyed !== under) { under = laid.read = laid.keyed; stirs |= 2; }
  if (value.button) { for (const f of $typedAt($s6, "button", "changed")) {$run.rule=$r; unlaidDirty = true; $run.rule=2;if ((gave ?? under) !== null || pads || --echo < 0 || me.god || (f.player !== undefined && f.player !== (my || 0)) || f.held !== (holds(f.thing) & grip ? 1 : any(f.keys)) || f.pressed > f.held) stirs |= 2; else if (f.pressed > 0) { f.pressed = 0; n++; } else if (f.held < f.released) { f.released = 0; n++; };$run.rule=$r; };$run.rule=$r; echo = n; }
  if (value.aim) if (locked && !skip && moved) stirs |= 4; else for (const f of $typedAt($s7, "aim", "changed")) stirs |= 4;
  if (value.stick) { for (const c of $havingAt($s8, "input/control")) {let $g1=$run.rule=$runs($run.thing=c); CONTROLS[stood++] = c; footed(c); };$run.rule=$r;$run.thing=$t; CONTROLS.length = stood; }
  pads = keys.held("PadA") || keys.held("PadB") || keys.held("PadX") || keys.held("PadY") || keys.held("PadLB") || keys.held("PadRB") || keys.held("PadLT") || keys.held("PadRT") || keys.held("PadBack") || keys.held("PadStart") || keys.held("PadL3") || keys.held("PadR3") || keys.held("PadUp") || keys.held("PadDown") || keys.held("PadLeft") || keys.held("PadRight");
  padSpoke = pad.axes[0] !== 0 || pad.axes[1] !== 0 || pad.axes[2] !== 0 || pad.axes[3] !== 0 || pads;
  calm = !worn && (B === null || B[1] === 0) && (pointers[0].pointerType !== "mouse") === finger && !(on && padIn) && !(moved && (locked || barred > 0 || on || padIn)) && (stood === (on && ringed ? 1 : 0) || me.god);
  
  const first = pointers[0].buttons, live = pads || keying || !asksPads;
  if (live || lived) for (let i = 0; i < kn; i++) { const k = KEYS[i], is = (k < PAD0 ? keying : k >= PAD_END || pads) && keys.held(+k) ? 1 : 0; if (is !== DOWN[k]) { DOWN[k] = is; stirs |= SEEN[k]; } }
  lived = live;
  if (value.aim) {$run.rule=2;if (looks && turned && time.now - V[MOVED] > STOOD) { turned = false; storage.write(LOOKS, KEPT); };$run.rule=$r;}
  if (stirs === 0 && calm && (first | others) === 0 && !padSpoke && !(keying && (on || padIn))) return "tick";
  $run.rule=2;return worked(first, on);
}finally{$run.rule=$r;$run.thing=$t}}
function worked(first, on) {const $r=$run.rule,$t=$run.thing;try{
  const raw = first & 255, landing = first & 1792;
  swallowed &= raw; finger = landing !== 0 ? landing > 256 : pointers[0].pointerType !== "mouse"; pressed = raw & ~swallowed; if (B !== null) pressed |= B[1];
  const dragged = righted, down = !finger && (pressed & 2) !== 0; $run.rule=2;if (down && !right) theirs = claims("Mouse2") || buttoned(pointers[0].x, pointers[0].y); right = down; righted = down && !theirs;
  const now = (pressed & 1) | (others & 65535), carries = (first >>> 16) | (others >>> 16);
  const fingers = finger ? now : now & ~1, lands = (now & ~wasDown) | (finger !== wasFinger ? now & 1 : 0), lifts = wasDown & ~now;
  let pressedMouse = false, liftedMouse = false;
  if (!finger) { if ((lands & 1) === 1) pressedMouse = true; if ((lifts & 1) === 1) liftedMouse = !wasFinger; }
  wasDown = now; wasFinger = finger; came = carries & ~carried; carried = carries;
  
  for (let q = lands | came | (now & ~met); q !== 0; q &= q - 1) { const k = 31 - Math.clz32(q & -q), slid = k !== 0 || finger ? 1 : 0; LANDED[k * 2] = pointers[k].x - slid * pointers[k].dx; LANDED[k * 2 + 1] = pointers[k].y - slid * pointers[k].dy; }
  met = now;
  
  
  let held = gripped;
  if (value.button) { if ((tapped | again) !== 0) stirs |= 2; unsaid = tapped = again; again = 0; }
  let back = 0;
  if ((owed | lands | gripped) !== 0) {
    let n = seen; const mid = laid.midway(); if (value.button) if (((owed & ~PICK) | lands) !== 0 && (seen !== 0 || unlaidDirty)) { n = unlaid(); unlaidDirty = false; }
    
    if (lifts & owed) owed &= ~(lifts & page.canceled());
    if (n < seen || (amid && !mid)) back = owed & ~PICK; owed &= ~(lands | back); held &= ~back; amid = mid;
    const news = lands === 0 ? 0 : lands & ~page.carried(), fell = news | back;
    
    if (gripped !== 0 || owed >= PICK || fell !== 0) {
      const ends = waits & ~now, lets = gripped & ~now & ~ends;
      if (ends !== 0) { waits &= now; const lost = page.canceled(); for (let k = 0; k < POINTERS; k++) if (((ends & gripped & ~lost) >>> k) & 1 && !laid.slid(k, pointers[k].x, pointers[k].y)) tapped |= 1 << k; }
      gripped &= now; unsaid = lets | tapped;
      if (fell !== 0) {
        kept &= ~fell; late &= ~fell;
        for (let k = 0; k < POINTERS; k++) if (((fell >>> k) & 1) === 1) { FRONT[k] = -Infinity; hold[k] = null; BEGAN[k] = time.now; }
        
        if (value.button) for (let q = fell; q !== 0; q &= q - 1) {
          const k = 31 - Math.clz32(q & -q);
          for (const f of $typedAt($s9, "button")) {
            if (f.index !== 0 || notMine(f)) continue;
            const t = f.thing, where = laid.where(t); if (where > 0) continue;
            if (where < 0) { if (t.size === undefined || !worldPosition(t, AT)) continue; BOX[2] = t.size.x; BOX[3] = t.size.y; if (box(AT, BOX) !== 0) continue; }
            const z = covers(t, BOX, LANDED[k * 2], LANDED[k * 2 + 1]);
            if (z !== -Infinity && z >= FRONT[k]) { FRONT[k] = z; hold[k] = t; gripped |= 1 << k; }
          }
        }
        for (let k = 0; k < POINTERS; k++) {
          if (((fell >>> k) & 1) === 0) continue;
          const byFinger = k !== 0 || finger, meets = laid.at(LANDED[k * 2], LANDED[k * 2 + 1], byFinger);
          if (meets === 2) { gripped |= 1 << k; if (hold[k] === null) FRONT[k] = Infinity; }
          if (byFinger && hold[k] !== null && laid.lands(hold[k], k, LANDED[k * 2], LANDED[k * 2 + 1])) waits |= 1 << k; else waits &= ~(1 << k);
          if (k === 0) { if (meets === 0 && (gripped & 1) === 0) owed |= PICK; else owed &= ~PICK; near = 0; }
        }
        
        if ((owed & PICK) !== 0 && landing !== 0) { places(false); near = hold[RAYS] !== null || laid.over(finger, true) === 2 ? 1 : 0; if (!finger && near === 0) owed &= ~PICK; }
      }
      if (landing !== 0) { if (near) sees(); const lies = here(); page.picked(near === 0 ? 0 : lies ? 1 : 2, gripped & 1 ? 2 : lies && !(owed & PICK)); }
      if ((owed & PICK) !== 0 && landing === 0) {
        owed &= ~PICK; near = 0;
        if ((now & ~takes & 1) === 1) { places(true); hold[0] = hold[RAYS]; if (hold[0] !== null || laid.over(finger, false) === 2) { gripped |= 1; if (finger && hold[0] !== null && laid.lands(hold[0], 0, pointers[0].x, pointers[0].y)) waits |= 1; } }
      }
    }
    if (n >= seen && n !== 0) owed |= (n > seen ? fell : back) & ~gripped; seen = n;
    if (mid) for (let q = fell; q !== 0; q &= q - 1) { const k = 31 - Math.clz32(q & -q); if (hold[k] === null) owed |= 1 << k; }
    strikes = (gripped & ~held & ~waits) | tapped;
    if (strikes !== 0) for (let k = 0; k < POINTERS; k++) if (((strikes >>> k) & 1) === 1 && hold[k] !== null && laid.ended(hold[k])) late |= 1 << k;
  } else if (landing !== 0) page.picked(0, here());
  const landed = lands | back;
  if (gripped !== held) stirs |= 2;
  let loose = landed & fingers; if (loose !== 0) loose &= ~(FRONT[0] === -Infinity ? gripped & ~1 : gripped);;$run.rule=$r;
  if (value.stick) {$run.rule=2;if (loose !== 0 || (takes | carried) !== 0) tends(fingers & ~landed, loose | came);;$run.rule=$r;}
  if ((takes & landed & 1) === 1) gripped &= ~1;
  
  let turning = fingers & ~takes & ~lands;
  for (let q = turning & gripped; q !== 0; q &= q - 1) { const k = 31 - Math.clz32(q & -q); if (hold[k] === null || ((waits >>> k) & 1) === 1) turning &= ~(1 << k); }
  if (value.aim) for (let k = 0; turning >>> k !== 0; k++) if (((turning >>> k) & 1) === 1 && ((took >>> k) & 1) === 0 && pointers[k].taken) turning &= ~(1 << k);
  
  let sense = 0, px = 0, py = 0, by = 0, turns = turning !== 0;
  if (value.aim) if (!finger) {
    if (locked && !rides) { if (skip) { if (moved) skip = moved = false; } else sense = 1; }
    else if (barred > 0 && wanted && !rides) sense = 1;
    
    else if (dragged || (((pressed & 1) === 1 || liftedMouse) && !pressedMouse && (gripped & 1) === 0)) sense = DRAG;
  }
  if (padSpoke || leaned) {
    const ax = pad.axes[0], ay = pad.axes[1]; px = pad.axes[2]; py = pad.axes[3]; leaned = padSpoke; by = spin(Math.sqrt(px * px + py * py));
    if (ax !== AXES[0] || ay !== AXES[1] || px !== AXES[2] || py !== AXES[3]) { AXES[0] = ax; AXES[1] = ay; AXES[2] = px; AXES[3] = py; stirs |= 1; }
  }
  if (value.aim) if (by !== 0) { V[TURN_X] = px * by; V[TURN_Y] = py * by; turns = true; }
  
  else if (sense !== 0 && moved) { V[TURN_X] = pointer.dx * sense; V[TURN_Y] = pointer.dy * sense; turns = true; }
  else V[TURN_X] = V[TURN_Y] = 0;
  const thumb = turning === 0 ? 0 : THUMB / (Math.min(canvas.clientWidth, canvas.clientHeight) || 1);
  if (value.aim) for (let q = turning; q !== 0; q &= q - 1) { const k = 31 - Math.clz32(q & -q); V[TURN_X] += pointers[k].dx * thumb; V[TURN_Y] += (pointers[k].dy * THUMB) / (canvas.clientHeight || 1); }
  if (value.aim) if (turns) { if (my !== null && (V[TURN_X] || V[TURN_Y])) { const k = me.lookSensitivity; V[TURN_X] *= k; V[TURN_Y] *= me.invertY ? -k : k; } if (V[TURN_X] !== 0 || V[TURN_Y] !== 0) stirs |= 4; }
  if (value.aim) {$run.rule=2;if (worn || head !== null) heads();;$run.rule=$r;}
  const prior = mouse; mouse = finger || ((gripped | near) & 1) !== 0 ? 0 : pressed;
  if (mouse !== prior) for (let b = 0; b < 5; b++) { const is = (mouse >>> MOUSE_BIT[b]) & 1, of = SEEN[MOUSE0 + b]; if (is !== DOWN[MOUSE0 + b]) { DOWN[MOUSE0 + b] = is; stirs |= of; if (is === 1 && (of & 16) !== 0) clicks |= 1 << b; } }
  if (pads_ !== null) {$run.rule=2;stirs |= pads_.polls(AK, aimed);;$run.rule=$r;}
  const stirred = stirs; stirs = 0;
  
  if (value.stick) {$run.rule=2;if ((stirred & 1) !== 0) {
    boundS = 0; ringed = false; reader = 1; sn = 0;
    let v = 0;
    for (const f of $typedAt($s10, "stick")) {
      if (notMine(f)) continue;
      let l = f.keyLeft, r = f.keyRight, d = f.keyBack, w = f.keyForward;
      if ((l | r | d | w) === 0) { l = LEFT; r = RIGHT; d = BACK; w = FORWARD; }
      if (gave !== null) {
        const at = 4 * v;
        if (SN[v] !== f.name) { SN[v] = f.name; for (let k = 0; k < 4; k++) SG[at + k] = (gave[f.name + SIDES[k]] ?? -1) | 0; }
        if (SG[at] !== -1) l = SG[at]; if (SG[at + 1] !== -1) r = SG[at + 1]; if (SG[at + 2] !== -1) d = SG[at + 2]; if (SG[at + 3] !== -1) w = SG[at + 3];
        v++;
      }
      boundS |= mice(l) | mice(r) | mice(d) | mice(w);
      if (SK[sn] !== l || SK[sn + 1] !== r || SK[sn + 2] !== d || SK[sn + 3] !== w) named = true;
      SK[sn++] = l; SK[sn++] = r; SK[sn++] = d; SK[sn++] = w; reads(l); reads(r); reads(d); reads(w);
      const at = pads_ === null ? (f.index < 2 ? 2 * f.index : -1) : pads_.stick(f.index, f.name, l, r, d, w);
      if (at === 0) ringed = true;
      let x = (any(r) ? 1 : 0) - (any(l) ? 1 : 0), y = (any(w) ? 1 : 0) - (any(d) ? 1 : 0);
      if (x !== 0 || y !== 0) { if (x !== 0 && y !== 0) { x *= 0.7071; y *= 0.7071; } }
      else if (at >= 0) {
        if (at < 4) { x = AXES[at]; y = 0 - AXES[at + 1]; } else { x = +pad.axes[at]; y = 0 - pad.axes[at + 1]; }
        if (at === 0) { x += V[THUMB_X]; y += V[THUMB_Y]; }
        const long = Math.sqrt(x * x + y * y);
        if (long > 1) { x /= long; y /= long; }
      }
      if (f.right !== x) f.right = x; if (f.forward !== y) f.forward = y;
    }
  };$run.rule=$r;}
  if (value.button) {$run.rule=2;if ((stirred & 18) !== 0) {
    
    echo = 0; reader = 16; names();
    const only = (stirred & 2) === 0 && !named; if (!only) boundB = 0;
    let v = -1; grip = (gripped & ~waits) | tapped;
    for (const f of $typedAt($s11, "button")) {
      const nth = f.index; v++;
      if (only) { if (v > last) break; if (f.held === any(HELD[v])) continue; }
      
      if (f.name === "press" && me && me.god && BOXES.from !== null && BOXES.from(f.thing)) continue;
      if (notMine(f)) continue;
      const t = f.thing, free = f.player === undefined, where = free && !(placed && f.name === "press") ? laid.where(t) : -1, boxed = free && (f.name === "press" || where >= 0 || (t.at !== undefined && t.size !== undefined));
      let lain = laid.keyed === t, struck = lain, thumbed = false, did = 0;
      if ((grip | unsaid) !== 0) for (let p = 0; p < POINTERS; p++) if (hold[p] === t) { const bit = 1 << p; unsaid &= ~bit; if ((grip & bit) !== 0) { lain = true; if ((strikes & bit) !== 0) { struck = true; if (p !== 0 || finger) thumbed = true; } } }
      if (boxed && !placed && inPlace(f, t, where)) stands();
      const own = HELD[v]; if (own !== 0) boundB |= mice(own);
      const given = !boxed && (PADS[v] & 65535) === 0 && nth < 6 && ((PADS[v] >>> (16 + nth)) & 1) === 0 && (own === 0 || (padsIn(own) === 0 && (pads_ === null || pads_.apart(own) === 0))), is = any(own) !== 0 || lain || (given && DOWN[PAD0 + nth] !== 0);
      let cap = 0;
      if (own !== 0 && !pointer.touch) for (let s = 0; s < 32 && cap === 0; s += 8) { const k = (own >>> s) & 255; if (k !== 0 && (k >= PAD2 || (padOf(k) !== 0) === padIn)) cap = k; }
      if (cap === 0 && given && padIn && !pointer.touch) cap = PAD0 + nth;
      f.label = cap;
      
      if (kept !== 0) for (let p = 0; p < POINTERS; p++) if (((kept >>> p) & 1) === 1 && hold[p] === t) { f.held = 1; f.time = Math.max(Number.MIN_VALUE, time.now - BEGAN[p]); }
      const was = f.held !== 0, hit = f.pressed !== 0, goes = is || (!was && hit);
      if (goes !== was) { f.held = goes ? 1 : 0; f.time = goes ? Number.MIN_VALUE : 0; did = 1; }
      if (!(goes && was) && (f.released !== 0) !== was) { f.released = was ? 1 : 0; did = 1; }
      if (was ? hit : goes && (fresh(own) || struck || (given && fresh(PAD0 + nth)))) { f.pressed = was ? 0 : 1; did = 1; if (!was && f.name === "press") if (laid.keyed === t) laid.told = t; else if (laid.told === t) laid.told = null; if (thumbed && !was && f.quiet === 0) haptic("selection"); } echo += did;
    }
    clicks = kept = 0;
  };$run.rule=$r;}
  const bound = boundS | boundB, count = (sn << 16) + (bn << 5) + bound;
  $run.rule=2;if (named || count !== saidN) { named = false; saidN = count; stops(bound); }
  if (B !== null) B[0] = bound; else if (bound !== 0 && !asked) { asked = true; $later("input/buttons.js", () => import("./buttons.js")).then((m) => { B = m.B; B[0] = boundS | boundB; }); };$run.rule=$r;
  if (value.aim) {$run.rule=2;if (my !== whose && my !== null) { whose = my; const hi = half(my, 0), lo = half(my, 1); if (KEPT[0] !== hi || KEPT[1] !== lo) { KEPT = Float64Array.of(hi, lo); unread = false; } };$run.rule=$r;}
  
  
  if (value.aim) {$run.rule=2;if ((stirred & 4) !== 0) {
    lockAsked = lockFree = looks = false; reader = 4;
    let nth = 0, hers = false; const had = aimed, stood = faced; aimed = 0;
    for (const f of $typedAt($s12, "aim")) {
      if (notMine(f)) continue;
      const own = f.pad, hand = own === 0;
      if (AK[aimed] !== own) { AK[aimed] = own; named = true; } aimed++;
      if (hand) { if (f.locked) lockAsked = true; else lockFree = true; } else { reads(own); V[OWN_X] = V[OWN_Y] = 0; if (pads_ !== null) pads_.turns(own, my !== null); }
      
      const kept = my !== null && groupOf(f.thing) !== 0, at = 2 + 2 * nth;
      let turn = f.turn, tilt = f.tilt;
      
      if (kept && unread && turn === 0 && tilt === 0 && Math.abs(KEPT[at]) <= Math.PI && Math.abs(KEPT[at + 1]) <= TILT) { turn = KEPT[at]; tilt = KEPT[at + 1]; }
      const far = LOOK * f.sensitivity, worn = hand && head !== null;
      if (worn) {
        const is = mainCamera["input/heading"], first = is === undefined || faced !== faced, gone = !first && turn !== stood && stood === stood;
        const by = !gone || turn === turnTold ? 0 : turn - (turnHeld ? turnTold : stood);
        if (gone) { hers = true; if (turn === turnTold) turnHeld = true; turnTold = turn; }
        const room = Math.fround((first ? turn - head[0] : is + by) + (nth === 0 && f.sensitivity !== 0 && !turnHeld ? steps : 0));
        if (is !== room) mainCamera["input/heading"] = room;
        
        const lies = room + head[0];
        turn = lies + ROUND * Math.round((turn - lies) / ROUND); tilt = head[1];
      } else turn -= V[hand ? TURN_X : OWN_X] * far;
      tilt = Math.max(-TILT, Math.min(TILT, worn ? tilt : tilt - V[hand ? TURN_Y : OWN_Y] * far)); if (worn) faced = Math.fround(turn);
      if (f.turn !== turn) f.turn = turn; if (f.tilt !== tilt) f.tilt = tilt;
      if (kept) {
        nth++; looks = true; if (at + 1 >= KEPT.length) { const was = KEPT; (KEPT = new Float64Array(at + 2)).set(was); }
        PAIR[0] = turn - ROUND * Math.round(turn / ROUND); PAIR[1] = tilt;
        if (KEPT[at] !== PAIR[0] || KEPT[at + 1] !== PAIR[1]) { KEPT.set(PAIR, at); shifted = true; }
      }
    }
    if (aimed !== had) named = true;
    
    if (head !== null && !hers && (head[0] !== headWas || steps !== 0)) { turnHeld = false; turnTold = stood; }
    if (head !== null) headWas = head[0];
    if (looks) { if (unread) unread = false; else if (shifted) { V[MOVED] = time.now; turned = true; } shifted = false; }
  };$run.rule=$r;}
  
  if (value.aim) rides = my !== null && lockFree && (righted || (rides && !dragged)) && (wantedWas || !locked);
  if (value.aim) wanted = rides || (my !== null && lockAsked && !lockFree);
  
  const keyed = keying && !wrote, moused = !finger && (raw !== 0 || moved);
  
  const touch = !worn && ((fingers | carried) !== 0 || (on && !keyed && !padSpoke && !moused)), padWas = padIn;
  $run.rule=2;if (touch !== on) pointer.touch = touch;;$run.rule=$r;
  if (value.aim) {$run.rule=2;if (doc) {
    if (waited && (owed & 1) === 0) { waited = false; if (wanted && !locked && (gripped & 1) === 0) asks(); }
    const had = heard; heard ||= my !== null && (lockAsked || lockFree);
    if (wanted !== wantedWas) { wantedWas = wanted; if (!wanted) { claimed = false; doc.exitPointerLock(); if (!locked) ours = false; } else if (had && !touch && !finger && !locked) asks(); }
    else if (locked && (wanted ? finger : ours && heard && !(my && my.god))) { claimed = false; doc.exitPointerLock(); }
    if (claimed && heard) { claimed = false; if (!wanted && !(my && my.god)) doc.exitPointerLock(); }
  };$run.rule=$r;}
  if (touch || (!worn && !padSpoke && (keyed || moused))) padIn = false; else if (padSpoke || worn) padIn = true;
  if (touch !== on || padIn !== padWas) stirs |= 2;
  const stick = touch && (ringed || takes !== 0) ? 1 : 0;
  
  
  if (value.stick) {$run.rule=2;if (stood !== stick && !me.god) {
    tends(fingers, 0); for (let i = 0; i < stood; i++) destroy(CONTROLS[i]); stood = CONTROLS.length = 0;
    if (stick !== 0) { CONTROLS[stood++] = makes(); tends(fingers, (fingers | carried) & ~gripped); }
  };$run.rule=$r;}
  if (value.aim) clicked = swallowed === 0 ? 0 : 1;
  const mine = takes | gripped | clicked;
  for (let turns = mine ^ took; turns !== 0; turns &= turns - 1) { const k = 31 - Math.clz32(turns & -turns); pointers[k].taken = ((mine >>> k) & 1) === 1; }
  took = mine;
  if (value.stick) if ((lifts & still & 1) !== 0) pointer.buttons = 1;   
  still &= takes;
  const busy = !calm || (owed | tapped | again | unsaid) !== 0 || named || (locked && (wanted ? finger : ours && heard && !(my && my.god)));
  if (busy || padSpoke || !asksPads || (first | others | gripped | takes) !== 0) stirs |= 8;
  if (!busy && (lands | landing) === 0 && ((stirred | stirs) & 23) === 0) return "tick";
}finally{$run.rule=$r;$run.thing=$t}}

export const local = true;
export const value = {
  
  stick: { keyLeft: "key", keyRight: "key", keyBack: "key", keyForward: "key", right: "f32", forward: "f32" },
  
  
  
  button: { keys: "key", held: "u1", pressed: "u1", released: "u1", time: "since29", quiet: "u1" },
  
  
  
  aim: { pad: "key", turn: "f32", tilt: "f32", locked: { is: "bool", starts: true }, sensitivity: { is: "f32", starts: 3 } },
};


{ let aims = false; if (value.aim) aims = true; if (!aims) { wanted = wantedWas = lockFree = rides = claimed = ours = false; $run.rule=2;if (doc?.pointerLockElement) doc.exitPointerLock();;$run.rule=3; } }

if (value.stick) on("end", () => {const $r=$run.rule,$t=$run.thing;try{ takes = 0; ringed = false; for (const c of $havingAt($s13, "input/control")) {let $g2=$run.rule=$runs($run.thing=c);destroy(c);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("input/input.js",$m,{"step":"tool"});
