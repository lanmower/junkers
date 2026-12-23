import{havingAt as $havingAt,module as $module}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./sees.js";$run.rule=3;const $s0=$site("avatar/sees.js",6,0);


import { SLOTS, listed as figure } from "./figure.js";
void figure;
export const asks = { many: 0 }, seen = $havingAt($s0, "avatar/figure");
export const buffers = { figureSights: () => 16 * SLOTS };
export const passes = [{ label: "people seen", shader: "figureSees", count: () => asks.many }];
export const shader = `
var<storage, read_write> figureSights: array<vec4f>;
fn figureSees(i: u32) {
  if (i >= seen_count()) { return; } let k = seen_k(i); let slot = u32(avatar_figure_slot(k) + 0.5); if (slot >= ${SLOTS}u) { return; } let o = avatar_figure_of(k);
  let delta=toWorld(vec3f(0.),o)-mainCamera.at;
  // The eye inside a skull looks vertically down at the body centre.
  // Cast from the horizon on the sun side instead of drawing that cap.
  let inside=player(o)==me()&&portraitShade(o)>.5;
  let ray=select(mainCamera.forward,delta,mainCamera.fov!=0.);
  let raw=figureOwn(o,normalize(select(ray,vec3f(.77175,0.,.63592),inside)));
  // figureStand snaps once using the crowd's exact angle intervals.
  // Slots are shared scratch space, never remember a prior occupant's view.
  figureSights[slot]=vec4f(raw,1.);
}
`;

;$run.rule=2;$module("avatar/sees.js",$m,{"game":true});
