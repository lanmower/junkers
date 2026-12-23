import{havingAt as $havingAt,intersectingAt as $intersectingAt,module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./ground.js";$run.rule=3;const $s0=$site("motion/ground.js",19,0),$s1=$site("motion/ground.js",21,1),$s2=$site("motion/ground.js",25,2);

import { shaped } from "../lib/shaped.mjs";
import { shape, stirs, stillAt, nearSoles } from "./motion.js";




shape.looks = (t) => shaped.sdf?.looks(t);
const stirsAt = (t) => stillAt(t) || nearSoles === undefined || nearSoles(t);



let was = null, heard = 0;
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const S = shaped.sdf; if (S === null) return;
  const news = S.news;
  
  if (S !== was) { was = S; heard = news.n; for (const t of $havingAt($s0, "motion/body")) {let $g0=$run.rule=$runs($run.thing=t); S.looks(t); if (stirsAt(t)) stirs(t, true); };$run.rule=$r;$run.thing=$t; }
  if (heard === news.n) return "pace";
  if (news.n - heard > 64) { heard = news.n; for (const t of $havingAt($s1, "motion/body")) {let $g1=$run.rule=$runs($run.thing=t);if (stirsAt(t)) stirs(t, true);;};$run.rule=$r;$run.thing=$t; return; }
  for (; heard < news.n; heard++) {$run.rule=$r;
    const b = news.boxes, o = (heard % 64) * 8;
    const x0 = b[o + 1], y0 = b[o + 2], z0 = b[o + 3], x1 = b[o + 4], y1 = b[o + 5], z1 = b[o + 6], x = (x0 + x1) / 2, y = (y0 + y1) / 2, z = (z0 + z1) / 2;
    for (const t of $intersectingAt($s2, [b[o], x, y, z, x, y, z, Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2], "size", "motion/body")) {let $g2=$run.rule=$runs($run.thing=t);
      if (!stirsAt(t)) continue;
      const a = t.at, r = t.size.y;
      
      if (a.parent === null && (a.x < x0 - r || a.x > x1 + r || a.y < y0 - r || a.y > y1 + r || a.z < z0 - r || a.z > z1 + r || S.finer(b[o + 7], b[o], a.x, a.y, a.z, r))) continue;
      stirs(t, true);
    };$run.rule=$r;$run.thing=$t;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("motion/ground.js",$m,{});
