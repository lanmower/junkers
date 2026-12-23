import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fore.js";$run.rule=3;
export const FORE = new Float64Array(3);
export function fore(R) {
  const x = FORE[0], z = FORE[1], r = FORE[2], a = x * R.ux + z * R.uz, c = Math.abs(z * R.ux - x * R.uz), q = x * x + z * z, far = R.r + R.d + r;
  if (!(a + r > 0) || c - r > R.r || q > far * far) return false;
  return R.d > 0 || q <= r * r || (c <= r && a > 0) || a * Math.sqrt(q - r * r) + c * r > R.most * q;
}

;$run.rule=2;$module("ray/fore.js",$m,{});
