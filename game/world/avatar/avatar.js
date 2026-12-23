import{files}from"../../../spawn/device/device.mjs";import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./avatar.js";$run.rule=3;



import "./somebody.js";
$later("avatar/people.js", () => Promise.all([import("./people.js"), import("./fx.js"), import("./sheer.js"), import("./woven.js"), import("./wovencoat.js"), import("./lookcoat.js"), import("./sheercoat.js"), import("./headcoat.js"), import("./turning.js"), import("./eyearms.js"), import("./nextbody.js"), import("./nexthead.js"), import("./awaited.js")]).then((m) => m[0])); files.nears("avatar/people.js");

export const kept = { claims: (t, prop) => prop.startsWith("avatar/") && prop !== "avatar/mood" };

;$run.rule=2;$module("avatar/avatar.js",$m,{});
