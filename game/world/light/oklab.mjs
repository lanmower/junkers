import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./oklab.mjs";$run.rule=3;
export function hex8(text, out = []) {
  const m = /^#?((?:[0-9a-f]{3}){1,2})$/i.exec(text);
  if (!m) return null;
  const n = parseInt(m[1], 16), bits = m[1].length === 6 ? 8 : 4, mask = (1 << bits) - 1;
  for (let i = 0; i < 3; i++) out[i] = (n >> ((2 - i) * bits) & mask) * (255 / mask);
  return out;
}


export function oklab(L, A, B, to = [0, 0, 0], at = 0) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, z = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  to[at] = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * z; to[at + 1] = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * z; to[at + 2] = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * z;
  return to;
}

export function oklabOf(r, g, b, to = [0, 0, 0], at = 0) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), z = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  to[at] = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * z; to[at + 1] = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * z; to[at + 2] = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * z;
  return to;
}

;$run.rule=2;$module("light/oklab.mjs",$m,{});
