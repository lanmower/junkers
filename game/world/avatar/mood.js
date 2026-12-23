import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./mood.js";$run.rule=3;




import { AT } from "./feels.js";

export const schema = { on: "f32", n: "f32[8]", eyes: "f32[3]", more: "f32[8]", look: "f32[4]", said: "f32[5]" };
export const local = true;

export const felt = `
// (what their face does now: its rows, feels.js)
struct Feels { on: bool, jaw: vec4f, brow: vec4f, lip: vec4f, odd: vec4f }
fn headFeels(k: Thing) -> Feels { let r = avatarFacesAt(k); return Feels(avatarFaces[r + ${AT.ahead}u].w > 0.5, avatarFaces[r], avatarFaces[r + 1u], avatarFaces[r + 2u], avatarFaces[r + 3u]); }
`;




export const mouthMoods = `${felt}fn headMouthMoves(f: Feels, m: f32, n: f32, side: f32, hung: f32) -> vec3f {
  let smile = f.jaw.y; let wide = f.jaw.z; let jaw = max(f.jaw.x, 0.0); let glad = max(smile, 0.0); let a = abs(m); let b = abs(n); var d = vec3f(0.0);
  let corner = avatarBand(a, 0.2 + 0.3 * hung * saturate(f.jaw.x), 1.0, 1.0, 2.3) * (1.0 - smoothstep(0.7, 2.8, b)); let lips = (1.0 - smoothstep(1.1, 2.2, a)) * (1.0 - smoothstep(0.9, 2.6, b)); let near = lips * (1.0 - smoothstep(0.9, 1.9, b));
  // (PURSED LIPS MEET FROM THEIR CORNERS INWARD, half way between where the middles of the two are, so what is left open is round: an oo, an oh, an awe. purse: how far a point is of those that meet; ahead of the teeth they are not drawn in over them)
  let pursed = saturate(-1.5 * wide); let purse = pursed * (1.0 - sqrt(saturate(1.0 - 8.0 * a * a))); let raise = f.jaw.w * (1.0 - 0.6 * pursed * step(f.jaw.w, 0.0)); let lower = f.lip.x * (1.0 - pursed * step(f.lip.x, 0.0)); let meet = 0.0021 * (raise - lower) - 0.008 * jaw; let bent = purse * lips * (1.0 - smoothstep(0.2, 1.5, b));
  d += corner * vec3f(side * 0.0035 * glad, select(0.005, 0.0046, smile > 0.0) * smile + side * 0.0024 * f.lip.w, -0.003 * glad);
  d += lips * vec3f(side * min(a, 1.0) * select(0.008, 0.004, wide > 0.0) * wide, 0.0, 0.0045 * max(-wide, 0.0) * (1.0 - smoothstep(0.3, 1.2, a)));
  // (a jaw takes the mouth's corners down with it by 0.42 of its way, as measured on people who speak, and a smile holds them up: whoever laughs has them over the middle of the upper lip)
  d.y += (1.0 - hung) * mix(-0.0067 * corner * jaw * (1.0 - min(glad, 1.0)), meet, bent) + hung * purse * near * (meet + 0.016 * jaw);
  if (n > -0.45) { d.y += 0.0042 * raise * (1.0 - purse) * (1.0 - smoothstep(0.55, 1.15, a)) * (1.0 - smoothstep(0.4, 1.4, n)); }
  // (the lower lip alone, and what of the chin is sewn to it; both lips rolled in over the teeth, their outer edges most; the mouth as a whole to a side)
  d += near * hung * (1.0 - purse) * vec3f(0.0, -0.0042, 0.0008) * lower; d += lips * vec3f(0.0, -0.0042 * clamp(n, -0.75, 0.75), -0.0012 * (1.0 - smoothstep(0.5, 1.1, b))) * f.lip.y; d.x += lips * 0.004 * f.lip.z;
  return d;
}
`;
export const moods = `${mouthMoods}fn headFelt(f: Feels) -> vec4f { let glad = smoothstep(0.35, 1.1, f.jaw.y); return vec4f(0.38 * smoothstep(0.45, 1.1, f.brow.x), smoothstep(0.35, 1.1, f.brow.y + 0.6 * f.odd.z), max(0.6 * glad, 0.7 * smoothstep(0.35, 1.0, max(f.odd.w, 0.8 * f.jaw.w))), 0.5 * glad * smoothstep(0.3, 1.0, f.brow.z)); }
fn headMoves(f: Feels, m: f32, n: f32, fx: f32, fy: f32, side: f32, cheek: f32, hung: f32, inner: bool) -> vec3f {
  var d = headMouthMoves(f, m, n, side, hung);
  if (inner) { return d; }
  let glad = max(f.jaw.y, 0.0); let squint = f.brow.z; let a = abs(m);
  d += cheek * (0.7 * glad + 0.3 * max(squint, 0.0) + side * 0.3 * f.lip.w) * vec3f(side * 0.0014, 0.0046, 0.0032);
  // (brows go up by their outer half, over the iris and beyond it, and their inner ends by half as much: with those up alone who laughs looks worried)
  let brow = f.brow.x; let knit = f.brow.y; let over = avatarBand(fy, 3.0, 12.0, 30.0, 58.0) * (1.0 - smoothstep(50.0, 70.0, fx)) * mix(0.45, 1.0, smoothstep(-36.0, 8.0, fx)); let ends = avatarBand(fy, 2.0, 11.0, 24.0, 44.0) * avatarBand(fx, -51.0, -36.0, -20.0, 4.0);
  d += vec3f(0.0, 0.0085 * (brow + side * 0.5 * f.odd.x) * over, 0.0) + ends * (vec3f(-side * 0.003 * max(knit, 0.0), -0.0048 * knit, 0.0012 * max(knit, 0.0)) + vec3f(-side * 0.0026, -0.0006, 0.0014) * max(f.odd.z, 0.0));
  // (the wings of the nose, and the fold from them to the lip)
  d.y += 0.003 * f.odd.w * avatarBand(a, 0.1, 0.45, 0.75, 1.3) * avatarBand(n, 1.5, 2.6, 3.6, 5.2);
  let under = smoothstep(-32.0, -13.0, fy) * (1.0 - smoothstep(13.0, 24.0, abs(fx))) * step(fy, -2.4 - 0.23 * fx);
  return d + under * squint * vec3f(0.0, 0.0026, 0.001);
}
// (asked by a game's own head.js that knows no hung: there the lower lip, under the line the two meet on, is what the jaw takes whole)
fn headMood(f: Feels, m: f32, n: f32, fx: f32, fy: f32, side: f32, cheek: f32, inner: bool) -> vec3f { return headMoves(f, m, n, fx, fy, side, cheek, saturate(-n), inner); }
`;

;$run.rule=2;$module("avatar/mood.js",$m,{});
