import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./feels.js";$run.rule=3;

export const schema = { row: "u32" };
export const local = true;


export const ROWS = 10, AT = { own: 4, ahead: 5, up: 6, eye: 7, sought: 8, says: 9 };
export const held = { most: 0 };
export const buffers = { avatarFaces: () => 16 * ROWS * (held.most + 1) };
export const listed = ["avatarFaces", "avatarFacesAt"];
export const shader = `
// (a shadow's depth has a face at rest: who stands still casts a still one)
fn avatarFacesAt(k: Thing) -> u32 { return select(${ROWS}u * u32(avatar_feels_row(k)), 0u, isDepth_); }
var<storage, read> avatarFaces: array<vec4f>;
`;

;$run.rule=2;$module("avatar/feels.js",$m,{});
