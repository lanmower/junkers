import{gpu,parts}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./firsts.js";$run.rule=3;



export function firstMade(firsts, t, property, comes) {
  const part = parts(t).find((p) => p.property === property), its = part?.mesh; if (typeof its !== "function") return false;
  
  const ask = {}, home = (n) => { if (firsts.get(t) !== ask) return; firsts.delete(t); comes(n, part); }; firsts.set(t, ask); gpu.mesh(its, t).then(home, home); return true;
}

;$run.rule=2;$module("avatar/firsts.js",$m,{});
