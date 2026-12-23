import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rows.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { BOX_WORDS, UP, X, Y, W, H, WORDS_AT, INKS, MOVES, M_NEXT, M_STOPS, M_STOP, M_EACH } from "./form.mjs";
import { store, room, swept, INKS as INK_ROWS } from "./styles.mjs";
import { frees } from "./letters.mjs";
import { BOX as BOX_STORE } from "./pane.js";

export const BOX = BOX_STORE;

export const gone = { softs: null };
BOX.u.fill(0);





































export const ROW_WORDS = 65, FIRST = 0, LAST = 1, NEXT = 2, PREV = 3, SID = 4, MARKS = 5, ASKW = 6, ASKH = 7, ASKFW = 8, ASKFH = 9, ASKM = 10,
  FB = 11, LB = 12, T0 = 13, T1 = 14, B0 = 15, B1 = 16, MINW = 17, MAXW = 18, SCW = 19, SCH = 20,
  PW = 21, PH = 22, PFW = 23, PFH = 24, PM = 25, PRW = 26, PRH = 27, PRB = 28, KNOWS = 29, ROOM = 30, STANDS = 31,
  SY = 32, SP = 33, SQ = 34, SB = 35, SR = 36, HC = 40, CR = 41, KA = 45, KB = 46, KC = 47, KD = 48, WH = 49, WN = 50, WU = 51,
  PB = 52, PN = 53, PP = 54, PA = 55, PX = 56, EF = 57, EN = 58, EP = 59, EM = 60, PR = 61, PD = 62, SL = 63, SH = 64, E_ONE = 256, E_FIX = 1, E_WALK = 2, E_CUT = 4;
export const ROW = store(ROW_WORDS * 256), NEVER = -0x80000000;

export const hung = { at(u) {} };




















export const RULED = 1, LAID = 2, SHAPED = 4, INKED = 8, LISTED = 16, WROTE = 32, VALUED = 64, MOVED = 128, SLID = 256, CUT = 512, OUTS = 1024, GONE = 65536, CAME = 131072, PAINTED = 1 << 19, PENNED = 1 << 20, UNMARKED = 1 << 21, FADED = 1 << 22, HUED = 1 << 23, LETTERED = 1 << 24, SIZED = 1 << 25, WALKED = 1 << 26, SHOVED = 1 << 27, OWED = SHOVED | RULED | LAID | SHAPED | INKED | LISTED | VALUED | PAINTED | PENNED | FADED | HUED | LETTERED | SIZED;

export const LAYS = LAID | SHAPED | SLID | CUT | OUTS | GONE | CAME;
export const S_HAS = 1 << 12, S_OPEN = 1 << 13, S_FB = 1 << 14, S_KP = 1 << 15, S_ALL = S_HAS | S_OPEN | S_FB | S_KP;

export const F_WRAP = 1 << 24;


export const Q_FROM = 2048, Q_WANTS = 4096, Q_SLID = 8192, Q_WHOLE = 16384, Q_NEXT = 32768;

export const Q_KNEW = 1 << 28;


export const MARKED = store(256);

export const OWES = store(256);

export const draw = { ends: () => false };

export const WAS_WORDS = 5, WAS = store(WAS_WORDS * 64);


export const SAID = [], OF = [null].slice(1);


export const HERS = [];
const free = [];
export let most = 1;
export function makes() {
  const b = free.length ? free.pop() : most++;
  room(BOX, (b + 1) * BOX_WORDS); room(ROW, (b + 1) * ROW_WORDS);
  const I = ROW.i, o = b * ROW_WORDS, wrote = I[o + MARKS] & WROTE;
  BOX.u.fill(0, b * BOX_WORDS, (b + 1) * BOX_WORDS); ROW.u.fill(0, o, o + ROW_WORDS);
  I[o + ASKW] = I[o + PW] = NEVER; I[o + MINW] = I[o + MAXW] = -1;
  SAID[b] = OF[b] = undefined;
  
  I[o + MARKS] = wrote; writes(b);
  return b;
}

export function ends(b) {
  if (gone.softs !== null) gone.softs(b);
  SAID[b] = OF[b] = undefined; ROW.u[b * ROW_WORDS + MARKS] &= WROTE | UNMARKED; ROW.u[b * ROW_WORDS + EM] = 0;
  frees(BOX.u[b * BOX_WORDS + WORDS_AT], ROW.u[b * ROW_WORDS + ROOM], ROW.u[b * ROW_WORDS + ROOM]);
  free.push(b);
}

function roots(style, row) {
  const U = INK_ROWS.u;
  for (let b = 1; b < most; b++) { const o = b * BOX_WORDS; style(ROW.i[b * ROW_WORDS + SID]); if (HERS[b]) style(HERS[b]); row(BOX.u[o + INKS]); for (let m = BOX.u[o + MOVES]; m !== 0; m = U[m + M_NEXT]) for (let i = 0, n = U[m + M_STOPS]; i < n; i++) row(U[m + M_STOP + i * M_EACH + 1]); }
}
export function sweeps(now = false) { swept(roots, now); }
export const up = (b) => BOX.u[b * BOX_WORDS + UP], first = (b) => ROW.i[b * ROW_WORDS + FIRST], next = (b) => ROW.i[b * ROW_WORDS + NEXT], last = (b) => ROW.i[b * ROW_WORDS + LAST];

export const enlists = (list, b) => { const n = ($z(list.n += $adds(1)) - 1); if (n >= list.u.length) room(list, n + 1); list.u[n] = b; };
export function marks(b, bits) {
  const R = ROW.u, o = b * ROW_WORDS + MARKS, m = R[o];
  if ((m & OWED) === 0) enlists(MARKED, b);
  if ((bits & LAYS) !== 0 && (m & LAYS) === 0) enlists(OWES, b);
  R[o] = (bits & LAYS) !== 0 ? (m | bits) & ~Q_KNEW : m | bits;
}

export function moves(b) {
  const R = ROW.u, o = b * ROW_WORDS + MARKS;
  if ((R[o] & MOVED) !== 0) return;
  R[o] |= MOVED; writes(b, 0);
  const n = ($z(WAS.n += $adds(1)) - 1), w = n * WAS_WORDS, at = b * BOX_WORDS; room(WAS, w + WAS_WORDS);
  WAS.u[w] = b; WAS.f[w + 1] = BOX.f[at + X]; WAS.f[w + 2] = BOX.f[at + Y]; WAS.f[w + 3] = BOX.f[at + W]; WAS.f[w + 4] = BOX.f[at + H];
}

export function takes(b) {
  const I = ROW.i, o = b * ROW_WORDS, u = BOX.u[b * BOX_WORDS + UP], p = I[o + PREV], n = I[o + NEXT];
  if (u === 0) return;
  hung.at(u);
  
  const out = I[o + PB] !== 0, bore = (ROW.u[o + MARKS] & GONE) !== 0;
  if (out && (ROW.u[o + MARKS] & (SLID | GONE)) === 0 && p !== 0 && (ROW.u[o + KNOWS] & S_HAS) !== 0 && (ROW.u[p * ROW_WORDS + KNOWS] & S_HAS) === 0) { const q = p * ROW_WORDS; ROW.u[q + KNOWS] = (ROW.u[q + KNOWS] & ~S_ALL) | (ROW.u[o + KNOWS] & S_ALL); for (let i = SY; i < SR + 4; i++) I[q + i] = I[o + i]; }
  
  if (I[o + PB] !== 0) { if (I[o + PB] > 0) leaves(b); unties(b); }
  if (I[o + EF] !== 0) parts(b);
  if (p) I[p * ROW_WORDS + NEXT] = n; else I[u * ROW_WORDS + FIRST] = n;
  if (n) I[n * ROW_WORDS + PREV] = p; else I[u * ROW_WORDS + LAST] = p;
  I[o + PREV] = I[o + NEXT] = 0; BOX.u[b * BOX_WORDS + UP] = 0;
  
  ROW.u[o + MARKS] &= ~(SLID | GONE | CAME);
  if (out && !bore) return;
  if (n) marks(n, SLID | GONE); else marks(u, CUT);
  
  
  const wrap = (ROW.u[u * ROW_WORDS + KNOWS] & F_WRAP) !== 0;
  let k = n; while (k !== 0 && ((I[k * ROW_WORDS + ASKW] === NEVER && (ROW.u[k * ROW_WORDS + MARKS] & SLID) !== 0) || ((wrap || I[k * ROW_WORDS + PB] !== 0) && (ROW.u[k * ROW_WORDS + KNOWS] & S_HAS) === 0))) k = I[k * ROW_WORDS + NEXT];
  if (n !== 0) { if (k === 0) marks(u, CUT); else if (k !== n) marks(k, SLID | GONE); }
  if (wrap && k !== 0 && (ROW.u[o + KNOWS] & (S_HAS | S_FB)) === (S_HAS | S_FB) && (ROW.u[k * ROW_WORDS + KNOWS] & S_FB) === 0) { ROW.u[k * ROW_WORDS + KNOWS] |= S_FB; I[k * ROW_WORDS + SH] = I[o + SH]; I[k * ROW_WORDS + SP] = I[o + SP]; }
}


export function puts(b, u, before = 0) {
  const I = ROW.i, o = b * ROW_WORDS, uo = u * ROW_WORDS;
  if (BOX.u[b * BOX_WORDS + UP] !== 0) takes(b);
  BOX.u[b * BOX_WORDS + UP] = u; writes(b); hung.at(u);
  const p = before ? I[before * ROW_WORDS + PREV] : I[uo + LAST];
  I[o + PREV] = p; I[o + NEXT] = before;
  if (p) I[p * ROW_WORDS + NEXT] = b; else I[uo + FIRST] = b;
  if (before) I[before * ROW_WORDS + PREV] = b; else I[uo + LAST] = b;
  I[o + ASKW] = I[o + PW] = NEVER; ROW.u[o + KNOWS] = 0;
  marks(b, SLID | CAME);
}

export const WRITTEN = store(256);
export const writes = (b, deep = UNMARKED) => { const o = b * ROW_WORDS + MARKS, m = ROW.u[o]; ROW.u[o] = m | WROTE | deep; if ((m & WROTE) !== 0) return; enlists(WRITTEN, b); };


export function remarks(b) { const m = ROW.u[b * ROW_WORDS + MARKS]; marks(b, RULED); if ((m & OWED) !== 0 && (m & (RULED | VALUED)) === 0) enlists(MARKED, b); }
export function clears() { const R = ROW.u; let all = 0; for (let i = 0, n = MARKED.n; i < n; i++) { const o = MARKED.u[i] * ROW_WORDS + MARKS; all |= R[o]; R[o] &= MOVED | WROTE | UNMARKED; } MARKED.n = 0; return all; }


export const placed = { leaves: null };
const leaves = (c) => { if (placed.leaves !== null) placed.leaves(c); else marks(ROW.i[c * ROW_WORDS + PB], OUTS); };

function edge(x, d) {
  const I = ROW.i, o = x * ROW_WORDS, u = BOX.u[x * BOX_WORDS + UP] * ROW_WORDS, was = ROW.u[o + EM] >>> 8;
  ROW.u[o + EM] += d * E_ONE;
  if (d > 0 && was === 0) { const f = I[u + EF]; I[o + EN] = f; I[o + EP] = 0; if (f) I[f * ROW_WORDS + EP] = x; I[u + EF] = x; }
  else if (d < 0 && was === 1) { const a = I[o + EP], z = I[o + EN]; if (a) I[a * ROW_WORDS + EN] = z; else I[u + EF] = z; if (z) I[z * ROW_WORDS + EP] = a; I[o + EN] = I[o + EP] = 0; }
}

export function ties(c, p, fixed) {
  const I = ROW.i, o = c * ROW_WORDS, h = p * ROW_WORDS + (fixed ? PX : PA), f = I[h];
  for (let x = c; x !== 0 && BOX.u[x * BOX_WORDS + UP] !== p; x = BOX.u[x * BOX_WORDS + UP]) edge(x, 1);
  I[o + PN] = f; I[o + PP] = 0; if (f) I[f * ROW_WORDS + PP] = c; I[h] = c; I[o + PB] = p;
  ROW.u[o + EM] = fixed ? ROW.u[o + EM] | E_FIX : ROW.u[o + EM] & ~E_FIX;
}

export function waits(c, b) {
  for (let x = c; x !== 0 && x !== b; x = BOX.u[x * BOX_WORDS + UP]) edge(x, 1);
  ROW.i[c * ROW_WORDS + PB] = -b; ROW.u[b * ROW_WORDS + EM] |= E_CUT;
}

export function unties(c) {
  const I = ROW.i, o = c * ROW_WORDS, p = I[o + PB];
  if (p === 0) return 0;
  if (p < 0) { for (let x = c; x !== 0 && x !== -p; x = BOX.u[x * BOX_WORDS + UP]) edge(x, -1); I[o + PB] = 0; return 0; }
  for (let x = c; x !== 0 && BOX.u[x * BOX_WORDS + UP] !== p; x = BOX.u[x * BOX_WORDS + UP]) edge(x, -1);
  const a = I[o + PP], z = I[o + PN];
  if (a) I[a * ROW_WORDS + PN] = z; else I[p * ROW_WORDS + ((ROW.u[o + EM] & E_FIX) !== 0 ? PX : PA)] = z;
  if (z) I[z * ROW_WORDS + PP] = a;
  I[o + PN] = I[o + PP] = I[o + PB] = 0;
  return p;
}

export const OUTL = store(64);


export function under(b, how) { OUTL.n = 0; if (ROW.i[b * ROW_WORDS + EF] !== 0) walk(b, how === 1 ? -b : 0); return OUTL.n; }
function walk(x, wants) {
  const I = ROW.i, U = ROW.u, o = x * ROW_WORDS;
  U[o + EM] |= E_WALK;
  for (let k = I[o + EF]; k !== 0; k = I[k * ROW_WORDS + EN]) {
    const pb = I[k * ROW_WORDS + PB];
    if (wants !== 0 ? pb === wants : pb !== 0 && (U[(pb > 0 ? pb : -pb) * ROW_WORDS + EM] & E_WALK) === 0) enlists(OUTL, k);
    if (I[k * ROW_WORDS + EF] !== 0) walk(k, wants);
  }
  U[o + EM] &= ~E_WALK;
}


export function parts(b) {
  const n = under(b, 0);
  for (let i = 0; i < n; i++) { const c = OUTL.u[i]; if (ROW.i[c * ROW_WORDS + PB] > 0) leaves(c); unties(c); waits(c, b); }
}

;$run.rule=2;$module("boxes/rows.mjs",$m,{});
