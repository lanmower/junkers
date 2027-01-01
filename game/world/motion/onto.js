import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./onto.js";$run.rule=3;
import { counts } from "./motion.js";
import { bodies } from "../lib/bodies.mjs";


const rows = (p) => {
  if (counts.posed?.[2] > 0 && bodies.posed?.() === false) return 0;
  
  if (p.spared && !counts.onto) return +(counts.reaches === true && !p.ran);
  return (p.rows?.() ?? counts.said) || +!p.ran;
};

export function phase(label, shader, spared = false) {
  const pass = { label, shader, ahead: spared ? "wake" : true, spared, awake: "motionAwake", count: () => rows(pass) };
  return pass;
}

export const passes = [
  phase("body pose overlays walk", "motionWalkTouching"),
  phase("body pose overlays touching", "motionSaysTouching", true),
];
export const listed = [];
export const dispatch = (list) => list.map(({ shader }) =>
  `@compute @workgroup_size(1) fn ${shader}(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { ${shader}Body(w.x + w.y * ws.x); }`).join("\n");
export const shader = dispatch(passes);

;$run.rule=2;$module("motion/onto.js",$m,{});
