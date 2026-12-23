import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sleeves.js";$run.rule=3;


import { WIDES } from "../avatar/soft.js";

const OVER = 0.5, EVEN = 0.05, OUT = 0.26;
export const sleeved = (kept) => `
// (a ring's place and turn: side: 0 their left arm. arms: how thick the upper arm and the forearm are, girth: half as wide as their trunk, said: avatar.move 33 (motion.js): 64 where another sleeve is in it, 128 where a cloak is over it)
fn hangSleeve(side: u32, n0: u32, soft: u32, dt: f32, had0: bool, on: bool, fine: f32, kick: vec3f, wind: vec3f, arms: vec2f, girth: f32, said: f32) {
  let over = u32(said); let lined = (over & 64u) != 0u; let cloaked = (over & 128u) != 0u; let hung = select(0.05, 0.6, cloaked);
  let S = hangS; let b = 6u + 3u * side; let s0 = hangRest(b); let w0 = hangRest(b + 2u); let line0 = normalize(w0 - s0); let elbow = dot(hangRest(b + 1u) - s0, line0); let wrist = dot(w0 - s0, line0);
  let Qu = hangTurn(b); let Qf = motionNear(Qu, hangTurn(b + 1u)); let Qh = motionNear(Qf, hangTurn(b + 2u)); let chest = hangTurn(3u); let ahead = motionTurns(chest, vec3f(0.0, 0.0, -1.0)); let right = motionTurns(chest, vec3f(1.0, 0.0, 0.0));
  let low = hangAt(1u); let axis = motionWay(hangAt(4u) - low, hangUp); let tall = dot(hangPut(b, s0) - low, axis); let other = 9u - 3u * side; let e2 = hangAt(other + 1u); let h2 = hangAt(other + 2u); let t2 = h2 + (h2 - e2) * 0.35;
  // (how far up it points: it slides down by a part of where it is, and lies in folds about the elbow; on another sleeve it hardly slides)
  let raised = clamp(dot(motionTurns(Qf, line0), hangUp), 0.0, 1.0); let slid = select(0.3, 0.03, lined) * raised * sqrt(raised); var late = vec3f(0.0);
  for (var j = 0u; j < ${WIDES[1]}u; j++) {
    let n = n0 + j; let r = hangRest(n); let a0 = dot(r - s0, line0); let on0 = s0 + line0 * a0; let deep0 = r - on0; let h = length(deep0); let a = a0 * (1.0 - slid * smoothstep(0.16 * S, 0.46 * S, a0)); let at0 = s0 + line0 * a; let down = f32(j + 1u) / ${WIDES[1]}.0;
    let past = smoothstep(elbow - 0.03 * S, elbow + 0.03 * S, a); let hand = select(0.6, 1.0, lined) * smoothstep(wrist - 0.01 * S, wrist + 0.05 * S, a); let Qa = normalize(mix(mix(Qu, Qf, past), Qh, hand)); let on1 = mix(mix(hangPut(b, at0), hangPut(b + 1u, at0), past), hangPut(b + 2u, at0), hand);
    let way = normalize(motionTurns(Qa, line0)); let made = motionTurns(Qa, deep0 / h);
    // (its deep side turns round the arm to where it would fall, wholly where the arm is far from plumb; less near the shoulder, where it is sewn on; and hangs down along an arm that does, the more under a cloak, and hardly where another sleeve is in it, on which its near side would close)
    let plumb = dot(way, hangUp); let falls = -hangUp + way * plumb; let off = length(falls); let turns = smoothstep(0.1, 0.55, off) * mix(0.4, 1.0, smoothstep(0.2, 0.6, down)); let lies = select(smoothstep(0.45, 0.85, off), turns, cloaked);
    // (near the shoulder, where it is sewn, it leans back the less: as far as the rings under it, it fell past the cloth it hangs from. room: how near the arm a ring may lie along it and still go round it, or round the sleeve in it)
    let room = clamp((arms.y + select(0.012, 0.036, lined) * S) / (${EVEN} * S + 0.55 * max(h - ${EVEN} * S, 0.0)), 0.3, 0.9); let side9 = motionTurns(motionAbout(way, turns * atan2(dot(cross(made, falls), way), dot(made, falls) + 1.0e-5)), made); let leans = motionWay(side9 + way * select(-plumb * hung, -min(plumb / max(sqrt(1.0 - plumb * plumb), 0.3) * (turns + (1.0 - turns) * raised), sqrt(1.0 / (room * room) - 1.0)) * mix(0.1, 1.0, smoothstep(0.25, 0.8, down)), plumb > 0.0), side9);
    // (and, where the arm is well out from plumb, lets itself down on it: what stood over the arm lies on it; beside one that hangs it stands all round as it is cut, a bell; where another long sleeve is in it, on that; and no further than the side over the arm goes round it as the ring leans)
    let deep = max(h - ${EVEN} * S, 0.0); let gap = min(select(${OVER}, ${OVER / 3}, lined) * deep * lies, max((${EVEN} * S + ${OVER} * deep) * dot(leans, side9) - arms.y - 0.012 * S, 0.0)); var c = on1 + side9 * gap;
    // (a cloak lies on the arm that hangs beside them: what stands out over that arm and behind it goes to its other sides, as far as the arm is still in it)
    if (cloaked) { let outer = cross(line0, deep0 / h); c -= (motionTurns(Qa, outer * sign(outer.y)) * clamp(${EVEN - 0.02} * S + ${OUT} * deep - arms.y, 0.0, 0.4 * deep) + made * (0.5 * deep)) * smoothstep(0.5, 0.9, -plumb); }
    let home = c + leans * h + late; var x = home;
    if (on) {
      let st = ${kept("n")}; let s1 = motionSaid[st]; let s2 = motionSaid[st + 1u]; let had = had0 && s1.w > 0.5 && abs(camera.time - s2.w) < 0.3 && hangReal(s1.xyz) && hangReal(s2.xyz); let most = 0.7 * h;
      var o = vec3f(0.0); var v = vec3f(0.0); if (had) { o = hangIn(s1.xyz) - home; v = hangIn(s2.xyz - kick * (0.6 * down)); } if (!(length(o) < 3.0 * S)) { o = vec3f(0.0); v = vec3f(0.0); }
      let air = v + wind * 0.5; v -= air * (1.0 - 1.0 / (1.0 + 1.2 * length(air) * dt));
      let moved = swung(o, v, swungAt(o, v, sqrt(14.7 / (h + gap)), most), 0.35, dt); v = moved[1]; x = home + moved[0] * min(1.0, 1.6 * most / max(length(moved[0]), 1.0e-6));
      x = c + motionWay(x - c, leans) * h; let free = x;
      // (OUT OF THE TRUNK: as deep as 0.62 of how wide it is)
      { let rem = x - low; let high = dot(rem, axis); let p = vec2f(dot(rem, right) / girth, dot(rem, ahead) / (0.62 * girth)); let l = length(p); if (l < 1.0 && high > -0.1 * S && high < tall) { let out = p * (1.0 / max(l, 0.1) - 1.0); x += right * (out.x * girth) + ahead * (out.y * 0.62 * girth); } }
      // (PAST THE OTHER FOREARM, before it or behind it as its own arm is, from the arm down to its deep side)
      { let g = t2 - e2; let gg = max(dot(g, g), 1.0e-4); let thick = arms.y + 0.02 * S; for (var e = 1u; e < 3u; e++) { let p = mix(c, x, f32(e) * 0.5); let f = clamp(dot(p - e2, g) / gg, 0.0, 1.0); let d = p - e2 - g * f; let l = length(d); if (l < thick) { let own = dot(c - e2 - g * clamp(dot(c - e2, g) / gg, 0.0, 1.0), ahead); let to = ahead * select(-1.0, 1.0, own > 0.0); x += to * ((thick - dot(d, to)) * f32(3u - e)); } } }
      x = c + motionWay(x - c, leans) * h;
      { let n9 = x - free; let l = length(n9); if (l > 1.0e-4) { v -= n9 * (min(dot(v, n9), 0.0) / (l * l)); } let d = motionWay(x - c, leans); v -= d * dot(v, d); }
      let fast = length(v); if (fast > 14.0) { v *= 14.0 / fast; } if (!had) { v = vec3f(0.0); }
      motionSaid[st] = vec4f(hangWorld(x), 1.0); motionSaid[st + 1u] = vec4f(hangWorld(v), camera.time); late = (x - home) * 0.5; x = mix(home, x, fine);
    }
    // (the ring as it then lies: its deep side there, and the arm through it)
    // (as it has swung the arm still goes through it: it leans along that no further than its near side goes round it, and lies on it by what is then left there)
    let swings = motionWay(x - c, leans); let across = motionWay(swings - way * dot(swings, way), side9); let most9 = sqrt(1.0 - room * room); let along9 = clamp(dot(swings, way), -most9, most9); let up9 = sqrt(1.0 - along9 * along9); let to = across * up9 + way * along9; c += across * min(gap, max((${EVEN} * S + ${OVER} * deep) * up9 - arms.y - 0.012 * S, 0.0)) - side9 * gap;
    let B = motionMul(motionFromTo(made, to), Qa); let w2 = motionTurns(B, line0); let w3 = motionWay(way - to * dot(way, to), w2);
    motionPuts(hangRows + 2u * n, c, motionMul(motionAbout(to, atan2(dot(cross(w2, w3), to), dot(w2, w3))), B), 1.0, 1.0, on0);
  }
}`;

;$run.rule=2;$module("motion/sleeves.js",$m,{});
