import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flats.js";$run.rule=3;
import { buffers, FLAT_SAMPLES } from "./light.js";
export const listed = [];
export const passes = [{ label: "flat shadows", shader: "flatShades", count: FLAT_SAMPLES, times: () => buffers.lightNow[3], awake: "flatWoke" }];
export const shader = `
var<storage, read_write> flatDepth: array<f32, ${FLAT_SAMPLES}>;
@compute @workgroup_size(64) fn flatShades(@builtin(global_invocation_id) id: vec3u) {
  flatDepth[id.x] = flatRow(i32(id.x));
}`;

;$run.rule=2;$module("light/flats.js",$m,{});
