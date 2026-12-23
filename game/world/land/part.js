import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./part.js";$run.rule=3;


import "../frame/words.js";
import * as GROUND from "./ground.js";
import { landCube } from "./land.js";
import { voxels, carried, lands, lied, sideOf, surfacesOf } from "./said.js";
import { LAND } from "./words.js";
import { MATTERS } from "../matter/matter.js";
import { sentence } from "../lib/sentence.mjs";
const NAMES = Object.keys(surfacesOf());
if (voxels() && typeof GROUND.top !== "function") throw sentence("land-top", new Error("land: a land of voxel in land/ground.js says its top(x, z), a y no cube of that column is at or over"));
if (voxels() && typeof GROUND.land === "function") throw sentence("land-two", new Error("land: land/ground.js exports land and voxel, and a land is said by one of them"));

const told = (name, words) => void Promise.reject(sentence(name, new Error(words)));
if (!lands() && GROUND.none !== true) told("land-said", "land: land/ground.js exports neither land(x, y, z, column, cell, space) nor voxel(x, y, z, column, up, space), so this world has no land: lib/land draws none of it and the hand's brush finds none to shape");
const KINDS = { relief: ["number", "a number"], props: ["function", "a function of m, lod, chunk"], dye: ["object", "a color as light, [r, g, b]"], across: ["object", "meters by a name of surfaces"], farAcross: ["object", "meters by a name of surfaces"] };
for (const word in KINDS) if (GROUND[word] !== undefined && typeof GROUND[word] !== KINDS[word][0]) told("land-word", `land: ${word} of land/ground.js is ${KINDS[word][1]}, and a function or a number of yours takes another name`);
for (const name in GROUND.matter) if (!MATTERS.includes(GROUND.matter[name]) || !NAMES.includes(name)) told("land-matter", `land: matter.${name} of land/ground.js is what a surface is made of, a name of lib/matter (${MATTERS.join(", ")}), by a name of surfaces (${NAMES.join(", ")})`);
for (const word of ["across", "farAcross"]) for (const name in GROUND[word]) if (!(GROUND[word][name] > 0) || !NAMES.includes(name)) told("land-word", `land: ${word}.${name} of land/ground.js is the meters a surface's picture lies across${word === "across" ? "" : " far off"}, by a name of surfaces (${NAMES.join(", ")})`);
export const listed = [];

export const surfaces = Object.fromEntries(Object.values(surfacesOf()).map((set, k) => ["landWorn_" + k, set]));
export const ground_chunkSize = sideOf(), ground_lodBias = GROUND.lodBias, ground_attributes = { normal: "snorm8x4", made: "uint8x4", ...(lied() === 0 ? {} : { lies: lied() === 1 ? "uint16" : `uint16x${lied()}` }) }, ground_pipeline = GROUND.pipeline, ground_pointerEvents = GROUND.pointerEvents, ground_shader = GROUND.shader ?? "";

export function ground_mesh(m, lod, chunk) {
  if (!lands()) return;
  if (typeof GROUND.dye === "object") m.dye(GROUND.dye[0], GROUND.dye[1], GROUND.dye[2]);
  
  if (lod > 4 && chunk.size === sideOf() && m.own) { m.own(); lod = 1; }
  landCube(m, lod, chunk);
  if (typeof GROUND.props === "function") GROUND.props(m, lod || 1, chunk);
}

export const shader = `
struct VertexOutput { at: vec3f, normal: vec3f, hollow: f32, share: vec2f, made: vec3f${carried() ? [0, 1, 2].slice(0, Math.ceil(NAMES.length / 4)).map((k) => `, lies${k}: vec4f`).join("") : ""} }
fn vertex(v: VertexInput) -> VertexOutput { var c = landVertex(v); c.at = toWorld(v.at); return c; }
fn overlay(c: VertexOutput) -> vec4f { discard; }
${NAMES.length === 0 ? `fn fragment(c: VertexOutput) -> vec4f { let n = normalize(c.normal); let grown = geometryGrows(c.at, n); return vec4f(lit_(grown.rgb + tint(c.thing) * grown.a, c.at, geometryLeans(n, c.at)), 1.0); }` : `fn fragment(c: VertexOutput) -> vec4f { let s = ground(c, 0, 4.0); return vec4f(lit_(s.color, c.at, s.normal), 1.0); }`}
`;

;$run.rule=2;$module("land/part.js",$m,{});
