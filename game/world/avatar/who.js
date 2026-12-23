import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./who.js";$run.rule=3;import { wet } from "./guard.js";
import { glimpse } from "./glimpse.js";
import { thrown } from "./thrown.js";
export { numbered } from "./throws.js";

export const whose = (t) => t.player ?? (t.avatar.double || undefined);


const MAY = Symbol.for("phoenix:swims");
export const dry = (t, texts, stands = false) => { const who = whose(t), site = texts[0] === "", may = who?.[MAY]; if (!who || may === true || !texts.some((s, i) => typeof s === "string" && wet(s, !site || i !== 1))) return false; return stands && may === undefined && who.guest !== null ? null : site ? "put" : true; };

const rooted = (n) => (n < 0 ? n : [16, 8, 0].reduce((all, at) => { const b = ((n >> at) & 255) / 255; return all + (Math.round(255 * Math.sqrt(b * (b * (b * 0.305306011 + 0.682171111) + 0.012522878))) << at); }, 0));

const rolled = (who) => who && thrown(who);
export const glimpsed = (t, text, broad) => { const { tones, long, wide, tall } = glimpse(text ?? rolled(whose(t)), broad); t["avatar/glimpse"] = { n: [...tones.map(rooted), ...long, wide, tall] }; t["avatar/outline"] = { n: Array(93).fill(0) }; };

;$run.rule=2;$module("avatar/who.js",$m,{});
