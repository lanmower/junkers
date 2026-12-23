import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./species.js";$run.rule=3;
import { alsoLike, headLike } from "./words.js";

export const OWNEARS = { fox: ["fox ears", "pointed ears"], wolf: ["wolf ears", "pointed ears"], dog: ["dog ears", "floppy ears"], "big cat by name": ["round ears", "tiger ears"], "cat by name": ["cat ears", "pointed ears"], "deer by name": ["cow ears", "pointed ears"], "rabbit by name": ["rabbit ears"], "red panda by name": ["round ears", "cat ears"], "hyena by name": ["round ears", "bear ears"], "otter by name": ["round ears", "bear ears"], "raccoon by name": ["round ears", "cat ears"], "equine by name": ["pointed ears"], "elephant by name": ["round ears", "cow ears"], "squirrel by name": ["round ears", "pointed ears"], "rhino by name": ["cow ears", "round ears"], "hippo by name": ["round ears", "bear ears"], "lizard by name": [] };
export const SPECIES = Object.fromEntries(Object.keys(OWNEARS).map((w, i) => [w, i + 9]));

export const speciesOf = (raw, lacks, held) => { const w = headLike(raw, lacks, held); return w && Object.hasOwn(SPECIES, w) ? SPECIES[w] : -1; };
export const headWorn = (raw, lacks) => { const w = headLike(raw, lacks); return w && Object.hasOwn(SPECIES, w) ? null : w; };

function halfOf(raw, h) { const w = h.kinHalf instanceof Set ? headLike({ ...raw, head: { ...h, kinOf: h.kinHalf } }) : null; return w !== null && / by name$/.test(w) && Object.hasOwn(SPECIES, w) ? SPECIES[w] : -1; }

export function halvesOf(raw, lacks) { const a = speciesOf(raw, lacks), h = raw.head ?? {}, k = halfOf(raw, h), b = k >= 0 ? k : typeof h.half === "string" ? speciesOf({ head: { like: h.half } }, lacks,  headLike.held?.(raw) || undefined) : -1; return [a, b < 0 ? a : b, b < 0 || b === a ? 0 : Math.max(0.1, Math.min(0.6, typeof h.share === "number" ? h.share : 0.45))]; }

const RESTS = [0, 0.9, 1.1], rests = (a) => RESTS[a - SPECIES.fox] ?? 0;
export const restOf = (a, b, share) => (1 - share) * rests(a) + share * rests(b);

const RIMS = { [SPECIES["big cat by name"]]: [0.019, 0.03] };

export function netsOf(raw, lacks, made) { const o = [], h = made ? [-1] : halvesOf(raw, lacks); if (h[0] >= 0) o.push([headLike(raw, lacks), ...h, RIMS[h[0]]]); for (const a of raw.also ?? []) { const w = alsoLike(a); if (w && Object.hasOwn(SPECIES, w) && !o.some((q) => q[0] === w)) o.push([w, SPECIES[w], SPECIES[w], 0, RIMS[SPECIES[w]]]); } return o; }

;$run.rule=2;$module("avatar/species.js",$m,{});
