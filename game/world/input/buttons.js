import{addEventListener}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./buttons.js";$run.rule=3;

export const B = new Uint8Array(2);
for (const type of ["keydown", "keyup"]) addEventListener(type, (e) => { const bit = B[0] & (e.code === "BrowserBack" ? 8 : e.code === "BrowserForward" ? 16 : 0); if (bit === 0) return; B[1] = type === "keydown" ? B[1] | bit : B[1] & ~bit; }, true);
addEventListener("blur", () => { B[1] = 0; });

;$run.rule=2;$module("input/buttons.js",$m,{});
