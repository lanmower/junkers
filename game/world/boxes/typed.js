import{addEventListener}from"../../../spawn/device/device.mjs";import{destroy,havingAt as $havingAt,later as $later,module as $module,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./typed.js";$run.rule=3;const $s0=$site("boxes/typed.js",68,0),$s1=$site("boxes/typed.js",166,1);


import { BOX, OF } from "./rows.mjs";
import { BOX_WORDS, INK_WORDS, W, H, UP, INKS, GLASS_DENSE, P } from "./form.mjs";
import { INKS as INK_ROWS } from "./styles.mjs";
import { colorIs, rowOf, within, GLASS_BOX, KIND, TYPES } from "./hangs.mjs";
import { letterAt, placeAt, letterBox, follow, wrapped } from "./lines.mjs";
import { spans } from "./paints.mjs";
import { under, selects, glassOf, spot, scrolls, stale, clock, HIT } from "./point.mjs";
import "./mark.js";
const FAR = 2 ** 23 - 1;
let has = null, marked = false, choosing = null, struck = null, struckAt = 0, struckX = 0, struckY = 0, by = 0, shifted = false, segments = null;


let endOf = null, endAt = 0; const ends = (t, s, n) => { if (s.start === s.end && s.end === n) { endOf = t; endAt = n; } else if (endOf === t) endOf = null; };
export function keepsEnd(t = endOf) { const s = t?.textInput; if (s === undefined || !s.focused) return; const n = (t.text ?? "").length; if (endOf === t && s.start === endAt && s.end === endAt && n > endAt) s.start = s.end = n; ends(t, s, n); }
const TWICE = 0.5, NEAR = 8, FROM = [0, 0], THERE = [0, 0];
function chooses(t, s, b, x, y, anew) {
  const said = t.text ?? "", n = said.length, k = placeAt(b, x, y, said); THERE[0] = THERE[1] = k;
  if (by === 3) { THERE[0] = 0; THERE[1] = n; }
  else if (by === 2) { THERE[0] = k === 0 ? 0 : said.lastIndexOf("\n", k - 1) + 1; const e = said.indexOf("\n", k); THERE[1] = e < 0 ? n : e; }
  else if (by === 1 && n !== 0) {
    
    const i = k === n || wrapped !== 0 || !letterBox(b, k, MB, 0) || (x - MB[0]) * MB[2] < 0 ? Math.max(0, k - 1) : k, w = (segments ??= new Intl.Segmenter(undefined, { granularity: "word" })).segment(said).containing(i);
    THERE[0] = w.index; THERE[1] = w.index + w.segment.length;
  }
  if (anew) { FROM[0] = THERE[0]; FROM[1] = THERE[1]; }
  const a = Math.min(FROM[0], THERE[0]), z = Math.max(FROM[1], THERE[1]), back = THERE[0] < FROM[0];
  if (s.start !== a) s.start = a; if (s.end !== z) s.end = z; if (s.backward !== back) s.backward = back;
  if (s !== PICK) ends(t, s, n);
}


let picked = null, pickedSaid = "", copies = null; const PICK = { start: 0, end: 0, backward: false };

let had = null, lost = null; addEventListener("pointerdown", (e) => { shifted = e.shiftKey; had = has ?? lost; }, true);
export function types(b, x, y, stays) {
  const t = b === 0 ? undefined : OF[b], own = t?.textInput, plain = own === undefined;
  if (plain && has?.textInput !== undefined && had !== null) has.textInput.focused = false; had = undefined;
  if (t !== picked) { if (picked !== null) { picked = null; marked = true; } }
  if (t === undefined) { choosing = struck = null; return; }
  const s = plain ? PICK : own, on = shifted && t === (plain ? picked : has) && !stays;
  by = plain && selects(b) === 3 ? 3 : stays ? 1 : on || t !== struck || clock.now - struckAt > TWICE || !(Math.hypot(x - struckX, y - struckY) <= NEAR) ? 0 : Math.min(by + 1, 2);
  struck = stays ? null : t; struckAt = clock.now; struckX = x; struckY = y; choosing = t;
  if (on) FROM[0] = FROM[1] = s.backward ? s.end : s.start;
  chooses(t, s, b, x, y, !on);
  if (!plain) { s.tapped = true; s.focused = true; s.held = false; return; }
  picked = t; pickedSaid = t.text ?? ""; marked = true;
  copies ??= $later("boxes/picks.js", () => import("./picks.js")).then((m) => m.copies(() => (picked === null ? "" : pickedSaid.slice(PICK.start, PICK.end))));
}
export function drags(t, b, x, y) { if (t !== choosing) return; const plain = t.textInput === undefined; if (plain && t !== picked) return; chooses(t, plain ? PICK : t.textInput, b, x, y, false); if (plain) marked = true; }

const marksOf = [], BLINK = 0.5, THIN = 2, CHOSEN = 0.4, MB = new Float64Array(4), CUT = new Float64Array(4), COLOR = P.color.w, CARET = P["caret-color"].w;

const sees = (b) => { if (!spans(b, 0, CUT, false, 3)) CUT.fill(0); };
let lit = true, blinkAt = 0, shownOf = 0;
let markN = 0;
function marksAt(b, x0, y0, wide, high, seen) {
  glassOf(b, x0, y0); const gx = HIT[0], gy = HIT[1]; glassOf(b, x0 + wide, y0 + high);
  
  const dense = BOX.f[GLASS_DENSE] || 1, px = (v) => +(v / dense).toFixed(3), on = (v) => Math.round(v * dense), wide_ = Math.max(1, seen === CHOSEN ? on(Math.max(gx, HIT[0])) - on(Math.min(gx, HIT[0])) : Math.floor(Math.abs(HIT[0] - gx) * dense + 0.01)), y_ = on(Math.min(gy, HIT[1])), high_ = on(Math.abs(HIT[1] - gy)); let x_ = on(Math.min(gx, HIT[0])); const spot = two(px(x_), px(y_ + high_));
  
  if (seen !== CHOSEN) x_ = Math.min(x_, Math.max(x_, on(CUT[2])) - wide_);
  const l_ = Math.max(x_, on(CUT[0])), t_ = Math.max(y_, on(CUT[1])), r_ = Math.min(x_ + wide_, on(CUT[2])), b_ = Math.min(y_ + high_, on(CUT[3])); if (r_ <= l_ || b_ <= t_) return spot;
  const x = px(l_), y = px(t_), w = px(r_ - l_), h = px(b_ - t_);
  
  let m =marksOf[markN]; if (m === undefined || m["boxes/mark"] === undefined) marksOf[markN] = m = $spawnAt($s0, { "boxes/mark": 1, style: "display:none" });
  
  const bare = rowOf(m) === 0;
  m.style = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-color:currentcolor;opacity:${seen || 1};visibility:${seen === 0 || bare ? "hidden" : "visible"};z-index:2147483647;pointer-events:none`;
  if (bare) marked = true; else colorIs(m, INK_ROWS.u[BOX.u[b * BOX_WORDS + INKS] * INK_WORDS + (seen === CHOSEN ? COLOR : CARET)]);
  markN++; return spot;
}

let lineOwed = false, lineN = -1;

const STEP = 8, before = (b, x, y) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;let k = under(GLASS_BOX, x, y); while (k !== 0 && k !== b && KIND[k] === 0 && OF[k]?.press === undefined) k = BOX.u[k * BOX_WORDS + UP]; return k; }finally{$run.rule=$r;$run.thing=$t}}, frontOf = (b, x, y) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  before(b, x, y) === b;}finally{$run.rule=$r;$run.thing=$t}};
const two = (a, b) => Math.min(65535, Math.max(0, Math.round(a))) + 65536 * Math.min(65535, Math.max(0, Math.round(b)));
function lineAt(b, s, i) {const $r=$run.rule,$t=$run.thing;try{
  if (!letterBox(b, i, MB, 0)) return;
  const y = MB[1], high = MB[3], mid = y + high / 2, caret = MB[0];
  glassOf(b, 0, mid); const left = HIT[0]; glassOf(b, BOX.f[b * BOX_WORDS + W], mid); const right = HIT[0]; glassOf(b, caret, mid); const at = HIT[1];
  let l = Math.max(left, Math.min(right, HIT[0])), r = l; $run.rule=2;while (l > left && frontOf(b, Math.max(left, l - STEP), at)) l = Math.max(left, l - STEP); while (r < right && frontOf(b, Math.min(right - 1, r + STEP), at)) r = Math.min(right, r + STEP);
  
  const into = (x) => (spot(b, x, at), HIT[0]), first = letterAt(b, l > left ? into(l) : -FAR, mid); letterBox(b, first, MB, 0); const from0 = MB[0];
  const last = letterAt(b, r < right ? into(r) : FAR, mid); letterBox(b, last, MB, wrapped); const x0 = Math.min(from0, MB[0]), x1 = Math.max(from0, MB[0]);
  glassOf(b, x0, y); const from = HIT[0], top = HIT[1]; glassOf(b, x1, y + high); const tall = two(HIT[1] - top, HIT[1]), line = two(from, HIT[0]), span = two(first, last), wide = two(l, r - l);;$run.rule=$r;
  if (s.tall !== tall) s.tall = tall; $run.rule=2;if (s.wide !== wide) s.wide = wide;;$run.rule=$r; if (s.line !== line) s.line = line; $run.rule=2;if (s.span !== span) s.span = span;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

function aims(b, s, i) {
  if (!letterBox(b, i, MB, 0)) return; const said = has.text ?? "", mid = MB[1] + MB[3] / 2; glassOf(b, 0, mid); spot(b, s.aim - 1, HIT[1]);
  const k = placeAt(b, HIT[0], mid, said); s.aim = 0; if (s.start !== k) s.start = k; if (s.end !== k) s.end = k; if (s.backward) s.backward = false; ends(has, s, said.length);
}


const PLACES = new Map(), toOffer = new Set(), NOWHERE = [NaN, NaN, 0]; export const offering = () => PLACES.size !== 0;
export function moved(b) {
  const t = OF[b]; if ((KIND[b] & TYPES) !== 0) { if (t !== undefined) toOffer.add(t); return; }
  if (KIND[b] === 0 && t?.press === undefined) return;
  glassOf(b, 0, 0); const x = HIT[0], y = HIT[1]; glassOf(b, BOX.f[b * BOX_WORDS + W], BOX.f[b * BOX_WORDS + H]);
  for (const [q, p] of PLACES) if (p[2] === b || (p[0] >= x && p[0] < HIT[0] && p[1] >= y && p[1] < HIT[1])) toOffer.add(q);
}
export function left(b) { for (const [q, p] of PLACES) if (p[2] !== 0 && within(p[2], b)) toOffer.add(q); }
function offers(onGlass) {const $r=$run.rule,$t=$run.thing;try{
  for (const t of toOffer) {$run.rule=$r;
    const s = t.textInput, b = rowOf(t); let wide = 0, tall = 0; if (s === undefined) continue; PLACES.set(t, NOWHERE);
    if (b !== 0 && OF[b] === t && onGlass(b)) {
      glassOf(b, 0, 0); const x = HIT[0], y = HIT[1]; glassOf(b, BOX.f[b * BOX_WORDS + W], BOX.f[b * BOX_WORDS + H]); const w = HIT[0] - x, h = HIT[1] - y;
      if (w > 0 && h > 0) { $run.rule=2;const k = before(b, x + w / 2, y + h / 2); if (k === b) { wide = two(x, w); tall = two(h, y + h); } PLACES.set(t, [x + w / 2, y + h / 2, k === b ? 0 : k]);;$run.rule=$r; }
    }
    if (t === has) continue; $run.rule=2;if (s.wide !== wide) s.wide = wide; if (s.tall !== tall) s.tall = tall;;$run.rule=$r;
  };$run.rule=$r;
  toOffer.clear();
}finally{$run.rule=$r;$run.thing=$t}}
let unshown = null;

function shades(b, a, z) {
  let x0 = 0, top = NaN, x1 = 0, high = 0, spot = -1;
  for (let i = a; i <= z; i++) {
    const on = i < z && letterBox(b, i, MB, 0), left = Math.min(MB[0], MB[0] + MB[2]), right = Math.max(MB[0], MB[0] + MB[2]);
    if (!on || MB[1] !== top || left > x1 + 1 || right < x0 - 1) { if (top === top) { const at = marksAt(b, x0, top, x1 - x0, high, CHOSEN); if (spot < 0) spot = at; } if (!on) break; x0 = left; x1 = right; top = MB[1]; high = MB[3]; }
    x0 = Math.min(x0, left); x1 = Math.max(x1, right);
  }
  return spot;
}
function carets(turns, onGlass, undrawn, slid) {
  marked = false; markN = 0;
  const s = has?.textInput, b = has === null ? 0 : rowOf(has);
  const typed = s !== undefined && b !== 0 && OF[b] === has;
  if (typed && !onGlass(b)) unshown ??= undrawn("textInput: a box in a place shows no caret and no chosen letters"); else if (unshown !== null) { destroy(unshown); unshown = null; }
  if (typed && onGlass(b)) {
    
    keepsEnd(has); if (s.aim) aims(b, s, s.end); const n = (has.text ?? "").length, a = Math.max(0, Math.min(s.start, s.end, n)), z = Math.max(0, Math.min(Math.max(s.start, s.end), n));
    
    const on = s.backward ? a : z; if (lineOwed && follow(b, on, THIN, MB) && scrolls(b, MB[0], MB[1])) slid(b);
    sees(b); if (a === z) { if (letterBox(b, a, MB, 0)) { const spot = marksAt(b, MB[0], MB[1], THIN, MB[3], lit ? 1 : 0); if (s.spot !== spot) s.spot = spot; } }
    else { const spot = shades(b, a, z); if (spot >= 0 && s.spot !== spot) s.spot = spot; }
    if (lineOwed || (turns && lineN !== stale.n)) { lineOwed = false; lineN = stale.n; lineAt(b, s, on); }
  }
  if (picked !== null) { const p = rowOf(picked); if (p === 0 || OF[p] !== picked || picked.text !== pickedSaid) picked = null; else if (onGlass(p)) { sees(p); shades(p, PICK.start, PICK.end); } }
  while (marksOf.length > markN) { const m = marksOf.pop(); if (m["boxes/mark"] !== undefined) destroy(m); }
  shownOf = markN;
}

export function typesOn(t, was) { has = t; lost = null; if (struck === was) struck = t; if (choosing === was) choosing = t; marked = lineOwed = true; }
export function keyboards(t) {
  if (!PLACES.has(t)) { PLACES.set(t, NOWHERE); toOffer.add(t); }
  if (!(t.textInput.focused && t.textInput.held)) { if (t !== has) return; has = null; toOffer.add(t); }
  else if (t !== has) { if (has?.textInput !== undefined) { has.textInput.focused = false; toOffer.add(has); } has = t; }
  marked = lit = lineOwed = true; blinkAt = clock.now + BLINK;
}

export function shows(now, all, onGlass, undrawn, slid) {
  lost = null;
  if (toOffer.size !== 0) offers(onGlass);
  if (has === null && shownOf === 0 && !marked) return;
  const turns = now >= blinkAt; if (turns) { lit = !lit; blinkAt = now + BLINK; }
  if (all || marked || turns) carets(turns, onGlass, undrawn, slid);
}
export const typing = () => has?.textInput?.focused === true;
export function untyped(t) { PLACES.delete(t); toOffer.delete(t); if (t === has) { lost = t; has = null; marked = true; } }
export function remade() { if (unshown !== null && unshown["boxes/undrawn"] === undefined) unshown = null; marked = true; }

for (const t of $havingAt($s1, "textInput")) keyboards(t);

;$run.rule=2;$module("boxes/typed.js",$m,{});
