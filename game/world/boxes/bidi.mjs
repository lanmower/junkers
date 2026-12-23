import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bidi.mjs";$run.rule=3;



import { AW, KIND, TEXT, OPEN, CLOSE, ATOM, FEED, KINDS, LEVEL, rightly } from "./lines.mjs";
import { JOINED, joins, textOf } from "./faces.mjs";



const L = 0, R = 1, AL = 2, EN = 3, AN = 4, ES = 5, ET = 6, CS = 7, ON = 8, BRACKET = 9, SHUT = 12;
const LOW = new Uint8Array(128).fill(ON), kinds = new Map(), RLM = "\u200f";
for (let c = 0; c < 26; c++) LOW[65 + c] = LOW[97 + c] = L;
for (let c = 48; c < 58; c++) LOW[c] = EN;
for (const [kind, all] of [[ES, "+-"], [ET, "#$%"], [CS, ",./:"]]) for (const c of all) LOW[c.charCodeAt(0)] = kind;
for (let k = 0; k < 6; k++) LOW["([{)]}".charCodeAt(k)] = BRACKET + k;

const KINDLY = [[EN, /[\u00b2\u00b3\u00b9\u06f0-\u06f9\u2070-\u2079\u2080-\u2089\uff10-\uff19\u{1d7ce}-\u{1d7ff}]/u], [AN, /[\u0600-\u0605\u0660-\u0669\u066b\u066c\u06dd\u08e2\u{10d30}-\u{10d39}]/u], [ET, /[\u00b0\u00b1\u066a\u2030-\u2034]/], [CS, /[\u00a0\u060c\u2044\u202f]/], [ES, /[\u2212\ufb29\uff0b\uff0d]/], [ON, /[\u0606\u0607\u060e\u060f\u06de\u06e9\ufd3e\ufd3f]/]];
function kinded(c) {
  const s = String.fromCodePoint(c);
  for (const [kind, of] of KINDLY) if (of.test(s)) return kind;
  if (rightly(c)) return c < 0x600 || (c >= 0x7c0 && c < 0x860) || (c >= 0xfb1d && c < 0xfb50) || c > 0xffff || c === 0x200f ? R : AL;
  return c === 0x200e || /[\p{L}\p{Nl}\p{Mc}]/u.test(s) ? L : /\p{Sc}/u.test(s) ? ET : ON;
}
export function kindOf(c) { if (c < 128) return LOW[c]; let k = kinds.get(c); if (k === undefined) kinds.set(c, (k = kinded(c))); return k; }



let KS = new Uint8Array(256), AT = new Int32Array(256), MATE = new Int32Array(256), STACK = new Int32Array(256), n = 0;
export function levels(AI, a0, N, base) {
  if (N - a0 > KS.length) { const room = 2 * (N - a0); KS = new Uint8Array(room); AT = new Int32Array(room); MATE = new Int32Array(room); STACK = new Int32Array(room); }
  n = 0;
  for (let a = a0; a <= N; a++) {
    const kind = a < N ? AI[a * AW] & KIND : FEED;
    if (kind === TEXT) { const k = (AI[a * AW] >> KINDS) & 15; AT[n] = a; KS[n++] = (k === ES || k === CS) && AI[a * AW + 3] !== 1 ? ON : k; }
    else if (kind === ATOM) { AT[n] = a; KS[n++] = ON; }
    else if (kind === FEED) { paragraph(base); for (let i = 0; i < n; i++) AI[AT[i] * AW] |= (KS[i] === R ? 1 : KS[i] === L && base === L ? 0 : 2) << LEVEL; n = 0; }
  }
}

const side = (k) => (k === L ? L : R);
function paragraph(base) {
  
  
  let strong = base;
  for (let i = 0; i < n; i++) { if (KS[i] <= AL) strong = KS[i]; else if (KS[i] === EN && strong === AL) KS[i] = AN; }
  for (let i = 0; i < n; i++) if (KS[i] === AL) KS[i] = R;
  for (let i = 1; i + 1 < n; i++) { const k = KS[i], a = KS[i - 1]; if ((k === ES || k === CS) && a === KS[i + 1] && (a === EN || (a === AN && k === CS))) KS[i] = a; }
  for (let i = 0; i < n; ) { if (KS[i] !== ET) { i++; continue; } let j = i; while (j < n && KS[j] === ET) j++; KS.fill((i > 0 && KS[i - 1] === EN) || (j < n && KS[j] === EN) ? EN : ON, i, j); i = j; }
  strong = base;
  for (let i = 0; i < n; i++) { const k = KS[i]; if (k <= R) strong = k; else if (k >= ES && k <= CS) KS[i] = ON; else if (k === EN && strong === L) KS[i] = L; }
  
  let deep = 0;
  for (let i = 0; i < n; i++) {
    const k = KS[i]; if (k < BRACKET) continue;
    MATE[i] = -1; if (k < SHUT) { STACK[deep++] = i; continue; }
    for (let d = deep - 1; d >= 0; d--) if (KS[STACK[d]] === k - 3) { MATE[STACK[d]] = i; deep = d; break; }
  }
  for (let i = 0; i < n; i++) {
    if (KS[i] < BRACKET || KS[i] >= SHUT || MATE[i] < 0) continue;
    let to = -1; for (let j = i + 1; j < MATE[i] && to !== base; j++) if (KS[j] < ES) to = side(KS[j]);
    if (to >= 0 && to !== base) { to = base; for (let j = i - 1; j >= 0; j--) if (KS[j] < ES) { to = side(KS[j]); break; } }
    if (to >= 0) KS[i] = KS[MATE[i]] = to;
  }
  
  for (let i = 0; i < n; ) { if (KS[i] < ON) { i++; continue; } let j = i; while (j < n && KS[j] >= ON) j++; const a = i > 0 ? side(KS[i - 1]) : base; KS.fill(a === (j < n ? side(KS[j]) : base) ? a : base, i, j); i = j; }
}



export const line = { at: new Int32Array(256) };
let LINE = new Int32Array(256), LV = new Uint8Array(256), EDGE = new Int32Array(256);
const edged = (kind) => kind === OPEN || kind === CLOSE;
export function order(AI, i, end, last, base) {
  if (end - i > LINE.length) { const room = 2 * (end - i); line.at = new Int32Array(room); LINE = new Int32Array(room); LV = new Uint8Array(room); EDGE = new Int32Array(room); }
  let m = 0, level = base, out = 0;
  for (let q = i; q < end; q++) {
    const kind = AI[q * AW] & KIND; if (edged(kind)) continue;
    if (kind === TEXT || kind === ATOM) level = (AI[q * AW] >> LEVEL) & 3;
    LINE[m] = q; LV[m++] = q > last ? base : level;
  }
  for (let l = 2; l > 0; l--) for (let x = 0; x < m; x++) {
    if (LV[x] < l) continue;
    let y = x; while (y + 1 < m && LV[y + 1] >= l) y++;
    for (let a = x, b = y; a < b; a++, b--) { const q = LINE[a], v = LV[a]; LINE[a] = LINE[b]; LV[a] = LV[b]; LINE[b] = q; LV[b] = v; }
    x = y;
  }
  
  
  for (let q = i; q < end; q++) {
    const kind = AI[q * AW] & KIND; if (!edged(kind)) continue;
    const a = kind === OPEN ? q : Math.max(i - 1, AI[q * AW + 2]); let b = kind === CLOSE ? q : q + 1, low = m, high = -1, next = m;
    if (kind === OPEN) while (b < end && !((AI[b * AW] & KIND) === CLOSE && AI[b * AW + 2] === q)) b++;
    for (let x = 0; x < m; x++) { const z = LINE[x]; if (z > a && z < b) { if (x < low) low = x; high = x; } else if (z > b && (next === m || z < LINE[next])) next = x; }
    EDGE[q - i] = high < 0 ? next * 2 : kind === OPEN ? low * 2 : high * 2 + 1;
  }
  for (let x = 0; x <= m; x++) {
    if (m < end - i) for (let q = i; q < end; q++) if (edged(AI[q * AW] & KIND) && EDGE[q - i] === x * 2) line.at[out++] = q;
    if (x < m) line.at[out++] = LINE[x];
    if (m < end - i) for (let q = i; q < end; q++) if (edged(AI[q * AW] & KIND) && EDGE[q - i] === x * 2 + 1) line.at[out++] = q;
  }
}



const turnings = new Map();
export function turns(cp) { let to = turnings.get(cp); if (to === undefined) { const s = RLM + textOf(cp) + RLM; turnings.set(cp, (to = turned(cp) ? cp : joins(s, 0, s.length))); } return to; }
export function turned(cp) { const k = kindOf(cp < JOINED ? cp : textOf(cp).codePointAt(0)); return k === R || k === AL; }

;$run.rule=2;$module("boxes/bidi.mjs",$m,{});
