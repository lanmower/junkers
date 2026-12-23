import{module as $module,on,time}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./hits.js";$run.rule=3;

import { touch } from "../physics/heard.js";
import { plays, context, heardAt } from "./core.js";




const HARD = 3, SOFT = 0.05, AGAIN = 0.05;

const ring = [];
let at = 0;
function struck(t, c, now) {
  if (t == null || t.sound === undefined || !t.sound.hit || t.at === undefined) return;
  const p = t.physics?.piece, s = t.size, hard = (c.speed / HARD) * (p === undefined || s === undefined ? 1 : Math.sqrt(Math.min(1, (s.x * s.y * (s.z || 1)) / (p.from.x * p.from.y * (p.from.z || 1)))));
  if (hard < SOFT || !heardAt(t.sound.hit, hard, t.at.space, c.x, c.y, c.z)) return;
  for (const h of ring) if (h.of === t && now - h.hit < AGAIN && hard < 1.5 * h.g) return;
  plays((ring[at++ & 15] = { name: t.sound.hit, where: [t.at.space, c.x, c.y, c.z], g: hard, r: 1, loop: false, voice: null, id: 0, of: t, hit: now }));
}

touch.rings = (t) => t != null && t.sound !== undefined && !!t.sound.hit;

const heard = (c) => { if (context.state !== "running") return; const now = context.currentTime; struck(c.a, c, now); struck(c.b, c, now); };
touch.struck = heard;
{ const late = touch.late; touch.late = null; if (late != null) for (const c of late) if (time.now - c.when < late.keeps) heard(c); }
on("end", () => { touch.rings = null; touch.struck = null; touch.late = undefined; });

;$run.rule=2;$module("sound/hits.js",$m,{});
