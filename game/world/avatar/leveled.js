import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./leveled.js";$run.rule=3;avatarLevel.wgsl=`fn avatarLevel(c: f32) -> f32 {
  return select(select(0.0, 0.607, ((c > 4.7) && (c < 4.85))), (-1.0), (c < 3.0));
}`;

export function avatarLevel(c) {
  return c < 3 ? -1 : c > 4.7 && c < 4.85 ? 0.607 : 0;
}

;$run.rule=2;$module("avatar/leveled.js",$m,{});
