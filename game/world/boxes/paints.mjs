import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./paints.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};




import { P, BOX_WORDS, LAY_WORDS, INK_WORDS, INK_BITS, INK_PARTS, X, Y, W, H, UP, INKS, MOVES, BITS, SX, SY, WORDS_AT, WORDS_N, Z_AUTO, BIT_FIXED, BIT_PLACED, BIT_HOLDS, BIT_WILLS, G_X, G_Y, G_CELL, RULE, SHADOW_HEAD, SHADOW_WORDS, WORD_SHADOW_WORDS, TURN, TURNS, TURN_WORDS, LAYER, LAYER_HEAD, LAYER_WORDS, L_HOW, BIT_TURNS, BIT_FADES, BIT_SHAPED, BIT_CASTS, SHAPE, SHAPE_HEAD, BIT_CLIPS_X, BIT_CLIPS_Y, GLYPH_WORDS, GLASS_DENSE, GROUPS, DRAWN, PART_LAYERS, PART_SHADOWS, PART_INSIDE, PART_WORD_SHADOWS, PART_SOFT, PART_FILL, PART_BORDER, PART_FRAME, part, CELL_WORDS, C_SPOT, C_WIDE, C_LEAD, C_HOW, MOVE_HEAD, M_NEXT, M_START, M_LONG, M_RUNS, M_HOW, M_STOPS, M_PLACE, M_STOP, M_EACH, MOVE_PLACED, MOVE_CUT, BIT_CUTS, longer, boxes_ease } from "./form.mjs";
import { room, S, LAY, INKS as STYLES, lends, spares as gives, lengthOf, M4, ones, onto } from "./styles.mjs";
import { BOX, ROW, ROW_WORDS, PREV, SID, ROOM, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { GLYPH, SOFT } from "./letters.mjs";
import { LIST as LIST_STORE, ROWS_MOST, shorter } from "./pane.js";

export const LIST = LIST_STORE;
LIST.u.fill(0); LIST.n = 0;








export const hands = { wrote: () => {}, under: () => {}, moved: () => {}, shows: () => 0, frames: () => 0, casts: () => 0, anew: () => {}, left: () => {}, costs: () => {}, screen: () => undefined, glass: () => undefined };

export const tights = new Set();

export const shrunk = new Set();
export function says(b) { hands.under(b); }




export const PARTS = new Map(), OPAQUE = new Set();

export const ANEW = new Set(), anew = (w0, w1) => { const kind = w0 >>> 28; return ANEW.has(kind === DRAWN.panel ? (w1 & 4) !== 0 && w1 >>> 3 : (kind === DRAWN.cast || kind === DRAWN.frame) && w1); };

export const KEPT = new Map();
export function celled(x, y, wide, high, leadX, leadY, how) {
  const o = lends(CELL_WORDS); cells(o, x, y, wide, high, leadX, leadY, how); return o;
}
export function cells(o, x, y, wide, high, leadX, leadY, how) {
  const U = STYLES.u; U[o + C_SPOT] = x | (y << 16); U[o + C_WIDE] = wide | (high << 16); U[o + C_LEAD] = ((leadX + 32768) | ((leadY + 32768) << 16)) >>> 0; U[o + C_HOW] = how;
  hands.wrote(STYLES, o, CELL_WORDS);
}






const motion = (n) => MOVE_HEAD + Math.max(n, 2) * M_EACH;
export function moved(b, start, long, runs, how, n) {
  if (blent === 0) blent = lends(INK_WORDS);
  const o = lends(motion(n)), U = STYLES.u, F = STYLES.f, at = b * BOX_WORDS;
  const head = BOX.u[at + MOVES], cut = head !== 0 && (U[head + M_HOW] & MOVE_CUT) !== 0;
  U[o + M_NEXT] = cut ? U[head + M_NEXT] : head; F[o + M_START] = start; F[o + M_LONG] = long; F[o + M_RUNS] = runs; U[o + M_HOW] = how; U[o + M_STOPS] = n;
  if (cut) U[head + M_NEXT] = o; else { BOX.u[at + MOVES] = o; hands.moved(b); }
  return o;
}
export function stops(o, i, where, ink, ease) {
  const F = STYLES.f, s = o + M_STOP + i * M_EACH; F[s] = where; STYLES.u[s + 1] = ink;
  if (ease[0] === "steps") { F[s + 2] = -ease[1]; F[s + 3] = ease[2]; F[s + 4] = ease[3]; F[s + 5] = 0; } else for (let k = 0; k < 4; k++) F[s + 2 + k] = ease[k];
}
export function placed(o, x, y, w, h) { const F = STYLES.f; STYLES.u[o + M_HOW] |= MOVE_PLACED; F[o + M_PLACE] = x; F[o + M_PLACE + 1] = y; F[o + M_PLACE + 2] = w; F[o + M_PLACE + 3] = h; }
export function rests(b) {
  const at = b * BOX_WORDS, U = STYLES.u, head = BOX.u[at + MOVES], cut = head !== 0 && (U[head + M_HOW] & MOVE_CUT) !== 0;
  for (let o = cut ? U[head + M_NEXT] : head; o !== 0; o = U[o + M_NEXT]) gives(o, motion(U[o + M_STOPS]));
  if (!cut) { BOX.u[at + MOVES] = 0; hands.moved(b); } else U[head + M_NEXT] = 0;
}
export const movesOf = (b) => { const o = BOX.u[b * BOX_WORDS + MOVES]; return o !== 0 && (STYLES.u[o + M_HOW] & MOVE_CUT) !== 0 ? STYLES.u[o + M_NEXT] : o; };

export function cuts(b, x, y, w, h) {
  const at = b * BOX_WORDS; let o = BOX.u[at + MOVES];
  if (o === 0 || (STYLES.u[o + M_HOW] & MOVE_CUT) === 0) { const next = o; o = lends(motion(0)); const U = STYLES.u; U.fill(0, o, o + MOVE_HEAD); U[o + M_NEXT] = next; U[o + M_HOW] = MOVE_CUT; BOX.u[at + MOVES] = o; BOX.u[at + BITS] |= BIT_CUTS; says(b); }
  const F = STYLES.f; F[o + M_PLACE] = x; F[o + M_PLACE + 1] = y; F[o + M_PLACE + 2] = w; F[o + M_PLACE + 3] = h;
}
export function uncuts(b) {
  const at = b * BOX_WORDS, U = STYLES.u, o = BOX.u[at + MOVES]; if (o === 0 || (U[o + M_HOW] & MOVE_CUT) === 0) return;
  BOX.u[at + MOVES] = U[o + M_NEXT]; BOX.u[at + BITS] &= ~BIT_CUTS; says(b); U[o + M_HOW] = 0; gives(o, motion(0));
}

export function cutOf(b, out) {
  let x0 = -Infinity, y0 = -Infinity, x1 = Infinity, y1 = Infinity; const F = STYLES.f;
  let root = b; for (let k = b; k !== 0; k = holderOf(k)) { root = k; if ((BOX.u[k * BOX_WORDS + BITS] & BIT_CUTS) !== 0) { const c = BOX.u[k * BOX_WORDS + MOVES] + M_PLACE; x0 = Math.max(x0, F[c]); y0 = Math.max(y0, F[c + 1]); x1 = Math.min(x1, F[c] + F[c + 2]); y1 = Math.min(y1, F[c + 1] + F[c + 3]); } }
  const sc = hands.glass(root); if (sc !== undefined && sc.z > 0) { x0 = Math.max(x0, sc.x); y0 = Math.max(y0, sc.y); x1 = Math.min(x1, sc.x + sc.z); y1 = Math.min(y1, sc.y + sc.w); }
  out[0] = x0; out[1] = y0; out[2] = x1; out[3] = y1;
}


export function shapeOf(s, wide, high, out) {
  const a = s + SHAPE_HEAD, x = (i) => lengthOf(a + i * 2, wide), y = (i) => lengthOf(a + i * 2, high);
  if (STYLES.u[s + 2] === SHAPE.inset) { out[0] = x(3); out[1] = y(0); out[2] = Math.max(wide - x(1), out[0]); out[3] = Math.max(high - y(2), out[1]); const most = Math.min(out[2] - out[0], out[3] - out[1]) / 2; for (let i = 0; i < 4; i++) out[4 + i] = Math.min(Math.max(x(4 + i), 0), most); return; }
  const cx = x(2), cy = y(3), said = lengthOf(a, Math.hypot(wide, high) * Math.SQRT1_2), r = Math.max(said === said ? said : Math.min(cx, cy, wide - cx, high - cy), 0);
  out[0] = cx - r; out[1] = cy - r; out[2] = cx + r; out[3] = cy + r; out[4] = out[5] = out[6] = out[7] = r;
}
const SO = new Float64Array(8);
export function inShape(s, wide, high, x, y) {
  const U = STYLES.u, kind = U[s + 2];
  if (kind === SHAPE.inset || kind === SHAPE.circle) { shapeOf(s, wide, high, SO); if (x < SO[0] || y < SO[1] || x >= SO[2] || y >= SO[3]) return false; const right = x > (SO[0] + SO[2]) / 2, low = y > (SO[1] + SO[3]) / 2, r = SO[4 + (low ? (right ? 2 : 3) : right ? 1 : 0)], dx = r - (right ? SO[2] - x : x - SO[0]), dy = r - (low ? SO[3] - y : y - SO[1]); return dx <= 0 || dy <= 0 || dx * dx + dy * dy <= r * r; }
  const n = U[s], a = s + SHAPE_HEAD;
  if (kind === SHAPE.ellipse) { const dx = (x - lengthOf(a + 4, wide)) / Math.max(lengthOf(a, wide), 0.000001), dy = (y - lengthOf(a + 6, high)) / Math.max(lengthOf(a + 2, high), 0.000001); return dx * dx + dy * dy <= 1; }
  let turns = 0, bx = lengthOf(a + n * 4 - 4, wide), by = lengthOf(a + n * 4 - 2, high);
  for (let i = 0; i < n; i++) { const ax = lengthOf(a + i * 4, wide), ay = lengthOf(a + i * 4 + 2, high), side = (bx - ax) * (y - ay) - (by - ay) * (x - ax); if (ay <= y) { if (by > y && side > 0) turns++; } else if (by <= y && side < 0) turns--; bx = ax; by = ay; }
  return kind === SHAPE.evenodd ? (turns & 1) !== 0 : turns !== 0;
}

export function bits(b) {
  const at = b * BOX_WORDS, U = STYLES.u; let v = U[BOX.u[at + INKS] * INK_WORDS + INK_BITS];
  for (let o = BOX.u[at + MOVES]; o !== 0; o = U[o + M_NEXT]) for (let i = 0, n = U[o + M_STOPS]; i < n; i++) v |= U[U[o + M_STOP + i * M_EACH + 1] * INK_WORDS + INK_BITS];
  { const o = BOX.u[at + MOVES]; if (o !== 0 && (U[o + M_HOW] & MOVE_CUT) !== 0) v |= BIT_CUTS; }
  return v >>> 0;
}




















const BLOCK = 1, INLINE = 2, WHOLE = 3, LIFT = 4, STACK = 5, KIND = 7, FLEX = 32, ORDERED = 64;
const OWN = 1, WORDS = 2, BEND = 3, END = 4, MID = 5;



const SPOT_WORDS = 8, S_OWN = 0, S_OWN_N = 1, S_WORDS = 2, S_WORDS_N = 3, S_BEND = 4, S_END = 5, S_MID = 6, S_AS = 7;
const fieldOf = (role) => (role <= WORDS ? (role - 1) * 2 : role + 1);



let cap = 256, SPOT = new Uint32Array(SPOT_WORDS * cap), ZAT = new Int32Array(cap), ORDS = new Int32Array(cap), ORD = new Float64Array(cap), ORDU = new Uint32Array(cap), ROOT = new Uint32Array(cap), PILE_OF = new Uint32Array(cap);
const PILE_CH = [];
function fits(b) {
  if (b < cap) return;
  let n = cap; while (n <= b) n *= 2;
  SPOT = longer(SPOT, SPOT_WORDS * n); ZAT = longer(ZAT, n); ORDS = longer(ORDS, n); ORD = longer(ORD, n); ORDU = longer(ORDU, n); ROOT = longer(ROOT, n); PILE_OF = longer(PILE_OF, n);
  cap = n;
}
export const asOf = (b) => (b < cap ? SPOT[b * SPOT_WORDS + S_AS] : 0);

let ROLE = new Uint8Array(1024), listTop = 1;
export const ebbs = () => shorter(listTop);
function roles(slots) { if (ROLE.length < slots) ROLE = longer(ROLE, Math.max(slots, ROLE.length * 2)); }


const rooms = new Map();
export const roomOf = (root) => rooms.get(root);




const HOLES = [];
export function spares(n) {
  for (let i = 0; i < HOLES.length; i += 2) if (HOLES[i + 1] >= n) { const at = HOLES[i]; if (HOLES[i + 1] === n) HOLES.splice(i, 2); else { HOLES[i] += n; HOLES[i + 1] -= n; } return at; }
  const at = listTop; listTop += n; room(LIST, listTop * 2); roles(listTop); return at;
}
function lets(at, n) {
  if (n === 0) return;
  LIST.u.fill(0, at * 2, (at + n) * 2); ROLE.fill(0, at, at + n); hands.wrote(LIST, at * 2, n * 2);
  let i = 0; while (i < HOLES.length && HOLES[i] < at) i += 2;
  HOLES.splice(i, 0, at, n);
  if (i + 2 < HOLES.length && at + n === HOLES[i + 2]) { HOLES[i + 1] += HOLES[i + 3]; HOLES.splice(i + 2, 2); }
  if (i > 0 && HOLES[i - 2] + HOLES[i - 1] === at) { HOLES[i - 1] += HOLES[i + 1]; HOLES.splice(i, 2); }
  const last = HOLES.length - 2; if (HOLES[last] + HOLES[last + 1] === listTop) { listTop = HOLES[last]; HOLES.length = last; }
}
let cur = null, rf = 0, rs = 0, re = 0;
function into(root) { cur = rooms.get(root); rf = cur[0]; rs = cur[1]; re = cur[2]; }
function out() { cur[0] = rf; cur[1] = rs; cur[2] = re; }


export function runOf(b, out) { const o = b * SPOT_WORDS; if (b < cap && SPOT[o + S_AS] !== 0) { out[0] = SPOT[o + S_OWN]; out[1] = SPOT[o + S_OWN_N]; out[2] = SPOT[o + S_WORDS]; out[3] = SPOT[o + S_WORDS_N]; } else out[1] = out[3] = 0; }
export const spotOf = (b) => (b < cap ? SPOT[b * SPOT_WORDS + S_OWN] : 0);



let CW = new Uint32Array(2 * 256), cn = 0, CR = new Uint32Array(4 * 64), cr = 0;
function emit(what, which, b, own) {
  if (cn * 2 === CW.length) CW = longer(CW, cn * 4);
  CW[cn * 2] = ((what << 28) | (which << 24) | b) >>> 0; CW[cn * 2 + 1] = own; cn++;
}
function run(role, b) { if (cr * 4 === CR.length) CR = longer(CR, cr * 8); CR[cr * 4] = cn; CR[cr * 4 + 1] = 0; CR[cr * 4 + 2] = role; CR[cr * 4 + 3] = b; cr++; }
function shut() { const r = (cr - 1) * 4; if (cn === CR[r]) emit(DRAWN.none, 0, CR[r + 3], 0); CR[r + 1] = cn - CR[r]; }
function mark(role, b) { run(role, b); shut(); }
function parts(b) {
  const at = b * BOX_WORDS, U = STYLES.u; let v = U[BOX.u[at + INKS] * INK_WORDS + INK_PARTS];
  for (let o = BOX.u[at + MOVES]; o !== 0; o = U[o + M_NEXT]) for (let i = 0, n = U[o + M_STOPS]; i < n; i++) {
    
    const m = U[U[o + M_STOP + i * M_EACH + 1] * INK_WORDS + INK_PARTS];
    v = (Math.max(part(v, PART_LAYERS), part(m, PART_LAYERS)) | (Math.max(part(v, PART_SHADOWS), part(m, PART_SHADOWS)) << PART_SHADOWS[0]) | (Math.max(part(v, PART_WORD_SHADOWS), part(m, PART_WORD_SHADOWS)) << PART_WORD_SHADOWS[0]) | ((v | m) & 0x7ff0ff00)) >>> 0;
  }
  return v;
}
export const softs = (b) => part(parts(b), PART_SOFT);
export function blurs(b, s) {
  const U = STYLES.u, w = P["text-shadow"].w, of = (ink) => { const list = U[ink * INK_WORDS + w]; return list !== 0 && s < U[list] ? STYLES.f[list + SHADOW_HEAD + s * WORD_SHADOW_WORDS + 2] : 0; }; let v = of(BOX.u[b * BOX_WORDS + INKS]);
  
  for (let o = BOX.u[b * BOX_WORDS + MOVES]; o !== 0; o = U[o + M_NEXT]) for (let i = 0, n = U[o + M_STOPS]; i < n; i++) { const x = of(U[o + M_STOP + i * M_EACH + 1]); v = v < 0 || x < 0 ? Math.min(v, x) : Math.max(v, x); }
  return v;
}
const BACKGROUND = P["background-image"].w;
const FROSTED = P["backdrop-filter"].w;
const WORD_SHADOWS = P["text-shadow"].w;


const hardPair = (list, k) => { const o = list + SHADOW_HEAD + k * WORD_SHADOW_WORDS, n = o + WORD_SHADOW_WORDS, F = STYLES.f, U = STYLES.u, y = F[o + 1] * BOX.f[GLASS_DENSE], z = F[n + 1] * BOX.f[GLASS_DENSE]; return F[o + 2] >= 0 && F[o + 2] === F[n + 2] && U[o + 3] === U[n + 3] && U[o + 4] === U[n + 4] && Math.abs(y - Math.round(y)) < 0.01 && Math.abs(z - Math.round(z)) < 0.01; };
export function groupOf(b, list, s, over) { let lo = s; if (list !== 0 && BOX.u[b * BOX_WORDS + MOVES] === 0) while (lo > over && hardPair(list, lo - 1)) lo--; return lo; }
export function groupEnd(list, lo) { let hi = lo; while (hi + 1 < STYLES.u[list] && hardPair(list, hi)) hi++; return hi; }
const FILTER = P.filter.w, GROUND = P["background-color"].w, SPREADS = [P["box-shadow"].w, FILTER];

function named(b, w) {
  const U = STYLES.u, at = b * BOX_WORDS; let v = U[BOX.u[at + INKS] * INK_WORDS + w];
  for (let o = BOX.u[at + MOVES]; v === 0 && o !== 0; o = U[o + M_NEXT]) for (let i = 0, n = U[o + M_STOPS]; v === 0 && i < n; i++) v = U[U[o + M_STOP + i * M_EACH + 1] * INK_WORDS + w];
  return v;
}



export function coreOf(o, hx, hy) {
  const U = STYLES.u, F = STYLES.f, kind = U[o + 2];
  if (!(hx > 0 && hy > 0)) return 0;
  if (kind === SHAPE.ellipse) {
    const e = o + SHAPE_HEAD, x = (F[e] / hx + 2 * F[e + 1]) * 0.7071 - Math.abs(F[e + 4] / hx + 2 * F[e + 5] - 1), y = (F[e + 2] / hy + 2 * F[e + 3]) * 0.7071 - Math.abs(F[e + 6] / hy + 2 * F[e + 7] - 1);
    return x > 0 && y > 0 ? (Math.floor(Math.min(x, 1) * 32767) | (Math.floor(Math.min(y, 1) * 32767) << 16) | (1 << 31)) >>> 0 : 0;
  }
  if (kind !== SHAPE.polygon && kind !== SHAPE.evenodd) return 0;
  const start = o + SHAPE_HEAD, end = start + 4 * U[o];
  let x = 1, y = 1, ax = 0, ay = 0, turns = 0;
  for (let j = start - 4; j < end; j += 4) {
    const i = j < start ? end - 4 : j;
    const bx = F[i] / hx + 2 * F[i + 1] - 1, by = F[i + 2] / hy + 2 * F[i + 3] - 1;
    if (j >= start) {
      const u = Math.min(x, Math.max(Math.min(ax, bx), -Math.max(ax, bx)));
      const v = Math.min(y, Math.max(Math.min(ay, by), -Math.max(ay, by)));
      if (u <= 0 && v <= 0) return 0;
      if (u * y >= v * x) x = u; else y = v;
      if ((ay > 0) !== (by > 0) && (ax * by > bx * ay) === (by > 0)) turns += by > 0 ? 1 : -1;
    }
    ax = bx; ay = by;
  }
  const inside = kind === SHAPE.evenodd ? turns & 1 : turns !== 0;
  return (Math.floor(x * 32767) | (Math.floor(y * 32767) << 16) | (inside ? 1 << 31 : 0)) >>> 0;
}
function ownRun(b) {
  run(OWN, b); hands.anew(b); hands.costs(b, true);
  
  if (named(b, FROSTED) !== 0) emit(DRAWN.panel, 0, b, 8);
  const p = parts(b), shadows = part(p, PART_SHADOWS), inside = part(p, PART_INSIDE), layers = part(p, PART_LAYERS), fill = part(p, PART_FILL), frame = part(p, PART_FRAME), border = part(p, PART_BORDER) && !frame;
  
  
  const list = fill || layers !== 0 || border || frame ? named(b, FILTER) : 0;
  if (list !== 0) {
    const whole = fill && (STYLES.u[BOX.u[b * BOX_WORDS + INKS] * INK_WORDS + GROUND] >>> 24 === 255 || (layers === 0 && !border));
    for (let k = STYLES.u[list] - 1; k >= 0; k--) if (whole) emit(DRAWN.shadow, k, b, 5); else { const cell = hands.casts(b, list, k); if (cell !== 0) emit(DRAWN.cast, k, b, cell); }
  }
  for (let k = shadows - 1; k >= 0; k--) if (!((inside >> k) & 1)) for (let strip = 1; strip <= 4; strip++) emit(DRAWN.shadow, k, b, strip);
  
  const ground = layers !== 0 ? named(b, BACKGROUND) : 0, top = ground === 0 ? 0 : STYLES.u[ground + LAYER_HEAD + L_HOW], late = border && (inside !== 0 || ((top >>> 22) & 3) !== 0), solo = layers === 1 && ground !== 0 && (top & 15) === 0;
  
  if (layers === 0 || solo) {
    const flags = (fill ? 1 : 0) | (border && !late ? 2 : 0), clip = solo ? (top >>> 22) & 3 : 0;
    if (flags) {
      const at = b * BOX_WORDS, shape = !clip && STYLES.u[BOX.u[at + INKS] * INK_WORDS + P["clip-path"].w];
      const core = shape && hands.screen(rootNow) ? coreOf(shape, BOX.f[at + W] / 2, BOX.f[at + H] / 2) : 0;
      if (core > 0 && core < 0x80000000) for (let side = 4; side < 8; side++) emit(DRAWN.panel, side, b, flags);
      else emit(DRAWN.panel, clip, b, flags);
    }
  }
  else for (let y = layers - 1, list = ground; y >= 0; y--) {
    
    const row = list + LAYER_HEAD + y * LAYER_WORDS, cell = list !== 0 && y < STYLES.u[list] && (STYLES.u[row + L_HOW] & 15) === LAYER.picture ? hands.shows(b, row, y) : 0;
    
    const hue = +(y === layers - 1 && fill); if (hue && cell !== 0) emit(DRAWN.panel, (STYLES.u[row + L_HOW] >>> 22) & 3, b, 1);
    emit(DRAWN.panel, y, b, (4 | (cell === 0 ? hue : 0) | (y === 0 && border && !late ? 2 : 0) | (cell << 3)) >>> 0);
  }
  for (let k = shadows - 1; k >= 0; k--) if ((inside >> k) & 1) for (let strip = 1; strip <= 4; strip++) emit(DRAWN.inside, k, b, strip);
  if (late) emit(DRAWN.panel, 0, b, 2);
  
  if (frame) { const y = named(b, P["border-image-source"].w); emit(DRAWN.frame, 0, b, y !== 0 ? hands.frames(b, y) : 0); }
  shut();
}
function wordsRun(b) {
  run(WORDS, b); if (tights.size !== 0) tights.delete(b);
  
  const n = Math.max(BOX.u[b * BOX_WORDS + WORDS_N], ROW.u[b * ROW_WORDS + ROOM]);
  if (n !== 0) {
    const shadows = part(parts(b), PART_WORD_SHADOWS);
    let whole = 0; for (let m = SOFT[b] | 0; m !== 0; m &= m - 1) whole++;
    
    
    const list = shadows !== 0 ? named(b, WORD_SHADOWS) : 0, over = list !== 0 && STYLES.f[list + SHADOW_HEAD + 2] < 0 && STYLES.f[list + SHADOW_HEAD + 1] === 0 ? 1 : 0;
    
    let runs = 0; for (let s = shadows - 1; s >= over; s = groupOf(b, list, s, over) - 1) runs++;
    const tight = runs !== 0 && listTop + cn + n * (runs + 1) > ROWS_MOST; if (tight) tights.add(b);
    if (!tight) for (let s = shadows - 1; s >= over; ) { const lo = groupOf(b, list, s, over); for (let i = whole; i < n; i++) emit(DRAWN.letter, lo === s ? s + 1 : lo + GROUPS + 1, b, i); s = lo - 1; }
    for (let i = whole; i < n; i++) emit(DRAWN.letter, 0, b, i);
    if (over === 1 && !tight) for (let i = whole; i < n; i++) emit(DRAWN.letter, 1, b, i);
  }
  shut();
}
const DISPLAY = P.display.w, POSITION = P.position.w, ZED = P["z-index"].w, ORDER_W = P.order.w;
const lay = (b) => S.lay[ROW.i[b * ROW_WORDS + SID]] * LAY_WORDS;
export const shown = (b) => LAY.u[lay(b) + DISPLAY] !== 0;

const flexes = (b) => { const d = LAY.u[lay(b) + DISPLAY]; return d >= 4 && d <= 7; };
function stacks(b, u) {
  const o = lay(b), pos = LAY.u[o + POSITION], z = LAY.i[o + ZED];
  return (z !== Z_AUTO && (pos !== 0 || (u !== 0 && flexes(u)))) || pos >= 3 || (BOX.u[b * BOX_WORDS + BITS] & (BIT_FADES | BIT_TURNS | BIT_SHAPED | BIT_CASTS)) !== 0;
}
export const zOf = (b) => { const z = LAY.i[lay(b) + ZED]; return z === Z_AUTO ? 0 : z; };

function classed(c, u) {
  const d = LAY.u[lay(c) + DISPLAY];
  let k = u === 0 || stacks(c, u) ? STACK : LAY.u[lay(c) + POSITION] !== 0 ? LIFT : d === 3 || d === 5 || d === 7 || flexes(u) ? WHOLE : d === 2 ? INLINE : (asOf(u) & KIND) === INLINE ? WHOLE : BLOCK;
  if (d >= 4 && d <= 7) k |= FLEX;
  return k;
}

let rootNow = 0, joining = 0, label = 0;
function note(c, as) { fits(c); SPOT.fill(0, c * SPOT_WORDS, (c + 1) * SPOT_WORDS); SPOT[c * SPOT_WORDS + S_AS] = as; ZAT[c] = zOf(c); ORDS[c] = LAY.i[lay(c) + ORDER_W]; ROOT[c] = rootNow; if (c === joining) { ORD[c] = label; ORDU[c] = label !== 0 ? holderOf(c) : 0; } }


const WHOLES = 6, INLINES = 7, STACKS = 8, PAINTS = 9, SEEKS = 10, UNDERS = 11, PUT_B = 12, PUT_L = 13, PUT_M = 14, GAPS = 15, TIGHT = 16;
let pile = new Int32Array(256), top = 0, gathers = 0, putAt = 0;
const push = (what, b) => { if (top === pile.length) pile = longer(pile, top * 2); pile[top++] = (what << 24) | b; };

function turns(from) { for (let i = from, j = top - 1; i < j; i++, j--) { const s = pile[i]; pile[i] = pile[j]; pile[j] = s; } return top !== from; }

function blocks(u) {
  const from = top;
  for (let c = firstIn(u); c !== 0; c = nextTo(c)) { if (!shown(c)) continue; const as = classed(c, u); if ((as & KIND) === BLOCK) { note(c, as); push(OWN, c); } }
  return turns(from);
}

function lines(u) {
  const from = top; let any = false, to = from;
  for (let c = firstIn(u); c !== 0; c = nextTo(c)) { if (!shown(c)) continue; push(0, c); if (LAY.i[lay(c) + ORDER_W] !== 0) any = true; }
  if (any && flexes(u)) { SPOT[u * SPOT_WORDS + S_AS] |= ORDERED; for (let i = from + 1; i < top; i++) { const c = pile[i], k = LAY.i[lay(c) + ORDER_W]; let j = i - 1; for (; j >= from && LAY.i[lay(pile[j]) + ORDER_W] > k; j--) pile[j + 1] = pile[j]; pile[j + 1] = c; } }
  for (let i = from; i < top; i++) { const c = pile[i], as = classed(c, u), k = as & KIND; if (k >= LIFT) continue; if (k !== BLOCK) note(c, as); pile[to++] = ((k === BLOCK ? WORDS : k === WHOLE ? WHOLES : INLINES) << 24) | c; }
  top = to; return turns(from);
}

function under(u) {
  const from = top; let v = 0;
  for (let c = firstIn(u); c !== 0; c = nextTo(c)) { fits(c); ORD[c] = v += 1048576; ORDU[c] = u; if (shown(c)) push(SEEKS, c); }
  turns(from);
}


const PILES = new Map(), PILE_CHUNK = 128, PILE_HALF = 64, GATH = []; let gathN = 0;
const paints = (x) => push((asOf(x) & KIND) === STACK ? STACKS : WHOLES, x);
function step() {
  const s = pile[--top], b = s & 0xffffff, what = s >>> 24;
  if (what === OWN) { ownRun(b); push(BEND, b); if (!blocks(b)) top--; }
  else if (what === WORDS) { wordsRun(b); if ((asOf(b) & KIND) === STACK) lines(b); else { push(END, b); if (!lines(b)) top--; } }
  else if (what < WHOLES) mark(what, b);
  else if (what === WHOLES) { ownRun(b); push(WORDS, b); blocks(b); }
  else if (what === INLINES) { ownRun(b); push(WORDS, b); }
  else if (what === STACKS) { ownRun(b); gathers = b; gathN = 0; push(PAINTS, b); under(b); }
  else if (what === SEEKS) {
    const as = classed(b, upOf(b)), k = as & KIND; if (k < LIFT) { under(b); return; } if (gathers === 0) { member(b, as); return; }
    note(b, as); PILE_OF[b] = gathers; GATH[gathN++] = b; if (k === LIFT) under(b);
  } else if (what === PAINTS) {
    const n = gathN; gathers = 0; gathN = 0;
    let m = GATH;
    if (n <= 32) { for (let i = 1; i < n; i++) { const x = m[i], z = ZAT[x]; let j = i - 1; for (; j >= 0 && ZAT[m[j]] > z; j--) m[j + 1] = m[j]; m[j + 1] = x; } }
    else { m = GATH.slice(0, n); m.sort((a, b) => ZAT[a] - ZAT[b]); }
    const chunks = [];
    for (let off = 0; off < n; off += PILE_HALF) {
      const len = Math.min(PILE_HALF, n - off), arr = new Uint32Array(len <= 4 ? 4 : len <= 16 ? 16 : PILE_CHUNK), ch = { m: arr, n: len };
      for (let k = 0; k < len; k++) { const x = m[off + k]; arr[k] = x; PILE_CH[x] = ch; }
      chunks.push(ch);
    }
    PILES.set(b, { c: chunks });
    let i = n; push(END, b); while (i > 0 && ZAT[m[i - 1]] >= 0) paints(m[--i]);
    push(MID, b); push(WORDS, b); blocks(b); while (i > 0) paints(m[--i]);
  } else if (what === UNDERS) under(b);
  else if (what >= GAPS) lodges(what === GAPS);
  else { places(what === PUT_M ? putAt : what === PUT_B ? slotB(b, upOf(b)) : slotL(b, upOf(b))); out(); cn = cr = 0; }
}

export function made(ends) { for (let ran = false; top !== 0; ran = true) { if (ran && ends !== undefined && ends()) return false; step(); } return true; }





const lengthAt = (i) => { let n = 1; while ((ROLE[i + n] & 8) !== 0) n++; return n; };
const headOf = (i) => { while ((ROLE[i] & 8) !== 0) i--; return i; };
const saysOf = (i) => (LIST.u[i * 2] & 0xffffff) * SPOT_WORDS + fieldOf(ROLE[i]);
function after(i) { while (i < re && ROLE[i] === 0) i++; return i; }
function drops(to) {
  LIST.u.set(CW.subarray(0, cn * 2), to * 2);
  for (let k = 0; k < cr; k++) { const f = to + CR[k * 4], n = CR[k * 4 + 1], role = CR[k * 4 + 2], o = CR[k * 4 + 3] * SPOT_WORDS + fieldOf(role); ROLE[f] = role; if (n > 1) ROLE.fill(role | 8, f + 1, f + n); SPOT[o] = f; if (role <= WORDS) SPOT[o + 1] = n; }
  if (to + cn > re) re = to + cn;
  hands.wrote(LIST, to * 2, cn * 2);
}

let WR = new Uint32Array(4 * 256), wn = 0, OLD = new Uint32Array(512), tailed = false;
const HIGH = 0x80000000;
function takes(from, n, role, box) { if (wn * 4 === WR.length) WR = longer(WR, wn * 8); WR[wn * 4] = from; WR[wn * 4 + 1] = n; WR[wn * 4 + 2] = role; WR[wn * 4 + 3] = box; wn++; }

function spreads(a, b, p, whole = false) {
  const U = LIST.u, filled = Math.min(b, re); wn = 0; let used = 0, i = a;
  const stands = (to) => { while (i < to) { const n = lengthAt(i); if (ROLE[i] !== 0 && SPOT[saysOf(i)] === i) { takes(i, n, ROLE[i], U[i * 2] & 0xffffff); used += n; } i += n; } };
  stands(Math.min(p, filled));
  for (let k = 0; k < cr; k++) { takes(HIGH + CR[k * 4], CR[k * 4 + 1], CR[k * 4 + 2], CR[k * 4 + 3]); used += CR[k * 4 + 1]; }
  stands(filled);
  const words = (b - a) * 2; if (OLD.length < words) OLD = new Uint32Array(words * 2);
  OLD.set(U.subarray(a * 2, b * 2)); U.fill(0, a * 2, b * 2); ROLE.fill(0, a, b);
  
  const free = b - a - used, bonus = whole ? 0 : free >> 2, rest = free - bonus; let to = a, done = 0, last = -1;
  for (let k = 0; k < wn; k++) if (WR[k * 4] >= HIGH) last = k;
  
  if (tailed && last > 0) last--;
  for (let k = 0; k < wn; k++) {
    const from = WR[k * 4], n = WR[k * 4 + 1], role = WR[k * 4 + 2], o = WR[k * 4 + 3] * SPOT_WORDS + fieldOf(role);
    if (from >= HIGH) U.set(CW.subarray((from - HIGH) * 2, (from - HIGH + n) * 2), to * 2); else U.set(OLD.subarray((from - a) * 2, (from - a + n) * 2), to * 2);
    ROLE[to] = role; if (n > 1) ROLE.fill(role | 8, to + 1, to + n);
    SPOT[o] = to; if (role <= WORDS) SPOT[o + 1] = n;
    to += n; if (to > re) re = to;
    to += Math.floor(((done + n) * rest) / used) - Math.floor((done * rest) / used); done += n; if (k === last) to += bonus;
  }
  
  const most = (Math.min(b, Math.max(re, filled)) - a) * 2; let x = 0; for (; x < most && U[a * 2 + x] === OLD[x]; x++);
  let y = most; for (; y > x && U[a * 2 + y - 1] === OLD[y - 1]; y--);
  if (y > x) hands.wrote(LIST, a * 2 + x, y - x);
  if (ANEW.size !== 0) for (let s = a * 2; s < Math.min(b, re) * 2; s += 2) if (anew(U[s], U[s + 1])) hands.wrote(LIST, s, 2);
}

const roomFor = (slots, holds, at) => (holds <= ROWS_MOST - at ? Math.min(slots, ROWS_MOST - at) : slots);

function widens(p, holds) {
  const last = rf + rs === listTop; let slots = rs * 2; while (holds > slots * 0.75) slots *= 2;
  slots = roomFor(slots, holds, last ? rf : listTop); if (slots <= rs) return p;
  if (last) { listTop = rf + slots; room(LIST, listTop * 2); roles(listTop); hands.wrote(LIST, (rf + rs) * 2, (slots - rs) * 2); rs = slots; return p; }
  const nf = spares(slots), d = nf - rf;
  LIST.u.copyWithin(nf * 2, rf * 2, (rf + rs) * 2); ROLE.copyWithin(nf, rf, rf + rs);
  for (let i = nf; i < nf + rs; i++) { const r = ROLE[i]; if (r !== 0 && r < 8 && SPOT[saysOf(i)] === i - d) SPOT[saysOf(i)] = i; }
  hands.wrote(LIST, nf * 2, slots * 2); lets(rf, rs);
  rf = nf; re += d; rs = slots; return p + d;
}


function places(p) { placesNow(p); tailed = false; }
function placesNow(p) {
  const need = cn; if (need === 0) return;
  let s = p; while (s > rf && ROLE[s - 1] === 0) s--;
  if (p - s >= need || (p >= re && s + need <= rf + rs)) { drops(s); return; }
  
  let wide = 32; while (wide < need * 2) wide *= 2;
  const deep = Math.log2(rs / 32);
  for (;;) {
    let a = rf, b = rf + rs;
    if (wide < rs) {
      a = Math.max(rf, p - (wide >> 1)); b = Math.min(rf + rs, a + wide); a = Math.max(rf, b - wide);
      
      if ((ROLE[a] & 8) !== 0) { const h = headOf(a), n = lengthAt(h); a = n > wide >> 2 && h + n <= p ? h + n : h; }
      if (b < rf + rs && (ROLE[b] & 8) !== 0) { const h = headOf(b), n = lengthAt(h); b = n > wide >> 2 && h >= p ? h : h + n; }
    }
    let used = 0; for (let i = a, to = Math.min(b, re); i < to; i++) if (ROLE[i] !== 0) used++;
    const all = a === rf && b === rf + rs;
    if (used + need <= (b - a) * (all ? 0.75 : Math.min(1, 0.75 + (0.25 * Math.log2(rs / (b - a))) / deep))) { spreads(a, b, p); return; }
    if (all) { p = widens(p, used + need); spreads(rf, rf + rs, p); return; }
    wide *= 2;
  }
}
function wipes(a, b) { if (b <= a) return; LIST.u.fill(0, a * 2, b * 2); ROLE.fill(0, a, b); hands.wrote(LIST, a * 2, (b - a) * 2); }



function slotB(c, u) {
  for (let s = nextTo(c); s !== 0; s = nextTo(s)) { if ((asOf(s) & KIND) === BLOCK) return SPOT[s * SPOT_WORDS + S_OWN]; }
  const o = u * SPOT_WORDS;
  
  if ((SPOT[o + S_AS] & KIND) !== BLOCK) return SPOT[o + S_WORDS];
  if (SPOT[o + S_BEND] !== 0) return SPOT[o + S_BEND];
  mark(BEND, u); tailed = true; return after(SPOT[o + S_OWN] + SPOT[o + S_OWN_N]);
}

function slotL(c, u) {
  const o = u * SPOT_WORDS, au = SPOT[o + S_AS];
  if ((au & ORDERED) !== 0 || (ORDS[c] !== 0 && (au & FLEX) !== 0)) {
    
    SPOT[o + S_AS] |= ORDERED; let best = 0, least = 0, passed = false;
    for (let s = firstIn(u); s !== 0; s = nextTo(s)) { if (s === c) { passed = true; continue; } const k = asOf(s) & KIND; if (k === 0 || k >= LIFT) continue; const v = ORDS[s]; if ((passed ? v >= ORDS[c] : v > ORDS[c]) && (best === 0 || v < least)) { best = s; least = v; } }
    if (best !== 0) return SPOT[best * SPOT_WORDS + ((asOf(best) & KIND) === BLOCK ? S_WORDS : S_OWN)];
  } else for (let s = nextTo(c); s !== 0; s = nextTo(s)) { const k = asOf(s) & KIND; if (k !== 0 && k < LIFT) return SPOT[s * SPOT_WORDS + (k === BLOCK ? S_WORDS : S_OWN)]; }
  
  if ((au & KIND) === STACK) return SPOT[o + S_MID];
  if (SPOT[o + S_END] !== 0) return SPOT[o + S_END];
  mark(END, u); tailed = true; return after(SPOT[o + S_WORDS] + SPOT[o + S_WORDS_N]);
}
const upOf = (b) => holderOf(b);
function stackOf(u) { for (let k = u; k !== 0; k = upOf(k)) { if ((asOf(k) & KIND) === STACK) return k; } return 0; }

function depthOf(x) { let d = 0; for (let k = upOf(x); k !== 0; k = upOf(k)) d++; return d; }


const labelled = (c) => c < cap && ORD[c] !== 0 && ORDU[c] === holderOf(c);
function relabels(u) { let v = 0; for (let c = firstIn(u); c !== 0; c = nextTo(c)) { fits(c); ORD[c] = v += 1048576; ORDU[c] = u; } }
function before(a, b) {
  const da0 = depthOf(a), db0 = depthOf(b); let da = da0, db = db0, x = a, y = b;
  for (; da > db; da--) x = upOf(x);
  for (; db > da; db--) y = upOf(y);
  if (x === y) return da0 < db0;
  while (upOf(x) !== upOf(y)) { x = upOf(x); y = upOf(y); }
  if (!labelled(x) || !labelled(y)) relabels(upOf(x));
  return ORD[x] < ORD[y];
}

function labels(b) {
  const p = ROW.i[b * ROW_WORDS + PREV], n = nextTo(b), lp = p !== 0 && labelled(p) ? ORD[p] : 0, ln = n !== 0 && labelled(n) ? ORD[n] : 0;
  if ((p !== 0 && lp === 0) || (n !== 0 && ln === 0)) return 0;
  const v = p === 0 ? (n === 0 ? 1048576 : ln / 2) : n === 0 ? lp + 1048576 : (lp + ln) / 2;
  return v > lp && (n === 0 || v < ln) ? v : 0;
}
function member(x, as) {
  const sc = stackOf(upOf(x)); note(x, as); PILE_OF[x] = sc;
  let rec = PILES.get(sc); if (rec === undefined) PILES.set(sc, (rec = { c: [] }));
  const z = ZAT[x], next = nextTo(x), chunks = rec.c; let ci = -1, i = -1;
  
  if (next !== 0 && (asOf(next) & KIND) >= LIFT && ZAT[next] === z && PILE_OF[next] === sc) {
    const ch = PILE_CH[next];
    if (ch !== null && ch !== undefined) { ci = chunks.indexOf(ch); if (ci >= 0) i = ch.m.indexOf(next); }
  }
  if (ci < 0 || i < 0 || i >= chunks[ci].n) {
    if (chunks.length === 0) { chunks.push({ m: new Uint32Array(4), n: 0 }); ci = 0; i = 0; }
    else {
      let lo = 0, hi = chunks.length;
      while (lo < hi) { const mid = (lo + hi) >> 1, ch = chunks[mid], last = ch.m[ch.n - 1]; if (ZAT[last] > z || (ZAT[last] === z && before(x, last))) hi = mid; else lo = mid + 1; }
      if (lo === chunks.length) { ci = chunks.length - 1; i = chunks[ci].n; }
      else {
        ci = lo; const m = chunks[ci].m; let a = 0, b = chunks[ci].n;
        while (a < b) { const mid = (a + b) >> 1, k = m[mid]; if (ZAT[k] > z || (ZAT[k] === z && before(x, k))) b = mid; else a = mid + 1; }
        i = a;
      }
    }
  }
  let ch = chunks[ci];
  const afterBox = i < ch.n ? ch.m[i] : ci + 1 < chunks.length ? chunks[ci + 1].m[0] : 0;
  let p;
  if (afterBox !== 0 && (z >= 0 || ZAT[afterBox] < 0)) p = SPOT[afterBox * SPOT_WORDS + S_OWN];
  else if (z < 0) {
    
    p = SPOT[sc * SPOT_WORDS + S_WORDS];
    for (let c = firstIn(sc); c !== 0; c = nextTo(c)) { if ((asOf(c) & KIND) === BLOCK) { p = SPOT[c * SPOT_WORDS + S_OWN]; break; } }
  } else p = SPOT[sc * SPOT_WORDS + S_END];
  if (ch.n === ch.m.length) {
    if (ch.m.length < PILE_CHUNK) ch.m = longer(ch.m, Math.min(PILE_CHUNK, ch.m.length * 2));
    else {
      const right = { m: new Uint32Array(PILE_CHUNK), n: ch.n - PILE_HALF };
      right.m.set(ch.m.subarray(PILE_HALF, ch.n), 0); ch.n = PILE_HALF;
      for (let k = 0; k < right.n; k++) PILE_CH[right.m[k]] = right;
      chunks.splice(ci + 1, 0, right);
      if (i > PILE_HALF) { ch = right; i -= PILE_HALF; }
    }
  }
  ch.m.copyWithin(i + 1, i, ch.n); ch.m[i] = x; $z(ch.n += $adds(1)); PILE_CH[x] = ch;
  
  putAt = p; if ((as & KIND) === LIFT) push(UNDERS, x); push(PUT_M, x); paints(x);
}
function unpiles(sc, x) {
  const rec = PILES.get(sc), ch = PILE_CH[x]; if (rec === undefined || ch === null || ch === undefined) return;
  const i = ch.m.indexOf(x); if (i < 0 || i >= ch.n) return;
  ch.m.copyWithin(i, i + 1, ch.n); $z(ch.n -= $adds(1)); PILE_CH[x] = null;
  if (ch.n === 0) { const ci = rec.c.indexOf(ch); if (ci >= 0) rec.c.splice(ci, 1); }
}




export function joins(b) {
  const u = upOf(b); fits(b);
  if (u === 0 || asOf(u) === 0 || SPOT[b * SPOT_WORDS + S_AS] !== 0 || !shown(b)) return;
  rootNow = ROOT[u]; into(rootNow); joining = b; label = labels(b); cn = cr = 0;
  const as = classed(b, u), k = as & KIND;
  if (k >= LIFT) member(b, as);
  else {
    
    note(b, as); push(UNDERS, b); push(PUT_L, b);
    if (k === BLOCK) { push(WORDS, b); push(PUT_B, b); push(OWN, b); } else push(k === WHOLE ? WHOLES : INLINES, b);
  }
}

function wipesOf(c, a) {
  const o = c * SPOT_WORDS;
  if ((a & KIND) === BLOCK) { wipes(SPOT[o + S_OWN], SPOT[o + S_BEND] !== 0 ? SPOT[o + S_BEND] + 1 : SPOT[o + S_OWN] + SPOT[o + S_OWN_N]); wipes(SPOT[o + S_WORDS], SPOT[o + S_END] !== 0 ? SPOT[o + S_END] + 1 : SPOT[o + S_WORDS] + SPOT[o + S_WORDS_N]); }
  else wipes(SPOT[o + S_OWN], SPOT[o + S_END] !== 0 ? SPOT[o + S_END] + 1 : SPOT[o + S_WORDS] + SPOT[o + S_WORDS_N]);
}
function forgets(c) {
  hands.left(c); hands.costs(c, false); const old = PILES.get(c); if (old !== undefined) { for (const ch of old.c) for (let k = 0; k < ch.n; k++) PILE_CH[ch.m[k]] = null; PILES.delete(c); } SPOT.fill(0, c * SPOT_WORDS, (c + 1) * SPOT_WORDS); PILE_OF[c] = 0; PILE_CH[c] = null; if (tights.size !== 0) tights.delete(c);
}


function leavesIn(x, sc) {
  for (let c = firstIn(x); c !== 0; c = nextTo(c)) {
    const a = asOf(c); if (a === 0) continue;
    if (sc !== 0 && (a & KIND) >= LIFT) { wipesOf(c, a); unpiles(sc, c); }
    leavesIn(c, (a & KIND) === STACK ? 0 : sc); forgets(c);
  }
}

export function leaves(b) {
  if (b < cap) ORD[b] = 0;
  const a = asOf(b); if (a === 0) return;
  const u = upOf(b), sc = (a & KIND) >= LIFT ? PILE_OF[b] : stackOf(u);
  rootNow = ROOT[b]; into(rootNow); if (rf + rs >= ROWS_MOST) shrunk.add(rootNow);
  wipesOf(b, a); if ((a & KIND) >= LIFT) unpiles(sc, b);
  leavesIn(b, (a & KIND) === STACK ? 0 : sc); forgets(b);
  out();
}

function reruns(b, role) {
  cn = 0; cr = 0; if (role === OWN) ownRun(b); else wordsRun(b);
  const o = b * SPOT_WORDS + fieldOf(role), to = SPOT[o], was = SPOT[o + 1], n = cn, U = LIST.u;
  if (n > was) {
    let free = 0; while (free < n - was && to + was + free < rf + rs && ROLE[to + was + free] === 0) free++;
    if (free < n - was) { const p = after(to + was); wipes(to, to + was); places(p); return; }
  }
  let lo = -1, hi = 0;
  for (let i = 0, most = Math.max(n, was); i < most; i++) {
    const w0 = i < n ? CW[i * 2] : 0, w1 = i < n ? CW[i * 2 + 1] : 0, s = (to + i) * 2;
    if (U[s] !== w0 || U[s + 1] !== w1 || (ANEW.size !== 0 && anew(w0, w1))) { U[s] = w0; U[s + 1] = w1; if (lo < 0) lo = i; hi = i + 1; }
    ROLE[to + i] = i >= n ? 0 : i === 0 ? role : role | 8;
  }
  SPOT[o + 1] = n; if (to + n > re) re = to + n; if (was - n > rs >> 2) shrunk.add(rootNow);
  if (lo >= 0) { hands.wrote(LIST, (to + lo) * 2, (hi - lo) * 2); }
}


export function changes(b) {
  fits(b); const u = upOf(b), was = SPOT[b * SPOT_WORDS + S_AS];
  if (was === 0) { joins(b); return; }
  if (!shown(b)) { leaves(b); return; }
  const as = classed(b, u), k = as & KIND;
  if (((as ^ was) & (KIND | FLEX)) !== 0 || (k >= LIFT && zOf(b) !== ZAT[b]) || (u !== 0 && LAY.i[lay(b) + ORDER_W] !== ORDS[b] && flexes(u))) {
    if (u === 0) { lists(b); return; }
    leaves(b); joins(b); return;
  }
  rootNow = ROOT[b]; into(rootNow);
  reruns(b, OWN); reruns(b, WORDS);
  out();
}

function empties(root, rec) {
  for (let i = rec[0], end = rec[0] + rec[1]; i < end; i++) { const r = ROLE[i]; if (r !== 0 && r < 8) { const c = LIST.u[i * 2] & 0xffffff; if (asOf(c) !== 0 && ROOT[c] === root) forgets(c); } }
  ROLE.fill(0, rec[0], rec[0] + rec[1]);
}

export function unlists(root) { const rec = rooms.get(root); if (rec === undefined) return; empties(root, rec); rooms.delete(root); lets(rec[0], rec[1]); }


export function lists(root, gaps = true) {
  fits(root); let rec = rooms.get(root);
  if (rec !== undefined) empties(root, rec); else rooms.set(root, (rec = new Uint32Array(3)));
  
  if (rec[0] + rec[1] >= ROWS_MOST) { lets(rec[0], rec[1]); rec[1] = 0; }
  cur = rec; rootNow = root; joining = 0; cn = cr = 0;
  note(root, STACK | (flexes(root) ? FLEX : 0)); push(gaps ? GAPS : TIGHT, root); push(STACKS, root);
}

function lodges(gaps) {
  const rec = cur;
  
  const slots = gaps ? Math.max(64, Math.ceil(cn / 0.5 / 64) * 64) : Math.ceil(cn / 8) * 8;
  if (rec[1] < slots || rec[1] > 4 * slots) { lets(rec[0], rec[1]); rec[1] = roomFor(slots, cn, listTop); rec[0] = spares(rec[1]); }
  rf = rec[0]; rs = rec[1]; re = rf;
  spreads(rf, rf + rs, rf, true); out(); cn = cr = 0;
}





export const T = new Float64Array(9);
function matrixOf(o, wide, high) { ones(); for (let k = 0; k < TURNS; k++) onto(STYLES.f, STYLES.u, o + P.transform.w + k * TURN_WORDS, wide, high); }



export function reversed(b, clock, sample = nows) {
  let x = 0, y = 0, z = 1;
  do {
    const at = b * BOX_WORDS;
    if (BOX.u[at + BITS] & BIT_TURNS) {
      sample(b, clock);
      const o = NOW.row, F = STYLES.f, angle = F[o + P.rotate.w];
      matrixOf(o, BOX.f[at + W] + NOW.w, BOX.f[at + H] + NOW.h);
      const a = (M4[0]*x + M4[4]*y + M4[8]*z) * F[o + P.scale.w];
      const c = (M4[1]*x + M4[5]*y + M4[9]*z) * F[o + P["scale-y"].w];
      z = M4[2]*x + M4[6]*y + M4[10]*z;
      x = a*Math.cos(angle) - c*Math.sin(angle);
      y = a*Math.sin(angle) + c*Math.cos(angle);
    }
    b = BOX.u[at + UP];
  } while (b && STYLES.u[BOX.u[b * BOX_WORDS + INKS] * INK_WORDS + P["transform-style"].w]);
  return z < 0;
}

function turnDeep(o, wide, high, a0, b0, c0, d0, tx0, ty0) {
  matrixOf(o, wide, high);
  const ga = M4[0], gb = M4[1], gc = M4[4], gd = M4[5], gx = M4[12], gy = M4[13], hx = M4[3], hy = M4[7], h1 = M4[15];
  const a = a0 * ga + c0 * gb + tx0 * hx, b = b0 * ga + d0 * gb + ty0 * hx, c = a0 * gc + c0 * gd + tx0 * hy, d = b0 * gc + d0 * gd + ty0 * hy, tx = a0 * gx + c0 * gy + tx0 * h1, ty = b0 * gx + d0 * gy + ty0 * h1;
  const ox = lengthOf(o + P["transform-origin"].w, wide), oy = lengthOf(o + P["transform-origin-y"].w, high), hz = h1 - (hx * ox + hy * oy);
  T[4] = tx - (a * ox + c * oy) + ox * hz; T[5] = ty - (b * ox + d * oy) + oy * hz;
  T[0] = a + ox * hx; T[1] = b + oy * hx; T[2] = c + ox * hy; T[3] = d + oy * hy; T[6] = hx; T[7] = hy; T[8] = hz;
}

export function deeps(o, k) { for (; k < TURNS; k++) if (STYLES.u[o + P.transform.w + k * TURN_WORDS] >= TURN.rotatex) return true; return false; }

function turnsOn(o, k, wide, high) {
  const F = STYLES.f, U = STYLES.u; let a = T[0], b1 = T[1], c1 = T[2], d = T[3], tx = T[4], ty = T[5];
  for (; k < TURNS; k++) {
    const w = o + P.transform.w + k * TURN_WORDS, kind = U[w]; if (kind === 0) continue;
    let ga = 1, gb = 0, gc = 0, gd = 1, gx = 0, gy = 0;
    if (kind === TURN.translate) { gx = F[w + 1] + F[w + 2] * wide; gy = F[w + 3] + F[w + 4] * high; }
    else if (kind === TURN.rotate) { ga = Math.cos(F[w + 1]); gb = Math.sin(F[w + 1]); gc = -gb; gd = ga; }
    else if (kind === TURN.scale) { ga = F[w + 1]; gd = F[w + 2]; }
    else if (kind === TURN.skew) { gb = Math.tan(F[w + 2]); gc = Math.tan(F[w + 1]); }
    else if (kind === TURN.matrix) { ga = F[w + 1]; gb = F[w + 2]; gc = F[w + 3]; gd = F[w + 4]; }
    tx += a * gx + c1 * gy; ty += b1 * gx + d * gy;
    const na = a * ga + c1 * gb, nb = b1 * ga + d * gb, nc = a * gc + c1 * gd, nd = b1 * gc + d * gd; a = na; b1 = nb; c1 = nc; d = nd;
  }
  T[0] = a; T[1] = b1; T[2] = c1; T[3] = d; T[4] = tx; T[5] = ty;
}


const ONE = new Float64Array(6), TWO = new Float64Array(6);
function apart(o, k, wide, high, out) {
  T[0] = T[3] = 1; T[1] = T[2] = T[4] = T[5] = 0; turnsOn(o, k, wide, high);
  const a = T[0], b = T[1], c = T[2], d = T[3], sx = Math.hypot(a, b) * (a * d < b * c && a < d ? -1 : 1), r = sx === 0 ? 0 : Math.atan2(b / sx, a / sx), cs = Math.cos(r), sn = Math.sin(r), sy = cs * d - sn * c;
  out[0] = T[4]; out[1] = T[5]; out[2] = r; out[3] = sx; out[4] = sy; out[5] = sy === 0 ? 0 : (cs * c + sn * d) / sy;
}
function mixes(row, k, p, q, f, wide, high) {
  const F = STYLES.f, U = STYLES.u, w = row + P.transform.w + k * TURN_WORDS; apart(p, k, wide, high, ONE); apart(q, k, wide, high, TWO);
  if ((ONE[3] < 0 && TWO[4] < 0) || (ONE[4] < 0 && TWO[3] < 0)) { ONE[3] = -ONE[3]; ONE[4] = -ONE[4]; ONE[2] += ONE[2] < 0 ? Math.PI : -Math.PI; }
  if (Math.abs(ONE[2] - TWO[2]) > Math.PI) ONE[2] += ONE[2] > TWO[2] ? -2 * Math.PI : 2 * Math.PI;
  for (let i = 0; i < 6; i++) ONE[i] += (TWO[i] - ONE[i]) * f;
  const cs = Math.cos(ONE[2]), sn = Math.sin(ONE[2]), sy = ONE[4], sk = ONE[5] * sy;
  for (let i = k + 2; i < TURNS; i++) U[row + P.transform.w + i * TURN_WORDS] = 0;
  U[w] = TURN.translate; F[w + 1] = ONE[0]; F[w + 3] = ONE[1]; F[w + 2] = F[w + 4] = 0;
  U[w + TURN_WORDS] = TURN.matrix; F[w + TURN_WORDS + 1] = cs * ONE[3]; F[w + TURN_WORDS + 2] = sn * ONE[3]; F[w + TURN_WORDS + 3] = cs * sk - sn * sy; F[w + TURN_WORDS + 4] = sn * sk + cs * sy;
}
export function turnOf(o, wide, high) {
  const F = STYLES.f, r = F[o + P.rotate.w], c = Math.cos(r), s = Math.sin(r), sx = F[o + P.scale.w], sy = F[o + P["scale-y"].w];
  const a = c * sx, b1 = s * sx, c1 = -s * sy, d = c * sy, tx = lengthOf(o + P.translate.w, wide), ty = lengthOf(o + P["translate-y"].w, high);
  if (deeps(o, 0)) { turnDeep(o, wide, high, a, b1, c1, d, tx, ty); return; }
  T[0] = a; T[1] = b1; T[2] = c1; T[3] = d; T[4] = tx; T[5] = ty; T[6] = 0; T[7] = 0; T[8] = 1; turnsOn(o, 0, wide, high);
  const ox = lengthOf(o + P["transform-origin"].w, wide), oy = lengthOf(o + P["transform-origin-y"].w, high);
  T[4] += ox - (T[0] * ox + T[2] * oy); T[5] += oy - (T[1] * ox + T[3] * oy);
}


export const frees = (free, bits) => ((bits & BIT_FIXED) !== 0 ? 2 : (bits & BIT_PLACED) !== 0 && free === 0 ? 1 : free);
export const heldBy = (free, u) => { const ub = BOX.u[u * BOX_WORDS + BITS]; return free === 1 ? holderOf(u) === 0 || (ub & (BIT_HOLDS | BIT_TURNS | BIT_WILLS)) !== 0 : (ub & (BIT_TURNS | BIT_WILLS)) !== 0; };

const OVER_X = P["overflow-x"].w, OVER_Y = P["overflow-y"].w;
export const scrolling = (b) => { const ink = BOX.u[b * BOX_WORDS + INKS] * INK_WORDS; return STYLES.u[ink + OVER_X] > 2 || STYLES.u[ink + OVER_Y] > 2; };



const R = new Float64Array(4), CUT4 = new Float64Array(4);
export function spans(b, root, out, moving = false, bare = false) {
  const at = b * BOX_WORDS, BF = BOX.f, BU = BOX.u, U = STYLES.u, F = STYLES.f, ink = BU[at + INKS] * INK_WORDS;
  let x0 = 0, y0 = 0, x1 = BF[at + W], y1 = BF[at + H]; if (bare > 1) { x0 = y0 = bare === 2 ? Infinity : -1e6; x1 = y1 = -x0; }
  for (let q = 0; q < 2; q++) for (let list = bare ? 0 : U[ink + SPREADS[q]], i = 0, n = list ? U[list] : 0; i < n; i++) {
    const s = list + SHADOW_HEAD + i * SHADOW_WORDS; if (U[s + 5] & 255) continue;
    const far = Math.max(0, F[s + 3]) + F[s + 2] * 1.5; x0 = Math.min(x0, F[s] - far); y0 = Math.min(y0, F[s + 1] - far); x1 = Math.max(x1, BF[at + W] + F[s] + far); y1 = Math.max(y1, BF[at + H] + F[s + 1] + far);
  }
  const n = bare === true || bare === 3 ? 0 : BU[at + WORDS_N];
  if (n !== 0) {
    let wx0 = Infinity, wy0 = Infinity, wx1 = -Infinity, wy1 = -Infinity;
    let head = 0; for (let m = SOFT[b] | 0; m !== 0; m &= m - 1) head++;
    for (let i = head, g = (BU[at + WORDS_AT] + head) * GLYPH_WORDS; i < n; i++, g += GLYPH_WORDS) {
      const c = GLYPH.u[g + G_CELL], x = GLYPH.f[g + G_X], y = GLYPH.f[g + G_Y]; let lx = 0, ly = 0, wide = 0, high = 0; if (c === 0 && bare === 2) continue;
      if (c & RULE) { wide = ((c >>> 12) & 0x3ffff) / 16; high = (c & 0xfff) / 16; } else { const per = (U[c + C_HOW] >>> 2) / 4096 || 1; lx = ((U[c + C_LEAD] & 0xffff) - 32768) / per; ly = ((U[c + C_LEAD] >>> 16) - 32768) / per; wide = (U[c + C_WIDE] & 0xffff) / per; high = (U[c + C_WIDE] >>> 16) / per; }
      wx0 = Math.min(wx0, x + lx); wy0 = Math.min(wy0, y + ly); wx1 = Math.max(wx1, x + lx + wide); wy1 = Math.max(wy1, y + ly + high);
    }
    let sx0 = 0, sy0 = 0, sx1 = 0, sy1 = 0;
    for (let list = bare ? 0 : U[ink + P["text-shadow"].w], i = 0, k = list ? U[list] : 0; i < k; i++) { const s = list + SHADOW_HEAD + i * WORD_SHADOW_WORDS, far = F[s + 2] < 0 ? -2 * F[s + 2] : F[s + 2] * 1.5, y = F[s + 2] < 0 ? 0 : F[s + 1]; sx0 = Math.min(sx0, F[s] - far); sy0 = Math.min(sy0, y - far); sx1 = Math.max(sx1, F[s] + far); sy1 = Math.max(sy1, y + far); }
    
    const dx = BF[at + SX], dy = BF[at + SY]; x0 = Math.min(x0, wx0 + sx0 - dx - 0.5); y0 = Math.min(y0, wy0 + sy0 - dy - 0.5); x1 = Math.max(x1, wx1 + sx1 - dx + 0.5); y1 = Math.max(y1, wy1 + sy1 - dy + 0.5);
  }
  
  let free = 0, skip = false;
  for (let k = b, first = true; ; first = false) {
    const o = k * BOX_WORDS, bits = BU[o + BITS], ki = BU[o + INKS] * INK_WORDS, wide = BF[o + W], high = BF[o + H];
    if ((!first || bare > 1) && !skip && (bits & (BIT_CLIPS_X | BIT_CLIPS_Y)) !== 0) {
      if (bits & BIT_CLIPS_X) { x0 = Math.max(x0, F[ki + P["border-left-width"].w]); x1 = Math.min(x1, wide - F[ki + P["border-right-width"].w]); }
      if (bits & BIT_CLIPS_Y) { y0 = Math.max(y0, F[ki + P["border-top-width"].w]); y1 = Math.min(y1, high - F[ki + P["border-bottom-width"].w]); }
    }
    if (!(x1 > x0 && y1 > y0)) return false;
    if (k === root) break;
    movedRect(k, x0, y0, x1, y1, moving, R); x0 = R[0]; y0 = R[1]; x1 = R[2]; y1 = R[3];
    const u = BU[o + UP]; if (u === 0) break;
    free = frees(free, bits); skip = free !== 0 && !heldBy(free, u); if (!skip) { free = 0; x0 -= BF[u * BOX_WORDS + SX]; x1 -= BF[u * BOX_WORDS + SX]; y0 -= BF[u * BOX_WORDS + SY]; y1 -= BF[u * BOX_WORDS + SY]; }
    k = u;
  }
  if (root === 0) { cutOf(b, CUT4); x0 = Math.max(x0, CUT4[0]); y0 = Math.max(y0, CUT4[1]); x1 = Math.min(x1, CUT4[2]); y1 = Math.min(y1, CUT4[3]); if (!(x1 > x0 && y1 > y0)) return false; }
  out[0] = x0; out[1] = y0; out[2] = x1; out[3] = y1; return true;
}


export function movedRect(b, x0, y0, x1, y1, moving, out, strict = false) {
  const o = b * BOX_WORDS, BF = BOX.f, BU = BOX.u, U = STYLES.u, F = STYLES.f, bits = BU[o + BITS], ki = BU[o + INKS] * INK_WORDS, wide = BF[o + W], high = BF[o + H];
  let px0 = 0, py0 = 0, px1 = 0, py1 = 0, n = 0;
  if (moving) for (let m = BU[o + MOVES]; m !== 0; m = U[m + M_NEXT]) {
    const how = U[m + M_HOW]; if ((how & MOVE_CUT) !== 0) continue;
    n++;
    if (strict) {
      if (n > 1 && (bits & BIT_TURNS) !== 0) return false;
      for (let i = 0, c = U[m + M_STOPS]; i < c; i++) { const s = m + M_STOP + i * M_EACH; if (F[s + 2] >= 0 && (F[s + 3] < 0 || F[s + 3] > 1 || F[s + 5] < 0 || F[s + 5] > 1)) return false; }
    }
    if ((how & MOVE_PLACED) !== 0) {
      const pw = F[m + M_PLACE + 2], ph = F[m + M_PLACE + 3];
      if (strict && !(x0 <= x1) && pw > 0 && ph > 0) { x0 = 0; y0 = 0; x1 = Math.max(wide, pw); y1 = Math.max(high, ph); }
      px0 = Math.min(px0, F[m + M_PLACE] - BF[o + X]); px1 = Math.max(px1, F[m + M_PLACE] - BF[o + X] + Math.max(0, pw - wide));
      py0 = Math.min(py0, F[m + M_PLACE + 1] - BF[o + Y]); py1 = Math.max(py1, F[m + M_PLACE + 1] - BF[o + Y] + Math.max(0, ph - high));
    }
  }
  if (bits & BIT_TURNS) {
    if (!(x0 <= x1)) { out[0] = x0; out[1] = y0; out[2] = x1; out[3] = y1; return true; }
    R[0] = R[1] = Infinity; R[2] = R[3] = -Infinity;
    if (!turned(ki, wide, high, x0, y0, x1, y1, false, strict)) return false;
    if (moving) for (let m = BU[o + MOVES]; m !== 0; m = U[m + M_NEXT]) if ((U[m + M_HOW] & MOVE_CUT) === 0) for (let i = 0, c = U[m + M_STOPS]; i < c; i++) if (!turned(U[m + M_STOP + i * M_EACH + 1] * INK_WORDS, wide, high, x0, y0, x1, y1, true, strict)) return false;
    x0 = R[0]; y0 = R[1]; x1 = R[2]; y1 = R[3];
  }
  out[0] = x0 + BF[o + X] + px0; out[1] = y0 + BF[o + Y] + py0; out[2] = x1 + BF[o + X] + px1; out[3] = y1 + BF[o + Y] + py1;
  return true;
}


function turned(o, wide, high, x0, y0, x1, y1, round, strict = false) {
  turnOf(o, wide, high);
  if (round && (T[1] !== 0 || T[2] !== 0 || STYLES.f[o + P.rotate.w] !== 0) && T[6] === 0 && T[7] === 0) {
    const ox = lengthOf(o + P["transform-origin"].w, wide), oy = lengthOf(o + P["transform-origin-y"].w, high), cx = T[0] * ox + T[2] * oy + T[4], cy = T[1] * ox + T[3] * oy + T[5];
    const far = Math.hypot(Math.max(Math.abs(x0 - ox), Math.abs(x1 - ox)), Math.max(Math.abs(y0 - oy), Math.abs(y1 - oy))) * Math.hypot(T[0], T[1], T[2], T[3]);
    if (strict && !(far < 1e9)) return false;
    R[0] = Math.min(R[0], cx - far); R[1] = Math.min(R[1], cy - far); R[2] = Math.max(R[2], cx + far); R[3] = Math.max(R[3], cy + far); return true;
  }
  for (let i = 0; i < 4; i++) {
    const px = i & 1 ? x1 : x0, py = i & 2 ? y1 : y0, d = T[6] * px + T[7] * py + T[8];
    if (strict && !(d > 0.0001)) return false;
    const far = 1 / Math.max(d, 0.0001), x = (T[0] * px + T[2] * py + T[4]) * far, y = (T[1] * px + T[3] * py + T[5]) * far;
    if (strict && !(Math.abs(x) < 1e9 && Math.abs(y) < 1e9)) return false;
    R[0] = Math.min(R[0], x); R[1] = Math.min(R[1], y); R[2] = Math.max(R[2], x); R[3] = Math.max(R[3], y);
  }
  return true;
}



const one = new Float64Array(4);
function spansIn(b, root, out, moving, bare) {
  if (!shown(b)) return;
  if (spans(b, root, one, moving, bare)) { out[0] = Math.min(out[0], one[0]); out[1] = Math.min(out[1], one[1]); out[2] = Math.max(out[2], one[2]); out[3] = Math.max(out[3], one[3]); }
  for (let c = firstIn(b); c !== 0; c = nextTo(c)) spansIn(c, root, out, moving, bare);
}
export function spansAll(b, root, out, moving = false, bare = false) { spansIn(b, root, out, moving, bare); }

export function turnsBy(b) { const o = b * BOX_WORDS; if ((BOX.u[o + BITS] & BIT_TURNS) === 0) return 1; turnOf(BOX.u[o + INKS] * INK_WORDS, BOX.f[o + W], BOX.f[o + H]); return Math.max(Math.hypot(T[0], T[1]), Math.hypot(T[2], T[3])); }
export function reach(b) { let most = 1; for (let k = b; k !== 0; k = holderOf(k)) most *= turnsBy(k); return most; }








export const MP = [0], MQ = [0], MF = [0], MO = [0], MI = [0], MG = [0], NOW = { n: 0, all: 0, own: 0, row: 0, x: 0, y: 0, w: 0, h: 0, moved: 0 };
let blent = 0, stilled = 0, stilledAt = 0;

export function stills(b, f) { stilled = b; stilledAt = f; }


export function stretch(b, clock, out) {
  const U = STYLES.u, F = STYLES.f, first = movesOf(b); let is = first === 0 ? 0 : 1, stand = 0, till = Infinity;
  for (let o = first; o !== 0; o = U[o + M_NEXT]) {
    const span = Math.max(F[o + M_LONG], 0.000001), runs = F[o + M_RUNS], how = U[o + M_HOW], count = U[o + M_STOPS], start = F[o + M_START], t = Math.fround(clock) - start;
    if (t < 0) { stand = (stand * 64 + 1) % 262139; if (start < till) till = start; continue; }
    if (runs >= 0) { if (t >= span * runs) { stand = (stand * 64 + 2) % 262139; continue; } till = Math.min(till, start + span * runs); }
    const u = t / span, run = Math.floor(u), way = how & 3, odd = (run & 1) === 1, back = way === 1 || (way === 2 && odd) || (way === 3 && !odd), part = back ? 1 - (u - run) : u - run;
    let i = 0, s = o + M_STOP; while (i + 2 < count && part >= F[s + M_EACH]) { i++; s += M_EACH; }
    const w0 = F[s], w1 = F[s + M_EACH], wide = Math.max(w1 - w0, 0.000001);
    till = Math.min(till, start + (run + (back ? 1 - w0 : w1)) * span);
    if ((how & MOVE_PLACED) === 0 && U[s + 1] === U[s + M_EACH + 1]) { stand = (stand * 64 + 3 + i) % 262139; continue; }
    if (is !== 1) { is = 0; continue; }
    is = 2; out[1] = Math.min(1, Math.max(0, (part - w0) / wide)); out[2] = (back ? -1 : 1) / (span * wide);
    let turned = i > 0 && U[s + M_EACH + 1] === U[s - M_EACH + 1];
    for (let k = 0; k < 4; k++) { out[3 + k] = F[s + 2 + k]; turned &&= Math.abs(F[s + 2 + k] + F[s - M_EACH + 2 + ((k + 2) & 3)] - 1) < 1e-6; }
    out[7] = o * 64 + i + turned / 2;
  }
  out[0] = till; out[7] += stand * 2 ** 32;
  return is;
}
const idle = (kind, i) => (kind === TURN.scale ? (i < 2 ? 1 : 0) : kind === TURN.matrix ? (i === 0 || i === 3 ? 1 : 0) : 0);
const REACH = new Uint16Array(INK_WORDS), NUMBERS = Object.values(P).flatMap((p) => (p.where !== 1 || (("NCLT".includes(p.how) || /^(vis|box-s|text-s|fil)/.test(p.name)) && REACH.fill(p.reach, p.w, p.w + p.wide), !"LN".includes(p.how)) ? [] : p.wide === 2 ? [p.w, p.w + 1] : [p.w]));
export function nows(b, clock, bare) {
  const at = b * BOX_WORDS, BF = BOX.f, BU = BOX.u, U = STYLES.u, F = STYLES.f, own = BU[at + INKS] * INK_WORDS, hx = BF[at + X], hy = BF[at + Y], hw = BF[at + W], hh = BF[at + H];
  let x = 0, y = 0, wide = 0, high = 0, n = 0, all = 0, moved = 0;
  for (let o = BU[at + MOVES]; o !== 0; o = U[o + M_NEXT]) {
    const span = F[o + M_LONG], runs = F[o + M_RUNS], how = U[o + M_HOW], count = U[o + M_STOPS], t = Math.fround(clock) - F[o + M_START]; if ((how & MOVE_CUT) !== 0) continue;
    let on = true, run = 0, part = 0, goes = false;
    if (t < 0) on = (how & 8) !== 0;
    else if (runs >= 0 && t >= span * runs) { on = (how & 4) !== 0; const all = Math.floor(runs), full = all === runs && runs > 0; run = full ? all - 1 : all; part = full ? 1 : runs - all; }
    else { const u = t / Math.max(span, 0.000001); run = Math.floor(u); part = u - run; goes = true; }
    const way = how & 3, odd = (run & 1) === 1;
    if (way === 1 || (way === 2 && odd) || (way === 3 && !odd)) part = 1 - part;
    const c = o + M_STOP; let i = 0, s = c; while (i + 2 < count && part >= F[s + M_EACH]) { i++; s += M_EACH; }
    const w0 = F[s], w1 = F[s + M_EACH], f = goes && b === stilled ? stilledAt : boxes_ease(Math.min(1, Math.max(0, (part - w0) / Math.max(w1 - w0, 0.000001))), F[s + 2], F[s + 3], F[s + 4], F[s + 5]);
    if (bare === 2 && F[c - 2] !== (F[c - 2] = on ? 2 * i + (f < 0.5 ? 1 : 2) : 0)) moved = -1;
    if (!on) continue;
    const went = bare === 2 && F[c - 1] !== (F[c - 1] = Math.fround(f));
    if (how & MOVE_PLACED) { if (went) moved = -1; x += (F[o + M_PLACE] - hx) * (1 - f); y += (F[o + M_PLACE + 1] - hy) * (1 - f); wide += (F[o + M_PLACE + 2] - hw) * (1 - f); high += (F[o + M_PLACE + 3] - hh) * (1 - f); }
    if (count > 1) { const p = U[s + 1] * INK_WORDS, q = U[s + M_EACH + 1] * INK_WORDS; MO[all] = o; MI[all] = i; MG[all] = f; all++; if (p !== own || q !== own) { MP[n] = p; MQ[n] = q; MF[n] = f; n++; } if (went) for (let k = 0; k < INK_WORDS; k++) if (U[p + k] !== U[q + k]) moved |= REACH[k]; }
  }
  NOW.n = n; NOW.all = all; NOW.own = NOW.row = own; NOW.x = x; NOW.y = y; NOW.w = wide; NOW.h = high; NOW.moved = moved;
  if (n === 0 || bare) return;
  const row = (NOW.row = blent), p = MP[0], q = MQ[0], f = MF[0];
  for (const i of NUMBERS) { const v = F[own + i], a = F[p + i]; let sum = v + (a + (F[q + i] - a) * f - v); for (let k = 1; k < n; k++) sum += F[MP[k] + i] + (F[MQ[k] + i] - F[MP[k] + i]) * MF[k] - v; F[row + i] = sum; }
  for (let slot = 0; slot < TURNS; slot++) {
    const w = P.transform.w + slot * TURN_WORDS, k0 = U[own + w]; let kind = k0, from = own, to = own, far = 0, mode = 0;
    for (let k = 0; k < n; k++) {
      const kp = U[MP[k] + w], kq = U[MQ[k] + w]; let same = kp === k0 && kq === k0;
      for (let j = 1; same && j < TURN_WORDS; j++) if (F[MP[k] + w + j] !== F[own + w + j] || F[MQ[k] + w + j] !== F[own + w + j]) same = false;
      if (same) continue;
      from = MP[k]; to = MQ[k]; far = MF[k];
      if (kp === kq) { kind = kp; mode = 0; } else if (kp === 0) { kind = kq; mode = 1; } else if (kq === 0) { kind = kp; mode = 2; } else if (far < 0.5) { kind = kp; mode = 3; } else { kind = kq; mode = 4; }
    }
    if (mode > 2 && !deeps(from, slot) && !deeps(to, slot)) { mixes(row, Math.min(slot, TURNS - 2), from, to, far, hw + wide, hh + high); return; }
    U[row + w] = kind;
    for (let j = 1; j < TURN_WORDS; j++) { const p = mode === 1 ? idle(kind, j - 1) : mode === 4 ? F[to + w + j] : F[from + w + j], q = mode === 2 ? idle(kind, j - 1) : mode === 3 ? F[from + w + j] : F[to + w + j]; F[row + w + j] = p + (q - p) * far; }
  }
}



export function liesAt(b, clock, out) {
  const at = b * BOX_WORDS, BF = BOX.f, flat = (BOX.u[at + BITS] & BIT_TURNS) === 0; nows(b, clock, flat);
  out[0] = BF[at + X] + NOW.x; out[1] = BF[at + Y] + NOW.y; out[2] = BF[at + W] + NOW.w; out[3] = BF[at + H] + NOW.h;
  if (flat) { out[4] = 1; out[5] = 0; out[6] = 0; out[7] = 1; out[8] = 0; out[9] = 0; out[10] = 0; out[11] = 0; out[12] = 1; return; }
  turnOf(NOW.row, out[2], out[3]);
  for (let i = 0; i < 9; i++) out[4 + i] = T[i];
}

;$run.rule=2;$module("boxes/paints.mjs",$m,{});
