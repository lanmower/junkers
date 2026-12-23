import{files}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./homes.js";$run.rule=3;
import { bodiesOf, formsOf } from "./built.js";
import { wordsOf } from "./words.js";
import { netsOf } from "./species.js";
import { wordTables, packAt, packed, farOf, lacks, factsOf, askedAs, TOLD } from "./packs.js";
import { tables as made, theirs, asked, settled, sent } from "./made.js";
import { beardTables } from "./beards.js";
import { worn } from "./wears.js";
import { BASE, BODIES, BODY, CLOTH, FACES, RELIEFS, plainly } from "./bins.js";
export { BASE } from "./bins.js";
export const homes = new Set(), came = [];

let asks = null; export const bodied = () => (asks ??= Promise.all([BODY, FACES, CLOTH].map((at) => files.bytes(at).catch(() => {}))));


function beard(P, heads) { const made = heads && worn(P, lacks) !== null, nets = netsOf(P.raw ?? {}, lacks, made); return [...beardTables(P, made), ...(nets.length ? ["avatar/head"] : []), ...new Set(nets.flatMap(([, a, b]) => ["avatar/face/" + (a + 1), "avatar/face/" + (b + 1)]))]; }

const homeOf = (name, w) => (name.startsWith("p8/l/") || name.endsWith(TOLD) ? name : w);
export function homed(P, heads = true, all = false) { return homes.has(BODY) && homes.has(FACES) && homes.has(CLOTH) && wordsOf(P, P.raw ?? {}, lacks).every((w) => homes.has(homeOf(askedAs(P, w), w)) && !(all && (!!factsOf(w)?.near && !nears.has(w) && !fell.has(w)))) && bodiesOf(P).every(([n]) => homes.has(BODIES[n - 1])) && !(all && formsOf(P).some(([n]) => !homes.has(RELIEFS[n]))) && beard(P, heads).every(settled); }

export function words(P, heads = true) { const W = wordsOf(P, P.raw ?? {}, lacks); return W.map((w) => askedAs(P, w)).concat(W.filter((w) => factsOf(w)?.near).map((w) => "p8/n/" + w), formsOf(P).map(([n]) => "p8/n/" + n), bodiesOf(P).map(([n]) => "p8/b/" + n), beard(P, heads)); }

const tells = (w, name) => { homes.add(w); came.push(name); };

export const home = (name, w, asks) => asked(name, asks, () => tells(w, name));

export const nears = new Set();
const fell = new Set(); function near(w) { return new Promise((ok) => { const no = () => { fell.add(w); came.push("p8/w/" + w); ok(new ArrayBuffer(8)); }; packed(w, no).then((p) => { nears.add(w); came.push("p8/w/" + w); ok(p.buffer); }, no); }); }

const own = { ...Object.fromEntries(BODIES.map((at, i) => ["p8/b/" + (i + 1), (hands) => home("p8/b/" + (i + 1), at, (failed) => sent(hands, at, failed))])), ...Object.fromEntries(Object.entries(RELIEFS).map(([n, at]) => ["p8/n/" + n, (hands) => home("p8/n/" + n, at, (failed) => sent(hands, at, failed))])), ...Object.fromEntries([BODY, FACES, CLOTH].map((at, k) => [BASE[k], (hands) => asked(BASE[k], (failed) => sent(hands, at, failed), () => tells(at, ""))])), ...wordTables((w, hands) => home("p8/w/" + w, w, (failed) => sent(hands, packAt(w), failed)), (k, at, hands) => home(k, k, (failed) => sent(hands, at, failed))) };

theirs.of = (k) => (own[k] ??= k.startsWith("p8/w/piece-") ? () => home(k, k.slice(5), (failed) => farOf(k.slice(5), failed)) : k.startsWith("p8/n/piece-") ? () => near(k.slice(5)) : undefined);
export const tables = new Proxy(own, { get: (t, k) => (typeof k === "string" ? (t[(k = plainly(k))] ??= made[k]) : t[k]) });

;$run.rule=2;$module("avatar/homes.js",$m,{});
