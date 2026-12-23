import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pupils.js";$run.rule=3;avatarPupil.wgsl=`fn avatarPupil(kind: f32, x: f32, y: f32, rr: f32, turn: f32) -> f32 {
  if (kind < 0.5) {
    return (rr - 0.42);
  }
  if (kind < 1.5) {
    return (length(vec2f((2.8 * x), (0.55 * y))) - 0.42);
  }
  if (kind < 2.5) {
    return (length(vec2f((0.6 * x), (2.7 * y))) - 0.42);
  }
  if (kind < 3.5) {
    return (rr - (0.36 + (0.17 * cos((5.0 * atan2(x, (-y)))))));
  }
  let a: f32 = abs(x);
  let b: f32 = abs(y);
  if (kind < 4.5) {
    let h: f32 = (a / 0.46);
    let up: f32 = (((((-y) - 0.04) / 0.46) - (0.72 * sqrt(h))) + 0.18);
    return ((((h * h) + (up * up)) - 0.8) * 0.3);
  }
  if (kind < 5.5) {
    return (abs((rr - 0.42)) - 0.1);
  }
  if (kind < 6.5) {
    return min(max((a - 0.11), (b - 0.52)), max((b - 0.11), (a - 0.52)));
  }
  return select(1.0, max(((0.16 * sin((turn + (rr * 15.0)))) - 0.02), (rr - 0.8)), (kind < 7.5));
}`;
export function avatarPupil(kind, x, y, rr, turn) {
  if (kind < 0.5) return rr - 0.42;
  if (kind < 1.5) return Math.hypot(2.8 * x, 0.55 * y) - 0.42;
  if (kind < 2.5) return Math.hypot(0.6 * x, 2.7 * y) - 0.42;
  if (kind < 3.5) return rr - (0.36 + 0.17 * Math.cos(5 * Math.atan2(x, -y)));
  const a = Math.abs(x), b = Math.abs(y);
  if (kind < 4.5) { const h = a / 0.46, up = (-y - 0.04) / 0.46 - 0.72 * Math.sqrt(h) + 0.18; return (h * h + up * up - 0.8) * 0.3; }
  if (kind < 5.5) return Math.abs(rr - 0.42) - 0.1;
  if (kind < 6.5) return Math.min(Math.max(a - 0.11, b - 0.52), Math.max(b - 0.11, a - 0.52));
  return kind < 7.5 ? Math.max(0.16 * Math.sin(turn + rr * 15) - 0.02, rr - 0.8) : 1;
}
export const PUPIL = `${avatarPupil.wgsl}
fn headPupil(kind: u32, q: vec2f, rr: f32, turn: f32) -> f32 { return avatarPupil(f32(kind), q.x, q.y, rr, turn); }`;

;$run.rule=2;$module("avatar/pupils.js",$m,{});
