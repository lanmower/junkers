import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./point.mjs";$run.rule=3;



import { BOX, ROW, ROW_WORDS, SCW, SCH, OF, writes, hung, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { BOX_WORDS, X, Y, W, H, UP, INKS, MOVES, BITS, SX, SY, WORDS_N, INK_WORDS, INK_PARTS, P, BIT_TURNS, BIT_CLIPS_X, BIT_CLIPS_Y, BIT_HIDDEN, BIT_CUTS, BIT_SHAPED } from "./form.mjs";
import { INKS as INK } from "./styles.mjs";
import { STATE, states, handed, FLAGS, ENDED, STATED, MADE, KIND, HOVERS, SCROLLS, TYPES, within, rootOf } from "./hangs.mjs";
import { liesAt, reversed, movesOf, movedRect, cutOf, spans, frees, heldBy, inShape, shown, scrolling } from "./paints.mjs";

const EVENTS = P["pointer-events"].w, OX = P["overflow-x"].w, OY = P["overflow-y"].w, TOUCH = P["touch-action"].w;
const BT = P["border-top-width"].w, BR = P["border-right-width"].w, BB = P["border-bottom-width"].w, BL = P["border-left-width"].w;

export const HIT = new Float64Array(2), PT = new Float64Array(3);


export const clock = { now: 0, busy: 0 };
const L = new Float64Array(13), odd = (o) => (BOX.u[o + BITS] & BIT_TURNS) !== 0 || (BOX.u[o + MOVES] !== 0 && movesOf(o / BOX_WORDS) !== 0);


let PX = 0, PY = 0, PW = 0, PH = 0;
function outOf(k, x, y) {
  const o = k * BOX_WORDS; if (!odd(o)) { PX = x + BOX.f[o + X]; PY = y + BOX.f[o + Y]; return; }
  liesAt(k, clock.now, L); laid(x, y);
}

function laid(x, y) { const d = L[10] * x + L[11] * y + L[12]; PX = L[0] + (L[4] * x + L[6] * y + L[8]) / d; PY = L[1] + (L[5] * x + L[7] * y + L[9]) / d; }
function into(k, x, y) {
  const o = k * BOX_WORDS; if (!odd(o)) { PX = x - BOX.f[o + X]; PY = y - BOX.f[o + Y]; PW = BOX.f[o + W]; PH = BOX.f[o + H]; return true; }
  liesAt(k, clock.now, L); const u = x - L[0], v = y - L[1], a = L[4] - u * L[10], b = L[6] - u * L[11], c = L[5] - v * L[10], e = L[7] - v * L[11], det = a * e - b * c; if (det === 0) return false;
  const r = u * L[12] - L[8], t = v * L[12] - L[9]; PX = (e * r - b * t) / det; PY = (a * t - c * r) / det; PW = L[2]; PH = L[3]; return true;
}








let REACH = new Float32Array(4 * 256), RUNR = new Float32Array(4 * 256), RUN = new Int32Array(2 * 256), KNOWN = new Uint8Array(256), MET = new Float64Array(2 * 256);
function room(b) {
  if (b < KNOWN.length) return;
  const n = Math.max(2 * KNOWN.length, b + 1), r = new Float32Array(4 * n), rr = new Float32Array(4 * n), ru = new Int32Array(2 * n), k = new Uint8Array(n), m = new Float64Array(2 * n);
  r.set(REACH); rr.set(RUNR); ru.set(RUN); k.set(KNOWN); m.set(MET); REACH = r; RUNR = rr; RUN = ru; KNOWN = k; MET = m;
}
hung.at = (u) => { stale.n++; if (u < KNOWN.length) KNOWN[u] &= ~4; };
export function unbounds(b) {
  for (let k = b; k !== 0; k = holderOf(k)) {
    const was = k < KNOWN.length ? KNOWN[k] : 0, u = holderOf(k);
    if (k !== b && (was & 1) === 0) break;
    if (k < KNOWN.length) KNOWN[k] = was & ~1;
    if (u !== 0 && u < KNOWN.length && (KNOWN[u] & 4) !== 0) KNOWN[RUN[2 * k]] &= ~2;
  }
}

function cut(b) {
  const first = firstIn(b); room(b); if ((KNOWN[b] & 4) !== 0 || first === 0) return first;
  let n = 0, head = 0, left = 0; for (let k = first; k !== 0; k = nextTo(k)) n++;
  const len = Math.ceil(Math.sqrt(n));
  for (let k = first; k !== 0; k = nextTo(k)) {
    room(k); if (left === 0) { if (head !== 0) RUN[2 * head + 1] = k; head = k; left = len; KNOWN[k] &= ~2; RUN[2 * k + 1] = 0; }
    RUN[2 * k] = head; left--;
  }
  KNOWN[b] |= 4; return first;
}

function ran(a) {
  const q = 4 * a; if ((KNOWN[a] & 2) !== 0) return q;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, seek = 0;
  for (let k = a, e = RUN[2 * a + 1]; k !== e; k = nextTo(k)) {
    if ((KNOWN[k] & 1) === 0) bound(k);
    seek |= KNOWN[k] & 24; const p = 4 * k; if (REACH[p] < x0) x0 = REACH[p]; if (REACH[p + 1] < y0) y0 = REACH[p + 1]; if (REACH[p + 2] > x1) x1 = REACH[p + 2]; if (REACH[p + 3] > y1) y1 = REACH[p + 3];
  }
  RUNR[q] = x0; RUNR[q + 1] = y0; RUNR[q + 2] = x1; RUNR[q + 3] = y1; KNOWN[a] = (KNOWN[a] & ~96) | (seek << 2) | 2; return q;
}
const M_OUT = new Float64Array(4);
function bound(b) {
  room(b);
  
  if (!shown(b)) { const q = 4 * b; REACH[q] = REACH[q + 1] = Infinity; REACH[q + 2] = REACH[q + 3] = -Infinity; KNOWN[b] = (KNOWN[b] & ~152) | 1; return; }
  const o = b * BOX_WORDS, bits = BOX.u[o + BITS]; let x0 = 0, y0 = 0, x1 = BOX.f[o + W], y1 = BOX.f[o + H];
  
  if (!(x1 > 0 && y1 > 0)) { x0 = y0 = Infinity; x1 = y1 = -Infinity; }
  const clips = bits & (BIT_CLIPS_X | BIT_CLIPS_Y); let seek = 0;
  for (let a = cut(b); a !== 0; a = RUN[2 * a + 1]) {
    const q = (KNOWN[a] & 2) !== 0 ? 4 * a : ran(a); seek |= KNOWN[a]; if (clips === (BIT_CLIPS_X | BIT_CLIPS_Y)) continue;
    if (RUNR[q] < x0) x0 = RUNR[q]; if (RUNR[q + 1] < y0) y0 = RUNR[q + 1]; if (RUNR[q + 2] > x1) x1 = RUNR[q + 2]; if (RUNR[q + 3] > y1) y1 = RUNR[q + 3];
  }
  
  
  const q = 4 * b, free = frees(0, bits), d1 = (seek & 32) !== 0 && !heldBy(1, b), d2 = (seek & 64) !== 0 && !heldBy(2, b), leaks = clips !== 0 && (d1 || d2);
  KNOWN[b] = (KNOWN[b] & ~152) | (free === 1 || d1 ? 8 : 0) | (free === 2 || d2 ? 16 : 0) | (leaks ? 128 : 0);
  if (leaks) { REACH[q] = REACH[q + 1] = -Infinity; REACH[q + 2] = REACH[q + 3] = Infinity; KNOWN[b] |= 1; return; }
  const moving = BOX.u[o + MOVES] !== 0 && movesOf(b) !== 0;
  if (moving || (bits & BIT_TURNS && x0 <= x1)) {
    if (movedRect(b, x0, y0, x1, y1, moving, M_OUT, true)) { REACH[q] = M_OUT[0]; REACH[q + 1] = M_OUT[1]; REACH[q + 2] = M_OUT[2]; REACH[q + 3] = M_OUT[3]; }
    else { REACH[q] = REACH[q + 1] = -Infinity; REACH[q + 2] = REACH[q + 3] = Infinity; }
    KNOWN[b] |= 1; return;
  }
  const x = BOX.f[o + X], y = BOX.f[o + Y]; REACH[q] = x0 + x; REACH[q + 1] = y0 + y; REACH[q + 2] = x1 + x; REACH[q + 3] = y1 + y; KNOWN[b] |= 1;
}







let rankOf = null, seen = 0, best = 0, bestRank = -1, bestX = 0, bestY = 0, walk = 0, from = 0;
export const draws = (o, ink) => INK.u[ink + INK_PARTS] !== 0 || BOX.u[o + WORDS_N] !== 0;
export const sight = { on: false };
export const ranked = (of) => { rankOf = of; };



const cutAway = (b, x, y) => { cutOf(b, CUT); return x < CUT[0] || y < CUT[1] || x >= CUT[2] || y >= CUT[3]; };
function seeks(b, x, y, w, h, dead, freed, leak) {
  const o = b * BOX_WORDS, bits = BOX.u[o + BITS], rank = rankOf !== null ? rankOf(b) : seen++; let inside = !dead && x >= 0 && y >= 0 && x < w && y < h;
  
  if (FLAGS[b] & ENDED || !shown(b)) return;
  if (INK.u[BOX.u[o + INKS] * INK_WORDS + P["backface-visibility"].w] && reversed(b, clock.now)) return;
  
  if ((bits & BIT_CUTS) !== 0 && cutAway(b, askX, askY)) return;
  
  if (bits & BIT_SHAPED) { const s = INK.u[BOX.u[o + INKS] * INK_WORDS + P["clip-path"].w]; if (s !== 0 && !inShape(s, w, h, x, y)) return; }
  
  if (!inside && !dead && bits & (BIT_CLIPS_X | BIT_CLIPS_Y) && ((bits & BIT_CLIPS_X && (x < 0 || x >= w)) || (bits & BIT_CLIPS_Y && (y < 0 || y >= h)))) { if ((KNOWN[b] & 128) === 0) return; dead = true; }
  if (inside && freed && !(spans(b, askRoot, CUT, false, true) && askX >= CUT[0] && askY >= CUT[1] && askX < CUT[2] && askY < CUT[3])) inside = false;
  if (inside && rank > bestRank && !(bits & BIT_HIDDEN) && BOX.u[o + INKS] !== 0 && INK.u[BOX.u[o + INKS] * INK_WORDS + EVENTS] === 0) {
    MET[2 * b] = walk; MET[2 * b + 1] = rank;
    if ((!sight.on && draws(o, BOX.u[o + INKS] * INK_WORDS)) || KIND[b] !== 0 || (FLAGS[b] & STATED) !== 0 || scrolling(b)) { best = b; bestRank = rank; bestX = x; bestY = y; if ((FLAGS[b] & MADE) !== 0) { best = BOX.u[o + UP]; bestX += BOX.f[o + X]; bestY += BOX.f[o + Y]; } }
  }
  const px = x + BOX.f[o + SX], py = y + BOX.f[o + SY];
  if (leak !== 0 || (KNOWN[b] & 128) !== 0) leak = (leak | (KNOWN[b] >> 7) * 3) & ((heldBy(1, b) ? 0 : 1) | (heldBy(2, b) ? 0 : 2));
  for (let a = cut(b); a !== 0; a = RUN[2 * a + 1]) {
    const r = (KNOWN[a] & 2) !== 0 ? 4 * a : ran(a); if (((KNOWN[a] >> 5) & leak) === 0 && (dead || px < RUNR[r] || py < RUNR[r + 1] || px >= RUNR[r + 2] || py >= RUNR[r + 3])) continue;
    for (let k = a, e = RUN[2 * a + 1]; k !== e; k = nextTo(k)) {
      const q = 4 * k;
      if (leak !== 0 && (frees(0, BOX.u[k * BOX_WORDS + BITS]) & leak) !== 0) { if (spot(k, askX, askY)) seeks(k, HIT[0], HIT[1], PW, PH, false, true, 0); continue; }
      if (((KNOWN[k] >> 3) & leak) === 0 && (dead || px < REACH[q] || py < REACH[q + 1] || px >= REACH[q + 2] || py >= REACH[q + 3])) continue;
      if (!into(k, px, py)) continue;
      seeks(k, PX, PY, PW, PH, dead, freed, leak);
    }
  }
}
const CUT = new Float64Array(4); let askX = 0, askY = 0, askRoot = 0;
function meets(root, x, y) { room(root); walk++; best = 0; bestRank = -1; seen = 0; askX = x; askY = y; askRoot = root; seeks(root, x, y, BOX.f[root * BOX_WORDS + W], BOX.f[root * BOX_WORDS + H], false, false, 0); HIT[0] = bestX; HIT[1] = bestY; return best; }


export const stale = { n: 0 };



export const screen = { main: 0, fronts: [], backs: [] };
const onScreen = (root) => root === screen.main || screen.fronts.includes(root) || screen.backs.includes(root);
function meetsAll(x, y) {
  for (let i = 0; i < screen.fronts.length; i++) { const f = screen.fronts[i]; if (cutAway(f, x, y)) continue; const hit = meets(f, x, y); if (hit !== 0) return hit; }
  const hit = meets(screen.main, x, y); if (hit !== 0) return hit;
  for (let i = 0; i < screen.backs.length; i++) { const f = screen.backs[i]; if (cutAway(f, x, y)) continue; const back = meets(f, x, y); if (back !== 0) return back; }
  return 0;
}


let shelfAt = -1, shelfL, shelfR, shelfY, shelfH, foot;
export function shelf(left, right, top, h) {
  if (shelfAt === stale.n && shelfL === left && shelfR === right && shelfY === top && shelfH === h) return foot;
  shelfAt = stale.n; shelfL = left; shelfR = right; shelfY = top; shelfH = h; foot = 0;
  for (let i = -1; i < screen.fronts.length; i++) {
    const root = i < 0 ? screen.main : screen.fronts[i];
    if (!root) continue;
    for (let a = cut(root); a; a = RUN[2*a + 1]) {
      const q = ran(a);
      if (RUNR[q] >= right || RUNR[q+2] <= left || RUNR[q+3] <= top) continue;
      for (let b = a, end = RUN[2*a + 1]; b !== end; b = nextTo(b)) {
        const k = 4*b;
        if (REACH[k] < right && REACH[k+2] > left && REACH[k+3] > top) footOf(b);
      }
    }
  }
  return foot;
}
function footOf(b) {
  const o = b * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS;
  if ((FLAGS[b] & ENDED) || !shown(b) || (ink && INK.f[ink + P.opacity.w] === 0)) return;
  if ((OF[b]?.press || BOX.u[o + WORDS_N]) && !(BOX.u[o + BITS] & BIT_HIDDEN) &&
    spans(b, 0, CUT, false, true) && CUT[0] < shelfR && CUT[2] > shelfL && CUT[1] >= shelfY && CUT[1] < shelfH)
    foot = Math.max(foot, shelfH - CUT[1]);
  for (let k = firstIn(b); k; k = nextTo(k)) footOf(k);
}
let mRoot = -1, mX = 0, mY = 0, mN = -1, mOn = false, mHit = 0, mHX = 0, mHY = 0, mT = -1;
export function under(root, x, y) {const $r=$run.rule,$t=$run.thing;try{
  if (root === mRoot && x === mX && y === mY && mN === stale.n && mOn === sight.on) { HIT[0] = mHX; HIT[1] = mHY; return mHit; }
  from = walk + 1; $run.rule=2;const hit = root === screen.main && root !== 0 ? meetsAll(x, y) : meets(root, x, y); mT = clock.now; mRoot = root; mX = x; mY = y; mN = stale.n; mOn = sight.on; mHit = hit; mHX = HIT[0]; mHY = HIT[1]; return hit;
}finally{$run.rule=$r;$run.thing=$t}}

export function glassOf(b, x, y) {
  for (let k = b, free = 0; k !== 0; ) {
    const u = holderOf(k); if (u === 0) break;
    outOf(k, x, y); x = PX; y = PY; free = frees(free, BOX.u[k * BOX_WORDS + BITS]);
    if (free === 0 || heldBy(free, u)) { free = 0; x -= BOX.f[u * BOX_WORDS + SX]; y -= BOX.f[u * BOX_WORDS + SY]; }
    k = u;
  }
  HIT[0] = x; HIT[1] = y;
}

const CHAIN = [];
export function spot(b, x, y) {
  CHAIN.length = 0;
  for (let k = b, free = 0; k !== 0; ) { const u = holderOf(k); free = frees(free, BOX.u[k * BOX_WORDS + BITS]); const slid = u !== 0 && (free === 0 || heldBy(free, u)); if (slid) free = 0; CHAIN.push(k, slid ? 1 : 0); k = u; }
  for (let i = CHAIN.length - 4; i >= 0; i -= 2) {
    const k = CHAIN[i], h = CHAIN[i + 2] * BOX_WORDS, s = CHAIN[i + 1]; if (!into(k, x + s * BOX.f[h + SX], y + s * BOX.f[h + SY])) return false; x = PX; y = PY;
  }
  HIT[0] = x; HIT[1] = y; return true;
}







export const SAYS = [], HOVER = 2, SCROLL = 4, UNHOVER = 5, TYPE = 6, DRAG = 7, STILL = 8, HAD = 9;
const says = (b, what, m, n) => { SAYS.push(b, what, m, n); };







let raised = false;
let hot = [], cold = [], hotBox = 0, hovered = 0;

const others = new Int32Array(16);
const N = 16, held = new Int32Array(N), pans = new Uint8Array(N), taps = new Int32Array(N), tapX = new Float64Array(N), tapY = new Float64Array(N), startY = new Float64Array(N), startX = new Float64Array(N), lastX = new Float64Array(N), lastY = new Float64Array(N), drags = new Int32Array(N), slid = new Uint8Array(N), chose = new Int32Array(N), since = new Float64Array(N);


const agoX = new Float64Array(N), agoY = new Float64Array(N), agoT = new Float64Array(N), prevX = new Float64Array(N), prevY = new Float64Array(N), prevT = new Float64Array(N);
const up = (b) => holderOf(b);


const SELECT = P["user-select"].w;
export function selects(b) {
  if (BOX.u[b * BOX_WORDS + WORDS_N] === 0) return 0;
  let is = 0; for (let k = b; k !== 0; k = up(k)) { if (is === 0) is = INK.u[BOX.u[k * BOX_WORDS + INKS] * INK_WORDS + SELECT]; if (is === 1 || OF[k]?.press !== undefined) return 0; }
  return is;
}
const lettered = (k) => (KIND[k] & TYPES) !== 0 || selects(k) !== 0;




const SLOP = 8, FLING = 50, GLIDE = 0.998, SPAN = 0.1, STAY = 0.5;
let coast = 0, coastX = 0, coastY = 0, coastT = 0;


let PANS = 3;
function scroller(b, dx, dy, finger) {
  PANS = 3;
  for (let k = b; k !== 0; k = up(k)) {
    const i = BOX.u[k * BOX_WORDS + INKS] * INK_WORDS, ox = INK.u[i + OX], oy = INK.u[i + OY];
    
    if (finger) { const ta = INK.u[i + TOUCH]; if (ta === 1) return 0; if (ta === 3) PANS &= 1; else if (ta === 4) PANS &= 2; }
    if (dy !== 0 && PANS & 2 && oy >= 3 && far(k, 1) > 0) return k; if (dx !== 0 && PANS & 1 && ox >= 3 && far(k, 0) > 0) return k;
  }
  return 0;
}

export function far(b, y) {
  const o = b * BOX_WORDS, i = BOX.u[o + INKS] * INK_WORDS, F = INK.f;
  if ((KIND[b] & SCROLLS) === 0 && !scrolling(b) && ((KIND[b] & TYPES) === 0 || (BOX.u[o + BITS] & (y ? BIT_CLIPS_Y : BIT_CLIPS_X)) === 0)) return 0;
  return y ? Math.max(0, ROW.i[b * ROW_WORDS + SCH] / 64 - (BOX.f[o + H] - F[i + BT] - F[i + BB])) : Math.max(0, ROW.i[b * ROW_WORDS + SCW] / 64 - (BOX.f[o + W] - F[i + BL] - F[i + BR]));
}

export function scrolls(b, x, y) {
  const o = b * BOX_WORDS, mx = far(b, 0), my = far(b, 1); x = x !== x ? 0 : Math.max(0, Math.min(mx, x)); y = y !== y ? 0 : Math.max(0, Math.min(my, y));
  if (BOX.f[o + SX] === x && BOX.f[o + SY] === y) return false;
  BOX.f[o + SX] = x; BOX.f[o + SY] = y; writes(b, 0); stale.n++; says(b, SCROLL, x, y); return true;
}

export const handOn = (b) => (handed(b) ? STATE[b] : 0);
const tints = (b, bit, on) => { const s = STATE[b] ?? 0, to = on ? s | bit : s & ~bit; if (to !== s) states(b, to);
  
  const t = OF[b], is = handOn(b); if (t !== undefined && (t["boxes/hand"]?.on ?? 0) !== is) says(b, HAD, 0, 0); };

const theirs = new Set(); let wasX = 0, wasY = 0;
export const hadBy = (b, on) => { if (handOn(b) === on) return; states(b, on); theirs.add(b); };

const onFirst = (h) => (rootOf(h) === PT[0] || (onScreen(PT[0]) && onScreen(rootOf(h)))) && spot(h, PT[1], PT[2]);
const overAt = (h, x, y) => { const o = h * BOX_WORDS, w = BOX.f[o + W], tall = BOX.f[o + H]; says(h, HOVER, w > 0 ? x / w : 0, tall > 0 ? 1 - y / tall : 0); };




export function points(root, xs, ys, down, lands, lifts, wheelX, wheelY, touch, now, ray, veil, lost) {const $r=$run.rule,$t=$run.thing;try{
  SAYS.length = 0;
  
  if (theirs.size !== 0 && (down !== 0 || (xs[0] === xs[0] && (xs[0] !== wasX || ys[0] !== wasY)))) { for (const b of theirs) { tints(b, 1, false); tints(b, 2, false); } theirs.clear(); } wasX = xs[0]; wasY = ys[0];
  raised = touch && (down & 1) === 0; const away = (veil & 1) === 1 || raised; $run.rule=2;let over = away ? 0 : under(root, xs[0], ys[0]);
  PT[0] = root; PT[1] = xs[0]; PT[2] = ys[0];
  if (over === 0 && ray !== null && !away) over = ray();
  const hx = HIT[0], hy = HIT[1];;$run.rule=$r;
  { const was = hot; hot = cold; cold = was; hot.length = 0; for (let k = over; k !== 0 && up(k) !== 0; k = up(k)) hot.push(k); $run.rule=2;for (const k of was) if (!hot.includes(k)) tints(k, 1, false); for (const k of hot) tints(k, 1, true); hotBox = over;;$run.rule=$r; }
  
  {
    let h = 0; for (let k = held[0] > 0 && KIND[held[0]] & HOVERS ? held[0] : over; k !== 0 && up(k) !== 0 && h === 0; k = up(k)) if (KIND[k] & HOVERS) h = k;
    if (h !== hovered && hovered !== 0) says(hovered, UNHOVER, 0, 0);
    if (h !== 0) {
      if (over === h) overAt(h, hx, hy); else if (!away && onFirst(h)) overAt(h, HIT[0], HIT[1]); else if (h !== hovered) says(h, HOVER, NaN, NaN);
    }
    hovered = h;
  }
  
  if ((down | lands | lifts) !== 0) {for (let p = 0; p < N; p++) {$run.rule=$r;
    const bit = 1 << p;
    if (lands & bit) {
      $run.rule=2;const b = p === 0 ? over : (veil & bit) !== 0 ? 0 : under(root, xs[p], ys[p]), bx = p === 0 ? hx : HIT[0], by = p === 0 ? hy : HIT[1], px = p === 0 ? PT[1] : xs[p], py = p === 0 ? PT[2] : ys[p];
      held[p] = b; begins(p, xs[p], ys[p]); lastX[p] = agoX[p] = prevX[p] = xs[p]; lastY[p] = agoY[p] = prevY[p] = ys[p]; agoT[p] = prevT[p] = now; drags[p] = 0; coast = 0;
      for (let k = b; k !== 0 && up(k) !== 0; k = up(k)) tints(k, 2, true);
      if (touch && b !== 0) { drags[p] = scroller(b, 1, 1, true); pans[p] = PANS; }
      let ty = 0, tx = 0, tyy = 0; for (let k = b; k !== 0 && up(k) !== 0 && ty === 0; k = up(k)) if (KIND[k] & TYPES) ty = k; if (ty === 0 && b !== 0 && selects(b) !== 0) ty = b;
      if (ty === b && ty !== 0) { tx = bx; tyy = by; } else if (ty !== 0 && spot(ty, px, py)) { tx = HIT[0]; tyy = HIT[1]; } else ty = 0;
      taps[p] = 0; if (ty !== 0 && drags[p] !== 0) { taps[p] = ty; tapX[p] = tx; tapY[p] = tyy; } else says(ty, TYPE, tx, tyy);
      chose[p] = ty; since[p] = touch || p !== 0 ? now : NaN;;$run.rule=$r;
    }
    if (down & bit && chose[p] !== 0 && !(lands & bit)) {
      const k = chose[p], waits = since[p] === since[p];
      if (FLAGS[k] & ENDED || !lettered(k) || (waits && Math.hypot(xs[p] - startX[p], ys[p] - startY[p]) > SLOP)) chose[p] = 0;
      else if (waits ? now - since[p] >= STAY : xs[p] !== lastX[p] || ys[p] !== lastY[p]) {
        const at = p === 0 ? PT[0] : root;
        if ((rootOf(k) === at || (onScreen(at) && onScreen(rootOf(k)))) && spot(k, p === 0 ? PT[1] : xs[p], p === 0 ? PT[2] : ys[p])) says(k, waits ? STILL : DRAG, HIT[0], HIT[1]);
        
        since[p] = NaN; taps[p] = drags[p] = 0; lastX[p] = xs[p]; lastY[p] = ys[p];
      }
    }
    $run.rule=2;if (down & bit && drags[p] !== 0 && !(lands & bit)) {
      const dx = xs[p] - lastX[p], dy = ys[p] - lastY[p];
      if (!slid[p] && Math.hypot(xs[p] - startX[p], ys[p] - startY[p]) > SLOP) { slid[p] = 1; for (let k = held[p]; k !== 0 && up(k) !== 0; k = up(k)) tints(k, 2, false); }
      if (slid[p]) { const s = drags[p] * BOX_WORDS; scrolls(drags[p], pans[p] & 1 ? BOX.f[s + SX] - dx : BOX.f[s + SX], pans[p] & 2 ? BOX.f[s + SY] - dy : BOX.f[s + SY]); }
      if (now - prevT[p] > 0) { if (now - agoT[p] > SPAN) { agoX[p] = prevX[p]; agoY[p] = prevY[p]; agoT[p] = prevT[p]; } prevX[p] = xs[p]; prevY[p] = ys[p]; prevT[p] = now; }
      lastX[p] = xs[p]; lastY[p] = ys[p];
    }
    if (p !== 0 && down & bit) {
      let h = others[p]; if (lands & bit) for (let k = held[p]; k !== 0 && up(k) !== 0 && h === 0; k = up(k)) if (KIND[k] & HOVERS) h = k;
      if (h !== 0 && (FLAGS[h] & ENDED || !(KIND[h] & HOVERS))) h = others[p] = 0;
      if (h !== 0 && h !== hovered && onScreen(rootOf(h)) && spot(h, xs[p], ys[p])) { others[p] = h; overAt(h, HIT[0], HIT[1]); }
    };$run.rule=$r;
    if (lifts & bit) {
      if (taps[p] !== 0) { if (!(lost & bit) && !slidNow(p, xs[p], ys[p]) && !(FLAGS[taps[p]] & ENDED) && lettered(taps[p])) says(taps[p], TYPE, tapX[p], tapY[p]); taps[p] = 0; }
      if (others[p] !== 0) { if (others[p] !== hovered && !(FLAGS[others[p]] & ENDED)) says(others[p], UNHOVER, 0, 0); others[p] = 0; }
      $run.rule=2;for (let k = held[p]; k !== 0 && up(k) !== 0; k = up(k)) tints(k, 2, false);
      if (slid[p] && !(lost & bit) && now > agoT[p]) { const vx = (agoX[p] - lastX[p]) / (now - agoT[p]), vy = (agoY[p] - lastY[p]) / (now - agoT[p]); if (Math.hypot(vx, vy) >= FLING) { coast = drags[p]; coastX = pans[p] & 1 ? vx : 0; coastY = pans[p] & 2 ? vy : 0; coastT = now; } }
      held[p] = drags[p] = chose[p] = 0;;$run.rule=$r;
    }
  };$run.rule=$r;}
  $run.rule=2;if ((wheelX !== 0 || wheelY !== 0) && over !== 0) { const b = scroller(over, wheelX, wheelY, false); if (b !== 0) { const s = b * BOX_WORDS; coast = 0; scrolls(b, BOX.f[s + SX] + wheelX, BOX.f[s + SY] + wheelY); } }
  clock.busy = chose[0] | drags[0];;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

export const hovers = (b) => { let by = b === hovered && !raised ? 1 : 0; for (let p = 1; p < N; p++) if (others[p] === b) by |= 1 << p; return by; };
export function hoversOn(b, p, xs, ys) { if (p === 0 ? onFirst(b) : spot(b, xs[p], ys[p])) overAt(b, HIT[0], HIT[1]); else says(b, HOVER, NaN, NaN); }

export function coasts(now) {
  if (coast === 0) return false;
  if (FLAGS[coast] & ENDED || OF[coast] === undefined) { coast = 0; return false; }
  const dt = now - coastT, s = coast * BOX_WORDS; coastT = now; SAYS.length = 0;
  if (dt > 0) { const moved = scrolls(coast, BOX.f[s + SX] + coastX * dt, BOX.f[s + SY] + coastY * dt), k = GLIDE ** (dt * 1000); coastX *= k; coastY *= k; if (!moved || Math.hypot(coastX, coastY) < FLING) coast = 0; }
  return coast !== 0;
}

export const overBox = () => hotBox;

const slides = (b) => scroller(b, 1, 1, true) !== 0, begins = (p, x, y) => { startX[p] = x; startY[p] = y; slid[p] = 0; };
export const landsOn = (b, p, x, y) => { if (held[p] === 0) begins(p, x, y); return slides(b); }, slidNow = (p, x, y) => slid[p] === 1 || Math.hypot(x - startX[p], y - startY[p]) > SLOP, rolls = (b, y) => scroller(b, 0, y, false) !== 0;
export function actOf(b, finger) { if (b === 0) return 0; for (let k = b; k !== 0 && up(k) !== 0; k = up(k)) if (KIND[k] & TYPES) return 2; return finger && slides(b) ? 2 : 1; }



export const front = (root, b, x, y) => {const $r=$run.rule,$t=$run.thing;try{ if (mT !== clock.now) mN = -1; $run.rule=2;const hit = under(root, x, y); return (hit !== 0 && within(hit, b)) || (MET[2 * b] === walk ? MET[2 * b + 1] >= bestRank : MET[2 * b] >= from); }finally{$run.rule=$r;$run.thing=$t}};

;$run.rule=2;$module("boxes/point.mjs",$m,{});
