import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./teeth.js";$run.rule=3;

export const TEETH = { fangs: [[13.5, 11, 2.9]], "sharp teeth": [[3.4, 5.4, 2.5], [9.2, 5, 2.4], [14.6, 7, 2.5]], teeth: [[3.6, 6, 3.3], [10, 5.4, 3], [15.8, 4.6, 2.7]], "buck teeth": [[3.9, 9, 3.8]] };
export function toothed(by, g, things) { if (Object.hasOwn(TEETH, g.kind)) for (const a of things) by.set(a, { kind: g.kind, size: g.size }); return things; }

export const lipped = (P, W) => W !== null;

;$run.rule=2;$module("avatar/teeth.js",$m,{});
