import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./feet.js";$run.rule=3;

import { MATTER as M, clamp, smooth } from "./person.js";
import { HANDS } from "./handmap.js";
import { FLUSHES, PALES } from "./flushes.js";

const FIFTH = [[4557, 4693], [9207, 9343]], IN = 0.1755, U = 1 / 16000;

export function footed(std, A, n, of) {
  const on = []; for (let i = 0; i < n; i++) if (A[i * 3 + 1] * U < 0.1) on.push(i); if (!on.length) return;
  const boxOf = (at) => { const b = [9, 9, 9, -9, -9]; for (const i of on) { if (A[i * 3 + 1] * U > 0.06) continue; const x = Math.abs(at(i * 3)), y = at(i * 3 + 1), z = at(i * 3 + 2); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.min(b[2], z); b[3] = Math.max(b[3], x); b[4] = Math.max(b[4], z); } return b; };
  const a = boxOf((o) => A[o] * U), b = boxOf((o) => std[o]), kx = (b[3] - b[0]) / (a[3] - a[0]), kz = (b[4] - b[2]) / (a[4] - a[2]);
  for (const i of on) {
    const o = i * 3, x = A[o] * U, y = A[o + 1] * U, z = A[o + 2] * U, w = smooth(0.5, 0.66, (z - a[2]) / (a[4] - a[2])) * smooth(0.09, 0.06, y); if (!(w > 0)) continue;
    const j = of ? of[i] : i, r = Math.abs(x), own = r < IN && FIFTH.some(([from, to]) => j >= from && j <= to) ? IN - (IN - r) * 0.25 : r, to = [Math.sign(x) * (b[0] + (own - a[0]) * kx), b[1] + ((y - a[1]) * (kx + kz)) / 2, b[2] + (z - a[2]) * kz]; for (let e = 0; e < 3; e++) std[o + e] += (to[e] - std[o + e]) * clamp(w);
  }
}

const MAPS = new WeakMap(), HIGH = 0.26;
export function footMap(B) {
  let M = MAPS.get(B); if (M !== undefined) return M; M = new Float32Array(3 * B.n).fill(NaN); const A = B.shape[1];
  for (let i = 0, o = 0; i < B.n; i++, o += 3) if (A[o + 1] * U < HIGH) { M[o] = HANDS + A[o + 2] * U; M[o + 1] = 1 + Math.abs(A[o]) * U; M[o + 2] = A[o + 1] * U; }
  MAPS.set(B, M); return M;
}

const BONE = [-0.011, 0.084, 0.002, 0.094], MIDDLE = 0.1145;

export function ankled(std, A, n) {
  let a = 0, b = 0; for (let o = 2; o < n * 3; o += 3) if (A[o - 1] * U < 0.06) { a = Math.max(a, A[o] * U); b = Math.max(b, std[o]); } const k = a > 0 ? clamp(b / a, 0.6, 1.4) : 1;
  for (let o = 0; o < n * 3; o += 3) {
    const y = A[o + 1] * U; if (y > 0.2) continue; const z = A[o + 2] * U, r = Math.abs(A[o]) * U - MIDDLE, side = r < 0 ? -1 : 1, out = smooth(0.012, 0.03, r), inn = smooth(0.012, 0.03, -r), near = (e, wide) => Math.exp(-((z - BONE[e]) ** 2 + ((y - BONE[e + 1]) / 1.2) ** 2) / wide ** 2);
    const d = 0.003 * (near(0, 0.018) * out + near(2, 0.019) * inn) - 0.0045 * Math.exp(-(((z + 0.034) / 0.013) ** 2)) * smooth(0.062, 0.09, y) * smooth(0.2, 0.13, y) * Math.max(out, inn) - 0.004 * Math.exp(-(((z - 0.05) / 0.03) ** 2)) * inn * smooth(0.055, 0.03, y);
    if (d !== 0) std[o] += Math.sign(A[o]) * side * d * k;
    if (z > 0.135 && y < 0.06) {
      const x = r + MIDDLE; let t = 0, far = 9; for (let i = 0; i < 5; i++) { const e = i * 6, p = x - TOES[e], q = z - TOES[e + 1], c = Math.abs(p * TOES[e + 3] - q * TOES[e + 2]) / TOES[e + 5]; if (c < far) { far = c; t = i; } }
      const w = smooth(-0.004, 0.02, z - TOES[t * 6 + 1]); std[o] += Math.sign(A[o]) * APART[t] * w * k; std[o + 1] *= 1 - LESS[t] * w;
    }
  }
}

const TOES = [[0.091, 0.146, 0.09, 0.199, 0.0185], [0.1165, 0.147, 0.121, 0.191, 0.0105], [0.1345, 0.141, 0.143, 0.181, 0.0105], [0.15, 0.133, 0.162, 0.166, 0.0105], [0.165, 0.121, 0.177, 0.147, 0.0105]].flatMap(([x, z, x1, z1, half]) => { const l = Math.hypot(x1 - x, z1 - z); return [x, z, (x1 - x) / l, (z1 - z) / l, l, half]; });

const APART = [-0.0028, 0.0004, 0.0006, 0.0006, 0.0006], LESS = [-0.05, 0.02, 0.07, 0.12, 0.17];

const f5 = (v) => v.toFixed(5);
const DIGITS = [[0.09, 0.1908, 0.0112, 0.011, 2], [0.1238, 0.1856, 0.0074, 0.0078, 6], [0.1463, 0.1772, 0.007, 0.0073, 9], [0.1638, 0.1636, 0.0063, 0.0064, 12], [0.18, 0.1455, 0.0053, 0.0053, 9]].flatMap(([x, z, w, l, turn], i) => [TOES.slice(6 * i, 6 * i + 4), [TOES[6 * i + 4], TOES[6 * i + 5], Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)], [x, z, w, l]]);

const FOOT = `
const avatarFootDigits_ = array<vec4f, ${DIGITS.length}>(${DIGITS.map((r) => `vec4f(${r.map(f5).join(", ")})`).join(", ")});
fn avatarFootBell_(d: f32) -> f32 { return exp(-d * d); }
fn avatarFoot(x: f32, y: f32, z: f32, nx: f32, ny: f32, nz: f32, px: f32) -> vec4f {
  let out = smoothstep(0.1, 0.6, nx); let inn = smoothstep(0.1, 0.6, -nx); let top = smoothstep(0.1, 0.6, ny); let on = 1.0 - smoothstep(0.2, 0.24, y);
  var high = 0.0; var light = 1.0; var flush = 0.0; var nail = 0.0;
  // (A PLACE ASKS FOR WHAT LIES THERE AND FOR NO MORE: five toes asked of every place were a twentieth of what people cost a phone)
  if (z < 0.05 && y > 0.03) {
    let ro = length(vec2f(z - ${BONE[0]}, (y - ${BONE[1]}) / 1.2)); let ri = length(vec2f(z - ${BONE[2]}, (y - ${BONE[3]}) / 1.15));
    let bo = avatarFootBell_(ro / 0.0145) * out; let bi = avatarFootBell_(ri / 0.015) * inn; let bone = max(bo, bi);
    let deep = avatarFootBell_((z + 0.034) / 0.0115) * avatarBand(y, 0.055, 0.092, 0.105, 0.175) * max(out, inn);
    let dip = avatarFootBell_((ro - 0.023) / 0.008) * out * (1.0 - smoothstep(0.074, 0.094, y)) + avatarFootBell_((ri - 0.024) / 0.008) * inn * (1.0 - smoothstep(0.084, 0.104, y));
    high = 0.005 * bo + 0.0042 * bi - 0.0026 * deep - 0.0008 * dip; light = 1.0 + 0.06 * bone - 0.09 * deep - 0.07 * dip; flush = 0.45 * bone;
  }
  if (z > 0.068) {
    var t = 0u; var u = 0u; var near = 99.0; var next = 99.0; var cord = 0.0; var knob = 0.0;
    for (var i = 0u; i < 5u; i++) {
      let toe = avatarFootDigits_[3u * i]; let sizes = avatarFootDigits_[3u * i + 1u];
      let p = x - toe.x; let q = z - toe.y; let a = p * toe.z + q * toe.w; let at = abs(p * toe.w - q * toe.z) / sizes.y;
      let go = clamp((z - 0.04) / (toe.y - 0.04), 0.0, 1.0);
      cord = max(cord, avatarFootBell_((x - 0.112 - (toe.x - 0.112) * go) / (0.0034 + 0.0024 * go)) * smoothstep(0.35, 0.85, go) * (1.0 - smoothstep(-0.012, 0.004, q)));
      if (at < 1.6) { knob += 0.001 * avatarFootBell_((a + 0.004) / 0.008) * avatarFootBell_(at / 0.7) + 0.0009 * avatarFootBell_((a - 0.42 * sizes.x) / 0.005) * (1.0 - smoothstep(0.85, 1.15, at)); }
      if (at < near) { next = near; u = t; near = at; t = i; } else if (at < next) { next = at; u = i; }
    }
    high += (0.0002 * cord + knob) * top; light += 0.05 * cord * top;
    let first = avatarFootDigits_[3u * t]; let other = avatarFootDigits_[3u * u]; let sizes = avatarFootDigits_[3u * t + 1u];
    let p = x - first.x; let q = z - first.y; let l = sizes.x; let l2 = avatarFootDigits_[3u * u + 1u].x;
    let a = p * first.z + q * first.w; let b = (x - other.x) * other.z + (z - other.y) * other.w;
    if (a > -0.03) {
      let c = near; let j = a - 0.42 * l; let round = 1.0 - smoothstep(0.85, 1.15, c); let w = max(0.00045, px); let fine = 1.0 - smoothstep(0.0005, 0.0018, px);
      flush = max(flush, round * max(0.85 * smoothstep(0.62 * l, 0.95 * l, a), 0.75 * avatarFootBell_(j / 0.0055) * top));
      light -= 0.2 * top * (avatarFootBell_((c - 1.05) / 0.16) * avatarBand(a, -0.004, 0.006, 0.8 * l, l) + avatarFootBell_((next - 1.05) / 0.16) * avatarBand(b, -0.004, 0.006, 0.8 * l2, l2));
      if (fine > 0.0) { let bow = 0.0012 * c * c; light -= fine * round * top * (1.0 - smoothstep(0.5, 1.0, c)) * (0.13 * avatarFootBell_(j / w) + 0.09 * (avatarFootBell_((j + 0.0025 + bow) / w) + avatarFootBell_((j - 0.0025 - bow) / w))); }
      if (a > 0.3 * l && ny > 0.02) {
        let plate = avatarFootDigits_[3u * t + 2u]; let e = x - plate.x; let g = z - plate.y;
        let h = (e * sizes.z - g * sizes.w) / plate.z; let v = (e * sizes.w + g * sizes.z) / plate.w;
        let off = (1.0 - sqrt(sqrt(h * h * h * h + v * v * v * v))) * plate.z; let faces = smoothstep(0.02, 0.25, ny);
        nail = smoothstep(-0.5 * w, 0.5 * w, off) * faces;
        high += 0.0005 * smoothstep(-0.0002, 0.0009, off) * faces;
        light += nail * (0.12 + fine * (0.08 * (1.0 - smoothstep(-0.9, -0.55, v)) + 0.16 * smoothstep(0.62, 0.8, v))) - 0.26 * faces * (1.0 - nail) * smoothstep(-0.0016 - w, -0.0001, off) * (1.0 - smoothstep(0.5, 0.95, v));
      }
    }
  }
  let low = 1.0 - smoothstep(0.03, 0.05, y); let tread = (1.0 - smoothstep(-0.8, -0.3, ny)) * (1.0 - smoothstep(0.02, 0.04, y));
  flush = max(flush, max(0.38 * (1.0 - smoothstep(-0.062, -0.025, z)) * (1.0 - smoothstep(0.02, 0.075, y)), max(0.5 * avatarFootBell_((z - 0.112) / 0.022) * inn * low, 0.4 * tread)));
  light += 0.05 * tread - 0.14 * avatarFootBell_((z - 0.045) / 0.028) * inn * low;
  return vec4f(flush * on, 1.0 - (1.0 - light) * on, nail, high * on);
}
`;
export const avatarFoot = { wgsl: FOOT };

export const footPainted = (faces, stands) => `    if ((flag & 1u) != 0u && m != ${M.fur}u && m != ${M.hair}u) {${stands ? " var high9 = 0.0;" : ""} if (c.uv.x > ${HANDS - 1}.0 && c.uv.x < ${HANDS}.35 && c.uv.y > 0.9) { let f9 = ${faces}; let o9 = avatarFoot(c.uv.y - 1.0, c.strip.x, c.uv.x - ${HANDS}.0, select(-1.0, 1.0, c.rest.x > 0.0) * f9.x, f9.y, f9.z, px);
      tone *= ${FLUSHES("o9.x")}; tone = mix(tone, ${PALES}, o9.z) * o9.y;${stands ? " rough = mix(rough, 0.4, o9.z); high9 = o9.w;" : ""} }${stands ? " dh += vec2f(dpdx(high9), dpdy(high9));" : ""} }`;

;$run.rule=2;$module("avatar/feet.js",$m,{});
