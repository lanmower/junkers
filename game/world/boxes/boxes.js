import{canvas,document,files,parsed,parser}from"../../../spawn/device/device.mjs";import{goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./boxes.js";$run.rule=3;const $s0=$site("boxes/boxes.js",19,0),$s1=$site("boxes/boxes.js",19,1),$s2=$site("boxes/boxes.js",27,2);



export const away = (t) => t["children/out"] === true;
import * as F from "./faces.mjs";


let hand = null, frame = null, drew, laid;
const left = [], kids = [];
$run.rule=2;if (canvas.style) {
  
  const lands = $later("boxes/tool.js", () => Promise.all([import("./tool.js"), import("./undrawn.js"), import("./asks.js"), import("./line.js"), import("./began.js"), import("./hand.js"), import("../lib/scissor.js"), import("./frost.js"), import("./flat.js")]).then((m) => m[0])).then((m) => { hand = m.hand; frame = m.frame; return new Promise((ok) => { laid = ok; }); });
  if (canvas.heir) { canvas.heir(lands); files.nears("boxes/tool.js", -Infinity); }
  let bides = null, first = canvas.getContext && F.aheads && (() => {const $r=$run.rule,$t=$run.thing;try{
    const read = parser("style");
    F.faces.fetch = (p, to) => files.bytes(p, to);
    bides = [];
    try { for (const t of $havingAt($s0, "style")) {let $g0=$run.rule=$runs($run.thing=t);{$run.rule=2;F.aheads(bides, (parsed(t.style) ?? (/font/i.test(t.style) && read?.(t.style)))?.d, t.text);;$run.rule=$g0;};};$run.rule=$r;$run.thing=$t; $run.rule=2;if (!bides.length) {for (const t of $havingAt($s1, "text")) {$run.thing=t;if (t.text) F.aheads(bides, [[]], t.text);;};$run.thing=$t;};$run.rule=$r; } catch {$run.rule=$r;}
  }finally{$run.rule=$r;$run.thing=$t}});
  first?.();
  
  document.fonts.addEventListener("loadingdone", () => F.sees());
  let unread = true;
  const ear = on("frame", (now) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (unread) { unread = false; F.sees(); } return hand ? hand(now, ear?.late) : first?.((first = null)); }finally{$run.rule=$r;$run.thing=$t}});
  const lays = (now) => {const $r=$run.rule,$t=$run.thing;try{
    for (const t of $goneAt($s2, "children")) { const at = left.push(t, 0) - 1; kids.length = 0; for (const k of t.children) kids.push(k); left[at] = kids.length; for (const k of kids) left.push(k); }
    if (frame && bides?.length && bides.splice(0).some((f) => !f.here)) return;
    let is = 1;
    $run.rule=2;try { return (is = frame?.(left, now, ear?.news?.("boxes/tool.js"), ear, drew)); } finally { if (is) laid?.(); };$run.rule=$r;
  }finally{$run.rule=$r;$run.thing=$t}};
  
  if (canvas.getContext !== undefined) drew = on("draw", lays, "boxes/tool.js");
  else { let framed = false; on("draw", (now) => {const $r=$run.rule,$t=$run.thing;try{ framed = true; $run.rule=2;lays(now);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}); on("flush", () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (!framed) lays();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}); }
};$run.rule=3;

;$run.rule=2;$module("boxes/boxes.js",$m,{});
