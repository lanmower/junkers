import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skins.js";$run.rule=3;avatarFbm.wgsl=`fn avatarOctaves_19cep19(x: f32, y: f32, how: f32) -> f32 {
  var n: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 2) { break; }
      if ((i == 0) || (how >= 1.5)) {
        let m: f32 = noise2_1qkdzn1(select(((x * 2.1) + 5.3), x, (i == 0)), select(((y * 2.1) - 3.7), y, (i == 0)));
        n = (n + select(select((0.22 * m), (0.5 + (0.45 * m)), (i == 0)), m, (how < 1.5)));
      }
      continuing {
        i = i + 1;
      }
    }
  }
  return n;
}
fn noise2_1qkdzn1(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
fn avatarFbm(x: f32, y: f32) -> f32 {
  return avatarOctaves_19cep19(x, y, 2.0);
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
}`;avatarCover.wgsl=`const list_1qzx2ed: vec3f = vec3f(0.0, 0.0, 0.0);
const list_thpwkn: vec4f = vec4f(0.0, 0.0, 1.0, 0.0);
fn avatarAsks_13bg12l(k: f32, x: f32, y: f32) -> vec4f {
  let range: vec4f = RULES_1rwujkz[i32(min(37.0, max(0.0, k)))];
  let start: f32 = range[0];
  let count: f32 = range[1];
  var a: f32 = 0.0;
  var b: f32 = 0.0;
  var c: f32 = 0.0;
  var d: f32 = 0.0;
  if (count > 0.0) {
    a = avatarLayer_1672lze(k, 0.0, start, range[2], x, y, 0.0, 0.0);
  }
  if (count > 1.0) {
    b = avatarLayer_1672lze(k, 1.0, start, 0.0, x, y, a, 0.0);
  }
  if (count > 2.0) {
    c = avatarLayer_1672lze(k, 2.0, start, 0.0, x, y, a, b);
  }
  if (count > 3.0) {
    d = avatarLayer_1672lze(k, 3.0, start, 0.0, x, y, 0.0, 0.0);
  }
  return vec4f(a, b, c, d);
}
const RULES_1rwujkz: array<vec4f, 76> = array<vec4f, 76>(vec4f(38.0, 0.0, 0.0, 0.0), vec4f(38.0, 0.0, 0.0, 0.0), vec4f(38.0, 1.0, 0.0, 0.0), vec4f(39.0, 0.0, 0.0, 0.0), vec4f(39.0, 0.0, 0.0, 0.0), vec4f(39.0, 0.0, 0.0, 0.0), vec4f(39.0, 0.0, 0.0, 0.0), vec4f(39.0, 1.0, 0.0, 0.0), vec4f(40.0, 1.0, 0.0, 0.0), vec4f(41.0, 0.0, 0.0, 0.0), vec4f(41.0, 0.0, 0.0, 0.0), vec4f(41.0, 2.0, 2.0, 0.0), vec4f(43.0, 3.0, 4.0, 0.0), vec4f(46.0, 2.0, 0.0, 0.0), vec4f(48.0, 1.0, 0.0, 0.0), vec4f(49.0, 2.0, 0.0, 0.0), vec4f(51.0, 4.0, 0.0, 0.0), vec4f(55.0, 0.0, 0.0, 0.0), vec4f(55.0, 3.0, 0.0, 0.0), vec4f(58.0, 2.0, 0.0, 0.0), vec4f(60.0, 0.0, 0.0, 0.0), vec4f(60.0, 2.0, 0.0, 0.0), vec4f(62.0, 4.0, 0.0, 0.0), vec4f(66.0, 2.0, 0.0, 0.0), vec4f(68.0, 1.0, 0.0, 0.0), vec4f(69.0, 1.0, 0.0, 0.0), vec4f(70.0, 0.0, 0.0, 0.0), vec4f(70.0, 0.0, 0.0, 0.0), vec4f(70.0, 0.0, 0.0, 0.0), vec4f(70.0, 0.0, 0.0, 0.0), vec4f(70.0, 2.0, 0.0, 0.0), vec4f(72.0, 0.0, 0.0, 0.0), vec4f(72.0, 0.0, 0.0, 0.0), vec4f(72.0, 1.0, 0.0, 0.0), vec4f(73.0, 0.0, 0.0, 0.0), vec4f(73.0, 0.0, 0.0, 0.0), vec4f(73.0, 3.0, 0.0, 0.0), vec4f(76.0, 0.0, 0.0, 0.0), vec4f(0.7, 0.7, 3.0, 2.0), vec4f(6.0, 6.0, 0.0, 1.0), vec4f(0.9, 0.6, 0.0, 2.0), vec4f(0.35, 0.35, 0.0, 2.0), vec4f(0.8, 0.8, 9.0, 2.0), vec4f(0.5, 0.5, 0.0, 1.0), vec4f(0.5, 0.5, 8.0, 1.0), vec4f(0.6, 0.6, 0.0, 1.0), vec4f(0.6, 0.6, 5.0, 2.0), vec4f(7.0, 7.0, 0.0, 1.0), vec4f(2.0, 2.0, 0.0, 2.0), vec4f(1.0, 1.0, 0.0, 1.0), vec4f(1.0, 1.0, 5.0, 1.0), vec4f(1.3, 1.3, 0.0, 1.0), vec4f(1.3, 1.3, 4.0, 1.0), vec4f(0.35, 0.35, 2.0, 2.0), vec4f(3.1, 3.1, 0.0, 1.0), vec4f(1.9, 0.6, 0.0, 1.0), vec4f(1.1, 0.42, 0.0, 1.0), vec4f(1.8, 0.8, 7.0, 1.0), vec4f(0.45, 0.35, 0.0, 1.0), vec4f(0.7, 0.8, 3.0, 1.0), vec4f(0.8, 0.8, 0.0, 2.0), vec4f(5.0, 5.0, 0.0, 1.0), vec4f(1.2, 1.4, 0.0, 1.0), vec4f(1.2, 0.4, 0.0, 2.0), vec4f(1.1, 1.1, 6.0, 2.0), vec4f(4.0, 4.0, 0.0, 1.0), vec4f(0.8, 0.8, 1.0, 2.0), vec4f(9.0, 9.0, 0.0, 1.0), vec4f(0.0, 1.3, 0.5, 1.0), vec4f(0.6, 0.6, 0.0, 2.0), vec4f(0.5, 2.4, 0.0, 1.0), vec4f(1.6, 1.6, 0.0, 2.0), vec4f(3.0, 0.4, 0.0, 1.0), vec4f(0.4, 0.4, 0.0, 1.0), vec4f(0.35, 1.0, 0.0, 1.0), vec4f(0.4, 0.4, 5.0, 1.0));
fn avatarLayer_1672lze(k: f32, i: f32, start: f32, shift: f32, x: f32, y: f32, a: f32, b: f32) -> f32 {
  let p: vec4f = RULES_1rwujkz[i32((start + i))];
  var u: f32 = (x * p[0]);
  var v: f32 = (y * p[1]);
  if (i == 0.0) {
    v = (v + shift);
    if (k == 22.0) {
      let ix: f32 = floor(u);
      u = v;
      v = ix;
    }
  }
  if ((k == 18.0) && (i > 0.0)) {
    u = (u + (select(0.6, 0.35, (i == 1.0)) * a));
  }
  if (i == 1.0) {
    if (k == 19.0) {
      v = (floor(((v + (0.55 * a)) + ((0.2 * abs(x)) * 0.6))) * 3.1);
    }
    if (k == 22.0) {
      let ix: f32 = floor(u);
      u = (ix * 1.7);
      v = (v + avatarHash_1j47qj0(vec2f((ix + 0.5), 1.5)));
    }
    if (k == 36.0) {
      u = ((x - y) * p[0]);
      v = (floor(((x + y) + (0.3 * a))) * 3.1);
    }
  }
  if ((k == 12.0) && (i == 2.0)) {
    u = ((u + (0.9 * a)) * 1.2);
    v = ((v + (0.9 * b)) * 1.2);
  }
  return avatarOctaves_19cep19((u + p[2]), v, p[3]);
}
fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn avatarOctaves_19cep19(x: f32, y: f32, how: f32) -> f32 {
  var n: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 2) { break; }
      if ((i == 0) || (how >= 1.5)) {
        let m: f32 = noise2_1qkdzn1(select(((x * 2.1) + 5.3), x, (i == 0)), select(((y * 2.1) - 3.7), y, (i == 0)));
        n = (n + select(select((0.22 * m), (0.5 + (0.45 * m)), (i == 0)), m, (how < 1.5)));
      }
      continuing {
        i = i + 1;
      }
    }
  }
  return n;
}
fn noise2_1qkdzn1(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarPaved_12bm857(x: f32, y: f32) -> vec3f {
  var a: f32 = 9.0;
  var b: f32 = 9.0;
  var id: f32 = 0.0;
  let ix: f32 = floor(x);
  let iy: f32 = floor(y);
  {
    var j: i32 = (-1);
    loop {
      if !(j <= 1) { break; }
      {
        var i: i32 = (-1);
        loop {
          if !(i <= 1) { break; }
          let cx: f32 = (ix + f32(i));
          let cy: f32 = (iy + f32(j));
          let px: f32 = ((cx + 0.1) + (0.8 * avatarHash_1j47qj0(vec2f(((cx * 0.37) + 11.1), ((cy * 0.71) + 3.3)))));
          let py: f32 = ((cy + 0.1) + (0.8 * avatarHash_1j47qj0(vec2f(((cx * 0.53) + 7.7), ((cy * 0.29) + 5.9)))));
          let d: f32 = length(vec2f((px - x), (py - y)));
          if (d < a) {
            b = a;
            a = d;
            id = avatarHash_1j47qj0(vec2f(((cx * 0.91) + 2.2), ((cy * 0.47) + 8.8)));
          } else {
            if (d < b) {
              b = d;
            }
          }
          continuing {
            i = i + 1;
          }
        }
      }
      continuing {
        j = j + 1;
      }
    }
  }
  return vec3f((b - a), id, a);
}
fn avatarCover(kind: f32, x: f32, y: f32, w: f32) -> vec4f {
  let k0: f32 = floor((kind + 0.5));
  let o: vec4f = avatarAsks_13bg12l(k0, x, y);
  var c: vec3f = list_1qzx2ed;
  if ((((((k0 == 7.0) || (k0 == 10.0)) || (k0 == 14.0)) || (k0 == 15.0)) || (k0 == 16.0)) || (k0 == 20.0)) {
    let g: f32 = select(select(select(select(0.9, 0.45, (k0 == 16.0)), 0.75, (k0 == 15.0)), 0.6, (k0 == 14.0)), 0.8, (k0 == 7.0));
    let by: f32 = select(select(0.0, 0.35, (k0 == 16.0)), 0.3, (k0 == 15.0));
    c = avatarPaved_12bm857(((x * g) + (by * o[0])), ((y * select(g, 0.6, (k0 == 10.0))) + (by * o[1])));
  }
  var said: vec4f = list_thpwkn;
  if (k0 == 1.0) {
    let ix: f32 = floor((x * 3.0));
    let iy: f32 = floor((y * 3.0));
    let ox: f32 = avatarHash_1j47qj0(vec2f(ix, iy));
    let oy: f32 = avatarHash_1j47qj0(vec2f((ix + 7.3), (iy + 1.9)));
    let d: f32 = length(vec2f(((((x * 3.0) - ix) - 0.25) - (0.5 * ox)), ((((y * 3.0) - iy) - 0.25) - (0.5 * oy))));
    let on: i32 = select(0, 1, (avatarHash_1j47qj0(vec2f((ix + 3.1), (iy + 9.7))) > 0.45));
    said = vec4f(((f32(on) * (1.0 - smooth__1yus4sk((0.1 + (0.1 * ox)), ((0.2 + (0.1 * ox)) + w), d))) * 0.75), 0.0, 1.0, 0.0);
  }
  if (k0 == 2.0) {
    said = vec4f(smooth__1yus4sk(0.5, (0.54 + w), o[0]), 0.0, 1.0, 0.0);
  }
  if (k0 == 3.0) {
    let row: f32 = floor((y * 1.6));
    let fy: f32 = ((y * 1.6) - row);
    let off: f32 = ((row - (2.0 * floor((row / 2.0)))) * 0.5);
    let gx: f32 = (x + off);
    let fx: f32 = ((gx - floor(gx)) - 0.5);
    let r: f32 = length(vec2f((fx * 2.0), (1.0 - (fy * 1.1))));
    let in_: f32 = (1.0 - smooth__1yus4sk(0.9, (1.0 + w), r));
    let v: f32 = avatarHash_1j47qj0(vec2f((floor(gx) + 0.7), (row + 3.1)));
    said = vec4f(1.0, (((1.0 - in_) * 0.7) + (0.15 * v)), (0.77 + (in_ * ((0.39 - (0.16 * fy)) + (0.1 * (v - 0.5))))), 0.0);
  }
  if (k0 == 5.0) {
    var most: f32 = 0.0;
    var two: f32 = 0.0;
    var lit: f32 = 0.6;
    {
      var j: i32 = 1;
      loop {
        if !(j >= 0) { break; }
        let row: f32 = (floor((y * 0.9)) + f32(j));
        let fy: f32 = (((y * 0.9) - row) + (0.35 * f32(j)));
        let off: f32 = ((row - (2.0 * floor((row / 2.0)))) * 0.5);
        let gx: f32 = (x + off);
        let fx: f32 = ((gx - floor(gx)) - 0.5);
        let v: f32 = avatarHash_1j47qj0(vec2f((floor(gx) + 0.3), (row + 2.1)));
        let wide: f32 = (0.52 * pow(clamp__1izd6cj((fy * 1.1), 0.0001, 1.0), 0.42));
        let e: f32 = (1.0 - smooth__1yus4sk((wide - 0.1), ((wide + 0.02) + w), abs(fx)));
        let on: f32 = select(0.0, e, ((fy > 0.0) && (fy < 1.35)));
        let shaft: f32 = (1.0 - smooth__1yus4sk(0.015, (0.04 + w), abs(fx)));
        let barb: f32 = (0.5 + (0.5 * sin((((fy * 26.0) - (abs(fx) * 20.0)) * 1.4))));
        if (on > 0.01) {
          lit = mix__1mm36jn(lit, ((((0.74 + (0.26 * clamp__1izd6cj(fy, 0.0, 1.0))) + (0.1 * barb)) + (0.14 * (v - 0.5))) + (0.16 * shaft)), on);
          two = mix__1mm36jn(two, ((0.7 * (1.0 - smooth__1yus4sk(0.1, 0.5, fy))) + (0.25 * shaft)), on);
          most = max(most, on);
        }
        continuing {
          j = j - 1;
        }
      }
    }
    said = vec4f(1.0, two, (lit * mix__1mm36jn(0.8, 1.0, most)), 0.0);
  }
  if (k0 == 7.0) {
    let k: f32 = (1.0 - smooth__1yus4sk(0.02, (0.09 + w), c[0]));
    let n: f32 = o[0];
    said = vec4f(1.0, k, (((0.82 + (0.28 * c[1])) + (0.12 * n)) - (0.4 * k)), 0.0);
  }
  if (k0 == 8.0) {
    said = vec4f(1.0, smooth__1yus4sk(0.45, 0.8, o[0]), (0.85 + (0.35 * o[0])), 0.05);
  }
  if (k0 == 9.0) {
    let row: f32 = floor((y * 0.55));
    let off: f32 = ((row - (2.0 * floor((row / 2.0)))) * 0.45);
    let gx: f32 = ((x * 0.6) + off);
    let fx: f32 = (gx - floor(gx));
    let fy: f32 = ((y * 0.55) - row);
    let seam: f32 = min((min(fx, (1.0 - fx)) / 0.6), (min(fy, (1.0 - fy)) / 0.55));
    let k: f32 = (1.0 - smooth__1yus4sk(0.02, (0.06 + w), seam));
    let rv: f32 = (1.0 - smooth__1yus4sk(0.05, (0.08 + w), length(vec2f((abs((fx - 0.5)) - 0.38), (abs((fy - 0.5)) - 0.36)))));
    let v: f32 = avatarHash_1j47qj0(vec2f((floor(gx) + 1.3), (row + 5.1)));
    said = vec4f(1.0, max(k, (rv * 0.6)), (((0.9 + (0.2 * v)) - (0.5 * k)) + (0.2 * rv)), 0.0);
  }
  if (k0 == 10.0) {
    let k: f32 = (1.0 - smooth__1yus4sk(0.0, (0.06 + w), c[0]));
    let g: f32 = (c[2] * (0.6 + c[1]));
    said = vec4f(1.0, ((0.35 * c[1]) + (0.65 * k)), (((0.5 + (0.75 * c[1])) + (0.3 * k)) + (0.35 * smooth__1yus4sk(0.5, 0.9, g))), (0.15 * k));
  }
  if (k0 == 11.0) {
    let n: f32 = o[0];
    let m: f32 = o[1];
    let ix: f32 = floor((x * 2.6));
    let iy: f32 = floor((y * 2.6));
    let h: f32 = avatarHash_1j47qj0(vec2f((ix + 0.3), (iy + 0.9)));
    let d: f32 = length(vec2f(((((x * 2.6) - ix) - 0.2) - (0.6 * avatarHash_1j47qj0(vec2f(ix, (iy + 4.4))))), ((((y * 2.6) - iy) - 0.2) - (0.6 * avatarHash_1j47qj0(vec2f((ix + 6.6), iy))))));
    let star: f32 = select(0.0, (1.0 - smooth__1yus4sk(0.03, ((0.07 + ((0.12 * h) * h)) + w), d)), (h > 0.55));
    said = vec4f(1.0, (smooth__1yus4sk(0.42, 0.85, n) * smooth__1yus4sk(0.25, 0.7, m)), ((0.5 + (0.9 * smooth__1yus4sk(0.4, 0.9, n))) + (1.6 * star)), max(star, (0.35 * smooth__1yus4sk(0.5, 0.9, n))));
  }
  if (k0 == 12.0) {
    said = vec4f(smooth__1yus4sk(0.02, (0.1 + w), o[2]), 0.0, 1.0, 0.0);
  }
  if (k0 == 13.0) {
    let n: f32 = o[0];
    let g: f32 = o[1];
    said = vec4f(smooth__1yus4sk(0.4, 0.56, (n + (0.06 * g))), smooth__1yus4sk(0.55, 0.75, (n + (0.1 * g))), (0.9 + (0.25 * g)), 0.0);
  }
  if (k0 == 14.0) {
    let k: f32 = (1.0 - smooth__1yus4sk(0.0, (0.05 + w), c[0]));
    let n: f32 = o[0];
    said = vec4f(1.0, clamp__1izd6cj(((0.5 * n) + k), 0.0, 1.0), ((0.85 + (0.25 * n)) + (0.3 * k)), (0.1 * k));
  }
  if (k0 == 15.0) {
    let k: f32 = (1.0 - smooth__1yus4sk(0.02, 0.16, c[0]));
    said = vec4f(1.0, k, mix__1mm36jn((0.5 + (0.35 * c[1])), 1.5, k), k);
  }
  if (k0 == 16.0) {
    let n: f32 = o[2];
    let e: f32 = (0.02 + (((0.045 * smooth__1yus4sk(0.3, 0.7, n)) * o[3]) * o[3]));
    let k: f32 = (1.0 - smooth__1yus4sk(e, ((e + 0.035) + w), c[0]));
    said = vec4f((k * smooth__1yus4sk(0.3, 0.42, n)), (1.0 - smooth__1yus4sk(0.004, (e + 0.012), c[0])), 1.6, 1.0);
  }
  if (k0 == 17.0) {
    let ix: f32 = floor(x);
    let iy: f32 = floor(y);
    let fx: f32 = (x - ix);
    let fy: f32 = (y - iy);
    let h: f32 = avatarHash_1j47qj0(vec2f((ix + 0.5), (iy + 0.25)));
    let hx: f32 = avatarHash_1j47qj0(vec2f((ix - 0.5), (iy + 3.5)));
    let t: f32 = 0.03;
    var d: f32 = 9.0;
    if (h < 0.4) {
      d = abs((fx - 0.5));
    } else {
      if (h < 0.8) {
        d = select((abs(((fx - 0.5) - ((fy - 0.5) * f32(select((-1), 1, (hx > 0.5)))))) * 0.8), abs((fx - 0.5)), (fy < 0.5));
      }
    }
    if (hx > 0.55) {
      d = min(d, max(abs((fy - 0.5)), select((fx - 0.5), 0.0, (fx < 0.5))));
    }
    let pad: f32 = length(vec2f((fx - 0.5), (fy - 0.5)));
    let node: f32 = select(9.0, (abs((pad - 0.16)) - 0.02), (h > 0.72));
    let k: f32 = (1.0 - smooth__1yus4sk(t, ((t + 0.03) + w), min(d, node)));
    said = vec4f(k, select(0.3, 1.0, (node < t)), 1.5, 1.0);
  }
  if (k0 == 18.0) {
    let n: f32 = abs(o[1]);
    let g: f32 = (0.08 + (0.05 * o[0]));
    let k: f32 = max((1.0 - smooth__1yus4sk((0.2 * g), (g + w), n)), ((0.65 * (1.0 - smooth__1yus4sk(0.01, (0.07 + w), abs(o[2])))) * smooth__1yus4sk(0.5, 0.2, n)));
    said = vec4f((k * 0.85), (0.5 * k), 1.0, 0.0);
  }
  if (k0 == 19.0) {
    let n: f32 = (((y * 0.8) + (0.55 * o[0])) + ((0.2 * abs(x)) * 0.6));
    let f: f32 = (n - floor(n));
    let t: f32 = (0.3 + (0.22 * o[1]));
    said = vec4f(smooth__1yus4sk(t, ((t - 0.09) - w), (abs((f - 0.5)) * 1.15)), 0.0, 1.0, 0.0);
  }
  if (k0 == 20.0) {
    let r: f32 = c[2];
    let k: f32 = smooth__1yus4sk(0.46, 0.4, r);
    let hole: f32 = (smooth__1yus4sk(0.3, 0.22, r) * f32(select(0, 1, (c[1] > 0.3))));
    said = vec4f(k, hole, 1.0, 0.0);
  }
  if (k0 == 21.0) {
    let n: f32 = o[0];
    let g: f32 = o[1];
    said = vec4f((0.8 * smooth__1yus4sk(0.5, 0.75, (n + (0.1 * g)))), (0.5 + (0.5 * g)), 0.95, 0.0);
  }
  if (k0 == 22.0) {
    let ix: f32 = floor((x * 1.2));
    let fx: f32 = (((x * 1.2) - ix) - 0.5);
    let run: f32 = select(0.0, (smooth__1yus4sk(0.14, 0.07, abs((fx + (0.12 * o[0])))) * smooth__1yus4sk(0.1, 0.4, o[1])), (avatarHash_1j47qj0(vec2f((ix + 2.5), 7.5)) > 0.5));
    let s: f32 = smooth__1yus4sk(0.62, (0.66 + w), o[2]);
    said = vec4f(max(s, run), (0.4 * o[3]), 0.95, 0.0);
  }
  if (k0 == 23.0) {
    let n: f32 = o[0];
    let g: f32 = o[1];
    said = vec4f(smooth__1yus4sk(0.44, 0.56, (n + (0.12 * g))), smooth__1yus4sk((-0.2), 0.6, g), (0.8 + (0.4 * g)), 0.0);
  }
  if (k0 == 24.0) {
    let l: f32 = (0.5 + (0.5 * sin((y * 12.0))));
    let n: f32 = o[0];
    said = vec4f(0.75, (0.35 * l), ((0.9 + (0.5 * l)) + (0.4 * smooth__1yus4sk(0.5, 0.7, n))), 0.75);
  }
  if (k0 == 25.0) {
    said = vec4f(1.0, (0.5 * o[0]), (0.35 + (0.4 * o[0])), 0.0);
  }
  if (k0 == 26.0) {
    let u: f32 = ((x * 0.8) + (0.6 * sin(((y * 0.9) + 1.3))));
    let v: f32 = (y * 0.5);
    let row: f32 = floor(v);
    let f: f32 = (v - row);
    let a: f32 = abs(((u - floor(u)) - 0.5));
    let b: f32 = ((0.34 * pow(max(0.0001, sin((3.1416 * f))), 0.7)) * (0.6 + (0.4 * avatarHash_1j47qj0(vec2f((floor(u) + 0.2), row)))));
    let hook: f32 = (abs(((a - 0.26) - (0.16 * sin((f * 6.283))))) - 0.05);
    said = vec4f((1.0 - smooth__1yus4sk((-0.02), (0.03 + w), min((a - (b * 0.6)), hook))), 0.0, 1.0, 0.0);
  }
  if (k0 == 27.0) {
    let c: f32 = (0.5 * sin((y * 0.9)));
    let d: f32 = (abs((((x - c) - (2.0 * floor(((x - c) / 2.0)))) - 1.0)) - 0.06);
    let row: f32 = floor((y * 1.1));
    let f: f32 = (((y * 1.1) - row) - 0.5);
    let s: i32 = select((-1), 1, ((row - (2.0 * floor((row / 2.0)))) < 0.5));
    let lx: f32 = ((((((x - c) - (2.0 * floor(((x - c) / 2.0)))) - 1.0) * f32(s)) - 0.34) / 0.36);
    let ly: f32 = ((f / 0.36) + (0.4 * lx));
    let leaf: f32 = (abs(ly) - (0.75 * (1.0 - (lx * lx))));
    said = vec4f((1.0 - smooth__1yus4sk((-0.02), (0.05 + w), min(d, (leaf * 0.3)))), 0.0, 1.0, 0.0);
  }
  if (k0 == 28.0) {
    let r: f32 = floor((y * 0.9));
    let f: f32 = ((y * 0.9) - r);
    let gx: f32 = ((x * 0.8) + ((r - (2.0 * floor((r / 2.0)))) * 0.5));
    let fx: f32 = ((gx - floor(gx)) - 0.5);
    let rr: f32 = length(vec2f(fx, (f * 0.62)));
    let k: f32 = (abs((((rr * 5.0) - floor((rr * 5.0))) - 0.5)) - 0.2);
    said = vec4f((f32(select(0, 1, (rr < 0.52))) * (1.0 - smooth__1yus4sk((-0.04), (0.06 + (w * 4.0)), k))), 0.0, 1.0, 0.0);
  }
  if (k0 == 29.0) {
    let fx: f32 = abs(((x - floor(x)) - 0.5));
    let fy: f32 = abs(((y - floor(y)) - 0.5));
    let d: f32 = (fx + fy);
    let k: f32 = min(abs((d - 0.5)), min(abs((d - 0.28)), abs((max(fx, fy) - 0.12))));
    said = vec4f((1.0 - smooth__1yus4sk(0.03, (0.06 + w), k)), 0.0, 1.0, 0.0);
  }
  if (k0 == 30.0) {
    let k: f32 = (1.0 - smooth__1yus4sk(0.02, (0.1 + w), abs(o[0])));
    let s: f32 = smooth__1yus4sk(0.66, 0.72, o[1]);
    said = vec4f(max((0.5 * k), (0.4 * s)), 0.0, 0.85, 0.0);
  }
  if (k0 == 32.0) {
    let fx: f32 = ((x - floor(x)) - 0.5);
    let fy: f32 = ((y - floor(y)) - 0.5);
    said = vec4f((1.0 - smooth__1yus4sk(0.26, (0.3 + w), length(vec2f(fx, fy)))), 0.0, 1.0, 0.0);
  }
  if (k0 == 33.0) {
    said = vec4f(1.0, (0.2 + (0.2 * o[0])), (1.0 + (0.12 * o[0])), 0.0);
  }
  if (k0 == 34.0) {
    let ix: f32 = floor((x * 0.62));
    let iy: f32 = floor((y * 0.5));
    let h: f32 = avatarHash_1j47qj0(vec2f((ix + 0.4), (iy + 0.8)));
    let qx: f32 = (((x * 0.62) - ix) - 0.5);
    let qy: f32 = (((y * 0.5) - iy) - 0.5);
    let t: f32 = ((h - 0.65) * 3.0);
    let u: f32 = ((qx * cos(t)) + (qy * sin(t)));
    let v: f32 = ((qy * cos(t)) - (qx * sin(t)));
    let tip: f32 = clamp__1izd6cj((1.0 - (abs(v) / 0.42)), 0.0, 1.0);
    let wide: f32 = (0.075 * tip);
    let k: f32 = (((1.0 - smooth__1yus4sk((wide - 0.015), ((wide + 0.02) + (w * 0.5)), abs(u))) * smooth__1yus4sk(0.0, 0.14, tip)) * f32(select(0, 1, (h > 0.3))));
    let rim: f32 = (1.0 - smooth__1yus4sk((wide * 0.3), (wide * 0.75), abs(u)));
    said = vec4f(k, (1.0 - rim), 1.05, 0.0);
  }
  if (k0 == 35.0) {
    let row: f32 = floor((y * 0.55));
    let h: f32 = avatarHash_1j47qj0(vec2f((floor((x * 0.16)) + 0.3), (row + 0.7)));
    let fy: f32 = ((((y * 0.55) - row) - 0.5) - (0.06 * sin(((x * 0.7) + (row * 2.1)))));
    let seam: f32 = (1.0 - smooth__1yus4sk(0.03, (0.06 + w), abs(fy)));
    let gx: f32 = ((x * 2.6) + ((row - (2.0 * floor((row / 2.0)))) * 0.5));
    let fx: f32 = ((gx - floor(gx)) - 0.5);
    let tick: f32 = ((1.0 - smooth__1yus4sk(0.09, (0.15 + w), abs(fx))) * (1.0 - smooth__1yus4sk(0.16, 0.2, abs(fy))));
    let on: i32 = select(0, 1, (h > 0.25));
    said = vec4f((max((seam * 0.85), tick) * f32(on)), (seam * (1.0 - tick)), 1.0, 0.0);
  }
  if (k0 == 36.0) {
    let u: f32 = ((x + y) + (0.3 * o[0]));
    let s: f32 = (0.2 + (0.14 * o[1]));
    let g: f32 = ((x - y) + (0.3 * o[2]));
    let far: f32 = (1.0 - smooth__1yus4sk(0.3, 0.6, w));
    said = vec4f(((1.0 - smooth__1yus4sk((s - 0.05), ((s + 0.06) + w), abs(((u - floor(u)) - 0.5)))) * far), ((1.0 - smooth__1yus4sk(0.12, (0.24 + w), abs(((g - floor(g)) - 0.5)))) * far), 1.0, 0.0);
  }
  return said;
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
}`;avatarFlakes.wgsl=`fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarFlakes(at: vec3f, w: f32) -> vec4f {
  let n: i32 = select(select(4, 8, ((w * 1.3) < 0.125)), 16, ((w * 1.3) < 0.0625));
  let fills: f32 = min(1.0, (1.0 / ((1.3 * w) * f32(n))));
  let x: f32 = (at[0] * f32(n));
  let y: f32 = (at[1] * f32(n));
  let z: f32 = (at[2] * f32(n));
  let ix: f32 = floor(x);
  let iy: f32 = floor(y);
  let iz: f32 = floor(z);
  let h: f32 = avatarHash_1j47qj0(vec2f(((ix + 0.1) + (iz * 0.37)), ((iy + 0.6) + (iz * 0.73))));
  return vec4f(select(0.0, (1.0 - smooth__1yus4sk(0.3, (0.5 + ((0.5 * w) * f32(n))), length(vec2f(length(vec2f(((x - ix) - 0.5), ((y - iy) - 0.5))), ((z - iz) - 0.5))))), (h > 0.6)), ((h - 0.6) / 0.4), avatarHash_1j47qj0(vec2f((ix + (iz * 0.61)), ((iy + 2.2) + (iz * 0.29)))), (fills * fills));
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarWhere.wgsl=`fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
fn avatarHas_31zbb0(bits: i32, v: i32) -> f32 {
  return f32(select(0, 1, ((bits & v) != 0)));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn avatarWhere(bits: f32, limb: f32, side: f32, a: f32, b: f32, soft: f32) -> f32 {
  let s: f32 = (0.012 + (0.07 * soft));
  let tail: i32 = select(0, 1, ((limb < (-1.5)) || ((limb > 2.1) && (limb < 2.4))));
  let r: i32 = select(2, 1, (side > 0.0));
  var k: f32 = 0.0;
  if (limb > 2.5) {
    k = mix__1mm36jn(max(avatarHas_31zbb0(jsInt(bits), 1), (avatarHas_31zbb0(jsInt(bits), 262144) * (1.0 - smooth__1yus4sk(0.07, 0.09, abs(a))))), avatarHas_31zbb0(jsInt(bits), 2), (1.0 - smooth__1yus4sk(1.455, 1.475, b)));
  } else {
    if (limb < 0.5) {
      let front: f32 = smooth__1yus4sk(0.2, 0.28, (abs(a) * (1.0 - (min(limb, 0.0) * f32((1 - tail))))));
      let back: f32 = (avatarHas_31zbb0(jsInt(bits), 32) * front);
      let e: f32 = smooth__1yus4sk((1.39 - s), (1.39 + s), b);
      let c: f32 = smooth__1yus4sk((1.13 - s), (1.13 + s), b);
      let w: f32 = smooth__1yus4sk((0.98 - s), (0.98 + s), b);
      k = (avatarHas_31zbb0(jsInt(bits), 2) * e);
      k = (k + ((max((avatarHas_31zbb0(jsInt(bits), 4) * (1.0 - front)), back) * c) * (1.0 - e)));
      k = (k + ((max((avatarHas_31zbb0(jsInt(bits), (8 - (4 * tail))) * (1.0 - front)), back) * w) * (1.0 - c)));
      k = (k + (avatarHas_31zbb0(jsInt(bits), 16) * (1.0 - w)));
    } else {
      if (limb < 1.5) {
        let e: f32 = smooth__1yus4sk((0.255 - s), (0.255 + s), b);
        let w: f32 = smooth__1yus4sk((0.485 - s), (0.485 + s), b);
        k = ((avatarHas_31zbb0(jsInt(bits), (64 * r)) * smooth__1yus4sk((-0.2), (-0.18), b)) * (1.0 - e));
        k = (k + ((avatarHas_31zbb0(jsInt(bits), (256 * r)) * e) * (1.0 - w)));
        k = (k + (avatarHas_31zbb0(jsInt(bits), (1024 * r)) * w));
      } else {
        let e: f32 = smooth__1yus4sk((0.5 - s), (0.5 + s), b);
        let w: f32 = smooth__1yus4sk((0.12 - s), (0.12 + s), b);
        k = (avatarHas_31zbb0(jsInt(bits), (4096 * r)) * e);
        k = (k + ((avatarHas_31zbb0(jsInt(bits), (16384 * r)) * w) * (1.0 - e)));
        k = (k + (avatarHas_31zbb0(jsInt(bits), (65536 * r)) * (1.0 - w)));
      }
    }
  }
  k = min(max(k, (((f32(tail) * avatarHas_31zbb0(jsInt(bits), 8)) * (1.0 - smooth__1yus4sk(0.085, 0.115, abs(a)))) * (1.0 - smooth__1yus4sk((1.39 - s), (1.39 + s), b)))), 1.0);
  let across: f32 = select((a * 20.0), side, ((limb > 0.5) && (limb < 2.5)));
  k = max(k, (avatarHas_31zbb0(jsInt(bits), 524288) * smooth__1yus4sk(((-soft) - 0.02), (soft + 0.02), across)));
  return max(k, (avatarHas_31zbb0(jsInt(bits), 1048576) * smooth__1yus4sk((soft + 0.02), ((-soft) - 0.02), across)));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
fn avatarHas(bits: f32, v: f32) -> f32 {
  return f32(select(0, 1, ((jsInt(bits) & jsInt(v)) != 0)));
}`;avatarMark.wgsl=`const list_1qzx2ed: vec3f = vec3f(0.0, 0.0, 0.0);
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn noise2_1qkdzn1(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
fn avatarFbm_147bgrm(x: f32, y: f32) -> f32 {
  return avatarOctaves_19cep19(x, y, 2.0);
}
fn avatarOctaves_19cep19(x: f32, y: f32, how: f32) -> f32 {
  var n: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 2) { break; }
      if ((i == 0) || (how >= 1.5)) {
        let m: f32 = noise2_1qkdzn1(select(((x * 2.1) + 5.3), x, (i == 0)), select(((y * 2.1) - 3.7), y, (i == 0)));
        n = (n + select(select((0.22 * m), (0.5 + (0.45 * m)), (i == 0)), m, (how < 1.5)));
      }
      continuing {
        i = i + 1;
      }
    }
  }
  return n;
}
fn avatarMark(kind: f32, x: f32, y: f32) -> vec3f {
  let ax: f32 = abs(x);
  let eye: f32 = length(vec2f(((ax - 51.0) / 33.0), ((y + 8.0) / 27.0)));
  let face: f32 = length(vec2f((ax / 118.0), ((y + 55.0) / 112.0)));
  let n: f32 = noise2_1qkdzn1((x * 0.05), (y * 0.05));
  let nose: f32 = max((abs((y + 44.0)) - 15.0), (((ax * 1.4) - 12.0) + ((y + 44.0) * (-0.25))));
  let mouth: f32 = length(vec2f((ax / 48.0), ((y + 112.0) / 17.0)));
  let base: f32 = smooth__1yus4sk(1.02, 0.94, (face + (0.03 * n)));
  if (kind == 1.0) {
    let sock: f32 = smooth__1yus4sk(1.12, 1.0, (eye + (0.05 * n)));
    let nz: f32 = smooth__1yus4sk(2.0, (-2.0), nose);
    let line: f32 = (smooth__1yus4sk(3.2, 1.6, abs(((y + 111.0) + ((0.0016 * ax) * ax)))) * smooth__1yus4sk(88.0, 80.0, ax));
    let q: f32 = (((ax / 12.0) - floor((ax / 12.0))) - 0.5);
    let tooth: f32 = ((smooth__1yus4sk(0.16, 0.06, abs(q)) * smooth__1yus4sk(17.0, 13.0, abs((y + 111.0)))) * smooth__1yus4sk(84.0, 74.0, ax));
    let hollow: f32 = (smooth__1yus4sk(1.1, 0.75, length(vec2f(((ax - 84.0) / 20.0), ((y + 88.0) / 34.0)))) * 0.85);
    return vec3f(base, max(max(sock, nz), max(max(line, tooth), hollow)), 0.0);
  }
  if (kind == 2.0) {
    let sp: f32 = smooth__1yus4sk(1.15, 0.95, eye);
    let drop: f32 = ((smooth__1yus4sk(5.0, 2.0, abs(((ax - 51.0) + (0.06 * (y + 60.0))))) * smooth__1yus4sk((-120.0), (-60.0), y)) * smooth__1yus4sk((-6.0), (-18.0), y));
    let up: f32 = ((smooth__1yus4sk(6.0, 2.0, abs((ax - 51.0))) * smooth__1yus4sk(6.0, 12.0, y)) * smooth__1yus4sk(58.0, 26.0, y));
    return vec3f((base * 0.95), max(max(sp, max(drop, up)), smooth__1yus4sk(1.25, 1.05, mouth)), 0.0);
  }
  if (kind == 3.0) {
    let dia: f32 = smooth__1yus4sk(1.06, 0.96, ((abs((ax - 51.0)) / 24.0) + (abs((y + 8.0)) / 52.0)));
    let nz: f32 = smooth__1yus4sk(1.1, 0.95, length(vec2f((ax / 24.0), ((y + 54.0) / 22.0))));
    let mo: f32 = smooth__1yus4sk(1.12, 1.0, length(vec2f((ax / (66.0 + (0.12 * (y + 112.0)))), ((((y + 112.0) - ((0.0035 * ax) * ax)) + 6.0) / 27.0))));
    return vec3f(base, 0.0, max(max(dia, nz), mo));
  }
  if ((kind == 4.0) || (kind == 5.0)) {
    let w: vec3f = vec3f(abs(((y + 84.0) - ((ax - 40.0) * 0.12))), abs((y + 92.0)), abs(((y + 100.0) + ((ax - 40.0) * 0.12))));
    let wh: f32 = ((smooth__1yus4sk(1.9, 0.8, min(w[0], min(w[1], w[2]))) * smooth__1yus4sk(34.0, 40.0, ax)) * smooth__1yus4sk(112.0, 100.0, ax));
    let nz: f32 = smooth__1yus4sk(1.08, 0.94, length(vec2f((ax / 15.0), ((y + 54.0) / 11.0))));
    let muz: f32 = smooth__1yus4sk(1.06, 0.92, length(vec2f((ax / 44.0), ((y + 96.0) / 34.0))));
    if (kind == 4.0) {
      return vec3f((muz * 0.9), max(max(wh, nz), ((smooth__1yus4sk(2.6, 1.0, abs((ax - 10.0))) * smooth__1yus4sk(18.0, 26.0, y)) * smooth__1yus4sk(56.0, 44.0, y))), 0.0);
    }
    if (kind == 5.0) {
      return vec3f(max((base * 0.9), (muz * 0.9)), max(max(wh, nz), max(((smooth__1yus4sk(3.5, 1.5, abs(((ax - 14.0) - (0.1 * y)))) * smooth__1yus4sk(10.0, 20.0, y)) * smooth__1yus4sk(64.0, 50.0, y)), max((smooth__1yus4sk(4.5, 2.0, abs(((y + 20.0) + (0.45 * (ax - 92.0))))) * smooth__1yus4sk(72.0, 82.0, ax)), (smooth__1yus4sk(4.5, 2.0, abs(((y + 52.0) + (0.3 * (ax - 92.0))))) * smooth__1yus4sk(74.0, 84.0, ax))))), (1.0 - muz));
    }
  }
  if (kind == 6.0) {
    let ch: f32 = (smooth__1yus4sk((-30.0), (-44.0), ((y - (0.55 * (ax - 60.0))) + (4.0 * n))) * base);
    let nz: f32 = smooth__1yus4sk(1.08, 0.94, length(vec2f((ax / 15.0), ((y + 54.0) / 12.0))));
    return vec3f(base, nz, (1.0 - smooth__1yus4sk(0.0, 1.0, ch)));
  }
  if (kind == 7.0) {
    let m: f32 = smooth__1yus4sk(1.06, 0.94, length(vec2f(((ax - 50.0) / 52.0), (((y + 10.0) + (0.2 * (ax - 50.0))) / 30.0))));
    return vec3f(m, m, 0.0);
  }
  if (kind == 8.0) {
    let m: f32 = smooth__1yus4sk(1.06, 0.95, length(vec2f(((ax - 53.0) / 38.0), (((y + 14.0) + (0.25 * (ax - 53.0))) / 36.0))));
    let nz: f32 = smooth__1yus4sk(1.08, 0.94, length(vec2f((ax / 18.0), ((y + 54.0) / 13.0))));
    return vec3f(base, max(m, nz), 0.0);
  }
  if (kind == 9.0) {
    let p: f32 = smooth__1yus4sk(1.06, 0.95, length(vec2f(((x - 52.0) / 46.0), ((y + 6.0) / 46.0))));
    let nz: f32 = smooth__1yus4sk(1.08, 0.95, length(vec2f((ax / 24.0), ((y + 52.0) / 18.0))));
    let muz: f32 = smooth__1yus4sk(1.06, 0.92, length(vec2f((ax / 46.0), ((y + 92.0) / 40.0))));
    return vec3f(max(max(p, (muz * 0.8)), nz), max((p * 0.75), nz), 0.0);
  }
  if (kind == 10.0) {
    let b: f32 = min(abs((y + 46.0)), min(abs((y + 62.0)), abs((y + 78.0))));
    let k: f32 = ((smooth__1yus4sk(4.6, 3.2, (b + (0.7 * n))) * smooth__1yus4sk(44.0, 50.0, ax)) * smooth__1yus4sk(104.0, 96.0, ax));
    let f: f32 = ((smooth__1yus4sk(4.0, 2.6, abs(x)) * smooth__1yus4sk(10.0, 16.0, y)) * smooth__1yus4sk(58.0, 50.0, y));
    return vec3f(max(k, f), 0.0, f);
  }
  if (kind == 11.0) {
    let k: f32 = (smooth__1yus4sk(27.0, 23.0, (abs((y + 8.0)) + (2.5 * n))) * smooth__1yus4sk(124.0, 116.0, ax));
    return vec3f(k, 0.0, 0.0);
  }
  if (kind == 12.0) {
    let w: f32 = abs((((ax - 49.0) - (0.03 * (y + 60.0))) - (2.0 * noise2_1qkdzn1((y * 0.06), 3.0))));
    let w2: f32 = abs(((ax - 60.0) - (2.0 * noise2_1qkdzn1((y * 0.05), 9.0))));
    return vec3f(((max(smooth__1yus4sk(5.0, 2.0, w), ((0.8 * smooth__1yus4sk(3.4, 1.2, w2)) * smooth__1yus4sk((-90.0), (-70.0), y))) * smooth__1yus4sk((-140.0), (-118.0), y)) * smooth__1yus4sk((-18.0), (-26.0), y)), 0.0, 0.0);
  }
  if (kind == 13.0) {
    let a: f32 = (smooth__1yus4sk(6.0, 2.0, abs(((x - 5.0) - (2.0 * noise2_1qkdzn1((y * 0.08), 2.0))))) * smooth__1yus4sk((-66.0), (-60.0), ((-abs((y + 78.0))) - 46.0)));
    let m: f32 = ((smooth__1yus4sk(5.5, 2.5, abs(((x - 34.0) - (3.0 * noise2_1qkdzn1((y * 0.06), 5.0))))) * smooth__1yus4sk((-112.0), (-118.0), y)) * smooth__1yus4sk((-178.0), (-150.0), y));
    let s: f32 = smooth__1yus4sk(0.74, 0.77, avatarFbm_147bgrm(((x * 0.045) + 2.0), (y * 0.045)));
    let d: f32 = (((smooth__1yus4sk(4.5, 2.0, abs(((ax - 92.0) - (3.0 * noise2_1qkdzn1((y * 0.05), 8.0))))) * smooth__1yus4sk((-120.0), (-60.0), y)) * f32(select(0, 1, (x > 0.0)))) * smooth__1yus4sk(40.0, 20.0, y));
    return vec3f(max(max(a, max(m, d)), ((s * base) * 0.9)), (0.3 * n), 0.0);
  }
  if (kind == 14.0) {
    let k: f32 = smooth__1yus4sk(1.5, 0.8, (length(vec2f(((x - 51.0) / 34.0), ((y + 8.0) / 28.0))) + (0.25 * n)));
    return vec3f((0.75 * k), smooth__1yus4sk(1.2, 0.7, (eye + (0.2 * n))), 0.0);
  }
  if (kind == 15.0) {
    let b: f32 = smooth__1yus4sk(1.25, 0.8, length(vec2f(((ax - 49.0) / 30.0), ((y + 33.0) / 10.0))));
    let r: f32 = (smooth__1yus4sk(1.35, 1.0, eye) * 0.35);
    return vec3f(max((0.6 * b), r), 0.0, 0.0);
  }
  if (kind == 16.0) {
    let f1: f32 = ((0.6 * (0.55 + (0.45 * n))) * max((smooth__1yus4sk(2.6, 0.5, abs(((y - 23.0) - (2.5 * sin((x * 0.06)))))) * smooth__1yus4sk(64.0, 38.0, ax)), (smooth__1yus4sk(2.6, 0.5, abs(((y - 36.0) - (2.5 * sin(((x * 0.05) + 1.0)))))) * smooth__1yus4sk(44.0, 20.0, ax))));
    let na: f32 = (((0.6 * smooth__1yus4sk(7.0, 1.5, abs(((ax - 34.0) - (0.48 * ((-y) - 62.0)))))) * smooth__1yus4sk((-62.0), (-72.0), y)) * smooth__1yus4sk((-112.0), (-96.0), y));
    let bag: f32 = (((0.5 * smooth__1yus4sk(7.0, 1.5, abs(((y + 22.0) + (0.42 * (ax - 24.0)))))) * smooth__1yus4sk(26.0, 36.0, ax)) * smooth__1yus4sk(64.0, 46.0, ax));
    let cr: f32 = (((0.7 * max(smooth__1yus4sk(3.2, 0.6, abs(((y + 8.0) - (0.4 * (ax - 88.0))))), max(smooth__1yus4sk(3.2, 0.6, abs((y + 8.0))), smooth__1yus4sk(3.2, 0.6, abs(((y + 8.0) + (0.4 * (ax - 88.0)))))))) * smooth__1yus4sk(82.0, 88.0, ax)) * smooth__1yus4sk(104.0, 96.0, ax));
    return vec3f((0.62 * max(max(f1, na), max(bag, cr))), 0.0, 0.0);
  }
  if (kind == 17.0) {
    let up: f32 = length(vec2f(((ax - 62.0) / 48.0), ((y - 12.0) / 34.0)));
    let lo: f32 = length(vec2f(((ax - 56.0) / 36.0), ((y + 46.0) / 26.0)));
    let w: f32 = min(up, lo);
    let k: f32 = smooth__1yus4sk(1.04, 0.98, w);
    let rim: f32 = (k * smooth__1yus4sk(0.82, 0.88, w));
    return vec3f(k, rim, ((1.0 - rim) * smooth__1yus4sk(0.45, 0.75, select((up * 0.95), lo, (lo < up)))));
  }
  if (kind == 18.0) {
    let q: f32 = (floor(((ax / 9.0) + 0.5)) * 9.0);
    let d: f32 = length(vec2f((ax - q), (((y + 30.0) - (0.3 * (q - 60.0))) - (8.0 * sin((q * 0.06))))));
    let k: f32 = ((smooth__1yus4sk(3.2, 2.2, d) * smooth__1yus4sk(28.0, 36.0, ax)) * smooth__1yus4sk(108.0, 100.0, ax));
    let l: f32 = ((smooth__1yus4sk(2.4, 1.2, abs(((y - 14.0) - (0.28 * (ax - 60.0))))) * smooth__1yus4sk(30.0, 40.0, ax)) * smooth__1yus4sk(112.0, 100.0, ax));
    return vec3f(max(k, l), 0.0, l);
  }
  if (kind == 19.0) {
    let sock: f32 = smooth__1yus4sk(1.2, 0.8, (eye + (0.1 * n)));
    let v: f32 = (smooth__1yus4sk(3.0, 1.0, abs(((ax - 26.0) - (0.4 * (y - 10.0))))) * smooth__1yus4sk(2.0, 12.0, y));
    let ch: f32 = smooth__1yus4sk(1.0, 0.6, length(vec2f(((ax - 88.0) / 24.0), ((y + 70.0) / 40.0))));
    return vec3f((base * 0.85), max(sock, max(v, (0.7 * ch))), 0.0);
  }
  if (kind == 20.0) {
    let ck: f32 = smooth__1yus4sk(1.05, 0.9, length(vec2f(((ax - 72.0) / 22.0), ((y + 62.0) / 22.0))));
    let j: f32 = (smooth__1yus4sk(2.0, 1.0, abs((ax - 22.0))) * smooth__1yus4sk((-116.0), (-122.0), y));
    return vec3f(max((0.6 * ck), j), j, ck);
  }
  if (kind == 21.0) {
    let seam: f32 = min(abs(((ax - 84.0) + (0.1 * (y + 60.0)))), min((abs(((y + 78.0) - (0.5 * ax))) + f32(select(0, 20, (ax < 30.0)))), (abs((y - 24.0)) + f32(select(0, 9, (ax > 70.0))))));
    let k: f32 = smooth__1yus4sk(2.2, 0.9, seam);
    let dot_: f32 = smooth__1yus4sk(3.4, 2.4, length(vec2f((ax - 84.0), (y + 20.0))));
    return vec3f(max(k, dot_), k, dot_);
  }
  if (kind == 22.0) {
    let mz: f32 = (((0.9 * smooth__1yus4sk((-24.0), (-66.0), y)) * smooth__1yus4sk(52.0, 28.0, ax)) * smooth__1yus4sk((-150.0), (-118.0), y));
    let sp: f32 = smooth__1yus4sk(12.0, 6.0, min(min(length(vec2f((ax - 20.0), (y - 36.0))), length(vec2f((ax - 50.0), (y - 40.0)))), min(length(vec2f((ax - 58.0), (y + 44.0))), length(vec2f((ax - 72.0), (y + 58.0))))));
    return vec3f(mz, max((0.8 * smooth__1yus4sk(0.95, 0.7, eye)), sp), 0.0);
  }
  return list_1qzx2ed;
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
}
fn avatarOctaves_19cep19(x: f32, y: f32, how: f32) -> f32 {
  var n: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 2) { break; }
      if ((i == 0) || (how >= 1.5)) {
        let m: f32 = noise2_1qkdzn1(select(((x * 2.1) + 5.3), x, (i == 0)), select(((y * 2.1) - 3.7), y, (i == 0)));
        n = (n + select(select((0.22 * m), (0.5 + (0.45 * m)), (i == 0)), m, (how < 1.5)));
      }
      continuing {
        i = i + 1;
      }
    }
  }
  return n;
}
fn noise2_1qkdzn1(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
fn avatarFbm(x: f32, y: f32) -> f32 {
  return avatarOctaves_19cep19(x, y, 2.0);
}`;avatarOnBody.wgsl=`fn noise2_1qkdzn1(x: f32, y: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let u: f32 = ease_1rvszf0(a);
  return mix__1mm36jn(blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt(j), a, b), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt(j), (a - 1.0), b), u), blend_1dsbcoh(corner2_1aqb5aq(jsInt(i), jsInt((j + 1.0)), a, (b - 1.0)), corner2_1aqb5aq(jsInt((i + 1.0)), jsInt((j + 1.0)), (a - 1.0), (b - 1.0)), u), ease_1rvszf0(b));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarOnBody(arm: f32, leg: f32, x: f32, y: f32, z: f32, shX: f32, shY: f32, armK: f32, hipX: f32, tb: f32, tk: f32, lb: f32, lk: f32, wide: f32) -> vec4f {
  let side: i32 = select((-1), 1, (x >= 0.0));
  let ax: f32 = abs(x);
  var said: vec4f = vec4f(0.0, f32(side), 0.0, (tb + (tk * y)));
  if ((arm > 0.75) || ((arm > 0.25) && ((arm + (0.22 * noise2_1qkdzn1((y * 46.0), ((z * 46.0) + (x * 31.0))))) > 0.5))) {
    let d: f32 = ((ax - shX) * 0.7071);
    let e: f32 = ((y - shY) * 0.7071);
    said = vec4f(1.0, f32(side), (atan2((z + 0.01), (d + e)) * 0.05), ((d - e) / armK));
  } else {
    if (leg > 0.5) {
      said = vec4f(2.0, f32(side), (atan2(((ax - hipX) * f32(side)), (z + 0.01)) * select(0.08, 0.15, (hipX < 0.001))), (lb + (lk * y)));
    } else {
      said[2] = (atan2(x, (z + 0.012)) * mix__1mm36jn(0.15, 0.06, smooth__1yus4sk(1.36, 1.43, said[3])));
    }
  }
  return said;
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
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
}`;avatarAlong.wgsl=`fn avatarAlong(limb: f32, b: f32, hipX: f32, tb: f32, tk: f32, lb: f32, lk: f32) -> f32 {
  return select(b, (tb + ((tk * (b - lb)) / lk)), (((limb > 1.5) && (limb < 2.5)) && (hipX < 0.001)));
}`;avatarOnCloth.wgsl=`fn avatarOnCloth(a: f32, r: f32, round_: f32) -> vec2f {
  let l: f32 = abs(a);
  let k: f32 = (min(l, ((3.1416 * round_) - l)) * max(1.0, (r / round_)));
  return vec2f(select(k, (-k), (a < 0.0)), max(0.0, (r - 0.6)));
}`;avatarAsLimb.wgsl=`fn avatarAsLimb(stood: f32, limb: f32) -> f32 {
  return select(select(select(2.25, (-2.0), (limb < 0.5)), (-1.0), (stood < 2.5)), limb, (((stood < 1.5) || (limb > 2.5)) || ((limb > 0.5) && ((stood < 2.5) || (limb < 1.5)))));
}`;avatarDyed.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarDyed(share: f32, way: f32) -> vec3f {
  return vec3f((1.0 - smooth__1yus4sk(0.1, 0.32, (share + (0.05 * way)))), smooth__1yus4sk(0.4, 0.85, (share + (0.08 * way))), smooth__1yus4sk(0.26, 0.34, way));
}`;



"no things";
import { clamp, smooth, mix, mix8, pack8, unpack8, headMarked, J0, BI, BONES, PRINT, FABRIC as FB, FABRICS } from "./person.js";
import { PAINTS, COVERMARK, COVERS, COVERSTUFF, OVERS, LOOKN, PLACES, SKINS } from "./covers.js";
import { CHAINS, RINGS, SOFTS } from "./soft.js";
import { TOES } from "./toes.js";
import * as rigged from "./rigged.js";
import { PRINTS } from "./glimpse.js";
import { avatarHash, avatarPrint, avatarPlain, avatarWeb, avatarFlower } from "./prints.js";
import { STUFF, listed as stuffs } from "./stuffs.js";
import { noise2 } from "../noise/noise.js";
import { dear } from "../light/budget.mjs";
export const headInk = "(((u32(avatar_ink(k)) >> 2u) | u32(avatar_paint(k))) & 3u)";

export const glints = `fn avatarGlints() -> bool { return (gpuBenchmark <= ${Math.min(dear.benchmark, 3.4028234e38)}); }
fn avatarGlints_plainer() -> bool { return false; }`;

export function avatarFbm(x, y) { return avatarOctaves(x, y, 2); }

export function avatarOctaves(x, y, how) { let n = 0; for (let i = 0; i < 2; i++) { if (i === 0 || how >= 1.5) { const m = noise2(i === 0 ? x : x * 2.1 + 5.3, i === 0 ? y : y * 2.1 - 3.7); n += how < 1.5 ? m : i === 0 ? 0.5 + 0.45 * m : 0.22 * m; } } return n; }


const LAYERS = {
  patches: [[0.7, 0.7, 3, 2]],
  stone: [[6, 6, 0, 1]],
  slime: [[0.9, 0.6, 0, 2]],
  galaxy: [[0.35, 0.35, 0, 2], [0.8, 0.8, 9, 2]],
  ink: [[0.5, 0.5, 0, 1], [0.5, 0.5, 8, 1], [0.6, 0.6, 0, 1]],
  rust: [[0.6, 0.6, 5, 2], [7, 7, 0, 1]],
  ice: [[2, 2, 0, 2]],
  lava: [[1, 1, 0, 1], [1, 1, 5, 1]],
  cracks: [[1.3, 1.3, 0, 1], [1.3, 1.3, 4, 1], [0.35, 0.35, 2, 2], [3.1, 3.1, 0, 1]],
  veins: [[1.9, 0.6, 0, 1], [1.1, 0.42, 0, 1], [1.8, 0.8, 7, 1]],
  stripes: [[0.45, 0.35, 0, 1], [0.7, 0.8, 3, 1]],
  dirt: [[0.8, 0.8, 0, 2], [5, 5, 0, 1]],
  blood: [[1.2, 1.4, 0, 1], [1.2, 0.4, 0, 2], [1.1, 1.1, 6, 2], [4, 4, 0, 1]],
  moss: [[0.8, 0.8, 1, 2], [9, 9, 0, 1]],
  hologram: [[0, 1.3, 0.5, 1]],
  shadow: [[0.6, 0.6, 0, 2]],
  wrinkles: [[0.5, 2.4, 0, 1], [1.6, 1.6, 0, 2]],
  metal: [[3, 0.4, 0, 1]],
  pencil: [[0.4, 0.4, 0, 1], [0.35, 1, 0, 1], [0.4, 0.4, 5, 1]],
};

function gloss(kind) {
  if (kind === 3) return [0.36, 0.06, 0, 0.3]; if (kind === 4) return [0.95, 0.02, 0, 0.4]; if (kind === 5) return [0.95, 0.02, 0, 1]; if (kind === 8) return [0.1, 0.14, 0, 0.9]; if (kind === 9 || kind === 33) return [0.34, 0.06, 1, 0.15];
  if (kind === 10 || kind === 14) return [0.12, 0.12, 0, 0.5]; if (kind === 11) return [0.3, 0.06, 0, 0.4]; if (kind === 22) return [0.2, 0.09, 0, 0.1]; if (kind === 31) return [0.25, 0.12, 0.4, 0.3];
  if (kind === 6 || kind === 7 || kind === 13 || kind === 15 || kind === 23) return [0.95, 0.02, 0, 0.15];
  
  if (kind === 1 || kind === 2 || kind === 12 || kind === 32) return [0.6, -1, 0, 0.2];
  return [0.6, 0.03, 0, 0.2];
}
const LAST = COVERS.length - 1, RULES = Array(LAST + 1);
for (let k = 0; k <= LAST; k++) {
  const name = COVERS[k], layers = LAYERS[name] ?? [];
  RULES[k] = [RULES.length, layers.length, name === "galaxy" ? 2 : name === "ink" ? 4 : 0, 0];
  RULES.push(...layers);
}



function avatarLayer(k, i, start, shift, x, y, a, b) {
  const p = RULES[start + i];
  let u = x * p[0], v = y * p[1];
  if (i === 0) {
    v += shift;
    if (k === 22) { const ix = Math.floor(u); u = v; v = ix; }
  }
  if (k === 18 && i > 0) u += (i === 1 ? 0.35 : 0.6) * a;
  if (i === 1) {
    if (k === 19) v = Math.floor(v + 0.55 * a + 0.2 * Math.abs(x) * 0.6) * 3.1;
    if (k === 22) { const ix = Math.floor(u); u = ix * 1.7; v += avatarHash([ix + 0.5, 1.5]); }
    if (k === 36) { u = (x - y) * p[0]; v = Math.floor(x + y + 0.3 * a) * 3.1; }
  }
  if (k === 12 && i === 2) { u = (u + 0.9 * a) * 1.2; v = (v + 0.9 * b) * 1.2; }
  return avatarOctaves(u + p[2], v, p[3]);
}
export function avatarAsks(k, x, y) {
  const range = RULES[Math.min(LAST, Math.max(0, k))], start = range[0], count = range[1];
  let a = 0, b = 0, c = 0, d = 0;
  if (count > 0) a = avatarLayer(k, 0, start, range[2], x, y, 0, 0);
  if (count > 1) b = avatarLayer(k, 1, start, 0, x, y, a, 0);
  if (count > 2) c = avatarLayer(k, 2, start, 0, x, y, a, b);
  if (count > 3) d = avatarLayer(k, 3, start, 0, x, y, 0, 0);
  return [a, b, c, d];
}

export function avatarPaved(x, y) { let a = 9, b = 9, id = 0; const ix = Math.floor(x), iy = Math.floor(y); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = ix + i, cy = iy + j, px = cx + 0.1 + 0.8 * avatarHash([cx * 0.37 + 11.1, cy * 0.71 + 3.3]), py = cy + 0.1 + 0.8 * avatarHash([cx * 0.53 + 7.7, cy * 0.29 + 5.9]), d = Math.hypot(px - x, py - y); if (d < a) { b = a; a = d; id = avatarHash([cx * 0.91 + 2.2, cy * 0.47 + 8.8]); } else if (d < b) b = d; } return [b - a, id, a]; }



export function avatarCover(kind, x, y, w) {
  const k0 = Math.floor(kind + 0.5), o = avatarAsks(k0, x, y); let c = [0, 0, 0];
  if (k0 === 7 || k0 === 10 || k0 === 14 || k0 === 15 || k0 === 16 || k0 === 20) { const g = k0 === 7 ? 0.8 : k0 === 14 ? 0.6 : k0 === 15 ? 0.75 : k0 === 16 ? 0.45 : 0.9, by = k0 === 15 ? 0.3 : k0 === 16 ? 0.35 : 0; c = avatarPaved(x * g + by * o[0], y * (k0 === 10 ? 0.6 : g) + by * o[1]); }
  let said = [0, 0, 1, 0];
  if (k0 === 1) { const ix = Math.floor(x * 3), iy = Math.floor(y * 3), ox = avatarHash([ix, iy]), oy = avatarHash([ix + 7.3, iy + 1.9]), d = Math.hypot(x * 3 - ix - 0.25 - 0.5 * ox, y * 3 - iy - 0.25 - 0.5 * oy), on = avatarHash([ix + 3.1, iy + 9.7]) > 0.45 ? 1 : 0; said = [on * (1 - smooth(0.1 + 0.1 * ox, 0.2 + 0.1 * ox + w, d)) * 0.75, 0, 1, 0]; }
  if (k0 === 2) said = [smooth(0.5, 0.54 + w, o[0]), 0, 1, 0];
  
  if (k0 === 3) { const row = Math.floor(y * 1.6), fy = y * 1.6 - row, off = (row - 2 * Math.floor(row / 2)) * 0.5, gx = x + off, fx = gx - Math.floor(gx) - 0.5, r = Math.hypot(fx * 2, 1 - fy * 1.1), in_ = 1 - smooth(0.9, 1 + w, r), v = avatarHash([Math.floor(gx) + 0.7, row + 3.1]); said = [1, (1 - in_) * 0.7 + 0.15 * v, 0.77 + in_ * (0.39 - 0.16 * fy + 0.1 * (v - 0.5)), 0]; }
  if (k0 === 5) {
    let most = 0, two = 0, lit = 0.6; for (let j = 1; j >= 0; j--) { const row = Math.floor(y * 0.9) + j, fy = y * 0.9 - row + 0.35 * j, off = (row - 2 * Math.floor(row / 2)) * 0.5, gx = x + off, fx = gx - Math.floor(gx) - 0.5, v = avatarHash([Math.floor(gx) + 0.3, row + 2.1]), wide = 0.52 * Math.pow(clamp(fy * 1.1, 0.0001, 1), 0.42), e = 1 - smooth(wide - 0.1, wide + 0.02 + w, Math.abs(fx)), on = fy > 0 && fy < 1.35 ? e : 0, shaft = 1 - smooth(0.015, 0.04 + w, Math.abs(fx)), barb = 0.5 + 0.5 * Math.sin((fy * 26 - Math.abs(fx) * 20) * 1.4); if (on > 0.01) { lit = mix(lit, 0.74 + 0.26 * clamp(fy, 0, 1) + 0.1 * barb + 0.14 * (v - 0.5) + 0.16 * shaft, on); two = mix(two, 0.7 * (1 - smooth(0.1, 0.5, fy)) + 0.25 * shaft, on); most = Math.max(most, on); } }
    said = [1, two, lit * mix(0.8, 1, most), 0];
  }
  if (k0 === 7) { const k = 1 - smooth(0.02, 0.09 + w, c[0]), n = o[0]; said = [1, k, 0.82 + 0.28 * c[1] + 0.12 * n - 0.4 * k, 0]; }
  if (k0 === 8) said = [1, smooth(0.45, 0.8, o[0]), 0.85 + 0.35 * o[0], 0.05];
  if (k0 === 9) { const row = Math.floor(y * 0.55), off = (row - 2 * Math.floor(row / 2)) * 0.45, gx = x * 0.6 + off, fx = gx - Math.floor(gx), fy = y * 0.55 - row, seam = Math.min(Math.min(fx, 1 - fx) / 0.6, Math.min(fy, 1 - fy) / 0.55), k = 1 - smooth(0.02, 0.06 + w, seam), rv = 1 - smooth(0.05, 0.08 + w, Math.hypot(Math.abs(fx - 0.5) - 0.38, Math.abs(fy - 0.5) - 0.36)), v = avatarHash([Math.floor(gx) + 1.3, row + 5.1]); said = [1, Math.max(k, rv * 0.6), 0.9 + 0.2 * v - 0.5 * k + 0.2 * rv, 0]; }
  if (k0 === 10) { const k = 1 - smooth(0, 0.06 + w, c[0]); const g = c[2] * (0.6 + c[1]); said = [1, 0.35 * c[1] + 0.65 * k, 0.5 + 0.75 * c[1] + 0.3 * k + 0.35 * smooth(0.5, 0.9, g), 0.15 * k]; }
  if (k0 === 11) { const n = o[0], m = o[1], ix = Math.floor(x * 2.6), iy = Math.floor(y * 2.6), h = avatarHash([ix + 0.3, iy + 0.9]), d = Math.hypot(x * 2.6 - ix - 0.2 - 0.6 * avatarHash([ix, iy + 4.4]), y * 2.6 - iy - 0.2 - 0.6 * avatarHash([ix + 6.6, iy])), star = h > 0.55 ? 1 - smooth(0.03, 0.07 + 0.12 * h * h + w, d) : 0; said = [1, smooth(0.42, 0.85, n) * smooth(0.25, 0.7, m), 0.5 + 0.9 * smooth(0.4, 0.9, n) + 1.6 * star, Math.max(star, 0.35 * smooth(0.5, 0.9, n))]; }
  if (k0 === 12) said = [smooth(0.02, 0.1 + w, o[2]), 0, 1, 0];
  if (k0 === 13) { const n = o[0], g = o[1]; said = [smooth(0.4, 0.56, n + 0.06 * g), smooth(0.55, 0.75, n + 0.1 * g), 0.9 + 0.25 * g, 0]; }
  if (k0 === 14) { const k = 1 - smooth(0, 0.05 + w, c[0]), n = o[0]; said = [1, clamp(0.5 * n + k), 0.85 + 0.25 * n + 0.3 * k, 0.1 * k]; }
  if (k0 === 15) { const k = 1 - smooth(0.02, 0.16, c[0]); said = [1, k, mix(0.5 + 0.35 * c[1], 1.5, k), k]; }
  if (k0 === 16) { const n = o[2], e = 0.02 + 0.045 * smooth(0.3, 0.7, n) * o[3] * o[3], k = 1 - smooth(e, e + 0.035 + w, c[0]); said = [k * smooth(0.3, 0.42, n), 1 - smooth(0.004, e + 0.012, c[0]), 1.6, 1]; }
  if (k0 === 17) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, h = avatarHash([ix + 0.5, iy + 0.25]), hx = avatarHash([ix - 0.5, iy + 3.5]), t = 0.03; let d = 9; if (h < 0.4) d = Math.abs(fx - 0.5); else if (h < 0.8) d = fy < 0.5 ? Math.abs(fx - 0.5) : Math.abs(fx - 0.5 - (fy - 0.5) * (hx > 0.5 ? 1 : -1)) * 0.8; if (hx > 0.55) d = Math.min(d, Math.max(Math.abs(fy - 0.5), fx < 0.5 ? 0 : fx - 0.5)); const pad = Math.hypot(fx - 0.5, fy - 0.5), node = h > 0.72 ? Math.abs(pad - 0.16) - 0.02 : 9; const k = 1 - smooth(t, t + 0.03 + w, Math.min(d, node)); said = [k, node < t ? 1 : 0.3, 1.5, 1]; }
  if (k0 === 18) { const n = Math.abs(o[1]), g = 0.08 + 0.05 * o[0], k = Math.max(1 - smooth(0.2 * g, g + w, n), 0.65 * (1 - smooth(0.01, 0.07 + w, Math.abs(o[2]))) * smooth(0.5, 0.2, n)); said = [k * 0.85, 0.5 * k, 1, 0]; }
  if (k0 === 19) { const n = y * 0.8 + 0.55 * o[0] + 0.2 * Math.abs(x) * 0.6, f = n - Math.floor(n), t = 0.3 + 0.22 * o[1]; said = [smooth(t, t - 0.09 - w, Math.abs(f - 0.5) * 1.15), 0, 1, 0]; }
  if (k0 === 20) { const r = c[2], k = smooth(0.46, 0.4, r), hole = smooth(0.3, 0.22, r) * (c[1] > 0.3 ? 1 : 0); said = [k, hole, 1, 0]; }
  if (k0 === 21) { const n = o[0], g = o[1]; said = [0.8 * smooth(0.5, 0.75, n + 0.1 * g), 0.5 + 0.5 * g, 0.95, 0]; }
  if (k0 === 22) { const ix = Math.floor(x * 1.2), fx = x * 1.2 - ix - 0.5, run = avatarHash([ix + 2.5, 7.5]) > 0.5 ? smooth(0.14, 0.07, Math.abs(fx + 0.12 * o[0])) * smooth(0.1, 0.4, o[1]) : 0, s = smooth(0.62, 0.66 + w, o[2]); said = [Math.max(s, run), 0.4 * o[3], 0.95, 0]; }
  if (k0 === 23) { const n = o[0], g = o[1]; said = [smooth(0.44, 0.56, n + 0.12 * g), smooth(-0.2, 0.6, g), 0.8 + 0.4 * g, 0]; }
  if (k0 === 24) { const l = 0.5 + 0.5 * Math.sin(y * 12), n = o[0]; said = [0.75, 0.35 * l, 0.9 + 0.5 * l + 0.4 * smooth(0.5, 0.7, n), 0.75]; }
  if (k0 === 25) said = [1, 0.5 * o[0], 0.35 + 0.4 * o[0], 0];
  if (k0 === 26) { const u = x * 0.8 + 0.6 * Math.sin(y * 0.9 + 1.3), v = y * 0.5, row = Math.floor(v), f = v - row, a = Math.abs(u - Math.floor(u) - 0.5), b = 0.34 * Math.pow(Math.max(0.0001, Math.sin(3.1416 * f)), 0.7) * (0.6 + 0.4 * avatarHash([Math.floor(u) + 0.2, row])), hook = Math.abs(a - 0.26 - 0.16 * Math.sin(f * 6.283)) - 0.05; said = [1 - smooth(-0.02, 0.03 + w, Math.min(a - b * 0.6, hook)), 0, 1, 0]; }
  if (k0 === 27) { const c = 0.5 * Math.sin(y * 0.9), d = Math.abs(x - c - 2 * Math.floor((x - c) / 2) - 1) - 0.06, row = Math.floor(y * 1.1), f = y * 1.1 - row - 0.5, s = row - 2 * Math.floor(row / 2) < 0.5 ? 1 : -1, lx = ((x - c - 2 * Math.floor((x - c) / 2) - 1) * s - 0.34) / 0.36, ly = f / 0.36 + 0.4 * lx, leaf = Math.abs(ly) - 0.75 * (1 - lx * lx); said = [1 - smooth(-0.02, 0.05 + w, Math.min(d, leaf * 0.3)), 0, 1, 0]; }
  if (k0 === 28) { const r = Math.floor(y * 0.9), f = y * 0.9 - r, gx = x * 0.8 + (r - 2 * Math.floor(r / 2)) * 0.5, fx = gx - Math.floor(gx) - 0.5, rr = Math.hypot(fx, f * 0.62), k = Math.abs(rr * 5 - Math.floor(rr * 5) - 0.5) - 0.2; said = [(rr < 0.52 ? 1 : 0) * (1 - smooth(-0.04, 0.06 + w * 4, k)), 0, 1, 0]; }
  if (k0 === 29) { const fx = Math.abs(x - Math.floor(x) - 0.5), fy = Math.abs(y - Math.floor(y) - 0.5), d = fx + fy, k = Math.min(Math.abs(d - 0.5), Math.min(Math.abs(d - 0.28), Math.abs(Math.max(fx, fy) - 0.12))); said = [1 - smooth(0.03, 0.06 + w, k), 0, 1, 0]; }
  if (k0 === 30) { const k = 1 - smooth(0.02, 0.1 + w, Math.abs(o[0])), s = smooth(0.66, 0.72, o[1]); said = [Math.max(0.5 * k, 0.4 * s), 0, 0.85, 0]; }
  if (k0 === 32) { const fx = x - Math.floor(x) - 0.5, fy = y - Math.floor(y) - 0.5; said = [1 - smooth(0.26, 0.3 + w, Math.hypot(fx, fy)), 0, 1, 0]; }
  if (k0 === 33) said = [1, 0.2 + 0.2 * o[0], 1 + 0.12 * o[0], 0];
  if (k0 === 34) {
    const ix = Math.floor(x * 0.62), iy = Math.floor(y * 0.5), h = avatarHash([ix + 0.4, iy + 0.8]), qx = x * 0.62 - ix - 0.5, qy = y * 0.5 - iy - 0.5, t = (h - 0.65) * 3, u = qx * Math.cos(t) + qy * Math.sin(t), v = qy * Math.cos(t) - qx * Math.sin(t), tip = clamp(1 - Math.abs(v) / 0.42), wide = 0.075 * tip, k = (1 - smooth(wide - 0.015, wide + 0.02 + w * 0.5, Math.abs(u))) * smooth(0, 0.14, tip) * (h > 0.3 ? 1 : 0), rim = 1 - smooth(wide * 0.3, wide * 0.75, Math.abs(u));
    said = [k, 1 - rim, 1.05, 0];
  }
  if (k0 === 35) {
    const row = Math.floor(y * 0.55), h = avatarHash([Math.floor(x * 0.16) + 0.3, row + 0.7]), fy = y * 0.55 - row - 0.5 - 0.06 * Math.sin(x * 0.7 + row * 2.1), seam = 1 - smooth(0.03, 0.06 + w, Math.abs(fy)), gx = x * 2.6 + (row - 2 * Math.floor(row / 2)) * 0.5, fx = gx - Math.floor(gx) - 0.5, tick = (1 - smooth(0.09, 0.15 + w, Math.abs(fx))) * (1 - smooth(0.16, 0.2, Math.abs(fy))), on = h > 0.25 ? 1 : 0;
    said = [Math.max(seam * 0.85, tick) * on, seam * (1 - tick), 1, 0];
  }
  if (k0 === 36) { const u = x + y + 0.3 * o[0], s = 0.2 + 0.14 * o[1], g = x - y + 0.3 * o[2], far = 1 - smooth(0.3, 0.6, w); said = [(1 - smooth(s - 0.05, s + 0.06 + w, Math.abs(u - Math.floor(u) - 0.5))) * far, (1 - smooth(0.12, 0.24 + w, Math.abs(g - Math.floor(g) - 0.5))) * far, 1, 0]; }
  return said;
}

export function avatarFlakes(at, w) {
  const n = w * 1.3 < 0.0625 ? 16 : w * 1.3 < 0.125 ? 8 : 4, fills = Math.min(1, 1 / (1.3 * w * n)), x = at[0] * n, y = at[1] * n, z = at[2] * n, ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), h = avatarHash([ix + 0.1 + iz * 0.37, iy + 0.6 + iz * 0.73]);
  return [h > 0.6 ? 1 - smooth(0.3, 0.5 + 0.5 * w * n, Math.hypot(Math.hypot(x - ix - 0.5, y - iy - 0.5), z - iz - 0.5)) : 0, (h - 0.6) / 0.4, avatarHash([ix + iz * 0.61, iy + 2.2 + iz * 0.29]), fills * fills];
}

function cellStuff(kind, x, y) {
  const at = (p, q) => avatarOctaves(p, q, 1), name = COVERS[kind];
  if (name === "fur") { const n = at(x * 5, y * 1.1), m = at(x * 11 + 3, y * 2.3); return [1, smooth(0.1, 0.6, 0.5 * n + 0.5 * m + 0.25), 0.86 + 0.26 * n + 0.14 * m, 0]; }
  if (name === "bark") { const n = at(x * 2.3 + 0.5 * at(x * 2, y * 1.2), y * 0.45), k = 1 - smooth(0.02, 0.2, Math.abs(n)); return [1, k, 0.8 + 0.4 * n - 0.35 * k + 0.12 * at(x * 9, y * 3), 0]; }
  const n = at(x * 0.9 + 0.4 * at(x * 0.5, y * 0.5), y * 2.2); return [1, smooth(0.35, 0.6, n), 0.9 + 0.25 * n, 0];
}

export function avatarHas(bits, v) { return (bits & v) !== 0 ? 1 : 0; }
export function avatarWhere(bits, limb, side, a, b, soft) {
  const s = 0.012 + 0.07 * soft, tail = limb < -1.5 || (limb > 2.1 && limb < 2.4) ? 1 : 0, r = side > 0 ? 1 : 2; let k = 0;
  if (limb > 2.5) k = mix(Math.max(avatarHas(bits, 1), avatarHas(bits, 262144) * (1 - smooth(0.07, 0.09, Math.abs(a)))), avatarHas(bits, 2), 1 - smooth(1.455, 1.475, b));
  else if (limb < 0.5) { const front = smooth(0.2, 0.28, Math.abs(a) * (1 - Math.min(limb, 0) * (1 - tail))), back = avatarHas(bits, 32) * front, e = smooth(1.39 - s, 1.39 + s, b), c = smooth(1.13 - s, 1.13 + s, b), w = smooth(0.98 - s, 0.98 + s, b); k = avatarHas(bits, 2) * e; k += Math.max(avatarHas(bits, 4) * (1 - front), back) * c * (1 - e); k += Math.max(avatarHas(bits, 8 - 4 * tail) * (1 - front), back) * w * (1 - c); k += avatarHas(bits, 16) * (1 - w); }
  else if (limb < 1.5) { const e = smooth(0.255 - s, 0.255 + s, b), w = smooth(0.485 - s, 0.485 + s, b); k = avatarHas(bits, 64 * r) * smooth(-0.2, -0.18, b) * (1 - e); k += avatarHas(bits, 256 * r) * e * (1 - w); k += avatarHas(bits, 1024 * r) * w; }
  else { const e = smooth(0.5 - s, 0.5 + s, b), w = smooth(0.12 - s, 0.12 + s, b); k = avatarHas(bits, 4096 * r) * e; k += avatarHas(bits, 16384 * r) * w * (1 - e); k += avatarHas(bits, 65536 * r) * (1 - w); }
  k = Math.min(Math.max(k, tail * avatarHas(bits, 8) * (1 - smooth(0.085, 0.115, Math.abs(a))) * (1 - smooth(1.39 - s, 1.39 + s, b))), 1);   
  const across = limb > 0.5 && limb < 2.5 ? side : a * 20; k = Math.max(k, avatarHas(bits, 524288) * smooth(-soft - 0.02, soft + 0.02, across)); return Math.max(k, avatarHas(bits, 1048576) * smooth(soft + 0.02, -soft - 0.02, across));
}


function avatarMark(kind, x, y) {
  const ax = Math.abs(x), eye = Math.hypot((ax - 51) / 33, (y + 8) / 27), face = Math.hypot(ax / 118, (y + 55) / 112), n = noise2(x * 0.05, y * 0.05), nose = Math.max(Math.abs(y + 44) - 15, ax * 1.4 - 12 + (y + 44) * -0.25), mouth = Math.hypot(ax / 48, (y + 112) / 17);
  const base = smooth(1.02, 0.94, face + 0.03 * n);
  if (kind === 1) { const sock = smooth(1.12, 1.0, eye + 0.05 * n), nz = smooth(2, -2, nose), line = smooth(3.2, 1.6, Math.abs(y + 111 + 0.0016 * ax * ax)) * smooth(88, 80, ax), q = ax / 12 - Math.floor(ax / 12) - 0.5, tooth = smooth(0.16, 0.06, Math.abs(q)) * smooth(17, 13, Math.abs(y + 111)) * smooth(84, 74, ax), hollow = smooth(1.1, 0.75, Math.hypot((ax - 84) / 20, (y + 88) / 34)) * 0.85; return [base, Math.max(Math.max(sock, nz), Math.max(Math.max(line, tooth), hollow)), 0]; }
  if (kind === 2) { const sp = smooth(1.15, 0.95, eye), drop = smooth(5, 2, Math.abs(ax - 51 + 0.06 * (y + 60))) * smooth(-120, -60, y) * smooth(-6, -18, y), up = smooth(6, 2, Math.abs(ax - 51)) * smooth(6, 12, y) * smooth(58, 26, y); return [base * 0.95, Math.max(Math.max(sp, Math.max(drop, up)), smooth(1.25, 1.05, mouth)), 0]; }
  if (kind === 3) { const dia = smooth(1.06, 0.96, (Math.abs(ax - 51) / 24 + Math.abs(y + 8) / 52)), nz = smooth(1.1, 0.95, Math.hypot(ax / 24, (y + 54) / 22)), mo = smooth(1.12, 1.0, Math.hypot(ax / (66 + 0.12 * (y + 112)), (y + 112 - 0.0035 * ax * ax + 6) / 27)); return [base, 0, Math.max(Math.max(dia, nz), mo)]; }
  if (kind === 4 || kind === 5) {
    const w = [Math.abs(y + 84 - (ax - 40) * 0.12), Math.abs(y + 92), Math.abs(y + 100 + (ax - 40) * 0.12)], wh = smooth(1.9, 0.8, Math.min(w[0], Math.min(w[1], w[2]))) * smooth(34, 40, ax) * smooth(112, 100, ax), nz = smooth(1.08, 0.94, Math.hypot(ax / 15, (y + 54) / 11)), muz = smooth(1.06, 0.92, Math.hypot(ax / 44, (y + 96) / 34));
    if (kind === 4) { return [muz * 0.9, Math.max(Math.max(wh, nz), smooth(2.6, 1, Math.abs(ax - 10)) * smooth(18, 26, y) * smooth(56, 44, y)), 0]; }
    if (kind === 5) { return [Math.max(base * 0.9, muz * 0.9), Math.max(Math.max(wh, nz), Math.max(smooth(3.5, 1.5, Math.abs(ax - 14 - 0.1 * y)) * smooth(10, 20, y) * smooth(64, 50, y), Math.max(smooth(4.5, 2, Math.abs(y + 20 + 0.45 * (ax - 92))) * smooth(72, 82, ax), smooth(4.5, 2, Math.abs(y + 52 + 0.3 * (ax - 92))) * smooth(74, 84, ax)))), 1 - muz]; }
  }
  if (kind === 6) { const ch = smooth(-30, -44, y - 0.55 * (ax - 60) + 4 * n) * base, nz = smooth(1.08, 0.94, Math.hypot(ax / 15, (y + 54) / 12)); return [base, nz, 1 - smooth(0, 1, ch)]; }
  if (kind === 7) { const m = smooth(1.06, 0.94, Math.hypot((ax - 50) / 52, (y + 10 + 0.2 * (ax - 50)) / 30)); return [m, m, 0]; }
  if (kind === 8) { const m = smooth(1.06, 0.95, Math.hypot((ax - 53) / 38, (y + 14 + 0.25 * (ax - 53)) / 36)), nz = smooth(1.08, 0.94, Math.hypot(ax / 18, (y + 54) / 13)); return [base, Math.max(m, nz), 0]; }
  if (kind === 9) { const p = smooth(1.06, 0.95, Math.hypot((x - 52) / 46, (y + 6) / 46)), nz = smooth(1.08, 0.95, Math.hypot(ax / 24, (y + 52) / 18)), muz = smooth(1.06, 0.92, Math.hypot(ax / 46, (y + 92) / 40)); return [Math.max(Math.max(p, muz * 0.8), nz), Math.max(p * 0.75, nz), 0]; }
  if (kind === 10) { const b = Math.min(Math.abs(y + 46), Math.min(Math.abs(y + 62), Math.abs(y + 78))), k = smooth(4.6, 3.2, b + 0.7 * n) * smooth(44, 50, ax) * smooth(104, 96, ax), f = smooth(4, 2.6, Math.abs(x)) * smooth(10, 16, y) * smooth(58, 50, y); return [Math.max(k, f), 0, f]; }
  if (kind === 11) { const k = smooth(27, 23, Math.abs(y + 8) + 2.5 * n) * smooth(124, 116, ax); return [k, 0, 0]; }
  if (kind === 12) { const w = Math.abs(ax - 49 - 0.03 * (y + 60) - 2 * noise2(y * 0.06, 3)), w2 = Math.abs(ax - 60 - 2 * noise2(y * 0.05, 9)); return [Math.max(smooth(5, 2, w), 0.8 * smooth(3.4, 1.2, w2) * smooth(-90, -70, y)) * smooth(-140, -118, y) * smooth(-18, -26, y), 0, 0]; }
  if (kind === 13) { const a = smooth(6, 2, Math.abs(x - 5 - 2 * noise2(y * 0.08, 2))) * smooth(-66, -60, -Math.abs(y + 78) - 46), m = smooth(5.5, 2.5, Math.abs(x - 34 - 3 * noise2(y * 0.06, 5))) * smooth(-112, -118, y) * smooth(-178, -150, y), s = smooth(0.74, 0.77, avatarFbm(x * 0.045 + 2, y * 0.045)), d = smooth(4.5, 2, Math.abs(ax - 92 - 3 * noise2(y * 0.05, 8))) * smooth(-120, -60, y) * (x > 0 ? 1 : 0) * smooth(40, 20, y); return [Math.max(Math.max(a, Math.max(m, d)), s * base * 0.9), 0.3 * n, 0]; }
  if (kind === 14) { const k = smooth(1.5, 0.8, Math.hypot((x - 51) / 34, (y + 8) / 28) + 0.25 * n); return [0.75 * k, smooth(1.2, 0.7, eye + 0.2 * n), 0]; }
  if (kind === 15) { const b = smooth(1.25, 0.8, Math.hypot((ax - 49) / 30, (y + 33) / 10)), r = smooth(1.35, 1.0, eye) * 0.35; return [Math.max(0.6 * b, r), 0, 0]; }
  if (kind === 16) { const f1 = 0.6 * (0.55 + 0.45 * n) * Math.max(smooth(2.6, 0.5, Math.abs(y - 23 - 2.5 * Math.sin(x * 0.06))) * smooth(64, 38, ax), smooth(2.6, 0.5, Math.abs(y - 36 - 2.5 * Math.sin(x * 0.05 + 1))) * smooth(44, 20, ax)), na = 0.6 * smooth(7, 1.5, Math.abs(ax - 34 - 0.48 * (-y - 62))) * smooth(-62, -72, y) * smooth(-112, -96, y), bag = 0.5 * smooth(7, 1.5, Math.abs(y + 22 + 0.42 * (ax - 24))) * smooth(26, 36, ax) * smooth(64, 46, ax), cr = 0.7 * Math.max(smooth(3.2, 0.6, Math.abs(y + 8 - 0.4 * (ax - 88))), Math.max(smooth(3.2, 0.6, Math.abs(y + 8)), smooth(3.2, 0.6, Math.abs(y + 8 + 0.4 * (ax - 88))))) * smooth(82, 88, ax) * smooth(104, 96, ax); return [0.62 * Math.max(Math.max(f1, na), Math.max(bag, cr)), 0, 0]; }
  if (kind === 17) { const up = Math.hypot((ax - 62) / 48, (y - 12) / 34), lo = Math.hypot((ax - 56) / 36, (y + 46) / 26), w = Math.min(up, lo), k = smooth(1.04, 0.98, w), rim = k * smooth(0.82, 0.88, w); return [k, rim, (1 - rim) * smooth(0.45, 0.75, lo < up ? lo : up * 0.95)]; }
  if (kind === 18) { const q = Math.floor(ax / 9 + 0.5) * 9, d = Math.hypot(ax - q, y + 30 - 0.3 * (q - 60) - 8 * Math.sin(q * 0.06)), k = smooth(3.2, 2.2, d) * smooth(28, 36, ax) * smooth(108, 100, ax), l = smooth(2.4, 1.2, Math.abs(y - 14 - 0.28 * (ax - 60))) * smooth(30, 40, ax) * smooth(112, 100, ax); return [Math.max(k, l), 0, l]; }
  if (kind === 19) { const sock = smooth(1.2, 0.8, eye + 0.1 * n), v = smooth(3, 1, Math.abs(ax - 26 - 0.4 * (y - 10))) * smooth(2, 12, y), ch = smooth(1, 0.6, Math.hypot((ax - 88) / 24, (y + 70) / 40)); return [base * 0.85, Math.max(sock, Math.max(v, 0.7 * ch)), 0]; }
  if (kind === 20) { const ck = smooth(1.05, 0.9, Math.hypot((ax - 72) / 22, (y + 62) / 22)), j = smooth(2, 1, Math.abs(ax - 22)) * smooth(-116, -122, y); return [Math.max(0.6 * ck, j), j, ck]; }
  if (kind === 21) { const seam = Math.min(Math.abs(ax - 84 + 0.1 * (y + 60)), Math.min(Math.abs(y + 78 - 0.5 * ax) + (ax < 30 ? 20 : 0), Math.abs(y - 24) + (ax > 70 ? 9 : 0))), k = smooth(2.2, 0.9, seam), dot = smooth(3.4, 2.4, Math.hypot(ax - 84, y + 20)); return [Math.max(k, dot), k, dot]; }
  if (kind === 22) { const mz = 0.9 * smooth(-24, -66, y) * smooth(52, 28, ax) * smooth(-150, -118, y), sp = smooth(12, 6, Math.min(Math.min(Math.hypot(ax - 20, y - 36), Math.hypot(ax - 50, y - 40)), Math.min(Math.hypot(ax - 58, y + 44), Math.hypot(ax - 72, y + 58)))); return [mz, Math.max(0.8 * smooth(0.95, 0.7, eye), sp), 0]; }
  return [0, 0, 0];
}

export function avatarLook(kind, also, x, y) {
  const a = avatarMark(kind, x, y), b = kind === also ? a : also ? avatarMark(also, x, y) : [0, 0, 0];
  return [a[0], a[1], a[2], b[0], b[1], b[2]];
}

export function avatarOnBody(arm, leg, x, y, z, shX, shY, armK, hipX, tb, tk, lb, lk, wide) {
  const side = x >= 0 ? 1 : -1, ax = Math.abs(x); let said = [0, side, 0, tb + tk * y];
  
  if (arm > 0.75 || (arm > 0.25 && arm + 0.22 * noise2(y * 46, z * 46 + x * 31) > 0.5)) { const d = (ax - shX) * 0.7071, e = (y - shY) * 0.7071; said = [1, side, Math.atan2(z + 0.01, (d + e)) * 0.05, (d - e) / armK]; }
  else if (leg > 0.5) said = [2, side, Math.atan2((ax - hipX) * side, z + 0.01) * (hipX < 0.001 ? 0.15 : 0.08), lb + lk * y];
  else said[2] = Math.atan2(x, z + 0.012) * mix(0.15, 0.06, smooth(1.36, 1.43, said[3]));
  return said;
}

export function avatarOnCloth(a, r, round) { const l = Math.abs(a), k = Math.min(l, 3.1416 * round - l) * Math.max(1, r / round); return [a < 0 ? -k : k, Math.max(0, r - 0.6)]; }

export function avatarAlong(limb, b, hipX, tb, tk, lb, lk) { return limb > 1.5 && limb < 2.5 && hipX < 0.001 ? tb + (tk * (b - lb)) / lk : b; }

export function avatarAsLimb(stood, limb) { return stood < 1.5 || limb > 2.5 || (limb > 0.5 && (stood < 2.5 || limb < 1.5)) ? limb : stood < 2.5 ? -1 : limb < 0.5 ? -2 : 2.25; }
export function avatarGloss(kind) {
  const mark = (kind > 17.5 && kind < 20.5) || (kind > 25.5 && kind < 30.5), whole = kind === Math.floor(kind) ? kind : 0, i = mark ? 1 : whole;
  return gloss(i);
}


const STUFFOF = COVERS.reduce((to, w, i) => (COVERSTUFF[w] ? `select(${to}, ${STUFF["stuff-" + w]}u, kn == ${i}u)` : to), "255u"), DRAWN = COVERS.flatMap((w, i) => (COVERSTUFF[w] === 1 ? [`kn == ${i}u`] : [])).join(" || "), WHOLE = ["scales", "feathers", "slime", "plates", "crystal", "ice", "moss"].reduce((b, w) => b | (1 << COVERS.indexOf(w)), 0);


const SLOPED = stuffs.includes("avatarStuffBy");



const COVER = PAINTS.length, CLOTH = COVER + COVERS.length, WEAVE = CLOTH + PRINTS.length, GLOSS = WEAVE + FABRICS.length;

const WIDTH = 352, HEIGHT = 288, COLUMNS = Math.ceil(GLOSS / Math.floor(8192 / HEIGHT));
const marks = new Float32Array((GLOSS + COVERS.length) * 4), size = [1, 1];
COVERS.forEach((_, i) => marks.set(avatarGloss(i), 4 * (GLOSS + i)));
const covers = { scales: [8, 10], feathers: [8, 8 / 0.9], plates: [5, 4 / 0.55],
  waves: [5, 4 / 0.9], geometry: [2, 2], dots: [2, 2] };
const fabrics = { stars: [2.5, 2.5], hearts: [2.5, 2.5], flowers: [2.5, 2.5], leopard: [-5, -5],
  zebra: [-6, -6], camo: [-6, -6], snake: [-4, -4], dye: [-6, -6], flames: [-6, -6] };


const weave = { mail: [0.0105, 0.021], scale: [0.019, 0.023], quilt: [0.075, 0.075],
  cable: [0.03, 0.026], brocade: [0.28, 0.28], mesh: [0.006, 0.006], bandage: [2 * Math.PI / 37, 0.184] };
let tiles = 0, levels = 1;
export const buffers = { avatarMarks: marks };
export const textures = { avatarInk: { format: "rgba8unorm", size, get mipLevelCount() { return levels; } } };


export const passes = [{ label: "avatar patterns", target: "avatarInk", shader: "avatarWriteInk", spared: true,
  times: () => +(tiles > 0) }];
function mark(kind, span) {
  if (!kind || marks[4 * kind]) return;
  const at = tiles++;
  marks[4 * at + 3] = kind;
  marks[4 * kind] = tiles;
  if (span) { marks.set(span, 4 * kind + 1); levels = 6; }
  size[0] = WIDTH * Math.min(tiles, COLUMNS);
  size[1] = HEIGHT * Math.ceil(tiles / COLUMNS);
  gpu.writeBuffer(marks, 4 * at + 3, 1);
  gpu.writeBuffer(marks, 4 * kind, 3);
  gpu.writeTexture(size);
}
function inkOf(P) {
  for (const c of P.face?.paint ?? []) mark(c.kind);
  for (const c of P.skin.over) {
    const name = COVERS[c.kind];
    if (c.much < 0.995 && name !== "glitter") mark(COVER, [-32, -32]);
    if (c.kind && name !== "glitter" && COVERSTUFF[name] !== 1) mark(COVER + c.kind, covers[name] ?? [-8, -8]);
  }
  for (const c of [P.skin, ...P.wear]) {
    if (weave[c.fabric]) mark(WEAVE + FB[c.fabric], weave[c.fabric]);
    const id = PRINT[c.print?.kind];
    if (id > PRINT.speckle && id !== PRINT.fade && id !== PRINT.web) mark(CLOTH + id, fabrics[PRINTS[id]] ?? [2, 2]);
  }
}

const SKINWGSL = `
struct AvatarSkin { tone: vec3f, gloss: vec4f, glow: f32, much: f32, dh: vec2f }
// (where on them what lies there is and how it faces, at rest, in the frame of the limb it lies on, for what is a stuff's picture; and how high the surface under it stands by a pixel, stuffs.js: by none, one who has no relief)
var<private> avatarLie: mat3x3f = mat3x3f(0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0);
fn avatarLies_(at: vec3f, way: vec3f, dh: vec2f) { avatarLie = mat3x3f(at, way, vec3f(dh, 0.0)); }
// (A PENCIL'S DRAWING IS A LINE WHERE A FORM TURNS AWAY FROM THE EYE, AND HATCHING WHERE IT TURNS FROM THE LIGHT, crossed where it turns far: how a place faces the eye, 1 a line's width from its outline, and how far toward the world's sun; by none, one before and over them. An art that says neither is hatched alike)
var<private> avatarTurn: vec2f = vec2f(1.0, 0.3);
fn avatarTurns(n: vec3f, v: vec3f, sun: vec3f) { let e = abs(dot(n, v)); avatarTurn = vec2f(e / max(0.3, 2.2 * fwidth(e)), dot(n, select(normalize(vec3f(0.35, 0.8, 0.45)), sun, dot(sun, sun) > 0.5))); }
// WHAT OF IT MAY LIE ON A PLACE OF THEM, asked before its place is: 1 a rule of theirs (on what they wear one that says so, on a head of a word the marks alone), 2 a painted face. Every art asks it here
fn avatarMayLie(said: u32, worn: f32) -> bool { return worn < 0.5 || (said & select(1u, 4u, worn > 1.5)) != 0u; }
// (whose body the art draws has it on their head alone, and says it in paint: people.js parted)
fn avatarCoat(k: Thing, worn: f32) -> u32 { let ink = u32(avatar_ink(k)); return avatarCoatOf(ink | (ink >> 2u) | u32(avatar_lies(k) + 0.5) | u32(avatar_paint(k)), k, worn); }
// Vertices and mirrors ask the same rule. The low bits select body and face paint.
fn avatarCoatOf(has: u32, k: Thing, worn: f32) -> u32 {
  return (has & select(2u, 0u, worn > 0.5 && worn < 1.5)) | (has & select(0u, 1u, avatarMayLie(u32(avatar_skinned_n(k, ${OVERS * 8 + 7}u) + 0.5), worn)));
}
fn avatarSkinned(tone: vec3f, k: Thing, limb: f32, side: f32, a: f32, b: f32, px: f32, worn: f32) -> AvatarSkin {
  var o: AvatarSkin; o.tone = tone; o.dh = avatarLie[2].xy; let m9 = ${OVERS * 8 + LOOKN * 8}u; /* (a head is asked for its painted face too: who has no cover has nothing of one worked out) */ var long9 = 0.0; var edge9 = 0.0; if (avatar_skinned_n(k, 0u) >= 0.5) { long9 = avatarAlong(limb, b, avatar_skinned_n(k, m9 + 3u), avatar_skinned_n(k, m9 + 4u), avatar_skinned_n(k, m9 + 5u), avatar_skinned_n(k, m9 + 6u), avatar_skinned_n(k, m9 + 7u)); edge9 = noise2(a * 26.0, b * 26.0); } let ax9 = dpdx(avatarLie[0]); let ay9 = dpdy(avatarLie[0]);
  for (var i = 0u; i < ${OVERS}u; i++) {
    let e = i * 8u; let kind = avatar_skinned_n(k, e); if (kind < 0.5) { break; } let said = u32(avatar_skinned_n(k, e + 7u) + 0.5); if (!avatarMayLie(said, worn)) { continue; } let ground = (said & 2u) != 0u && worn < 1.5;
    let soft = avatar_skinned_n(k, e + 6u); var place = avatar_skinned_n(k, e + 1u); if (worn < -0.5 && abs(kind - ${COVERS.indexOf("wrinkles")}.0) < 0.5) { place -= avatarHas(place, ${PLACES.head}.0) + ${PLACES.face}.0 * avatarHas(place, ${PLACES.face}.0); } let on = avatarWhere(place, limb, side, a, b + 0.06 * soft * edge9, soft); if (on < 0.01) { continue; }
    let size = max(avatar_skinned_n(k, e + 5u), 0.004); let much = avatar_skinned_n(k, e + 4u); let kn = u32(kind + 0.5); let flakes = kn == ${COVERS.indexOf("glitter")}u; if (flakes && worn > 1.1 && worn < 1.5) { continue; } var on9 = vec2f(a, 0.0); if (!flakes && worn > 0.5 && worn < 1.5 && (limb < 0.5 || (limb > 1.5 && limb < 2.5))) { let hip = select(0.0, avatar_skinned_n(k, m9 + 3u), limb > 1.5); on9 = avatarOnCloth(a, length(vec2f(abs(avatarLie[0].x) - hip, avatarLie[0].z)), select(0.15, 0.08, hip > 0.001)); } let q = vec2f(on9.x / size + f32(i) * 7.3, /* (scales, fur and feathers lie down an arm to its hand) */ (select(long9, -b, kind > 2.5 && kind < 5.5 && limb > 0.5 && limb < 1.5) - on9.y) / size); let is = ${STUFFOF}; /* (what is a picture alone has no rule) */ var c = vec4f(0.0, 0.0, 1.0, 0.0); if (!flakes && !(${DRAWN})) { c = inkPattern_(${COVER}u + kn, q, px / size); c.z *= 3.0; } var gloss = avatarMarks[${GLOSS}u + kn]; var dh = o.dh * f32(1u - ((${WHOLE}u >> min(kn, 31u)) & 1u));
    if (is < 255u) { let s = avatarStuff${SLOPED ? "By" : ""}(is, avatarLie[0], avatarLie[1], size${SLOPED ? ", ax9, ay9" : ""}); c = vec4f(1.0, max(c.y, s.two), c.z * s.light, 0.0); gloss.x = s.rough; dh = s.dh; }
    if (kn == ${COVERS.indexOf("pencil")}u) { c = vec4f(0.85 * max(1.0 - smoothstep(0.55, 1.0, avatarTurn.x), max(c.x * (1.0 - smoothstep(0.1, 0.5, avatarTurn.y)), c.y * (1.0 - smoothstep(-0.45, 0.0, avatarTurn.y)))), 0.0, 1.0, 0.0); }
    /* (as many flakes as they wear of it, and of those a few at a time are turned so that they throw the light: which, changes as they turn or the eye goes round them. What is smaller than a pixel stands as no dot: it is a shine on the cloth, most where that faces the light. Hair has none of it: worn is 1.25 there. An art that says no place gives it by its way round and height) */ if (flakes) { let f = avatarFlakes(select(avatarLie[0], vec3f(a, long9, 0.0), avatarLie[0].y == 0.0) / size, px / size); let lit = 1.0 - smoothstep(0.0, 0.12, abs(fract(f.z + 2.0 * avatarTurn.x + 6.0 * avatarTurn.y) - 0.5)); c = mix(vec4f(much * (0.01 + 0.06 * smoothstep(0.5, 1.0, avatarTurn.y)), 0.5, 1.2, 0.1), vec4f(f.x * step(f.y, much) * mix(0.5, 1.0, lit), fract(f.y * 37.0), mix(0.9, 2.4, lit), 0.9 * lit), f.w); /* (that shine is in its tone alone: laid as metal it took the cloth's own colour away) */ gloss.y = mix(-1.0, gloss.y, f.w); }
    var patch_ = 1.0; if (much < 0.995 && !flakes) { patch_ = smoothstep(0.93 - much, 1.07 - much, inkPattern_(${COVER}u, vec2f(on9.x * 8.0 + f32(i) * 3.0, (long9 - on9.y) * 8.0), px * 8.0).r); } let h = select(c.x, 1.0, ground) * patch_ * smoothstep(0.0, 0.5 + 0.5 * soft, on);
    o.tone = mix(o.tone, mix(avatarTone(avatar_skinned_n(k, e + 2u)), avatarTone(avatar_skinned_n(k, e + 3u)), select(clamp(c.y, 0.0, 1.0), 1.0 - c.x, ground)) * c.z, h); o.gloss = mix(o.gloss, gloss, h); o.dh = mix(o.dh, dh, h); o.glow = mix(o.glow, c.w, h); o.much = mix(o.much, 1.0, h);
  }
  o.gloss /= max(o.much, 1.0e-3); /* (of what lies there alone: whoever asks lays it by how much. Weighed twice, what was half laid was wetter than the skin and than itself) */
  return o;
}
var<uniform> avatarMarks: array<vec4f, ${marks.length / 4}>;
const inkSize_ = vec2f(${WIDTH}.0, ${HEIGHT}.0);
const nose_ = vec2f(0.0, -56.0);
fn inkGrid_(v: vec2f, step_: f32) -> vec2f {
  let half_ = vec2f(128.0, 120.0);
  let face = clamp(v, -half_, half_);
  return face + step_ * (v - face);
}
// Keep a 16 texel border for filtering through mip level 5.
const patternSpan_ = inkSize_ - 32.0;
fn inkOrigin_(tile: u32) -> vec2f {
  return vec2f(f32(tile % ${COLUMNS}u), f32(tile / ${COLUMNS}u)) * inkSize_;
}
fn inkRepeat_(p: vec2f, span: vec2f) -> vec2f {
  return select(fract(p), 1.0 - abs(2.0 * fract(0.5 * p) - 1.0), span < vec2f(0.0));
}
fn inkPattern_(id: u32, q: vec2f, footprint: f32) -> vec4f {
  let row = avatarMarks[id];
  if (row.x == 0.0) { return vec4f(0.0, 0.0, 1.0 / 3.0, 0.0); }
  let span = abs(row.yz);
  let local = inkRepeat_(q / span + 0.5, row.yz);
  let at = inkOrigin_(u32(row.x) - 1u) + 16.0 + patternSpan_ * local;
  let density = patternSpan_ / span;
  let level = log2(max(1.0, 0.5 * footprint * max(density.x, density.y)));
  return textureSampleLevel(avatarInk, linearSampler, at / vec2f(textureDimensions(avatarInk)), level);
}
fn avatarPrinted(kind: f32, x: f32, y: f32, w: f32) -> f32 {
  let id = u32(kind);
  if (id <= ${PRINT.speckle}u || id == ${PRINT.fade}u) { return avatarPlain(kind, x, y, w); }
  if (id == ${PRINT.web}u) { return avatarWeb(x, y, w); }
  let q = vec2f(x, select(y, clamp(y, 0.0, 3.0), id == ${PRINT.flames}u));
  let tone = inkPattern_(${CLOTH}u + id, q, w);
  return tone.x - tone.y;
}
fn avatarWeave(fab: u32, uv: vec2f, px: f32) -> vec4f {
  let id = ${WEAVE}u + fab;
  if (avatarMarks[id].x == 0.0) { return vec4f(1.0, 1.0, 0.0, 0.0); }
  let q = uv + vec2f(0.0, select(0.0, 0.22 * uv.x, fab == ${FB.bandage}u));
  let ink = inkPattern_(id, q, px);
  return vec4f(ink.r * 1.5, ink.g, (255.0 * ink.ba - 128.0) / 127.0);
}
fn weaveInk_(fab: u32, q: vec2f) -> vec4f {
  var tone = 1.0; var ao = 1.0; var g = vec2f(0.0);
  if (fab == ${FB.mail}u) { let e = q / 0.0105; let row = floor(e.y); let f = fract(vec2f(e.x + 0.5 * fract(row * 0.5) * 2.0, e.y)) - 0.5; let d = abs(length(f) - 0.34); let ring = 1.0 - smoothstep(0.07, 0.14, d); tone = mix(0.2, 1.15, ring); g = normalize(f + vec2f(1.0e-4)) * (length(f) - 0.34) * -5.0 * ring; }
  else if (fab == ${FB.scale}u) { let e = vec2f(q.x, -q.x) / 0.019 - q.y / 0.023; let f = abs(fract(e) - 0.5); let low9 = fract(e.x) + fract(e.y); tone = mix(0.78 + 0.26 * low9, 0.3, smoothstep(0.39, 0.46, max(f.x, f.y))); }
  else if (fab == ${FB.quilt}u) { let e = vec2f(q.x + q.y, q.x - q.y) / 0.075; let f = fract(e) - 0.5; let d = 0.5 - max(abs(f.x), abs(f.y)); let pf = vec2f(f.x + f.y, f.x - f.y); g = pf * 0.9 * smoothstep(0.0, 0.25, d); tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.01, 0.04, d)); ao *= mix(0.65, 1.0, smoothstep(0.0, 0.2, d)); }
  else if (fab == ${FB.cable}u) { let e = vec2f(q.x / 0.03, q.y / 0.026); let cx = fract(e.x) - 0.5; let tw = 0.18 * sin(e.y * 6.2832); let a = abs(cx - tw); let b = abs(cx + tw); let d = min(a, b); g.x = sign(cx) * smoothstep(0.02, 0.2, d) * 0.8; tone *= 0.72 + 0.4 * (1.0 - smoothstep(0.05, 0.22, d)); tone *= 1.0 - 0.1 * sin(e.y * 25.132741 + abs(cx) * 9.0); }
  else if (fab == ${FB.brocade}u) { let e1 = fract(q / 0.07) - 0.5; let e2 = fract(q / vec2f(0.056, 0.28 / 3.0)) - 0.5; let k2 = max(1.0 - smoothstep(-0.03, 0.03, avatarFlower(e1.x, e1.y)), 0.8 * (1.0 - smoothstep(0.02, 0.07, abs(length(e2) - 0.4)))); tone *= mix(0.86, 1.4, k2); }
  else if (fab == ${FB.mesh}u) { let f = fract(q / 0.006 + vec2f(0.0, 0.0)) - 0.5; tone *= 1.0 - 0.45 * (1.0 - smoothstep(0.16, 0.26, length(f))); }
  else if (fab == ${FB.bandage}u) { let u = (q.y + 0.004 * sin(q.x * 37.0)) / 0.046; let f = fract(u); let h = avatarHash(vec2f(4.0 * fract(floor(u) * 0.25), 3.0)); tone *= 0.82 + 0.26 * h; tone *= mix(0.5, 1.0, smoothstep(0.0, 0.16 + 0.1 * h, f)); g.y = -(0.5 - f) * 0.9; tone *= 1.0 + 0.1 * sin(q.x * 1406.0) * sin(q.y * (40.0 * 6.2831853 / 0.184)); }
  return vec4f(tone / 1.5, ao, (127.0 * g + 128.0) / 255.0);
}
fn avatarWriteInk(px: Pixel) -> vec4f {
  let tile = px.px.x / ${WIDTH}u + (px.px.y / ${HEIGHT}u) * ${COLUMNS}u;
  let kind = u32(avatarMarks[tile].w);
  if (kind == 0u) { return vec4f(); }
  let texel = vec2f(px.px) + 0.5 - inkOrigin_(tile) - inkSize_ * 0.5;
  if (kind >= ${COVER}u) {
    let span = avatarMarks[kind].yz;
    let q = (inkRepeat_(texel / patternSpan_ + 0.5, span) - 0.5) * abs(span);
    let w = 0.5 * abs(span.y) / patternSpan_.y;
    if (kind >= ${WEAVE}u) { return weaveInk_(kind - ${WEAVE}u, q); }
    if (kind >= ${CLOTH}u) {
      let ink = avatarPrint(f32(kind - ${CLOTH}u), q.x, q.y, w);
      return vec4f(max(ink, 0.0), max(-ink, 0.0), 0.0, 1.0);
    }
    if (kind == ${COVER}u) { return vec4f(avatarFbm(q.x, q.y)); }
    let c = avatarCover(f32(kind - ${COVER}u), q.x, q.y, w);
    return vec4f(c.xy, c.z / 3.0, c.w);
  }
  let at = inkGrid_(texel, 4.0) + nose_;
  let l = saturate(avatarMark(f32(kind), at.x, at.y));
  // Filter the three ink weights together, premultiplied by their coverage.
  return max(l.x, l.y) * vec4f((1.0 - l.y) * (1.0 - l.z), l.y, (1.0 - l.y) * l.z, 1.0);
}
fn avatarPainted(tone: vec3f, k: Thing, x: f32, y: f32, shade: f32) -> vec4f {
  var o = vec4f(tone, 0.0);
  let position = clamp(inkGrid_(vec2f(x, y) - nose_, 0.25) + inkSize_ * 0.5, vec2f(0.5), inkSize_ - 0.5);
  for (var i = 0u; i < ${LOOKN}u; i++) {
    let e = ${OVERS * 8}u + 8u * i;
    let kind = avatar_skinned_n(k, e);
    if (kind < 0.5) { break; }
    let index = u32(avatarMarks[u32(kind)].x);
    if (index == 0u) { continue; }
    let tile = index - 1u;
    let uv = (position + inkOrigin_(tile)) / vec2f(textureDimensions(avatarInk));
    let l = textureSampleLevel(avatarInk, linearSampler, uv, 0.0);
    let side = avatar_skinned_n(k, e + 6u);
    let h = avatar_skinned_n(k, e + 4u) * select(1.0, smoothstep(-3.0, 3.0, x * side), abs(side) > 0.5);
    let t = l.r * avatarTone(avatar_skinned_n(k, e + 1u)) + l.g * avatarTone(avatar_skinned_n(k, e + 2u)) + l.b * avatarTone(avatar_skinned_n(k, e + 3u));
    o = (1.0 - h * l.a) * o + h * vec4f(t * shade, avatar_skinned_n(k, e + 5u) * l.a);
  }
  return o;
}
fn avatarHair(tone: vec3f, k: Thing, share: f32, lock: f32, light_: f32) -> vec3f {
  let d = avatarDyed(share, lock); var o = tone; let r = avatar_skinned_n(k, ${OVERS * 8 + LOOKN * 8 + 8}u); let e = avatar_skinned_n(k, ${OVERS * 8 + LOOKN * 8 + 9}u); let s = avatar_skinned_n(k, ${OVERS * 8 + LOOKN * 8 + 10}u);
  if (e > 0.5) { o = mix(o, avatarTone(e - 1.0) * light_, d.y); } if (s > 0.5) { o = mix(o, avatarTone(s - 1.0) * light_, d.z); } if (r > 0.5) { o = mix(o, avatarTone(r - 1.0) * light_, d.x); } return o;
}
fn avatarPlace(k: Thing, rest: vec3f, arm: f32, leg: f32) -> vec4f { let e = ${OVERS * 8 + LOOKN * 8}u; return avatarOnBody(arm, leg, rest.x, rest.y, rest.z, avatar_skinned_n(k, e), avatar_skinned_n(k, e + 1u), avatar_skinned_n(k, e + 2u), avatar_skinned_n(k, e + 3u), avatar_skinned_n(k, e + 4u), avatar_skinned_n(k, e + 5u), avatar_skinned_n(k, e + 6u), avatar_skinned_n(k, e + 7u), 1.0); }
// (and of their head, hh from its middle: from the jaw down its place goes over into the body's, so what lies on a neck runs on over the join of the two nets)
fn avatarOfHead(k: Thing, hh: vec3f, rest: vec3f) -> vec4f { var on = vec2f(atan2(hh.x, hh.z) * 0.09, 1.595 + hh.y); let t = smoothstep(-0.148, -0.095, hh.y); if (t < 1.0) { on = mix(avatarPlace(k, rest, 0.0, 0.0).zw, on, t); } return vec4f(3.0, sign(hh.x + 1.0e-5), on); }
`;

const own = (b) => (b > 0 ? [b, b + 1] : []), named = (like) => BONES.flatMap((b, i) => (like.test(b) ? [i] : [])), ARMB = [...named(/Arm|Hand|Thumb|Index|Middle|Ring|Little|finger/i), ...own(rigged.HINGES)], LEGB = [...named(/Leg|Foot/), ...own(rigged.HINGES + 2), ...own(TOES), ...own(rigged.THIGHS)]; function any(L, v) { return L.reduce((runs, i) => { const r = runs.at(-1); if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]); return runs; }, []).map(([a, b]) => `(${v} >= ${a}u && ${v} <= ${b}u)`).join(" || "); }

const HEADB = [`q == ${BI.head}u`, ...SOFTS.flatMap((x, i) => (x.on === BI.head ? [`q == ${BONES.length + i}u`] : [])), `(q >= ${CHAINS}u && q < ${RINGS}u)`].join(" || ");
const LIMBWGSL = `fn avatarLimbs(b: vec4u, w: vec4f) -> vec3f { var o = vec3f(0.0); for (var i = 0u; i < 4u; i++) { let q = b[i]; if (${any(ARMB, "q")}) { o.x += w[i]; } else if (${any(LEGB, "q")}) { o.y += w[i]; } else if (${HEADB}) { o.z += w[i]; } } return o; }`;

export const listed = ["avatarSkinned", "avatarCoat", "avatarCoatOf", "avatarTurns", "avatarLies_", "avatarPainted", "avatarPrinted", "avatarWeave", "avatarPlace", "avatarOfHead", "avatarAsLimb", "avatarLimbs", "avatarHair"];
export const shader = `${avatarFbm.wgsl}
${avatarCover.wgsl}
${avatarFlakes.wgsl}
${avatarWhere.wgsl}
${avatarMark.wgsl}
${avatarOnBody.wgsl}
${avatarAlong.wgsl}
${avatarOnCloth.wgsl}
${avatarAsLimb.wgsl}
${avatarPrint.wgsl}
${avatarFlower.wgsl}
${avatarPlain.wgsl}
${avatarWeb.wgsl}
${avatarDyed.wgsl}
` + LIMBWGSL + SKINWGSL;

export const coatOf = (P) => (P.skin.over.length ? 1 : 0) + (P.face && P.face.paint.length ? 2 : 0) + (P.hair && (P.hair.roots || P.hair.streaks || P.hair.ends) ? 4 : 0);

export const standsBy = (P, sk) => (sk.stance ? (sk.stance.spec.lies ? 2 : sk.stance.spec.round && !P.face ? 3 : 1) : 0);

export function numbers(P, who, draw = false) {
  if (draw) inkOf(P);
  const marked = headMarked(P), over = P.skin.over, looks = P.face ? P.face.paint : [], H = P.hair, dyed = H && (H.roots || H.streaks || H.ends); if (!over.length && !looks.length && !dyed) return null;
  const o = new Float32Array(SKINS);  over.forEach((c, i) => { const on = (c.onto ? 1 : 0) + (c.ground ? 2 : 0) + (marked && COVERMARK[COVERS[c.kind]] ? 4 : 0); o.set([c.kind, c.bits, c.tone, c.tone2, c.much, c.size, c.soft, on], i * 8); o[OVERS * 8 + 7] |= on; }); looks.forEach((c, i) => {
    const e = OVERS * 8 + i * 8;
    o.set([c.kind, c.tone, c.tone2, c.tone3, c.much, c.glow, c.side], e);
  });
  const J = who.sk.J, j = (n) => J[BI[n]], j0 = (n) => J0[BI[n]], e = OVERS * 8 + LOOKN * 8, sh = j("leftUpperArm"), tk = (j0("neck")[1] - j0("hips")[1]) / (j("neck")[1] - j("hips")[1]),  ft = who.sk.stance?.spec.chain ? 0 : j("leftFoot")[1], lk = (j0("leftUpperLeg")[1] - j0("leftFoot")[1]) / (j("leftUpperLeg")[1] - ft);
  o.set([Math.abs(sh[0]), sh[1], Math.hypot(j("leftHand")[0] - sh[0], j("leftHand")[1] - sh[1]) / Math.hypot(j0("leftHand")[0] - j0("leftUpperArm")[0], j0("leftHand")[1] - j0("leftUpperArm")[1]), Math.abs(j("leftUpperLeg")[0]), j0("hips")[1] - tk * j("hips")[1], tk, j0("leftFoot")[1] - lk * ft, lk], e);
  o[SKINS - 1] = standsBy(P, who.sk);
  
  if (dyed) o.set([H.roots ? pack8(H.roots) + 1 : 0, H.ends ? pack8(H.ends) + 1 : 0, H.streaks ? pack8(H.streaks) + 1 : 0], e + 8);
  return o;
}

export const hairShare = (H, x, y, z) => clamp(H.falls > 0.22 ? (0.11 - y) / (H.falls + 0.03) : (Math.hypot(x, y - 0.015, z) - 0.1) / (0.03 + H.top * 1.1 + H.falls * 0.25));

export function avatarDyed(share, way) { return [1 - smooth(0.1, 0.32, share + 0.05 * way), smooth(0.4, 0.85, share + 0.08 * way), smooth(0.26, 0.34, way)]; }
export function dyedAt(S, H, tone, x, y, z) { const e = OVERS * 8 + LOOKN * 8 + 8, d = avatarDyed(hairShare(H, x, y, z), noise2(Math.atan2(x, z) * 5.5, y * 1.5)); if (S[e + 1]) tone = mix8(tone, unpack8(S[e + 1] - 1), d[1]); if (S[e + 2]) tone = mix8(tone, unpack8(S[e + 2] - 1), d[2]); if (S[e]) tone = mix8(tone, unpack8(S[e] - 1), d[0]); return tone; }

export function tailedAt(tail, S, tone, arm, leg, x, y, z) { const m = OVERS * 8 + LOOKN * 8, q = avatarOnBody(arm, leg, x, y, z, S[m], S[m + 1], S[m + 2], S[m + 3], S[m + 4], S[m + 5], S[m + 6], S[m + 7], 1), on = avatarWhere(tail.bits, avatarAsLimb(S[SKINS - 1], q[0]), q[1], q[2], q[3], 0.3); return on > 0.004 ? mix8(tone, tail.tone, clamp(on)).map(Math.round) : tone; }


export function skinnedAt(S, tone, limb, side, a, b, worn, at = null) {
  const m9 = OVERS * 8 + LOOKN * 8, hip = limb > 1.5 ? S[m9 + 3] : 0, [a9, out] = at && (limb < 0.5 || limb > 1.5) ? avatarOnCloth(a, Math.hypot(Math.abs(at[0]) - hip, at[2]), hip > 0.001 ? 0.08 : 0.15) : [a, 0], long9 = avatarAlong(limb, b, S[m9 + 3], S[m9 + 4], S[m9 + 5], S[m9 + 6], S[m9 + 7]) - out;
  for (let i = 0; i < OVERS; i++) {
    const e = i * 8, kind = S[e]; if (kind < 0.5) break; if (worn === 2 ? !(S[e + 7] & 4) : worn && !(S[e + 7] & 1)) continue; if (worn === 1.25 && COVERS[kind] === "glitter") continue; const ground = (S[e + 7] & 2) !== 0 && worn !== 2; const on = avatarWhere(S[e + 1], avatarAsLimb(S[SKINS - 1], limb), side, a, b, S[e + 6]); if (on < 0.01) continue;
    const size = S[e + 5] * 1.7, much = S[e + 4], flakes = COVERS[kind] === "glitter" ? avatarFlakes([a / size, b / size, 0], 0.6) : null, c = flakes ? [mix(0.02 * much, flakes[1] < much ? 0.75 * flakes[0] : 0, flakes[3]), flakes[2], 1.1, 0] : (COVERSTUFF[COVERS[kind]] === 1 ? cellStuff : avatarCover)(kind, a9 / size + i * 7.3, (kind > 2.5 && kind < 5.5 && limb > 0.5 && limb < 1.5 ? -b : long9) / size, 0.2), patch = much < 0.995 && !flakes ? smooth(0.93 - much, 1.07 - much, avatarFbm(a9 * 8 + i * 3, long9 * 8)) : 1, h = (ground ? 1 : c[0]) * patch * smooth(0, 0.5 + 0.5 * S[e + 6], on);
    if (h > 0.02) { const l = mix(1, c[2], 0.7); tone = mix8(tone, mix8(unpack8(S[e + 2]), unpack8(S[e + 3]), ground ? 1 - c[0] : clamp(c[1])).map((v) => Math.min(255, v * l)), clamp(h)); }
  }
  return tone;
}
export function paintedAt(S, tone, x, y) {
  let l;
  for (let i = 0; i < LOOKN; i++) { const e = OVERS * 8 + i * 8, o = i * 3; if (S[e] < 0.5) break; l ??= avatarLook(S[e], S[e + 8], x, y); const side = S[e + 6], h = clamp(Math.max(l[o], l[o + 1])) * S[e + 4] * (side ? smooth(-3, 3, x * side) : 1); if (h > 0.02) tone = mix8(tone, mix8(mix8(unpack8(S[e + 1]), unpack8(S[e + 3]), clamp(l[o + 2])), unpack8(S[e + 2]), clamp(l[o + 1])), h); }
  return tone;
}

;$run.rule=2;$module("avatar/skins.js",$m,{});
