import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./solid.js";$run.rule=3;

import { person } from "./layers.js";
import { SAYS } from "./dressed.js";
import { read } from "./person.js";
export function solid(m, a, how) { const who = person(m, read(a.drawn, how), { body: how, home: a.home, head: a.head, lost: 0, flat: true }, 3), { d } = who; for (let o = 0; o < d.length; o += SAYS) m.vertex(d[o], d[o + 1], d[o + 2]); who.done(); }

;$run.rule=2;$module("avatar/solid.js",$m,{});
