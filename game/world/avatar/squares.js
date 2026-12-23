import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./squares.js";$run.rule=3;

import { SIDE, CELLS } from "./figure.js";
export const listed = ["figureAt"];
export const shader = `
var<storage, read> figureSquares: array<u32>;
fn figureAt(seat: u32, at: vec2f) -> u32 { let x = i32(floor(at.x)); let y = ${SIDE - 1} - i32(floor(at.y)); if (x < 0 || y < 0 || x >= ${SIDE} || y >= ${SIDE}) { return 0u; } return figureSquares[seat * ${CELLS}u + u32(y * ${SIDE} + x)]; }
`;

;$run.rule=2;$module("avatar/squares.js",$m,{});
