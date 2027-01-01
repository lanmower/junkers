import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./before.js";$run.rule=3;

export const listed = ["fogSeen", "cloudOver_", "fogged", "fogHides_", "airedAt_", "beforeAt_"];
const FOG = "(fogWay__said || fogSeen_said)", CLOUDS = "(skyCloud__said || cloudOver__said)";
export const shader = `
fn fogSeen(at: vec3f) -> vec4f {
  if (fogWay__said) { return fogWay_(at, false); }
  return vec4f(0.0);
}
fn cloudOver_(at: vec3f) -> vec4f {
  if (skyCloud__said) { return skyCloud_(at); }
  return vec4f(0.0);
}
fn airedOver_(far: vec4f, near: vec4f) -> vec4f { return near + far * (1.0 - near.a); }
fn airedAt_(at: vec3f) -> vec4f {
  if (${CLOUDS} && ${FOG}) { return airedOver_(fogSeen(at), cloudOver_(at)); }
  if (${CLOUDS}) { return cloudOver_(at); }
  if (${FOG}) { return fogSeen(at); }
  return vec4f(0.0);
}
fn airedAt__once(at: vec3f) -> bool { return true; }
fn fogHides_(at: vec3f) -> f32 {
  if (${FOG} || ${CLOUDS}) { return airedAt_(at).a; }
  return 0.0;
}
fn fogged(color: vec3f, at: vec3f) -> vec3f {
  if (${FOG} || ${CLOUDS}) { let a = airedAt_(at); return color * (1.0 - a.a) + a.rgb; }
  return color;
}
fn beforeAt_(at: vec3f) -> vec4f {
  if (waterBefore__said) {
    if (${FOG} || ${CLOUDS}) { return airedOver_(waterBefore_(at), airedAt_(at)); }
    return waterBefore_(at);
  }
  return airedAt_(at);
}
`;

;$run.rule=2;$module("fog/before.js",$m,{});
