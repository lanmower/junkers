import{Audio,canvas}from"../../../spawn/device/device.mjs";import{havingAt as $havingAt,module as $module}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./source.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("sound/source.js",19,0);




import * as S from "./sound.js";
import * as EARS from "./eared.js";
import * as M from "./start.js";
export const schema = { name: "text", gain: "f32", rate: "f32", from: "time", front: "f32" };
export const starts = { gain: 1, rate: 1 };



const first = S.first ?? {};
S.eared?.(EARS);
let lead = null;
function begins(early) {const $r=$run.rule,$t=$run.thing;try{
  let most = 0, file = "";
  if (early) {for (const t of $havingAt($s0, "sound/source", "at")) {let $g0=$run.rule=$runs($run.thing=t);
    const s = t.sound.source, n = M.named(s.name);
    if (n.fn !== null || s.from > 0 || !/\.mp3$/.test(n.file) || M.MUSIC.test(n.file)) continue;
    const w = S.loud(t, n.group) * s.gain * n.gain * (M.GROUPS[n.group]?.gain ?? 1);
    if (w > most) { most = w; file = n.file; }
  };$run.rule=$r;$run.thing=$t;}
  if (most === 0) { first.hears = null; return; }
  const c = S.speaker(), audio = new Audio(file), src = c.createMediaElementSource(audio), gain = c.createGain(), ear = c.createAnalyser();
  audio.loop = true; gain.gain.value = 0; src.connect(gain).connect(c.destination); src.connect(ear); audio.play().catch(() => {});
  lead = { file, audio, src, gain, ear, level: Math.min(1, most), sum: 0, n: 0, dies: 0, heard: new Float32Array(2048) };
}finally{$run.rule=$r;$run.thing=$t}}
Object.assign(first, {
  hears(early) {const $r=$run.rule,$t=$run.thing;try{
    const f = lead;
    if (f === null) { $run.rule=2;if (!early || (S.listens() && canvas.drawn)) begins(early); return; }
    const c = f.gain.context;
    if (f.dies > 0) { if (c.currentTime > f.dies) { f.audio.pause(); f.src.disconnect(); f.gain.disconnect(); lead = null; first.hears = null; } return; }
    if (f.n === 12 || c.state !== "running" || f.audio.currentTime === 0) return;
    
    const h = f.heard; f.ear.getFloatTimeDomainData(h);
    if (h[0] === 0) return;
    let s = 0; for (let i = 0; i < 2048; i += 4) s += h[i] * h[i];
    f.sum += s / 512;
    f.gain.gain.setTargetAtTime(f.level * Math.min(10, S.BED / Math.sqrt(f.sum / $z(f.n += $adds(1)))), c.currentTime, 0.05);
    if (f.n === 12) f.src.disconnect(f.ear);
  }finally{$run.rule=$r;$run.thing=$t}},
  yields(file, seconds) {
    const f = lead; if (f === null || f.file !== file || f.dies > 0) return;
    const now = f.gain.context.currentTime;
    if (f.n < 12) f.src.disconnect(f.ear);
    f.gain.gain.cancelScheduledValues(now); f.gain.gain.setTargetAtTime(0, now, seconds / 4); f.dies = now + 2 * seconds;
  },
  leads: () => (lead === null || lead.dies > 0 ? null : lead),
});

;$run.rule=2;$module("sound/source.js",$m,{});
