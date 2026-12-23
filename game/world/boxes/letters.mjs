import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./letters.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { store, room } from "./styles.mjs";
import { GLYPH as GLYPH_STORE } from "./pane.js";
import { faces } from "./faces.mjs";



export const GLYPH_WORDS = 4, GX = 0, GY = 1, GL = 2, GB = 3;
export const GLYPH = GLYPH_STORE;
GLYPH.u.fill(0); GLYPH.n = 1;





export const SOFT = [];
export const LETTER_WORDS = 8, L_CP = 0, L_FACE = 1, L_PX = 2, L_CELL = 3, L_FAR = 7;
export const cells = { of: null, far: null };
export const cellOf = (id, k = 0) => { const o = id * LETTER_WORDS, c = o + L_CELL + k; if (LETTER.u[c] !== 0) return LETTER.u[c]; faces.pauses?.(); return (LETTER.u[c] = cells.of === null ? 1 : cells.of(LETTER.u[o + L_FACE], LETTER.f[o + L_PX], LETTER.u[o + L_CP], k, LETTER.u[o + L_FAR])); };
export function uncells(of = null) { for (let id = 1; id < LETTER.n; id++) if (of === null || of.has(LETTER.u[id * LETTER_WORDS + L_FACE])) LETTER.u.fill(0, id * LETTER_WORDS + L_CELL, id * LETTER_WORDS + L_CELL + 4); }
export const LETTER = store(LETTER_WORDS * 256);
LETTER.n = 1;

LETTER.cuts = [null]; LETTER.cutAt = new Map();


const heads = new Int32Array(32);
const classOf = (n) => (n <= 4 ? 2 : 32 - Math.clz32(n - 1));


export let RUN = 0, used = 0;
export function runs(n) {
  const k = classOf(n); let r = heads[k];
  RUN = 1 << k; used += RUN;
  if (r !== 0) { heads[k] = GLYPH.i[r * GLYPH_WORDS]; GLYPH.u[r * GLYPH_WORDS] = 0; return r; }
  r = GLYPH.n; GLYPH.n = r + RUN; room(GLYPH, GLYPH.n * GLYPH_WORDS);
  return r;
}

export function frees(r, held, n) {
  if (r === 0 || held === 0) return;
  used -= held;
  const U = GLYPH.u, k = classOf(held);
  for (let i = 0; i < n; i++) U[(r + i) * GLYPH_WORDS + GB] = 0;
  GLYPH.i[r * GLYPH_WORDS] = heads[k]; heads[k] = r;
}

export function cut(face, px, far = 0) {
  const k = face * 4194304 + Math.round(px * 64) + far * 2 ** 45; let c = LETTER.cutAt.get(k);
  if (c !== undefined) return c;
  c = LETTER.cuts.length; LETTER.cuts.push({ face, px, far, ascii: new Uint32Array(128), more: new Map() }); LETTER.cutAt.set(k, c);
  return c;
}

export const asciiOf = (c) => LETTER.cuts[c].ascii;

export function letter(c, cp) {
  const k = LETTER.cuts[c]; let id = cp < 128 ? k.ascii[cp] : k.more.get(cp);
  if (id !== 0 && id !== undefined) return id;
  id = ($z(LETTER.n += $adds(1)) - 1); room(LETTER, LETTER.n * LETTER_WORDS);
  const o = id * LETTER_WORDS; LETTER.u[o + L_CP] = cp; LETTER.u[o + L_FACE] = k.face; LETTER.f[o + L_PX] = k.px; LETTER.u[o + L_FAR] = k.far;
  if (cp < 128) k.ascii[cp] = id; else k.more.set(cp, id);
  return id;
}

;$run.rule=2;$module("boxes/letters.mjs",$m,{});
