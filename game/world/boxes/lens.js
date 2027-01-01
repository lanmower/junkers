import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lens.js";$run.rule=3;






import { BOX, ROW, ROW_WORDS, FIRST, NEXT, SID, SAID, OF } from "./rows.mjs";
import { BOX_WORDS, INK_WORDS, INKS, BITS, P, BIT_HIDDEN, LAYER, LAYER_HEAD, LAYER_WORDS, L_HOW, L_STOPS, longer } from "./form.mjs";
import { INKS as INK, GLASS } from "./styles.mjs";
import { FLAGS, ENDED } from "./hangs.mjs";
import { spans, shown } from "./paints.mjs";
import { draws } from "./point.mjs";

const HALF_SEEN = 128, NONE = 0, SMALL = 1, OVER = 2;
const OPACITY = P.opacity.w, GROUND = P["background-color"].w, LAYERS = P["background-image"].w, AT = new Float64Array(4), WORD = new Float64Array(4);

let IS = new Int32Array(256), walk = 0, midX = 0, midY = 0, near = 0, said = false, middle = false, pressed = false;
const inkOf = (b) => BOX.u[b * BOX_WORDS + INKS] * INK_WORDS, hidden = (b) => (BOX.u[b * BOX_WORDS + BITS] & BIT_HIDDEN) !== 0;
const gone = (b) => (FLAGS[b] & ENDED) !== 0 || ROW.i[b * ROW_WORDS + SID] === 0 || !shown(b) || INK.f[inkOf(b) + OPACITY] === 0;

const holds = (R, by) => R[0] < midX && R[2] > midX && R[1] - by < midY && R[3] + by > midY;
function reads(b) {
  if (OF[b]?.press !== undefined) pressed = true;
  if (typeof SAID[b] === "string" && SAID[b].trim() !== "" && !hidden(b)) { said = true; middle ||= spans(b, 0, WORD, false, 2) && holds(WORD, WORD[3] - WORD[1]); }
  for (let k = ROW.i[b * ROW_WORDS + FIRST]; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) if (!gone(k)) reads(k);
}
const bare = (b) => { said = middle = pressed = false; reads(b); return !said && !pressed; };

function clear(ink) {
  const U = INK.u, list = U[ink + LAYERS]; if (U[ink + GROUND] >>> 24 >= HALF_SEEN) return false;
  for (let i = 0, n = list === 0 ? 0 : U[list]; i < n; i++) { const a = list + LAYER_HEAD + i * LAYER_WORDS, how = U[a + L_HOW] & 15; if (how !== LAYER.none && (how !== LAYER.radial || U[U[a + L_STOPS]] >>> 24 >= HALF_SEEN)) return false; }
  return true;
}

function held(b, ink) {
  const U = INK.u, list = U[ink + LAYERS]; if (list === 0 || AT[3] < 2 * midY - 1 || AT[3] - AT[1] < near || AT[2] - AT[0] < near || U[ink + GROUND] >>> 24 >= HALF_SEEN) return false;
  for (let i = 0; i < U[list]; i++) if ((U[list + LAYER_HEAD + i * LAYER_WORDS + L_HOW] & 15) !== LAYER.picture) return false;
  return bare(b);
}
function lies(b) {
  const ink = inkOf(b); if (ink === 0 || gone(b) || hidden(b) || !draws(b * BOX_WORDS, ink) || !spans(b, 0, AT, false, true)) return NONE;
  if (held(b, ink)) return OVER;
  const [left, top, right, bottom] = AT, across = left <= midX - near && right >= midX + near, down = top <= midY - near && bottom >= midY + near;
  if (!holds(AT, 0) || !(across || down)) return left >= midX - near && right <= midX + near && top >= midY - near && bottom <= midY + near ? SMALL : NONE;
  
  const whole = left < 1 && top < 1 && right > 2 * midX - 1 && bottom > 2 * midY - 1;
  if (!whole && (INK.u[ink + GROUND] >>> 24) * INK.f[ink + OPACITY] >= HALF_SEEN) return NONE;
  if (bare(b) || (whole && clear(ink))) return OVER;
  return pressed || (INK.u[ink + LAYERS] === 0 && INK.u[ink + GROUND] >>> 24 !== 0 ? said : middle) ? NONE : OVER;
}

function walks(b, all, owes) {
  const first = ROW.i[b * ROW_WORDS + FIRST]; let over = false, small = false;
  for (let k = first; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) {
    if (k >= IS.length) IS = longer(IS, Math.max(k + 1, IS.length * 2));
    const is = all ? OVER : lies(k); over ||= is === OVER; small ||= is === SMALL; LIES[k] = is;
  }
  const with_ = over && small && bare(b);
  for (let k = first; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) {
    const is = LIES[k] === OVER || (with_ && LIES[k] === SMALL), was = IS[k]; IS[k] = 2 * walk + +is;
    if (was !== 2 * walk - 2 + +is) owes(k);
    walks(k, all || (is && bare(k)), owes);
  }
}
const LIES = [];

export function read(roots, owes) { walk++; midX = GLASS.wide / 2; midY = GLASS.high / 2; near = Math.min(midX, midY) / 2; for (let i = 0; i < roots.length; i++) { const b = roots[i]; if (b >= IS.length) IS = longer(IS, 2 * b); IS[b] = 2 * walk; walks(b, false, owes); } }

export const leaves = (b, words) => b < IS.length && IS[b] >> 1 === walk && (words || (IS[b] & 1) === 0);

;$run.rule=2;$module("boxes/lens.js",$m,{});
