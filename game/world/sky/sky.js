import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sky.js";$run.rule=3;





export const listed = ["sky", "skyMapped", "backdropBy_"];
export const vertexCount = 3;

export const pointerEvents = "none";
export const pipeline = { depthWriteEnabled: false, depthCompare: "always" };
export const shader = `
struct VertexOutput { @builtin(position) to: vec4f, @interpolate(linear) ray: vec3f, @interpolate(linear) far: vec3f }
fn skyRay(on: vec2f) -> vec3f {
  if (camera.fov != 0.0) { return camera.forward + (camera.right * (on.x * camera.resolution.x / camera.resolution.y) + camera.up * on.y) * tan(camera.fov * 0.5); }
  let level = vec2f(camera.right.y, camera.up.y); let long = length(level); let up = select(vec2f(0.0, 1.0), level / max(long, 0.001), long > 0.001);
  let glass = vec2f(on.x * camera.resolution.x / camera.resolution.y, on.y); let across = camera.right * up.y - camera.up * up.x;
  if (skyAtPlace_said) { return skyPlace(vec2f(0.5 * (glass.x * up.y - glass.y * up.x) - atan2(-across.z, across.x), 0.5 * dot(glass, up) + 0.5)); } return vec3f(0.5 * (glass.x * up.y - glass.y * up.x) - atan2(-across.z, across.x), 0.5 * dot(glass, up) + 0.5, 0.0);
}
// (behind all its way's air; like the ray straight on the glass, w 1: no pixel divides. Chosen and not
// branched: a branch here ends the shader compiler of phones that stand, and their app with it)
fn skyFar(on: vec2f) -> vec3f { return select((camera.inverse * vec4f(on, 1.0, 1.0)).xyz, camera.at + skyRay(on) * 1000000.0, camera.fov != 0.0); }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  let on = vec2f(f32(v.vertexIndex / 2u), f32(v.vertexIndex % 2u)) * 4.0 - 1.0;
  // (none in a picture of the eye's passes from a thing's camera: what is empty there stays so)
  return VertexOutput(vec4f(select(on, vec2f(2.0), isEye && camera.layer_ > 0.5), 1.0, 1.0), skyRay(on), skyFar(on));
}
var<private> skyOn_: vec3f;
fn skyMapped(direction: vec3f) -> vec2f {
  var on: vec2f;
  if (skyOn_.z > 0.0) { on = vec2f(skyOn_.x - 6.2831853 * round(skyOn_.x / 6.2831853), skyOn_.y); } else { on = skyFromRay_(direction, 1.0); }
  return on;
}
// Only the pole floor scales with ray length; both angles are ratios.
fn skyFromRay_(r: vec3f, squared: f32) -> vec2f {
  return vec2f(atan2(r.x, -r.z), asinh(r.y * inverseSqrt(max(dot(r.xz, r.xz), 1e-8 * squared))));
}
// (air: lib/fog. One sky call: a compiler lays each)
fn skySeen(ray: vec3f, far: vec3f) -> vec3f {
  if (skyAtPlace_said) { var at = ray; if (camera.fov != 0.0) { at = skyPlace(skyFromRay_(ray, dot(ray, ray))); } return skyAired_(skyAtPlace(at), far); } if (skyOnMap_said) { var on = vec2f(ray.x - 6.2831853 * round(ray.x / 6.2831853), ray.y); if (camera.fov != 0.0) { on = skyFromRay_(ray, dot(ray, ray)); } return skyAired_(skyOnMap(on), far); } var way = ray;
  if (camera.fov == 0.0) { way = vec3f(sin(ray.x), sinh(ray.y), -cos(ray.x)); skyOn_ = vec3f(ray.xy, 1.0); }
  let seen = sky(normalize(way)); skyOn_.z = 0.0;
  return skyAired_(seen, far);
}
// (an opening's picture lies over the sky its own camera sees, the eye's turned so far about up as a doorway turns what goes through it: lib/portal asks lib/frame's word, here. A flat camera's map is asked unturned)
fn backdropBy_(uv: vec2f, turn: f32) -> vec3f {
  let on = vec2f(2.0 * uv.x - 1.0, 1.0 - 2.0 * uv.y); let ray = skyRay(on); if (camera.fov == 0.0 || turn == 0.0) { return skySeen(ray, skyFar(on)); }
  let c = cos(turn); let n = sin(turn); let way = vec3f(ray.x * c + ray.z * n, ray.y, ray.z * c - ray.x * n); return skySeen(way, camera.at + way * 1000000.0);
}
fn fragment(c: VertexOutput) -> vec4f { if (isMainCamera && !isEye) { discard; return vec4f(0.0); } return vec4f(skySeen(c.ray, c.far), 1.0); }
`;

;$run.rule=2;$module("sky/sky.js",$m,{});
