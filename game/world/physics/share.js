import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./share.js";$run.rule=3;







import { answers } from "../lib/answers.mjs";
export const own = { gravity: [0, -9.8, 0], rest: { speed: 0.05, turn: 0.1, wait: 0.5, bounce: 1 }, contacts: [], turns: [], broken: [], shatters: [], pushes: { n: 0, old: 0, of: [], done: [], f: new Float64Array(96) }, rouse: null, speed: null, holds: null, set: null, land: { friction: 0.8 }, hit: answers("ray", { thing: null, scattered: false, distance: 0, x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, vx: 0, vy: 0, vz: 0 }), asks: null, asked: null, ground: null, solids: null, ray: null, clock: null, liquid: null, stirs: null, bands: null, wets: null, hands: null, led: null, came: null, homes: 0, went: 0, drives: [] };

;$run.rule=2;$module("physics/share.js",$m,{});
