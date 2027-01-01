import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./surfaces.js";$run.rule=3;import "./painted.js";
import { shortLine } from "../light/now.js";
export const listed = ["surfaceA", "surfaceB", "surfaceC", "surfaceD", "cameraLit"];


const WORDS = { A: [4, "rgba32uint"], B: [5, "r32uint"], C: [6, "rg32uint"], D: [8, "rgba32uint"] };
export const stored = (name) => Object.fromEntries(Object.entries(WORDS).map(([k, [, format]]) => [name + k, { format, size: 1 }]));
export const stores = (name, depth, pass) => Object.entries(WORDS).map(([k, [surfaces]]) => ({ ...pass, shader: "fragment", target: [...new Set([name + "A", name + k, depth])], surfaces }));
export const textures = stored("surface");



const materialLine = () => shortLine(true);
const PICTURE = { shader: "fragment", target: ["scene", "depth"] };
const LIGHT = { label: "light", ...PICTURE, shader: "lights", surfaces: true, drew: true };
export const passes = [
  ...stores("surface", "depth", { label: "surfaces", quicker: materialLine }),
  { ...LIGHT, quicker: shortLine },
  
  { ...LIGHT, label: "surface paint", shader: "paints", plainer: true, slower: Infinity },
  { label: "surfaces drawn", ...PICTURE, plainer: "lit", slower: materialLine },
  { label: "scene", ...PICTURE, plainer: "over", slower: shortLine },
  { ...LIGHT, plainer: "lit", slower: shortLine, quicker: materialLine },
];

export const shader = `fn lights(p: Pixel) -> vec4f { lightsAt_(p.px); return drew_(litAt_(p.px)); }
fn paints(p: Pixel) -> vec4f { return drew_(vec4f(storedPaint_(p.px), 1.0)); }
fn cameraLit(p: Pixel) -> vec4f { return litAt_(p.px); }`;

;$run.rule=2;$module("frame/surfaces.js",$m,{});
