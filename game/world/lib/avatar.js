import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./avatar.js";$run.rule=3;







import "../avatar/avatar.js";
import { FACEROW } from "../avatar/person.js";







export const schema = { person: "text", wears: "text[]", named: "bool", double: "player", shown: "text", drawn: "text", headed: "text", bodied: "text", face: FACEROW, move: "f32[64]", lies: "f32", wet: "f32", sit: "vec3f", back: "vec2f", aft: "f32", legs: "vec2f", led: "bool", head: "u8", home: "bool", lost: "u8", cells: "u8", paint: "u8", ink: "u8", facts: "u32", factsHead: "u32", l0: "u32", l1: "u32", l2: "u32", grounded: "bool", sheltered: "bool" };
export const local = ["shown", "drawn", "headed", "bodied", "face", "move", "lies", "wet", "sit", "back", "aft", "legs", "led", "head", "home", "lost", "cells", "paint", "ink", "facts", "factsHead", "l0", "l1", "l2", "grounded", "sheltered"];
export const requires = ["avatar/art", "motion/body", "avatar/stead", "avatar/glimpse", "avatar/outline"];

;$run.rule=2;$module("lib/avatar.js",$m,{});
