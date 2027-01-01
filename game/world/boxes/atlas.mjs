import{module as $module,time}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./atlas.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { P, BOX_WORDS, INK_WORDS, W, H, INKS, WORDS_AT, WORDS_N, CELL_WORDS, CELL_COLORS, CELL_WHOLE, C_SPOT, C_WIDE, C_HOW, C_BOX, CAST_WORDS, GLYPH_WORDS, G_LETTER, G_CELL, RULE, L_HOW, L_STOPS, L_SPOT, L_FIT, FIT, AGAIN, F_CELL, F_MIDDLE, FRAME_WORDS, BITS, BIT_ROUND, LAYER, LAYER_HEAD, LAYER_WORDS, SHADOW_HEAD, SHADOW_WORDS } from "./form.mjs";
import { cells, celled, hands as inks, reach, blurs, movesOf, PARTS, OPAQUE, ANEW, KEPT } from "./paints.mjs";
import { layerAt, LACKED, RELAYS } from "./lays.mjs";
import { GLYPH, LETTER, LETTER_WORDS, L_FACE, L_FAR, SOFT, used } from "./letters.mjs";
import { INKS as STYLES, GLASS, pics, lends, spares, lengthOf, isLength } from "./styles.mjs";
import { JOINED, textOf, metrics, bounds, BOUNDS, font, came, lone } from "./faces.mjs";
import { BOX, OF, gone } from "./rows.mjs";
import { SIZES, textures, sheets as kept, SIDE as MOST } from "./pane.js";
import { PAD } from "./pads.mjs";
import { enough, formed } from "./pics.mjs";
import * as cut from "./threads.js";






const STEP = 1024;
let tall = 512, highest = 0, rows = 0;



const ample = () => (GLASS.share || 1) * Math.min(MOST * MOST, Math.max(8 * GLASS.wide * GLASS.high * GLASS.dense ** 2, (MOST / GLASS.dense) ** 2)), sides = () => { const n = ample(), wide = Math.max(256, 256 * Math.floor(Math.sqrt(n) / 256)); return [wide, Math.min(MOST, Math.floor(n / wide))]; };
export const sheets = kept;

const PICTURE = textures.boxesPictures.size, EXTENTS = [textures.boxesLetters.size, PICTURE];


export const hands = { picture: () => {}, wants: null, again: null, gave: () => {}, goes: null, near: () => 1, held: () => false, ebbs: () => {}, smooth: "medium" };

export const biding = new Set();
function grows(which, wide, high) {
  const size = SIZES[which], extent = EXTENTS[which];
  extent[0] = Math.min(extent[0], wide); extent[1] = Math.min(extent[1], high);
  size[0] = wide; size[1] = high;
}


export function picture(x, y, wide, high, texels, which = 1) {
  const extent = EXTENTS[which], size = SIZES[which];
  if (x + wide > extent[0] || y + high > extent[1]) { extent[0] = size[0]; extent[1] = size[1]; }
  hands.picture(x, y, wide, high, texels, which);
}
function fresh() {
  const [w, h] = SIZES[0]; shelves.length = strips.length = 0; free[0].clear(); rooms[0].clear();
  if (w * h > 4 * live) grows(0, Math.max(256, w >> 1), Math.max(64, h >> 1));
}





const LEAST = 1 << 21, asked = [0, 0]; let stood = 0, live = LEAST, crest = 0, rested = 0, full = GLYPH.n > 1 ? 1 : 0, began = 0, calm = false, beat = 0;

export function begins(d, ends) {
  const area = PICTURE[0] * PICTURE[1]; if (area !== carried) { prior = area < carried ? 0 : prior + carried; carried = area; }
  beat++; was = null; drew = d; ANEW.clear(); if (moving.length) moves(); if (back.length !== 0) lands(); if (landed.length !== 0) { letters(ends); handsInk(); }
  
  
  if (asked[0] - stood > live) live = asked[0] - stood;
  
  
  if (came.size !== 0) { let all = asked[0]; for (const f of fonts) if (f && [...f.faces].every((face) => came.has(face))) all += f.held; if (all >= 2 * Math.max(LEAST, live + asked[0] - all)) full |= 1; }
  const again = anew ? 2 : 0; anew = false; if (calm && (began | full | again) === 0 && !(tall < 512 && 2 * used < rows)) return 0;
  calm = true;
  
  if (began !== 0) live = Math.max(LEAST, asked[0]); stood = asked[0]; const last = shelves[shelves.length - 1]; if (last !== undefined && SIZES[0][1] > STEP && 8 * (last.y + last.high) > 7 * SIZES[0][1]) turns();
  if (tall < 512 && 2 * used < rows) { full |= 1; tall = 512; }
  if ((full & 1) !== 0) { if ((full & 4) !== 0) { while (tall >= highest) tall /= 2; rows = used; } highest = 0; }
  began = full & 1; full = 0; return began | again;
}
const twice = (n) => { let k = 64; while (k < n) k *= 2; return k; };

const higher = (end) => { const s = SIZES[0]; grows(0, s[0], Math.min(MOST, s[1] < STEP ? twice(Math.max(2 * s[1], end)) : Math.max(end, s[1] + STEP))); };


const classed = (high) => { let q = 1; while (q * 8 <= high) q *= 2; return Math.ceil(high / q) * q; };


const shelves = [];


const sky = [];


const turns = () => { if (stood < 2 * Math.max(live, shed)) return false; full |= 1; return true; }, lits = () => { let n = lit + booked; for (const u of JOBS.values()) n += u.wide * u.high; return n; }, shown = (least = LEAST) => Math.max(least, lits() + dozes());












const took = new Map(), named = new Map(), free = [new Map(), new Map()], rooms = [new Map(), new Map()], EMPTY = [0, 0], short = new Set(), asleep = new Map(), leaving = new Set(), loose = new Set(); let blank = 0, lit = 0, shed = 0, idle = 0, went = null, was = null, mean = false, stays = 0, cast = -1, far = Infinity, parted = false;
const lets = (b) => {
  const s = took.get(b), rows = KEPT.get(b); went = null; if (rows !== undefined) { for (const [i, row] of rows) spares(row, i < 0 ? FRAME_WORDS : LAYER_WORDS); KEPT.delete(b); } if (s === undefined) return; calm = false;
  for (const e of s.asks ?? []) if ($z(e.n -= $adds(1)) === 0) loose.add(e);
  for (let i = 4; i < s.length; i += 2) { const c = s[i], n = s[i - 1], k = n < 0 && n > cast ? undefined : named.get(c); if (k !== undefined && --k[0] === 0) { named.delete(c); if (n < 0) { shed -= k[1]; asked[0] -= k[1]; idle += k[1]; } else { lit -= k[1]; k[1] = n; } k[0] = c; if (c !== blank) free[+(n >= 0)].set(STYLES.u[c + C_SPOT], k); } }
  took.delete(b);
};
const takes = (b, n, c, sizes) => {
  calm = false; let s = took.get(b); if (s === undefined) took.set(b, (s = [0, 0, 0])); if (sizes) { const z = went ?? seen(b); s[0] = 1; s[1] = z[1]; s[2] = z[2]; if (went !== null) seen(b); s.fw = AS[1] * far; s.fh = AS[2] * far; } s.push(n, c); if (n === -Infinity) return c;
  let k = named.get(c); if (k !== undefined) { k[0]++; return c; }
  const U = STYLES.u, at = U[c + C_WIDE], t = (at & 65535) * (at >>> 16), F = free[+(n >= 0)], spot = U[c + C_SPOT]; k = F.get(spot);
  if (k?.[0] === c) { F.delete(spot); if (n < 0) { asked[0] += t; idle -= t; } } else k = [0, 0];
  k[0] = 1; k[1] = t; named.set(c, k); if (n < 0) shed += t; else lit += t;
  return c;
};
export const larger = (b) => Math.max(1, reach(b)) * hands.near(b);
const seen = (b) => { const k = larger(b); AS[1] = BOX.f[b * BOX_WORDS + W] * k; AS[2] = BOX.f[b * BOX_WORDS + H] * k; return AS; };
export const AS = [1, 0, 0], reshows = (b) => { const s = took.get(b); return s !== undefined && s[0] === 1 && (seen(b)[1] !== s[1] || AS[2] !== s[2]); }, reshown = (b) => { const s = took.get(b); if (s !== undefined) s[0] = 0; };
inks.anew = (b) => { const s = took.get(b), goes = reshows(b); if (goes) hands.goes(b); wakes(b); lets(b); went = goes ? s : null; was = s === undefined || (s.left ?? beat) !== beat ? null : s; far = Infinity; };
inks.left = (b) => { const s = took.get(b); if (s !== undefined) { s.left = beat; leaving.add(b); } };
const wakes = (b) => { const ks = asleep.get(b); if (ks !== undefined) { for (const k of ks) k[2]--; asleep.delete(b); } };
const within = (r) => ((r & 0xffff) - 1) * ((r >>> 16) - 1), dozes = () => { let n = 0; free[1].forEach((f, spot) => { if (f[2] > 0) n += within(rooms[1].get(spot)); }); return n; };

const laidOf = (s, i) => s?.laid?.find((l) => l.i === i);
function stands(b, i, y, words, at, c, sizes) {
  let U = STYLES.u, l = laidOf(took.get(b), i) ?? laidOf(was, i), row = y; const bare = (U[c + C_WIDE] & 0xffff) === 0, n = U[y + at], w = BOX.f[b * BOX_WORDS + W], h = BOX.f[b * BOX_WORDS + H]; if (l !== undefined && l.row[at] !== n && (!(Math.abs(l.w * h - l.h * w) < w) || (l.of !== OF[b] && !(bare && UNDER.get(pics[n])?.size > 0)))) l = undefined;
  if (l !== undefined && (bare || (mean && (l.row[at] !== n || PARTS.has(l.c)))) && !pics[n].ask?.lack) {
    let rows = KEPT.get(b); if (rows === undefined) KEPT.set(b, (rows = new Map())); row = rows.get(i); if (row === undefined) { rows.set(i, (row = lends(words))); U = STYLES.u; }
    U.set(l.row, row); inks.wrote(STYLES, row, words); c = l.c;
  } else if (bare) return takes(b, n, c, sizes);
  takes(b, U[row + at], c, sizes); const s = took.get(b); l ??= { i, c, row: new Uint32Array(words) }; l.c = c; if (row === y) { l.of = OF[b]; l.w = w; l.h = h; l.row.set(U.subarray(y, y + words)); } if (laidOf(s, i) === undefined) (s.laid ??= []).push(l);
  return c;
}


export const outgrew = (b) => { const s = took.get(b); if (s === undefined || s[0] !== 1 || !(seen(b)[1] > s.fw || AS[2] > s.fh)) return false; s.fw = s.fh = Infinity; return true; };
const held = (b, n) => { if (went !== null && (n < 0 || pics[n].by.has(b))) for (let i = 3; i < went.length; i += 2) if (went[i] === n) return went[i + 1]; return 0; };


export const comes = (pic, at, waits) => !(pic.ask?.since > at && time.now > at) && ((pic.ask?.asking && !pic.ask.far && (!waits || waits(pic.ask.asking))) || UNDER.get(pic)?.size > 0 || biding.has(pic));
export const showing = (n) => { for (const b of pics[n].by) if (shows(b, n)) return true; return false; };
function shows(b, n) {
  const U = STYLES.u, ink = BOX.u[b * BOX_WORDS + INKS] * INK_WORDS; if (ink === 0) return false; if (movesOf(b) !== 0) return true;
  const list = U[ink + P["background-image"].w], frame = U[ink + P["border-image-source"].w]; if (frame !== 0 && U[frame + F_CELL] === n) return true;
  if (list !== 0) for (let i = 0, y = list + LAYER_HEAD; i < U[list]; i++, y += LAYER_WORDS) if ((U[y + L_HOW] & 15) === LAYER.picture && U[y + L_STOPS] === n) return true;
  return false;
}






function left(wide, high) {
  const F = free[0], R = rooms[0]; let S = null, X = 0, E = 0;
  for (const s of shelves) if (s.high >= high && (S === null || s.high < S.high)) for (let x = 1, x0 = 0, y = s.y << 16, to; x < s.x; x = to) {
    const f = F.get(x | y); to = x + R.get(x | y); if (f === undefined || went?.includes(f[0])) { x0 = 0; continue; }
    if (x0 === 0) x0 = x; if ((to < s.x ? to : SIZES[0][0]) - x0 > wide) { S = s; X = x0; E = to; break; }
  }
  if (S === null) return null;
  const y = S.y << 16, rest = E - X - wide - 1;
  for (let x = X, w; x < E; x += w) {
    const [c, n] = F.get(x | y); w = R.get(x | y); F.delete(x | y); R.delete(x | y); if (c === 0) continue; idle -= n;
    const key = castKeyOf.get(c); if (key !== undefined) { castAt.delete(key); castKeyOf.delete(c); undraws(c); } spares(c, CAST_WORDS);
  }
  R.set(X | y, wide + 1); if (rest < 0) S.x = X + wide + 1; else if (rest > 0) { R.set((X + wide + 1) | y, rest); F.set((X + wide + 1) | y, EMPTY); }
  asked[0] += wide * high;
  return [X, S.y];
}



export function seats(which, wide, high, gives = which, again = false) {const $r=$run.rule,$t=$run.thing;try{
  if (!(wide >= 0 && high >= 0) || Math.max(wide, high) + 2 > MOST) return null;
  calm = false; if (which === 1) {$run.rule=2;return seats1(wide, high, again);} const L = shelves, size = SIZES[0];
  $run.rule=2;for (;;) {
    let s = null, fits = false; for (let i = 0; i < L.length; i++) if (high <= L[i].high) { fits = true; if (L[i].x + wide + 1 <= size[0] && (s === null || L[i].high < s.high)) s = L[i]; }
    const last = L[L.length - 1], y = last === undefined ? 1 : last.y + last.high + 1, rise = y + classed(high) + 1 <= MOST ? classed(high) : high, end = y + rise + 1;
    const roomy = s !== null && (s.high <= 2 * high || wide + 2 > size[0] || end > size[1]);
    if (gives && (asked[0] + idle + wide * high > 2 * Math.max(live, shed) || (!roomy && (wide + 2 > size[0] || end > size[1])))) { const at = left(wide, high); if (at !== null) return at; }
    if (roomy) { const x = s.x; $z(s.x += $adds(wide + 1)); asked[0] += wide * high; rooms[0].set(x | (s.y << 16), wide + 1); return [x, s.y]; }
    if (wide + 2 <= size[0] && end <= MOST && (end <= size[1] || size[1] < 2 * size[0] || size[0] >= 2 * STEP)) {
      if (end > size[1]) { turns(); higher(end); }
      L.push({ y, high: rise, x: 1 }); continue;
    }
    
    
    if (size[0] >= MOST || (end > MOST && !fits)) { if (!turns() && (full & 1) === 0 && tall > 1 && highest > 0) full |= 5; return null; }
    turns(); { const s = SIZES[0]; grows(0, Math.min(MOST, s[0] < 2 * STEP ? twice(Math.max(2 * s[0], wide + 2)) : s[0] + STEP), s[1]); }
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}




const foots = (again, n) => { const [broad, tall] = sides(), spare = Math.min(broad * tall * SPARE, sums[0]); return again || asked[1] + n <= broad * tall - spare || lits() + n <= broad * tall - spare ? tall : tall - Math.ceil(spare / broad); };

const peaks = [];
function lowest(side, wide, top) {
  let at = -1, row = Infinity, hole = Infinity, first = 0, last = 0, k = 0, area = 0;
  for (let i = 0; i < sky.length; i++) {
    const end = sky[i][0] + wide + 1; if (end > side) break;
    while (k < sky.length && sky[k][0] < end) {
      const s = sky[k]; area += s[1] * s[2];
      while (last > first && sky[peaks[last - 1]][2] <= s[2]) last--;
      peaks[last++] = k++;
    }
    const tail = sky[k - 1], y = sky[peaks[first]][2], waste = y <= top ? y * (wide + 1) - area + (tail[0] + tail[1] - end) * tail[2] : Infinity;
    if (waste < hole || (waste === hole && y < row)) { hole = waste; row = y; at = i; if (!hole && y === 1) break; }
    if (peaks[first] === i) first++;
    area -= sky[i][1] * sky[i][2];
  }
  return [at, row];
}
const tight = () => { const [w, h] = sides(); return SIZES[1][0] >= w && SIZES[1][1] >= h; };
function seats1(wide, high, again) {const $r=$run.rule,$t=$run.thing;try{
  const size = SIZES[1], foot = foots(again, wide * high);
  for (;;) {$run.rule=$r;
    $run.rule=2;if (!again && tight() && wastes(true)) return gaps(wide, high, foot);
    if (sky.length === 0) sky.push([1, size[0] - 1, 1]);
    const [at, row] = lowest(size[0], wide, Math.min(size[1], foot) - high - 1), end = row + high + 1, fits = at >= 0 && end <= Math.min(size[1], foot);
    const had = left1(wide, high, foot, !fits || asked[1] + wide * high > 2 * shown()); if (had !== null) return had;
    if (fits) {
      const x = sky[at][0], to = x + wide + 1; let k = at; while (k < sky.length && sky[k][0] + sky[k][1] <= to) k++;
      const rest = k < sky.length && sky[k][0] < to ? [[to, sky[k][0] + sky[k][1] - to, sky[k][2]]] : [];
      sky.splice(at, k - at + rest.length, [x, wide + 1, end], ...rest);
      asked[1] += wide * high; rooms[1].set(x | (row << 16), (wide + 1) | ((high + 1) << 16)); return [x, row];
    }
    const n = needs(); if (n <= size[0] * size[1]) { const at = gaps(wide, high, foot, gone1); if (at !== null) return at; } if (widened(n, wide, high, foot, row)) continue; if (!wastes()) return gaps(wide, high, foot); clears(true, false);;$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


let prior = 0, carried = PICTURE[0] * PICTURE[1];
function widened(n, wide, high, foot, base) {
  const size = SIZES[1], was = size[0], [broad, tall] = sides(), more = Math.max(n, carried + prior), pitch = wide + 1;
  const side = Math.min(broad, Math.max(Math.ceil(more / tall), 1 + Math.round((Math.sqrt(n) - 1) / pitch) * pitch));
  if (broad < was || tall < size[1]) return false;
  let w = broad, h = tall, i = sky.length, y = 1, least = Infinity;
  for (let x = was; ; x = sky[i][0]) {
    const end = Math.min(base, y) + high + 1, W = Math.max(was, x + pitch, Math.min(side, Math.ceil(more / Math.max(size[1], end)))), H = Math.min(tall, Math.max(size[1], end, Math.ceil(more / W))), cost = W + H;
    if (end <= foot && W <= broad && cost <= least) { least = cost; w = W; h = H; }
    if (!i || x + pitch <= was) break; y = Math.max(y, sky[--i][2]);
  }
  if (w === was && h === size[1]) return false;
  grows(1, w, h); const last = sky[sky.length - 1]; if (w > was && last !== undefined) { if (last[2] === 1) last[1] += w - was; else sky.push([was, w - was, 1]); } return true;
}

const needs = () => 1.2 * (sums[0] + sums[1]) + dozes();

const bares = () => free[1].forEach((f, spot) => { if (f[0] === 0) { free[1].delete(spot); rooms[1].delete(spot); } });


let SPOTS = new Int32Array(256), SIDES = new Int32Array(1024), LEFTS = new Int32Array(256), TURN = new Int32Array(256), OVER = new Int32Array(256), ORDER = new Int32Array(1024), OPEN = new Int32Array(1024), NEXT = new Int32Array(1024), rowN = 0, overN = 0, leftN = 0, freeN = 0, hiddenN = 0;
function row1(r, spot) {
  const j = rowN++, o = 4 * j, x = spot & 65535, y = spot >>> 16; SPOTS[j] = spot; TURN[j] = 2;
  SIDES[o] = x; SIDES[o + 1] = y; SIDES[o + 2] = x + (r & 65535); SIDES[o + 3] = y + (r >>> 16);
  LEFTS[j] = j;
}
const byLeft = (a, b) => SIDES[4 * a] - SIDES[4 * b];
function ranks(more = 0) {
  const n = rooms[1].size + more; if (SPOTS.length < n) { const most = 2 * n; [SPOTS, LEFTS, TURN, OVER] = [0, 0, 0, 0].map(() => new Int32Array(most)); [SIDES, ORDER, OPEN, NEXT] = [0, 0, 0, 0].map(() => new Int32Array(4 * most)); }
  rowN = 0; rooms[1].forEach(row1); LEFTS.subarray(0, rowN).sort(byLeft); return rowN;
}
function inserts() {
  const i = rowN - 1, x = SIDES[4 * i]; let a = 0, b = i;
  while (a < b) { const k = (a + b) >>> 1; if (SIDES[4 * LEFTS[k]] <= x) a = k + 1; else b = k; }
  if (a < i) { LEFTS.copyWithin(a + 1, a, i); LEFTS[a] = i; }
}

function overs(n, x, to, gone) {
  let k = 0; for (let i = 0; i < overN; i++) if (SIDES[4 * OVER[i] + 2] > x) OVER[k++] = OVER[i]; overN = k;
  for (; leftN < n && SIDES[4 * LEFTS[leftN]] <= to; leftN++) { const j = LEFTS[leftN]; if (SIDES[4 * j + 2] <= x || TURN[j] < gone) continue; for (k = overN++; k > 0 && SIDES[4 * OVER[k - 1] + 1] > SIDES[4 * j + 1]; k--) OVER[k] = OVER[k - 1]; OVER[k] = j; }
}

const PLACE = [0, 0];
function between(n, gone, wide, high, row, side) {
  let low = row; overN = leftN = 0;
  for (let x = 1, next; low > 1 && x + wide + 1 <= side; x = next) {
    next = side; overs(n, x, x + wide, gone); let y = 1;
    for (let k = 0; k < overN; k++) {
      const o = 4 * OVER[k]; if (SIDES[o + 1] > y + high) break;
      if (SIDES[o + 3] > y) { next = Math.min(next, SIDES[o + 2]); y = SIDES[o + 3]; if (y >= low) break; }
    }
    if (y < low) { low = y; PLACE[0] = x; PLACE[1] = y; }
  }
  return low < row;
}



function gaps(wide, high, foot, gives) {
  edges(1, gives); const at = among(wide, high, foot); skies(SIZES[1][0], rowN); return at;
}
function edges(more, gives = () => true) {
  bares(); const n = ranks(more); freeN = hiddenN = 0;
  for (let j = 0; j < n; j++) {
    const f = free[1].get(SPOTS[j]); if (f === undefined || was?.includes(f[0]) || !gives(f)) continue;
    OPEN[freeN++] = j; TURN[j] = +(f[2] > 0); hiddenN += TURN[j];
  }
}
function among(wide, high, foot, side = SIZES[1][0]) {
  const R = rooms[1], n = rowN, row = Math.min(SIZES[1][1], foot) - high;
  let gone = 0;
  if (!between(n, 0, wide, high, row, side)) {
    if (freeN > hiddenN && between(n, 1, wide, high, row, side)) gone = 1;
    else if (hiddenN && between(n, 2, wide, high, row, side)) gone = 2;
    else return null;
  }
  const x = PLACE[0], y = PLACE[1];
  if (gone) {
    let kept = 0;
    for (let t = 0; t < freeN; t++) {
      const j = OPEN[t], o = j * 4;
      if (TURN[j] >= gone || SIDES[o] > x + wide || SIDES[o + 2] <= x || SIDES[o + 1] > y + high || SIDES[o + 3] <= y) { OPEN[kept++] = j; continue; }
      const spot = SPOTS[j], r = R.get(spot); asked[1] -= ((r & 65535) - 1) * ((r >>> 16) - 1); lends1(spot); R.delete(spot); hiddenN -= TURN[j]; TURN[j] = -1;
    }
    freeN = kept;
  }
  const spot = x | (y << 16), r = (wide + 1) | ((high + 1) << 16); R.set(spot, r); asked[1] += wide * high;
  row1(r, spot); inserts();
  return [x, y];
}

const gone1 = (f) => f[0] !== 0 && !(f[2] > 0) && !was?.includes(f[0]), wastes = (all = false) => { for (const f of free[1].values()) if (all ? f[0] !== 0 : gone1(f)) return true; return false; };


function clears(all, may = true) {
  const size = SIZES[1], F = free[1], R = rooms[1]; let x1 = 256, y1 = 64; calm = false;
  for (const [spot, r] of R) { const f = F.get(spot); if (f === undefined || (f[0] !== 0 && !gone1(f))) { x1 = Math.max(x1, (spot & 0xffff) + (r & 0xffff)); y1 = Math.max(y1, (spot >>> 16) + (r >>> 16)); } }
  let wide = Math.min(size[0], Math.ceil(x1 / 256) * 256), high = Math.min(size[1], Math.ceil(y1 / 256) * 256); const cuts = may && 2 * wide * high <= size[0] * size[1]; if (!cuts) { if (!all) return; wide = size[0]; high = size[1]; }
  for (const [spot, r] of R) { const f = F.get(spot); if (f === undefined || (f[0] !== 0 && (!gone1(f) || (!all && (spot & 0xffff) + (r & 0xffff) <= wide && (spot >>> 16) + (r >>> 16) <= high)))) continue; if (f[0] !== 0) asked[1] -= within(r); lends1(spot); R.delete(spot); }
  skies(wide); if (cuts) grows(1, wide, high);
}

const shuts = (o) => { const x = OPEN[o], w = OPEN[o + 1], y = OPEN[o + 2], h = OPEN[o + 3]; if (w > 2 && h > 2) { rooms[1].set(x | (y << 16), w | (h << 16)); free[1].set(x | (y << 16), EMPTY); } };
function skies(side, n = ranks()) {
  overN = leftN = 0; let m = 2, open = 0; ORDER[0] = 1; ORDER[1] = side; for (let o = 0; o < 4 * n; o += 2) if (SIDES[o] <= side) ORDER[m++] = SIDES[o]; ORDER.subarray(0, m).sort(); sky.length = 0;
  for (let i = 0; i + 1 < m; i++) {
    const x = ORDER[i], w = ORDER[i + 1] - x; if (w === 0) continue; let y = 1, next = 0, k = 0; overs(n, x, x, 0);
    for (let i = 0; i < overN; i++) { const o = 4 * OVER[i];
      if (SIDES[o + 1] > y) { const h = SIDES[o + 1] - y; while (k < open && OPEN[k + 2] < y) { shuts(k); k += 4; } const as = k < open && OPEN[k + 2] === y && OPEN[k + 3] === h; NEXT[next] = as ? OPEN[k] : x; NEXT[next + 1] = as ? OPEN[k + 1] + w : w; NEXT[next + 2] = y; NEXT[next + 3] = h; next += 4; if (as) k += 4; }
      if (SIDES[o + 3] > y) y = SIDES[o + 3];
    }
    for (; k < open; k += 4) shuts(k); [OPEN, NEXT] = [NEXT, OPEN]; open = next; const last = sky[sky.length - 1]; if (last?.[2] === y) last[1] += w; else sky.push([x, w, y]);
  }
  for (let k = 0; k < open; k += 4) shuts(k);
}

function left1(wide, high, foot, all) {
  const F = free[1], R = rooms[1], w = wide + 1, h = high + 1; let at = -1, least = Infinity;
  F.forEach((f, spot) => { if (f[0] !== 0 && !(all && gone1(f))) return; const r = R.get(spot), rw = r & 0xffff, rh = r >>> 16; if (rw >= w && rh >= h && (spot >>> 16) + h <= foot && rw * rh < least) { least = rw * rh; at = spot; } });
  if (at < 0) return null;
  const r = R.get(at), rw = r & 0xffff, rh = r >>> 16, x = at & 0xffff, y = at >>> 16, had = F.get(at)[0] === 0 ? 0 : (rw - 1) * (rh - 1); lends1(at); if (had !== 0 && 2 * w * h >= rw * rh) return [x, y];
  asked[1] += wide * high - had; R.set(at, w | (h << 16)); const tall = (rw - w) * rh > rw * (rh - h), over = (x, y, w, h) => { if (w > 2 && h > 2) { R.set(x | (y << 16), w | (h << 16)); F.set(x | (y << 16), EMPTY); } };
  over(x + w, y, rw - w, tall ? rh : h); over(x, y + h, tall ? w : rw, rh - h); return [x, y];
}

const empties = (spot) => { asked[1] -= within(rooms[1].get(spot)); free[1].set(spot, EMPTY); };

const sizedKeyOf = new Map(), setSized = (pic, key, c) => { pic.sized.set(key, c); sizedKeyOf.set(c, key); };
let anew = false; for (let i = 1; i < pics.length; i++) for (const [key, c] of pics[i].sized) { sizedKeyOf.set(c, key); const at = STYLES.u[c + C_WIDE], w = at & 0xffff, h = at >>> 16, spot = STYLES.u[c + C_SPOT]; if (w === 0) continue; anew = true; rooms[1].set(spot, (w + 1) | ((h + 1) << 16)); free[1].set(spot, [c, i]); asked[1] += w * h; } if (anew) skies(SIZES[1][0]);

function lends1(at) {
  const [c, n] = free[1].get(at); free[1].delete(at);
  if (c !== 0) { const pic = pics[n], key = sizedKeyOf.get(c); if (key !== undefined) { pic.sized.delete(key); sizedKeyOf.delete(c); } spares(c, CELL_WORDS); PARTS.delete(c); OPAQUE.delete(c); if (pic.sized.size === 0 && !showing(n)) { pic.by.clear(); pixelled(pic, null); pic.ask = undefined; } }
}







const ASKED = [], WHOLE = new Set(), UNDER = new Map(), JOBS = new Map(), THERE = new Set(), GONE = new Map(), HOMING = new Map(), TOLD = [], CAST = new Set(); export const AWAY = new Map();

let lacking = 0, casting = 0;
const awaySet = (n, j) => { AWAY.set(n, j); if (j.none) lacking++; else if (j.at !== undefined) casting++; };
const awayDel = (n) => { const j = AWAY.get(n); if (j === undefined) return undefined; AWAY.delete(n); if (j.none) lacking--; else if (j.at !== undefined) casting--; return j; };
const awayClear = () => { AWAY.clear(); lacking = casting = 0; };
const asks = (pic, key, at, wide, high, lies, smooth, how, part = null) => { let of = UNDER.get(pic); if (of === undefined) UNDER.set(pic, (of = new Map())); const u = { pic, key, at, wide, high, lies, smooth, how, part, old: false, left: high, cell: 0 }; of.set(key, u); const n = cut.next(); JOBS.set(n, u); ASKED.push(n); };

const holds = (pic) => !!pic.bitmap || THERE.has(pic) || HOMING.has(pic), lacks = (pic, key) => !UNDER.get(pic)?.has(key) && holds(pic), bides = (pic) => { if (!holds(pic)) { pic.again = pic.once === true; pic.once = true; AGAINS.add(pic); } return none(); };

const has = (pic) => { let c = none(); mean = true; for (const [key, of] of pic.sized) if (typeof key === "number" && !PARTS.has(of)) c = of; return c; }, crowds = (pic) => { short.add(pic); return has(pic); };







const PAINT = 0, PIXEL = 1, FIXED = 2, GUESS = 3, SUM = [0, 1, 1, 2], SPARE = 0.25, FULL = 0.85, WISHES = new Set(), LATER = new Set(), AGAINS = new Set(), sums = [0, 0, 0]; let who = 0, measure = [0, Infinity], tried = Infinity, stuck = Infinity, booked = 0;

const finer = (a, b) => a[1] > b[1] || (a[1] === b[1] && a[0] < b[0]), measured = (pic) => (pic.m === undefined || pic.sized.size === 0 || finer(pic.m, measure) ? (pic.m = measure) : pic.m);

function grain({ kind, whole, side, long, pic }, [n, cap] = measured(pic)) {
  const most = Math.min(...sides()) - 2; let k = 1; if (kind === PIXEL) { while (whole * k * k > cap || side * k > most) k /= 2; return k; } if (kind !== PAINT) return 1;
  if (n !== 0) k = Math.min(1, Math.max(2 ** (-n / 4), (SMALL * 2 ** (-Math.max(0, n - 8) / 4)) / Math.sqrt(whole))); return Math.min(k, most / side, formed(pic, ample()) / Math.min(long, Math.max(pic.wide, pic.high)));
}
const kept1 = (e, m) => Math.ceil(e.texels * grain(e, m) ** 2), weighs = (painted, other) => painted + other + 0.4 * Math.min(ample() * SPARE, painted);
function wishes(pic, key, wide, high, whole, kind, long, side = 0, fit = null) {
  const of = (pic.wishes ??= new Map()); let e = of.get(key), s = took.get(who); if (s === undefined) took.set(who, (s = [0, 0, 0]));
  if (e === undefined) { e = { pic, key, kind, n: 0, now: 0, at: null }; of.set(key, e); WISHES.add(e); }
  if (e.n === 0) { sums[SUM[e.kind]] -= e.now; Object.assign(e, { wide, high, texels: Math.ceil(wide * high), whole, kind, long, side, fit, seated: false }); e.now = kept1(e); sums[SUM[kind]] += e.now; e.seen = false; }
  e.seen ||= Math.max(BOX.f[who * BOX_WORDS + W], BOX.f[who * BOX_WORDS + H]) > 2; $z(e.n += $adds(1)); (s.asks ??= []).push(e); LATER.add(pic); return e;
}

const unbooks = (e) => { if (e.at === null) return; booked -= e.at[2] * e.at[3]; empties(e.at[0] | (e.at[1] << 16)); e.at = null; };
const sits = (e) => { e.seated = true; unbooks(e); }, seat = (e, wide, high) => {const $r=$run.rule,$t=$run.thing;try{ let at = e.at; $run.rule=2;if (at !== null && wide <= at[2] && high <= at[3]) { booked -= at[2] * at[3]; e.at = null; } else { unbooks(e); at = seats(1, wide, high, 1, larger1(e.pic, wide * high)); } e.seated = at !== null; return at; }finally{$run.rule=$r;$run.thing=$t}};

const asKept = (e) => { const g = grain(e), more = g < 1 && e.side === 0 ? 2 : 0; return [Math.ceil(e.wide * g) + more, Math.ceil(e.high * g) + more]; };
function books() {const $r=$run.rule,$t=$run.thing;try{
  const all = []; for (const pic of LATER) {$run.rule=$r; $run.rule=2;short.delete(pic);;$run.rule=$r; if (pic.wide !== 0 && !pic.ask?.lack) for (const e of pic.wishes?.values() ?? []) if (!e.seated && e.kind !== GUESS) { unbooks(e); e.gives = larger1(pic, 1.2 * e.now + 64); all.push(e); } };$run.rule=$r; let lacks = false;
  if (!all.length) return false;
  
  let hid;
  $run.rule=2;for (let i = +tight(); i < 3; i++) {
    const by = (e) => i === 0 ? Math.max(e.wide, e.high) : i === 1 ? e.wide + e.high : e.high;
    all.sort((a, b) => b.gives - a.gives || by(b) - by(a));
    if (i) { for (const e of all) unbooks(e); edges(all.length); hid = free[1].size; lacks = false; }
    
    let indexed = !!i;
    for (const e of all) {
      if (!indexed && tight()) { edges(all.length); indexed = true; }
      const [wide, high] = asKept(e), again = larger1(e.pic, wide * high), at = indexed ? among(wide, high, foots(again, wide * high)) : seats(1, wide, high, 1, again);
      if (at === null) { lacks = true; if (!i) break; }
      else { e.at = [at[0], at[1], wide, high]; booked += wide * high; }
    }
    if (!i) { if (!lacks) { if (indexed) skies(SIZES[1][0], rowN); return false; } continue; }
    
    if (!lacks || i === 2 || (hid === free[1].size && all.every((e, j) => !j || e.gives !== all[j - 1].gives || e.high <= all[j - 1].high))) break;
  }
  skies(SIZES[1][0], rowN); if (lacks) for (const e of all) if (e.at === null) short.add(e.pic); return lacks;
}finally{$run.rule=$r;$run.thing=$t}}
function finest(goal) {
  const loads = (n, cap) => { const t = [0, 0, 0]; for (const e of WISHES) t[SUM[e.kind]] += kept1(e, [n, cap]); return weighs(t[0], t[1]) <= goal; };
  for (let cap = Infinity; ; ) {
    for (let n = 0; n <= 8; n++) if (loads(n, cap)) return [n, cap];
    let most = 0; for (const e of WISHES) if (e.kind === PIXEL) most = Math.max(most, kept1(e, [0, cap])); if (most <= SMALL * SMALL) { let n = 9; while (n < 40 && !loads(n, cap)) n++; return [n, cap]; } cap = most / 2;
  }
}

function remade(pic, m) {const $r=$run.rule,$t=$run.thing;try{
  let any = false; pic.m = m; for (const e of pic.wishes?.values() ?? []) {$run.rule=$r; const t = kept1(e, m); if (t === e.now) continue; sums[SUM[e.kind]] += t - e.now; e.now = t; e.seated = false; $run.rule=2;unbooks(e); any = true;;$run.rule=$r; };$run.rule=$r;
  if (any) { pic.once = pic.again = false; biding.add(pic); LATER.add(pic); } return any;
}finally{$run.rule=$r;$run.thing=$t}}
const asking = () => new Set([...WISHES].map((e) => e.pic));

function regrains(m) {const $r=$run.rule,$t=$run.thing;try{ if (!finer(measure, m)) return false; measure = m; let any = false; for (const pic of asking()) {$run.rule=2;if (finer(pic.m, m) && remade(pic, m)) any = true;;$run.rule=$r;};$run.rule=$r; return any; }finally{$run.rule=$r;$run.thing=$t}}

function eases() {const $r=$run.rule,$t=$run.thing;try{
  if (measure[0] !== 0 || measure[1] !== Infinity) { const m = finest(0.5 * ample()); if (finer(m, measure)) measure = m; }
  let n = 0; const of = (pic) => { let t = 0; for (const e of pic.wishes.values()) if (kept1(e, measure) !== e.now) t += kept1(e, measure); return t; };
  $run.rule=2;for (const [t, pic] of [...asking()].filter((pic) => finer(measure, pic.m)).map((pic) => [of(pic), pic]).sort((a, b) => b[0] - a[0])) if (n === 0 || n + t <= LEAST) { n += t; remade(pic, measure); } else rings();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

function evens() {const $r=$run.rule,$t=$run.thing;try{
  const n = weighs(sums[0], sums[1]); if (JOBS.size !== 0 || n >= stuck || olds()) return; for (const e of WISHES) if (e.at !== null && (e.pic.ask?.asking || biding.has(e.pic))) return;
  $run.rule=2;if (stuck !== Infinity || short.size < tried) tried = short.size; else { tried = Infinity; if (!regrains(finest(Math.min(FULL * ample(), n) * FULL))) { stuck = n; return; } } stuck = Infinity;
  for (const pic of short) { pic.once = pic.again = false; biding.add(pic); } short.clear();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const waits = () => { for (const e of WISHES) if (e.kind === GUESS && !e.pic.ask?.lack && (e.pic.wide !== 0 || (e.pic.ask?.asking && !e.pic.ask.plain))) return true; return false; };

const olds = () => { for (const { pic, at } of WISHES) if (!short.has(pic) && !pic.ask?.lack && (at !== null || UNDER.get(pic)?.size > 0 || biding.has(pic) || LATER.has(pic))) { let top = 0; for (const e of pic.wishes.values()) top = Math.max(top, e.now); if (larger1(pic, 1.2 * top + 64)) return true; } return false; };
function calls() {const $r=$run.rule,$t=$run.thing;try{
  for (const b of leaving) { const s = took.get(b); if (s?.left !== undefined) { const ks = []; for (let i = 3; i < s.length; i += 2) if (s[i] >= 0 && s[i + 1] !== blank) { const k = named.get(s[i + 1]); k[2] = (k[2] ?? 0) + 1; ks.push(k); } lets(b); if (ks.length !== 0) { asleep.set(b, ks); rings(); } } } leaving.clear();
  for (const e of loose) if (e.n === 0) { WISHES.delete(e); e.pic.wishes.delete(e.key); sums[SUM[e.kind]] -= e.now; unbooks(e); } loose.clear();
  if (LATER.size + AGAINS.size !== 0) called(); if (short.size !== 0) {$run.rule=2;evens();;$run.rule=$r;} else if (tried !== Infinity) { for (const e of WISHES) if (!e.seated && e.kind !== GUESS && !e.pic.ask?.lack) return; tried = Infinity; }
}finally{$run.rule=$r;$run.thing=$t}}
const demand = (e, g = grain(e)) => (e.pic.lines ? e.long : e.kind === PIXEL ? Infinity : Math.min(e.long, Math.max(e.pic.wide, e.pic.high))) * g;
function called() {const $r=$run.rule,$t=$run.thing;try{
  const most = FULL * ample(), sure = weighs(sums[0], sums[1] + sums[2]) <= most;
  for (const pic of LATER) if (pic.wide === 0 || pic.high === 0) { let best, seen = false;
    for (const e of pic.wishes?.values() ?? []) { seen ||= e.seen; if (!best || best.long < e.long) best = e; }
    
    if (best) {$run.rule=2;hands.wants?.(pic, sure ? best.long : Math.min(16, best.long), sure ? best.fit : null, seen);;$run.rule=$r;}
    LATER.delete(pic); };$run.rule=$r;
  $run.rule=2;if (sure || !waits()) {
    if (weighs(sums[0], sums[1]) > most) regrains(finest(most * FULL));
    
    const late = [...LATER].filter((pic) => short.has(pic)); if (books() && !olds() && regrains(finest(Math.min(most, weighs(sums[0], sums[1])) * FULL))) books();
    for (const pic of LATER) if (!short.has(pic)) { let long = 0, seen = false; for (const e of pic.wishes?.values() ?? []) if (((seen ||= e.seen), e.kind !== GUESS)) long = Math.max(long, demand(e)); hands.wants?.(pic, long, null, seen); } LATER.clear();
    for (const pic of late) if (!short.has(pic) && !pic.ask?.asking) biding.add(pic);
  };$run.rule=$r;
  for (const pic of AGAINS) if (!short.has(pic)) hands.again?.(pic); AGAINS.clear();
}finally{$run.rule=$r;$run.thing=$t}}


const ends1 = (n, u) => { JOBS.delete(n); if (!u.old) UNDER.get(u.pic)?.delete(u.key); empties(u.at[0] | (u.at[1] << 16)); biding.add(u.pic); };
function brings(pic, came, given) { if (THERE.has(pic)) return true; if (!pic.bitmap) return false; const is = pics.indexOf(pic); THERE.add(pic); inHand.add(pic); GONE.delete(is); came.push([is, pic.bitmap]); given.push(pic.bitmap); pic.bitmap = null; return true; }
function posts() {
  if (ASKED.length + GONE.size !== 0) {
    const came = [], given = [], asked = []; let late = 0; for (const n of ASKED) { const u = JOBS.get(n), { pic } = u; if (HOMING.has(pic)) { ASKED[late++] = n; continue; } if (brings(pic, came, given)) asked.push([n, pics.indexOf(pic), u.wide, u.high, u.lies, u.smooth, u.how, u.solid = pic.solid]); else ends1(n, u); } ASKED.length = late;
    if (asked.length + GONE.size !== 0) told([came, asked, [...GONE], []], given); else for (const b of given) b.close(); GONE.clear();
  }
  rests();
}
const rests = () => { if (JOBS.size + THERE.size + HOMING.size + AWAY.size === 0) cut.lulls(); };

const told = (word, given, faces) => { const is = cut.tell(hears, word, given, faces, fell); if (is !== false) for (const b of given) b.close(); return is; };

function fell() {
  for (const [n, u] of JOBS) if (!WHOLE.has(n)) ends1(n, u);
  for (const pic of [...THERE, ...HOMING.keys()]) { inHand.delete(pic); biding.add(pic); }
  ASKED.length = back.length = landed.length = landedAt = inkAt = ownAt = TOLD.length = NEAR.length = nearTold = 0; GONE.clear(); THERE.clear(); HOMING.clear(); awayClear(); CAST.clear(); full |= 1; drew?.wake?.();
}


export const back = [], landed = []; let drew = null;
function hears({ data: [cells, letters, home] }) {
  if (home !== undefined) { const pic = pics[home[0]]; if (HOMING.get(pic) === home[1]) { HOMING.delete(pic); pic.bitmap = home[2]; } else home[2].close(); rests(); if (ASKED.length + TOLD.length === 0) return; }
  for (const d of cells) if (JOBS.has(d[0])) back.push(d); if (letters !== null) landed.push(letters); drew?.wake?.();
}



function laid1(pic, key, at, wide, high, part, solid) {
  const c = celled(at[0], at[1], wide, high, (pic.wide || pic.w) - 32768, (pic.high || pic.h) - 32768, CELL_COLORS | (64 << 8)); if (part === null) PARTS.delete(c); else PARTS.set(c, part); if (solid && part === null && typeof key === "number") OPAQUE.add(c); else OPAQUE.delete(c); ANEW.add(c); setSized(pic, key ?? -c, c); calm = false; return c;
}

function coarser(pic, key, e, wide, high, part) {const $r=$run.rule,$t=$run.thing;try{
  const U = STYLES.u, [ox, oy, fw, fh] = part ?? [0, 0, wide, high]; if (e.kind === PIXEL || UNDER.get(pic)?.has(key)) return 0;
  for (const [k, c] of pic.sized) {$run.rule=$r;
    if (k === -c) continue; const at = U[c + C_WIDE], cw = at & 65535, ch = at >>> 16, of = PARTS.get(c), [px, py, pw, ph] = of ?? [0, 0, cw, ch], x = (ox * pw) / fw - px, y = (oy * ph) / fh - py, w = (wide * pw) / fw, h = (high * ph) / fh, over = of === undefined ? 0 : 2;
    if (w < wide || h < high || x < -over || y < -over || x + w > cw + over || y + h > ch + over) continue;
    $run.rule=2;const spot = U[c + C_SPOT], seat1 = seat(e, wide, high); if (seat1 === null) return crowds(pic);
    drawnOf(seat1, wide, high, spot, cw, ch, x, y, w, h); return laid1(pic, key, seat1, wide, high, part, OPAQUE.has(c));
  };$run.rule=$r;
  return 0;
}finally{$run.rule=$r;$run.thing=$t}}


function drawnOf(at, wide, high, spot, cw, ch, x = 0, y = 0, w = wide, h = high) {
  const l = spot & 65535, t = spot >>> 16;
  picture(at[0] - 1, at[1] - 1, wide + 2, high + 2, new Float32Array([l + x, t + y, w, h, l, t, l + cw, t + ch]));
}

const moving = [];
function moves() {
  for (const [pic, key, c, at, wide, high] of moving) {
    if (pic.sized.get(key) !== c) { empties(at[0] | (at[1] << 16)); continue; }
    drawnOf(at, wide, high, STYLES.u[c + C_SPOT], wide, high);
    pic.sized.delete(key); setSized(pic, -c, c); laid1(pic, key, at, wide, high, PARTS.get(c) ?? null, OPAQUE.has(c));
  }
  moving.length = 0;
}
function lands() {
  for (const [n, y0, rows, texels] of back) {
    const u = JOBS.get(n), { pic, at, wide, high } = u; picture(at[0] - 1, at[1] + y0 - +(y0 === 0), wide + 2, texels.length / (4 * wide + 8), texels); if (($z(u.left -= $adds(rows))) !== 0) continue;
    u.cell = laid1(pic, u.old ? null : u.key, at, wide, high, u.part, u.solid); WHOLE.add(n); if (!u.old) UNDER.get(pic).delete(u.key); biding.add(pic);
  }
  back.length = 0;
}




const inHand = new Set();
export const inHands = () => { let n = 0; for (const p of inHand) if (!p.again) n += p.w * p.h; return n; };
export function pixelled(pic, bitmap, same = false) {
  pic.bitmap?.close(); HOMING.delete(pic); if (THERE.delete(pic)) GONE.set(pics.indexOf(pic), 0); if (bitmap) inHand.add(pic); else { inHand.delete(pic); pic.keeps = false; } pic.bitmap = bitmap; pic.w = bitmap?.width ?? 0; pic.h = bitmap?.height ?? 0; if (same) return;
  crops.delete(pic); const had = [...pic.sized.values()]; pic.sized.clear(); for (const c of had) setSized(pic, -c, c); for (const u of UNDER.get(pic)?.values() ?? []) u.old = true; UNDER.delete(pic);
}
function yields() { for (const pic of inHand) { const u = UNDER.get(pic); if (biding.has(pic) || (u !== undefined && u.size !== 0)) continue; if (pic.once) rings(); if (pic.again) continue; inHand.delete(pic); if (THERE.delete(pic)) { const home = pic.keeps ? cut.next() : 0; GONE.set(pics.indexOf(pic), home); if (home !== 0) HOMING.set(pic, home); } else if (!pic.keeps) { pic.bitmap?.close(); pic.bitmap = null; } } hands.gave(); }

let drawn = {}, nearWide = 0, nearTold = 0; const NEAR = [];
function says1(f, c, cp, key, by, part, how, blur) {
  const [l, r, wide, high] = INK, n = cut.next(), all = part === 0 ? (drawn[f.base + cp + "/" + Math.sign(blur)] ??= []) : [];
  let at = null, bestD = Infinity;
  for (let i = 0; i < all.length; i++) { const j = all[i]; if (!stands1(j)) continue; const d = Math.abs(j.f.px - f.px); if (d < bestD) { bestD = d; at = j; } }
  const none = part === 0 && at === null;
  if (at !== null) sames(c, at.c, at.f.px / f.px); if (!LACKED.has(c)) LACKED.set(c, new Set()); awaySet(n, { f, c, cp, key, by, l, r, how, all, none }); cut.begins(hears, fell);
  if (none) nearWide += wide; (none ? NEAR : TOLD).push([n, wide, high, lone(f.face, cp) ? (f.lone ||= font(f.face, f.px, true)) : f.css, cp >= JOINED || GLASS.parts !== 1, textOf(cp), by, part - l, r, blur, cp >= 0x2000]);
}

function settled(c) {
  const w = LACKED.get(c); if (!w) return; LACKED.delete(c);
  for (const b of w) if (!b.f) RELAYS.add(b); else if (stands1(b)) { sames(b.c, c, b.r); settled(b.c); }
}

const sames = (c, of, r) => { const U = STYLES.u, h = U[of + C_HOW]; U.copyWithin(c, of, of + C_HOW); U[c + C_HOW] = (h & 3) | (Math.round((h >>> 2) * r) << 2); inks.wrote(STYLES, c, CELL_WORDS); };
function same(f, c, key, of, r) { sames(c, of, r); const w = LACKED.get(of); if (w) { w.add({ f, c, key, r }); LACKED.set(c, new Set()); } }

function tells() {const $r=$run.rule,$t=$run.thing;try{
  for (const pic of CAST) if (HOMING.has(pic)) return;
  if (TOLD.length !== 0) { const came = [], given = []; for (const pic of CAST) brings(pic, came, given); CAST.clear(); $run.rule=2;if (told([came, [], [], TOLD.splice(0)], given, canvas.faces?.() ?? []) === false) NEAR.length = nearTold = 0;;$run.rule=$r; }
}finally{$run.rule=$r;$run.thing=$t}}

const undraws = (c) => { for (const [n, j] of AWAY) if (j.at !== undefined && (c === undefined || j.c === c)) { awayDel(n); LACKED.delete(j.c); } };

const stands1 = (j) => fonts[j.f.id] === j.f && (j.key === "" || softAt.get(j.key) === j.c);

let landedAt = 0, inkAt = 0, ownAt = 0;
function lands1(ends) {const $r=$run.rule,$t=$run.thing;try{
  for (; landed.length !== 0; landed.shift(), landedAt = inkAt = ownAt = 0) {for (const [heads, ink, own] = landed[0]; landedAt < heads.length; ) {$run.rule=$r;
    const i = landedAt, n = heads[i], wide = heads[i + 3], high = heads[i + 4], colored = heads[i + 5], j = awayDel(n), from = inkAt, texels = colored ? own[ownAt++] : ink; if (!colored) inkAt += wide * high; landedAt += 6;
    if (j !== undefined) {$run.rule=2;lays1(j, texels, from, wide, high, colored, heads[i + 1], heads[i + 2]);;$run.rule=$r;}
    if (landedAt < heads.length && ends?.()) { drew?.wake?.(); return; }
  };$run.rule=$r;};$run.rule=$r;
  rests();
}finally{$run.rule=$r;$run.thing=$t}}
function lays1(j, texels, from, wide, high, colored, left, rise) {const $r=$run.rule,$t=$run.thing;try{
  if (j.at !== undefined) { stores(j.at, texels, from, wide, high); STYLES.f[j.c + C_BOX] = j.w; STYLES.f[j.c + C_BOX + 1] = j.h; return settled(j.c); }
  if (!stands1(j)) return; if (wide === 0) return settled(j.c);
  $run.rule=2;const at = seats(colored, wide, high); if (at === null) { if (colored) letter(j.f, j.cp, j.c, j.by / 2); return; }
  if (colored) { BORNE.push(at[0] | (at[1] << 16)); picture(at[0] - 1, at[1] - 1, wide + 2, high + 2, texels); } else { stores(at, texels, from, wide, high); if (j.key === "") $z(j.f.held += $adds(wide * high)); }
  cells(j.c, at[0], at[1], wide, high, j.l + left, rise - j.r, (colored ? CELL_COLORS : 0) | j.how);
  j.all.push(j); settled(j.c);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}






const NEAR_MOST = 4;
let since = 0, spent = 0, made = 0;

export function letters(ends, here) {
  if (!here && (nearWide > PAD || (NEAR.length - nearTold > NEAR_MOST && cut.live()))) {
    if (nearTold === 0) since = performance.now();
    while (nearTold < NEAR.length) TOLD.push(NEAR[nearTold++]);
  } else if (nearTold < NEAR.length) {
    if (here) cut.near(hears, [[], [], [], NEAR.splice(nearTold)]);
    else while (nearTold < NEAR.length) {
      cut.near(hears, [[], [], [], NEAR.splice(nearTold, Math.min(NEAR_MOST, NEAR.length - nearTold))]);
      if (nearTold < NEAR.length && ends?.()) break;
    }
  } else {
    while (NEAR.length !== 0 && !AWAY.has(NEAR.at(-1)[0])) NEAR.pop();
    const at = performance.now(); if (NEAR.length !== 0 && (at - since) * made >= spent * NEAR.length) { cut.near(hears, [[], [], [], [NEAR.pop()]]); spent += performance.now() - at; made++; }
    nearTold = NEAR.length;
  }
  nearWide = 0; tells(); lands1(ends); if (lacking === 0) NEAR.length = nearTold = 0; return lacking + (!here && cut.begun() ? casting : 0);
}
export function inked() {
  if (TOLD.length + strips.length + WHOLE.size + inHand.size + ASKED.length + crops.size + GONE.size + LATER.size + AGAINS.size + leaving.size + loose.size + short.size === 0 && tried === Infinity) return;
  tells(); handsInk();
  for (const n of WHOLE) { const { pic, at, cell } = JOBS.get(n), spot = at[0] | (at[1] << 16); if (biding.has(pic)) continue; WHOLE.delete(n); JOBS.delete(n); if (JOBS.size === 0) rings(); if (!named.has(cell) && !free[1].has(spot) && sizedKeyOf.has(cell)) free[1].set(spot, [cell, pics.indexOf(pic)]); }
  if (crops.size) askCrops();
  if (inHand.size !== 0) yields(); calls(); posts();
}


const strips = [];
function stores([x, y], data, at, wide, high) { strips.push(x, y, data, at, wide, high); }
function handsInk() {
  for (let i = 0; i < strips.length;) {
    const x = strips[i] - 1, y = strips[i + 1];
    let end = i, right = x + 1, high = 0;
    do { right += strips[end + 4] + 1; high = Math.max(high, strips[end + 5]); end += 6; }
    while (end < strips.length && strips[end] === right && strips[end + 1] === y);
    const wide = right - x, texels = new Uint8Array(wide * (high + 2));
    for (; i < end; i += 6) {
      const data = strips[i + 2], w = strips[i + 4], h = strips[i + 5];
      for (let r = 0, from = strips[i + 3], to = wide + strips[i] - x; r < h; r++, from += w, to += wide)
        texels.set(data.subarray(from, from + w), to);
    }
    picture(x, y - 1, wide, high + 2, texels, 0);
  }
  strips.length = 0;
}



export const fonts = [null];

const fontBy = new Map(); if (GLYPH.n > 1) full |= 1;
export function fonted(css, dense, face, px) {
  let id = fontBy.get(css); if (id === undefined) { const m = metrics(face); id = fonts.length; fontBy.set(css, id); fonts.push({ id, css, base: css.replace(px + "px", "\0"), lone: "", dense, faces: new Set(), face, px, em: (m[0] + m[1]) * px, low: new Uint32Array(128), more: new Map(), held: 0 }); }
  const f = fonts[id]; f.faces.add((f.face = face)); return id;
}


const SMALL = 64;
export function lettered(id, cp, k = 0, far = 0) {
  const f = fonts[id]; if (far !== 0 && over(f, far) === 0) far = 0;
  const key = cp + (k + 4 * far) * 0x200000; let c = key < 128 ? f.low[key] : f.more.get(key);
  if (c) return c;
  if (k !== 0 && (cp >= 0x1f000 || (cp >= 0x2190 && cp < 0x2c00) || f.em > tall || keptBy(f, cp, 1) !== 1 || INK[3] > SMALL)) return lettered(id, cp, 0, far);
  c = celled(0, 0, 0, 0, 0, 0, Math.round(f.dense * 64) << 8); if (key < 128) f.low[key] = c; else f.more.set(key, c);
  letter(f, cp, c, 1, k / GLASS.parts, far); return c;
}



const INK = new Int32Array(4);
function inkOf(f, cp, by, out) {
  bounds(f.face, cp); if (!(f.px * (BOUNDS[0] + BOUNDS[1]) > 0 && BOUNDS[2] + BOUNDS[3] > 0)) return false;
  const k = f.px * by, far = out * by + 2 + k / 16; INK[0] = Math.floor(-BOUNDS[0] * k - far); INK[1] = Math.ceil(BOUNDS[2] * k + far); INK[2] = Math.ceil(BOUNDS[1] * k + far) - INK[0]; INK[3] = INK[1] + Math.ceil(BOUNDS[3] * k + far); return true;
}

function keptBy(f, cp, by) { for (; by >= 1 / 64; by /= 2) if (inkOf(f, cp, by, 0) && INK[2] + 4 <= MOST) return by; return 0; }

const over = (f, far) => { const by = far === 0 ? 1 : 2 ** (far / 4 - 16), px = f.em * by > tall ? Math.floor((tall * f.px) / f.em) : far === 0 ? f.px : classed(f.px * by); return px === f.px ? 0 : fonted(font(f.face, px), f.dense, f.face, px); };

const BORNE = [];
function letter(f, cp, c, most, part = 0, far = 0) {
  const g = over(f, far); if (g !== 0) { same(f, c, "", lettered(g, cp), fonts[g].px / f.px); return; }
  const by = keptBy(f, cp, most); if (by === 0) return;
  if (f.em * by > highest) highest = f.em * by; says1(f, c, cp, "", by, part, Math.round(f.dense * by * 64) << 8, 0);
}








const softAt = new Map(), blurAt = new Map(), near = (v) => { const q = Math.max(2 ** (Math.floor(Math.log2(Math.abs(v))) - 2), 1 / 16); return Math.round(v / q) * q; };
function blurred(font, cp, sigma, far = 0) {
  const f = fonts[font], g = over(f, far), key = `${font}/${cp}/${Math.round(sigma * 16)}/${far && g}`; let c = softAt.get(key); if (c !== undefined) return c;
  if (g !== 0) { const r = fonts[g].px / f.px, of = blurred(g, cp, far ? near(sigma * r) : sigma * r); softAt.set(key, (c = celled(0, 0, 0, 0, 0, 0, 0))); same(f, c, key, of, r); return c; }
  const by = keptBy(f, cp, 1), full = Math.round(f.dense * 64), line = sigma < 0, per = line ? Math.round(f.dense * by * 64) : Math.max(1, Math.min(Math.round(f.dense * by * 64), Math.floor((full * 4) / Math.max(sigma, 4)))), k = line ? by : per / full; softAt.set(key, (c = celled(0, 0, 0, 0, 0, 0, full << 8)));
  if (by !== 0) {
    inkOf(f, cp, k, line ? -4 * sigma + 1 : Math.ceil(sigma * 3) + 1); says1(f, c, cp, key, k, 0, (line ? 0 : CELL_WHOLE) | (per << 8), line ? 2 * sigma : sigma * k);
  }
  return c;
}


export function softens(b, fontOf) {
  const o = b * BOX_WORDS, soft = SOFT[b] | 0;
  let U = STYLES.u, head = 0; for (let m = soft; m !== 0; m &= m - 1) head++;
  const first = BOX.u[o + WORDS_AT], n = BOX.u[o + WORDS_N]; if (head === 0 || n <= head) { softOff(b); return; }
  for (let s = 0, k = 0; soft >> s !== 0; s++) if ((soft >> s) & 1) {
    const sigma = (blurs(b, s) / 2) * GLASS.dense, key = Math.round(sigma * 16); let row = blurAt.get(key);
    if (row === undefined) { row = lends(2); U = STYLES.u; U[row] = 0; U[row + 1] = 0; blurAt.set(key, row); blurKey.set(row, key); }
    STAND[k] = row;
    const a = (first + k++) * GLYPH_WORDS; if (GLYPH.u[a + G_CELL] !== row || GLYPH.u[a + G_LETTER] !== soft) { GLYPH.u[a + G_CELL] = row; GLYPH.u[a + G_LETTER] = soft; }
    for (let i = head; i < n; i++) {
      const g = (first + i) * GLYPH_WORDS, id = GLYPH.u[g + G_LETTER]; if (id === 0 || (GLYPH.u[g + G_CELL] & RULE) !== 0) continue;
      if (id >= U[row + 1]) { let room = Math.max(64, U[row + 1]); while (room <= id) room *= 2; const t = lends(room); U = STYLES.u; U.fill(0, t, t + room); const old = U[row], had = U[row + 1]; U.copyWithin(t, old, old + had); U[row] = t; U[row + 1] = room; if (had !== 0) spares(old, had); inks.wrote(STYLES, t, room); inks.wrote(STYLES, row, 2); }
      const t = U[row] + id; if (U[t] !== 0) continue;
      const f = fontOf(first + i); if (!f) continue;
      const c = blurred(f.font, f.cp, sigma, LETTER.u[id * LETTER_WORDS + L_FAR]); U = STYLES.u; U[t] = c; inks.wrote(STYLES, t, 1);
    }
  }
  const was = BLURS[b]; let same = was !== undefined && was.length === head; for (let k = 0; same && k < head; k++) same = was[k] === STAND[k];
  if (!same) { const is = STAND.slice(0, head); for (const row of is) blurIn.set(row, (blurIn.get(row) ?? 0) + 1); BLURS[b] = is; if (was !== undefined) for (const row of was) blurOff(row); }
}

const blurIn = new Map(), blurKey = new Map(), BLURS = [], STAND = [];
function blurOff(row) {
  const left = blurIn.get(row) - 1; if (left > 0) { blurIn.set(row, left); return; }
  blurIn.delete(row); const U = STYLES.u; if (U[row + 1] !== 0) spares(U[row], U[row + 1]); U[row] = U[row + 1] = 0; inks.wrote(STYLES, row, 2); spares(row, 2); blurAt.delete(blurKey.get(row)); blurKey.delete(row);
}
function softOff(b) { const was = BLURS[b]; if (was !== undefined) { BLURS[b] = undefined; for (const row of was) blurOff(row); } }







function rises() {
  const now = () => shown(LEAST >> 3), over = () => SIZES[1][0] * SIZES[1][1] > 4 * now(), U = STYLES.u, all = []; if (SIZES[1][0] * SIZES[1][1] <= 4 * Math.max(LEAST >> 3, lits()) || JOBS.size + biding.size + short.size !== 0) return clears(asked[1] > 4 * now());
  for (const [b, ks] of asleep) if (ks.old) wakes(b); else { ks.old = true; rings(); } clears(true); if (!over()) return;
  let tall = (2 * now()) / SIZES[1][0]; for (const pic of pics) if (pic) for (const [key, c] of pic.sized) if (named.has(c) && c !== blank && key !== -c) { const at = U[c + C_WIDE]; all.push([pic, key, c, at & 65535, at >>> 16]); tall = Math.max(tall, (at >>> 16) + 3); }
  tall = 256 * Math.ceil(tall / 256); const side = Math.min(SIZES[1][0], 256 * Math.ceil((1 + all.reduce((n, e) => n + e[3] + 1, 0)) / 256)); if (2 * tall * side > SIZES[1][0] * SIZES[1][1]) return;
  let indexed = false;
  for (const [pic, key, c, wide, high] of all.sort((a, b) => Math.max(b[3], b[4]) - Math.max(a[3], a[4]))) {
    const spot = U[c + C_SPOT]; if ((spot & 65535) + wide + 1 <= side && (spot >>> 16) + high + 1 <= tall) continue;
    if (!indexed) { edges(all.length, () => false); indexed = true; }
    const at = among(wide, high, tall, side); if (at === null) continue;
    moving.push([pic, key, c, at, wide, high]); biding.add(pic); rings();
  }
  if (indexed) skies(SIZES[1][0], rowN);
}
const rings = () => { rested ||= setTimeout(ebbs, 1e4); };
function ebbs() { rested = 0; if (hands.held()) { rested = setTimeout(ebbs, 1e4); return; } was = null; for (let i = 1; i < pics.length; i++) pics[i].once = pics[i].again = false; yields(); eases(); posts(); rises(); if (4 * used < crest && SIZES[0][0] * SIZES[0][1] > 4 * LEAST) { live = Math.max(LEAST, live / 4); full |= 1; } hands.ebbs(full); }
gone.softs = (b) => { softOff(b); wakes(b); lets(b); roams.delete(b); if (used > crest) crest = used; rings(); };


const gives = (c) => { LACKED.delete(c); spares(c, CELL_WORDS); }, ungives = (f) => { for (const c of f.low) if (c !== 0) gives(c); for (const c of f.more.values()) gives(c); };
export function unletters(of = null) {
  if (of !== null) { for (const [css, id] of fontBy) { const f = fonts[id]; for (const face of of) f.faces.delete(face); if (f.faces.size === 0) { ungives(f); fonts[id] = null; fontBy.delete(css); } } return; }
  if (shelves.length === 0 && (began & 1) === 0) return;
  
  if ((began & 1) === 0) tall = 512;
  for (let i = 1; i < fonts.length; i++) if (fonts[i] !== null) ungives(fonts[i]);
  fresh(); for (const spot of BORNE) empties(spot); BORNE.length = 0; drawn = {}; fonts.length = 1; fontBy.clear(); asked[0] = 0; live = Infinity; began |= 1; crest = 0;
}

export function unsoftens(of = null) {
  const U = STYLES.u;
  for (const row of blurAt.values()) if (U[row + 1] !== 0) { if (of === null) U.fill(0, U[row], U[row] + U[row + 1]); else for (let id = 1; id < LETTER.n && id < U[row + 1]; id++) if (of.has(LETTER.u[id * LETTER_WORDS + L_FACE])) U[U[row] + id] = 0; inks.wrote(STYLES, U[row], U[row + 1]); }
  if (of !== null) { for (const [key, c] of softAt) if (fonts[parseInt(key)] === null) { if (c !== 0) gives(c); softAt.delete(key); } return; }
  for (const at of [softAt, castAt]) { for (const c of at.values()) if (c !== 0) { named.delete(c); LACKED.delete(c); spares(c, at === castAt ? CAST_WORDS : CELL_WORDS); } at.clear(); } castKeyOf.clear(); undraws(); cast -= 16; shed = idle = 0;
}




export const casters = new Map(), recasts = (b) => casters.has(b) && casters.get(b) !== castOf(b) && casters.delete(b);
const castAt = new Map(), castKeyOf = new Map(), G4 = new Float64Array(4), EDGE = ["top", "right", "bottom", "left"].map((s) => [P[`border-${s}-width`].w, P[`border-${s}-color`].w]), TURNED = ["top-left", "top-right", "bottom-right", "bottom-left"].map((c) => P[`border-${c}-radius`].w);
const castOf = (b) => { const U = STYLES.u, F = STYLES.f, o = b * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS; let is = `${BOX.f[o + W]}/${BOX.f[o + H]}/${U[ink + P.filter.w]}|${U[ink + P["background-color"].w] >>> 24}/${U[ink + P["background-image"].w]}`; for (const [i, c] of EDGE) is += `/${F[ink + i]},${U[ink + c] >>> 24}`; for (const r of TURNED) is += `/${F[ink + r]},${F[ink + r + 1]}`; return is; };
inks.casts = (b, list, k) => {const $r=$run.rule,$t=$run.thing;try{
  const F = STYLES.f, o = b * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS, dense = GLASS.dense, sigma = F[list + SHADOW_HEAD + k * SHADOW_WORDS + 2] / 2, w = BOX.f[o + W], h = BOX.f[o + H]; let U = STYLES.u;
  const is = castOf(b), less = is.slice(is.indexOf("|")); casters.set(b, is); if (!(w > 0 && h > 0)) return 0;
  let shade = held(b, cast - k); if (shade !== 0 && held(b, -Infinity) !== less) shade = 0;
  takes(b, -Infinity, less, false); if (shade !== 0) return takes(b, cast - k, shade, true);
  const far = Math.ceil(sigma * 3) + 1, ground = (U[ink + P["background-color"].w] >>> 24) / 255, ring = EDGE.map(([i, c]) => [snapped(F[ink + i], dense), (U[ink + c] >>> 24) / 255]);
  const round = (BOX.u[o + BITS] & BIT_ROUND) !== 0 ? TURNED.map((r) => Math.min(Math.max(lengthOf(ink + r, w), 0), w / 2, h / 2)) : [0, 0, 0, 0], layers = U[ink + P["background-image"].w], tiles = [];
  for (let i = 0, n = layers === 0 ? 0 : U[layers]; i < n; i++) {
    let y = layers + LAYER_HEAD + i * LAYER_WORDS, cell = 0, pic = null, part = null; const what = U[y + L_HOW] & 15;
    if (what === LAYER.picture) { pics[U[y + L_STOPS]].keeps = true; cell = inks.shows(b, y, i); U = STYLES.u; if ((U[cell + C_WIDE] & 0xffff) === 0) continue; y = KEPT.get(b)?.get(i) ?? y; pic = pics[U[y + L_STOPS]]; pic.keeps = true; const sk = sizedKeyOf.get(cell); if (typeof sk === "string" && sk[0] !== "@") part = sk.split("/").map(Number); }
    
    
    const how = layerAt(b, y, cell, dense, G4) >> 8, of = pic === null ? undefined : PARTS.get(cell), cw = U[cell + C_WIDE]; tiles.push({ x: G4[0] + w / 2, y: G4[1] + h / 2, w: G4[2], h: G4[3], ax: how & 32, ay: how & 64, cell, pic, exact: (U[y + L_HOW] & 128) !== 0, inW: part === null ? 1 : part[0] / part[2], inH: part === null ? 1 : part[1] / part[3], sx: of === undefined ? 0 : of[0] / of[2], sy: of === undefined ? 0 : of[1] / of[3], sw: of === undefined ? 1 : (cw & 0xffff) / of[2], sh: of === undefined ? 1 : (cw >>> 16) / of[3] });
  }
  
  const alone = tiles.length === 1 && tiles[0].pic !== null && !tiles[0].ax && !tiles[0].ay && ground === 0 && ring.every(([i, a]) => i === 0 || a === 0) && round.every((r) => r === 0);
  let per = sigma > 0 ? Math.min(dense, 4 / sigma) : dense; if (alone) per = Math.min(per, (tiles[0].pic.w * tiles[0].sw) / tiles[0].w); while ((w + 2 * far) * (h + 2 * far) * per * per > PAD * PAD) per /= 2;   
  const wide = Math.ceil((w + 2 * far) * per), high = Math.ceil((h + 2 * far) * per), kx = wide / (w + 2 * far), ky = high / (h + 2 * far);
  let key = `${Math.round(sigma * 16)}/${w}/${h}/${kx}/${ground}/${ring[0][0]},${ring[0][1]},${ring[1][0]},${ring[1][1]},${ring[2][0]},${ring[2][1]},${ring[3][0]},${ring[3][1]}/${round[0]},${round[1]},${round[2]},${round[3]}`;
  for (let i = 0; i < tiles.length; i++) { const t = tiles[i]; key += `/${t.x},${t.y},${t.w},${t.h},${t.ax},${t.ay},${t.inW},${t.inH},${t.sx},${t.sy},${t.sw},${t.sh},${t.exact},${t.pic ? pics.indexOf(t.pic) + "." + t.pic.w : ""}`; }
  const had = castAt.get(key); $run.rule=2;if (had !== undefined) return takes(b, cast - k, had, true);
  
  for (const t of tiles) if (t.pic !== null && !holds(t.pic)) { bides(t.pic); const i = was === null ? -1 : was.indexOf(cast - k), c = i < 3 ? 0 : was[i + 1]; return c !== 0 && castKeyOf.has(c) ? takes(b, cast - k, c, true) : 0; }
  const at = seats(0, wide, high, 1); if (at === null) return 0;
  
  const c = lends(CAST_WORDS), n = cut.next(); cells(c, at[0], at[1], wide, high, -far, -far, CELL_WHOLE | (Math.round(kx * 64) << 8)); STYLES.f[c + C_BOX] = STYLES.f[c + C_BOX + 1] = 0; castAt.set(key, c); castKeyOf.set(c, key); ANEW.add(c); LACKED.set(c, new Set()); awaySet(n, { at, c, w, h });
  for (const t of tiles) if (t.pic !== null) CAST.add(t.pic);
  TOLD.push([n, wide, high, { w, h, far, kx, ky, sigma, ground, ring, round, alone, smooth: hands.smooth, tiles: tiles.map(({ pic, cell, ...t }) => ({ ...t, n: pic === null ? -1 : pics.indexOf(pic) })) }]);
  return takes(b, cast - k, c, true);
}finally{$run.rule=$r;$run.thing=$t}};



const none = () => (blank !== 0 ? blank : (blank = celled(0, 0, 0, 0, 0, 0, CELL_COLORS | (64 << 8))));






const larger1 = (pic, n) => { const U = STYLES.u; for (const c of pic.sized.values()) if ((named.has(c) || was?.includes(c)) && (U[c + C_WIDE] & 65535) * (U[c + C_WIDE] >>> 16) > n) return true; return false; };
const sizeKey = (w, h, smooth, kind) => w * 65536 + h + (smooth === "low" ? 2 ** 40 : 0) + (kind === PIXEL ? 2 ** 41 : 0);

function sized(pic, wide, high, long, smooth = hands.smooth, kind = PAINT, keeps = true, part = null) {const $r=$run.rule,$t=$run.thing;try{
  
  wide = Math.max(1, Math.ceil(wide)); high = Math.max(1, Math.ceil(high)); if (!pic.lines) { wide = Math.min(wide, Math.ceil(pic.wide)); high = Math.min(high, Math.ceil(pic.high)); }
  const side = Math.max(wide, high), g = grain({ kind, whole: wide * high, side, long, pic }); $run.rule=2;const e = part ?? wishes(pic, sizeKey(wide, high, smooth, kind), wide, high, wide * high, kind, long, side);
  if (!enough(pic, demand(e, g))) return none(); wide = Math.max(1, Math.min(pic.w, Math.ceil(wide * g))); high = Math.max(1, Math.min(pic.h, Math.ceil(high * g)));
  const key = sizeKey(wide, high, smooth, kind); let c = pic.sized.get(key); if (c !== undefined) { sits(e); return c; } if (keeps && stays !== 0) return stays;
  if ((c = coarser(pic, key, e, wide, high, null)) !== 0) return stays !== 0 ? stays : c;
  if (lacks(pic, key)) { const at = seat(e, wide, high); if (at === null) { c = crowds(pic); return stays !== 0 ? stays : c; } asks(pic, key, at, wide, high, [wide, high, 0, 0], kind !== PIXEL, smooth); } else if (UNDER.get(pic)?.has(key)) sits(e);
  c = bides(pic); return stays !== 0 ? stays : c;
}finally{$run.rule=$r;$run.thing=$t}}




const roams = new Map();


const crops = new Map();
function parts(pic, fw, fh, ox, oy, cw, ch, key, e) {const $r=$run.rule,$t=$run.thing;try{
  if (!enough(pic, demand(e))) return none();
  const smooth = e.kind === PIXEL ? "low" : hands.smooth, sheet = sizeKey(fw, fh, smooth, e.kind);
  let c = pic.sized.get(key) ?? pic.sized.get(sheet);
  $run.rule=2;if (c !== undefined) { sits(e); return c; }
  const under = UNDER.get(pic);
  if (under?.has(key) || under?.has(sheet)) { sits(e); return bides(pic); }
  const part = [ox, oy, fw, fh];
  if ((c = coarser(pic, key, e, cw, ch, part)) !== 0) return c;
  if (holds(pic)) {
    let groups = crops.get(pic);
    if (!groups) crops.set(pic, groups = new Map());
    let group = groups.get(sheet);
    if (!group) groups.set(sheet, group = { fw, fh, smooth, pixel: e.kind === PIXEL, area: 0, cells: new Map() });
    if (!group.cells.has(key)) { group.area += (cw + 2) * (ch + 2); group.cells.set(key, { e, cw, ch, part }); }
  }
  return bides(pic);
}finally{$run.rule=$r;$run.thing=$t}}
function askCrops() {const $r=$run.rule,$t=$run.thing;try{
  for (const [pic, groups] of crops) {for (const [sheet, { fw, fh, smooth, pixel, area, cells }] of groups) {$run.rule=$r;
    let shared = UNDER.get(pic)?.has(sheet) || pic.sized.has(sheet);
    $run.rule=2;if (!shared && area >= (fw + 2) * (fh + 2)) {
      for (const { e } of cells.values()) unbooks(e);
      const at = seats(1, fw, fh, 1, larger1(pic, fw * fh));
      if (at !== null) { asks(pic, sheet, at, fw, fh, [fw, fh, 0, 0], !pixel, smooth); shared = true; }
    };$run.rule=$r;
    for (const [key, { e, cw, ch, part }] of cells) {$run.rule=$r;
      $run.rule=2;if (shared || UNDER.get(pic)?.has(key)) { sits(e); continue; }
      const at = seat(e, cw, ch);
      if (at === null) short.add(pic);
      else asks(pic, key, at, cw, ch, [fw, fh, part[0], part[1]], !pixel, smooth, part);;$run.rule=$r;
    };$run.rule=$r;
  };$run.rule=$r;};$run.rule=$r;
  crops.clear();
}finally{$run.rule=$r;$run.thing=$t}}


function spaced(pic, wide, high, perWide, perHigh) {const $r=$run.rule,$t=$run.thing;try{
  const W = Math.max(1, Math.ceil(perWide - 0.001)), H = Math.max(1, Math.ceil(perHigh - 0.001)), key = `${wide}/${high}/${perWide}/${perHigh}`; const e = wishes(pic, key, W, H, W * H, FIXED, Math.max(wide, high)); if (!enough(pic, demand(e))) return none(); pic.keeps = true;
  const c = pic.sized.get(key); if (c !== undefined) { sits(e); return c; }
  if (lacks(pic, key)) { $run.rule=2;const at = seat(e, W, H); if (at === null) { if (Math.max(W, H) + 2 <= Math.min(...sides())) crowds(pic); return none(); } asks(pic, key, at, W, H, [(wide * W) / perWide, (high * H) / perHigh, 0, 0], true, hands.smooth);;$run.rule=$r; } else if (UNDER.get(pic)?.has(key)) sits(e);
  $run.rule=2;bides(pic); return none();
}finally{$run.rule=$r;$run.thing=$t}}

const snapped = (v, dense) => (v > 0 ? Math.max(1, Math.floor(v * dense + 0.001)) / dense : 0);
const most = Math.max, whole1 = (pic, kind, part) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  sized(pic, pic.wide, pic.high, most(pic.wide, pic.high), "low", kind, true, part);}finally{$run.rule=$r;$run.thing=$t}};

inks.shows = (b, y, i) => {const $r=$run.rule,$t=$run.thing;try{ const n = STYLES.u[y + L_STOPS]; who = b; mean = false; stays = held(b, n); parted = false; $run.rule=2;const c = cellOf(b, y); stays = 0; return stands(b, i, y, LAYER_WORDS, L_STOPS, c, (STYLES.u[y + L_HOW] & 128) === 0 || parted); }finally{$run.rule=$r;$run.thing=$t}};
const cellOf = (b, y) => {const $r=$run.rule,$t=$run.thing;try{
  const U = STYLES.u, F = STYLES.f, pic = pics[U[y + L_STOPS]]; pic.by.add(b);
  const o = b * BOX_WORDS, ink = BOX.u[o + INKS] * INK_WORDS, dense = GLASS.dense;
  
  const edge = (side) => snapped(F[ink + P[side].w], dense), left = edge("border-left-width"), top = edge("border-top-width"), roomW = Math.max(0, BOX.f[o + W] - left - edge("border-right-width")), roomH = Math.max(0, BOX.f[o + H] - top - edge("border-bottom-width"));
  const how = U[y + L_HOW], againX = (how >>> 16) & 3, againY = (how >>> 18) & 3; let fit = (how >> 8) & 3;
  
  
  if (pic.shape && fit === FIT.auto && !isLength(y + L_FIT) && !isLength(y + L_FIT + 2)) { fit = FIT.contain; U[y + L_HOW] = how | (FIT.contain << 8); }
  
  if (pic.wide === 0 || pic.high === 0) {
    const k = dense * larger(b), sx = isLength(y + L_FIT), sy = isLength(y + L_FIT + 2);
    const fits = fit === FIT.cover || fit === FIT.contain ? (fit === FIT.cover ? "cover=" : "contain=") + Math.ceil(roomW * dense) + "x" + Math.ceil(roomH * dense) : null, w = fits === null && sx ? Math.max(0, lengthOf(y + L_FIT, roomW)) : 0, h = fits === null && sy ? Math.max(0, lengthOf(y + L_FIT + 2, roomH)) : 0, wide = (w || h || roomW) * k, high = (h || w || roomH) * k;
    
    wishes(pic, `?${fits}/${wide}/${high}`, wide, high, wide * high, GUESS, fits || sx || sy ? (fit === FIT.contain ? Math.min : most)(wide, high) : Infinity, 0, fits); return none();
  }
  let wide = pic.wide, high = pic.high;
  let sx = false, sy = false;
  if (fit === FIT.cover) { const k = Math.max(roomW / wide, roomH / high); wide *= k; high *= k; }
  else if (fit === FIT.contain) { const k = Math.min(roomW / wide, roomH / high); wide *= k; high *= k; }
  else {
    sx = isLength(y + L_FIT); sy = isLength(y + L_FIT + 2);
    if (sx) wide = Math.max(0, lengthOf(y + L_FIT, roomW)); if (sy) high = Math.max(0, lengthOf(y + L_FIT + 2, roomH));
    if (sx && !sy) high = (wide * pic.high) / pic.wide; if (sy && !sx) wide = (high * pic.wide) / pic.high;
  }
  
  const pixel = (how & 128) !== 0, own = (e) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  whole1(pic, PIXEL, e);}finally{$run.rule=$r;$run.thing=$t}};
  if (pixel && pic.lines) {$run.rule=2;return own(null);}
  
  const was = wide, wasHigh = high, fillX = againX === AGAIN.round && roomW > 0 && wide > 0, fillY = againY === AGAIN.round && roomH > 0 && high > 0;
  if (fillX) { const w = roomW / Math.max(1, Math.round(roomW / was)); if (!sy && !fillY) high = (wasHigh * w) / was; wide = w; }
  if (fillY) { const h = roomH / Math.max(1, Math.round(roomH / wasHigh)); if (!sx && !fillX) wide = (was * h) / wasHigh; high = h; }
  
  $run.rule=2;const k = dense * larger(b);
  
  
  const laid = (again, room, size, spot, lo, hi) => { if (again === AGAIN.space) return Math.floor(room / size + 0.0001) > 1; const off = (spot - lo) / size; return again !== 0 && !(Math.abs(off - Math.round(off)) * size < 0.02 && size > hi - lo - 0.02); };
  const gap = (again, room, size) => { const n = Math.floor(room / size + 0.0001); return again === AGAIN.space && n > 1 ? Math.floor(((room - n * size) * dense * 64) / (n - 1)) / 64 : 0; };
  const gapX = gap(againX, roomW, wide), gapY = gap(againY, roomH, high);
  const laidX = laid(againX, roomW, wide, lengthOf(y + L_SPOT, roomW - was), -left, BOX.f[o + W] - left), laidY = laid(againY, roomH, high, lengthOf(y + L_SPOT + 2, roomH - wasHigh), -top, BOX.f[o + H] - top);
  
  if (!pic.lines && (laidX || laidY)) {
    if (pixel) return own(null);
    
    if (gapX > 0 || gapY > 0) return spaced(pic, wide * dense, high * dense, wide * dense + gapX, high * dense + gapY);
    
    const n = halves(pic, wide * k, high * k), hw = Math.max(1, pic.wide >> n), hh = Math.max(1, pic.high >> n); return sized(pic, hw, hh, most(wide * k, high * k), "low");
  }
  
  
  
  
  const long = pixel ? most(pic.wide, pic.high) : most(wide * k, high * k);
  const goes = went !== null || hands.going?.(b) === true; if (pic.lines) { const up = Math.min(goes && long > 0 ? 2 ** Math.ceil(Math.log2(long)) / long : 1, Math.max(1 / hands.near(b), (Math.max(GLASS.wide, GLASS.high) * dense) / long)); far = Math.min(far, up); return sized(pic, wide * k * up, high * k * up, long * up); }
  const hw = pixel ? pic.wide : goes ? halved(pic.wide, wide * k) : Math.min(pic.wide, Math.max(1, Math.ceil(wide * k - 0.001))), hh = pixel ? pic.high : goes ? halved(pic.high, high * k) : Math.min(pic.high, Math.max(1, Math.ceil(high * k - 0.001))); far = Math.min(far, hw < pic.wide ? hw / (wide * k) : Infinity, hh < pic.high ? hh / (high * k) : Infinity);
  
  
  
  
  let whole = null;
  if ((!goes || pixel) && ((how >>> 20) & 3) === 0 && movesOf(b) === 0) {
    const x0 = lengthOf(y + L_SPOT, roomW - was), y0 = lengthOf(y + L_SPOT + 2, roomH - wasHigh), bw = BOX.f[o + W], bh = BOX.f[o + H], n = U[y + L_STOPS];
    
    const part = (fw, fh) => { const ox = Math.max(0, Math.floor((Math.max(0, -left - x0) * fw) / wide + 1 / 32) - 1), oy = Math.max(0, Math.floor((Math.max(0, -top - y0) * fh) / high + 1 / 32) - 1), cw = Math.min(fw, Math.ceil((Math.min(wide, bw - left - x0) * fw) / wide - 1 / 32) + 1) - ox, ch = Math.min(fh, Math.ceil((Math.min(high, bh - top - y0) * fh) / high - 1 / 32) + 1) - oy; return [ox, oy, cw, ch, cw >= 1 && ch >= 1 && 2 * cw * ch <= fw * fh]; };
    const of = roams.get(b) ?? roams.set(b, new Map()).get(b), had = of.get(n), all = part(hw, hh), g = grain(pixel ? { kind: PIXEL, whole: all[2] * all[3], side: Math.max(all[2], all[3]), pic } : { kind: PAINT, whole: hw * hh, side: 0, long, pic }), fw = Math.max(1, Math.min(pic.w || hw, Math.ceil(hw * g))), fh = Math.max(1, Math.min(pic.h || hh, Math.ceil(hh * g))), [ox, oy, cw, ch, small] = part(fw, fh), same = had !== undefined && had[3] === fw && had[4] === fh && had[5] === ox && had[6] === oy && had[7] === cw && had[8] === ch && had[13] === pixel;
    if (small && had !== undefined && (had[3] === 0 || (!same && had[1] === bw && had[2] === bh && had[9] === wide && had[10] === high && (had[11] !== x0 || had[12] !== y0)))) had[3] = 0;
    else if (!goes || same) {
      
      if (all[4] && had?.[3] !== 0) { whole = pixel ? wishes(pic, `@${hw},${hh},${all}p`, all[2], all[3], all[2] * all[3], PIXEL, long, Math.max(all[2], all[3])) : wishes(pic, `@${hw},${hh},${all}`, all[2], all[3], hw * hh, PAINT, long); if (pic.w === 0) return none(); }
      if (small) { const key = same ? had[0] : `@${fw},${fh},${ox},${oy},${cw},${ch}${pixel ? "p" : hands.smooth === "low" ? "l" : ""}`; if (!same) of.set(n, [key, bw, bh, fw, fh, ox, oy, cw, ch, wide, high, x0, y0, pixel]); parted = pixel; return parts(pic, fw, fh, ox, oy, cw, ch, key, whole ?? (pixel ? wishes(pic, key, cw, ch, cw * ch, PIXEL, long, Math.max(cw, ch)) : wishes(pic, key, cw, ch, hw * hh, PAINT, long))); }
    }
  }
  return pixel ? own(whole) : sized(pic, hw, hh, long, hands.smooth, PAINT, false, whole);
}finally{$run.rule=$r;$run.thing=$t}};

const halved = (own, shown) => { const least = Math.max(1, Math.ceil(shown - 0.001)); let s = own; while (s >> 1 >= least) s >>= 1; return s; };


function halves(pic, wide, high) {
  const w = Math.max(1, Math.ceil(wide - 0.001)), h = Math.max(1, Math.ceil(high - 0.001)); let n = 0;
  while (pic.wide >> (n + 1) >= w && pic.high >> (n + 1) >= h) n++;
  return n;
}

inks.frames = (b, y) => {const $r=$run.rule,$t=$run.thing;try{
  const n = STYLES.u[y + F_CELL], pic = pics[n]; pic.by.add(b); who = b; mean = false; let c;
  if (pic.wide === 0 || pic.high === 0) { const k = GLASS.dense * larger(b), w = BOX.f[b * BOX_WORDS + W] * k, h = BOX.f[b * BOX_WORDS + H] * k; wishes(pic, "?frame", w, h, w * h, GUESS, Infinity); $run.rule=2;c = none();;$run.rule=$r; }
  else {$run.rule=2;c = whole1(pic, (STYLES.u[y + F_MIDDLE] & 32) !== 0 ? PIXEL : PAINT);;$run.rule=$r;}
  $run.rule=2;return stands(b, -1, y, FRAME_WORDS, F_CELL, c, false);
}finally{$run.rule=$r;$run.thing=$t}};

;$run.rule=2;$module("boxes/atlas.mjs",$m,{});
