import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stirred.js";$run.rule=3;
import { plane, ringNow, FOLLOWED, OVERS } from "./now.js";
export const listed = [];

export const DEEP = 1024, MOVES = 4, FOOT = MOVES, ABOVE = FOOT + 1, SQUARE = 384, OVER_PX = 256, BLOCK = 8, BLOCKS = OVER_PX / BLOCK, OVER = 64, OVER_MORE = DEEP / 2 - OVER / 2, WIDES = [[17, 32, 6], [48, 16, 8], [136, 16, 12]];

const HALF = BLOCKS / 2, LAID = WIDES.map(([reach, px, n], k) => { const r = (reach * px / SQUARE) % 1 || 1, a = r === 1 ? 2 : 1; return k ? [px + (n - a) / a, a, r] : [0]; }), from = (k) => BLOCKS * (2 * k - 0.5), SIZE = [from(OVERS), HALF + BLOCKS], UV = `vec2f(${1 / SIZE[0]}, ${1 / SIZE[1]})`;
export const textures = { overMoved: { format: "rgba16float", size: SIZE } };

export const inDepth = () => +(!plane.flat && ringNow[FOLLOWED] === 0);
export const passes = [{ label: "what moves under the sky", shader: "overMoves", target: "overMoved", times: inDepth }];

const G = (of, at) => `textureGather(${of}, nearestSampler, ${at})`, OF = "vec2f(textureDimensions(overStood))", TOPS = (c, at) => G(`${c}, overStood`, `(s + ${at}) / ${OF}`), STOOD = `textureSampleLevel(overStood, nearestSampler, (vec2f(p.px) + 0.5) / ${OF}, 0.0)`, [REACH, PX, N] = WIDES[0];
const TAPS = LAID.map(([, a, r], k, _, n = WIDES[k][2] / a, all = n - 2 + 2 * r) => Array.from({ length: n / 2 || 0 }, (_, i, v = i ? 1 : r, w = v + (2 * i < n - 2 ? 1 : r)) => [2 * i + 1.5 - v / w, w / all])), SUM = (k, at, f) => TAPS[k].map(([x, u]) => `${u.toFixed(8)} * ${f((at + x).toFixed(3))}`).join(" + ");
export const restsText = `var<private> overSum_: f32;
fn overRests_(k: u32, a: vec2u, b: vec2u) -> bool {
  overSum_ = dot(${G("0, overMoved", `vec2f(vec2u(${2 * BLOCKS}u * k, 0u) + ${HALF}u + clamp(b / ${BLOCK}u, vec2u(1u), vec2u(${BLOCKS - 1}u))) * ${UV}`)}, vec4f(1.0)); return overSum_ == 0.0;
}
fn overWide_(p: Pixel, q: vec2u) -> vec4f {
  let b = ${BLOCK}u * q; if (${[0, 1, 2, 3].map((i) => `overRests_(${OVERS - 1}u, b, b + ${BLOCK}u * vec2u(${i & 1}u, ${i >> 1}u))`).join(" && ")}) { return ${STOOD}; }
  overSum_ = 0.0; var sum = vec2f(0.0); for (var i = 0u; i < ${N * N}u; i += 4u) { sum += overBlocksTops(${OVERS - 1}u, (vec2f(q) + 0.5) * ${1 / PX}, ${REACH / SQUARE}, ${N}.0, f32(i)); } return vec4f(sum / ${4 * N * N}.0, 0.0, 1.0);
}
fn overPart_(q: vec2u, x: f32, y: f32) -> vec4f { return textureSampleLevel(overMoved, linearSampler, (vec2f(q) + vec2f(x, y)) * ${UV}, 0.0); }
`;
export const partsText = (k, px) => k ? `${STOOD} + ${SUM(k, from(k), (x) => `(${SUM(k, HALF, (y) => `overPart_(${px}, ${x}, ${y})`)})`)}` : `overWide_(p, ${px})`;

const LOW = (1 / OVER_PX).toFixed(7), HIGH = (1 - 1 / OVER_PX).toFixed(7), EDGE = `vec2f(${LOW}), vec2f(${HIGH})`, high = (z) => `clamp(${z} * ${OVER + OVER_MORE}.0 - ${OVER_MORE + OVER / 2}.0, vec4f(-${OVER_MORE + OVER / 2}.0), vec4f(${OVER / 2}.0)) * 0.125`, GOES = (at) => G("sunMoving", at), EACH = [...Array(16).keys()], ALL = (f, at) => at.map((i) => `g${i}`).reduce((x, g) => `${f}(${x}, ${g})`);
export const squareText = (name, moves) => `fn ${name}One(k: u32, t: vec2f) -> vec4f {
  let view = overDepth_camera[k].viewport; let q = clamp(t, ${EDGE}); var z = ${moves ? "vec4f(1.0); if (overSum_ < 8.0) { z = " : ""}${G("overDepth", "view.xy + q * view.zw")};${moves ? ` } let goes = sunMoving_camera[k + ${ABOVE}u].viewport; z = min(z, ${GOES("goes.xy + q * goes.zw")});` : ""}
  return ${high("z")};
}
fn ${name}(k: u32, t: vec2f, reach: f32, n: f32, i: f32) -> vec2f {
  let j = i + vec4f(0.0, 1.0, 2.0, 3.0); let row = floor((j + 0.5) / n); let a = t.x - reach + (j - row * n + 0.5) * (2.0 * reach / n); let b = t.y - reach + (row + 0.5) * (2.0 * reach / n);
  ${[..."xyzw"].map((c) => `let ${c} = ${name}One(k, vec2f(a.${c}, b.${c}));`).join(" ")} return vec2f(dot(x + y + z + w, vec4f(1.0)), dot(x, x) + dot(y, y) + dot(z, z) + dot(w, w));
}
`;

export const shader = `
fn overSpot_(c: vec2f, x: f32, y: f32) -> vec2f { return clamp(c + vec2f(x, y), ${EDGE}); }
fn overGoes_(t: vec2f) -> vec4f { let v = sunMoving_camera[${OVERS - 1 + ABOVE}u].viewport; return ${GOES("v.xy + t * v.zw")}; }
fn overAdds(goes: vec4f, t: vec2f) -> vec2f { let v = overDepth_camera[${OVERS - 1}u].viewport; let s = ${high(G("overDepth", "v.xy + t * v.zw"))}; let d = min(s, ${high("goes")}) - s; return vec2f(dot(d, vec4f(1.0)), dot(d, d + 2.0 * s)); }
fn overMoves(p: Pixel) -> vec4f {
  ${LAID.map(([side, a], k, _, [, px, n] = WIDES[k], at = EACH.slice(0, a * a)) => side ? `{ let q = p.px - vec2u(${from(k)}u, ${HALF}u); if (all(q < vec2u(${side}u))) {
    let c = (vec2f(q) - ${((n / 2 - 0.5) / a - 0.5).toFixed(2)}) * ${1 / px}; ${at.map((i) => `let t${i} = overSpot_(c, ${(i % a / a / px).toFixed(5)}, ${((i / a | 0) / a / px).toFixed(5)}); let g${i} = overGoes_(t${i});`).join(" ")}
    if (all(${ALL("min", at)} >= vec4f(1.0))) { return vec4f(0.0); }
    return vec4f((${at.map((i) => `overAdds(g${i}, t${i})`).join(" + ")}) * ${0.25 / (a * a)}, 0.0, 0.0);
  } }` : "").join("\n  ")}
  let b = p.px - ${HALF}u; let k = b.x / ${2 * BLOCKS}u; let c = vec2u(b.x % ${2 * BLOCKS}u, b.y); if (k >= ${OVERS}u || any(c >= vec2u(${BLOCKS}u))) { return vec4f(0.0); }
  let view = sunMoving_camera[k + ${ABOVE}u].viewport; let by = view.zw * ${1 / OVER_PX}; let from = view.xy + (vec2f(c) * ${BLOCK}.0 + 1.0) * by; let o = vec2f(0.0, 2.0);
  ${EACH.map((i) => `let g${i} = ${GOES(`from + by * vec2f(${i % 4 * 2}.0, ${i >> 2 << 1}.0)`)};`).join(" ")}
  let l = ${ALL("min", EACH)}; let top = min(min(l.x, l.y), min(l.z, l.w)); if (top >= 1.0) { return vec4f(0.0); }
  let h = ${ALL("max", EACH)}; let s = vec2f(c + vec2u(${BLOCKS}u * k, 0u)) * ${BLOCK / 2}.0; let low = ${["xx", "yx", "xy", "yy"].map((w) => TOPS(2, `1.0 + o.${w}`)).reduce((a, b) => `max(${a}, ${b})`)};
  return vec4f(f32(any(${high("vec4f(top)")} <= low + abs(low) / 1024.0)) + f32(all(h < vec4f(0.999)) && all(${TOPS(0, "2.0")} == vec4f(4.0))));
}
`;

;$run.rule=2;$module("light/stirred.js",$m,{});
