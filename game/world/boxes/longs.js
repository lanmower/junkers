import{destroy,module as $module,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./longs.js";$run.rule=3;const $s0=$site("boxes/longs.js",19,0),$s1=$site("boxes/longs.js",19,1);
import { BOX, OF } from "./rows.mjs";
import { BOX_WORDS, Y, H, SY } from "./form.mjs";
import { GLASS } from "./styles.mjs";
import { rowOf } from "./hangs.mjs";
import { scrolls } from "./point.mjs";
import { MAKERS, stirred, heights, grown, is, before, rowAt } from "./listed.mjs";

let kinds = null, scrolled = null, undrawn = null;
export function begins(k, s, u) { kinds = k; scrolled = s; undrawn = u; }


export const LONG = new Map(); const EACH = 48, LONGS = 16;
export function unlongs(t) { const G = LONG.get(t); if (G === undefined) return; LONG.delete(t); kinds(t, LONGS, false); for (const k of G.made) destroy(k); destroy(G.head); destroy(G.foot); }

function shows(t, again) {
  const sc = t.scroll, makes = MAKERS.get(t), n = sc === undefined ? 0 : sc.rows; let G = LONG.get(t), counted = false;
  if (makes === undefined || !(n > 0)) { if (G === undefined) return false; unlongs(t); t.children = []; return true; }
  if (G === undefined) { LONG.set(t, (G = { L: heights(n, EACH), first: 0, last: 0, made: [], head: $spawnAt($s0, { style: "height:0px;flex:none" }), foot: $spawnAt($s1, { style: "height:0px;flex:none" }), headIs: 0, footIs: 0 })); again = true; }
  
  else if (G.L.n !== n) {
    for (let i = Math.max(G.first, n); i < G.last; i++) destroy(G.made[i - G.first]);
    if (G.last > n) { G.made.length = Math.max(0, n - G.first); G.last = Math.max(G.first, n); if (G.first > n) G.first = G.last = n; }
    grown(G.L, n); counted = true;
  }
  kinds(t, LONGS, true);
  
  const b = rowOf(t), laidOut = b !== 0 && OF[b] === t, view = laidOut ? Math.min(BOX.f[b * BOX_WORDS + H] || GLASS.high, GLASS.high) : GLASS.high, y = laidOut ? BOX.f[b * BOX_WORDS + SY] : 0;
  
  const first = rowAt(G.L, Math.max(0, y - view)), want = Math.min(n, rowAt(G.L, y + 2 * view) + 1); let last = want;
  if (!again && !counted && first === G.first && last === G.last) return false;
  const now = [];
  for (let i = G.first; i < G.last; i++) if (again || i < first || i >= last) destroy(G.made[i - G.first]);
  
  for (let i = first; i < last; i++) {
    if (!again && i >= G.first && i < G.last) { now.push(G.made[i - G.first]); continue; }
    let k = null; try { k = makes(i); } catch (e) { MAKERS.delete(t); undrawn(`row(${i}) of a list threw: ${String(e?.message ?? e).slice(0, 200)}`); }
    if (k === null || k === undefined) { last = i; break; }
    now.push(k);
  }
  if (last < want && !again) for (let i = Math.max(last, G.first); i < Math.min(want, G.last); i++) destroy(G.made[i - G.first]);
  G.made = now; G.first = Math.min(first, last); G.last = last; spaces(G);
  const kids = [G.head]; for (let i = 0; i < now.length; i++) kids.push(now[i]); kids.push(G.foot); t.children = kids;
  return true;
}
function spaces(G) {
  const head = before(G.L, G.first), foot = before(G.L, G.L.n) - before(G.L, G.last);
  if (head !== G.headIs) { G.headIs = head; G.head.style = `height:${head}px;flex:none`; }
  if (foot !== G.footIs) { G.footIs = foot; G.foot.style = `height:${foot}px;flex:none`; }
}

export function measures(t) {
  const G = LONG.get(t), b = rowOf(t); if (G === undefined || b === 0) return;
  let shift = 0; const y = BOX.f[b * BOX_WORDS + SY];
  for (let i = 0; i < G.made.length; i++) {
    const k = rowOf(G.made[i]), next = rowOf(i + 1 < G.made.length ? G.made[i + 1] : G.foot); if (k === 0 || next === 0) continue;
    const top = BOX.f[k * BOX_WORDS + Y], h = BOX.f[next * BOX_WORDS + Y] - top, at = G.first + i;
    if (!(h > 0) || h === G.L.tall[at]) continue;
    if (!G.L.known) { const was = G.L, L = heights(was.n, h); L.known = true; G.L = L; }
    if (top + G.L.tall[at] <= y) shift += h - G.L.tall[at];
    is(G.L, at, h);
  }
  spaces(G);
  if (shift !== 0 && scrolls(b, BOX.f[b * BOX_WORDS + 8], y + shift)) scrolled(b);
}
export function longs(moved) {
  let any = false;
  for (let i = 0; i < stirred.length; i++) any = shows(stirred[i], true) || any;
  stirred.length = 0;
  for (let i = 0; i < moved.length; i++) any = shows(moved[i], false) || any;
  moved.length = 0;
  return any;
}

export function remade() { for (const [t, G] of LONG) if (G.head.style === undefined) { stirred.push(t); LONG.delete(t); } }


;$run.rule=2;$module("boxes/longs.js",$m,{});
