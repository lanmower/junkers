import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./roles.js";$run.rule=3;const $s0=$site("boxes/roles.js",52,0),$s1=$site("boxes/roles.js",100,1);


import { BOX, ROW, ROW_WORDS, FIRST, NEXT, SID, SAID, OF } from "./rows.mjs";
import { BOX_WORDS, INK_WORDS, INKS, BITS, W, H, SX, SY, UP, P, BIT_HIDDEN } from "./form.mjs";
import { INKS as INK } from "./styles.mjs";
import { FLAGS, ENDED, NAMES, KIND, TYPES, STATE, states, rowOf } from "./hangs.mjs";
import { spans, shown, scrolling } from "./paints.mjs";
import { scrolls, far } from "./point.mjs";
import { box, covers, laid } from "../lib/box.mjs";

import "./role.js";

const OPACITY = P.opacity.w, AT = new Float64Array(4), LIES = new Float64Array(5), PLACE = new Float64Array(5), MET = new Float64Array(4);
const WORDS = 1, PRESS = 2, TYPE = 3, LIST = 4, LIVE = 5, SLIDER = 6, PRESSED = 1, CAME = 2, LEFT = 4, HOLDS = 8, BACK = 16, ON = 32, MOVED = 64, HOVER = 1;

const made = new Map();
let order = 0, turn = 0;
const clean = (s) => s.replace(/\s+/g, " ").trim(), named = (b) => (NAMES[b] ?? []).join(" ").replace(/[-_]+/g, " ");
const called = (b) => clean(OF[b]?.screenReader?.label ?? "");

function words(b, has) {
  const label = called(b), own = label !== "" ? label : SAID[b]; if (typeof own === "string" && own !== "") has += " " + own;
  if (label === "") for (let k = ROW.i[b * ROW_WORDS + FIRST]; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) has = words(k, has);
  return has;
}


function over(b) {
  let has = "";
  const meets = (a) => {
    for (let k = ROW.i[a * ROW_WORDS + FIRST]; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) {
      if (k === b || (FLAGS[k] & ENDED) !== 0 || ROW.i[k * ROW_WORDS + SID] === 0 || !shown(k)) continue;
      if (OF[k]?.press !== undefined || (KIND[k] & TYPES) !== 0) return false;
      const own = SAID[k];
      if (typeof own === "string" && own !== "") {
        if (!spans(k, 0, MET, false, true)) laid.lies(OF[k], MET);
        const x = (MET[0] + MET[2]) / 2, y = (MET[1] + MET[3]) / 2; if (x >= AT[0] && x <= AT[2] && y >= AT[1] && y <= AT[3]) has += " " + own;
      }
      if (!meets(k)) return false;
    }
    return true;
  };
  for (let a = BOX.u[b * BOX_WORDS + UP]; a !== 0 && meets(a); a = BOX.u[a * BOX_WORDS + UP]) if ((has = clean(has)) !== "") return has;
  return "";
}
const slides = (a) => a !== undefined && a.max > a.min;
const moreOf = (a) => (slides(a) ? [+a.selected, a.value, a.min, a.max, a.step > 0 ? a.step : (a.max - a.min) / 10, clean(a.valuetext ?? "")].join("\n") : a?.selected ? "1" : "");
function says(t, b, is, words) {
  const x = AT[0], y = AT[1], width = AT[2] - AT[0], height = AT[3] - AT[1], r = made.get(t), p = r === undefined ? undefined : r.row["boxes/role"];
  order++; const more = moreOf(t.screenReader);
  if (p === undefined) { made.set(t, { row: $spawnAt($s0, { "boxes/role": { x, y, width, height, order, is, does: 0, to: 0, says: words, more } }), b, turn }); return; }
  r.b = b; r.turn = turn;
  if (p.x !== x) p.x = x; if (p.y !== y) p.y = y; if (p.width !== width) p.width = width; if (p.height !== height) p.height = height;
  if (p.order !== order) p.order = order; if (p.is !== is) p.is = is; if (p.says !== words) p.says = words; if (p.more !== more) p.more = more;
}

function walks(b, within, dark, list) {
  for (let k = ROW.i[b * ROW_WORDS + FIRST]; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) {
    const o = k * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS, t = OF[k];
    const none = dark || (FLAGS[k] & ENDED) !== 0 || ROW.i[k * ROW_WORDS + SID] === 0 || !shown(k) || (ink !== 0 && INK.f[ink + OPACITY] === 0);
    let mine = within, held = list;
    if (!none && t !== undefined && ink !== 0 && (BOX.u[o + BITS] & BIT_HIDDEN) === 0) {
      const own = SAID[k], typed = (KIND[k] & TYPES) !== 0, moves = scrolling(k) && (far(k, 0) > 0 || far(k, 1) > 0);
      const label = called(k), is = typed ? TYPE : slides(t.screenReader) ? SLIDER : t.press !== undefined ? PRESS : moves ? LIST : within ? 0 : t.screenReader?.live === true ? LIVE : label !== "" || (typeof own === "string" && clean(own) !== "") ? WORDS : 0;
      if (moves) held = k;
      if (is !== 0) {
        
        const seen = spans(k, 0, AT, false, true); if (!seen) laid.lies(t, AT);
        if (is === LIVE || (seen ? is === WORDS || is === LIST || laid.of(t, (AT[0] + AT[2]) / 2, (AT[1] + AT[3]) / 2) !== -Infinity : list !== 0 && is !== LIST)) {
          says(t, k, is, is === TYPE ? (label || named(k)) + "\n" + (typeof own === "string" ? own : "") : label || (is === WORDS ? clean(own) : is === LIST ? named(k) : clean(words(k, "")) || (is === PRESS && over(k)) || (is === PRESS ? named(k) : "")));
          if (is === PRESS || is === TYPE || is === SLIDER || is === LIVE || (is === WORDS && label !== "")) mine = true;
        }
      }
    }
    walks(k, mine, none, held);
  }
}
function acts(t, r, d, types) {
  const b = r.b !== 0 && OF[r.b] === t ? r.b : 0, o = b * BOX_WORDS; let is = false;
  const typed = b !== 0 && (KIND[b] & TYPES) !== 0;
  if ((d & PRESSED) !== 0 && typed) types(b, NaN, NaN);
  
  if (b !== 0 && (d & CAME) !== 0) { laid.comes(t); states(b, (STATE[b] ?? 0) | HOVER); }
  if (b !== 0 && (d & LEFT) !== 0) states(b, (STATE[b] ?? 0) & ~HOVER);
  if (b !== 0 && (d & (BACK | ON)) !== 0) { const way = (d & ON) !== 0 ? 1 : -1, y = far(b, 1) > 0; if (scrolls(b, BOX.f[o + SX] + (y ? 0 : way * BOX.f[o + W]), BOX.f[o + SY] + (y ? way * BOX.f[o + H] : 0))) is = true; }
  if ((d & MOVED) !== 0 && slides(t.screenReader)) t.screenReader.value = Math.min(Math.max(r.row["boxes/role"].to, t.screenReader.min), t.screenReader.max);
  
  if ((d & (PRESSED | HOLDS)) !== 0 && !typed) laid.keyed = t; else if (laid.keyed === t && (laid.read === t || laid.read === undefined)) laid.keyed = null;
  if (d !== (d & HOLDS)) r.row["boxes/role"].does = d & HOLDS;
  return is;
}

export function roles(roots, types) {const $r=$run.rule,$t=$run.thing;try{
  let is = false; turn++; order = 0;
  if (roots !== null) for (const [t, r] of made) { const p = r.row["boxes/role"]; if (p !== undefined && (p.does !== 0 || laid.keyed === t)) is = acts(t, r, p.does, types) || is; }
  if (roots !== null) {
    for (let i = 0; i < roots.length; i++) walks(roots[i], false, false, 0);
    
    for (const t of $havingAt($s1, "press", "at", "size")) {let $g0=$run.rule=$runs($run.thing=t);if (rowOf(t) === 0 && t.at.space === 0 && worldPosition(t, PLACE)) { LIES[2] = t.size.x; LIES[3] = t.size.y; if (box(PLACE, LIES) === 0 && covers(t, LIES, (LIES[0] + LIES[2]) / 2, (LIES[1] + LIES[3]) / 2) !== -Infinity) { for (let k = 0; k < 4; k++) AT[k] = LIES[k]; says(t, 0, PRESS, ""); } };};$run.rule=$r;$run.thing=$t;
  }
  for (const [t, r] of made) if (r.turn !== turn) { destroy(r.row); made.delete(t); if (laid.keyed === t) laid.keyed = null; }
  return is;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("boxes/roles.js",$m,{});
