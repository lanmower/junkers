import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./arm.js";$run.rule=3;handBack.wgsl=`fn handStep_1b9jatj(a: f32, b: f32, x: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, ((x - a) / (b - a))));
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn handBack(a: f32) -> f32 {
  return (1.0 - handStep_1b9jatj(2.3, 3.14159265, abs(a)));
}`;handElbow.wgsl=`fn handElbow(ax: f32, ay: f32, az: f32, hx: f32, hy: f32, hz: f32, aa: f32, hh: f32, bb: f32, nx: f32, ny: f32, nz: f32) -> f32 {
  let qx: f32 = ((ay * hz) - (az * hy));
  let qy: f32 = ((az * hx) - (ax * hz));
  let qz: f32 = ((ax * hy) - (ay * hx));
  let wx: f32 = ((ay * qz) - (az * qy));
  let wy: f32 = ((az * qx) - (ax * qz));
  let wz: f32 = ((ax * qy) - (ay * qx));
  let g: f32 = sign(((bb * (hh + 0.03)) + (hh * aa)));
  let qq: f32 = (((qx * qx) + (qy * qy)) + (qz * qz));
  let r: f32 = (1.0 + ((g * (((qx * nx) + (qy * ny)) + (qz * nz))) / max(0.000001, sqrt(qq))));
  let d: f32 = ((((-0.99958339) * g) * (((wx * nx) + (wy * ny)) + (wz * nz))) / max(0.000001, sqrt(((0.99750208 * qq) + (0.00249792 * (((wx * wx) + (wy * wy)) + (wz * wz)))))));
  let p: f32 = ((r * d) / ((d * d) + 1.0));
  return select(p, (p / (1.0 - (p / 0.6))), (p < 0.0));
}`;handHang.wgsl=`fn handStep_1b9jatj(a: f32, b: f32, x: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, ((x - a) / (b - a))));
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn handHang(x: f32, y: f32, z: f32, limber: f32) -> vec3f {
  let up: f32 = handStep_1b9jatj((-1.0), (-0.2), y);
  let over: f32 = (handStep_1b9jatj((-0.2), 0.7, (-x)) * (1.0 - up));
  let fore: f32 = (limber * handStep_1b9jatj((-0.2), 0.9, z));
  let low: f32 = (1.0 - up);
  let at: f32 = (1.0 - over);
  let hx: f32 = (((0.5 - (0.1 * fore)) * low) + (0.65 * up));
  let hy: f32 = ((((-0.38) - (0.62 * fore)) * low) - (0.95 * up));
  let hz: f32 = ((((1.14 * fore) - 1.0) * low) - (0.2 * up));
  return vec3f(((hx * at) + ((1.0 - (0.7 * over)) * over)), ((hy * at) + (((0.25 * over) - 0.35) * over)), ((hz * at) + (over * over)));
}`;

export function handStep(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
export function handHang(x, y, z, limber) {
  const up = handStep(-1, -0.2, y), over = handStep(-0.2, 0.7, -x) * (1 - up), fore = limber * handStep(-0.2, 0.9, z), low = 1 - up, at = 1 - over;
  const hx = (0.5 - 0.1 * fore) * low + 0.65 * up, hy = (-0.38 - 0.62 * fore) * low - 0.95 * up, hz = (1.14 * fore - 1) * low - 0.2 * up;
  return [hx * at + (1 - 0.7 * over) * over, hy * at + (0.25 * over - 0.35) * over, hz * at + over * over];
}


export const HAND_TWIST = 1.45, HAND_SHOULDER = 1, HAND_BEND = 1.2, HAND_SHARE = 0.5;

export function handBack(a) { return 1 - handStep(2.3, 3.14159265, Math.abs(a)); }


export function handTurn(fx, fy, fz, tx, ty, tz, x, y, z, side, straight) {
  const l = 1 / Math.max(1e-6, Math.sqrt(x * x + y * y + z * z)), nx = x * l, ny = y * l, nz = z * l, k = nx * fx + ny * fy + nz * fz, mx = nx - fx * k, my = ny - fy * k, mz = nz - fz * k, cx = (fy * tz - fz * ty) * side, cy = (fz * tx - fx * tz) * side, cz = (fx * ty - fy * tx) * side, most = HAND_TWIST + HAND_SHOULDER * straight;
  const a = Math.atan2(fx * (cy * mz - cz * my) + fy * (cz * mx - cx * mz) + fz * (cx * my - cy * mx), cx * mx + cy * my + cz * mz), can = handBack(a), b = -Math.asin(Math.min(1, Math.max(-1, k)));
  return [Math.min(most, Math.max(-most, a)) * can * handStep(0.05, 0.3, Math.sqrt(mx * mx + my * my + mz * mz)), Math.min(HAND_BEND, Math.max(-HAND_BEND, b)) * can];
}




export const HAND_LIFTS = 1, HAND_TUCKS = 0.6;
export function handElbow(ax, ay, az, hx, hy, hz, aa, hh, bb, nx, ny, nz) {
  const qx = ay * hz - az * hy, qy = az * hx - ax * hz, qz = ax * hy - ay * hx, wx = ay * qz - az * qy, wy = az * qx - ax * qz, wz = ax * qy - ay * qx, g = Math.sign(bb * (hh + 0.03) + hh * aa), qq = qx * qx + qy * qy + qz * qz;
  const r = 1 + (g * (qx * nx + qy * ny + qz * nz)) / Math.max(1e-6, Math.sqrt(qq)), d = (-0.99958339 * g * (wx * nx + wy * ny + wz * nz)) / Math.max(1e-6, Math.sqrt(0.99750208 * qq + 0.00249792 * (wx * wx + wy * wy + wz * wz))), p = (r * d) / (d * d + 1 / (HAND_LIFTS * HAND_LIFTS));
  return p < 0 ? p / (1 - p / HAND_TUCKS) : p;
}

;$run.rule=2;$module("hands/arm.js",$m,{});
