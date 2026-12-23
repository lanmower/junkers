import{drop as $drop,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./regrow.js";$run.rule=3;export const schema='time'
export function step(t){if(time.now>=t.regrow){t.thorn=4;$drop(t, "regrow")}}

;$run.rule=2;$module("regrow.js",$m,{"step":"each","game":true});
