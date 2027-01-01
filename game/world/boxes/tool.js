import{addEventListener,canvas,document,files,page,parsed,parser,pointer,pointers,storage,values}from"../../../spawn/device/device.mjs";import{Date,changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,later as $later,madeBefore,module as $module,spawnAt as $spawnAt,time,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../../spawn/draw/gpu.mjs";import{me}from"../../../spawn/net/players.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./tool.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("boxes/tool.js",51,0),$s1=$site("boxes/tool.js",118,1),$s2=$site("boxes/tool.js",127,2),$s3=$site("boxes/tool.js",127,3),$s4=$site("boxes/tool.js",202,4),$s5=$site("boxes/tool.js",203,5),$s6=$site("boxes/tool.js",205,6),$s7=$site("boxes/tool.js",206,7),$s8=$site("boxes/tool.js",207,8),$s9=$site("boxes/tool.js",208,9),$s10=$site("boxes/tool.js",208,10),$s11=$site("boxes/tool.js",209,11),$s12=$site("boxes/tool.js",210,12),$s13=$site("boxes/tool.js",211,13),$s14=$site("boxes/tool.js",212,14),$s15=$site("boxes/tool.js",213,15),$s16=$site("boxes/tool.js",213,16),$s17=$site("boxes/tool.js",213,17),$s18=$site("boxes/tool.js",214,18),$s19=$site("boxes/tool.js",215,19),$s20=$site("boxes/tool.js",216,20),$s21=$site("boxes/tool.js",216,21),$s22=$site("boxes/tool.js",216,22),$s23=$site("boxes/tool.js",217,23),$s24=$site("boxes/tool.js",218,24),$s25=$site("boxes/tool.js",218,25),$s26=$site("boxes/tool.js",218,26),$s27=$site("boxes/tool.js",219,27),$s28=$site("boxes/tool.js",219,28),$s29=$site("boxes/tool.js",219,29),$s30=$site("boxes/tool.js",219,30),$s31=$site("boxes/tool.js",233,31),$s32=$site("boxes/tool.js",235,32),$s33=$site("boxes/tool.js",237,33),$s34=$site("boxes/tool.js",238,34),$s35=$site("boxes/tool.js",239,35),$s36=$site("boxes/tool.js",239,36),$s37=$site("boxes/tool.js",239,37),$s38=$site("boxes/tool.js",242,38),$s39=$site("boxes/tool.js",243,39),$s40=$site("boxes/tool.js",244,40),$s41=$site("boxes/tool.js",245,41),$s42=$site("boxes/tool.js",246,42),$s43=$site("boxes/tool.js",246,43),$s44=$site("boxes/tool.js",247,44),$s45=$site("boxes/tool.js",249,45),$s46=$site("boxes/tool.js",249,46),$s47=$site("boxes/tool.js",249,47),$s48=$site("boxes/tool.js",256,48),$s49=$site("boxes/tool.js",258,49),$s50=$site("boxes/tool.js",264,50),$s51=$site("boxes/tool.js",264,51),$s52=$site("boxes/tool.js",265,52),$s53=$site("boxes/tool.js",266,53),$s54=$site("boxes/tool.js",268,54),$s55=$site("boxes/tool.js",326,55),$s56=$site("boxes/tool.js",357,56),$s57=$site("boxes/tool.js",608,57),$s58=$site("boxes/tool.js",1364,58),$s59=$site("boxes/tool.js",1400,59),$s60=$site("boxes/tool.js",1401,60);


import { boxOf, styleIs, wordsAre, listIs, listGone, boxOver, namesAre, colorIs, settles, unsettled, unhung, taken, rulings, reroots, aways, framed, keysOf, tracksOf, tree, rowOf, rootOf, within, saying, GLASS_BOX, PLANES, KIND, LISTS, FLAGS, ROOTED, ENDED, PLACED, GLASSED, STATED, MADE, SAW, HOVERS, SCROLLS, TYPES } from "./hangs.mjs";
import { GLASS, INKS as INK_ROWS, LAY, S, wrote as inkWrote, handed, KEPT, late, styled, headed, owns, frees as unowns, fromLab, holds as queried, room as grows, browsers, INHERITS, OF_GLASS, OF_FACE, pics as shown } from "./styles.mjs";
import { BOX, ROW, ROW_WORDS, MARKS, SID, LAST, ASKW, NEVER, OWED, MARKED, WRITTEN, WAS, WAS_WORDS, RULED, LISTED, LAID, SHAPED, INKED, PAINTED, PENNED, FADED, HUED, SHOVED, LETTERED, SIZED, WALKED, WROTE, UNMARKED, SLID as SLIDES, HERS, marks, clears, OF, SAID, most, writes, sweeps, ends as rowEnds, draw, up as holderOf, first as firstIn, next as nextTo } from "./rows.mjs";
import { BOX_WORDS, PIECE_WORDS, INK_WORDS, LAY_WORDS, LAY_FACE, GLYPH_WORDS, W, H, INKS, INK_PARTS, INK_BITS, MOVES, BITS, SX, SY, P, GLASS_WIDE, GLASS_HIGH, GLASS_DENSE, BIT_CUTS, BIT_TURNS, BIT_SHAPED, BIT_ROUND, BIT_FIXED, BIT_PLACED, BIT_HOLDS, BIT_WILLS, sided, BIT_HIDDEN, INK, LETTERS, FADE, HUE, HAND, SIZE, FLOW, M_NEXT, ORDER, EVERY, HOLE, WORDS_N, DRAWN as KINDS, SEEN as LIT, longer, FRAME_PART } from "./form.mjs";
import { asks as sized, lays, turns, unplaced, kinds as ways } from "./layout.mjs";
import { wants as flexWants, lays as flexLays, across as flexAcross } from "./flex.mjs";
import { linesOf, lines, runWants, bidi, placeAt, rowsOf } from "./lines.mjs";

ways.lines = lines; ways.runWants = runWants; ways.flexWants = flexWants; ways.flexLays = flexLays; ways.flexAcross = flexAcross;



const filesCame = []; let gridAsked = null;
late.grids = ways.gridWants = ways.gridLays = () => {
  gridAsked ??= thenWakes($later("boxes/grid.mjs", () => import("./grid.mjs")), (m) => { filesCame.push(() => {const $r=$run.rule,$t=$run.thing;try{ late.grids = null; ways.gridWants = m.wants; ways.gridLays = m.lays; $run.rule=2;$z(GLASS.round += $adds(1));;$run.rule=$r; for (let b = 1; b < most; b++) { if ((SAW[b] & OF_GLASS) !== 0) marks(b, RULED); if (OF[b] !== undefined && (LAY.u[styleAt(b) + DISPLAY] | 1) === 7) marks(b, LAID | SHAPED); } }finally{$run.rule=$r;$run.thing=$t}}); });
  return 0;
};
import { GLYPH, GL, LETTER, LETTER_WORDS, L_CP, L_FACE, L_PX, cells, uncells, SOFT } from "./letters.mjs";
import { offCamera, blocked as blocks } from "./camera.mjs";
import { KEPT as HELD_LAYERS, turnsBy, scrolling, lists, unlists, joins, leaves, changes, made, roomOf, spans, moved as moves, stops, placed, rests, bits, spotOf, asOf, zOf, stretch, nows, NOW as AT_NOW, MG, MO, MI, runOf, movesOf, cuts as cutsBox, uncuts, LIST, softs, tights, shrunk, ebbs, shown as displays, hands as inkHands } from "./paints.mjs";
import { fonted, lettered, inked, letters, biding, pixelled, inHands, softens, unsoftens, unletters, begins, sheets, casters, recasts, back as cellsBack, landed as lettersBack, AWAY as lettersAway, larger as shownBy, reshows, reshown, outgrew, showing, comes as coming, AS, hands as atlasHands } from "./atlas.mjs";
import { asks as pics, wants as wantsPicture, again as againPicture, decodes } from "./pics.mjs";
import { faces, font, came as facesNew } from "./faces.mjs";
import { points, coasts, handOn, hadBy, under, front, landsOn, slidNow, actOf, rolls, sight, scrolls, far, overBox, hovers, hoversOn, unbounds, ranked, glassOf, screen, stale, shelf, clock as pointClock, HIT, PT, SAYS, HOVER, UNHOVER, SCROLL, TYPE, DRAG, STILL, HAD } from "./point.mjs";
import { R as DIRT, Z as dirtyZ, TOP as dirtyTop, tops, floors, none as undirts, n as dirtN, adds, rooms as glassRooms } from "./dirt.mjs";
import { owes, laying, ridden, rode, loses, owesBox, owesOwn, owesWords, owed as piecesOwed, broken as glidesBroken, unsaid, LIED, laysOwed, ready, RELAYS, glides, reglides, rides, ticks, stops as unrides, BROKE, scrolled as slidOver, unslides, carried, bears, reposes, goes as slides, halts, drops, steps, fades, stirs, LOST, hues, rewrites, FROSTS, spans as spansOf, SPAN, rich, richest, stretches, packs } from "./lays.mjs";
import { PIECES, ROWS_MOST, grown as larger } from "./pane.js";
import { pipeline as FLAT } from "./flat.js";
import { pipeline as MID } from "./mid.js";
import { parse as named } from "./named.mjs";
import { laid, box, aimed, covers as lain, sees, ahead, here, nth } from "../lib/box.mjs";
import { along, ALONG } from "../lib/raybox.mjs";
import { BOXES, MODE, mended } from "./words.js";
import { away } from "./boxes.js";
import { turned } from "../lib/turn.mjs";


const thenWakes = (asked, f) => asked.then((m) => { f(m); drawn?.wake?.(); });
const NONE = [], AT = new Float64Array(5), CM = 0.01;

let clockWas = 0, clock = null; const edges = []; let coasting = true; const XS = new Float64Array(16), YS = new Float64Array(16), FELL = new Float64Array(64); let wasDown = 0, fell = 0, rose = 0, rolled = 0, placedN = 0; const placedBare = new Set(); let lastX = NaN, lastY = NaN, aligned = false, stirred = true, calm = "tick", drawn;
let standing = true, lost = NONE, asksWas = 0, nz, woke = true, took, reading = false; const planes = new Map(); let longs = null, wide = 0, high = 0, sharp = 0, safeSaid = null, news = false, fontCame = false, bidiCame = false, dropped = null;
let toPlantN = 0, soonest = Infinity; const movers = { length: 0 }, motions = [], waitingMotion = new Set(); movers.next = movers.prev = movers; let dueAt = 0, gliders = 0, heldN = 0; const helds = []; let cooling = false, frostWaits = false; const sizing = new Map(); let joinedN = 0; const owedPlanes = new Set(); let picturedN = 0, listedOnce = false;
const asked = new Map(); let sitesOwed = false, linesOwed = false, flags = 0, typed = null; const went = [], unheard = new Set(); let rolesOwed = false;
const toPlant = [], joined = [], pictured = [];
clock = 0;

const draws = canvas.getContext !== undefined, undrawn = (says) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  (draws ? $spawnAt($s0, { "boxes/undrawn": says }) : null);}finally{$run.rule=$r;$run.thing=$t}};
GLASS.blind = !draws;

tree.where = (t, b) => { if (away(t) || boxless(t)) return 3; const a = t.at; return a !== undefined && a.space !== 0 ? 1 : t.scissor !== undefined || depthOf(b) !== 0 ? 2 : 0; };
tree.back = (t) => { if (away(t) && !AWAYS.has(t)) $drop(t, "children/out"); };
tree.before = (a, b) => madeBefore(a, b);
tree.unlaid = (t) => madeBefore(t);
tree.turned = (b) => turnsOver(b);
tree.ended = (t) => destroy(t);

const lacking = new Map(), blocked = new Map();
function lacks(words, by) {const $r=$run.rule,$t=$run.thing;try{
  for (const word of words) {$run.rule=$r;
    let l = lacking.get(word); $run.rule=2;if (l === undefined) { if (by < 0) continue; lacking.set(word, (l = [0, undrawn(word)])); }
    if ((l[0] += by) <= 0) { if (l[1] !== null) destroy(l[1]); lacking.delete(word); };$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
tree.lacked = (shape, by) => {
  lacks(shape.lacks, by);
  const B = shape.blocks; if (B === undefined) return;
  let r = blocked.get(shape); if (r === undefined) { if (by < 0) return; blocked.set(shape, (r = [0, 0])); for (let i = 0; i < B.length; i++) if (queried(B[i].q)) r[1] |= 1 << i; }
  for (let i = 0; i < B.length; i++) if ((r[1] >> i) & 1) lacks(B[i].lacks, by);
  if ((r[0] += by) <= 0) blocked.delete(shape);
};


const stood = new Map(), waiters = new Set(); let plans = null, plansAsked = null, fullAsked = null, cutAsked = null, kept = 0;
tree.planted = (b, top) => {
  if (FLAGS[b] & GLASSED) { glassed(b, top); return; }
  stood.set(top, b); toPlant[toPlantN++] = b; owedPlanes.add(top);
  unheard.add(top);
};



const unboxed = (r) => firstIn(r) === 0;
tree.felled = (b, top) => {
  const g = glasses.get(top), R = glassRoots; let none = 0;
  if (g === undefined) { unlists(top); stood.delete(top); { const p = planes.get(top); if (p !== undefined) unplane(p); planes.delete(top); nears.delete(top); rooms.delete(top); pasts.delete(top); owedPlanes.delete(top); waiters.delete(top); } planted.delete(top); hearers.delete(b); return; }
  seqs.delete(b); if (g.own !== 0) return unglassed(top);
  for (let i = 1; i < R.length; i++) if (unboxed(R[i])) none++; if (2 * none <= R.length) return false;
  for (let i = R.length - 1; i > 0; i--) { const r = R[i]; if (unboxed(r)) { unglassed(r); if (r !== top) rowEnds(r); } }
};


const hearers = new Set();
const restirs = (b) => { if (stood.size !== 0) { const top = rootOf(b); if (stood.has(top)) { unheard.add(top); if (laid.placed !== null && OF[b]?.press !== undefined) laid.placed(); } } };
function hears(b) {
  if ((KIND[b] & (HOVERS | SCROLLS | TYPES)) !== 0 || (FLAGS[b] & STATED) !== 0 || scrolling(b) || INK_ROWS.u[BOX.u[b * BOX_WORDS + INKS] * INK_WORDS + CURSOR] !== 0) return true;
  for (let k = firstIn(b); k !== 0; k = nextTo(k)) if (hears(k)) return true;
  return false;
}
function hearkens() {const $r=$run.rule,$t=$run.thing;try{
  for (const top of unheard) { const b = stood.get(top); if (b !== undefined) { if (hears(top)) hearers.add(b); else hearers.delete(b); } }
  unheard.clear();
  
  
  $run.rule=2;if (hearers.size && !pointer.touch) sees();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}







BOXES.css = (t) => t.style ?? (t.text === undefined ? undefined : "");
BOXES.wraps = (children) => $spawnAt($s1, { style: "display:none", children });
BOXES.layer = (t, z, x, y, by) => { t.style = `position:absolute;inset:0;z-index:${z};overflow:hidden;transform-origin:0 0;translate:${x}px ${y}px;scale:${by}`; return t; };
BOXES.fits = (t, z, own, x, y, w, h) => { t.style = own ? `position:absolute;z-index:${z};inset:0` : `position:absolute;z-index:${z};left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:grid;grid-template-columns:100%;grid-template-rows:100%`; };
BOXES.lists = (t, children) => { t.children = children; };



let modeSaid = null;
BOXES.wakes = () => drawn?.wake?.();
BOXES.stirred = (each) => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $changedAt($s2, "style")) {let $g0=$run.rule=$runs($run.thing=t);each(t);;};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s3, "text")) {let $g1=$run.rule=$runs($run.thing=t);each(t);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}};
BOXES.mine = (t) => { for (const g of glasses.values()) if (g.deep > MODE && g.things.includes(t)) return true; return false; };
BOXES.over = (x, y) => {const $r=$run.rule,$t=$run.thing;try{ sights(); $run.rule=2;const b = under(screen.main, x, y), g = b === 0 ? undefined : glasses.get(rootOf(b)); return g !== undefined && g.deep > MODE; }finally{$run.rule=$r;$run.thing=$t}};
BOXES.kind = (t) => (t["boxes/mid"] !== undefined || t["boxes/flat"] !== undefined || (FILES[2] !== null && FILES[2].of(t) !== undefined) || (FILES[3] !== null && FILES[3].of(t) !== undefined) ? 1 : t["boxes/asks"] !== undefined ? 2 : 0);



const VALS = new Float64Array(16), unread = new Set(), UNREAD = { d: ["display", P.display.words.indexOf("none")], rules: [], keys: {}, lacks: [] };
let readerAsked = null;
function styles(t) {
  const shape = parsed(t.style), reads = shape === undefined || shape.needs === true;
  if (reads && late.reads === null) late.reads = parser("style") ?? null;
  if (reads && late.reads === null) {
    unread.add(t);
    readerAsked ??= thenWakes($later("boxes/reads.mjs", () => import("./reads.mjs")), (m) => { filesCame.push(() => { late.reads = m.reads; for (const u of unread) if (u.style !== undefined) { const b = rowOf(u); while (styles(u) === false); if (b !== 0 && OF[b] === u) { ROW.i[b * ROW_WORDS + SID] = 0; marks(b, RULED); } } unread.clear(); }); });
    if (shape === undefined) { styleIs(t, UNREAD); return; }
  }
  return shape !== undefined ? styleIs(t, shape, VALS, values(t.style, VALS)) : styleIs(t, t.style);
}
const kinds = (t, bit, on) => { const b = boxOf(t); if (b !== 0 && !(KIND[b] & bit) === on) { KIND[b] ^= bit; $z(stale.n += $adds(1)); restirs(b); if (bit === TYPES) marks(b, SHAPED); } };
const ABSOLUTE = P.position.words.indexOf("absolute");



const bare = [], bareIs = new Set(), BX = new Float64Array(5), RAY = new Float64Array(11), RAYED = new Float64Array(8), bareNow = new Array(17).fill(null), bareWas = new Array(17).fill(null), bareHeld = new Array(16).fill(null);
function bares(t) {
  woke = true;
  const is = t.hover !== undefined && t.size !== undefined && t.at !== undefined && t.style === undefined && t.text === undefined && t.children === undefined;
  if (is && t.at.space !== 0) { placedBare.add(t); if (worldPosition(t, AT) && AT[0] > 0) sees(); } else if (placedN !== 0) placedBare.delete(t);
  placedN = placedBare.size;
  if (is === (bare.length !== 0 && bareIs.has(t))) { if (is) stirred = true; return; }
  stirred = true;
  if (is) { bareIs.add(t); bare.push(t); return; }
  bareIs.delete(t); bare.splice(bare.indexOf(t), 1);
  for (let p = 0; p <= 16; p++) { if (bareNow[p] === t) bareNow[p] = null; if (bareWas[p] === t) bareWas[p] = null; if (p < 16 && bareHeld[p] === t) bareHeld[p] = null; }
  const h = t.hover; if (h !== undefined && h.on) h.on = false;
}

const UNSAID = [0, 0], STOOD = { d: ["position", ABSOLUTE, "left", ["*", [HOLE, 0], ["n", 1]], "top", ["*", [HOLE, 1], ["n", 1]], "translate", [["%", -50], ["%", -50]]], rules: [], keys: {}, lacks: [] };
function seats(t) {
  if (t.style !== undefined) return;
  const a = t.text === undefined ? undefined : t.at, was = a === undefined || a.space !== 0 ? undefined : (sitedAt.get(t) ?? UNSAID);
  if (was === undefined || (a.x === was[0] && a.y === was[1])) { styleIs(t, undefined); return; }
  VALS[0] = a.x; VALS[1] = a.y; woke = true; styleIs(t, STOOD, VALS, 2);
}

const boxless = (t) => t.style === undefined && t.text === undefined && t.children === undefined, unworded = (t) => { if (t.text === undefined) { if (rowOf(t) !== 0) { if (boxless(t)) boxOver(t); else { wordsAre(t, undefined); colors(t); } } bares(t); } }, unnamed = (t) => { if (t.class === undefined) namesAre(t, undefined); }, unhovered = (t) => { if (t.hover === undefined) { kinds(t, HOVERS, false); bares(t); } };
const unscrolled = (t) => { if (t.scroll !== undefined) return; kinds(t, SCROLLS, false); longs?.unlongs(t); }, untyped = (t) => { if (t.textInput !== undefined) return; kinds(t, TYPES, false); typed?.untyped(t); };



const hearStyle = (t) => { if (t.style !== undefined) { if (OF[rowOf(t)] !== t) woke = true; if (styles(t) === false) return false; } if (bareIs.has(t)) bares(t); };

const hearText = (t) => { const say = t.text; if (say !== undefined && (rowOf(t) !== 0 || t.style !== undefined || t.at !== undefined || t["screen/own"] !== undefined)) wordsAre(t, say); if (bareIs.has(t)) bares(t); };
const hearList = (t) => { if (t.children !== undefined) { let kids = NONE; for (const k of t.children) (kids === NONE ? (kids = []) : kids).push(k); listIs(t, kids); } if (bareIs.has(t)) bares(t); };
const hearWent = () => {
  for (let i = 0; i < WENT.length; i += 2) WENT[i](WENT[i + 1]);
  WENT.length = 0;
};

const hearLost = () => { try { for (let i = 0, m; i < lost.length; i += m + 2) { const t = lost[i]; m = lost[i + 1] | 0; if (m < 0) break; if (t !== null && t !== undefined && (m !== 0 || LISTS[rowOf(t)] !== 0) && t.children === undefined) listGone(t, lost, i + 2, m); } } finally { lost.length = 0; } };
const hearClass = (t) => { if (t.class !== undefined) namesAre(t, named(t.class)); };
const hearAway = (t) => { const b = boxOf(t); if (b !== 0 && t["children/out"] !== undefined) aways(b); };
const hearHover = (t) => { if (t.hover !== undefined) kinds(t, HOVERS, true); };
const hearScroll = (t) => { if (t.scroll === undefined) return; kinds(t, SCROLLS, true); if (!asked.has(t)) asked.set(t, null); if (longsAsked === null && t.scroll.rows > 0) longsAsked = thenWakes($later("boxes/longs.js", () => import("./longs.js")), (m) => { m.begins(kinds, scrolled, undrawn); longs = m; }); };
const hearTyped = (t) => { if (t.textInput === undefined) return; kinds(t, TYPES, true); spaced(rowOf(t)); if (typed !== null) typed.keyboards(t); else typedAsks(); };


const handsOn = (b) => { let is = heldBy(OF[b]) !== 0 || ((KIND[b] & TYPES) !== 0 && OF[b]?.textInput?.focused === true) ? 2 : (KIND[b] & HOVERS) !== 0 && hovers(b) !== 0 ? 1 : 0; if (is === 2) return 2; for (let k = firstIn(b); k !== 0; k = nextTo(k)) if ((is |= handsOn(k)) === 2) return 2; return is; };

const places = (t) => { const b = boxOf(t), a = t.at; if (b !== 0 && ((FLAGS[b] & PLACED) !== 0) !== (a !== undefined && a.space !== 0)) reroots(b); };
const WENT = [], unstyled = (t) => { if (boxless(t)) boxOver(t); else seats(t); bares(t); }, unsited = (t) => { if (t.size === undefined || boxless(t)) sitedAt.delete(t); };
function reordered(t) { const b = boxOf(t); if (b) { woke = true; WENT.push(reroots, b); } }
function wents() {const $r=$run.rule,$t=$run.thing;try{
  madeBefore(reordered);
  for (const t of $goneAt($s4, "style")) {let $g2=$run.rule=$runs($run.thing=t);WENT.push(unstyled, t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s5, "text")) {let $g3=$run.rule=$runs($run.thing=t);WENT.push(unworded, t);;};$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s6, "children/out")) { woke = true; AWAYS.add(t); }
  for (const t of $goneAt($s7, "children"));
  for (const t of $goneAt($s8, "class")) {let $g4=$run.rule=$runs($run.thing=t);WENT.push(unnamed, t);;};$run.rule=$r;$run.thing=$t;
  if (reading) { for (const t of $goneAt($s9, "press")) rolesOwed = true; for (const t of $goneAt($s10, "screenReader")) rolesOwed = true; }
  for (const t of $goneAt($s11, "hover")) {let $g5=$run.rule=$runs($run.thing=t);WENT.push(unhovered, t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s12, "scroll")) {let $g6=$run.rule=$runs($run.thing=t); woke = true; WENT.push(unscrolled, t); };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s13, "textInput")) {let $g7=$run.rule=$runs($run.thing=t); woke = true; const s = t.textInput; if (s !== undefined && s.focused) { handing = handHeld = true; dropped = t; lefts(s.start, s.end, s.backward); } WENT.push(untyped, t); };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s14, "color", "text")) {let $g8=$run.rule=$runs($run.thing=t);WENT.push(colors, t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s15, "size", "style")) {let $g9=$run.rule=$runs($run.thing=t);WENT.push(unsited, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s16, "size", "text")) {let $g10=$run.rule=$runs($run.thing=t);WENT.push(unsited, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s17, "size", "children")) {let $g11=$run.rule=$runs($run.thing=t);WENT.push(unsited, t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s18, "scissor")) {let $g12=$run.rule=$runs($run.thing=t);WENT.push(cuts, t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s19, "boxes/hand")) { woke = true; byHand.push(t); }
  if (planes.size !== 0) { for (const t of $goneAt($s20, "rotation", "style")) {let $g13=$run.rule=$runs($run.thing=t);WENT.push(facing, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s21, "rotation", "text")) {let $g14=$run.rule=$runs($run.thing=t);WENT.push(facing, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s22, "rotation", "children")) {let $g15=$run.rule=$runs($run.thing=t);WENT.push(facing, t);;};$run.rule=$r;$run.thing=$t; }
  if (placedN !== 0) for (const t of $goneAt($s23, "rotation", "hover")) if (placedBare.has(t)) stirred = woke = true;
  for (const t of $goneAt($s24, "at", "style")) {let $g16=$run.rule=$runs($run.thing=t);WENT.push(places, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s25, "at", "text")) {let $g17=$run.rule=$runs($run.thing=t);WENT.push(places, t);;};$run.rule=$r;$run.thing=$t; for (const t of $goneAt($s26, "at", "children")) {let $g18=$run.rule=$runs($run.thing=t);WENT.push(places, t);;};$run.rule=$r;$run.thing=$t;
  mended($goneAt($s27, "boxes/asks")); mended($goneAt($s28, "boxes/flat")); mended($goneAt($s29, "boxes/mid")); mended($goneAt($s30, "boxes/frost"));
  if ((wasDown | fell) !== 0 || overBox() !== 0 || (typed === null ? pressed !== null : typed.typing())) for (let i = 0; i < WENT.length && !handHeld; i += 2) { const t = WENT[i + 1], b = WENT[i] === unstyled ? boxOf(t) : 0, h = b !== 0 ? handsOn(b) : 0; if (h !== 0) { handing = true; if (h === 2) handHeld = true; } }
}finally{$run.rule=$r;$run.thing=$t}}

const STYLED = new Set(), WORDED = new Set(), HOLDS = new Set(), WENTS = new Set(), SEATED = new Set(), LOSTS = new Set(), BARED = new Set(), NAMED = new Set(), AWAYS = new Set(), HOVERED = new Set(), SCROLLED = new Set(), SPACED = new Set(), TYPING = new Set(), COLORED = new Set(), SITED = new Set(), CUT = new Set(), FACED = new Set();


function toHear(of, t) {const $r=$run.rule,$t=$run.thing;try{
  toldN++;
  if (of.has(t)) againN++;
  else { $run.rule=2;if (owed !== Infinity && MARKED.n && (ROW.u[rowOf(t) * ROW_WORDS + MARKS] & OWED)) againN++; of.add(t);;$run.rule=$r; }
}finally{$run.rule=$r;$run.thing=$t}}
const HEARS = [
  [hearStyle, STYLED], [hearText, WORDED],
  [hearList, HOLDS, () => { for (const t of $changedAt($s31, "children")) { woke = true; HOLDS.add(t); } }],
  [hearWent, WENTS, () => { if (WENT.length !== 0) WENTS.add(WENT); }],
  [seats, SEATED, () => { for (const t of $changedAt($s32, 0, "text", "at")) SEATED.add(t); }],
  [hearLost, LOSTS, () => { if (lost.length !== 0) { woke = true; LOSTS.add(lost); } }],
  [bares, BARED, () => { for (const t of $changedAt($s33, 0, "hover.on", "at", "size")) BARED.add(t); }],
  [hearClass, NAMED, () => { for (const t of $changedAt($s34, "class")) NAMED.add(t); }],
  [places, SPACED, () => { for (const t of $changedAt($s35, "at.space", "style")) SPACED.add(t); for (const t of $changedAt($s36, "at.space", "text")) SPACED.add(t); for (const t of $changedAt($s37, "at.space", "children")) SPACED.add(t); }],
  
  [hearAway, AWAYS, () => {}],
  [hearHover, HOVERED, () => { for (const t of $changedAt($s38, "hover")) { woke = true; HOVERED.add(t); } }],
  [hearScroll, SCROLLED, () => { for (const t of $changedAt($s39, "scroll")) { woke = true; SCROLLED.add(t); } }],
  [hearTyped, TYPING, () => { for (const t of $changedAt($s40, "textInput")) { woke = true; TYPING.add(t); } }],
  [colors, COLORED, () => { for (const t of $changedAt($s41, "color", "text")) COLORED.add(t); }],
  [sites, SITED, () => { for (const t of $changedAt($s42, "style", "at", "size")) SITED.add(t); for (const t of $changedAt($s43, "text", "at", "size")) SITED.add(t); }],
  [cuts, CUT, () => { for (const t of $changedAt($s44, "scissor")) CUT.add(t); }],
  
  [facing, FACED, () => { if (planes.size === 0) return; for (const t of $changedAt($s45, "rotation", "style")) FACED.add(t); for (const t of $changedAt($s46, "rotation", "text")) FACED.add(t); for (const t of $changedAt($s47, "rotation", "children")) FACED.add(t); }],
];

function heard(was, late) {const $r=$run.rule,$t=$run.thing;try{
  const last = toldN; toldN = againN = 0; wents();
  
  
  for (const t of $changedAt($s48, "style")) {let $g19=$run.rule=$runs($run.thing=t);toHear(STYLED, t);;};$run.rule=$r;$run.thing=$t;
  if (handHeld) { let n = unhung(); if (n <= REMAKE_MOST) for (const t of STYLED) if (rowOf(t) === 0 && ++n > REMAKE_MOST) break; if (n > REMAKE_MOST) handHeld = false; }
  for (const t of $changedAt($s49, "text")) {let $g20=$run.rule=$runs($run.thing=t); woke = true; toHear(WORDED, t); };$run.rule=$r;$run.thing=$t;
  if (was === Infinity && !handing) {
    if (toldN >= 2 * last) over = false;
    if (late && !over) return (HEARS.length + 1) * 2 ** 24;
  }
  for (let k = 0; k < HEARS.length; k++) { const [hears, of, comes] = HEARS[k]; comes?.(); for (const t of of) { let read = true; try { read = hears(t) !== false; } finally { if (read) of.delete(t); } const left = (HEARS.length - k) * 2 ** 24 + of.size; if (!read || (left < was && draw.ends())) return left; } }
  if (reading) { for (const t of $changedAt($s50, 0, "press", "at", "size")) rolesOwed = true; for (const t of $changedAt($s51, "screenReader")) rolesOwed = true; }
  for (const t of $changedAt($s52, "boxes/hand")) { woke = true; byHand.push(t); }
  for (const t of $changedAt($s53, "boxes/began")) if (t["boxes/began"].page !== PAGE) { woke = true; told.push(t); }
  
  if (placedN !== 0) { for (const t of $changedAt($s54, "hover", "rotation")) if (placedBare.has(t)) stirred = woke = true; }
  return 0;
}finally{$run.rule=$r;$run.thing=$t}}

const sitedAt = new Map(), owedSites = [], newSites = [], SEEN = [], siteStack = []; let telling = 0, owedSitesN = 0, newSitesN = 0, siteStackN = 0, sitesMid = false;
function sites(t) {
  const b = boxOf(t); if (b === 0) return;
  
  if (FLAGS[b] & PLACED) { const top = holderOf(b), sz = t.size, was = planted.get(top), p = planes.get(top); if (was !== undefined && was !== (sz === undefined ? 0 : sz.x + 4096 * sz.y)) { planted.delete(top); toPlant[toPlantN++] = b; woke = true; } if (p !== undefined && p.deep !== (sz === undefined ? 0 : sz.z / 2)) owedPlanes.add(top); return; }
  if (sitedAt.has(t) || t.at === undefined || t.size === undefined) return;
  sitedAt.set(t, [0, 0]); newSites[newSitesN++] = t; sitesOwed = woke = true;
}


const siting = () => sitedAt.size !== 0 || typed?.offering() === true;
function sitesUnder(b) { if (siting()) { if (SEEN[b] === telling) SEEN[b] = 0; owedSites[owedSitesN++] = b; sitesOwed = true; } }
const FAR = 2 ** 23 - 1, far23 = (v) => (v !== v ? 0 : v > FAR ? FAR : v < -FAR ? -FAR : v);
function tellsSites(ends) {
  sitesOwed = false; if (!sitesMid) telling++; sitesMid = false;
  while (siteStackN !== 0 || owedSitesN !== 0) {
    const b = siteStackN !== 0 ? siteStack[--siteStackN] : owedSites[--owedSitesN];
    if (SEEN[b] === telling || (FLAGS[b] & ENDED) !== 0) continue;
    SEEN[b] = telling;
    const t = OF[b]; if (t !== undefined) { const was = sitedAt.get(t); if (was !== undefined) tellsSite(t, b, was); typed?.moved(b); }
    for (let k = firstIn(b); k !== 0; k = nextTo(k)) siteStack[siteStackN++] = k;
    if ((siteStackN !== 0 || owedSitesN !== 0) && ends?.()) { sitesOwed = sitesMid = true; return false; }
  }
  while (newSitesN !== 0) {
    const t = newSites[--newSitesN], b = boxOf(t), was = sitedAt.get(t);
    if (b !== 0 && was !== undefined && SEEN[b] !== telling) { SEEN[b] = telling; tellsSite(t, b, was); }
    if (newSitesN !== 0 && ends?.()) { sitesOwed = sitesMid = true; return false; }
  }
  return true;
}
function tellsSite(t, b, was) {
  const a = t.at, sz = a === undefined ? undefined : t.size;
  if (sz === undefined) { sitedAt.delete(t); return; }
  if (a.x !== was[0] || a.y !== was[1] || ROW.i[b * ROW_WORDS + SID] === 0) return;
  const o = b * BOX_WORDS, w = BOX.f[o + W], h = BOX.f[o + H], top = rootOf(b), g = glasses.get(top);
  if (g !== undefined) {
    if (a.space !== 0) return;
    glassOf(b, w / 2, h / 2);
    const x = far23(HIT[0]), y = far23(HIT[1]); if (a.x !== x) a.x = x; if (a.y !== y) a.y = y; if (a.z !== g.deep) a.z = g.deep; was[0] = a.x; was[1] = a.y;
    if (sz.x !== w) sz.x = w; if (sz.y !== h) sz.y = h;
  } else if (planted.has(top)) {
    const on = OF[firstIn(top)]; if (on === undefined || on === t) return;
    let at = a; if (at.parent !== on) { t.at = [on, 0, 0, 0]; at = t.at; }
    glassOf(b, w / 2, h / 2);
    const x = (HIT[0] - BOX.f[top * BOX_WORDS + W] / 2) * CM, y = (BOX.f[top * BOX_WORDS + H] / 2 - HIT[1]) * CM; if (at.x !== x) at.x = x; if (at.y !== y) at.y = y; was[0] = at.x; was[1] = at.y;
    if (sz.x !== w * CM) sz.x = w * CM; if (sz.y !== h * CM) sz.y = h * CM;
  }
}






const stands = () => $spawnAt($s55, { at: [0, 0, 0, 0], "boxes/asks": 0 });
let stage = stands();

const FOUR = new Float64Array(4);
function corners(b, l, u, r, d) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let c = 0; c < 4; c++) { glassOf(b, c & 1 ? r : l, c & 2 ? d : u); if (HIT[0] < x0) x0 = HIT[0]; if (HIT[0] > x1) x1 = HIT[0]; if (HIT[1] < y0) y0 = HIT[1]; if (HIT[1] > y1) y1 = HIT[1]; }
  FOUR[0] = x0; FOUR[1] = y0; FOUR[2] = x1; FOUR[3] = y1;
}
const LINED = [], LB = new Float64Array(4 * 256), LD = new Float64Array(4), owedLines = [], LSEEN = []; let owedLinesN = 0;
let watched = false, linesAll = false, lined = 0, lining = 0;
function linesUnder(b) { if (reading) rolesOwed = true; if (watched) { if (LSEEN[b] === lining) LSEEN[b] = 0; owedLines[owedLinesN++] = b; linesOwed = true; } }


const ASKED = 0x3ffff, LINING = 0x80000, READ = 0x400000;
let counted = 0, countOwed = false, census = null, censusAsked = null;

const going = (b) => { const motion = motions[b]; return motion !== undefined && motion.until !== Infinity; };
function counts() { if (census !== null) { countOwed = false; census(counted, glassRoots, going); } else censusAsked ??= thenWakes($later("boxes/census.js", () => import("./census.js")), (m) => { census = m.census; linesOwed = true; }); }

const LOOKS = 0x200000, LENS = 0x100000;
let looking = false, lens = null, lensAsked = null;
function looks() {const $r=$run.rule,$t=$run.thing;try{ if (looking && lens === null) return void (lensAsked ??= thenWakes($later("boxes/lens.js", () => import("./lens.js")), (m) => { filesCame.push(() => { lens = m; looks(); }); })); $run.rule=2;GLASS.lens = looking ? lens.leaves : null; asksWas = -1;;$run.rule=$r; for (let b = 1; b < most; b++) if ((OF[b] !== undefined || SAID[b] !== undefined) && holderOf(b) !== 0) owesBox(b); }finally{$run.rule=$r;$run.thing=$t}}


const READS = 0x800000;
let roles = null, rolesAsked = null;
function tellsRoles() { if (roles !== null) { rolesOwed = false; if (roles.roles(glassRoots, types)) tells(); if (laid.keyed !== null) rolesOwed = true; } else rolesAsked ??= thenWakes($later("boxes/roles.js", () => import("./roles.js")), (m) => { roles = m; }); }
function lineIs(b, k, x, y, w, h) {
  const all = (LINED[b] ??= []), t = all[k];
  if (!(w > 0 && h > 0)) { if (t) { destroy(t); all[k] = null; lined--; } return; }
  if (!t) { all[k] = $spawnAt($s56, { "boxes/line": { x, y, width: w, height: h } }); lined++; return; }
  const l = t["boxes/line"]; if (l.x !== x) l.x = x; if (l.y !== y) l.y = y; if (l.width !== w) l.width = w; if (l.height !== h) l.height = h;
}

const unlines = (b, n) => { const all = LINED[b]; if (all === undefined || all.length <= n) return; for (let k = n; k < all.length; k++) lineIs(b, k, 0, 0, 0, 0); all.length = n; };
const lineStack = []; let lineStackN = 0, linesAt = 1, linesMid = false;
const linesHold = (on) => { const a = stage["boxes/asks"]; if (a == null) return; const to = on ? a | LINING : a & ~LINING; if (to !== a) asksWas = stage["boxes/asks"] = to; };
function tellsLines() {
  linesOwed = false; if (linesMid) asker?.due?.(true); else lining++; linesMid = false;
  if (countOwed) counts();
  if (linesAll) {
    if (watched || lined !== 0) for (const end = Math.max(most, LINED.length); linesAt < end; ) { lineOf(linesAt++); if (linesAt < end && draw.ends()) { linesOwed = linesMid = true; linesHold(true); return; } }
    linesAll = false; linesAt = 1; owedLinesN = lineStackN = 0; linesHold(false); return;
  }
  while (lineStackN !== 0 || owedLinesN !== 0) {
    if (lineStackN === 0) {
      const b = owedLines[--owedLinesN]; if (LSEEN[b] === lining) continue;
      const vis = watched && b < most && (FLAGS[b] & ENDED) === 0 && onGlass(b) && shows(b) ? 1 : 0;
      if (vis === 0 && lined === 0) continue;
      lineStack[lineStackN++] = (b << 1) | vis;
    }
    const v = lineStack[--lineStackN], b = v >>> 1, vis = v & 1; if (LSEEN[b] === lining) continue; LSEEN[b] = lining;
    lineOf(b, vis === 1);
    for (let k = firstIn(b); k !== 0; k = nextTo(k)) { const kv = vis !== 0 && displays(k) ? 1 : 0; if (kv !== 0 || lined !== 0) lineStack[lineStackN++] = (k << 1) | kv; }
    if ((lineStackN !== 0 || owedLinesN !== 0) && draw.ends()) { linesOwed = linesMid = true; linesHold(true); return; }
  }
  linesHold(false);
}

function shows(b) { while (b !== 0 && displays(b)) b = holderOf(b); return b === 0; }
function lineOf(b, vis) {const $r=$run.rule,$t=$run.thing;try{
  let n = 0;
  if (watched && b < most && (FLAGS[b] & ENDED) === 0 && ROW.i[b * ROW_WORDS + SID] !== 0) {
    const t = OF[b], hasPress = t !== undefined && t.press !== undefined, hasSaid = SAID[b] !== undefined && (t !== undefined || (FLAGS[b] & MADE) !== 0);
    if ((hasPress || hasSaid) && (vis !== undefined ? vis : onGlass(b) && shows(b))) {
      $run.rule=2;if (hasPress && spans(b, 0, LD, false, true) && (LD[0] > 0 || LD[1] > 0 || LD[2] < GLASS.wide || LD[3] < GLASS.high)) { n = 1; LB[0] = LB[1] = 0; LB[2] = BOX.f[b * BOX_WORDS + W]; LB[3] = BOX.f[b * BOX_WORDS + H]; }
      else if (hasSaid && spans(b, 0, LD, false, 3)) n = linesOf(b, LB);
      for (let k = 0; k < n; k++) {
        
        corners(b, LB[k * 4], LB[k * 4 + 1], LB[k * 4] + LB[k * 4 + 2], LB[k * 4 + 1] + LB[k * 4 + 3]);
        const x0 = Math.max(LD[0], FOUR[0]), y0 = Math.max(LD[1], FOUR[1]), x1 = Math.min(LD[2], FOUR[2]), y1 = Math.min(LD[3], FOUR[3]);
        lineIs(b, k, Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(y1 - y0));
      };$run.rule=$r;
    }
  }
  $run.rule=2;unlines(b, n);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


const LAB = [0, 0, 0, 1];
function colors(t) {
  const c = t.text === undefined ? undefined : t.color; if (c === undefined) { colorIs(t, undefined); return; }
  const h = (c.h * Math.PI) / 180; LAB[0] = c.l; LAB[1] = c.c * Math.cos(h); LAB[2] = c.c * Math.sin(h); colorIs(t, fromLab(LAB));
}

const cutBy = (b) => (FLAGS[b] & ROOTED) !== 0 ? (FLAGS[b] & GLASSED) !== 0 && glasses.get(holderOf(b))?.own === b : (BOX.u[b * BOX_WORDS + BITS] & BIT_CUTS) !== 0;




function cuts(t) {
  woke = true;
  const b = boxOf(t); if (b === 0) { if (bareIs.has(t)) stirred = true; return; }
  if ((FLAGS[b] & (ENDED | PLACED)) !== 0 || holderOf(b) === 0) return;
  if (FLAGS[b] & ROOTED) { marks(b, INKED); return; }
  const sc = t.scissor, had = cutBy(b), is = sc !== undefined && sc.z > 0;
  if (!is && !had) return;
  if (is) cutsBox(b, sc.x, sc.y, sc.z, sc.w); else uncuts(b); owesUnder(b); unbounds(b); $z(stale.n += $adds(1)); stirred = true;
}


const CURSOR = P["cursor"].w, WP = new Float64Array(7), TN = new Float64Array(9), MIDST = new Float64Array(4);
let cursor = "", cursors = null, cursorAsked = null, RX = 0, RY = 0, fore = 0;


const POSITION = P.position.w;

const DEEP = 2 ** 23 - 4;


const SEQ = 8192;
let seqN = 0; const seqs = new Map();
function seq_(k) { let n = seqs.get(k); if (n === undefined) seqs.set(k, (n = (seqN += 2) % SEQ)); return n; }
const LAYERS = Math.floor((DEEP - MODE - 1) / SEQ / 2) - 1;
function depthOf(k) {
  const sid = ROW.i[k * ROW_WORDS + SID], hers = OF[k] !== undefined && BOXES.from !== null && BOXES.from(OF[k]), most = hers ? LAYERS : DEEP, z = sid === 0 || LAY.u[S.lay[sid] * LAY_WORDS + POSITION] === 0 ? 0 : Math.max(-most, Math.min(most, zOf(k)));
  return hers ? MODE + 1 + SEQ * (z + LAYERS) + seq_(k) : z;
}

const planeOf = (t) => (t.rotation === undefined ? turned(mainCamera, WP, TN) && worldPosition(t, WP) : turned(t, WP, TN)), beforeOf = (t) => (t.rotation === undefined || t.size === undefined ? 0 : t.size.z / 2 + 0.002);



function meets(b, space, ox, oy, oz, dx, dy, dz) {
  const t = OF[b], faces = t.rotation === undefined;
  if (!planeOf(t) || WP[0] !== space) return -1;
  ox -= WP[1]; oy -= WP[2]; oz -= WP[3];
  const into = dx * TN[6] + dy * TN[7] + dz * TN[8], side = faces || into < 0 ? 1 : -1, deep = beforeOf(t);
  const s = (deep * side - (ox * TN[6] + oy * TN[7] + oz * TN[8])) / into; if (!(s >= 0)) return -1;
  const x = ox + s * dx, y = oy + s * dy, z = oz + s * dz, top = holderOf(b) * BOX_WORDS;
  RX = ((x * TN[0] + y * TN[1] + z * TN[2]) * side) / CM + BOX.f[top + W] / 2; RY = -(x * TN[3] + y * TN[4] + z * TN[5]) / CM + BOX.f[top + H] / 2;
  return s;
}






let BARE = null; const fits = (t) => { const z = t.size; if (z === undefined || !worldPosition(t, AT)) return false; BX[2] = z.x; BX[3] = z.y; return true; };
function rayed() {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;pointer.ray(RAY); if (RAY[0] !== -1) RAY[7] = Infinity;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}
function crosses(finger, least) {const $r=$run.rule,$t=$run.thing;try{
  for (const b of hearers) {$run.rule=2;if ((FLAGS[b] & (PLACED | ENDED)) === PLACED && meets(b, RAY[0], RAY[1], RAY[2], RAY[3], RAY[4], RAY[5], RAY[6]) >= 0 && actOf(under(holderOf(b), RX, RY), finger) >= least) return true;;$run.rule=$r;};$run.rule=$r;
  return false;
}finally{$run.rule=$r;$run.thing=$t}}
function sighted() {const $r=$run.rule,$t=$run.thing;try{
  BARE = null; rayed(); if (!(RAY[0] > 0)) return 0;
  
  $run.rule=2;if (draws && !here()) { if (hearers.size && (!pointer.touch || crosses(true, 1))) sees(); return 0; }
  const seen = ahead(RAY); let best = 0, plane = false, least = Infinity, hx = 0, hy = 0;
  const all = draws ? null : [...stood.values()];
  for (let i = draws ? 1 : all.length; i-- > 0; ) {
    const b = !draws ? all[i] : seen === null || seen === undefined ? 0 : rowOf(seen);
    if (b === 0 || (draws && OF[b] !== seen) || (FLAGS[b] & (PLACED | ENDED)) !== PLACED) continue;
    plane = draws; const s = meets(b, RAY[0], RAY[1], RAY[2], RAY[3], RAY[4], RAY[5], RAY[6]);
    if (s >= 0 && s < least) { const top = holderOf(b), hit = under(top, RX, RY); if (hit !== 0) { best = hit; least = s; hx = HIT[0]; hy = HIT[1]; PT[0] = top; PT[1] = RX; PT[2] = RY; } }
  }
  
  if (!draws) RAY[7] = least;
  let next = Infinity;
  for (const t of placedBare) {
    if (!fits(t) || AT[0] !== RAY[0]) continue;
    box(AT, BX); const n = plane || seen === null ? Infinity : nth(t, seen);
    if (n < next) { next = n; BARE = t; RAY[7] = -Infinity; } else if (along(t, AT, BX, RAY)) BARE = t;
  }
  if (BARE !== null) return 0;
  HIT[0] = hx; HIT[1] = hy; return best;
}finally{$run.rule=$r;$run.thing=$t}}
const rays = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;const b = sighted(); bareNow[16] = BARE; return b; }finally{$run.rule=$r;$run.thing=$t}};

let wasSeen = null; const PLANE_WAS = new Float64Array(13).fill(NaN);
function resighted() {const $r=$run.rule,$t=$run.thing;try{
  rayed(); const seen = ahead(RAY); let is = seen !== wasSeen; wasSeen = seen;
  for (let i = 0; i < 8; i++) if (RAYED[i] !== RAY[i] && RAY[i] === RAY[i]) { RAYED[i] = RAY[i]; is = true; }
  if (hearers.size !== 0) {
    $run.rule=2;if (draws) {
      const b = seen === null || seen === undefined ? 0 : rowOf(seen);
      if (b !== 0 && OF[b] === seen && (FLAGS[b] & (PLACED | ENDED)) === PLACED && planeOf(seen)) {
        for (let i = 0; i < 4; i++) if (PLANE_WAS[i] !== WP[i]) { PLANE_WAS[i] = WP[i]; is = true; }
        for (let i = 0; i < 9; i++) if (PLANE_WAS[4 + i] !== TN[i]) { PLANE_WAS[4 + i] = TN[i]; is = true; }
      }
    } else if (stood.size !== 0) {
      let s0 = 0, s1 = 0, s2 = 0;
      for (const b of stood.values()) if ((FLAGS[b] & (PLACED | ENDED)) === PLACED && planeOf(OF[b])) { s0 += WP[0] + WP[1] * 3 + WP[2] * 7 + WP[3] * 11; s1 += TN[0] + TN[1] * 3 + TN[2] * 7 + TN[3] * 11 + TN[4] * 13; s2 += TN[5] + TN[6] * 3 + TN[7] * 7 + TN[8] * 11; }
      if (PLANE_WAS[0] !== s0 || PLANE_WAS[1] !== s1 || PLANE_WAS[2] !== s2) { PLANE_WAS[0] = s0; PLANE_WAS[1] = s1; PLANE_WAS[2] = s2; is = true; }
    };$run.rule=$r;
  }
  return is;
}finally{$run.rule=$r;$run.thing=$t}}
const ray = () => (hearers.size === 0 && placedN === 0 ? null : rays);

const lies = (b) => { const g = glasses.get(rootOf(b)); return g === undefined ? undefined : g.deep + spotOf(b) / 16777216; };

function bareAt(x, y) {const $r=$run.rule,$t=$run.thing;try{
  let best = null, z = -Infinity;
  for (let i = 0; i < bare.length; i++) {
    const t = bare[i]; if (!fits(t) || AT[0] !== 0) continue;
    box(AT, BX);
    const c = lain(t, BX, x, y); if (c !== -Infinity && c >= z) { z = c; best = t; }
  }
  if (best === null) return null;
  $run.rule=2;const b = under(GLASS_BOX, x, y); return b !== 0 && !(lies(b) <= z) ? null : best;
}finally{$run.rule=$r;$run.thing=$t}}

function baresOver(down) {const $r=$run.rule,$t=$run.thing;try{
  const none = pointer.touch || isGone(down); let veil = 0; rayed();
  for (let p = 0; p <= 16; p++) { bareWas[p] = bareNow[p]; bareNow[p] = null; }
  for (let p = 0; p < 16; p++) {$run.rule=$r;
    
    if (p === 0 ? none && (down & 1) === 0 : ((down >>> p) & 1) === 0) continue;
    $run.rule=2;const best = bareAt(XS[p], YS[p]); if (best !== null) { bareNow[p] = best; veil |= 1 << p; };$run.rule=$r;
  };$run.rule=$r;
  return veil;
}finally{$run.rule=$r;$run.thing=$t}}


function baresTold(t) {const $r=$run.rule,$t=$run.thing;try{
  if (t === null) return; const h = t.hover; if (h === undefined) return;
  let is = bareNow[16] === t, by = is ? 0 : -1;
  for (let k = 16; k-- > 0; ) if (bareNow[k] === t) { is = true; by = k; }
  for (let k = 0; k < 16; k++) if (bareHeld[k] === t) by = k;
  if (h.on !== is) h.on = is;
  if (by < 0 || !fits(t)) return;
  if (box(AT, BX) === 0) { const w = BX[2] - BX[0], tall = BX[3] - BX[1]; $run.rule=2;h.x = w > 0 ? (XS[by] - BX[0]) / w : 0; h.y = tall > 0 ? (BX[3] - YS[by]) / tall : 0; return; }
  if (by !== 0 || AT[0] !== RAY[0]) return;
  RAY[7] = Infinity; along(t, AT, BX, RAY);
  const R = ALONG, c = Math.cos(R[6]), n = Math.sin(R[6]), oz = R[0] * n + R[2] * c, dz = R[3] * n + R[5] * c, u = -oz / dz;
  if (dz !== 0 && R[7] > 0 && R[8] > 0) { $run.rule=2;h.x = ((oz < 0 ? -1 : 1) * ((R[0] + u * R[3]) * c - (R[2] + u * R[5]) * n)) / (2 * R[7]) + 0.5; h.y = (R[1] + u * R[4]) / (2 * R[8]) + 0.5;;$run.rule=$r; }
}finally{$run.rule=$r;$run.thing=$t}}
function baresTell(lands, lifts) {
  for (let p = 0; p < 16; p++) if (((lands >>> p) & 1) === 1) bareHeld[p] = bareNow[p] ?? (p === 0 ? bareNow[16] : null);
  for (let p = 0; p <= 16; p++) { if (bareWas[p] !== bareNow[p]) baresTold(bareWas[p]); baresTold(bareNow[p]); if (p < 16) { if (bareHeld[p] !== bareNow[p]) baresTold(bareHeld[p]); if (((lifts >>> p) & 1) === 1) bareHeld[p] = null; } }
}





laid.where = (t) => { const b = boxOf(t); if (!listedOnce || b === 0) return -1; const top = rootOf(b); return glasses.has(top) ? 0 : stood.has(top) ? 1 : 2; };

laid.middle = (t, out) => {
  const b = boxOf(t); if (b === 0) return t.at === undefined && (t.style !== undefined || t.text !== undefined || t.children !== undefined) ? LATE : -1;
  const root = rootOf(b), flat = glasses.has(root), o = (flat ? GLASS_BOX : root) * BOX_WORDS, wide = BOX.f[o + W], high = BOX.f[o + H]; let late = false;
  for (let k = b; k !== root; k = holderOf(k)) if (ROW.i[k * ROW_WORDS + SID] === 0) late = true; else if (!displays(k)) return k === b ? "it is display: none" : "a box that holds it is display: none";
  if (late) return LATE;
  if (!spanned(b)) { uncut(b); return !(FOUR[2] > FOUR[0] && FOUR[3] > FOUR[1]) ? "it has no size" : brings(b, false) ? AWAY : "a box that holds it, or a scissor, cuts it off"; }
  if (flat) { const x0 = Math.max(0, MIDST[0]), y0 = Math.max(0, MIDST[1]), x1 = Math.min(wide, MIDST[2]), y1 = Math.min(high, MIDST[3]); out[0] = 0; out[1] = (x0 + x1) / 2; out[2] = (y0 + y1) / 2; return x1 > x0 && y1 > y0 ? 1 : "it lies off the glass"; }
  const on = OF[firstIn(root)]; if (on === undefined || !planeOf(on)) return LATE;
  const side = on.rotation === undefined || mainCamera === null || !worldPosition(mainCamera, AT) || (AT[1] - WP[1]) * TN[6] + (AT[2] - WP[2]) * TN[7] + (AT[3] - WP[3]) * TN[8] > 0 ? 1 : -1;
  const x = ((MIDST[0] + MIDST[2] - wide) / 2) * CM * side, y = ((high - MIDST[1] - MIDST[3]) / 2) * CM, z = beforeOf(on) * side; out[0] = WP[0];
  for (let i = 0; i < 3; i++) out[1 + i] = WP[1 + i] + TN[i] * x + TN[3 + i] * y + TN[6 + i] * z;
  return 1;
};

const LATE = "it is not laid out: it was made in this tick, or no list holds it now", AWAY = "its list has scrolled it away", uncut = (b) => corners(b, 0, 0, BOX.f[b * BOX_WORDS + W], BOX.f[b * BOX_WORDS + H]);

const inOwn = (d, size, stands) => (stands > 0 ? (d * size) / stands : d);
function brings(b, does) {
  let is = false;
  for (let u = holderOf(b); u !== 0; u = holderOf(u)) {
    const o = u * BOX_WORDS; if (!scrolling(u)) continue;
    uncut(b); const x0 = FOUR[0], y0 = FOUR[1], x1 = FOUR[2], y1 = FOUR[3]; uncut(u);
    const dx = x0 < FOUR[0] ? x0 - FOUR[0] : x1 > FOUR[2] ? x1 - FOUR[2] : 0, dy = y0 < FOUR[1] ? y0 - FOUR[1] : y1 > FOUR[3] ? y1 - FOUR[3] : 0;
    if ((dx !== 0 || dy !== 0) && (!does || scrolls(u, BOX.f[o + SX] + inOwn(dx, BOX.f[o + W], FOUR[2] - FOUR[0]), BOX.f[o + SY] + inOwn(dy, BOX.f[o + H], FOUR[3] - FOUR[1])))) is = true;
  }
  return is;
}
laid.comes = (t, why = AWAY) => { const b = boxOf(t), is = !aside && why === AWAY && b !== 0 && brings(b, true); if (is) tells(); return is; };

const lags = (b, part) => { if (partOf(b) > part || (part === 0 && rich(b))) return true; for (let k = firstIn(b); k !== 0; k = nextTo(k)) if (lags(k, part)) return true; return false; };
laid.bare = (t) => {const $r=$run.rule,$t=$run.thing;try{ const r = boxOf(t); if (r === 0 || aside) return true; if (!draws) return false; const root = rootOf(r), g = glasses.get(root); if (g === undefined ? waiters.has(root) : g.part < g.asks && lags(r, g.part)) return true; $run.rule=2;for (let i = 1; i < shown.length; i++) if (!lacked.has(shown[i]) && (shown[i].sized.size === 0 || coming(shown[i]))) for (const b of shown[i].by) for (let k = b; k !== 0; k = holderOf(k)) if (k === r) return true; return false; }finally{$run.rule=$r;$run.thing=$t}};
laid.lies = (t, out) => { uncut(rowOf(t)); for (let i = 0; i < 4; i++) out[i] = FOUR[i]; };

const EVENTS = P["pointer-events"].w, OPACITY = P.opacity.w, inkOf = (b) => BOX.u[b * BOX_WORDS + INKS] * INK_WORDS;
function met(b) { if (INK_ROWS.u[inkOf(b) + EVENTS] === 0) return true; for (let k = firstIn(b); k !== 0; k = nextTo(k)) if (met(k)) return true; return false; }
const unseen = (b) => { let is = (BOX.u[b * BOX_WORDS + BITS] & BIT_HIDDEN) !== 0; for (let k = b; k !== 0 && !is; k = holderOf(k)) is = inkOf(k) !== 0 && INK_ROWS.f[inkOf(k) + OPACITY] === 0; return is; };
laid.deaf = (t) => {
  let b = boxOf(t); if (b === 0 || met(b)) return 0;
  for (; b !== 0; b = holderOf(b)) { const is = saying(b, "pointer-events"); if (is !== undefined && is !== "inherit" && is !== "unset") return OF[b] ?? 0; }
  return 0;
};
laid.deafs = (f) => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $havingAt($s57, "press")) {let $g21=$run.rule=$runs($run.thing=t); const by = laid.deaf(t); if (by !== 0 && by !== t && !unseen(rowOf(t))) f(t, by); };$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}};

laid.of = (t, x, y) => {const $r=$run.rule,$t=$run.thing;try{
  const b = boxOf(t); if (b === 0) return undefined;
  const z = lies(b); if (z === undefined) return undefined; sights();
  $run.rule=2;return front(GLASS_BOX, b, x, y) ? z : -Infinity;
}finally{$run.rule=$r;$run.thing=$t}};

laid.hides = (t, x, y) => {const $r=$run.rule,$t=$run.thing;try{
  sights(); $run.rule=2;const b = boxOf(t), k = under(GLASS_BOX, x, y); if (b === 0 || !onGlass(b)) return OF[k];
  if ((BOX.u[b * BOX_WORDS + BITS] & BIT_HIDDEN) !== 0) return "it is visibility: hidden";
  return k !== 0 && lies(k) > lies(b) ? OF[k] : INK_ROWS.u[inkOf(b) + EVENTS] !== 0 ? "it says pointer-events: none" : "a clip-path or a scissor cuts its middle out";
}finally{$run.rule=$r;$run.thing=$t}};
laid.along = (t, r) => {const $r=$run.rule,$t=$run.thing;try{
  const b = boxOf(t); if (b === 0) return false;
  let top = b; for (let u = holderOf(top); u !== 0 && holderOf(u) !== 0; u = holderOf(top)) top = u;
  const s = meets(top, r[0], r[1], r[2], r[3], r[4], r[5], r[6]); $run.rule=2;if (s < 0 || s > r[7] || !front(holderOf(top), b, RX, RY)) return false;
  const rank = spotOf(b); if (s === r[7] && rank < fore) return false;
  r[7] = s; fore = rank; return true;
}finally{$run.rule=$r;$run.thing=$t}};
laid.lands = (t, k, x, y) => { const b = rowOf(t); return b !== 0 && landsOn(b, k, x, y); };
laid.shelf = shelf;
laid.slid = slidNow;
laid.typing = () => typed !== null && typed.typing();
laid.at = (x, y, finger) => {const $r=$run.rule,$t=$run.thing;try{ sights(); $run.rule=2;return bare.length !== 0 && bareAt(x, y) !== null ? 1 : listedOnce ? actOf(under(GLASS_BOX, x, y), finger) : 0; }finally{$run.rule=$r;$run.thing=$t}};
laid.midway = () => aside;
laid.ended = (t) => { const b = boxOf(t); return b !== 0 && fallen(b); };
laid.over = (finger, any) => {const $r=$run.rule,$t=$run.thing;try{
  if (hearers.size === 0) return 0;
  if (!any) {$run.rule=2;return actOf(sighted(), finger);}
  $run.rule=2;rayed();
  return crosses(finger, 2) ? 2 : 0;
}finally{$run.rule=$r;$run.thing=$t}};

$run.rule=2;addEventListener("wheel", (e) => {const $r=$run.rule,$t=$run.thing;try{
  sights(); const x = sight.on ? pointer.x : e.clientX, y = sight.on ? pointer.y : e.clientY;
  $run.rule=2;if (bare.length !== 0 && bareAt(x, y) !== null) return;
  let b = under(GLASS_BOX, x, y); if (b === 0 && hearers.size !== 0) b = sighted();
  if (b !== 0 && rolls(b, 1)) rolled += page.wheel();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}, true);

let left = false;;$run.rule=3; for (const type of ["mouseout", "mouseover"]) addEventListener(type, () => { left = type === "mouseout"; stirred = woke = true; drawn?.wake?.(); }, true);
const isGone = (down) => left && down === 0 && !pointer.touch && !document.pointerLockElement;
function tells() {
  for (let i = 0; i < SAYS.length; i += 4) {
    const b = SAYS[i], what = SAYS[i + 1];
    if (what === TYPE || what === STILL) { types(b, SAYS[i + 2], SAYS[i + 3], what === STILL); continue; }
    const t = OF[b]; if (t === undefined) continue;
    if (what === HAD) { saysHad(t, b, handOn(b)); continue; }
    if (what === DRAG) { typed?.drags(t, b, SAYS[i + 2], SAYS[i + 3]); continue; }
    if (what === HOVER) { const h = t.hover; if (h === undefined) continue; if (!h.on) h.on = true; const x = SAYS[i + 2]; if (x === x) { h.x = x; h.y = SAYS[i + 3]; } }
    else if (what === UNHOVER) { const h = t.hover; if (h !== undefined && h.on) h.on = false; }
    else if (what === SCROLL) { KIND[b] &= ~STAYS; slid(b); }
  }
  SAYS.length = 0; coasting = true; woke = true; drawn?.wake?.();
}

let veiled = 0;
function veils(down, lands) {const $r=$run.rule,$t=$run.thing;try{ let v = 0; for (let p = 0; p < 16; p++) {$run.rule=2;v |= ((down & ~lands) >>> p) & 1 ? veiled & (1 << p) : BOXES.over(XS[p], YS[p]) ? 0 : 1 << p;;$run.rule=$r;};$run.rule=$r; return (veiled = v); }finally{$run.rule=$r;$run.thing=$t}}

const buttoned = new Map();
function pressed_(lands, lifts) {const $r=$run.rule,$t=$run.thing;try{
  for (let p = 0; p < 16; p++) {$run.rule=$r;
    const bit = 1 << p;
    if (lifts & bit) { const t = buttoned.get(p); $run.rule=2;buttoned.delete(p); if (t !== undefined && t.press !== undefined) { t.press.held = 0; t.press.released = 1; edges.push(t); };$run.rule=$r; }
    if (!(lands & bit) || (veiled & bit) !== 0) continue;
    $run.rule=2;for (let k = under(GLASS_BOX, XS[p], YS[p]); k !== 0; k = holderOf(k)) { const t = OF[k]; if (t !== undefined && t.press !== undefined) { t.press.held = 1; t.press.pressed = 1; edges.push(t); buttoned.set(p, t); break; } };$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const sights = () => {const $r=$run.rule,$t=$run.thing;try{ const on = !me?.god && aimed(); $run.rule=2;if (sight.on !== on) sight.on = on;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

export function hand(now, late) {const $r=$run.rule,$t=$run.thing;try{
  
  if (edges.length !== 0) { for (const t of edges) if (t.press !== undefined) { $run.rule=2;t.press.pressed = 0; t.press.released = 0;;$run.rule=$r; };$run.rule=$r; edges.length = 0; }
  if (!aside) { clockWas = clock; clock = now; pointClock.now = now; }
  
  const god = me?.god ? BOXES.hand : null;
  if (!aside && coasting && (coasting = coasts(now))) tells();
  let down = 0; $run.rule=2;const x = +(god === null ? pointer.x : god.x()), y = +(god === null ? pointer.y : god.y()); if (!aligned || x !== lastX || y !== lastY) { aligned = false; if (XS[0] !== x && (x === x || XS[0] === XS[0])) XS[0] = x; if (YS[0] !== y && (y === y || YS[0] === YS[0])) YS[0] = y; }
  
  const held = wasDown !== 0 || (god === null ? pointers[0].buttons : god.buttons()) !== 0, rests = held ? "tick" : calm;
  if (held) {
    sights();
    if (god === null) { for (let i = 0; i < 16; i++) { const p = pointers[i], is = p.buttons; if ((is & 1) === 0 || is >= 65536 || (i === 0 && (is & 1792) !== 0 && !p.taken && under(GLASS_BOX, XS[0], YS[0]) === 0)) continue; down |= 1 << i; XS[i] = p.x; YS[i] = p.y; } }
    else for (let i = 0; i < 16; i++) { if ((god.fd(i) & 1) === 0) continue; down |= 1 << i; XS[i] = god.fx(i); YS[i] = god.fy(i); }
  }
  
  if (aside && (owed < STAGE || owed >= 2 * STAGE)) {
    for (let i = 0, lifts = wasDown & ~down & ~rose, lands = down & ~fell & (~wasDown | rose); i < 16; i++) { if ((lifts >>> i) & 1) { rose |= 1 << i; FELL[32 + i] = XS[i]; FELL[48 + i] = YS[i]; } if ((lands >>> i) & 1) { fell |= 1 << i; FELL[i] = XS[i]; FELL[16 + i] = YS[i]; } }
    
    return (fell !== 0 && late) || 1;
  }
  if ((fell | rose) !== 0) for (let i = 0; i < 16; i++) {
    const bit = 1 << i, lifted = (rose & bit) !== 0; if (lifted && (down & ~fell & bit) !== 0) { fell |= bit; FELL[i] = XS[i]; FELL[16 + i] = YS[i]; }
    if (lifted) { rose &= ~bit; down &= ~bit; XS[i] = FELL[32 + i]; YS[i] = FELL[48 + i]; } else if ((fell & bit) !== 0) { fell &= ~bit; if ((down & bit) === 0) { down |= bit; XS[i] = FELL[i]; YS[i] = FELL[16 + i]; } }
  }
  const wheel = god === null ? rolled : god.wheel(), touch = god === null ? pointer.touch : god.touch(); rolled = 0;
  
  if (down !== 0 || !touch) if ((hearers.size !== 0 || placedN !== 0) && resighted()) stirred = true;
  
  if (down === wasDown && wheel === 0 && (down === 0 ? touch || (x !== x && lastX !== lastX && hearers.size === 0 && placedN === 0) || (x === lastX && y === lastY && !stirred) : down === 1 && god === null && XS[0] === lastX && YS[0] === lastY && !stirred && pointClock.busy === 0 && movers.length === 0)) return (down !== 0 || !touch ? hearers.size : 0) + placedN + coasting || rests;
  if (!held) sights();
  const lands = down & ~wasDown, lifts = wasDown & ~down; wasDown = down; lastX = XS[0]; lastY = YS[0]; aligned = true; stirred = false;
  const some = god === null && bare.length !== 0; let veil = some ? baresOver(down) : 0;
  if (god !== null) veil = veils(down, lands);
  if (isGone(down)) veil |= 1;
  
  points(GLASS_BOX, XS, YS, down, lands, lifts, 0, wheel, touch, now, (lands & 1) !== 0 && (pointers[0].buttons & 1792) !== 0 && pointers[0].taken ? null : ray(), veil, lifts === 0 ? 0 : page.canceled());
  if (some) baresTell(lands, lifts);
  if (god !== null) pressed_(lands, lifts);
  
  if (SAYS.length + lands + lifts + MARKED.n !== 0) tells();
  const over = overBox(), says = over === 0 ? "" : KEPT[INK_ROWS.u[BOX.u[over * BOX_WORDS + INKS] * INK_WORDS + CURSOR]] ?? "";
  
  if (says !== cursor) { cursor = says; if (cursors !== null) cursors(says); else if (says !== "") cursorAsked ??= thenWakes($later("boxes/cursor.js", () => import("./cursor.js")), (m) => {const $r=$run.rule,$t=$run.thing;try{ cursors = m.shows; $run.rule=2;cursors(cursor);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}); }
  return (fell !== 0 && late) || down + hearers.size + edges.length + placedN + coasting + MARKED.n || rests;
}finally{$run.rule=$r;$run.thing=$t}}



let typedAsked = null, pressed = null;

const LEFT = [0, 0, false], lefts = (start, end, backward) => { LEFT[0] = start; LEFT[1] = end; LEFT[2] = backward; };
function typesOn(b, t, s, was) {
  const o = was.textInput; if (o !== undefined) lefts(o.start, o.end, o.backward); if (s.start === 0 && s.end === 0) { s.start = LEFT[0]; s.end = LEFT[1]; s.backward = LEFT[2]; }
  s.focused = true; if (typed !== null) typed.typesOn(t, was); else if (pressed !== null && pressed[4] === was) { pressed[0] = b; pressed[4] = t; }
}
const typedAsks = () => (typedAsked ??= thenWakes($later("boxes/typed.js", () => import("./typed.js")), (m) => { typed = m; tolds(m); tells(); }));
const tolds = (m) => {
  if (pressed === null) return; const [b, x, y, stays, t, at] = pressed, s = t?.textInput; pressed = null; if (s === undefined) return m.types(b, x, y, stays); if (!s.focused) return;
  const { start, end, backward, held, tapped } = s; m.types(b, x, y, stays); if (start !== at || end !== at) { s.start = start; s.end = end; s.backward = backward; } s.held = held; s.tapped = tapped;
};
function types(b, x, y, stays = false) { if (typed !== null) typed.types(b, x, y, stays); else {
  const t = b === 0 ? undefined : OF[b], own = t?.textInput, had = pressed?.[4]; if (had !== t && had?.textInput !== undefined) had.textInput.focused = false;
  pressed = b === 0 ? null : [b, x, y, stays, t, 0]; if (b !== 0) typedAsks();
  if (own !== undefined) { own.start = own.end = pressed[5] = placeAt(b, x, y, t.text ?? ""); own.tapped = true; own.focused = true; }
} }



const moved = [], LONGS = 16, STAYS = 32; let longsAsked = null;



let whole = true, listed = false, stamp = 1, shovesAt = Infinity, tintedN = 0, rewordedN = 0, resizedN = 0, UNDER = new Uint32Array(256);
const D = new Float64Array(4), tinted = [], reworded = [], resized = [];
function owesUnder(b) {
  if (b >= UNDER.length) UNDER = longer(UNDER, Math.max(b + 1, UNDER.length * 2));
  if (UNDER[b] === stamp) return;
  UNDER[b] = stamp; owesBox(b); for (let k = firstIn(b); k !== 0; k = nextTo(k)) owesUnder(k);
}

const RESTING = new Set(), remoted = (b) => { if (carried(b)) RESTING.add(b); else owesUnder(b); };

const shoved = new Map(), TICKED = 2 / 30;
const shoves = (at, b) => { if (clock - at <= TICKED) { if (at < shovesAt) shovesAt = at; return; } shoved.delete(b); if (!reposes(b, clock, true)) owesUnder(b); };
function owesAll() { for (const r of rooms.values()) if (r[0] >= 0) owes(r[0], r[1]); }
function wrote(store, word, n) {
  if (n <= 0) return;
  
  if (store === LIST) { listed = true; owes(word >> 1, ((word + n - 1) >> 1) - (word >> 1) + 1); return; }
  gpu.writeBuffer(store.u, word, n); hides_(store.u); flags |= 2;
}


function hides_(of) { gpu.dirty(of, 0, 0, 0, 0); }


let early = false; const pieces = (word, n) => { n = Math.min(n, PIECES.u.length - word); if (n <= 0) return; if (early) { LIED.push(word, n); return; } gpu.writeBuffer(PIECES.u, word, n); flags |= 8; };

let INK_HALF = new Uint16Array(INK_ROWS.u.buffer); const positive = (V, w) => V[w + 1] <= 0x7f80 && (V[w + 1] | V[w]) !== 0;
larger.tool = (s) => { if (s === INK_ROWS) { INK_HALF = new Uint16Array(s.u.buffer); flags |= 2; } else if (s === PIECES) flags |= 8; else return; hides_(s.u); };



const gapAt = (z) => 2 ** Math.max(-12, 8 - Math.clz32(Math.abs(z) + 2));
function repaint(z) {const $r=$run.rule,$t=$run.thing;try{ if (!whole) {$run.rule=2;adds(0, 0, wide, high, Math.fround(z - 2 * gapAt(z)), Math.fround(z));;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}}
function resoils() { const R = glassRooms(glassRoots.length); glassRoots.forEach((root, i) => { const r = rooms.get(root); const z = glasses.get(root).deep; tops[i] = Math.fround(z); floors[i] = Math.fround(z - 2 * gapAt(z)); R[i * 2] = r?.[0] ?? 0; R[i * 2 + 1] = r?.[1] ?? 0; }); }
inkHands.wrote = wrote; inkHands.under = owesUnder; inkHands.moved = remoted;

const ORIGIN = [0, 0, 0], EXTENT = [0, 0, 1];
atlasHands.picture = (x, y, wide, high, texels, which) => {
  ORIGIN[0] = x; ORIGIN[1] = y; EXTENT[0] = wide; EXTENT[1] = high;
  gpu.writeTexture(sheets[which], ORIGIN, EXTENT, texels); hides_(sheets[which]); flags |= 16 << which;
};

const onGlass = (b) => glasses.has(rootOf(b));

const AGAIN = [];
tree.leaves = (b, stays = false) => {
  typed?.left(b); owesUnder(b); unslides(b); drops(b); shoved.delete(b); if (BOX.u[b * BOX_WORDS + BITS] & BIT_CUTS) uncuts(b); leaves(b);
  if (!stays) { if (sizing.size) sizing.delete(b); if (movesOf(b) !== 0) { rest(b); unmoves(b); unlends(b); } AGAIN[b] = !!ANIMATED[b] || HELD[b] !== undefined; ANIMATED[b] = 0; unholds(b); relays(b, true); BOX.u[b * BOX_WORDS + BITS] = bits(b); }
  unlines(b, 0); };
const slidden = []; let sliddenN = 0;
function scrolled(b) {
  slidOver(b); slidden[sliddenN++] = b; sitesUnder(b); if (watched) linesUnder(b);
}

function slid(b) {
  const t = OF[b], sc = t?.scroll, x = BOX.f[b * BOX_WORDS + SX], y = BOX.f[b * BOX_WORDS + SY]; if (sc === undefined) { if (t !== undefined && (KIND[b] & SCROLLS) === 0) saysHad(t, b); } else { if (sc.x !== x) sc.x = x; if (sc.y !== y) sc.y = y; }
  if (longs?.LONG.has(t) && !moved.includes(t)) moved.push(t); scrolled(b); woke = true;
}

function dues() {const $r=$run.rule,$t=$run.thing;try{
  const n = WRITTEN.n;
  if (n !== 0) {
    if (riched < n) fulls(); riched = 0; if (fresh) warms();
    
    for (let i = 0, L = WRITTEN.u; i < n; i++) { const b = L[i], o = b * ROW_WORDS + MARKS; if ((ROW.u[o] & UNMARKED) !== 0) owesUnder(b); ROW.u[o] &= ~(WROTE | UNMARKED); if ((FLAGS[b] & PLACED) !== 0 && holderOf(b) === 0) { const p = planes.get(b); if (p !== undefined) planeSpan(b, p); } }
    WRITTEN.n = 0;
  }
  for (let i = 0; i < sliddenN; i++) { const b = slidden[i]; if (onGlass(b) && spans(b, 0, D, false, true)) adds(D[0], D[1], D[2] - D[0], D[3] - D[1]); } sliddenN = 0;
  if (RESTING.size !== 0) { for (const b of RESTING) if (!carried(b) || !reposes(b, clock)) owesUnder(b); RESTING.clear(); }
  if (tintedN !== 0) { for (let i = 0; i < tintedN; i++) hues(tinted[i], pieces, !whole); tintedN = 0; }
  if (resizedN !== 0) { for (let i = 0; i < resizedN; i++) rewrites(resized[i], true, false, pieces, !whole); resizedN = 0; }
  if (rewordedN !== 0) { for (let i = 0; i < rewordedN; i++) rewrites(reworded[i], false, true, pieces, !whole); rewordedN = 0; }
  $run.rule=2;if (GLASS.lens !== null) lens.read(glassRoots, owesBox);;$run.rule=$r;
  if (shoved.size !== 0 && (early || n !== 0 || clock - shovesAt > TICKED)) { shovesAt = Infinity; shoved.forEach(shoves); }
}finally{$run.rule=$r;$run.thing=$t}}

function flush(all) {
  owed = Infinity;
  if (!all && WRITTEN.n === 0 && flags === 0 && piecesOwed === 0 && unsaid + LIED.length + RESTING.size === 0 && (shoved.size === 0 || clock - shovesAt <= TICKED)) return;
  pastSays(); inked();
  
  if (listed) { listed = false; for (let motion = movers.next; gliders !== 0 && motion !== movers; motion = motion.next) if (motion.gait >= 2) { const b = motion.box, n = ridden(b); if (n >= 0 && ridesStill(b, b, 0) !== n) loses(b); } }
  if (inkWrote.n !== 0) handed(inkWrote, INK_ROWS, INK_WORDS, wrote);
  dues(); if (piecesOwed !== 0 || glidesBroken !== 0 || unsaid + LIED.length !== 0) laysOwed(clock, pieces, !whole); stamp++; if (FROSTS.owed) frosts();
  
  while (BROKE.length !== 0) { const said = BROKE.pop(), b = Math.abs(said), motion = motions[b], at = BEGAN[b]; if (motion === undefined || motion.gait < 2) continue; nows(b, clock, 2); motion.gait = 0; gliders--; dueAt = 0; if (said < 0 || at < clockWas) GLIDED[b] = -1; else if (at === clockWas) BEGAN[b] = -1; deadline(motion, said > 0 && at !== clockWas ? 0 : motion.last); }
  
  while (LOST.length !== 0) { const motion = motions[LOST.pop()]; if (motion !== undefined) unglides(motion); }
  housed();
  
  tellsWhere(true);
}


function tellsWhere(done) {
  if (done && (whole || dirtN !== 0) && (flags & 8) === 0) pieces(0, 1);
  if ((flags & 8) !== 0) {
    const all = done && whole, k = all ? 0 : dirtN; if (k === 0) gpu.dirty(PIECES.u, 0, 0, all ? Infinity : 0, all ? Infinity : 0);
    for (let i = 0; i < k; i++) gpu.dirty(PIECES.u, DIRT[4 * i], DIRT[4 * i + 1], DIRT[4 * i + 2] - DIRT[4 * i], DIRT[4 * i + 3] - DIRT[4 * i + 1], dirtyZ[i], dirtyTop[i]);
  }
  if (done) { flags = 0; whole = false; undirts(); } else flags &= ~8;
}



const TRANSITION = P["transition"].w, ANIMATION = P["animation"].w, LAYS = /^(width|height|top|right|bottom|left|margin|padding|min-|max-|flex|gap|inset)/;

function rebits(b) { const o = b * BOX_WORDS, was = BOX.u[o + BITS], is = bits(b); BOX.u[o + BITS] = is; if (((was ^ is) & BIT_TURNS) !== 0) turnsOver(b); }
const holdsOf = (b) => { const is = BOX.u[b * BOX_WORDS + BITS]; return (is & BIT_WILLS) !== 0 ? 2 : (is & BIT_HOLDS) !== 0 ? 1 : 0; };
function turnsOver(b) { turns(b); if (carried(b)) looses(b, holdsOf(b)); }
function looses(b, held) { for (let k = held === 2 ? 0 : firstIn(b); k !== 0; k = nextTo(k)) { const is = BOX.u[k * BOX_WORDS + BITS]; if ((is & BIT_FIXED) !== 0 || ((is & BIT_PLACED) !== 0 && held === 0)) owesUnder(k); else looses(k, (is & BIT_TURNS) !== 0 ? 2 : Math.max(held, holdsOf(k))); } }


function relisted(b) { const root = rootOf(b); if (rooms.has(root)) { changes(b); made(); roomed(root); } }
function retold(b) { rebits(b); remoted(b); relisted(b); unbounds(b); sitesUnder(b); }


function unmover(motion) {
  unglides(motion);
  motion.prev.next = motion.next; motion.next.prev = motion.prev;
  motions[motion.box] = undefined; movers.length--;
  reasks();
}
function unmoves(b) { const motion = motions[b]; if (motion) { unmover(motion); remoted(b); } }
function mover(b, ends) {
  const motion = motions[b];
  if (motion) { if (ends > motion.until) motion.until = ends; unglides(motion); }
  else {
    const m = { box: b, until: ends, last: 0, gait: 0, prev: movers.prev, next: movers };
    movers.prev.next = m; movers.prev = motions[b] = m;
    movers.length++; GLIDED[b] = 0;
  }
  if (ends < soonest) soonest = ends;
  reasks();
}


const STRETCH = new Float64Array(8), RUNS = new Uint32Array(4), GLIDED = [], BEGAN = [];
let zero = 0, hid = 0;
function unglides(motion) { if (motion.gait >= 2) unrides(motion.box); if (motion.gait >= 2 || motion.gait < 0) gliders--; halts(motion.box); motion.gait = 0; motion.last = 0; dueAt = 0; }


function deadline(motion, at) {
  motion.last = at;
  if (at === Infinity || (at !== 0 && motion.gait === 0)) waitingMotion.add(motion);
}
function reasks() {
  if (waitingMotion.size) {
    for (const motion of waitingMotion) if (motion.gait === 0 || motion.last === Infinity) motion.last = 0;
    waitingMotion.clear();
  }
  dueAt = 0;
}

let MOVING = new Uint32Array(256), HOLDING = new Uint32Array(256), asking = 0;
function moving() {
  asking++; if (most > MOVING.length) { const n = Math.max(most, MOVING.length * 2); MOVING = longer(MOVING, n); HOLDING = longer(HOLDING, n); }
  for (let motion = movers.next; motion !== movers; motion = motion.next) if (motion.gait !== 1 && motion.gait !== -1) { const m = motion.box; MOVING[m] = asking; for (let k = holderOf(m); k !== 0 && HOLDING[k] !== asking; k = holderOf(k)) HOLDING[k] = asking; }
}
function alone(b) {
  if (HOLDING[b] === asking) return false;
  for (let k = holderOf(b); k !== 0; k = holderOf(k)) if (MOVING[k] === asking) return false;
  return true;
}
function piecesUnder(b) { runOf(b, RUNS); let n = RUNS[1] + RUNS[3]; for (let k = firstIn(b); k !== 0; k = nextTo(k)) n += piecesUnder(k); return n; }
function ridesUnder(b, g) { runOf(b, RUNS); if (RUNS[1] !== 0) rides(RUNS[0], RUNS[1], g); if (RUNS[3] !== 0) rides(RUNS[2], RUNS[3], g); for (let k = firstIn(b); k !== 0; k = nextTo(k)) ridesUnder(k, g); }

function ridesStill(top, b, k) {
  runOf(b, RUNS); const o = RUNS[0], on = RUNS[1], w = RUNS[2], wn = RUNS[3];
  for (let i = 0; i < on; i++, k++) if (!rode(top, k, o + i)) return -1;
  for (let i = 0; i < wn; i++, k++) if (!rode(top, k, w + i)) return -1;
  for (let c = firstIn(b); c !== 0 && k >= 0; c = nextTo(c)) k = ridesStill(top, c, k);
  return k;
}
function continues(motion, b, how, now = clock) {
  const d = STRETCH[7] - GLIDED[b], w = (d === 0) - (d * d === 2.25);
  if (motion.gait >= 2 && how === 2 && STRETCH[0] > now && w && reglides(b, (1 - w) / 2 + w * (STRETCH[1] - (now - zero) * STRETCH[2]), w * STRETCH[2])) { deadline(motion, STRETCH[0]); return true; }
  return false;
}

function borne(motion, how) {
  const b = motion.box, had = carried(b), is = bears(b, clock, how, STRETCH); if (is === 0) { if (had) owesUnder(b); return false; }
  if (is === 2) owesUnder(b); if (motion.gait >= 2) unrides(b); const was = motion.gait >= 2 || motion.gait < 0; motion.gait = how === 1 ? 1 : -1; deadline(motion, STRETCH[0]); if (STRETCH[0] < dueAt) dueAt = STRETCH[0];
  if (motion.gait < 0 && !was) { if (gliders++ === 0) zero = clock; } else if (motion.gait > 0 && was) gliders--;
  return true;
}
function glide(motion) {
  const b = motion.box; if (motion.last > clock && motion.gait !== 0) return;
  if (!shows(b)) { unglides(motion); motion.gait = hid = 1; deadline(motion, Infinity); return; }
  if (LAYING[b] !== undefined) laysNow(b);
  if (motion.last > clock) { nows(b, clock, 2); const r = AT_NOW.moved ?? -1; if (r & ~(INK | ORDER | LETTERS | HUE)) owesUnder(b); else { if (r & (INK | HUE)) owesOwn(b); if (r & (LETTERS | HUE)) owesWords(b); } return; }
  STRETCH[0] = Infinity; let how = LAYING[b] === undefined ? stretch(b, clock, STRETCH) : 0;
  if (borne(motion, LAYING[b] === undefined ? how : -1)) return;
  if (how === 2) { const n = -STRETCH[3], r = STRETCH[2] * n; if (n <= 0) how = 2 * alone(b); else if (!alone(b) || GLIDED[b] * (GLIDED[b] - STRETCH[7])) GLIDED[b] = -1, how = 1, STRETCH[0] = Math.min(STRETCH[0], clock + ((r > 0) - ((STRETCH[1] * n) % 1)) / r - clock / 4e6); }
  if (continues(motion, b, how)) return;
  if (motion.gait < 2) owesUnder(b); unglides(motion); nows(b, clock, 2);
  if (how === 0) { deadline(motion, STRETCH[0]); return; }
  if (!(STRETCH[0] > clock)) return;
  
  if (how === 2 && (STRETCH[4] < 0 || STRETCH[4] > 1 || STRETCH[6] < 0 || STRETCH[6] > 1)) how = 0;
  motion.gait = how; deadline(motion, STRETCH[0]); if (how === 0 || how === 1) return;
  if (!onGlass(b)) motion.gait = 3;
  if (gliders++ === 0) zero = clock;
  GLIDED[b] = STRETCH[7]; BEGAN[b] = STRETCH[3] < 0 && BEGAN[b] < 0 ? -clock : clock; ridesUnder(b, glides(b, piecesUnder(b), STRETCH[1] - (clock - zero) * STRETCH[2], STRETCH[2], STRETCH[3], STRETCH[4], STRETCH[5], STRETCH[6]));
}


const LAYING = [], LAYSTOPS = new Map(), HELDL = [], NUMBERS = EVERY.filter((p) => p.where === 0 && (p.how === "L" || p.how === "N")), spareL = [], ROW_NOW = new Float32Array(LAY_WORDS), ROW_NOW_U = new Uint32Array(ROW_NOW.buffer);
const laidAs = (row) => { const f = spareL.length !== 0 ? spareL.pop() : new Float32Array(LAY_WORDS), F = LAY.f, o = row * LAY_WORDS; for (let i = 0; i < LAY_WORDS; i++) f[i] = F[o + i]; return f; };

function rest(b) {
  if (LAYSTOPS.size !== 0) for (let o = movesOf(b); o !== 0; o = INK_ROWS.u[o + M_NEXT]) { const stops = LAYSTOPS.get(o); if (stops !== undefined) { for (let i = 0; i < stops.length; i++) if (stops[i] !== null) spareL.push(stops[i]); LAYSTOPS.delete(o); } }
  rests(b);
}
function laysBegin(b) {
  const o = b * ROW_WORDS, hers = ROW.i[o + SID], m = owns(), own = S.ink[m];
  S.ink[m] = S.ink[hers]; S.inh[m] = S.inh[hers]; S.vars[m] = S.vars[hers]; LAY.u.copyWithin(S.lay[m] * LAY_WORDS, S.lay[hers] * LAY_WORDS, (S.lay[hers] + 1) * LAY_WORDS);
  late.wrote(m); LAYING[b] = [m, own]; HERS[b] = hers; ROW.i[o + SID] = m; laysNow(b);
}

function laysEnd(b, quiet = false) {
  const L = LAYING[b]; if (L === undefined) return;
  LAYING[b] = undefined; S.ink[L[0]] = L[1]; unowns(L[0]);
  
  if (ROW.i[b * ROW_WORDS + SID] === L[0]) ROW.i[b * ROW_WORDS + SID] = HERS[b];
  HERS[b] = 0; if (!quiet) marks(b, LAID | SLIDES);
}
function laysNow(b) {
  const L = LAYING[b], hers = S.lay[HERS[b]] * LAY_WORDS, to = S.lay[L[0]] * LAY_WORDS, F = LAY.f, U = LAY.u, held = HELD[b] !== undefined ? HELDL[b] : undefined;
  for (let i = 0; i < LAY_WORDS; i++) ROW_NOW_U[i] = U[hers + i];
  nows(b, clock);
  for (let j = 0; j < NUMBERS.length; j++) {
    const w = NUMBERS[j].w, two = NUMBERS[j].wide === 2, own = F[hers + w], own1 = two ? F[hers + w + 1] : 0;
    if (held !== undefined && held[w] === held[w]) { ROW_NOW[w] = held[w]; if (two) ROW_NOW[w + 1] = held[w + 1]; }
    for (let k = 0; k < AT_NOW.all; k++) {
      const stops = LAYSTOPS.get(MO[k]); if (stops === undefined) continue;
      const P = stops[MI[k]], Q = stops[MI[k] + 1], p = P === null ? own : P[w], q = Q === null ? own : Q[w]; if (p !== p || q !== q) continue;
      const p1 = !two ? 0 : P === null ? own1 : P[w + 1], q1 = !two ? 0 : Q === null ? own1 : Q[w + 1];
      if (p === own && q === own && p1 === own1 && q1 === own1) continue;
      ROW_NOW[w] = p + (q - p) * MG[k]; if (two) ROW_NOW[w + 1] = p1 + (q1 - p1) * MG[k];
    }
  }
  let other = false; for (let i = 0; i < LAY_WORDS; i++) if (U[to + i] !== ROW_NOW_U[i]) { U[to + i] = ROW_NOW_U[i]; other = true; }
  
  if (other) { late.wrote(L[0]); marks(b, LAID | SLIDES); }
}

function laysOf(s, sid) {
  if (S.lay[s] === S.lay[sid]) return null; const f = laidAs(S.lay[s]), own = S.lay[sid] * LAY_WORDS;
  for (let j = 0; j < NUMBERS.length; j++) { const w = NUMBERS[j].w; if (f[w] === f[w] && (f[w] !== LAY.f[own + w] || (NUMBERS[j].wide === 2 && f[w + 1] !== LAY.f[own + w + 1]))) return f; }
  spareL.push(f); return null;
}

function relays(b, quiet = false) {
  let says = HELD[b] !== undefined && HELDL[b] !== undefined;
  if (!says && LAYSTOPS.size !== 0) for (let o = movesOf(b); o !== 0 && !says; o = INK_ROWS.u[o + M_NEXT]) says = LAYSTOPS.has(o);
  if (!says) laysEnd(b, quiet); else if (LAYING[b] === undefined) laysBegin(b); else laysNow(b);
}
function unholds(b) { HELD[b] = undefined; const h = HELDL[b]; if (h !== undefined) { spareL.push(h); HELDL[b] = undefined; } }


const STOODL = new Float32Array(LAY_WORDS), laids = new Map(); let FROMV = new Float32Array(128), fromN = 0;
function laidBy(name) { let of = laids.get(name); if (of === undefined) laids.set(name, (of = NUMBERS.filter((p) => p.name === name || p.name.startsWith(name + "-") || (name === "gap" && p.name.endsWith("-gap")) || (name === "inset" && SIDES.test(p.name))))); return of; }
function laysFrom(props, from, sid) {
  const at = fromN, to = S.lay[sid] * LAY_WORDS, F = LAY.f;
  for (let j = 0; j < props.length; j++) {
    const p = props[j], w = p.w, two = p.wide === 2, v = from < 0 ? STOODL[w] : F[from + w], t = F[to + w]; if (v !== v || t !== t) continue;
    const v1 = !two ? 0 : from < 0 ? STOODL[w + 1] : F[from + w + 1]; if (v === t && (!two || v1 === F[to + w + 1])) continue;
    if (fromN * 4 + 4 > FROMV.length) FROMV = longer(FROMV, FROMV.length * 2);
    FROMV[fromN * 4] = w; FROMV[fromN * 4 + 1] = p.wide; FROMV[fromN * 4 + 2] = v; FROMV[fromN * 4 + 3] = v1; fromN++;
  }
  return at;
}

const placing = [];



const ANIMATED = [], LENT = [], HELD = [];
function holds(b) { const o = b * BOX_WORDS, f = framed(b, HELD[b]), ink = S.ink[f], h = HELDL[b]; if (BOX.u[o + INKS] !== ink) { const light = carried(b) && stirs(BOX.u[o + INKS] * INK_WORDS, ink * INK_WORDS) !== 0; BOX.u[o + INKS] = ink; if (light) { writes(b, 0); RESTING.add(b); } else { writes(b); marks(b, LISTED | INKED); } } if (h !== undefined) spareL.push(h); HELDL[b] = laysOf(f, HERS[b] || ROW.i[b * ROW_WORDS + SID]) ?? undefined; }
let numbered = 0, stood0 = 0;
function unlends(b) { const L = LENT[b]; if (L !== undefined) { for (let i = 0; i < L.length; i++) spare.push(L[i]); L.length = 0; } }
tree.numbers = (b, sid) => { if (stood0 !== 0) spare.push(stood0); stood0 = numbered = 0; const ink = S.ink[sid]; if (INK_ROWS.u[ink * INK_WORDS + TRANSITION] !== 0) { numbered = b; stood0 = lent(ink); for (let i = 0, l = S.lay[sid] * LAY_WORDS; i < LAY_WORDS; i++) STOODL[i] = LAY.f[l + i]; } };
const relines = (b) => { if (SAID[b] !== undefined && softs(b) !== (SOFT[b] | 0)) marks(b, LAID); };



const SPOKE = [], BEGUN = [[], []], PAGE = crypto.getRandomValues(new Uint32Array(1))[0] || 1; let wound = 0, walked = 0, unwinds = false;

const watch = () => page.time ?? time.now;
const saysBegun = (t, b) => { t["boxes/began"] = { since: BEGUN[0][b] ?? watch(), turned: BEGUN[1][b] ?? watch(), page: PAGE }; };
function ranOf(b, k) {
  strays(); const t = OF[b], now = BEGUN[k][b] = watch(); let at = NaN;
  if (t !== undefined && !boxless(t)) {
    if (t["boxes/began"] === undefined) saysBegun(t, b); else { if (k === 0) t["boxes/began"].since = now; else t["boxes/began"].turned = now; t["boxes/began"].page = PAGE; }
    const is = t["boxes/began"]; if (is !== undefined) { if (is.page === PAGE) return 0; at = k === 0 ? is.since : is.turned; }
  }
  
  const ran = at !== at ? (wound !== 0 && k === 1 ? Infinity : 0) : (wound === 0 && SPOKE[b] !== clock) || (at > now && at - now < 1 / 30) ? 0 : now - at;
  BEGUN[k][b] = now - ran; return ran;
}

function winds() {
  unwinds = false; const now = watch();
  for (let b = 1; b < most; b++) {
    const sid = HERS[b] || ROW.i[b * ROW_WORDS + SID], runs = runsOf(sid), motion = motions[b]; if (holderOf(b) === 0 || sid === 0 || (motion === undefined && HELD[b] === undefined && !runs)) continue;
    if (motion !== undefined && !(BEGUN[1][b] > now) && (!runs || (ANIMATED[b] && BEGUN[0][b] <= now))) { unglides(motion); continue; }
    reruns(b, sid);
  }
}

function reruns(b, sid) {
  if (LAYING[b] !== undefined) laysEnd(b);
  rest(b); unmoves(b); unlends(b); unholds(b); ANIMATED[b] = 0; BOX.u[b * BOX_WORDS + INKS] = S.ink[sid]; writes(b); again(b);
  
  retold(b);
}

const told = [], NEAR = 0.1;
function follows() {
  for (const t of told) {
    const b = boxOf(t), is = t["boxes/began"]; if (b === 0 || is === undefined) continue; SPOKE[b] = clock;
    const sid = HERS[b] || ROW.i[b * ROW_WORDS + SID]; if (holderOf(b) !== 0 && runsOf(sid) && Math.abs(BEGUN[0][b] - is.since) >= NEAR) reruns(b, sid);
  }
  told.length = 0;
}

let strayed = 0;
function strays() {
  const by = clock - watch() - strayed; if (Math.abs(by) < NEAR) return; strayed += by;
  for (let motion = movers.next; motion !== movers; motion = motion.next) { const b = motion.box; const is = OF[b] === undefined || boxless(OF[b]) ? undefined : OF[b]["boxes/began"]; if (is === undefined || is.page !== PAGE) continue; for (const at of BEGUN) if (at[b] !== undefined) at[b] -= by; is.since = BEGUN[0][b] ?? is.since - by; is.turned = BEGUN[1][b] ?? is.turned - by; }
}

const byHand = [];

const saysHad = (t, b, on = t["boxes/hand"]?.on ?? 0) => { if (boxless(t)) return; const x = BOX.f[b * BOX_WORDS + SX], y = BOX.f[b * BOX_WORDS + SY], is = t["boxes/hand"]; if (is === undefined) { t["boxes/hand"] = { on, x, y }; return; } if (is.on !== on) is.on = on; if (is.x !== x) is.x = x; if (is.y !== y) is.y = y; };
function hads() { for (const t of byHand) { const b = boxOf(t); if (b !== 0) hadBy(b, t["boxes/hand"]?.on ?? 0); } }
const runsOf = (sid) => (sid === 0 ? undefined : KEPT[INK_ROWS.u[S.ink[sid] * INK_WORDS + ANIMATION]]);
function acts(b, sid, runs) { const at = clock - ranOf(b, 0); ANIMATED[b] = at || 1e-9; for (let k = 0; k < runs.length; k++) animates(b, sid, runs[k], at); }

function began(b, was, is, r, ran) {
  const o = b * BOX_WORDS, ink = S.ink[is] * INK_WORDS;
  
  if ((r & HAND) !== 0 || ((r & ~(INK | LETTERS | FADE | HUE | INHERITS)) !== 0 && met(b))) stirred = true;
  const runs = KEPT[INK_ROWS.u[ink + ANIMATION]]; ran = was === 0 ? undefined : KEPT[ran]; if (was === 0) SPOKE[b] = clock;
  const pre = numbered === b ? stood0 : 0; if (pre !== 0) numbered = stood0 = 0;
  
  if (LAYING[b] !== undefined) laysEnd(b);
  
  const held = HELD[b] !== undefined, moved = held || movesOf(b) !== 0, stood = moved ? bits(b) | (held ? INK_ROWS.u[S.ink[framed(b, HELD[b])] * INK_WORDS + INK_BITS] : 0) : 0;
  
  if (runs !== ran) {
    if (movesOf(b) !== 0) { rest(b); unmoves(b); unlends(b); }
    ANIMATED[b] = 0; unholds(b);
    if (runs !== undefined && runs !== null) acts(b, is, runs);
  } else if (was !== 0) {
    const turns = KEPT[INK_ROWS.u[ink + TRANSITION]] ?? NONE;
    
    if (turns.length !== 0 ? is !== was || pre !== 0 || (ANIMATED[b] ?? 0) !== 0 : movesOf(b) !== 0) transits(b, pre !== 0 ? pre : S.ink[was], S.ink[is], pre !== 0 ? (r & (SIZE | FLOW)) !== 0 : S.lay[was] !== S.lay[is], turns, runs, is, pre !== 0 ? -1 : S.lay[was] * LAY_WORDS);
  }
  
  if (HELD[b] !== undefined && ANIMATED[b] === 0 && runs === ran) holds(b);
  
  const going = BOX.u[o + MOVES] !== 0 && movesOf(b) !== 0;
  if (pre !== 0) { if (going) (LENT[b] ??= []).push(pre); else spare.push(pre); }
  if (going || moved) { if (moved) BOX.u[o + BITS] = stood; retold(b); }
  
  if (going || (r & LETTERS) !== 0) relines(b);
  relays(b);
}


const TIMED = [], SIDES = /^(top|right|bottom|left)$/;
function transits(b, from, to, lay, turns, runs, sid, fromL) {
  
  let back = 0, placedOne = false, at = NaN;
  if (movesOf(b) !== 0) {
    const motion = motions[b]; if (motion !== undefined && motion.until !== Infinity && motion.until > clock) back = motion.until - clock;
    rest(b); unmoves(b); unlends(b);
    
    if (ANIMATED[b] && runs !== undefined && runs !== null) for (let k = 0; k < runs.length; k++) animates(b, sid, runs[k], ANIMATED[b]);
  }
  TIMED.length = 0;
  for (let k = 0; k < turns.length; k++) {
    const t = turns[k], name = t[0], key = t[1] + "|" + t[3] + "|" + t[2];
    let g = null; for (let j = 0; j < TIMED.length && g === null; j++) if (TIMED[j].key === key) g = TIMED[j];
    if (g === null) TIMED.push((g = { key, long: t[1], ease: t[2], waits: t[3], of: [], lay: false, lays: [], all: false }));
    if (name === "all") { g.all = true; continue; }
    let of = covered(name);
    
    if (name === "color") { const cw = P.color.w, fo = from * INK_WORDS, tt = to * INK_WORDS; for (let j = 0; j < TONES.length; j++) { const q = TONES[j]; if (q.w !== cw && INK_ROWS.u[fo + q.w] === INK_ROWS.u[fo + cw] && INK_ROWS.u[tt + q.w] === INK_ROWS.u[tt + cw] && !of.includes(q)) { if (of === covers.get(name)) of = of.slice(); of.push(q); } } }
    
    if (of.length === 0) { if (lay && LAYS.test(name)) { g.lay = true; const said = laidBy(name); for (let j = 0; j < said.length; j++) if (!g.lays.includes(said[j])) g.lays.push(said[j]); } continue; }
    for (let j = 0; j < of.length; j++) { const q = of[j]; let differs = false; for (let i = 0; i < q.wide && !differs; i++) differs = INK_ROWS.u[from * INK_WORDS + q.w + i] !== INK_ROWS.u[to * INK_WORDS + q.w + i]; if (differs && !g.of.includes(q)) g.of.push(q); }
  }
  for (let k = 0; k < TIMED.length; k++) {
    const g = TIMED[k]; let a = to; if (g.all ? from === to && !lay : g.of.length === 0 && !g.lay) continue;
    if (at !== at && (at = clock - ranOf(b, 1)) === -Infinity) return;
    if (g.all) a = from;
    else if (g.of.length !== 0) {
      
      a = lent(to); for (let j = 0; j < g.of.length; j++) { const q = g.of[j]; for (let i = 0; i < q.wide; i++) INK_ROWS.u[a * INK_WORDS + q.w + i] = INK_ROWS.u[from * INK_WORDS + q.w + i]; }
      headed(a); (LENT[b] ??= []).push(a);
    }
    const m = moves(b, at + g.waits - Math.min(back, g.long), g.long, 1, 3 << 2, 2); stops(m, 0, 0, a, g.ease); stops(m, 1, 1, to, g.ease);
    if ((g.lay || (g.all && lay)) && !placedOne) { const at = laysFrom(g.all ? NUMBERS : g.lays, fromL, sid); placing.push(b, m, at, fromN - at); placedOne = true; }
    mover(b, at + g.waits + g.long);
  }
}


const covers = new Map(), TONES = Object.keys(P).filter((k) => P[k].where === 1 && P[k].wide === 1 && /color$/.test(k)).map((k) => P[k]);
function covered(name) {
  let of = covers.get(name); if (of !== undefined) return of;
  of = []; const m = /^border-(color|radius)$/.exec(name);
  for (const k in P) { const q = P[k]; if (q.where === 1 && (k === name || k === name + "-y" || k.startsWith(name + "-") || (m !== null && k.startsWith("border-") && (k.endsWith("-" + m[1]) || k.endsWith("-" + m[1] + "-y"))))) of.push(q); }
  covers.set(name, of); return of;
}


const spare = [];
function lent(ink) {
  let a = spare.length !== 0 ? spare.pop() : 0;
  if (a === 0) { a = INK_ROWS.n ||= 1; $z(INK_ROWS.n += $adds(1)); grows(INK_ROWS, (a + 1) * INK_WORDS); }
  INK_ROWS.u.copyWithin(a * INK_WORDS, ink * INK_WORDS, (ink + 1) * INK_WORDS); return a;
}


function animates(b, sid, run, at) {
  const keys = keysOf(b, run[0]), long = run[1]; if (keys === undefined || !(long > 0)) return;
  const tracks = tracksOf(keys), count = run[4] === Infinity ? -1 : run[4]; if (tracks.length === 0) return;
  for (const t of tracks) {
    const ahead = t[0][0] > 0, behind = t[t.length - 1][0] < 1;
    
    const m = moves(b, at + run[3], long, count, run[5] | (run[6] << 2), t.length + ahead + behind), laid = []; let i = 0, any = false;
    if (ahead) { stops(m, i++, 0, S.ink[sid], tracks.ahead ?? run[2]); laid.push(null); }
    for (const [where, d, ease] of t) { const f = framed(b, d), l = laysOf(f, sid); stops(m, i++, where, S.ink[f], ease ?? run[2]); laid.push(l); if (l !== null) any = true; }
    if (behind) { stops(m, i, 1, S.ink[sid], run[2]); laid.push(null); }
    if (any) LAYSTOPS.set(m, laid);
  }
  mover(b, count < 0 ? Infinity : at + run[3] + long * count);
  
  if (count >= 0 && (run[6] & 1) !== 0) { const on = run[5] === 0 || (run[5] === 2 && count % 2 === 1) || (run[5] === 3 && count % 2 === 0), d = tracks.ends[on ? 1 : 0]; if (d !== undefined) HELD[b] = d; }
  
  if (count >= 0 && siting()) heldN = helds.push(at + run[3] + long * count, b);
}
function rested(now) {
  soonest = Infinity;
  for (let motion = movers.prev; motion !== movers; motion = motion.prev) {
    const b = motion.box;
    if (motion.until > now) { if (motion.until < soonest) soonest = motion.until; continue; }
    unmover(motion);
    if (OF[b] === undefined && SAID[b] === undefined && holderOf(b) === 0) continue;
    rest(b); relines(b); unlends(b); ANIMATED[b] = 0; if (HELD[b] !== undefined) holds(b); relays(b); retold(b);
  }
}


const FILES = [null, null, null, null], DRAWN = [FLAT, MID, {}, {}]; let fresh = false, waits = 0;
const startsPaint = (g) => { g.part = 0; cooling = fresh = true; };
const came = () => DRAWN.some((p, k) => ((waits >> k) & 1) !== 0 && p.ran === true);

const costly = new Map();
const unwaits = () => { for (const top of waiters) owedPlanes.add(top); waiters.clear(); };
function warms() {
  if (!fresh && !came()) return;
  fresh = false; waits = 0;
  for (const g of glasses.values()) g.asks = Math.min(g.asks, 1);
  for (const [b, part] of costly) { const g = glasses.get(rootOf(b)); if (g) g.asks = Math.max(g.asks, part); }
  let needed = 0, ready = 0;
  for (const g of glasses.values()) if (g.part >= 0) needed |= 1 | (1 << g.asks) | (1 << g.part);
  
  for (let k = 0; k < DRAWN.length; k++) if ((needed & (1 << k)) && DRAWN[k].ran) ready |= 1 << k;
  for (const [root, g] of glasses) {
    if (g.part < 0) continue;
    
    
    
    let part = g.asks;
    if (ready >> part) { while (!(ready & (1 << part))) part++; }
    else part = ready && g.part < part ? 31 - Math.clz32(ready) : g.part;
    const spread = part > 0 && !(ready & 1);
    if (g.part !== part || g.spread !== spread) {
      g.part = part; g.spread = spread;
      repaint(g.deep); pieces(0, 1); panes(root);
    } else if (g.things[g.asks] === null) panes(root);
    if (spread) waits |= 1;
    if (g.asks !== part && g.things[g.asks] !== null) waits |= 1 << g.asks;
  }
  cooling = waits !== 0;
}








const rooms = new Map(), glasses = new Map(), glassRoots = [GLASS_BOX], depths = new Map();
tree.shares = (b) => (OF[b].scissor !== undefined ? 0 : depths.get(depthOf(b)) ?? 0);
const glass = (deep, own) => ({ things: [null, null, null, null, null], frost: null, deep, own, asks: 0, part: -1, lo: Infinity, hi: 0 });







const CLIPPED = P["clip-path"].w, LINES = ["top", "right", "bottom", "left"].flatMap((s) => [P[`border-${s}-style`].w, P[`border-${s}-width`].w * 2]); let riched = 0;
const filed = (part, m) => { FILES[part] = m; DRAWN[part] = m.pipeline; cooling = fresh = true; };
const fulled = () => (fullAsked ??= thenWakes($later("boxes/full.js", () => import("./full.js")), (m) => filed(3, m))), cutted = () => (cutAsked ??= thenWakes($later("boxes/cut.js", () => import("./cut.js")), (m) => filed(2, m)));
const planed = () => (plansAsked ??= thenWakes($later("boxes/planes.js", () => import("./planes.js")), (m) => { plans = m; m.looks(nearest); unwaits(); }));
const puts = () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  storage.write("lib/boxes", Uint8Array.of(kept));}finally{$run.rule=$r;$run.thing=$t}};
const keeps = () => {const $r=$run.rule,$t=$run.thing;try{ if (kept === 0) { kept = 2; $run.rule=2;puts();;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}};
$run.rule=2;storage.read("lib/boxes").then((had) => {const $r=$run.rule,$t=$run.thing;try{ if (had?.[0]) { if (had[0] & 2) planed(); $run.rule=2;puts();;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}});

function partOf(b) {
  const U = INK_ROWS.u, V = INK_HALF, o = b * BOX_WORDS; if (BOX.f[o + W] === 0 && BOX.f[o + H] === 0) return 0;
  const ink = BOX.u[o + INKS] * INK_WORDS, parts = V[(ink + INK_PARTS) * 2 + 1];
  for (let i = 0, some = +((BOX.u[o + BITS] & BIT_ROUND) !== 0); i < 8; i += 2) { const s = U[ink + LINES[i]]; if (s > 1 && positive(V, ink * 2 + LINES[i + 1]) && (s > 3 || (some |= s - 1) === 3)) return 3; }
  if ((parts & 16384) !== 0) return FRAME_PART;
  const shape = U[ink + CLIPPED]; return shape !== 0 && sided(U[shape + 2]) ? 2 : 0;
}
const vast = [], VAST = new Float64Array(4), large = (b) => BOX.f[b * BOX_WORDS + W] >= BOX.f[GLASS_WIDE] && BOX.f[b * BOX_WORDS + H] >= BOX.f[GLASS_HIGH];
function hides(b) {
  if (INK_ROWS.u[inkOf(b) + P["background-color"].w] >>> 24 !== 255 || (BOX.u[b * BOX_WORDS + BITS] & BIT_HIDDEN) !== 0 || !glasses.has(rootOf(b)) || !spans(b, 0, VAST, false, true) || VAST[0] > 0 || VAST[1] > 0 || VAST[2] < BOX.f[GLASS_WIDE] || VAST[3] < BOX.f[GLASS_HIGH]) return false;
  for (let u; (u = holderOf(b)) !== 0; b = u) if (!displays(b) || (BOX.u[b * BOX_WORDS + BITS] & (BIT_TURNS | BIT_SHAPED | BIT_ROUND)) !== 0 || movesOf(b) !== 0 || INK_ROWS.f[inkOf(b) + OPACITY] !== 1) return false;
  return true;
}
const covers_ = () => { let is = false; for (let i = vast.length; i-- > 0; ) if (large(vast[i])) is ||= hides(vast[i]); else vast.splice(i, 1); gpu.covered = is; };
function fulls() {
  for (const L = WRITTEN.u, n = WRITTEN.n; riched < n; riched++) {
    const b = L[riched]; if (large(b) && !vast.includes(b)) vast.push(b);
    costs(b, asOf(b) !== 0);
  }
}
const costs = (inkHands.costs = (b, is) => {
  const asks = is ? partOf(b) : 0, had = costly.get(b);
  if (asks === 0) { if (had !== undefined) { costly.delete(b); cooling = fresh = true; } return; }
  const g = glasses.get(rootOf(b));
  if (g && (had !== asks || asks > g.asks)) { costly.set(b, asks); g.asks = Math.max(g.asks, asks); if (asks === 2) cutted(); else if (asks === 3) fulled(); cooling = fresh = true; }
});
glasses.set(GLASS_BOX, glass(0, 0));;$run.rule=3;

if (laying.length !== 0) owesAll();
screen.main = GLASS_BOX;
inkHands.screen = (root) => glasses.get(root);
inkHands.glass = (root) => { const g = glasses.get(root); return g === undefined || g.own === 0 || OF[g.own] === undefined ? undefined : OF[g.own].scissor; };
const comes = (u) => { for (let k = firstIn(u); k !== 0; k = nextTo(k)) { writes(k, 0); comes(k); } };
const again = (b) => { AGAIN[b] = false; const sid = HERS[b] || ROW.i[b * ROW_WORDS + SID], runs = runsOf(sid); if (runs !== undefined && runs !== null) { acts(b, sid, runs); rebits(b); remoted(b); } relays(b); };
tree.hung = (b) => {
  if (AGAIN[b] === true) again(b);
  joined[joinedN++] = b; const t = OF[b]; if (t !== undefined) { if (t.scissor !== undefined) cuts(t); if (t.at !== undefined && t.size !== undefined) sites(t); } };

function rooming(root) {
  const is = roomOf(root); if (is === undefined) return false;
  let r = rooms.get(root), at = is[0], n = is[1]; if (r === undefined) rooms.set(root, (r = [-1, 0, false]));
  if (!glasses.has(root)) {
    const U = LIST.u;
    for (; n !== 0; n--) { const w = U[(at + n - 1) * 2], b = w & 0xffffff; if (w >>> 28 !== 0 && (w >>> 28 !== KINDS.letter || (FLAGS[b] & PLACED) === 0 || U[(at + n) * 2 - 1] < BOX.u[b * BOX_WORDS + WORDS_N])) break; }
    while (n !== 0 && U[at * 2] >>> 28 === 0) { at++; n--; }
  }
  
  const drawn = r[2] || firstIn(root) !== 0;
  if (r[0] === at && r[1] === n && r[2] === drawn) return false;
  
  if (r[0] !== at && glasses.has(root)) repaint(glasses.get(root).deep);
  r[0] = at; r[1] = n; r[2] = drawn; if (r[0] + r[1] > ROWS_MOST) pasts.add(root); else if (pasts.size !== 0) pasts.delete(root); if (glasses.has(root)) resoils(); return true;
}
function roomed(root) { if (rooming(root)) { if (glasses.has(root)) panes(root); else owedPlanes.add(root); } }

const pasts = new Set(), PAST = `more letters and shadows than this device draws at once: shadows of words, then what is past ${ROWS_MOST} pieces, are not drawn`; let past = false, pastIs = null;
const slotsDrawn = (r) => Math.max(0, Math.min(r[1], ROWS_MOST - r[0]));
function pastSays() {const $r=$run.rule,$t=$run.thing;try{ let is = tights.size !== 0; for (const root of pasts) if (roomOf(root)?.[2] > ROWS_MOST) is = true; if (is === past) return; past = is; if (is) {$run.rule=2;pastIs = undrawn(PAST);;$run.rule=$r;} else { $run.rule=2;if (pastIs !== null) destroy(pastIs); pastIs = null;;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}}





let frost = null, frostAsked = null, frostless = null; const FROSTED = P["backdrop-filter"].w, frostBy = new Map(), FROST_DEEP = -(2 ** 23), FROSTLESS = "backdrop-filter: a box in a place, and any box in a headset, blurs nothing behind it";

function sits(t, sc) {
  const c = t.scissor;
  if (sc === undefined ? c === undefined : c !== undefined && c.x === sc.x && c.y === sc.y && c.z === sc.z && c.w === sc.w) return false;
  if (sc === undefined) $drop(t, "scissor"); else if (c === undefined) t.scissor = [sc.x, sc.y, sc.z, sc.w]; else { c.x = sc.x; c.y = sc.y; c.z = sc.z; c.w = sc.w; } return true;
}
function frosts() {const $r=$run.rule,$t=$run.thing;try{
  FROSTS.owed = frostWaits = false; frostBy.clear(); let n = 0, off = 0;
  for (const s of FROSTS.at) { const b = LIST.u[s * 2] & 0xffffff, root = b === 0 ? 0 : rootOf(b); if (!glasses.has(root)) { if (root !== 0) off++; continue; } let l = frostBy.get(root); if (l === undefined) frostBy.set(root, (l = [])); l.push(s); n++; }
  
  
  const can = n !== 0 && !page.head;
  if (off !== 0 || (n !== 0 && !can)) {$run.rule=2;frostless ??= undrawn(FROSTLESS);;$run.rule=$r;} else {$run.rule=2;if (frostless !== null) { destroy(frostless); frostless = null; };$run.rule=$r;}
  if (frost === null) { if (can) frostAsked ??= thenWakes($later("boxes/frost.js", () => import("./frost.js")), (m) => { frost = m; frostWaits = true; }); return; }
  const U = frost.rows(n), F = frost.levels(), dense = BOX.f[GLASS_DENSE], V = PIECES.f; let at = 0, widest = 0, covers = 0; const wide = BOX.f[GLASS_WIDE], high = BOX.f[GLASS_HIGH];
  for (const root of glassRoots) {
    const slots = frostBy.get(root); if (!slots) continue;
    for (const slot of slots) {
      const b = LIST.u[slot * 2] & 0xffffff, list = INK_ROWS.u[BOX.u[b * BOX_WORDS + INKS] * INK_WORDS + FROSTED];
      const level = frost.level((list ? INK_ROWS.f[list + 3] : 0) * dense);
      U[at * 4] = slot; F[at * 4 + 1] = level; at++; widest = Math.max(widest, level);
      const row = slot * PIECE_WORDS;
      if (V[row + LIT] > 0 && spansOf(row)) covers += Math.max(0, Math.min(wide, SPAN[2]) - Math.max(0, SPAN[0])) * Math.max(0, Math.min(high, SPAN[3]) - Math.max(0, SPAN[1]));
    }
  }
  frost.said(can ? n : 0, widest, covers * dense * dense); const shown = can && frost.ran(); if (can && !shown) frostWaits = true;
  at = 0;
  for (const root of glassRoots) {$run.rule=$r;
    const g = glasses.get(root), first = at, has = frostBy.get(root)?.length || 0, count = shown ? has : 0; at += has;
    $run.rule=2;if (g.frost?.at === undefined) {
      if (can && has > 0 && draws) sits(g.frost = $spawnAt($s58, { at: [0, 0, 0, FROST_DEEP], "boxes/frost": { first, count } }), inkHands.glass(root));
      continue;
    }
    const p = g.frost["boxes/frost"]; if (p.first !== first) p.first = first; if (p.count !== count) p.count = count;;$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}



const housing = [];
function housed() {
  housing.length = 0;
  for (const [root, g] of glasses) {
    const r = rooms.get(root); if (r === undefined) continue; const at = r[0], end = at + slotsDrawn(r); richest(g, at, end);
    if (g.asks === 0 && g.hi) { g.asks = 1; fresh = true; }
    if (g.part < 0 && r[2]) startsPaint(g);
    if (fresh) warms();
    const hi = g.spread ? end : g.part < 1 ? at : Math.max(at, Math.min(g.hi, end)), lo = g.spread ? at : Math.min(g.lo, hi);
    const E = [end, hi, lo, at]; g.runs.forEach((s, k) => { const from = E[k + 1], n = E[k] - from; if (s.at !== from || s.n !== n) { s.at = from; s.n = n; s.k = -1; } housing.push(s); });
  }
  if (packs(housing, wrote)) glassRoots.forEach(panes);
}


function panes(root) {const $r=$run.rule,$t=$run.thing;try{
  const g = glasses.get(root), r = rooms.get(root); if (g === undefined || r === undefined) return;
  const sc = inkHands.glass(root), step = gapAt(g.deep);
  if (g.part < 0) { if (!r[2]) return; startsPaint(g); }
  
  for (let k = g.asks || g.part || g.things[4] ? 4 : 0; k >= 0; k--) {$run.rule=$r;
    const part = k & 3, run = k && (k >> 2) + 1, s = stretches(g)[run], n = part === 0 || part === g.part ? s.most : 0, z = g.deep - run * step;
    let t = g.things[k]; if (t?.at === undefined) t = g.things[k] = null;
    $run.rule=2;if (t === null) {
      if ((part !== 0 && part !== g.part && part !== g.asks) || !draws) continue;
      
      
      if (part === 0) t = $spawnAt($s59, { at: [0, 0, 0, z], "boxes/flat": { first: s.from, count: n } });
      else if (part === 1) t = $spawnAt($s60, { at: [0, 0, 0, z], "boxes/mid": { first: s.from, count: n } });
      else if (FILES[part] === null) { if (part === 2) cutted(); else if (part === 3) fulled(); continue; }
      else t = FILES[part].stands(z, s.from, n);
      g.things[k] = t; if (n) repaint(g.deep);
    }
    const p = part === 0 ? t["boxes/flat"] : part === 1 ? t["boxes/mid"] : FILES[part].of(t); if (sits(t, sc)) repaint(g.deep);
    if (n && p.first !== s.from) { p.first = s.from; repaint(g.deep); }
    
    
    if (p.count !== n) { if (p.count > n) repaint(g.deep); p.count = n; }
    if (t.at.z !== z) { repaint(t.at.z); t.at.z = z; repaint(g.deep); };$run.rule=$r;
  };$run.rule=$r;
  if (g.frost?.at !== undefined) sits(g.frost, sc);
}finally{$run.rule=$r;$run.thing=$t}}

function glassed(b, top) {const $r=$run.rule,$t=$run.thing;try{
  if (glasses.has(top)) return;
  const z = depthOf(b), own = OF[b].scissor === undefined ? 0 : b; glasses.set(top, glass(z, own)); if (own === 0) depths.set(z, top); glassRoots.push(top);
  BOX.f[top * BOX_WORDS + W] = wide; BOX.f[top * BOX_WORDS + H] = high; $run.rule=2;sized(top, wide * 64, high * 64, wide * 64, high * 64); orders();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function unglassed(top) {
  unlists(top);
  const g = glasses.get(top); if (g.own === 0) depths.delete(g.deep); for (const t of [...g.things, g.frost]) if (t !== null) destroy(t);
  glasses.delete(top); rooms.delete(top); pasts.delete(top); glassRoots.splice(glassRoots.indexOf(top), 1); resoils(); orders(); repaint(g.deep);
}
function orders() {
  screen.fronts.length = screen.backs.length = 0;
  for (let i = 1; i < glassRoots.length; i++) (glasses.get(glassRoots[i]).deep >= 0 ? screen.fronts : screen.backs).push(glassRoots[i]);
  const byDepth = (a, b) => glasses.get(b).deep - glasses.get(a).deep; screen.fronts.sort(byDepth); screen.backs.sort(byDepth);
}
function deepens() {
  for (let i = 0, n = MARKED.n; i < n; i++) {
    const b = MARKED.u[i]; if ((FLAGS[b] & (ROOTED | ENDED | PLACED)) !== ROOTED || OF[b] === undefined) continue;
    const z = depthOf(b), want = z !== 0 || OF[b].scissor !== undefined, is = (FLAGS[b] & GLASSED) !== 0;
    if (want !== is) reroots(b);
    else if (is) {
      const top = holderOf(b), g = glasses.get(top); if (g === undefined) continue;
      
      if ((g.own !== 0) !== (OF[b].scissor !== undefined) || (g.deep !== z && g.own === 0 && (firstIn(top) !== ROW.i[top * ROW_WORDS + LAST] || depths.has(z)))) { reroots(b); continue; }
      if (g.deep !== z) { if (g.own === 0) { depths.delete(g.deep); depths.set(z, top); } g.deep = z; resoils(); orders(); } else if (g.own === 0) continue; panes(top);
    }
  }
}


const ended = (t) => t !== null && t.at === undefined, mends = () => { if (torn()) { remakes(); woke = true; drawn?.wake?.(); } }, torn = () => { if (ended(stage)) return true; for (const g of glasses.values()) if (g.things.some(ended) || ended(g.frost)) return true; for (const p of planes.values()) if (ended(p.thing)) return true; return false; };
BOXES.mends = mends;
const still = (t, says) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  (t !== null && t["boxes/undrawn"] === undefined ? undrawn(says) : t);}finally{$run.rule=$r;$run.thing=$t}};
function remakes() {const $r=$run.rule,$t=$run.thing;try{
  if (stage["boxes/asks"] == null) stage = stands();
  for (const root of glasses.keys()) panes(root); $run.rule=2;frostless = still(frostless, FROSTLESS); frostWaits = FROSTS.at.size !== 0;
  for (const top of stood.keys()) owedPlanes.add(top);;$run.rule=$r;
  longs?.remade(); typed?.remade();
  LINED.forEach((all) => all.forEach((t, k) => { if (t !== null && t["boxes/line"] === undefined) { all[k] = null; lined--; } })); $run.rule=2;pastIs = still(pastIs, PAST);;$run.rule=$r;
  for (const [word, l] of lacking) {$run.rule=2;l[1] = still(l[1], word);;$run.rule=$r;};$run.rule=$r;
  $run.rule=2;for (const [path, t] of fontless) fontless.set(path, still(t, `font ${path}: no file`));;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}



const unplane = (p) => plans.ends(p);
function facing(t) { const b = boxOf(t), top = b === 0 ? 0 : holderOf(b), p = planes.get(top); if (p !== undefined && (t.rotation === undefined ? 1 : 0) !== p.how) owedPlanes.add(top); }
function replants(ends) {const $r=$run.rule,$t=$run.thing;try{
  for (const top of owedPlanes) {$run.rule=$r;
    const b = firstIn(top), t = OF[b]; if (b === 0 || (FLAGS[b] & PLACED) === 0 || t === undefined) { if (listing === top) listing = 0; owedPlanes.delete(top); continue; }
    if (!rooms.has(top)) {
      if (ROW.i[b * ROW_WORDS + SID] === 0) { if (listing === top) listing = 0; owedPlanes.delete(top); continue; }
      if (listing === 0) { listing = top; lists(top, false); }
      if (!made(ends)) { nz = NaN; return false; }
      listing = 0;
    }
    rooming(top); if (!rooms.has(top)) { owedPlanes.delete(top); continue; }
    $run.rule=2;if (!draws) { owedPlanes.delete(top); continue; }
    if (plans === null) { waiters.add(top); planed(); owedPlanes.delete(top); continue; }
    const r = rooms.get(top), sz = t.size, how = t.rotation === undefined ? 1 : 0, deep = sz === undefined ? 0 : sz.z / 2; let p = planes.get(top);
    
    if (p !== undefined && p.on !== t) { unplane(p); p = undefined; }
    if (p === undefined) { planes.set(top, (p = { on: t, thing: null, how })); keeps(); }
    p.how = how; p.deep = deep;
    plans.says(p, r[0], slotsDrawn(r));
    planeSpan(top, p);
    owedPlanes.delete(top);
    if (owedPlanes.size !== 0 && ends?.()) { nz = NaN; return false; };$run.rule=$r;
  };$run.rule=$r;
  nz = NaN; return true;
}finally{$run.rule=$r;$run.thing=$t}}

function planeSpan(top, p) {
  const w = Math.fround(BOX.f[top * BOX_WORDS + W] * CM), h = Math.fround(BOX.f[top * BOX_WORDS + H] * CM), sz = p.on.size, z = p.on.rotation === undefined ? w : sz === undefined ? 0 : sz.z;
  const s = p.thing?.size; if (s !== undefined) { if (s.x !== w) s.x = w; if (s.y !== h) s.y = h; if (s.z !== z) s.z = z; }
  nearer(top);
}

const ABOVE = { d: ["position", ABSOLUTE, "width", "max-content"], rules: [], keys: {}, lacks: [] };
function plants(b, top) {
  const t = OF[b], sz = t === undefined ? undefined : t.size, o = top * ROW_WORDS, sid = styled([ABOVE.d], 0, null, null);
  if (ROW.i[o + SID] !== sid) { ROW.i[o + SID] = sid; marks(top, LAID); }
  sized(top, sz === undefined || !(sz.x > 0) ? 6400000 : (sz.x / CM) * 64, sz === undefined || !(sz.y > 0) ? 6400000 : (sz.y / CM) * 64, -1, -1); planted.set(top, sz === undefined ? 0 : sz.x + 4096 * sz.y);
  if (!nears.has(top)) { nears.set(top, 1); nearer(top); }
}



const nears = new Map(), EYE = new Float64Array(7), EN = new Float64Array(9); let perMeter = 0, flatEye = false;
function eyed() {
  if (nears.size === 0 || !turned(mainCamera, EYE, EN)) return false; const fov = mainCamera.camera; flatEye = !(fov > 0);
  perMeter = (CM * GLASS.high * sharp) / dense / (flatEye ? mainCamera.size?.y ?? 1 : 2 * Math.tan(fov / 2)); return true;
}
function nearest(went) {const $r=$run.rule,$t=$run.thing;try{
  if (!eyed()) return;
  
  $run.rule=2;if (went === undefined || went === mainCamera) for (const top of nears.keys()) nears1(top); else for (const t of went instanceof Set ? went : [went]) if (t) nears1(holderOf(rowOf(t)));;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
const nearer = (top) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (eyed()) nears1(top);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

const beyond = (N, i, side) => Math.max(0, Math.abs((WP[1] - EYE[1]) * N[i] + (WP[2] - EYE[2]) * N[i + 1] + (WP[3] - EYE[3]) * N[i + 2]) - (side * CM) / 2);
function nears1(top) {const $r=$run.rule,$t=$run.thing;try{
  const was = nears.get(top), t = OF[firstIn(top)]; if (was === undefined || t === undefined) return;
  const N = t.rotation === undefined ? EN : TN; if (!(N === EN ? worldPosition(t, WP) : turned(t, WP, TN)) || WP[0] !== EYE[0]) return;
  const is = flatEye ? perMeter : perMeter / Math.hypot(beyond(N, 0, BOX.f[top * BOX_WORDS + W]), beyond(N, 3, BOX.f[top * BOX_WORDS + H]), beyond(N, 6, 0));
  $run.rule=2;if (is > 1.1 * was || is < 0.4 * was) { nears.set(top, 2 ** Math.ceil(Math.log2(is / 1.1))); rescales(top); drawn?.wake?.(); };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
$run.rule=2;atlasHands.near = (b) => (nears.size === 0 ? 1 : nears.get(rootOf(b)) ?? 1);

const fars = [], refar = [], scales = [];;$run.rule=3;
cells.far = (b) => { const q = Math.round(4 * Math.log2(shownBy(b))); return (fars[b] = q && 64 + Math.max(-63, Math.min(63, q))); };
function rescales(b) {
  const was = fars[b]; if (SAID[b] !== undefined && was !== undefined && cells.far(b) !== was) refar.push(b); if (reshows(b)) goes(b);
  for (let k = firstIn(b); k !== 0; k = nextTo(k)) rescales(k);
}

const planted = new Map();


let dense = 0;

GLASS.news = () => { news = true; };
faces.fetch = (path, saved) => files.bytes(path, saved);
faces.heard = () => { fontCame = true; drawn?.wake?.(); };

const unturned = new Set();
bidi.asks = (b) => { unturned.add(b); if (bidi.asked) return; bidi.asked = true; thenWakes($later("boxes/bidi.mjs", () => import("./bidi.mjs")), (m) => { bidi.is = m; bidiCame = true; }); };

const fontless = new Map();
faces.lacked = (path) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (!fontless.has(path)) fontless.set(path, undrawn(`font ${path}: no file`));;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
const fontAs = (face, px) => fonted(font(face, px * dense), dense, face, px * dense);
cells.of = (face, px, cp, k, far) => lettered(fontAs(face, px), cp, k, far);

const DRAWN_IN = { font: 0, cp: 0 };
const fontOf = (row) => { const id = GLYPH.u[row * GLYPH_WORDS + GL]; if (id === 0) return null; const o = id * LETTER_WORDS; DRAWN_IN.font = fontAs(LETTER.u[o + L_FACE], LETTER.f[o + L_PX]); DRAWN_IN.cp = LETTER.u[o + L_CP]; return DRAWN_IN; };


$run.rule=2;if (draws) { atlasHands.wants = wantsPicture; atlasHands.again = againPicture; atlasHands.gave = decodes; pics.held = inHands; } atlasHands.held = () => aside; atlasHands.ebbs = (full) => { ebbs(); if (full !== 0) woke = true; if (biding.size !== 0) drawn?.wake?.(); };
pics.bytes = (address, saved, far) => files.bytes(address, saved, undefined, far); pics.nears = (address) => files.nears(address);
const gets = (pic) => { for (const b of pic.by) { if (reshows(b)) goes(b); reshown(b); pictured[picturedN++] = b; } pic.by.clear(); };
pics.came = (pic, bitmap, same) => { if (bitmap !== null && lacked.size !== 0) unlacks(pic); biding.add(pic); drawn?.wake?.(); return pixelled(pic, bitmap, same); };
pics.lacked = (pic, why) => { biding.add(pic); drawn?.wake?.(); const a = pic.address, d = /^data:[^,]*,/i.exec(a); lacked.set(pic, [`url(${d ? `${d[0]}… ${a.length} letters` : a}): ${why}`, null]); tellsLacked(); };


const lacked = new Map(), unlacks = (pic) => { const l = lacked.get(pic); if (l === undefined) return; if (l[1] !== null) destroy(l[1]); lacked.delete(pic); };
function tellsLacked() {const $r=$run.rule,$t=$run.thing;try{ for (const [pic, l] of lacked) {$run.rule=$r; const on = l[1] !== null && l[1]["boxes/undrawn"] !== undefined, is = showing(shown.indexOf(pic)); $run.rule=2;if (is && !on) l[1] = undrawn(l[0]); else if (on && !is) { destroy(l[1]); l[1] = null; };$run.rule=$r; };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}
let wholeAt = NaN; canvas.pending((whole, at, waits) => { tellsLacked(); let n = +(aside ? wholeAt !== at || time.now === at : lettersAway.size !== 0); if (!aside) wholeAt = at; for (let i = 1; i < shown.length; i++) if (coming(shown[i], at, waits) && (whole !== false || shown[i].sized.size === 0) && showing(i)) n++; return n; });




const goes = (atlasHands.goes = (b) => { const w = AS[1], h = AS[2], s = sizing.get(b); if (s === undefined) sizing.set(b, [clock, w, h, TICKED, 0]); else if (s[1] !== w || s[2] !== h) { s[3] = Math.max(s[3], clock - s[0]); s[0] = clock; s[1] = w; s[2] = h; s[4] = 0; } });


atlasHands.going = (b) => { const s = sizing.get(b); return s !== undefined && s[4] === 0; };
const asksAgain = (s, b) => {
  const stood = clock - s[0];
  if (stood <= s[3]) { if (outgrew(b)) pictured[picturedN++] = b; return; }
  if (s[4]) { sizing.delete(b); return; }
  s[3] = 2 * stood; s[4] = 1; reshown(b); pictured[picturedN++] = b;
};


const DISPLAY = P.display.w, styleAt = (b) => S.lay[ROW.i[b * ROW_WORDS + SID]] * LAY_WORDS, inlines = (b) => { for (let k = firstIn(b); k !== 0; k = nextTo(k)) { const d = LAY.u[styleAt(k) + DISPLAY]; if (d === 2 || d === 3 || d === 5 || d === 7) return true; } return false; };
function reshapes(of = null) {const $r=$run.rule,$t=$run.thing;try{
  uncells(of); unletters(of); unsoftens(of); $run.rule=2;$z(GLASS.round += $adds(1)); whole = true;
  if (of === null) { for (const b of casters.keys()) pictured[picturedN++] = b; casters.clear(); };$run.rule=$r;
  for (let b = 1; b < most; b++) {
    if (of === null || of.has(LAY.u[styleAt(b) + LAY_FACE])) { if (SAID[b] !== undefined) marks(b, SHAPED | LAID); else if (of !== null && inlines(b)) marks(b, LAID); }
    if ((SAW[b] & OF_FACE) !== 0) marks(b, RULED);
  }
}finally{$run.rule=$r;$run.thing=$t}}



const TOLD = [];
function asks() {
  if (byHand.length !== 0) { for (const t of byHand) { const b = boxOf(t); if (b !== 0 && (KIND[b] & SCROLLS) === 0 && scrolls(b, t["boxes/hand"]?.x ?? 0, t["boxes/hand"]?.y ?? 0)) scrolled(b); } byHand.length = SAYS.length = 0; }
  if (asked.size === 0) return;
  for (const [t, pending] of asked) {
    const sc = t.scroll, b = boxOf(t);
    if (sc === undefined || b === 0) { asked.delete(t); continue; }
    if (longs !== null && (sc.rows !== 0 || longs.LONG.has(t))) moved.push(t);
    let x = sc.x, y = sc.y; const o = b * BOX_WORDS;
    
    if (y === Infinity) KIND[b] |= STAYS; else if (y !== BOX.f[o + SY]) KIND[b] &= ~STAYS;
    if (scrolls(b, x, y)) scrolled(b);
    const hx = BOX.f[o + SX], hy = BOX.f[o + SY]; ends(b);
    
    if (noWord(x)) x = sc.x = hx; if (noWord(y)) y = sc.y = hy;
    
    
    const hold = !(KIND[b] & STAYS);
    const dx = hx !== x && hold && !Object.is(pending?.x, x);
    const dy = hy !== y && hold && !Object.is(pending?.y, y);
    if (!dx && hx !== x) sc.x = hx;
    if (!dy && hy !== y) sc.y = hy;
    if (dx || dy) asked.set(t, { x: dx ? x : undefined, y: dy ? y : undefined });
    else asked.delete(t);
  }
  SAYS.length = 0;
}




const heldBy = (t) => { let by = laid.holds?.(t) ?? 0; if (buttoned.size !== 0) for (const [p, b] of buttoned) if (b === t) by |= 1 << p; return by; };
const spanned = (b) => { const root = rootOf(b); return spans(b, glasses.has(root) ? 0 : root, MIDST, false, true); }, apart = (x, y, x0, y0, x1, y1) => Math.max(x0 - x, x - x1, 0) + Math.max(y0 - y, y - y1, 0);

const noWord = (at) => at < 0 && at > -1e-8;
function retakes() {
  for (let i = 0; i < taken.length; i += 2) {
    const e = taken[i], t = OF[e]; if (t === undefined) continue;
    if (t.scissor !== undefined || cutBy(e)) cuts(t);
    
    if (runsOf(HERS[e] || ROW.i[e * ROW_WORDS + SID]) && !boxless(t)) saysBegun(t, e);
    const was = taken[i + 1], by = heldBy(was); if (was?.["boxes/hand"] !== undefined) saysHad(t, e, handOn(e)); if (by !== 0 || ((KIND[e] & HOVERS) !== 0 && hovers(e) !== 0)) { const is = spanned(e); went.push(e, was, by, is ? MIDST[0] : NaN, is ? MIDST[1] : NaN, is ? MIDST[2] : NaN, is ? MIDST[3] : NaN); }
    if (t.textInput !== undefined && was !== undefined && (was === dropped || was.textInput?.focused)) typesOn(e, t, t.textInput, was);
    if ((KIND[e] & SCROLLS) === 0) continue;
    const sc = t.scroll; if (sc === undefined) continue;
    TOLD[e] = NaN;
    if (!noWord(sc.x) || !noWord(sc.y)) continue;
    asked.delete(t);
    const o = e * BOX_WORDS; sc.x = BOX.f[o + SX]; sc.y = BOX.f[o + SY]; ends(e);
  }
}
function goesOn() {const $r=$run.rule,$t=$run.thing;try{
  SAYS.length = 0;
  for (let i = 0; i < went.length; i += 7) {$run.rule=$r;
    const e = went[i], was = went[i + 1], by = went[i + 2], x0 = went[i + 3], y0 = went[i + 4], x1 = went[i + 5], y1 = went[i + 6], t = OF[e], root = rootOf(e), flat = glasses.has(root); if (t === undefined || !spanned(e)) continue;
    const over = (KIND[e] & HOVERS) === 0 ? 0 : hovers(e); let on = by | over; if (apart((x0 + x1) / 2, (y0 + y1) / 2, MIDST[0], MIDST[1], MIDST[2], MIDST[3]) !== 0) for (let q = on; q !== 0; q &= q - 1) {
      const p = 31 - Math.clz32(q & -q), x = flat ? XS[p] : p === 0 && PT[0] === root ? PT[1] : NaN, y = flat ? YS[p] : PT[2], far = apart(x, y, MIDST[0], MIDST[1], MIDST[2], MIDST[3]);
      if (far !== 0 && !(far < apart(x, y, x0, y0, x1, y1))) on &= ~(1 << p);
    }
    $run.rule=2;laid.took?.(was, t, on & by);
    if (buttoned.size !== 0) for (const [p, b] of buttoned) if (b === was && t.press !== undefined && ((on >>> p) & 1) === 1) { buttoned.set(p, t); t.press.held = 1; }
    for (let q = on & over; q !== 0; q &= q - 1) hoversOn(e, 31 - Math.clz32(q & -q), XS, YS);;$run.rule=$r;
  };$run.rule=$r;
  went.length = 0; handHeld = false; tells();
}finally{$run.rule=$r;$run.thing=$t}}

function spaced(b) { const s = OF[b]?.textInput; if (s === undefined || ROW.i[b * ROW_WORDS + SID] === 0) return; const n = rowsOf(b); if (s.rows !== n) s.rows = n; }

function ends(b) {
  const o = b * BOX_WORDS; if (OF[b] === undefined || ((KIND[b] & SCROLLS) === 0 && BOX.f[o + SX] === 0 && BOX.f[o + SY] === 0)) return;
  const end = far(b, 1), sc = OF[b].scroll; if (ROW.i[b * ROW_WORDS + ASKW] !== NEVER && scrolls(b, BOX.f[o + SX], (KIND[b] & STAYS) !== 0 ? end : BOX.f[o + SY])) slid(b);
  if (TOLD[b] !== end) { TOLD[b] = end; if (sc !== undefined && sc.end !== end) sc.end = end; }
}


function resumes() {
  standing = false; woke = true;
  for (const [b, top] of PLANES) if (OF[b] !== undefined && holderOf(b) === top) tree.planted(b, top);
  comes(GLASS_BOX); for (const top of new Set(PLANES.values())) comes(top);
  for (let b = 1; b < most; b++) {
    const o = b * BOX_WORDS, sid = ROW.i[b * ROW_WORDS + SID], t = OF[b]; if (t !== undefined && boxless(t)) boxOver(t); if (holderOf(b) === 0 || sid === 0) continue;
    const moved = movesOf(b) !== 0; SPOKE[b] = clock; if (!moved && BOX.u[o + INKS] === S.ink[sid]) continue;
    if (moved) { rest(b); rebits(b); relisted(b); } again(b);
  }
}
function sheetsAnew(again) {
  if ((again & 2) !== 0) for (let i = 1; i < shown.length; i++) gets(shown[i]);
  if (fontCame || (again & 1) !== 0) { fontCame = false; reshapes((again & 1) !== 0 ? null : facesNew); facesNew.clear(); }
}
function strides() { dueAt = Infinity; strays(); moving(); for (let motion = movers.next; motion !== movers; motion = motion.next) { glide(motion); const l = motion.gait === 0 ? 0 : motion.last; if (l < dueAt) dueAt = l; } }








const STAGE = 2 ** 30, HAND_MS = 25, REMAKE_MOST = 16; let aside = false, handing = false, handHeld = false, over = false, toldN = 0, againN = 0, owed = Infinity, listing = 0, beatAt = 0, asker; const awaited = () => canvas.heir && !canvas.drawn;;$run.rule=3; draw.ends = () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  over || awaited() || handHeld || ((handing || went.length !== 0) && Date.now() - beatAt < HAND_MS) ? false : asker?.due?.() === true;}finally{$run.rule=$r;$run.thing=$t}};

const fallen = (b) => { for (let k = b; k !== 0; k = holderOf(k)) if (OF[k] !== undefined && boxless(OF[k])) return true; return false; };

function runs(now = clock) { if (gliders !== 0) { steps(now, pieces, !whole); ticks(now - zero, pieces); } }


function pauses(left, now) {
  if (now !== undefined && gliders !== 0) {
    
    
    if (now >= dueAt) for (let motion = movers.next; motion !== movers; motion = motion.next) {
      const b = motion.box; if (motion.gait >= 2 && now >= motion.last && LAYING[b] === undefined) { STRETCH[0] = Infinity; continues(motion, b, stretch(b, now, STRETCH), now); }
    }
    
    
    const kept = dirtN; runs(now); tellsWhere(false); undirts(kept);
  } else tellsWhere(false);
  owed = left; aside = woke = true;
}


const owesNone = () => MARKED.n + owedPlanes.size + biding.size + cellsBack.length + lettersBack.length + RELAYS.size + heldN + sizing.size + fontCame + bidiCame + sitesOwed + linesOwed + cooling + frostWaits + rolesOwed + filesCame.length === 0 && (typed === null || !typed.typing()), dozes = (d, e) => (drawn = d)?.doze ?? e?.wait ?? "rest";
export function frame(left, now = clock, k = NaN, e, d) {const $r=$run.rule,$t=$run.thing;try{
  aside = handing = false; asker = d; handHeld = false; beatAt = Date.now(); $run.rule=2;const late = d?.due?.() === true && owed === Infinity;;$run.rule=$r; typed?.keepsEnd();
  
  $run.rule=2;if (owed <= 3 * STAGE) { if (stage["boxes/asks"] == null) remakes(); const a = stage["boxes/asks"]; if ((a & READ) === 0) stage["boxes/asks"] = a | READ; wents(); d?.due?.(true); if (!finishes(now)) return pauses(owed, now); took = 1; beatAt = Date.now(); }
  while (filesCame.length !== 0) filesCame.pop()();
  if (now !== clock) { clockWas = clock; clock = pointClock.now = now; }
  if (now !== walked) { wound = now < walked ? +(now === watch()) : wound === 1 ? 2 : 0; unwinds ||= wound !== 0; walked = now; }
  if (standing && now !== 0) resumes();
  if (!(S.made < S.due)) sweeps();
  lost = left;
  
  
  let a = stage["boxes/asks"]; if (a == null) { remakes(); a = stage["boxes/asks"]; }
  if (a !== asksWas) { linesOwed = true; woke = true; if (((a & 1) !== 0) !== watched) { watched = !watched; linesAll = true; linesAt = 1; lineStackN = owedLinesN = 0; linesMid = false; a &= ~LINING; } if (((a & LOOKS) !== 0) !== looking) { looking = !looking; looks(); } if (reading) rolesOwed = true; if (((a & READS) !== 0) !== reading) { reading = rolesOwed = !reading; nz = NaN; if (!reading && roles !== null) roles.roles(null, types); } const n = (a >> 1) & ASKED; if (n !== counted) { counted = n; countOwed = n !== 0; } asksWas = stage["boxes/asks"] = (a & ~LENS) | READ | (GLASS.lens !== null ? LENS : 0); }
  
  const amid = owed > 5 * STAGE && owed < 6 * STAGE, hearingMore = owed > 6 * STAGE && owed !== Infinity;
  if (amid) wents();
  else if (k !== nz || left.length || hearingMore) {
    nz = k; const last = toldN, unheard = heard(owed - 6 * STAGE, late); unwinds ||= wound === 1;
    
    if (!over) over = owed !== Infinity && 2 * againN > MARKED.n + unhung() + STYLED.size + WORDED.size;
    else if (toldN || !hearingMore) over = 2 * toldN > MARKED.n + unhung() && toldN < 2 * last;
    if (unheard !== 0) return pauses(6 * STAGE + unheard, now);
    if (owed > 6 * STAGE && draw.ends()) return pauses(6 * STAGE, now);
  } else over = false;
  const mode = me?.god ? BOXES.from : null; if (mode !== modeSaid) { modeSaid = mode; for (let b = 1; b < most; b++) if ((FLAGS[b] & (ROOTED | ENDED | PLACED)) === ROOTED && OF[b] !== undefined) marks(b, RULED); }
  if (!amid && longs !== null && longs.longs(moved)) heard(0);
  const dn = devicePixelRatio || 1, safe = canvas.safeArea; GLASS.share ||= canvas.share;
  pass: {
  if (owed > 5 * STAGE) while (refar.length !== 0) { const b = refar.pop(); if (SAID[b] !== undefined) marks(b, SHAPED | LAID); }
  if (canvas.width !== wide || canvas.height !== high || dn !== sharp || safe !== safeSaid || news) {
    news = false;
    
    if (dn > dense) { if (dense !== 0) reshapes(); dense = GLASS.dense = dn; GLASS.parts = dn < 1.5 ? 4 : dn < 2.5 ? 2 : 1; }
    const stepped = dn !== sharp; wide = canvas.width; high = canvas.height; sharp = dn; safeSaid = safe; GLASS.wide = wide; GLASS.high = high; $z(GLASS.round += $adds(1)); wholeAt = NaN;
    
    const s = GLASS.safe; s[0] = s[1] = s[2] = s[3] = 0;
    if (safe) { s[0] = Math.max(0, safe[1]); s[1] = Math.max(0, wide - safe[0] - safe[2]); s[2] = Math.max(0, high - safe[1] - safe[3]); s[3] = Math.max(0, safe[0]); }
    blocks(canvas.cutouts, s);
    GLASS.coarse = browsers("(pointer: coarse)");
    if (blocked.size !== 0) for (const [shape, r] of blocked) { const B = shape.blocks; for (let i = 0; i < B.length; i++) { const now = queried(B[i].q); if (now !== (((r[1] >> i) & 1) === 1)) { lacks(B[i].lacks, now ? r[0] : -r[0]); r[1] ^= 1 << i; } } }
    
    for (let b = 1; b < most; b++) if ((SAW[b] & OF_GLASS) !== 0) marks(b, RULED);
    BOX.f[GLASS_WIDE] = wide; BOX.f[GLASS_HIGH] = high; BOX.f[GLASS_DENSE] = dn; pieces(0, 1); if (stepped) owesAll();
    if (FROSTS.at.size) FROSTS.owed = true;
    for (const g of glassRoots) { BOX.f[g * BOX_WORDS + W] = wide; BOX.f[g * BOX_WORDS + H] = high; sized(g, wide * 64, high * 64, wide * 64, high * 64); }
    nearest();
    whole = true;
  } else if (!woke && !unwinds && owesNone()) { if (movers.length + shoved.size === 0) return wound !== 0 ? 1 : dozes(d, e); if (now < soonest && now < dueAt) break pass; }
  calm = e?.wake?.() ?? calm;
  
  if (owed > 5 * STAGE) { const again = begins(d, draw.ends); if (fontCame || again !== 0) sheetsAnew(again); if (RELAYS.size !== 0) { for (const b of RELAYS) if (OF[b] !== undefined || SAID[b] !== undefined) owesBox(b); RELAYS.clear(); } }
  if (bidiCame) { bidiCame = false; for (const b of unturned) if (OF[b] !== undefined || SAID[b] !== undefined) marks(b, SHAPED | LAID); unturned.clear(); }
  took = settles(owed > 5 * STAGE ? draw.ends : undefined); if (took === null) { took = true; return pauses(5 * STAGE + 1, now); } if (took) { stirred = true; if (taken.length !== 0) retakes(); } dropped = null; if (!amid) { handing = false; if (went.length === 0) handHeld = false; }
  if (took && owed > 5 * STAGE && draw.ends()) return pauses(5 * STAGE, now);
  if (toPlantN !== 0) { for (let i = 0; i < toPlantN; i++) { const b = toPlant[i], top = holderOf(b); if (top !== 0 && stood.get(top) === b && !planted.has(top)) plants(b, top); } toPlantN = 0; }
  if (unwinds) winds();
  if (told.length !== 0) follows();
  if (byHand.length !== 0) hads();
  if (now >= soonest) rested(now);
  if (now >= dueAt) { if (movers.length !== 0) strides(); else dueAt = Infinity; }
  runs();
  if (heldN !== 0) { let kept = 0; for (let i = 0; i < helds.length; i += 2) if (helds[i] > now) { helds[kept++] = helds[i]; helds[kept++] = helds[i + 1]; } else { sitesUnder(helds[i + 1]); linesUnder(helds[i + 1]); } helds.length = heldN = kept; }
  if (cooling) warms(); if (frostWaits) frosts();
  if (sizing.size !== 0 && MARKED.n === 0) sizing.forEach(asksAgain);
  
  const lay = !(owed === Infinity && MARKED.n + unplaced() === 0 && joinedN === 0 && owedPlanes.size === 0 && picturedN === 0 && biding.size === 0 && listedOnce);
  const all = !lay || laysOut(now); if (all && amid && handing) return frame(left, now, k, e, d); if (!all) return pauses(owed);
  
  if (vast.length !== 0 && $within("covered" , gpu)) covers_();
  if (lay) {
    took = 1; if ((woke = MARKED.n + joinedN + owedPlanes.size + picturedN + biding.size + placedN + asked.size + moved.length + cooling + frostWaits + sizing.size + refar.length + sitesOwed + linesOwed + rolesOwed + unsettled()) !== 0) return 1;
  }
  asks(); if (sitesOwed) tellsSites(); if (unheard.size !== 0) hearkens(); if (reading && WRITTEN.n + unsaid !== 0) rolesOwed = true; flush(); if (linesOwed) tellsLines();
  if (typed !== null) typed.shows(now, false, onGlass, undrawn, slid);
  if (went.length !== 0) goesOn(); if (rolesOwed) tellsRoles();
  
  
  return (woke = asked.size + coasting + RELAYS.size + unsettled() + amid + cooling + frostWaits + moved.length) + movers.length + shoved.size || (wound === 0 && owesNone() ? dozes(d, e) : "rest");
  }
  runs(); flush(); return 1;
}finally{$run.rule=$r;$run.thing=$t}}
function laysOut(now) {const $r=$run.rule,$t=$run.thing;try{
  
  $run.rule=2;if (owed <= 5 * STAGE) asker?.due?.(true);
  if (joinedN !== 0 || owedPlanes.size !== 0 || picturedN !== 0 || !listedOnce) stirred = true;
  const left = rulings(began, owed - 4 * STAGE); if (left !== 0) { owed = 4 * STAGE + left; return false; } if (owed > 4 * STAGE && draw.ends()) { owed = 4 * STAGE; return false; }
  if (stood0 !== 0) { spare.push(stood0); stood0 = numbered = 0; }
  if (hid !== 0) { hid = 0; reasks(); strides(); }
  deepens();
  const unlaid = lays(owed < 4 * STAGE, owed - 3 * STAGE); if (unlaid !== 0) { owed = 3 * STAGE + unlaid; return false; }
  offCamera(glasses);
  if (placing.length !== 0 && placeMoved()) { const again = lays(true, STAGE - 1); if (again !== 0) { owed = 3 * STAGE + again; return false; } offCamera(glasses); }
  if (draw.ends()) { owed = 3 * STAGE; return false; }
  return finishes(now);
}finally{$run.rule=$r;$run.thing=$t}}

function placeMoved() {
  let on = false;
  for (let i = 0; i < placing.length; i += 4) {
    const b = placing[i], m = placing[i + 1], at = placing[i + 2], n = placing[i + 3], o = b * BOX_WORDS, u = holderOf(b); let mine = -1, others = false;
    
    const g = motions[b]; if (g === undefined) continue; unglides(g);
    
    for (let k = 0; k < WAS.n; k++) { const c = WAS.u[k * WAS_WORDS]; if (c === b) mine = k; else if (u === 0 || within(c, u) || within(u, c)) others = true; }
    
    if (mine >= 0 && SAID[b] !== undefined && WAS.f[mine * WAS_WORDS + 3] !== BOX.f[o + W]) others = true;
    if (n !== 0 && others) {
      const from = laidAs(S.lay[HERS[b] || ROW.i[b * ROW_WORDS + SID]]); for (let k = at; k < at + n; k++) { const w = FROMV[k * 4]; from[w] = FROMV[k * 4 + 2]; if (FROMV[k * 4 + 1] === 2) from[w + 1] = FROMV[k * 4 + 3]; }
      LAYSTOPS.set(m, [from, null]); relays(b); on = true; continue;
    }
    if (mine >= 0) { placed(m, WAS.f[mine * WAS_WORDS + 1], WAS.f[mine * WAS_WORDS + 2], WAS.f[mine * WAS_WORDS + 3], WAS.f[mine * WAS_WORDS + 4]); BOX.u[o + BITS] = bits(b); remoted(b); }
  }
  placing.length = 0; fromN = 0;
  return on;
}

function laidSo() {
  $z(stale.n += $adds(1));
  asks();
  if (took) for (let i = 0; i < taken.length; i += 2) ends(taken[i]);
  
  for (let i = 0, sized = null; i < WAS.n; i++) {
    const r = i * WAS_WORDS, b = WAS.u[r], u = holderOf(b);
    if (u !== 0 && planes.size !== 0) { const p = planes.get(u); if (p !== undefined) planeSpan(u, p); }
    sitesUnder(b); if (watched) linesUnder(b);
    unbounds(b); if (!stirred && met(b)) stirred = true;
    if (u !== 0) ends(u); if (KIND[b] & TYPES) spaced(b);
    
    if (u !== 0 && KIND[u] & LONGS) { const t = OF[u]; if (t !== sized) { sized = t; longs.measures(t); if (!moved.includes(t)) moved.push(t); } }
    else if (KIND[b] & LONGS && !moved.includes(OF[b])) moved.push(OF[b]);
  }
  if (riched < WRITTEN.n) fulls();
}


function finishes(now) {const $r=$run.rule,$t=$run.thing;try{
  
  $run.rule=2;if (owed >= 3 * STAGE) { laidSo(); if (went.length !== 0) goesOn(); if (dueAt <= clock) for (let motion = movers.next; motion !== movers; motion = motion.next) { const b = motion.box; if (motion.gait !== 0 || motion.last > clock || LAYING[b] !== undefined || !shows(b)) continue; STRETCH[0] = Infinity; borne(motion, stretch(b, clock, STRETCH)); } }
  
  if (owed >= 2.5 * STAGE) for (const root of glassRoots) { if (roomOf(root) === undefined) { lists(root); repaint(glasses.get(root).deep); } if (!made(draw.ends)) { owed = 2.5 * STAGE; return false; } }
  for (let i = 0, n = MARKED.n, was = owed - 2 * STAGE; i < n; i++) {
    const b = MARKED.u[i], m = ROW.u[b * ROW_WORDS + MARKS]; if ((m & WALKED) !== 0) continue;
    if (listing === 0) {
      if (watched) linesUnder(b);
      if (stood.size !== 0 && (m & (RULED | INKED | SHOVED | PAINTED | PENNED | LISTED)) !== 0) restirs(b);
      if (!stirred && (m & (INKED | SHOVED | LISTED)) !== 0 && met(b)) stirred = true;
      if ((m & (INKED | SHOVED | LAID | LISTED)) !== 0) unbounds(b);
      
      if ((m & (INKED | PENNED | LETTERED | LAID | SHAPED | LISTED)) !== 0) { softens(b, fontOf); ready(b); }
      if (((m & LISTED) !== 0 || ((m & (INKED | PAINTED | HUED | SIZED)) !== 0 && casters.size !== 0 && recasts(b))) && holderOf(b) !== 0 && rooms.has(rootOf(b))) { listing = rootOf(b); changes(b); }
    }
    if (listing !== 0) { if (!made(draw.ends)) { owed = 2 * STAGE + Math.min(n - i, was); return false; } roomed(listing); listing = 0; }
    ROW.u[b * ROW_WORDS + MARKS] |= WALKED;
    if ((m & (INKED | SHOVED | LETTERED)) !== 0 && (FLAGS[b] & PLACED) !== 0) roomed(holderOf(b));
    
    if ((m & INKED) !== 0) owesUnder(b); else { if ((m & SHOVED) !== 0) { const again = shoved.has(b); shoved.set(b, clock); if (!slides(b, again, clock)) owesUnder(b); } if ((m & PAINTED) !== 0) owesOwn(b); if ((m & PENNED) !== 0) owesWords(b); if ((m & FADED) !== 0 && !fades(b, clock)) owesUnder(b); if ((m & HUED) !== 0) tinted[tintedN++] = b; if ((m & LETTERED) !== 0) reworded[rewordedN++] = b; if ((m & SIZED) !== 0) resized[resizedN++] = b; } if ((m & (INKED | SIZED)) !== 0 && carried(b)) { RESTING.add(b); const motion = motions[b]; if (motion !== undefined && motion.gait < 0) motion.last = dueAt = 0; } if ((m & (INKED | SIZED | SHOVED)) !== 0) { const is = turnsBy(b); if (is !== (scales[b] ?? 1)) { scales[b] = is; rescales(b); } else if (reshows(b)) goes(b); }
    ends(b); if (KIND[b] & TYPES) spaced(b);
    if (--was > 0 && i + 1 < n && draw.ends()) { owed = 2 * STAGE + Math.min(n - i - 1, was); return false; }
  }
  for (let i = 0; i < joinedN; i++) {
    const b = joined[i]; if (b === 0 || holderOf(b) === 0 || ROW.i[b * ROW_WORDS + SID] === 0) continue;
    const root = rootOf(b); if (listing === 0) { if (stood.has(root)) unheard.add(root); if (!rooms.has(root)) { joined[i] = 0; continue; } softens(b, fontOf); ready(b); listing = root; joins(b); }
    if (!made(draw.ends)) { owed = 2 * STAGE; return false; }
    listing = joined[i] = 0; roomed(root); unbounds(b); owesUnder(b); sitesUnder(b);
  }
  joinedN = 0;
  for (const root of glassRoots) if (!rooms.has(root)) roomed(root);
  for (const root of shrunk) {
    if (listing === 0 && rooms.has(root)) { listing = root; lists(root, glasses.has(root)); if (glasses.has(root)) repaint(glasses.get(root).deep); }
    if (!made(draw.ends)) { owed = 2 * STAGE; return false; }
    if (listing !== 0) roomed(root); listing = 0; shrunk.delete(root);
  }
  
  
  if (!listedOnce) { listedOnce = true; ranked(spotOf); $z(stale.n += $adds(1)); }
  clears(); if (owed > STAGE) { const undrawn_ = letters(draw.ends, awaited()); if (undrawn_ !== 0 || draw.ends()) { owed = STAGE + undrawn_; return false; } }
  if (owed > 0) { early = true; if (owed >= STAGE) dues(); const left = laysOwed(clock, pieces, !whole, owed, draw.ends); early = false; if (left === 0) stamp++; if (left !== 0 || draw.ends()) { owed = left; return false; } }
  if (owed >= 0) inked();
  if (owed >= -1) {
    if (sitesOwed && !tellsSites(draw.ends)) { owed = -1; return false; }
    if (owedPlanes.size !== 0 && !replants(draw.ends)) { owed = -1; return false; }
    if (unheard.size !== 0) hearkens();
    if (sizing.size !== 0) sizing.forEach(asksAgain);
  }
  if (owed > -2 && biding.size + picturedN !== 0 && draw.ends()) { owed = -2; return false; }
  biding.forEach(gets); biding.clear();
  for (let i = 0; i < picturedN; i++) {
    const b = pictured[i]; if ((OF[b] === undefined && SAID[b] === undefined) || !holderOf(b)) continue;
    
    
    
    if (gliders && ridden(b) >= 0) owesBox(b, true);
    const held = HELD_LAYERS.has(b);
    relisted(b);
    if (held || HELD_LAYERS.has(b)) owesOwn(b);
  }
  picturedN = 0;
  flush(true);
  if (linesOwed) tellsLines();
  typed?.shows(now, true, onGlass, undrawn, slid);
  if (reading) { if (draw.ends()) rolesOwed = true; else tellsRoles(); }
  return true;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("boxes/tool.js",$m,{});
