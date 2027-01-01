import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./words.js";$run.rule=3;


import "../fog/before.js";
export const listed = ["eyeWay_", "Lit", "lit", "lit_plainer", "lit_color_", "pbr_screen_plainer", "face_", "glossed_", "lit_", "lighted_", "pbr", "finish_", "lightsAt_", "sceneAir_", "sceneAired_", "airNear_", "airFar_", "airSeen_", "mirrorAir_", "sceneBent_", "sceneBends_", "scenePicture_", "airLaid_", "airHides_", "hidden", "hiding_", "hidBy_", "airStirs_", "waterOver", "waterRains", "airThrough", "airGlow", "yonderFar_", "yonderId_", "yonderAir_", "yonderCloud_", "airWalk_", "cloudWalk_", "backdropBy_", "skyAired_", "geometryGrows", "geometryLeans", "eyeOpen_", "sceneOn_", "sceneSays_", "sceneDeep_", "sceneOwn_", "sceneDrew_", "sceneDrawn_", "sceneBare_", "Gathered_", "gathered_"];
const BARE = "textureSampleCompareLevel(depth, shadowSampler, there_(at), 1.0)";
export const shader = `
// A flat camera has parallel rays. Its position can be inside the subject.
fn eyeWay_(at: vec3f) -> vec3f {
  if (camera.fov == 0.0) { return camera.forward; }
  let d = at - camera.at;
  return d * inverseSqrt(max(dot(d, d), 1.0e-8));
}
struct Lit { color: vec3f, at: vec3f, normal: vec3f }
fn lit(s: Lit) -> vec4f { return vec4f(lighted_(s.color, s.at, s.normal), 1.0); }
fn lit_color_(s: Lit) -> vec4f { return vec4f(s.color, 1.0); }
// A game can omit the material fields from Lit. Missing assignments keep the matte defaults.
fn lit_plainer(s: Lit) -> vec4f {
  var r = 1.0; r = s.roughness;
  var m = 0.0; m = s.metalness;
  var e = vec3f(0.0); e = s.emissive;
  let c = vec4f(finish_(s.color, s.at, s.normal, r, m, e), 1.0);
  if (fogSeen_said) { return airLaid_(c, fogSeen(s.at)); }
  return c;
}
// (A FACE THAT SAYS HOW IT ANSWERS LIGHT, AS HER Lit: what her own pbr hands lit, where one does; else what her Lit has of it, and what else hers holds is nought. Named by no word the linker writes: worn_ was, and two of one name are no shader)
fn glossed_(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> Lit { var s: Lit; s.color = color; s.at = at; s.normal = normal; s.roughness = roughness; s.metalness = metalness; s.emissive = emissive; return s; }
// (a face with a color and no more: all rough)
fn face_(color: vec3f, at: vec3f, normal: vec3f) -> Lit { return glossed_(color, at, normal, 1.0, 0.0, vec3f(0.0)); }
fn lit_(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return lit(face_(color, at, normal)).rgb; }
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lit_(color, at, normal) + emissive; }
// A material on the screen has no place in a world light buffer. The
// linker selects this for that view alone. It also works for translucency.
fn pbr_screen_plainer(color: vec3f, at: vec3f, normal: vec3f, r: f32, m: f32, e: vec3f) -> vec3f {
  let key = normalize(vec3f(-0.45, 0.65, 0.68));
  let light = vec3f(0.46, 0.51, 0.59) + vec3f(0.84, 0.78, 0.70) * max(dot(normal, key), 0.0);
  let h = normalize(key + vec3f(0.0, 0.0, 1.0));
  let gleam = (1.0 - r) * pow(saturate(dot(normal, h)), mix(64.0, 4.0, r));
  return color * light + e + mix(vec3f(0.16), color, m) * gleam;
}
fn finish_(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lighted_(color, at, normal) + emissive; }
// (lightsAt_: a look hears here of the pixel that is lit next, lib/light)
fn lightsAt_(px: vec2u) {}
// (sceneAir_: lib/fog/near's air before a place of the scene: its light, the share it hides; airFar_: meters to its midst, 0: none; airSeen_: whether any may stand; airLaid_: laid over it; sceneAired_: a pixel with its own laid; airNear_: whether to ask it. THE AIR LIES IN THE SCENE, lib/fx/airsheet: these four are a game's own older copy's, which asks for it, and it is given none. sceneBent_: how far
// aside an effect bends a pixel; scenePicture_: what a place of it is, where an effect's lines say another)
fn sceneAir_(uv: vec2f) -> vec4f { return vec4f(0.0); }
fn airFar_(uv: vec2f) -> f32 { return 0.0; }
fn airSeen_() -> bool { return false; }
// (the moving air a water mirrors before the sky, lib/light's: a game whose light is an older copy has none)
fn mirrorAir_(at: vec3f, way: vec3f, spread: f32) -> vec4f { return vec4f(0.0); }
fn sceneBent_(uv: vec2f) -> vec2f { return vec2f(0.0); }
fn sceneBends_(uv: vec2f) -> vec2f { return sceneBent_(uv); }
fn scenePicture_(uv: vec2f, c: vec4f) -> vec4f { return c; }
fn airLaid_(c: vec4f, air: vec4f) -> vec4f { return vec4f(c.rgb * (1.0 - air.a) + air.rgb, c.a); }
fn sceneAired_(c: vec4f, uv: vec2f) -> vec4f { return airLaid_(c, sceneAir_(uv)); }
fn airNear_(uv: vec2f) -> bool { return true; }
// (airHides_: the share of a thing at a place that the moving air before it hides, lib/fog/near's)
fn airHides_(at: vec3f) -> f32 { return 0.0; }
// (whether what is drawn stands before a place: the frame's, read off its own depth; a game's own passes keep what depth they like, so there nothing is said to)
fn hidden(at: vec3f) -> bool { return false; }
fn hiding_(at: vec3f) -> vec4f { return vec4f(0.0); }
fn hidBy_(h: vec4f, at: vec3f) -> bool { return hidden(at); }
fn airStirs_(at: vec3f) -> vec3f { return vec3f(0.0); }
// (lib/water's: the water over a place, its height, how deep, its foam, how wet; and what falls into it)
fn waterOver(at: vec3f) -> vec4f { return vec4f(0.0); }
fn waterRains(at: vec3f, v: vec3f, wide: f32) {}
// (lib/geometry's: what stands on the ground at a place that faces n: the colour it gives it, the share of its own it keeps; its facing, once that is asked)
fn geometryGrows(at: vec3f, n: vec3f) -> vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }
fn geometryLeans(normal: vec3f, at: vec3f) -> vec3f { return normal; }
// (lib/tone's: the eye's opening in this picture: what gives its own light divides by it)
fn eyeOpen_() -> f32 { return 1.0; }
fn airThrough(at: vec3f) -> f32 { return 1.0; }
fn airGlow(at: vec3f, size: f32) -> vec3f { return vec3f(0.0); }
// (yonderFar_: how far from where an opening shows the world from what it shows at a place of the glass stands: lib/portal's)
fn yonderFar_(uv: vec2f, from: vec3f) -> f32 { return 1.0e9; }
// (yonderId_: what number lib/geometry laid at a pixel of an opening's picture: lib/portal's)
fn yonderId_(px: vec2i) -> u32 { return 0u; }
// (yonderAir_, yonderCloud_: what of the air and of the clouds stands before a place an opening's picture shows: lib/portal's, as airWalk_ (lib/fog's) and cloudWalk_ (lib/clouds') found it along the way there)
fn yonderAir_(at: vec3f) -> vec4f { return vec4f(0.0); }
fn yonderCloud_(at: vec3f) -> vec4f { return vec4f(0.0); }
fn airWalk_(at: vec3f) -> vec4f { return vec4f(0.0); }
fn cloudWalk_(at: vec3f) -> vec4f { return vec4f(0.0); }
// (sceneOn_: the scene's own pixel: its alpha where it has one; at bare_ 1 (light lies only under depth) if it has light: none drawn is nought (drew_, its blue); else by depth.
// sceneSays_: asks no depth (old frames'). sceneDeep_: a texel by depth. sceneOwn_: it (alone: old frames'). sceneBare_: between four, the share undrawn, at bare_ 1 their blues', else the sampler's (sceneDrawn_: its rest; sceneDrew_: old frames'))
fn sceneOn_(k: vec2i) -> vec4f { return sceneOwn_(k, false); }
fn sceneSays_(c: vec4f) -> bool { let b = mainCamera.bare_; return (b <= 0.0) | ((b == 1.0) & any(c.rgb != vec3f(0.0))); }
fn sceneDeep_(t: vec4f, k: vec2i) -> vec4f { return vec4f(t.rgb, f32(textureLoad(depth, k, 0) < 1.0)); }
fn sceneOwn_(k: vec2i, alone: bool) -> vec4f { let t = textureLoad(scene, k, 0); let b = mainCamera.bare_; if (b <= 0.0) { return t; } if (b == 1.0) { return vec4f(t.rgb, f32(any(t.rgb != vec3f(0.0)))); } return sceneDeep_(t, k); }
fn sceneBare_(at: vec2f) -> f32 { if (mainCamera.bare_ == 1.0) { return 1.0 - dot(sign(textureGather(2, scene, linearSampler, there_(at))), vec4f(0.25)); } return ${BARE}; }
fn sceneDrawn_(at: vec2f) -> f32 { return 1.0 - ${BARE}; }
fn sceneDrew_(d: vec4f, uv: vec2f) -> f32 { return sceneDrawn_(depth_uv_(uv)); }
// (gathered_: what lights a stored pixel and changes slowly across the picture: lib/light's, which lib/portal asks of what stands through an opening)
struct Gathered_ { gatheredRound: vec4f, gatheredLamps: vec4f, gatheredSent: vec4f, gatheredBy: vec2u }
fn gathered_(is: bool, at: vec3f, normal: vec3f, rough: f32, z: f32) -> Gathered_ { return Gathered_(vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0), vec2u(0u)); }
// (backdropBy_: what stands behind every part at a place of the glass, to a camera turned so far about up, as an opening's is where its doorway turns what goes through it: lib/sky's)
fn backdropBy_(uv: vec2f, turn: f32) -> vec3f { return clearColor; }
// (skyAired_: the sky's colour behind all the air of its way: lib/fog's)
fn skyAired_(color: vec3f, at: vec3f) -> vec3f { return fogged(color, at); }
`;

;$run.rule=2;$module("frame/words.js",$m,{});
