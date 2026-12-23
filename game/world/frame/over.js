import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./over.js";$run.rule=3;
export const OVER = { color: { srcFactor: "one", dstFactor: "one-minus-src-alpha" }, alpha: { srcFactor: "one", dstFactor: "one-minus-src-alpha" } };

export const SHEER = { depthWriteEnabled: false, blend: OVER };

export const UNCAST = `fn castShadow(c: VertexOutput) -> bool { return false; }
fn waterDepths(c: VertexOutput) -> bool { return false; }`;

;$run.rule=2;$module("frame/over.js",$m,{});
