import{files}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./made.js";$run.rule=3;

import { FACE, FIRST, PARTS, plainly } from "./bins.js";
export { FIRST } from "./bins.js";

export const stored = (at, failed) => files.bytes(at, undefined, failed).then((b) => (b?.length ? b : Promise.reject(new Error(`lib/avatar: ${at} did not come`))));

export const sent = (hands, at, failed) => (hands ? hands(at, failed) : stored(at, failed).then((b) => b.slice().buffer)).then((b) => b ?? Promise.reject(new Error(`lib/avatar: ${at} did not come`)));

export function celled(sheet, pen, w, h) {
  let cols = 0, cap = 0; const at = (n) => [(n % cols) * w, Math.floor(n / cols) * h];
  const room = (n) => { if (!n || (n <= cap && 4 * n > cap)) return; const need = n <= 1 ? 1 : n <= 4 ? 4 : 1 << (32 - Math.clz32(n - 1)); if (need === cap) return; const c = Math.min(8, need), r = need / c, was = cap ? sheet.transferToImageBitmap() : null; cols = c; cap = need; sheet.width = c * w; sheet.height = r * h; if (was) { pen.drawImage(was, 0, 0); was.close(); } };
  return { at, room };
}


export const arrived = [];

export const known = new Map();

export const faceSaid = { of: null };

export const lost = new Set();

export function asked(name, asks, tells) { const no = () => { if (!lost.has(name)) { lost.add(name); tells(); } }; return asks(no).then((b) => { lost.delete(name); tells(); return b; }, (e) => { no(); throw e; }); }
const homes = new Set(), late = (name, at, also) => [name, (hands) => asked(name, (failed) => Promise.all([sent(hands, at, failed), also?.()]).then(([b]) => (homes.add(name), b)), () => arrived.push(name))];
const all = Object.fromEntries(Object.entries(PARTS).map(([name, at]) => late(name, at)));

const lays = (n, at, drawn) => { const [name, f] = late("avatar/face/" + (n + 1), at, drawn); all[name] = f; };
export const painted = (list) => list.forEach((h, i) => lays(FIRST + i, h.table, h.drawn)), faces = (list, from) => list.forEach((at, i) => lays(from + i, at));
faces(FACE, 0);

export const theirs = { of: null };
export const tables = new Proxy(all, { get: (t, k) => (typeof k === "string" ? t[(k = plainly(k))] ?? theirs.of?.(k) : t[k]) });
function heads(is, g, fa, fb) { return (g < 0 || is("avatar/glasses/" + (g + 1))) && (fa >= FIRST || is("avatar/head")) && (fa < 0 || is("avatar/face/" + (fa + 1))) && (fb < 0 || is("avatar/face/" + (fb + 1))); } const home = (name) => homes.has(name);
export const settled = (name) => homes.has(name) || lost.has(name), tableHome = (g, fa, fb) => (heads(home, g, fa, fb) ? 65 : lost.size !== 0 && heads(settled, g, fa, fb) ? 64 : 0);

;$run.rule=2;$module("avatar/made.js",$m,{});
