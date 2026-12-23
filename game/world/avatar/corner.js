import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./corner.js";$run.rule=3;

import { TALL, FI as F, CORNER as C, MATTER as M, BI } from "./person.js";
import { SKIN_LIT } from "./skintone.js";
import { avatarStrange, STRANGE } from "./strange.js";
import "../frame/painted.js";

import "../motion/breath.js";
import "./mood.js";

export const MIRRORS = 0.5;

const LAWS = [["metal", "vec4f(0.45, 1.0, was.z, was.w)"], ["glow", "vec4f(was.xyz, 1.0)"], ["leather", "vec4f(1.0, 0.0, 0.1, was.w)"], ["rubber", "vec4f(1.0, 0.0, 0.1, was.w)"], ["plastic", "vec4f(0.5, 0.0, 0.1, was.w)"], ["glass", "vec4f(0.1, 0.0, was.z, 0.22)"], ["slime", "vec4f(0.3, 0.0, 1.2, was.w)"], ["ice", "vec4f(0.2, 0.0, 0.3, 0.12)"]], LAWN = LAWS.map(([w]) => M[w]);

export const SENDS = `fn sdfPaint(c: VertexOutput) -> bool { return false; }
fn waterDepths(c: VertexOutput) -> bool { return waterHulled(c); }
`;
export const attributes = { normal: "snorm8x4", tone: "unorm8x4", tone2: "unorm8x4", uv: "float32x2", bones: "uint8x4", weights: "unorm8x4", more: "uint8x4" };

export const listed = ["avatarOver", "avatarAt", "avatarTall", "avatarLinear", "avatarUnpack", "avatarLuma", "avatarFlush", "avatarPale", "avatarBand", "avatarFrame_", "avatarSaid", "avatarTone", "avatarRest", "avatarThighs", "avatarSits", "avatarFolds", "avatarShut", "avatarBlinks", "avatarKept", "avatarShows", "avatarPixel", "avatarFlesh", "avatarSkinRough", "avatarLaw", "avatarLawFrom", "avatarLawTo", "avatarMatter", "avatarMatterTone", "avatarRoom", "avatarShine", "avatarGlossed", "avatarWindow", "avatarKey", "avatarBehind", "avatarLent", "avatarCrease", "avatarFaceAt"];
export const shader = `
// (meters the standard person stands)
const avatarTall = ${TALL};
// (how far light goes in flesh: lib/light soft_)
const avatarFlesh = 0.45;
// (how rough skin is, a body's and a head's: matt, so a forehead in the sun is lit and not waxed, and very dark skin the more, which else shines more than other skin does beside its own light; one of no person's colour is smoother (strange.js). free: one no guard holds; one who may be a child has the paint they had)
${avatarStrange.wgsl}
fn avatarLuma(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }
fn avatarSkinRough(own: vec3f, free: bool) -> f32 { return select(0.64, mix(mix(0.84, 0.75, smoothstep(0.012, 0.06, avatarLuma(own))), 0.5, ${STRANGE("own")}), free); }
// (a tone is said as a screen's three bytes)
fn avatarLinear(c: vec3f) -> vec3f { return c * (c * (c * ${SKIN_LIT[0]} + ${SKIN_LIT[1]}) + ${SKIN_LIT[2]}); }
fn avatarUnpack(u: u32) -> vec3f { return avatarLinear(unpack4x8unorm(u).rgb); }
fn avatarFlush(tone: vec3f, much: f32) -> vec3f { return vec3f(1.0, vec2f(1.0 - much * 0.165 * smoothstep(0.02, 0.12, 1.0 - tone.g / max(tone.r, 0.001)))); }
fn avatarPale(first: vec3f) -> vec3f { return first * (0.84 + 0.125 / (first.g + 0.05)) + 0.02; }
fn avatarBand(x: f32, a: f32, b: f32, c: f32, d: f32) -> f32 { return smoothstep(a, b, x) * (1.0 - smoothstep(c, d, x)); }
fn avatarFrame_(n: vec3f, dpx: vec3f, dpy: vec3f, du: vec2f, dv: vec2f, d: vec2f, z: f32) -> vec3f {
  let p2 = cross(dpy, n); let p1 = cross(n, dpx); let sg = sign(dot(dpx, p2));
  let T = (p2 * du.x + p1 * dv.x) * sg; let Bt = (p2 * du.y + p1 * dv.y) * sg;
  return normalize(n * z + (T * d.x + Bt * d.y) * inverseSqrt(max(max(dot(T, T), dot(Bt, Bt)), 1.0e-20)));
}
// (a tone as one number, three bytes. White is a float's last odd whole number: a half added rounds it out of its bytes)
fn avatarSaid(packed: f32) -> vec3f { let u = u32(packed + 0.25); return vec3f(f32(u & 255u), f32((u >> 8u) & 255u), f32(u >> 16u)) / 255.0; }
fn avatarTone(packed: f32) -> vec3f { return avatarLinear(avatarSaid(packed)); }
// (where a corner lies on the person at rest, in the makers' own meters and ways: y up from their feet)
fn avatarRest(at: vec3f) -> vec3f { return (at + vec3f(0.0, 0.5, 0.0)) * vec3f(-avatarTall, avatarTall, -avatarTall); }
// (how far up each of their thighs is, 0 to 1, the left one's and the right one's; how far they sit: by both)
fn avatarThighs(k: Thing) -> vec2f {
  let y = vec3f(0.0, 1.0, 0.0); let up = bonedNormal(y, ${BI.hips}u, k);
  return select(vec2f(0.0), 1.0 - smoothstep(vec2f(0.15), vec2f(0.7), vec2f(dot(up, bonedNormal(y, ${BI.leftUpperLeg}u, k)), dot(up, bonedNormal(y, ${BI.rightUpperLeg}u, k)))), u32(motion_body_first(k)) != 0u);
}
fn avatarSits(k: Thing) -> f32 { let up = avatarThighs(k); return min(up.x, up.y); }
// (WHAT OF A BELLY FOLDS as they sit, a corner of skin at rest: the way it faces, and w: its shade. by: how much further out it would lie then, and how that goes up. Where it lies is no other: a place asked by more than a corner's place and bones is asked of every corner of everybody twice)
fn avatarFolds(normal: vec3f, ao: f32, by: vec2f, k: Thing) -> vec4f {
  let y = vec3f(0.0, 1.0, 0.0); let sat = avatarSits(k);
  return vec4f(select(normal, normalize(normal - sat * by.y * (y - normal * normal.y)), sat > 0.0), ao * (1.0 - 0.6 * sat * saturate(-160.0 * by.x)));
}
// (how much of a corner shows, by its flag: a thing seen through is blended by it, or woven four by four in that share of the pixels)
fn avatarShows(flag: u32) -> f32 { return array<f32, 4>(1.0, 0.65625, 0.40625, 0.21875)[flag >> ${C.clear}u]; }
fn avatarKept(flag: u32, pixel: vec2f) -> bool {
  let p = vec2u(pixel) & vec2u(3u); let q = p.x ^ p.y;
  return f32(((q & 1u) << 3u) | ((p.y & 1u) << 2u) | (q & 2u) | ((p.y & 2u) >> 1u)) + 0.5 < 16.0 * avatarShows(flag);
}
// THEIR EYES' CLOCK IS THE WORLD'S AND NOT THEIR BODY'S, so one who stands as still as a post blinks and looks about. x: seconds since the last blink began, y: until the next one does, z: which it is. A blink every four seconds, each up to one sooner or later, so two
// to six lie between two. id: which of them, of more than one eye's clock
fn avatarBlinks(k: Thing, id: u32) -> vec3f {
  let seed = fract(avatar_face(k, ${F.iris}) * 0.00137 + avatar_face(k, ${F.browTone}) * 0.00021 + f32(u32(motion_body_first(k)) % 8191u) * 0.618034 + f32(id) * 0.37); let t = camera.time * 0.25 + seed * 97.0; let i = floor(t);
  let off = fract(sin(vec3f(i - 1.0, i, i + 1.0) * 12.9898 + seed * 78.233) * 43758.547) * 0.5; let at = vec3f(i - 1.0, i, i + 1.0) + off; let past = t >= at.y;
  return vec3f((t - select(at.x, at.y, past)) * 4.0, (select(at.y, at.z, past) - t) * 4.0, select(i - 1.0, i, past) + seed * 31.0);
}
// (how far a lid is down, 0 open to 1 shut: as far as their face says now (mood.js: one a game plays blinks by no clock), and at a blink: shut in a fifteenth of a second, open again in a quarter of one, one in six of them twice. No blink of one that has no body's rows: a picture of them at rest)
fn avatarShut(k: Thing, id: u32) -> f32 {
  if (isDepth_) { return 0.0; } let plays = avatar_mood_on(k); let says = select(0.0, saturate(avatar_mood_n(k, 7u)), plays > 0.0); if ((plays > 1.5) | (u32(motion_body_first(k)) == 0u)) { return says; } let b = avatarBlinks(k, id); let twice = fract(sin(b.z * 4.1414) * 43758.547) < 0.1667; let s = select(b.x, b.x - 0.32, twice && b.x > 0.32);
  return max(says, smoothstep(0.0, 0.067, s) * (1.0 - smoothstep(0.1, 0.25, s)));
}
// HOW A MATTER TAKES LIGHT (LAWS). avatarLaw: a bit for each of them by its number; avatarLawFrom, avatarLawTo: the numbers they lie between
const avatarLaw = ${LAWN.reduce((b, m) => b | (1 << m), 0) >>> 0}u;
const avatarLawFrom = ${Math.min(...LAWN)}u;
const avatarLawTo = ${Math.max(...LAWN)}u;
fn avatarMatter(m: u32, was: vec4f) -> vec4f {
${LAWS.map(([w, is]) => "  if (m == " + M[w] + "u) { return " + is + "; }").join("\n")}
  return was;
}
// (half way between the eye and the world's sun: where a glint is)
fn avatarKey(v: vec3f) -> vec3f { let sun = sunDirection(); return normalize(mix(normalize(vec3f(0.35, 0.8, 0.45)), sun, step(0.5, dot(sun, sun))) + v); }
// WHAT STANDS ROUND THEM, AS WHAT SHINES SHOWS IT, soft: a band of low sky, so a shoulder and the crest of a fold carry it and what stands upright is dark between; less of the ground, and light come round their sides. It goes by the way they face, so it bends as their body does; where the sun falls its own glint is, and this is less. It is put in their tone, so the world's light is its light: in shade, by a lamp, at night
fn avatarRoom(n: vec3f, v: vec3f) -> f32 { let y = reflect(-v, n).y; return (smoothstep(0.2, 0.65, y) * (1.0 - 0.6 * smoothstep(0.65, 1.0, y)) + 0.35 * (1.0 - smoothstep(-0.9, -0.4, y)) + 0.7 * smoothstep(0.5, 0.95, 1.0 - saturate(dot(n, v)))) * (1.0 - 0.7 * saturate(dot(n, sunDirection()))); }
// (the light on a tone: half white, half of its own hue)
fn avatarShine(tone: vec3f) -> vec3f { return 0.5 + 0.5 * tone / max(max(tone.r, tone.g), max(tone.b, 0.03)); }
// (a tone and what of the room it shows: gloss, beside a tone gone as much darker as the room makes it lighter, and a pale one darker still: white has no room for a light over it, and shone nowhere)
// (what is polished shows a tall bright window on the side the sun is on, and patent a thin one across from it: narrow light that runs down what is round, a shin, a hip, a waist, and goes round it as they turn. at: 1 the first, -0.8 the other; sharp: 16 of patent, 5.5 of leather)
fn avatarWindow(n: vec3f, at: f32, sharp: f32, high: f32) -> f32 { let a = (dot(n, camera.right) + 0.15 * n.y - at * select(-0.42, 0.42, dot(sunDirection(), camera.right) > 0.0)) * sharp; let b = (n.y - 0.22) * high; return exp(-a * a - b * b); }
fn avatarGlossed(tone: vec3f, n: vec3f, v: vec3f, gloss: f32) -> vec3f { return tone * (0.85 - 0.28 * tone) + (gloss * avatarShine(tone) + (0.5 + 0.25 * tone) * tone) * avatarRoom(n, v); }
// (and the tone it has where it lies, over its own)
fn avatarMatterTone(m: u32, tone: vec3f, n: vec3f, v: vec3f) -> vec3f {
  // (a metal shows little else, and has besides a tall bright window to the side the sun is on, with a dark beside it)
  if (m == ${M.metal}u) {
    let x = dot(n, camera.right); let y = n.y; let to = 0.4 * smoothstep(-0.3, 0.3, dot(sunDirection(), camera.right)) * 2.0 - 0.4; let at = (x - to + 0.2 * y * sign(to)) * 3.2; let off = (x + 0.75 * to) * 2.4;
    // The glint takes the metal's hue. Its brightest channel keeps the full light, even on black (the shine above zero).
    let lit = tone + 0.025 * avatarShine(tone);
    return lit * (max(0.55 + 0.65 * avatarRoom(n, v) + 0.75 * exp(-at * at) - 0.2 * exp(-off * off) - 0.4 * smoothstep(0.1, 0.8, -y), 0.08) + 0.6 / max(lit.r, max(lit.g, lit.b)) * pow(max(dot(n, avatarKey(v)), 0.0), 40.0));
  }
  /* (leather is even and as dark as it is said to be, and shows one window, a soft one. It mirrors nothing else: the whole bright sky lay on it as a haze, and black was gray) */ if (m == ${M.leather}u) { return tone * (0.95 - 0.3 * tone + (0.25 + 0.65 * tone) * avatarRoom(n, v)) + (vec3f(0.085, 0.088, 0.1) + 0.6 * tone * tone) * avatarShine(tone) * avatarWindow(n, 1.0, 3.6, 4.5); } /* (rubber too, and its light is long and narrow) */ if (m == ${M.rubber}u) { return tone * (0.95 - 0.3 * tone) + 0.5 * avatarShine(tone) * avatarWindow(n, 1.0, 9.0, 0.9); } if (m == ${M.plastic}u) { return avatarGlossed(tone, n, v, 0.16) + 0.2 * avatarShine(tone) * avatarWindow(n, 1.0, 6.0, 1.2); }
  if (m == ${M.glass}u) { return mix(tone * 0.85, tone * 1.5 + 0.12, pow(1.0 - saturate(dot(n, v)), 2.0)); }
  return tone;
}
fn avatarOver(color: vec3f, k: Thing, rest: vec3f, facing: f32, pixel: vec2f) -> vec3f { return color; }
// (for a game's own drawing of a face over the tone it is given: how deep the face is folded at this pixel, 0 to 1; and where it lies on the one layout every made face has, whatever its form: millimeters, folds.js)
var<private> avatarCrease: f32 = 0.0;
var<private> avatarFaceAt: vec2f = vec2f(0.0);
// WHAT A PIXEL OF A PERSON IS, stored, and lit by the world's one light. color: under white light. glows: its own light. A game's color over a person is asked of both
// (metal: how much of it is metal. A metal is its own tone, painted as above, and MIRRORS of it what the world's light mirrors in it: in half a mirror a silver sash is the green of a field)
fn avatarPixel(color: vec3f, glows: vec3f, at: vec3f, normal: vec3f, rough: f32, metal: f32, k: Thing, rest: vec3f, facing: f32, pixel: vec2f) -> Painted_ {
  let none = max(avatarOver(glows, k, rest, facing, pixel), vec3f(0.0));
  return Painted_(max(avatarOver(color + glows, k, rest, facing, pixel) - none, vec3f(0.0)), at, normal, rough, ${MIRRORS} * metal, none, 1.0, any(none > vec3f(0.0)));
}
// (where a corner of them is drawn; worn: 1 for what they wear and their hair, 0 for their own skin. rest: where it is on them at rest, meters)
fn avatarAt(at: vec3f, k: Thing, rest: vec3f, worn: f32) -> vec3f { return avatarBreathes(at, k, rest); }
// WHAT IS WORN UNDER IS DRAWN BEHIND WHAT IS WORN OVER IT. A corner carries how far (said, meters of the makers' person: nought of all that nothing is worn over: its row's last number, dressed.js SAYS),
// and it is drawn that far along the eye's own line through it, whichever way it faces: its pixel is where it was, and its depth alone is another. (a pass with an eye of its own has a
// camera of its own, and one with no field of view looks one way: the line lib/light mirrors the world along.) A PIXEL OF A PERSON SAYS THE PLACE IT IS DRAWN AT AND NO OTHER, where it
// stood included: one that says another place than its own is stored nowhere, and is lit as it is drawn by every picture of a game's light beside its own.
// (UNDER NOUGHT IT IS 1 AND HOW FAR, and the corner is of what is seen of one who sits alone: it lies on their skin, 1 cm before it as they sit, and as they stand it is not there: all its corners are one place, so no pixel asks for it (3.5 cm behind the skin, scraps of it stood on bare thighs and knees at a run from 240 px down, and as teeth under a short hem). The skin's net is wider than its own under a hem, where how far behind a place is goes from nought to 6 cm within a hand: between two of its corners the skin lay 2 cm off what both say. FROM MINUS TWO DOWN IT IS 2 AND HOW FAR, and the corner is of the skin under that part: as they sit it goes 8 cm further back. From 240 px down the two are thinned apart from each other, and by one centimeter skin stood through between the legs. A QUARTER MORE, and the corner goes by the left thigh's own lift, two more and by the right one's: the upper half of that leg is seen on a knee that goes up alone, where the shorts they stand in ended as high as briefs)
// (THE SAME NUMBER SAYS HOW MUCH OF ITS PICTURE OF FOLDS A CORNER OF TROUSERS IS WITHOUT, avatarLent, 0 to 1: in sevenths, a quarter of a meter each over how far behind it is, which is under one: dressed.js shaded)
// (From two up it is that number less two, of cloth by the edge of a slit: as they sit it is 40 cm further behind, which is behind the thigh that comes up in the slit)
fn avatarLent(said: f32) -> f32 { return max(floor(4.0 * select(said, said - 2.0, said >= 2.0)), 0.0) / 7.0; }
fn avatarBehind(at: vec3f, said: f32, k: Thing) -> vec3f { var under = said - 0.25 * floor(4.0 * said); if (said < 0.0) { let up = avatarThighs(k); let one = floor(4.0 * fract(-said)); let sits = saturate(3.0 * select(min(up.x, up.y), select(up.y, up.x, one == 1.0), one > 0.0)); let skin = said <= -2.0; if (sits == 0.0 && !skin) { return vec3f(0.0); } under = select(mix(0.09, -0.01, sits) - 1.0, 0.08 * sits - 2.0, skin) - said - 0.25 * one; } if (said >= 2.0) { under += 0.4 * saturate(3.0 * avatarSits(k)); } if (under == 0.0) { return at; } return at + select(normalize(at - camera.at), camera.forward, camera.fov == 0.0) * (under * (size_y(k) / avatarTall)); }
`;

;$run.rule=2;$module("avatar/corner.js",$m,{});
