import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./pixel.js";$run.rule=3;


import { body as shape, FOOT, SIDE, TALLS } from "./figure.js";
import { solid } from "./solid.js";
import { unfigured } from "./sprites.js";
import { listed as shared, SENDS } from "./corner.js";
import { listed as squares } from "./squares.js";
import "./seat.js";
void shared; void squares;
export { nobody, roll } from "./dice.js";
export const schema = {};

export const cards = true;

export const requires = ["avatar/seat"];

export const stead = "avatar/seat";
const motion = $later("avatar/motion.js", () => import("./motion.js")); $later("motion/stepped.js", () => import("../motion/stepped.js"));
export const moves = () => motion;

export { tables, homed, words, came, none, holds, lacks, tones } from "./layers.js";

let crowd = null; const owed = new Map(); $later("avatar/crowd.js", () => import("./crowd.js")).then((m) => { crowd = m; for (const [t, P] of owed) m.takes(t, P); owed.clear(); });



export const body = () => (void unfigured, shape());
export const wears = (t, P) => { if (crowd) crowd.takes(t, P); else owed.set(t, P); };
export const unworn = (t) => { owed.delete(t); crowd?.lets(t); };

export const shows = (t) => !!crowd?.shows(t);
export const attributes = {};
export const listed = [];
export const lods = [1];
export const pipeline = { cullMode: "none" };

const CARD = [-FOOT, 0, TALLS / 8, TALLS / 3, TALLS, SIDE - FOOT], ACROSS = [-1, -0.6, -0.3, 0, 0.3, 0.6, 1];
export const mesh = (m, lod, thing) => {
  if (!thing.avatar?.drawn) return; if (lod > 2) return solid(m, thing.avatar, shape()); const v = (x, y) => m.vertex((x * SIDE) / 2 / TALLS, CARD[y] / TALLS - 0.5, 0);
  for (let y = 0; y < CARD.length - 1; y++) for (let i = 0; i < ACROSS.length - 1; i++) { const a = ACROSS[i], b = ACROSS[i + 1]; v(a, y); v(b, y); v(b, y + 1); v(a, y); v(b, y + 1); v(a, y + 1); }
};

const LIFT = 1 / 8, NEARER = 0.6, BEHIND = 0.03, UNDER = 0.2;
export const shader = `
struct VertexOutput { at: vec3f, @interpolate(linear) square: vec2f, @interpolate(flat) aim: vec3f, @interpolate(flat) rest: vec3f, @interpolate(flat) seat: u32 }
// (the light their face is asked by: the world's sun, or from up, left and the eye's side)
fn pixelKey() -> vec3f { let said = sunDirection(); if (dot(said, said) > 0.25) { return normalize(said); } return normalize(camera.up * 0.75 - camera.right * 0.4 - camera.forward * 0.55); }
// (the way the card looks that a camera which looks along F sees them on, Y their up)
fn pixelCard(F: vec3f, Y: vec3f) -> vec3f { let level = F - Y * dot(F, Y); return normalize(level + F * (1.0 - length(level))); }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let middle = toWorld(vec3f(0.0), k); c.at = middle; let seat = u32(avatar_seat(k) + 0.5); _ = unseen_; if (seat == 0u) { return c; }
  let size = max(vec3f(size_x(k), size_y(k), size_z(k)), vec3f(1.0e-9)); let wide = size.y / ${TALLS}.0; let square = vec2f(v.at.x, v.at.y + 0.5) * ${TALLS}.0;
  let X = rotate(vec3f(1.0, 0.0, 0.0), k); let Y = rotate(vec3f(0.0, 1.0, 0.0), k); let Z = rotate(vec3f(0.0, 0.0, 1.0), k);
  let eye = camera.at - middle; let floorAt = Y * (-0.5 * size.y); let R = camera.right; let U = camera.up; let F = camera.forward; let deepens = camera.fov != 0.0; let toFloor = floorAt - eye; let far = dot(toFloor, F); if (deepens && far < 1.0e-3) { return c; }
  // THE CARD STANDS through their floor, upright, lying back toward the eye as the eye rises over them, square to the glass as their floor is
  // (from right under them its edge is seen, and nothing of them)
  let card = pixelCard(F, Y); if (dot(F, Y) > 0.99) { return c; } let at2 = vec2f(dot(toFloor, R), dot(toFloor, U)) + square * wide; var start = eye; var way = R * at2.x + U * at2.y + F * far;
  if (!deepens) { start = eye + R * at2.x + U * at2.y; way = F; }
  var t = dot(floorAt - start, card) / dot(way, card);
  // (WHAT FALLS UNDER THEIR OWN FLOOR ON THE GLASS LIES ON IT, a part of a square over it: where the eye looks down so steeply that the floor brings it no nearer than ${NEARER} of their height)
  let down = dot(way, Y); if (down < 0.0 && square.y < 0.0) { let on = (dot(floorAt - start, Y) + ${LIFT} * wide) / down; if (on > 0.0 && on < t && (t - on) * length(way) < ${NEARER} * size.y) { t = on; } }
  // (WHAT A LIGHT SEES OF THEM IS A CARD OF ITS OWN, and two cards through one foot cross: half of the one the eye sees lay in the other's shade, with a straight edge. So each corner of the light's goes down the light till it is behind the eye's, where its shade falls as it fell; but not far under the floor that shade is for)
  if (isDepth_ && !isMainCamera) {
    let ray = normalize(way); let stands = start + way * t - floorAt; let eyes = pixelCard(mainCamera.forward, Y); let by = dot(ray, eyes); let down = dot(ray, Y);
    let floors = select(9.0 * size.y, max(dot(stands, Y), 0.0) / -down + ${UNDER} * size.y, down < -0.01); t += clamp(${BEHIND} * size.y - dot(stands, eyes) / select(min(by, -0.001), max(by, 0.001), by > 0.0), 0.0, min(1.5 * size.y, floors)) / length(way);
  }
  let W = start + way * t; c.rest = vec3f(-v.at.x, v.at.y + 0.5, 0.0) * avatarTall; c.at = avatarAt(toWorld(vec3f(dot(W, X), dot(W, Y), dot(W, Z)) / size, k), k, c.rest, 1.0); c.square = square; c.seat = seat;
  // (its light is asked of a face turned a third of a half turn from the light toward the eye)
  let key = pixelKey(); let seen = select(-F, -toFloor, deepens); let aside = seen - key * dot(seen, key); let up = U - key * dot(U, key);
  c.aim = normalize(key * 0.5 + normalize(select(up, aside, dot(aside, aside) > 1.0e-6 * dot(seen, seen))) * ${Math.sqrt(0.75)}); return c;
}
// (a pixel of it, as many places of the drawing as it covers, four a side at the most: its tone, as light, and how much of it glows; under nought where less than half of it is drawn. AN ANSWER OF FOUR NUMBERS IS LEFT BY keep FOR THE PAINT, which asks it by the same words: a struct is worked out by both)
fn pixelSeen(seat: u32, q: vec2f, over: vec2f) -> vec4f {
  var s = vec4f(0.0); var much = 0.0; let n = i32(clamp(ceil(max(over.x, over.y)), 1.0, 4.0));
  for (var j = 0; j < n; j++) { for (var i = 0; i < n; i++) { let u = figureAt(seat, q + vec2f(${SIDE / 2}.0, ${FOOT}.0) + ((vec2f(f32(i), f32(j)) + 0.5) / f32(n) - 0.5) * over); if (u == 0u) { continue; } much += 1.0; s += vec4f(avatarLinear(vec3f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u)) / 255.0), f32((u >> 26u) & 1u)); } }
  return select(vec4f(-1.0), s / max(much, 1.0), 2.0 * much >= f32(n * n));
}
fn keep(c: VertexOutput) -> bool { let over = vec2f(dpdx(c.square.x), dpdy(c.square.y)); return pixelSeen(c.seat - 1u, c.square, abs(over)).a >= 0.0; }
${SENDS}fn fragment(c: VertexOutput) -> Painted_ {
  let over = vec2f(dpdx(c.square.x), dpdy(c.square.y)); let s = pixelSeen(c.seat - 1u, c.square, abs(over)); soft_(0.33 * avatarFlesh * (1.0 - s.a), s.rgb);
  return avatarPixel(s.rgb * (1.0 - s.a), s.rgb * 2.0 * s.a, c.at, c.aim, 1.0, 0.0, c.thing, c.rest, 1.0, c.pixel.xy + (floor(c.square) + 0.5 - c.square) / select(over, vec2f(1.0), abs(over) < vec2f(1.0e-6)));
}
`;

;$run.rule=2;$module("avatar/pixel.js",$m,{});
