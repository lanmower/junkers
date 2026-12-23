import{destroy,module as $module,time}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./ends.js";$run.rule=3;

export const schema = "time";
export function step(t, dt=$run.dt) { if (t.ends > 0 && time.now >= t.ends) destroy(t); }

;$run.rule=2;$module("lib/ends.js",$m,{"step":"each"});
