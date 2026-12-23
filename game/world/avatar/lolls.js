import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lolls.js";$run.rule=3;avatarLolls.wgsl=`fn avatarLolls(own: f32, bears: f32, she: f32, he: f32) -> vec4f {
  let a: f32 = ((6.2832 * own) + (2.5 * bears));
  let all_: f32 = (((0.02 + (0.05 * sin((2.0 * a)))) + (0.02 * he)) - (0.02 * she));
  return vec4f((0.015 + (0.015 * cos((3.0 * a)))), (((0.5 * all_) - 0.03) + (0.04 * sin(((3.0 * a) + 1.0)))), all_, ((all_ + 0.02) + (0.04 * sin(((5.0 * a) + 2.0)))));
}`;


export const BENDS = [-0.1, 0.05, -0.15], BESIDE = [[-0.083, 0.099, 0.314], [-0.128, -0.144, 0.1], [-0.073, 0.022, 0.237], [-0.148, 0.066, 0.293], [-0.155, -0.315, -0.022], [0.031, 0.275, 0.293]];


export function avatarLolls(own, bears, she, he) {
  const a = 6.2832 * own + 2.5 * bears, all = 0.02 + 0.05 * Math.sin(2 * a) + 0.02 * he - 0.02 * she;
  return [0.015 + 0.015 * Math.cos(3 * a), 0.5 * all - 0.03 + 0.04 * Math.sin(3 * a + 1), all, all + 0.02 + 0.04 * Math.sin(5 * a + 2)];
}

;$run.rule=2;$module("avatar/lolls.js",$m,{});
