import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./asked.js";$run.rule=3;


import { own } from "./share.js";
let sent = null;
export function asked() {
  if (own.asks === null && sent !== own) { sent = own; $later("physics/asks.js", () => import("./asks.js")).then((m) => { own.asks = m; }); }
  return own.asks;
}

;$run.rule=2;$module("physics/asked.js",$m,{});
