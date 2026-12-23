import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./limp.js";$run.rule=3;



export const schema = { since: "time", till: "time", up: "bool", first: "u32", seat: "u8", word: "u32", struck: "time", bone: "u16", kick: "vec3f", bone2: "u16", kick2: "vec3f", parts: "u32", fell: "u32", late: "f32" };
export const local = ["first", "seat", "word", "parts", "fell", "late"];


export const PARTS = 24, PARTROWS = 8, LANES = 32;

;$run.rule=2;$module("motion/limp.js",$m,{});
