import{module as $module,on,time}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./once.js";$run.rule=3;
import { sound, kept } from "./sound.js";

let given = null, at = 0, clock = 0, own = false, hears = false;
function holds(h) { if (own) return (own = false); return given !== null && given.some((s) => s[1] === h.name) && (h.gone = true); }

let real = 0; const frames = () => {
  if (given === null) return;
  const now = time.now, had = performance.now() / 1000 - real; real += had; if (now < clock || now > clock + Math.min(0.5, 2 * had + 0.01)) { at = given.findIndex((s) => s[0] >= now); if (at < 0) at = given.length; } clock = now;
  for (; at < given.length && given[at][0] <= now; at++) { const [, name, gain, rate, group, front, where] = given[at]; own = true; sound(name, where || undefined, { gain, rate, front, group: group || undefined, loop: false }); }
};
function takes(words) { given = null; if (words?.length) { let s = ""; for (let k = 0; k < words.length; k += 4096) s += String.fromCharCode(...words.subarray(k, k + 4096)); given = JSON.parse(s); clock = Infinity; if (!hears) { hears = true; on("frame", frames); } } }
takes(kept.words); Object.assign(kept, { holds, takes });

;$run.rule=2;$module("sound/once.js",$m,{});
