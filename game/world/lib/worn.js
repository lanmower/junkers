import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./worn.js";$run.rule=3;



import "../worn/worn.js";
export const schema = {
  by: "thing",
  on: ["head", "crown", "face", "nose", "mouth", "neck", "chest", "back", "belly", "hips", "leftHip", "rightHip", "tail", "leftShoulder", "rightShoulder", "leftArm", "rightArm", "leftForearm", "rightForearm", "leftHand", "rightHand", "leftLeg", "rightLeg", "leftShin", "rightShin", "leftFoot", "rightFoot", "leftGlove", "rightGlove", "bothHands"],
  rotation: "vec3f", size: "vec3f", laid: "vec3f", covers: "u8", grip: "vec3f",
};
export const requires = ["at", "rotation", "size", "bone", "passable", "worn/hold"];

;$run.rule=2;$module("lib/worn.js",$m,{});
