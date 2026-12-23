import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./noise.js";$run.rule=3;noise2.wgsl=`fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
const X2_o7dqz3: array<f32, 16> = array<f32, 16>(1.3992981910705566, 1.214424967765808, 0.8446666598320007, 0.3463154733181, (-0.2047591209411621), (-0.7246609926223755), (-1.1342397928237915), (-1.3711408376693726), (-1.3992981910705566), (-1.214424967765808), (-0.8446666598320007), (-0.3463154733181), 0.2047591209411621, 0.7246609926223755, 1.1342397928237915, 1.3711408376693726);
const Y2_1dcm0vz: array<f32, 16> = array<f32, 16>(0.2047591209411621, 0.7246609926223755, 1.1342397928237915, 1.3711408376693726, 1.3992981910705566, 1.214424967765808, 0.8446666598320007, 0.3463154733181, (-0.2047591209411621), (-0.7246609926223755), (-1.1342397928237915), (-1.3711408376693726), (-1.3992981910705566), (-1.214424967765808), (-0.8446666598320007), (-0.3463154733181));
fn way_1uujukf(h: i32) -> u32 {
  return (bitcast<u32>(((h ^ bitcast<i32>((bitcast<u32>(h) >> 15u))) * 739982445)) >> 28u);
}
fn noise2(x: f32, y: f32) -> f32 {
  let xf: f32 = floor(x);
  let yf: f32 = floor(y);
  let xi: i32 = jsInt(xf);
  let yi: i32 = jsInt(yf);
  let a: f32 = (x - xf);
  let b: f32 = (y - yf);
  let x0: i32 = (xi * 668265261);
  let x1: i32 = ((xi + 1) * 668265261);
  let y0: i32 = ((yi * 374761393) ^ (-1062045947));
  let y1: i32 = (((yi + 1) * 374761393) ^ (-1062045947));
  let u: f32 = (((a * a) * a) * ((a * ((a * 6.0) - 15.0)) + 10.0));
  let v: f32 = (((b * b) * b) * ((b * ((b * 6.0) - 15.0)) + 10.0));
  var p: f32 = 0.0;
  var q: f32 = 0.0;
  {
    var k: i32 = 0;
    loop {
      if !(k < 4) { break; }
      let i: i32 = (k & 1);
      let j: i32 = (k >> 1u);
      let g: u32 = way_1uujukf((select(x0, x1, (i == 1)) ^ select(y0, y1, (j == 1))));
      let n: f32 = ((X2_o7dqz3[g] * (a - f32(i))) + (Y2_1dcm0vz[g] * (b - f32(j))));
      let w: f32 = select((1.0 - u), u, (i == 1));
      p = select(p, q, (k == 2));
      q = (select(q, 0.0, (k == 2)) + (w * n));
      continuing {
        k = k + 1;
      }
    }
  }
  return (p + (v * (q - p)));
}`;

const X2 = Float32Array.from({ length: 16 }, (_, k) => 1.4142 * Math.cos((k + 0.37) * Math.PI / 8)), Y2 = Float32Array.from({ length: 16 }, (_, k) => 1.4142 * Math.sin((k + 0.37) * Math.PI / 8));
const X3 = new Float32Array([1, -1, 1, -1, 1, -1, 1, -1, 0, 0, 0, 0, 1, -1, 0, 0]), Y3 = new Float32Array([1, 1, -1, -1, 0, 0, 0, 0, 1, -1, 1, -1, 1, 1, -1, -1]), Z3 = new Float32Array([0, 0, 0, 0, 1, 1, -1, -1, 1, 1, -1, -1, 0, 0, 1, -1]);
const SHEET = Math.imul(7, 0x1b873593);

function way(h) { return Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 28; }
export function noise2(x, y) {
  const xf = Math.floor(x), yf = Math.floor(y), xi = xf | 0, yi = yf | 0, a = x - xf, b = y - yf;
  const x0 = Math.imul(xi, 0x27d4eb2d), x1 = Math.imul(xi + 1, 0x27d4eb2d), y0 = Math.imul(yi, 0x165667b1) ^ SHEET, y1 = Math.imul(yi + 1, 0x165667b1) ^ SHEET;
  const u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10);
  
  let p = 0, q = 0;
  for (let k = 0; k < 4; k++) {
    const i = k & 1, j = k >> 1, g = way((i === 1 ? x1 : x0) ^ (j === 1 ? y1 : y0)), n = X2[g] * (a - i) + Y2[g] * (b - j), w = i === 1 ? u : 1 - u;
    p = k === 2 ? q : p; q = (k === 2 ? 0 : q) + w * n;
  }
  return p + v * (q - p);
}
export function noise3(x, y, z) {
  const xf = Math.floor(x), yf = Math.floor(y), zf = Math.floor(z), xi = xf | 0, yi = yf | 0, zi = zf | 0, a = x - xf, b = y - yf, c = z - zf;
  const x0 = Math.imul(xi, 0x27d4eb2d), x1 = Math.imul(xi + 1, 0x27d4eb2d), y0 = Math.imul(yi, 0x165667b1), y1 = Math.imul(yi + 1, 0x165667b1), z0 = Math.imul(zi, 0x1b873593), z1 = Math.imul(zi + 1, 0x1b873593);
  const u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10), w = c * c * c * (c * (c * 6 - 15) + 10);
  
  let lower = 0, plane = 0, row = 0;
  for (let k = 0; k < 4; k++) {
    const j = k & 1, h = k >> 1, d = (j === 1 ? y1 : y0) ^ (h === 1 ? z1 : z0), left = way(x0 ^ d), right = way(x1 ^ d), dy = b - j, dz = c - h;
    const n = X3[left] * a + Y3[left] * dy + Z3[left] * dz, m = X3[right] * (a - 1) + Y3[right] * dy + Z3[right] * dz;
    const next = n + u * (m - n); lower = k === 2 ? plane : lower; plane = row + v * (next - row); row = next;
  }
  return lower + w * (plane - lower);
}

;$run.rule=2;$module("noise/noise.js",$m,{});
