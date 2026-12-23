import{WeakMap}from"../../../spawn/core/weak.mjs";import{files}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./packs.js";$run.rule=3;
import { saidOf } from "./pieces.js";
import { stored, lost } from "./made.js";
import { WORDS } from "./rows.js";
import { wordsOf, wordOf, PIECE } from "./words.js";

import * as worded from "./words.js";
import { inLocks } from "./locks.js";

export const TOLD = " told", rowTold = (w) => { const s = Object.hasOwn(WORDS, w) && WORDS[w].told; return s ? "cdn/lib." + s.slice(5) + ".bin" : undefined; }, askedAs = (P, w) => (rowTold(w) ? "p8/w/" + w + TOLD : tableOf(P, w)),  locked = (P, w) => w !== null && /^p8\/l\/| told$/.test(askedAs(P, w));

export function packAt(w) { if (w.endsWith(TOLD)) return rowTold(w.slice(0, -TOLD.length)); const r = Object.hasOwn(WORDS, w) && WORDS[w]; if (r.table) return r.table; const b = r.sum64 && atob(r.sum64 + "="); let hex = r.sum; if (b) { hex = ""; for (let i = 0; i < 32; i += 2) hex += (65536 + ((b.charCodeAt(i) << 8) | b.charCodeAt(i + 1))).toString(16).slice(1); } return hex ? "cdn/lib." + hex + ".bin" : undefined; }

export const lockAt = (w) => { const s = Object.hasOwn(WORDS, w) && WORDS[w].locks; return s ? "cdn/lib." + s.slice(5) + ".bin" : undefined; }, tableOf = (P, w) => (inLocks(P, w) ? "p8/l/" : "p8/w/") + w;
export const PACKS = new Proxy(WORDS, { get: (_, w) => packAt(w), getOwnPropertyDescriptor: (_, w) => { const value = packAt(w); return value && { value, writable: true, enumerable: true, configurable: true }; } });

const said = new Map();
export const factsOf = (w) => said.get(w);

export const storeSays = (w, W) => { if (!said.has(w)) { said.set(w, W); heard++; } };

export const lacks = (w) => factsOf(w) === null;

export function none(P) { const o = []; if ([...said.values()].includes(null)) for (const w of new Set([...wordsOf(P, P.raw ?? {}), ...wordsOf(P, P.raw ?? {}, (w) => PIECE.exec(w)?.[1] === "head" && lacks(w))])) if (PIECE.test(w) && lacks(w) && !P.both?.some((a) => a.like === w)) { const [, on, words] = /^piece-(?:plain)?([a-z]+)-(.+)$/.exec(w); const like = words.replaceAll("-", " "); o.push([wordOf(like) !== null ? "" : `like: "${like}" is no word of the library and no piece of the store (${on}): ` + (on === "hair" || on === "shoe" ? "they wear the library's own by their other words" : on === "head" ? "they keep their own head" : "it is left out"), worded.kindNo ? worded.kindNo(on) : 0]); } return o; }

export const holds = (P) => { const o = {}; if ([...said.values()].some((s) => s?.hold)) for (const w of wordsOf(P, P.raw ?? {}, lacks)) { const h = PIECE.test(w) && factsOf(w)?.hold; if (h) o[w] = h; } for (const a of P.both ?? []) if (a.like !== undefined && (lacks(a.like) || lost.has("p8/w/" + a.like))) o[a.like] = 0; return o; };

export const piecesOf = (P) => [...new Set([...wordsOf(P, P.raw ?? {}), ...wordsOf(P, P.raw ?? {}, lacks)])].filter((w) => PIECE.test(w)).sort();
export const factsSum = (P) => { let h = 0; for (const w of piecesOf(P)) { h ||= 2166136261; for (const c of w + " " + JSON.stringify(factsOf(w) ?? null) + "\n") h = Math.imul(h ^ c.codePointAt(0), 16777619); } return h >>> 0; };

let heard = 0; const both = new WeakMap();

export const factsOn = (P) => { let is = both.get(P); if (is?.[2] !== heard) { const all = factsSum(P); both.set(P, (is = all === 0 ? [0, 0, heard] : [all, factsSum({ ...P, wear: [], also: [], raw: { ...P.raw, wear: [], also: [] } }), heard])); } return is; };
export const told = (P, asks) => { let all = true; for (const w of piecesOf(P)) if (factsOf(w) === undefined && !lost.has("p8/w/" + w)) { all = false; asks?.(w); } return all; };

export const farAt = (w) => "cdn/" + w + ".bin";
export function farOf(w, failed) { return files.bytes(farAt(w), undefined, failed).catch(() => null).then((b) => { const buf = b?.length ? b.slice().buffer : new ArrayBuffer(8), s = saidOf(buf); said.set(w, s ? s.W : null); heard++; return buf; }); }
export const packed = (w, failed) => stored(packAt(w) ?? said.get(w)?.near, failed).then((b) => b.slice());
export const wordTables = (got, locks) => Object.fromEntries([...Object.keys(WORDS).filter((w) => WORDS[w].sum64 ?? WORDS[w].sum).map((w) => ["p8/w/" + w, (hands) => got(w, hands)]), ...Object.keys(WORDS).filter(lockAt).map((w) => ["p8/l/" + w, (hands) => locks("p8/l/" + w, lockAt(w), hands)]), ...Object.keys(WORDS).filter(rowTold).map((w) => ["p8/w/" + w + TOLD, (hands) => locks("p8/w/" + w + TOLD, rowTold(w), hands)])]);

;$run.rule=2;$module("avatar/packs.js",$m,{});
