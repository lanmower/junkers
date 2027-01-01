import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lens.js";$run.rule=3;
export const listed = ["wayFrom_", "wayPart_", "pictureAt_", "pictureBy_", "lensHalf_", "lensWay_", "lensFrom_", "paneOf_", "paneIn_"];
export const shader = `
// (where the way this picture sees a place by begins: a flat lens's ways lie side by side. And the part of a step a pixel's own way begins in, 0 to 1: no ring shows where steps end)
fn wayFrom_(at: vec3f) -> vec3f { if (camera.fov == 0.0) { return at - camera.forward * dot(at - camera.at, camera.forward); } return camera.at; }
fn wayPart_(at: vec3f) -> f32 { return fract(52.9829189 * fract(dot(floor(project(at, camera).xy * camera.resolution), vec2f(0.06711056, 0.00583715)))); }
// (THE EYE'S GLASS. lensHalf_: half its width and height a meter ahead, of a flat lens in meters. At q of it, -1 to 1 across and up: lensWay_, the way its look goes, a meter ahead; lensFrom_, where that begins)
fn lensHalf_() -> vec2f {
  if (mainCamera.fov == 0.0) { return vec2f(length(mainCamera.inverse[0].xyz), length(mainCamera.inverse[1].xyz)); }
  return tan(0.5 * mainCamera.fov) * vec2f(mainCamera.resolution.x / mainCamera.resolution.y, 1.0);
}
fn lensAside_(q: vec2f) -> vec3f { let t = q * lensHalf_(); return mainCamera.right * t.x + mainCamera.up * t.y; }
fn lensWay_(q: vec2f) -> vec3f { return mainCamera.forward + select(lensAside_(q), vec3f(0.0), mainCamera.fov == 0.0); }
fn lensFrom_(q: vec2f) -> vec3f { return mainCamera.at + select(vec3f(0.0), lensAside_(q), mainCamera.fov == 0.0); }
// (WHERE A PIXEL LIES ON THE PICTURE that scene and depth are asked by, 0 to 1 right and down: a view of a glass that is split has a part of it. pictureBy_: the place a share of the view aside of that, never in the view beside it)
fn pictureAt_(px: vec2f) -> vec2f { return px * camera.viewport.zw / camera.resolution; }
fn pictureBy_(uv: vec2f, by: vec2f) -> vec2f { let v = camera.viewport; return v.xy + clamp(uv - v.xy + by * v.zw, 0.002 * v.zw, 0.998 * v.zw); }
// (paneOf_: a place of the picture on this view's own part of it, 0 to 1 each way, as project() says it; paneIn_, back)
fn paneOf_(uv: vec2f) -> vec2f { return (uv - camera.viewport.xy) / camera.viewport.zw; }
fn paneIn_(uv: vec2f) -> vec2f { return camera.viewport.xy + uv * camera.viewport.zw; }
`;

;$run.rule=2;$module("frame/lens.js",$m,{});
