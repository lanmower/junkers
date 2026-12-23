import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./body.js";$run.rule=3;













export const schema = {
  shape: ["mesh", "box", "ball", "capsule"], fixed: "bool", kinematic: "bool", asleep: "bool", upright: "bool", afloat: "bool", layer: { is: "u8", max: 31 },
  mask: "u32", mass: { is: "f32", min: 0 }, force: { is: "f32", min: 0 }, friction: { is: "f32", min: 0 }, restitution: { is: "f32", min: 0 },
  linearDamping: { is: "f32", min: 0 }, angularDamping: { is: "f32", min: 0 }, toughness: { is: "f32", min: 0 }, rolling: { is: "f32", min: 0 }, parts: { is: "u8", min: 1 }, surfaceVelocity: "vec3f", id: "u32",
};


export const starts = { mask: 4294967295, friction: 0.6, angularDamping: 0.05, rolling: 0.1, parts: 96 };

export const local = ["id"];


export const requires = ["physics/awake"];

;$run.rule=2;$module("physics/body.js",$m,{});
