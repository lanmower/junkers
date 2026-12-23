import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./position.js";$run.rule=3;





export const CELL = 8;   
export const value = { position: { space: "u32", x: ["i21", CELL], y: ["i21", CELL], z: ["i21", CELL] } };

export const SPACE = CELL * 2 ** value.position.y[0].slice(1);

;$run.rule=2;$module("position/position.js",$m,{});
