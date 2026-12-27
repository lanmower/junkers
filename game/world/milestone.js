import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./milestone.js";$run.rule=3;export const job={milestone:true}
export const schema={name:'text',step:'u32',done:'bool',error:'text'}

;$run.rule=2;$module("milestone.js",$m,{"game":true});
