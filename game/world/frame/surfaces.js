import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./surfaces.js";$run.rule=3;


import "./painted.js";
import { bare } from "./calm.js";
import { shortLine } from "../light/now.js";
export const listed = ["surfaceA", "surfaceB", "surfaceC", "surfaceD", "cameraLit"];

const WORDS = { A: [4, "rgba32uint"], B: [5, "r32uint"], C: [6, "rg32uint"], D: [8, "rgba32uint"] };
export const stored = (name) => Object.fromEntries(Object.entries(WORDS).map(([k, [, format]]) => [name + k, { format, size: 1 }]));
export const stores = (name, depth, pass) => Object.entries(WORDS).map(([k, [surfaces]]) => ({ ...pass, shader: "fragment", target: [...new Set([name + "A", name + k, depth])], surfaces }));
export const textures = stored("surface");





const LINE = shortLine, PICTURE = { shader: "fragment", target: ["scene", "depth"] };
export const passes = [
  ...stores("surface", "depth", { label: "surfaces", quicker: LINE }),
  { label: "light", ...PICTURE, shader: "lights", surfaces: true, drew: true, quicker: LINE },
  { label: "surfaces drawn", ...PICTURE, plainer: true, slower: bare },
  { label: "scene", ...PICTURE, plainer: "over", slower: LINE },
];

export const shader = `fn lights(p: Pixel) -> vec4f { lightsAt_(p.px); return drew_(litAt_(p.px)); }
fn cameraLit(p: Pixel) -> vec4f { return litAt_(p.px); }`;

;$run.rule=2;$module("frame/surfaces.js",$m,{});
