import{destroy,module as $module,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./census.js";$run.rule=3;const $s0=$site("boxes/census.js",101,0),$s1=$site("boxes/census.js",103,1);

import { BOX, ROW, ROW_WORDS, FIRST, NEXT, SID, SAID, OF } from "./rows.mjs";
import { BOX_WORDS, INK_WORDS, INKS, BITS, W, H, SX, SY, P, BIT_HIDDEN, WORDS_AT, WORDS_N, GLYPH_WORDS, G_X, G_Y, G_LETTER, G_CELL, RULE, C_WIDE, C_LEAD, C_HOW, LAYER, LAYER_HEAD, LAYER_WORDS, L_HOW, L_STOPS, L_N, STOP_WORDS } from "./form.mjs";
import { INKS as INK, GLASS } from "./styles.mjs";
import { GLYPH, SOFT, LETTER, LETTER_WORDS } from "./letters.mjs";
import { FLAGS, ENDED, NAMES, rootOf } from "./hangs.mjs";
import { spans, spansAll, shown, runOf } from "./paints.mjs";
import { draws, glassOf, spot, screen, HIT } from "./point.mjs";
import "./piece.js";


const OPACITY = P.opacity.w, GROUND = P["background-color"].w, LAYERS = P["background-image"].w, FRAME = P["border-image-source"].w, LETTERS = 64, FIRST_LETTERS = new RegExp(`^[^]{0,${LETTERS}}`, "u"), AT = new Float64Array(4), INK4 = new Float64Array(4), OWN = new Float64Array(4), RUN4 = [0, 0, 0, 0], made = [], laidOut = [];
let of = 0, met = 0, goes = null;
export function words(b, has, most) {
  const own = SAID[b]; if (typeof own === "string" && own.length !== 0) has = has === "" ? own : has + " " + own;
  for (let k = ROW.i[b * ROW_WORDS + FIRST]; k !== 0 && has.length < most; k = ROW.i[k * ROW_WORDS + NEXT]) has = words(k, has, most);
  return has;
}

const hides = (color, seen) => (color >>> 24) * seen > 127;
function grounds(ink, seen, words) {
  const U = INK.u, list = U[ink + LAYERS]; if (hides(U[ink + GROUND], seen) || (U[ink + FRAME] !== 0 && words)) return true;
  for (let n = list === 0 ? 0 : U[list], y = list + LAYER_HEAD; n-- > 0; y += LAYER_WORDS) {
    let is = words; if ((U[y + L_HOW] & 15) !== LAYER.picture) { is = true; for (let j = 0; j < U[y + L_N]; j++) is &&= hides(U[U[y + L_STOPS] + j * STOP_WORDS], seen); } if (is) return true;
  }
  return false;
}

function walks(b, holder, seen, press) {
  for (let k = ROW.i[b * ROW_WORDS + FIRST]; k !== 0; k = ROW.i[k * ROW_WORDS + NEXT]) {
    const order = met++, o = k * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS;
    const sees = goes(k) || (FLAGS[k] & ENDED) !== 0 || ROW.i[k * ROW_WORDS + SID] === 0 || !shown(k) ? 0 : ink === 0 ? seen : seen * INK.f[ink + OPACITY];
    let mine = holder, hears = press || OF[k]?.press !== undefined;
    if (sees !== 0 && ink !== 0 && (BOX.u[o + BITS] & BIT_HIDDEN) === 0 && draws(o, ink) && spans(k, 0, AT, false, true)) {
      const names = NAMES[k], says = (names !== undefined && names.length !== 0 ? "." + names.join(".") : "box") + " " + words(k, "", LETTERS).replace(/\s+/g, " ").trim().match(FIRST_LETTERS)[0];
      INK4[0] = INK4[1] = Infinity; INK4[2] = INK4[3] = -Infinity; spansAll(k, 0, INK4, false, 2);
      runOf(k, RUN4); const front = screen.fronts.indexOf(rootOf(k));
      laidOut.push({ k, order, holder, says, rect: [...AT], words: [...INK4], own: [0, 0, -1, -1], press: hears ? 1 : 0, layer: front < 0 ? (rootOf(k) === screen.main ? 0 : -1 - screen.backs.indexOf(rootOf(k))) : screen.fronts.length - front, fill: RUN4[1] > 0 && grounds(ink, sees, INK4[0] <= INK4[2]) ? RUN4[0] : -1, pen: RUN4[3] > 0 ? RUN4[2] : -1, text: null, under: [], screen: false });
      mine = order; hears = false;
    }
    walks(k, mine, sees, hears);
  }
}

const READ = /[\p{L}\p{N}]/u;
function texts(a) {
  const b = a.k, at = b * BOX_WORDS, U = INK.u, all = []; if (a.pen < 0 || !spans(b, 0, OWN, false, 2)) return all;
  let head = 0, word = null, line = NaN; for (let m = SOFT[b] | 0; m !== 0; m &= m - 1) head++;
  for (let i = head, g = (BOX.u[at + WORDS_AT] + head) * GLYPH_WORDS; i < BOX.u[at + WORDS_N]; i++, g += GLYPH_WORDS) {
    const c = GLYPH.u[g + G_CELL]; if ((c & RULE) !== 0) continue; const wide = U[c + C_WIDE] & 0xffff; if (c === 0 || wide === 0) { word = null; continue; }
    const is = LETTER.u[GLYPH.u[g + G_LETTER] * LETTER_WORDS], per = (U[c + C_HOW] >>> 2) / 4096 || 1, l = GLYPH.f[g + G_X] - BOX.f[at + SX] + ((U[c + C_LEAD] & 0xffff) - 32768) / per, t = GLYPH.f[g + G_Y] - BOX.f[at + SY] + ((U[c + C_LEAD] >>> 16) - 32768) / per, r = l + wide / per, d = t + (U[c + C_WIDE] >>> 16) / per;
    glassOf(b, (l + r) / 2, (t + 3 * d) / 4); const footX = HIT[0], footY = HIT[1]; glassOf(b, (l + r) / 2, (t + d) / 2); const x = HIT[0], y = HIT[1]; if (!lies(x, y, OWN)) continue;
    if (word === null || GLYPH.f[g + G_Y] !== line) all.push((word = [])); line = GLYPH.f[g + G_Y]; word.push({ is, x, y, footX, footY, at: [l, t, r, d] });
  }
  return all.filter((w) => w.some((c) => c.is <= 0x10ffff && READ.test(String.fromCodePoint(c.is))));
}
const lies = (x, y, b) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const meets = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const holds = (a, b) => { for (let k = b; k !== undefined; k = byOrder.get(k.holder)) if (k === a) return true; return false; };
const byOrder = new Map(), after = (b, slot, a) => slot >= 0 && (b.layer > a.layer || (b.layer === a.layer && slot > a.pen));


function meetings(a) {
  if (a.text.length === 0) return;
  for (const b of laidOut) {
    const ground = after(b, b.fill, a), ink = after(b, b.pen, a) && meets(a.words, b.words); if (!(ground || ink) || !meets(a.words, b.rect) || holds(a, b) || holds(b, a)) continue;
    const o = b.k * BOX_WORDS, size = [0, 0, BOX.f[o + W], BOX.f[o + H]], on = (x, y) => ground && lies(x, y, b.rect) && spot(b.k, x, y) && lies(HIT[0], HIT[1], size); let whole = ground, some = false;
    for (const letters of a.text) {
      let cut = 0;
      for (const c of letters) {
        const foot = on(c.footX, c.footY), head = on(2 * c.x - c.footX, 2 * c.y - c.footY); if (foot && head) c.hid = true; else whole = false;
        if (foot || head || (ink && spot(b.k, c.x, c.y) && b.text.some((w) => w.some((d) => lies(HIT[0], HIT[1], d.at) && !(d.is === c.is && Math.hypot(d.x - c.x, d.y - c.y) < (c.at[2] - c.at[0]) / 2))))) cut++;
      }
      if (2 * cut >= letters.length) some = true;
    }
    if (whole) a.gone = (a.gone ?? new Set()).add(b); else if (some) a.under.push(b);
  }
  if (a.text.every((w) => w.every((c) => c.hid))) a.gone ??= new Set();
}

function screens() {
  const pieces = new Map(); for (const a of laidOut) { if (a.text.length === 0) continue; let top = a; for (let k = a; k !== undefined; k = byOrder.get(k.holder)) top = k; const gone = a.gone ?? new Set(), by = pieces.get(top); pieces.set(top, by === undefined ? gone : new Set([...by].filter((b) => gone.has(b)))); }
  for (const by of pieces.values()) { let low = null; for (const b of by) if (low === null || b.layer < low.layer || (b.layer === low.layer && b.fill < low.fill)) low = b; if (low !== null) low.screen = true; }
}

function over(a) {
  let is = -1; if (a.gone !== undefined) return is;
  for (const b of a.under) { let k = b; while (k !== undefined && !k.screen) k = byOrder.get(k.holder); if (k === undefined && (is < 0 || b.order < is)) is = b.order; }
  return is;
}

export function census(asking, roots, going) {
  for (let i = 0; i < made.length; i++) destroy(made[i]);
  made.length = laidOut.length = 0; of = asking; met = 0; goes = going;
  for (let i = 0; i < roots.length; i++) walks(roots[i], -1, 1, false);
  for (const a of laidOut) { byOrder.set(a.order, a); a.text = texts(a); for (const c of a.text.flat()) a.own = a.own[2] < a.own[0] ? [c.x, c.y, c.x, c.y] : [Math.min(a.own[0], c.x), Math.min(a.own[1], c.y), Math.max(a.own[2], c.x), Math.max(a.own[3], c.y)]; }
  
  const glass = [0, 0, GLASS.wide, GLASS.high]; for (const a of laidOut) a.text = a.text.map((w) => w.filter((c) => lies(c.x, c.y, glass))).filter((w) => w.length !== 0);
  for (const a of laidOut) meetings(a); screens();
  for (const a of laidOut) { const [x, y, r, d] = a.rect, [left, top, right, bottom] = a.words, [ownLeft, ownTop, ownRight, ownBottom] = a.own; made.push($spawnAt($s0, { "boxes/piece": { x, y, width: r - x, height: d - y, of, order: a.order, holder: a.holder, box: a.k, left, top, right, bottom, over: over(a), ownLeft, ownTop, ownRight, ownBottom, press: a.press, front: a.layer > 0 ? 1 : 0, says: a.says } })); }
  byOrder.clear();
  made.push($spawnAt($s1, { "boxes/piece": { x: 0, y: 0, width: GLASS.wide, height: GLASS.high, of, order: made.length, holder: -2, box: 0, says: "" } }));
}

;$run.rule=2;$module("boxes/census.js",$m,{});
