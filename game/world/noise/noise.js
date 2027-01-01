noise2.wgsl=`fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
fn ease_1rvszf0(t: f32) -> f32 {
  return (((t * t) * t) * ((t * ((t * 6.0) - 15.0)) + 10.0));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn blend_1dsbcoh(a: f32, b: f32, t: f32) -> f32 {
  return ((a * (1.0 - t)) + (b * t));
}
fn corner2_1aqb5aq(i: i32, j: i32, x: f32, y: f32) -> f32 {
  let angle: f32 = ((((f32(lattice_bkbvx1(i, j, 7)) + 0.37) / 16.0) * 2.0) * 3.141592653589793);
  return ((((cos(angle) * 1.4142) * x) + ((sin(angle) * 1.4142) * y)) + 0.0);
}
fn lattice_bkbvx1(x: i32, y: i32, z: i32) -> u32 {
  var h: i32 = (((x * 668265261) ^ (y * 374761393)) ^ (z * 461845907));
  h = ((h ^ bitcast<i32>((bitcast<u32>(h) >> 15u))) * 739982445);
  return (bitcast<u32>(h) >> 28u);
}
fn noise2(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}`;const TURN = 0.37, REACH = 1.4142, FLAT_LAYER = 7, UNSIGNED_ZERO = 0;

function lattice(x, y, z) {
  let h = Math.imul(x, 668265261) ^ Math.imul(y, 374761393) ^ Math.imul(z, 461845907);
  h = Math.imul(h ^ (h >>> 15), 739982445);
  return h >>> 28;
}

const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const blend = (a, b, t) => a * (1 - t) + b * t;
const mix = (a, b, t) => a + (b - a) * t;

function corner2(i, j, x, y) {
  const angle = ((lattice(i, j, FLAT_LAYER) + TURN) / 16) * 2 * Math.PI;
  return Math.fround(Math.cos(angle) * REACH) * x + Math.fround(Math.sin(angle) * REACH) * y + UNSIGNED_ZERO;
}

function corner3(i, j, k, x, y, z) {
  const pick = lattice(i, j, k);
  let edge = pick;
  if (pick === 12) edge = 0;
  if (pick === 13) edge = 1;
  if (pick === 14) edge = 9;
  if (pick === 15) edge = 11;
  const first = edge & 1 ? -1 : 1, second = edge & 2 ? -1 : 1;
  if (edge < 4) return first * x + second * y + UNSIGNED_ZERO;
  if (edge < 8) return first * x + second * z + UNSIGNED_ZERO;
  return first * y + second * z + UNSIGNED_ZERO;
}

export function noise2(x, y) {
  const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = ease(a);
  return mix(blend(corner2(i, j, a, b), corner2(i + 1, j, a - 1, b), u), blend(corner2(i, j + 1, a, b - 1), corner2(i + 1, j + 1, a - 1, b - 1), u), ease(b));
}

function face(i, j, k, a, b, d, u, v) {
  return mix(mix(corner3(i, j, k, a, b, d), corner3(i + 1, j, k, a - 1, b, d), u), mix(corner3(i, j + 1, k, a, b - 1, d), corner3(i + 1, j + 1, k, a - 1, b - 1, d), u), v);
}

export function noise3(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = x - i, b = y - j, c = z - k, u = ease(a), v = ease(b);
  return mix(face(i, j, k, a, b, c, u, v), face(i, j, k + 1, a, b, c - 1, u, v), ease(c));
}
