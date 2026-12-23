import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pane.js";$run.rule=3;import { INK, LAID, FLAT } from "./ink.mjs";
import { LIST_WORDS, BOX_WORDS, INK_WORDS, GLYPH_WORDS, PIECE_WORDS } from "./form.mjs";




export const grown = {};


export const ROWS_MOST = 2 ** 27 / (PIECE_WORDS * 4);
export function store(words) { const b = new ArrayBuffer(words * 4); return { f: new Float32Array(b), u: new Uint32Array(b), i: new Int32Array(b), n: 0 }; }
const stands = (s, u) => {
  const was = s.u.buffer; u.set(s.u.subarray(0, u.length)); u.begins = s.u.length; s.u = u; s.f = new Float32Array(u.buffer); s.i = new Int32Array(u.buffer);
  if (s === INKS) buffers.boxesInks = u; else if (s === SLOTS) buffers.boxesSlots = u; else if (s === PIECES) { buffers.boxesPieces = u; setTimeout(() => was.transfer?.(0)); }
  for (const file in grown) grown[file](s);
};
export function room(s, words) {
  if (s === PIECES) words = Math.min(words, ROWS_MOST * PIECE_WORDS);
  if (s.u.length < words) stands(s, new Uint32Array(Math.max(words, Math.min(s.u.length * 2, s === PIECES ? ROWS_MOST * PIECE_WORDS : Infinity))));
}


export const shorter = (slots) => { const least = Math.max((4 * slots) / 3, 1024); let n = Math.floor(PIECES.u.length / PIECE_WORDS); while (n >> 1 >= least) n >>= 1; if (n * PIECE_WORDS < PIECES.u.length) stands(PIECES, new Uint32Array(n * PIECE_WORDS)); };
export const BOX = store(BOX_WORDS * 256), INKS = store(INK_WORDS * 64), GLYPH = store(GLYPH_WORDS * 1024), LIST = store(LIST_WORDS * 1024), PIECES = store(PIECE_WORDS * 1024), SLOTS = store(256);

export const SIZES = [[512, 64], [256, 64]], PICTURE = SIZES[1].slice(), SIDE = 8192, sheets = [new Uint8Array(SIZES[0][0] * SIZES[0][1]), new Uint8Array(0)];
export function sheeted(to) { const was = sheets[0]; sheets[0] = textures.boxesLetters.source = to; if (was !== to) setTimeout(() => was.buffer.transfer?.(0)); }

export const listed = ["BoxLaid", "boxes_lays", "boxes_laid", "boxes_light", "boxes_inks", "boxes_inks_flat", "boxes_inks_mid", "boxes_inks_cut", "boxes_shape", "boxes_shape_mid", "boxes_hued"];


export const buffers = { boxesInks: INKS.u, boxesPieces: PIECES.u, boxesSlots: SLOTS.u };

export const textures = { boxesLetters: { source: sheets[0], size: SIZES[0], format: "r8unorm" }, boxesPictures: { source: sheets[1], size: PICTURE, format: "rgba8unorm" } };






const fields = (less) => LAID.filter((f) => !less.includes(f.split(":")[0])), name = (f) => f.split(":")[0];

export const HELD = (...less) => fields(less).map((f) => (FLAT.includes(name(f)) ? "@interpolate(flat, either) " : "") + f).join(", ");
export const OUT = (...less) => `struct VertexOutput { at: vec3f, ${HELD(...less)} }`;
export const TAKES = (...less) => fields(less).map((f) => `c.${name(f)} = l.${name(f)};`).join(" ");
export const GIVES = (...less) => `var l: BoxLaid; ${fields(less).map((f) => `l.${name(f)} = c.${name(f)};`).join(" ")}`;

export const REACH = "1.0 / pixels(1.0, vec3f(0.0))";
export const shader = INK;

;$run.rule=2;$module("boxes/pane.js",$m,{});
