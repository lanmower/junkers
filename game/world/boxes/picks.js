import{addEventListener,navigator}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./picks.js";$run.rule=3;
export function copies(said) {
  addEventListener("keydown", (e) => {
    const words = !e.repeat && (e.ctrlKey || e.metaKey) && !e.altKey && e.code === "KeyC" ? said() : "";
    if (words !== "") navigator.clipboard.writeText(words).catch(() => {});
  });
}

;$run.rule=2;$module("boxes/picks.js",$m,{});
