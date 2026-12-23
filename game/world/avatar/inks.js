import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./inks.js";$run.rule=3;pixelLab.wgsl=`fn pixelLab(r: f32, g: f32, b: f32) -> vec3f {
  let x: f32 = select(pow(((r + 0.055) / 1.055), 2.4), (r / 12.92), (r <= 0.04045));
  let y: f32 = select(pow(((g + 0.055) / 1.055), 2.4), (g / 12.92), (g <= 0.04045));
  let z: f32 = select(pow(((b + 0.055) / 1.055), 2.4), (b / 12.92), (b <= 0.04045));
  let l: f32 = pow((((0.4122214708 * x) + (0.5363325363 * y)) + (0.0514459929 * z)), 0.3333333333);
  let m: f32 = pow((((0.2119034982 * x) + (0.6806995451 * y)) + (0.1073969566 * z)), 0.3333333333);
  let s: f32 = pow((((0.0883024619 * x) + (0.2817188376 * y)) + (0.6299787005 * z)), 0.3333333333);
  return vec3f((((0.2104542553 * l) + (0.793617785 * m)) - (0.0040720468 * s)), (((1.9779984951 * l) - (2.428592205 * m)) + (0.4505937099 * s)), (((0.0259040371 * l) + (0.7827717662 * m)) - (0.808675766 * s)));
}`;pixelRgb.wgsl=`fn pixelRgb(L: f32, a: f32, b: f32) -> vec3f {
  var k: f32 = 1.0;
  var x: f32 = 0.0;
  var y: f32 = 0.0;
  var z: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 12) { break; }
      let l: f32 = (L + (((0.3963377774 * a) + (0.2158037573 * b)) * k));
      let m: f32 = (L - (((0.1055613458 * a) + (0.0638541728 * b)) * k));
      let s: f32 = (L - (((0.0894841775 * a) + (1.291485548 * b)) * k));
      let l3: f32 = ((l * l) * l);
      let m3: f32 = ((m * m) * m);
      let s3: f32 = ((s * s) * s);
      x = (((4.0767416621 * l3) - (3.3077115913 * m3)) + (0.2309699292 * s3));
      y = ((((-1.2684380046) * l3) + (2.6097574011 * m3)) - (0.3413193965 * s3));
      z = ((((-0.0041960863) * l3) - (0.7034186147 * m3)) + (1.707614701 * s3));
      if ((min(x, min(y, z)) > (-0.0005)) && (max(x, max(y, z)) < 1.0005)) {
        break;
      }
      k = (k * 0.9);
      continuing {
        i = i + 1;
      }
    }
  }
  x = min(max(x, 0.0), 1.0);
  y = min(max(y, 0.0), 1.0);
  z = min(max(z, 0.0), 1.0);
  return vec3f(select(((1.055 * pow(x, 0.4166666667)) - 0.055), (x * 12.92), (x <= 0.0031308)), select(((1.055 * pow(y, 0.4166666667)) - 0.055), (y * 12.92), (y <= 0.0031308)), select(((1.055 * pow(z, 0.4166666667)) - 0.055), (z * 12.92), (z <= 0.0031308)));
}`;pixelTurned.wgsl=`fn pixelTurned(a: f32, b: f32, hue: f32, most: f32, more: f32, tint: f32) -> vec2f {
  let c: f32 = (length(vec2f(a, b)) * more);
  let h: f32 = atan2(b, a);
  let d: f32 = (hue - h);
  let e: f32 = (d - (6.283185307 * floor(((d / 6.283185307) + 0.5))));
  let t: f32 = (h + min(max(e, (-most)), most));
  return vec2f(((c * cos(t)) + (tint * cos(hue))), ((c * sin(t)) + (tint * sin(hue))));
}`;pixelTone.wgsl=`fn pixelLab_c9nfhc(r: f32, g: f32, b: f32) -> vec3f {
  let x: f32 = select(pow(((r + 0.055) / 1.055), 2.4), (r / 12.92), (r <= 0.04045));
  let y: f32 = select(pow(((g + 0.055) / 1.055), 2.4), (g / 12.92), (g <= 0.04045));
  let z: f32 = select(pow(((b + 0.055) / 1.055), 2.4), (b / 12.92), (b <= 0.04045));
  let l: f32 = pow((((0.4122214708 * x) + (0.5363325363 * y)) + (0.0514459929 * z)), 0.3333333333);
  let m: f32 = pow((((0.2119034982 * x) + (0.6806995451 * y)) + (0.1073969566 * z)), 0.3333333333);
  let s: f32 = pow((((0.0883024619 * x) + (0.2817188376 * y)) + (0.6299787005 * z)), 0.3333333333);
  return vec3f((((0.2104542553 * l) + (0.793617785 * m)) - (0.0040720468 * s)), (((1.9779984951 * l) - (2.428592205 * m)) + (0.4505937099 * s)), (((0.0259040371 * l) + (0.7827717662 * m)) - (0.808675766 * s)));
}
fn pixelTurned_1lrto8q(a: f32, b: f32, hue: f32, most: f32, more: f32, tint: f32) -> vec2f {
  let c: f32 = (length(vec2f(a, b)) * more);
  let h: f32 = atan2(b, a);
  let d: f32 = (hue - h);
  let e: f32 = (d - (6.283185307 * floor(((d / 6.283185307) + 0.5))));
  let t: f32 = (h + min(max(e, (-most)), most));
  return vec2f(((c * cos(t)) + (tint * cos(hue))), ((c * sin(t)) + (tint * sin(hue))));
}
fn pixelRgb_3i4np6(L: f32, a: f32, b: f32) -> vec3f {
  var k: f32 = 1.0;
  var x: f32 = 0.0;
  var y: f32 = 0.0;
  var z: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 12) { break; }
      let l: f32 = (L + (((0.3963377774 * a) + (0.2158037573 * b)) * k));
      let m: f32 = (L - (((0.1055613458 * a) + (0.0638541728 * b)) * k));
      let s: f32 = (L - (((0.0894841775 * a) + (1.291485548 * b)) * k));
      let l3: f32 = ((l * l) * l);
      let m3: f32 = ((m * m) * m);
      let s3: f32 = ((s * s) * s);
      x = (((4.0767416621 * l3) - (3.3077115913 * m3)) + (0.2309699292 * s3));
      y = ((((-1.2684380046) * l3) + (2.6097574011 * m3)) - (0.3413193965 * s3));
      z = ((((-0.0041960863) * l3) - (0.7034186147 * m3)) + (1.707614701 * s3));
      if ((min(x, min(y, z)) > (-0.0005)) && (max(x, max(y, z)) < 1.0005)) {
        break;
      }
      k = (k * 0.9);
      continuing {
        i = i + 1;
      }
    }
  }
  x = min(max(x, 0.0), 1.0);
  y = min(max(y, 0.0), 1.0);
  z = min(max(z, 0.0), 1.0);
  return vec3f(select(((1.055 * pow(x, 0.4166666667)) - 0.055), (x * 12.92), (x <= 0.0031308)), select(((1.055 * pow(y, 0.4166666667)) - 0.055), (y * 12.92), (y <= 0.0031308)), select(((1.055 * pow(z, 0.4166666667)) - 0.055), (z * 12.92), (z <= 0.0031308)));
}
fn pixelTone(r: f32, g: f32, b: f32, kind: f32, k: f32) -> vec3f {
  let q: vec3f = pixelLab_c9nfhc(r, g, b);
  let skin: bool = (kind == 1.0);
  let hair: bool = (kind == 2.0);
  let L: f32 = select((0.125 + (q[0] * 0.86)), (0.18 + (q[0] * 0.81)), skin);
  let sat: f32 = select(1.1, 1.15, hair);
  let A: f32 = (q[1] * sat);
  let B: f32 = (q[2] * sat);
  var l: f32 = L;
  var a: f32 = A;
  var c: f32 = B;
  if ((k < 2.5) || (k > 3.5)) {
    var to: f32 = 4.9741884;
    var most: f32 = 0.5;
    var more: f32 = 0.5;
    var tint: f32 = 0.018;
    if (k < 0.5) {
      l = min(max((0.08 + (0.16 * L)), 0.1), 0.23);
    } else {
      if (k > 3.5) {
        l = min((L + select(select(0.085, 0.12, hair), 0.07, skin)), select(0.99, 0.955, skin));
        to = 1.4835299;
        most = 0.08;
        more = select(0.96, 0.9, skin);
        tint = select(0.004, 0.0, skin);
      } else {
        let deep: i32 = select(0, 1, (k < 1.5));
        if (skin) {
          let red: f32 = min(max(((L - 0.35) / 0.4), 0.0), 1.0);
          l = (L - ((0.1 + (0.02 * L)) * f32((1 + deep))));
          to = 0.4886922;
          most = select((0.06 + (0.04 * red)), (0.1 + (0.1 * red)), (deep > 0));
          more = 1.0;
          tint = 0.002;
        } else {
          let hue: f32 = atan2(B, A);
          let tan_: bool = (((hue > 0.25) && (hue < 2.0)) && (length(vec2f(A, B)) > 0.02));
          let cool: f32 = select(0.01, 0.026, (L > 0.72));
          l = (L - ((0.07 + (0.075 * L)) * (1.0 + (1.05 * f32(deep)))));
          most = (select(0.12, 0.06, tan_) * (1.0 + (0.7 * f32(deep))));
          more = select((1.04 - (0.04 * f32(deep))), (0.92 - (0.07 * f32(deep))), tan_);
          tint = select((cool * (1.0 + (0.6 * f32(deep)))), 0.0, tan_);
        }
      }
    }
    let t: vec2f = pixelTurned_1lrto8q(A, B, to, most, more, tint);
    a = t[0];
    c = t[1];
  }
  return pixelRgb_3i4np6(l, a, c);
}`;

import { SKINS, mix8, nearTone, toneGap } from "./person.js";

export const CLOTH = 0, SKIN = 1, HAIR = 2, GLOW = 3;

export function pixelLab(r, g, b) {
  const x = r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4, y = g <= 0.04045 ? g / 12.92 : ((g + 0.055) / 1.055) ** 2.4, z = b <= 0.04045 ? b / 12.92 : ((b + 0.055) / 1.055) ** 2.4;
  const l = (0.4122214708 * x + 0.5363325363 * y + 0.0514459929 * z) ** 0.3333333333, m = (0.2119034982 * x + 0.6806995451 * y + 0.1073969566 * z) ** 0.3333333333, s = (0.0883024619 * x + 0.2817188376 * y + 0.6299787005 * z) ** 0.3333333333;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
export function pixelRgb(L, a, b) {
  let k = 1, x = 0, y = 0, z = 0;
  for (let i = 0; i < 12; i++) {
    const l = L + (0.3963377774 * a + 0.2158037573 * b) * k, m = L - (0.1055613458 * a + 0.0638541728 * b) * k, s = L - (0.0894841775 * a + 1.291485548 * b) * k, l3 = l * l * l, m3 = m * m * m, s3 = s * s * s;
    x = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3; y = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3; z = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;
    if (Math.min(x, Math.min(y, z)) > -0.0005 && Math.max(x, Math.max(y, z)) < 1.0005) break;
    k = k * 0.9;
  }
  x = Math.min(Math.max(x, 0), 1); y = Math.min(Math.max(y, 0), 1); z = Math.min(Math.max(z, 0), 1);
  return [x <= 0.0031308 ? x * 12.92 : 1.055 * x ** 0.4166666667 - 0.055, y <= 0.0031308 ? y * 12.92 : 1.055 * y ** 0.4166666667 - 0.055, z <= 0.0031308 ? z * 12.92 : 1.055 * z ** 0.4166666667 - 0.055];
}

export function pixelTurned(a, b, hue, most, more, tint) {
  const c = Math.hypot(a, b) * more, h = Math.atan2(b, a), d = hue - h, e = d - 6.283185307 * Math.floor(d / 6.283185307 + 0.5), t = h + Math.min(Math.max(e, -most), most);
  return [c * Math.cos(t) + tint * Math.cos(hue), c * Math.sin(t) + tint * Math.sin(hue)];
}

export function pixelTone(r, g, b, kind, k) {
  const q = pixelLab(r, g, b), skin = kind === 1, hair = kind === 2, L = skin ? 0.18 + q[0] * 0.81 : 0.125 + q[0] * 0.86, sat = hair ? 1.15 : 1.1, A = q[1] * sat, B = q[2] * sat;
  
  let l = L, a = A, c = B;
  if (k < 2.5 || k > 3.5) {
    let to = 4.9741884, most = 0.5, more = 0.5, tint = 0.018;
    if (k < 0.5) l = Math.min(Math.max(0.08 + 0.16 * L, 0.1), 0.23);
    else if (k > 3.5) { l = Math.min(L + (skin ? 0.07 : hair ? 0.12 : 0.085), skin ? 0.955 : 0.99); to = 1.4835299; most = 0.08; more = skin ? 0.9 : 0.96; tint = skin ? 0 : 0.004; }
    else {
      const deep = k < 1.5 ? 1 : 0;
      if (skin) { const red = Math.min(Math.max((L - 0.35) / 0.4, 0), 1); l = L - (0.1 + 0.02 * L) * (1 + deep); to = 0.4886922; most = deep > 0 ? 0.1 + 0.1 * red : 0.06 + 0.04 * red; more = 1; tint = 0.002; }
      else {
        
        const hue = Math.atan2(B, A), tan = hue > 0.25 && hue < 2 && Math.hypot(A, B) > 0.02, cool = L > 0.72 ? 0.026 : 0.01;
        l = L - (0.07 + 0.075 * L) * (1 + 1.05 * deep); most = (tan ? 0.06 : 0.12) * (1 + 0.7 * deep); more = tan ? 0.92 - 0.07 * deep : 1.04 - 0.04 * deep; tint = tan ? 0 : cool * (1 + 0.6 * deep);
      }
    }
    const t = pixelTurned(A, B, to, most, more, tint); a = t[0]; c = t[1];
  }
  return pixelRgb(l, a, c);
}
const tones = (t, kind) => [1, 2, 3, 4].map((k) => pixelTone(t[0] / 255, t[1] / 255, t[2] / 255, kind, k).map((v) => Math.round(v * 255)));


export const NODARK = 8, NOLIGHT = 16, NODEEP = 32;
const TO = [[30, 28, 34], [65, 80, 107], [223, 227, 232], [86, 34, 62], [70, 86, 40], [252, 218, 44], [58, 92, 96]], SHOD = [[30, 28, 34], [223, 227, 232]];
const hex = (t) => "#" + t.map((v) => v.toString(16).padStart(2, "0")).join(""), lab = (t) => pixelLab(t[0] / 255, t[1] / 255, t[2] / 255);

export function aparts(skin) {
  const S = tones(skin, SKIN), lit = S[3], kept = new Map(), ways = new Map();
  const bare = (t, close) => [skin, lit].some((s) => (t[0] - t[2] > 12 && (t[1] - t[2]) / (t[0] - t[2]) > 0.15 && toneGap(t, s) < close) || nearTone(hex(t), hex(s))) || (close > 0.175 && SKINS.some((s) => nearTone(hex(t), s)));
  const meets = (t) => S.some((s) => Math.hypot(t[0] - s[0], t[1] - s[1], t[2] - s[2]) < 22 || toneGap(t, s) < 0.045), moved = (t) => meets(tones(t, CLOTH)[2]);
  return (t, close, of = null) => {
    const key = ((t[0] * 256 + t[1]) * 256 + t[2]) * 1000 + Math.round(close * 100); let is = kept.get(key); if (is) return is;
    let best = t; const l = lab(t), c = Math.hypot(l[1], l[2]), cost = (q) => { const o = lab(q); return Math.hypot(0.6 * (o[0] - l[0]), 1.5 * (o[1] - l[1]), 1.5 * (o[2] - l[2])) + 1.5 * Math.max(0, c - Math.hypot(o[1], o[2])); };
    const nearest = (list, from, step, most, ok) => { let far = 1e9, way = null; for (const to of list) for (let k = step; k <= most; k += step) { const q = mix8(from, to, k).map(Math.round), e = cost(q); if (e < far && ok(q)) { best = q; far = e; way = to; } } return way; };
    if (close >= 0 && bare(t, close)) { const had = ways.get(of), way = nearest(had ? [had] : close > 0.175 ? SHOD : TO, t, 0.1, 1.001, (q) => !bare(q, close > 0.175 ? close : close > 0 ? 0.19 : 0.1) && !moved(q)); if (way && of) ways.set(of, way); }
    if (moved(best)) nearest([[255, 255, 255], [10, 8, 16], ...TO], best.slice(), 0.05, 0.501, (q) => !moved(q));
    const r = tones(best, CLOTH); kept.set(key, (is = { tone: best, flags: (meets(r[1]) ? NODARK : 0) | (meets(r[3]) ? NOLIGHT : 0) | (meets(r[0]) ? NODEEP : 0) })); return is;
  };
}
export const listed = ["pixelLab", "pixelRgb", "pixelTurned", "pixelTone"];
export const shader = `${pixelLab.wgsl}${pixelRgb.wgsl}${pixelTurned.wgsl}${pixelTone.wgsl}`;

;$run.rule=2;$module("avatar/inks.js",$m,{});
