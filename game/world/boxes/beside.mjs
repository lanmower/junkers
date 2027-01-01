import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./beside.mjs";$run.rule=3;





import { BOX, ROW, ROW_WORDS, MARKS, SID, PB, MARKED, RULED, HUED, FADED, WROTE, UNMARKED, marks, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { BOX_WORDS, INK_WORDS, INKS, BITS, INK_PARTS, BIT_FIXED, BIT_PLACED, BIT_HIDDEN, longer } from "./form.mjs";
import { INKS as INK } from "./styles.mjs";
import { ASKS, BESIDE, DUE, askers, lost, FLAGS, ENDED, KIND, SCROLLS, rulings, rootOf, within } from "./hangs.mjs";
import { lays } from "./layout.mjs";
import { spans, shown, scrolling } from "./paints.mjs";
import { draws } from "./point.mjs";




const blocks = [], FARS = [], NEARS = [], KEPT = [], SIGN = []; let wide = 0, WHERE = new Float64Array(4 * 256);


const alone = (b) => { BESIDE[b] = KEPT[b] = 0; DUE[b] = 2; };
export function blocked(cutouts, right, glass) {
  blocks.length = 0; wide = glass;
  for (const o of cutouts) if (o[0] + o[2] >= right) blocks.push(o[0], o[1], o[0] + o[2], o[1] + o[3]);
  askers.forEach(alone);
}


const R = new Float64Array(4), U = new Float64Array(4); let at = 0, near = 0, sign = 0;
export const scrolls = (b) => (KIND[b] & SCROLLS) !== 0 || scrolling(b);
export const stays = (b) => (FLAGS[b] & ENDED) === 0 && ROW.i[b * ROW_WORDS + SID] !== 0 && shown(b);
export function lies(b, out, bare = 0) {
  const o = b * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS, whole = scrolls(b);
  return ink !== 0 && (BOX.u[o + BITS] & BIT_HIDDEN) === 0 && (whole || bare === true || draws(o, ink)) && spans(b, 0, out, false, bare || (whole || INK.u[ink + INK_PARTS] !== 0 ? true : 2));
}
function own(b) {
  if (!lies(b, R)) return;
  U[0] = Math.min(U[0], R[0]); U[1] = Math.min(U[1], R[1]); U[2] = Math.max(U[2], R[2]); U[3] = Math.max(U[3], R[3]);
  for (let k = 0; k < 4; k++) sign = Math.imul(sign ^ (R[k] * 64), 0x01000193);
  for (let i = 0; i < blocks.length; i += 4) if (R[2] > blocks[i] && R[0] < blocks[i + 2] && R[3] > blocks[i + 1] && R[1] < blocks[i + 3]) { at = Math.max(at, wide - blocks[i]); near = Math.max(near, Math.min(wide - blocks[i], Math.ceil(R[2] - blocks[i]))); }
}


export function holds(b, u, goes, f) {
  for (let k = firstIn(u); k !== 0; k = nextTo(k)) {
    const bits = BOX.u[k * BOX_WORDS + BITS], by = ROW.i[k * ROW_WORDS + PB];
    if (!stays(k) || (bits & BIT_FIXED) !== 0 || (ASKS[k] & 2) !== 0 || ((bits & BIT_PLACED) !== 0 && (by <= 0 || !within(by, b) || (by === b && !goes)))) continue;
    f(k);
    if ((ASKS[k] & 1) === 0 && !scrolls(k)) holds(b, k, goes, f);
  }
}
function measures(b) {
  at = near = sign = 0; U[0] = U[1] = Infinity; U[2] = U[3] = -Infinity;
  for (let k = b; k !== 0; k = holderOf(k)) if (!stays(k)) return;
  if ((ASKS[b] & 2) !== 0 || scrolls(b)) own(b);
  if (!scrolls(b)) holds(b, b, (ASKS[b] & 2) !== 0, own);
}

function keeps(b) {
  measures(b); if (WHERE.length < (b + 1) * 4) WHERE = longer(WHERE, b * 8);
  const o = b * 4, same = FARS[b] === at && NEARS[b] === near && DUE[b] !== 2 && WHERE[o] === U[0] && WHERE[o + 1] === U[1] && WHERE[o + 2] === U[2] && WHERE[o + 3] === U[3];
  FARS[b] = at; NEARS[b] = near; KEPT[b] = 1; WHERE.set(U, o); return !same;
}

function together(p, q) {
  const a = p * 4, b = q * 4, side = Math.min(WHERE[a + 2] - WHERE[a], WHERE[a + 3] - WHERE[a + 1], WHERE[b + 2] - WHERE[b], WHERE[b + 3] - WHERE[b + 1]);
  return Math.max(WHERE[a] - WHERE[b + 2], WHERE[b] - WHERE[a + 2], WHERE[a + 1] - WHERE[b + 3], WHERE[b + 1] - WHERE[a + 3]) < side;
}



const LOOKED = [], UNDERS = [], MARKED_IN = [], QUIET = HUED | FADED | WROTE | UNMARKED; let round = 0, of = null;
function looks(b, off) {
  if (LOOKED[b] === round) return; LOOKED[b] = round; if (ASKS[b] !== 0) KEPT[b] = 0;
  const hid = off || !stays(b);
  if (!hid) { at = 0; own(b); if (at !== 0) for (let k = b; k !== 0; k = holderOf(k)) if (ASKS[k] !== 0) DUE[k] ||= 1; }
  for (let k = firstIn(b); k !== 0; k = nextTo(k)) looks(k, hid || scrolls(b));
}
export function rounds(glasses, looking = true) {
  of = glasses;
  round++;
  for (let i = 0; i < MARKED.n; i++) {
    const b = MARKED.u[i]; if ((ROW.u[b * ROW_WORDS + MARKS] & ~QUIET) === 0 || !of.has(rootOf(b))) continue;
    MARKED_IN[b] = round; for (let k = b; k !== 0 && UNDERS[k] !== round; k = holderOf(k)) { UNDERS[k] = round; KEPT[k] = 0; }
    if (looking) looks(b, false);
  }
}
export function touched(b) { if (UNDERS[b] === round) return true; for (let k = holderOf(b); k !== 0; k = holderOf(k)) if (MARKED_IN[k] === round) return true; return false; }

const owing = [], had = [], peers = [], to = [], TAKEN = []; let frame = 0, least = 0, any = false;
export const deep = (b) => { let n = 0; for (let k = holderOf(b); k !== 0; k = holderOf(k)) n++; return n; };
const stood = (b) => { if (BESIDE[b] !== 0) { any = true; if (lost.beside) DUE[b] = 2; } };

const owes = (b) => { if (TAKEN[b] === frame || (DUE[b] === 0 && (!any || !touched(b))) || !of.has(rootOf(b))) return; const n = deep(b); if (n < least) { least = n; owing.length = 0; } if (n === least) owing.push(b); };
const beside = (b) => { if (deep(b) === least && of.has(rootOf(b))) peers.push(b); };
const rests = (b) => { if (TAKEN[b] === frame) DUE[b] = 0; };
export const stands = (b, by) => { if (BESIDE[b] === by) return false; BESIDE[b] = by; TAKEN[b] = frame; marks(b, RULED); return true; };
export const relays = () => { rulings(null); lays(true); };

const joins = () => { let did = false; for (let more = true; more; ) { more = false; for (let i = 0; i < peers.length; i++) if (to[i] > 0 && (ASKS[peers[i]] & 2) !== 0) for (let j = 0; j < peers.length; j++) if (to[j] < to[i] && (ASKS[peers[j]] & 2) !== 0 && together(peers[i], peers[j])) { to[j] = to[i]; more = true; } } for (let i = 0; i < peers.length; i++) if (stands(peers[i], to[i])) did = true; return did; };

export function besides(glasses) {
  if (blocks.length === 0 || askers.size === 0) return;
  frame++; rounds(glasses);
  for (;;) {
    owing.length = peers.length = 0; least = Infinity; any = false; askers.forEach(stood); lost.beside = false; askers.forEach(owes);
    if (owing.length === 0) break;
    let moved = false, some = false, other = false, again = false, n = 0;
    
    for (let i = 0; i < owing.length; i++) { const b = owing[i]; TAKEN[b] = frame; if (BESIDE[b] !== 0 && DUE[b] === 0) { measures(b); if (sign === SIGN[b]) { KEPT[b] = 1; continue; } } had[n] = BESIDE[b]; owing[n++] = b; if (stands(b, 0)) moved = true; }
    owing.length = n; if (n === 0) continue; if (moved) relays();
    for (let i = 0; i < n; i++) if (keeps(owing[i])) other = true;
    
    if (!other) { for (let i = 0; i < n; i++) { peers.push(owing[i]); if (stands(owing[i], had[i])) again = true; } }
    else { askers.forEach(beside); for (let i = 0; i < peers.length; i++) if (FARS[peers[i]] > 0 || BESIDE[peers[i]] !== 0) some = true; }
    if (some) {
      for (let i = 0; i < peers.length; i++) if (BESIDE[peers[i]] === 0 && KEPT[peers[i]] !== 1) keeps(peers[i]);
      for (let i = 0; i < peers.length; i++) to[i] = NEARS[peers[i]];
      if (joins()) again = true;
    }
    if (again) { relays(); moved = true; }
    
    if (some && again) { let short = false; for (let i = 0; i < peers.length; i++) if (BESIDE[peers[i]] !== 0) { measures(peers[i]); if (at > to[i]) { to[i] = at; short = true; } } if (short && joins()) relays(); }
    for (let i = 0; i < peers.length; i++) if (TAKEN[peers[i]] === frame && BESIDE[peers[i]] !== 0) { measures(peers[i]); SIGN[peers[i]] = sign; }
    if (moved) rounds(glasses);
  }
  askers.forEach(rests);
}

;$run.rule=2;$module("boxes/beside.mjs",$m,{});
