import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./prints.js";$run.rule=3;avatarHash.wgsl=`fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarBlot.wgsl=`fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn avatarBlot(x: f32, y: f32) -> f32 {
  let gx: f32 = floor(x);
  let gy: f32 = floor(y);
  let u: f32 = (x - gx);
  let v: f32 = (y - gy);
  let a: f32 = ((u * u) * (3.0 - (2.0 * u)));
  let b: f32 = ((v * v) * (3.0 - (2.0 * v)));
  let p: f32 = avatarHash_1j47qj0(vec2f(gx, gy));
  let q: f32 = avatarHash_1j47qj0(vec2f((gx + 1.0), gy));
  let r: f32 = avatarHash_1j47qj0(vec2f(gx, (gy + 1.0)));
  let s: f32 = avatarHash_1j47qj0(vec2f((gx + 1.0), (gy + 1.0)));
  return ((((p * (1.0 - a)) + (q * a)) * (1.0 - b)) + (((r * (1.0 - a)) + (s * a)) * b));
}`;avatarStar.wgsl=`fn avatarStar(x: f32, y: f32) -> f32 {
  let a: f32 = (atan2(x, y) * 0.7957747);
  let f: f32 = (abs(((a - floor(a)) - 0.5)) * 2.0);
  return ((length(vec2f(x, y)) - 0.17) - (0.19 * f));
}`;avatarHeart.wgsl=`fn avatarHeart(x: f32, y: f32) -> f32 {
  let ax: f32 = abs(x);
  return (length(vec2f(ax, ((y - 0.06) - ((0.5 * sqrt(ax)) * 0.72)))) - 0.3);
}`;avatarFlower.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarFlower(x: f32, y: f32) -> f32 {
  let a: f32 = atan2(x, y);
  let c: f32 = abs(cos((a * 2.5)));
  return (((length(vec2f(x, y)) - 0.15) - (0.2 * sqrt(c))) + (0.06 * smooth__1yus4sk(0.96, 1.0, c)));
}`;avatarPlain.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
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
fn avatarPlain(kind: f32, x: f32, y: f32, w: f32) -> f32 {
  if (kind == 20.0) {
    return min(1.0, max(0.0, (1.0 - y)));
  }
  if (kind == 4.0) {
    return (1.0 - smooth__1yus4sk((0.3 - w), (0.3 + w), length(vec2f(((x - floor(x)) - 0.5), ((y - floor(y)) - 0.5)))));
  }
  if (kind == 6.0) {
    let gx: f32 = floor((x * 1.6));
    let gy: f32 = floor((y * 1.6));
    let ox: f32 = avatarHash_1j47qj0(vec2f(gx, gy));
    let oy: f32 = avatarHash_1j47qj0(vec2f((gx + 3.7), (gy + 3.7)));
    return ((1.0 - smooth__1yus4sk((0.16 - w), (0.16 + w), length(vec2f(((((x * 1.6) - gx) - 0.25) - (0.5 * ox)), ((((y * 1.6) - gy) - 0.25) - (0.5 * oy)))))) * f32(select(0, 1, (avatarHash_1j47qj0(vec2f((gx + 9.1), (gy + 9.1))) >= 0.35))));
  }
  if ((kind < 1.0) || (kind > 5.0)) {
    return 0.0;
  }
  let plaid: bool = (kind == 5.0);
  let h: f32 = select(0.25, 0.125, plaid);
  let o: f32 = select(0.0, 0.375, plaid);
  let u: f32 = (x + o);
  let v: f32 = (y + o);
  let lo: f32 = (h - (0.5 * w));
  let hi: f32 = (h + (0.5 * w));
  let a: f32 = smooth__1yus4sk(lo, hi, abs(((u - floor(u)) - 0.5)));
  let b: f32 = smooth__1yus4sk(lo, hi, abs(((v - floor(v)) - 0.5)));
  if (plaid) {
    return ((9.0 - ((1.0 + (2.0 * a)) * (1.0 + (2.0 * b)))) / 8.0);
  }
  return select(select(((a + b) - ((2.0 * a) * b)), a, (kind == 2.0)), b, (kind == 1.0));
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarPrint.wgsl=`fn avatarBlotted_tlc5l7(kind: f32, i: f32, x: f32, y: f32) -> vec2f {
  var p: vec2f = vec2f((x * 9.0), (y * 9.0));
  if (kind == 7.0) {
    p = vec2f((x * 2.7), ((y * 4.1) + 5.9));
    if (i == 0.0) {
      p = vec2f((x * 1.3), (y * 1.9));
    }
    if (i == 1.0) {
      p = vec2f(((x * 3.1) + 7.3), (y * 4.1));
    }
    if (i == 2.0) {
      p = vec2f(((x * 1.2) + 31.7), ((y * 2.1) + 11.1));
    }
  }
  if (kind == 10.0) {
    p = vec2f((x * 0.9), (y * 1.2));
  }
  if (kind == 19.0) {
    p = vec2f((floor(avatarTongue_1qt5ib7(i, x, y)) + 2.0), (i + 1.0));
  }
  if (kind == 21.0) {
    p = vec2f((x * 2.0), (y * 2.0));
  }
  if (kind == 9.0) {
    p = vec2f((x * 5.3), (y * 5.3));
  }
  if (kind == 25.0) {
    p = vec2f((x * 5.0), (y * 5.0));
    if (i == 1.0) {
      p = vec2f((x * 19.0), (y * 19.0));
    }
  }
  return p;
}
fn avatarTongue_1qt5ib7(i: f32, x: f32, y: f32) -> f32 {
  return (((x + (((1.0 - (2.0 * i)) * 0.17) * sin((((3.2 * y) + (1.9 * i)) + (0.8 * x))))) * (1.0 + (0.45 * i))) + (0.37 * i));
}
fn avatarPlain_19tyxqb(kind: f32, x: f32, y: f32, w: f32) -> f32 {
  if (kind == 20.0) {
    return min(1.0, max(0.0, (1.0 - y)));
  }
  if (kind == 4.0) {
    return (1.0 - smooth__1yus4sk((0.3 - w), (0.3 + w), length(vec2f(((x - floor(x)) - 0.5), ((y - floor(y)) - 0.5)))));
  }
  if (kind == 6.0) {
    let gx: f32 = floor((x * 1.6));
    let gy: f32 = floor((y * 1.6));
    let ox: f32 = avatarHash_1j47qj0(vec2f(gx, gy));
    let oy: f32 = avatarHash_1j47qj0(vec2f((gx + 3.7), (gy + 3.7)));
    return ((1.0 - smooth__1yus4sk((0.16 - w), (0.16 + w), length(vec2f(((((x * 1.6) - gx) - 0.25) - (0.5 * ox)), ((((y * 1.6) - gy) - 0.25) - (0.5 * oy)))))) * f32(select(0, 1, (avatarHash_1j47qj0(vec2f((gx + 9.1), (gy + 9.1))) >= 0.35))));
  }
  if ((kind < 1.0) || (kind > 5.0)) {
    return 0.0;
  }
  let plaid: bool = (kind == 5.0);
  let h: f32 = select(0.25, 0.125, plaid);
  let o: f32 = select(0.0, 0.375, plaid);
  let u: f32 = (x + o);
  let v: f32 = (y + o);
  let lo: f32 = (h - (0.5 * w));
  let hi: f32 = (h + (0.5 * w));
  let a: f32 = smooth__1yus4sk(lo, hi, abs(((u - floor(u)) - 0.5)));
  let b: f32 = smooth__1yus4sk(lo, hi, abs(((v - floor(v)) - 0.5)));
  if (plaid) {
    return ((9.0 - ((1.0 + (2.0 * a)) * (1.0 + (2.0 * b)))) / 8.0);
  }
  return select(select(((a + b) - ((2.0 * a) * b)), a, (kind == 2.0)), b, (kind == 1.0));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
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
fn avatarWeb_xft4ah(x: f32, y: f32, w: f32) -> f32 {
  let a: f32 = (atan2(x, (0.0 - y)) * 2.8648);
  let f: f32 = (2.0 * abs((a - floor((a + 0.5)))));
  let r: f32 = length(vec2f(x, y));
  let t: f32 = ((r * (1.0 + ((0.22 * f) * (2.0 - f)))) / 0.16);
  let d: f32 = min(((0.1745 * f) * r), (0.16 * abs((t - floor((t + 0.5))))));
  return max((1.0 - smooth__1yus4sk((0.0045 - w), (0.0045 + w), d)), ((0.02 * exp((((-5.0) * r) * r))) + (0.5 * exp(((((-150.0) * ((x - 0.302) + (0.44 * y))) * ((x - 0.302) + (0.44 * y))) - ((34.0 * (y - 0.37)) * (y - 0.37)))))));
}
fn avatarBlot_3bl4c7(x: f32, y: f32) -> f32 {
  let gx: f32 = floor(x);
  let gy: f32 = floor(y);
  let u: f32 = (x - gx);
  let v: f32 = (y - gy);
  let a: f32 = ((u * u) * (3.0 - (2.0 * u)));
  let b: f32 = ((v * v) * (3.0 - (2.0 * v)));
  let p: f32 = avatarHash_1j47qj0(vec2f(gx, gy));
  let q: f32 = avatarHash_1j47qj0(vec2f((gx + 1.0), gy));
  let r: f32 = avatarHash_1j47qj0(vec2f(gx, (gy + 1.0)));
  let s: f32 = avatarHash_1j47qj0(vec2f((gx + 1.0), (gy + 1.0)));
  return ((((p * (1.0 - a)) + (q * a)) * (1.0 - b)) + (((r * (1.0 - a)) + (s * a)) * b));
}
fn avatarFlower_1w2qo7u(x: f32, y: f32) -> f32 {
  let a: f32 = atan2(x, y);
  let c: f32 = abs(cos((a * 2.5)));
  return (((length(vec2f(x, y)) - 0.15) - (0.2 * sqrt(c))) + (0.06 * smooth__1yus4sk(0.96, 1.0, c)));
}
fn avatarStar_14dtpnb(x: f32, y: f32) -> f32 {
  let a: f32 = (atan2(x, y) * 0.7957747);
  let f: f32 = (abs(((a - floor(a)) - 0.5)) * 2.0);
  return ((length(vec2f(x, y)) - 0.17) - (0.19 * f));
}
fn avatarHeart_v2974f(x: f32, y: f32) -> f32 {
  let ax: f32 = abs(x);
  return (length(vec2f(ax, ((y - 0.06) - ((0.5 * sqrt(ax)) * 0.72)))) - 0.3);
}
fn avatarPrint(kind: f32, x: f32, y: f32, w: f32) -> f32 {
  if (kind == 24.0) {
    return avatarWeb_xft4ah(x, y, w);
  }
  let fx: f32 = (x - floor(x));
  let fy: f32 = (y - floor(y));
  var said: f32 = 0.0;
  var like: f32 = kind;
  var at: f32 = y;
  if (kind == 23.0) {
    let r: f32 = floor((y * 2.0));
    let ox: f32 = (x + (0.5 * (r - (2.0 * floor((r / 2.0))))));
    said = (1.0 - smooth__1yus4sk((0.16 - w), (0.16 + w), length(vec2f(((ox - floor(ox)) - 0.5), ((((y * 2.0) - r) - 0.5) * 0.5)))));
  }
  if (kind == 26.0) {
    var left: f32 = 1.0;
    var light: f32 = 0.0;
    {
      var i: i32 = 0;
      loop {
        if !(i < 2) { break; }
        let f: f32 = select(fy, fx, (i == 0));
        let fine: f32 = min(1.0, (0.036 / (0.016 + w)));
        let broad: f32 = abs((f - 0.3));
        left = (left * (3.0 - (2.0 * max(((1.0 - smooth__1yus4sk((0.15 - w), (0.15 + w), broad)) * (1.0 - ((0.7 * fine) * (1.0 - smooth__1yus4sk((0.014 - w), (0.014 + w), broad))))), ((0.6 * fine) * (1.0 - smooth__1yus4sk((0.02 - w), (0.02 + w), abs((f - 0.8)))))))));
        light = max(light, ((0.8 * fine) * (1.0 - smooth__1yus4sk((0.012 - w), (0.012 + w), abs((f - 0.55))))));
        continuing {
          i = i + 1;
        }
      }
    }
    said = ((((1.0 - light) * (9.0 - left)) * 0.125) - light);
  }
  let many: i32 = select(select(select(0, 1, (((kind == 10.0) || (kind == 21.0)) || (kind == 9.0))), 2, ((kind == 19.0) || (kind == 25.0))), 4, (kind == 7.0));
  var b0: f32 = 0.0;
  var b1: f32 = 0.0;
  var b2: f32 = 0.0;
  var b3: f32 = 0.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < many) { break; }
      let p: vec2f = avatarBlotted_tlc5l7(kind, f32(i), x, y);
      let n: f32 = avatarBlot_3bl4c7(p[0], p[1]);
      if (i == 0) {
        b0 = n;
      } else {
        if (i == 1) {
          b1 = n;
        } else {
          if (i == 2) {
            b2 = n;
          } else {
            b3 = n;
          }
        }
      }
      continuing {
        i = i + 1;
      }
    }
  }
  if (kind == 7.0) {
    let e: f32 = (0.35 * w);
    let n: f32 = smooth__1yus4sk((0.5 - e), (0.5 + e), ((b0 * 0.62) + (b1 * 0.38)));
    let m: f32 = smooth__1yus4sk((0.54 - e), (0.54 + e), ((b2 * 0.65) + (b3 * 0.35)));
    said = (((0.5 * n) + (0.78 * m)) - ((0.28 * n) * m));
  }
  if (kind == 13.0) {
    let a: f32 = (abs((fx - 0.5)) + abs((fy - 0.5)));
    let b: f32 = abs((fx - fy));
    let c: f32 = abs(((fx + fy) - 1.0));
    said = max((0.75 * (1.0 - smooth__1yus4sk((0.46 - w), (0.46 + w), a))), (smooth__1yus4sk((0.03 + w), 0.03, min(b, c)) * 0.5));
  }
  if (kind == 15.0) {
    let i: f32 = floor((fx * 4.0));
    let j: f32 = floor((fy * 4.0));
    let a: i32 = select(0, 1, (i < 2.0));
    let b: i32 = select(0, 1, (j < 2.0));
    let s: f32 = (i + j);
    let d: i32 = select(0, 1, ((s - (4.0 * floor((s / 4.0)))) < 2.0));
    said = f32(select(select(select((1 - d), d, (f32(a) > 0.5)), 0, (f32((a + b)) < 0.5)), 1, (f32((a + b)) > 1.5)));
  }
  if (kind == 17.0) {
    let r: f32 = floor((y * 2.0));
    let ox: f32 = (x + (0.5 * (r - (2.0 * floor((r / 2.0))))));
    let gx: f32 = ((ox - floor(ox)) - 0.5);
    let gy: f32 = ((y * 2.0) - r);
    said = smooth__1yus4sk((0.42 - w), (0.5 + w), length(vec2f(gx, ((gy - 1.0) * 0.55))));
  }
  if (kind == 10.0) {
    like = 1.0;
    at = (((y * 1.4) + (2.6 * b0)) + (0.8 * x));
  }
  if (kind == 14.0) {
    like = 1.0;
    at = (y + abs((fx - 0.5)));
  }
  if (kind == 16.0) {
    like = 1.0;
    at = (y + (0.16 * sin((x * 6.283))));
  }
  if (kind == 18.0) {
    let c: f32 = floor(x);
    like = 1.0;
    at = ((y * 4.0) + (select((1.0 - fx), fx, ((c - (2.0 * floor((c / 2.0)))) < 0.5)) * 2.0));
  }
  if (like <= 6.0) {
    said = avatarPlain_19tyxqb(like, x, at, w);
  }
  if (kind == 19.0) {
    let c: f32 = avatarTongue_1qt5ib7(0.0, x, y);
    let d: f32 = avatarTongue_1qt5ib7(1.0, x, y);
    let f: f32 = (1.0 - (2.0 * abs(((c - floor(c)) - 0.5))));
    let k: f32 = (1.0 - (2.0 * abs(((d - floor(d)) - 0.5))));
    said = (smooth__1yus4sk((-w), w, (max((0.3 + ((((0.8 + (1.5 * b0)) * f) * f) * (0.35 + (0.65 * f)))), (0.25 + ((((0.45 + (0.9 * b1)) * k) * k) * (0.35 + (0.65 * k))))) - y)) * (1.0 - (0.15 * min(2.0, max(0.0, y)))));
  }
  if (kind == 20.0) {
    return avatarPlain_19tyxqb(kind, x, y, w);
  }
  if (kind == 21.0) {
    let r: f32 = length(vec2f(x, y));
    let a: f32 = atan2(y, x);
    let s: f32 = (((r * 2.0) + (a * 0.4774648)) + (0.5 * b0));
    let f: f32 = (s - floor(s));
    said = smooth__1yus4sk(0.35, 0.65, (abs((f - 0.5)) * 2.0));
  }
  let leopard: bool = (kind == 9.0);
  let snake: bool = (kind == 25.0);
  let u: f32 = select(select((x * 1.6), ((y * 1.25) + (0.5 * floor(x))), snake), ((((0.87 * x) + (0.49 * y)) * 1.9) - 0.5), leopard);
  let v: f32 = select(select((y * 1.6), x, snake), ((((0.87 * y) - (0.49 * x)) * 1.9) - 0.5), leopard);
  let gx: f32 = floor(u);
  let gy: f32 = floor(v);
  let sa: f32 = ((x * 28.0) + (y * 20.0));
  let sb: f32 = ((x * 28.0) - (y * 20.0));
  var ox: f32 = 0.0;
  var oy: f32 = 0.0;
  var near: f32 = 9.0;
  var next: f32 = 9.0;
  var own: f32 = 0.0;
  let star: bool = ((kind == 11.0) || (kind == 12.0));
  let flower: bool = (kind == 8.0);
  let cells: i32 = select(select(select(0, 1, (star || flower)), 2, snake), 4, leopard);
  {
    var i: i32 = 0;
    loop {
      if !(i < cells) { break; }
      let scale: bool = (snake && (i == 1));
      let up: f32 = floor((f32(i) / 2.0));
      let cx: f32 = select(((gx + f32(i)) - (2.0 * up)), floor(sa), scale);
      let cy: f32 = select((gy + up), floor(sb), scale);
      let h: f32 = avatarHash_1j47qj0(vec2f(cx, cy));
      let k: f32 = avatarHash_1j47qj0(vec2f((cx + 3.7), (cy + 3.7)));
      if (leopard) {
        let d: f32 = length(vec2f(((((cx + 0.5) + (0.62 * (h - 0.5))) - u) - 0.5), ((((cy + 0.5) + (0.62 * (k - 0.5))) - v) - 0.5)));
        if (d < near) {
          next = near;
          near = d;
          own = h;
        } else {
          if (d < next) {
            next = d;
          }
        }
      } else {
        if (scale) {
          own = h;
        } else {
          ox = h;
          oy = k;
        }
      }
      continuing {
        i = i + 1;
      }
    }
  }
  if (leopard) {
    let t: f32 = ((37.0 * own) - floor((37.0 * own)));
    let e: f32 = (min((((next - near) * 0.5) - 0.06), ((0.38 + (0.14 * t)) - near)) + (0.16 * (b0 - 0.5)));
    let rim: f32 = (0.21 + (0.05 * t));
    let in_: f32 = smooth__1yus4sk((rim - w), (rim + w), e);
    said = (smooth__1yus4sk((0.0 - w), w, e) * max(((1.0 - in_) * smooth__1yus4sk((0.24 - w), (0.24 + w), b0)), (0.5 * in_)));
  }
  if (snake) {
    let up: f32 = abs((((u - gx) - 0.5) - (0.08 * (ox - 0.5))));
    let e: f32 = ((abs(((((v - gy) - 0.5) - (0.14 * (oy - 0.5))) + (0.16 * (b0 - 0.5)))) - 0.02) - ((0.15 * sqrt(max(0.0, (1.0 - ((4.3 * up) * up))))) * (0.8 + (0.4 * ox))));
    let rim: f32 = ((0.018 + (0.05 * smooth__1yus4sk(0.28, 0.5, up))) * (0.2 + (1.6 * b1)));
    let back: f32 = select((0.16 + ((0.5 * smooth__1yus4sk(0.36, 0.04, e)) * (0.35 + (1.1 * b0)))), 0.36, (e < 0.0));
    let line: f32 = smooth__1yus4sk(0.3, 0.47, max(abs(((sa - floor(sa)) - 0.5)), abs(((sb - floor(sb)) - 0.5))));
    said = max(max(0.0, ((back * (0.55 + (0.9 * b1))) + (((1.0 - smooth__1yus4sk(0.018, 0.04, w)) * ((back * 0.12) + 0.11)) * ((((3.0 * own) * own) - 1.0) + (1.2 * line))))), ((1.0 - smooth__1yus4sk((rim - w), (rim + w), abs((e - 0.012)))) * (0.8 + (0.2 * b1))));
  }
  let px: f32 = (u - gx);
  let py: f32 = (v - gy);
  if (flower) {
    let side: i32 = select(1, (-1), (ox < 0.5));
    let size: f32 = (0.54 + (0.37 * ox));
    let sx: f32 = ((px - 0.5) * f32(side));
    let sy: f32 = ((py - 0.54) - (0.21 * (oy - 0.5)));
    let dx: f32 = (((sx + 0.02) - (0.24 * (oy - 0.5))) / size);
    let dy: f32 = ((sy - 0.09) / size);
    let stem: f32 = (((sx - (0.24 * (oy - 0.5))) + (0.08 * (1.0 - ((6.0 * sy) * sy)))) - (0.33 * sy));
    let sw: f32 = (w * 0.6);
    let leaf: f32 = (sy + 0.21);
    let twig: f32 = ((1.0 - smooth__1yus4sk((0.014 - sw), (0.014 + sw), abs(stem))) * smooth__1yus4sk(0.0, 0.11, py));
    let blade: f32 = min(length(vec2f((stem - 0.105), ((leaf - (0.67 * stem)) * 2.4))), length(vec2f((stem + 0.092), (((leaf + 0.072) + (0.85 * stem)) * 2.9))));
    let line: f32 = (max(twig, (1.0 - smooth__1yus4sk((0.1 - sw), (0.1 + sw), blade))) * smooth__1yus4sk(0.09, 0.0, sy));
    let bloom: f32 = (1.0 - smooth__1yus4sk((0.0 - w), w, avatarFlower_1w2qo7u((dx + (dy * 0.41)), (dy - (dx * 0.41)))));
    let ring: f32 = length(vec2f(dx, dy));
    let rim: f32 = smooth__1yus4sk(0.17, 0.34, ring);
    said = max((0.57 * line), ((bloom * (1.0 - (0.28 * rim))) * (1.0 - ((0.68 * smooth__1yus4sk(0.04, 0.072, ring)) * smooth__1yus4sk(0.13, 0.082, ring)))));
  }
  if (star) {
    let big: f32 = (0.75 + (0.5 * ox));
    let qx: f32 = (((px - 0.5) - (0.2 * (ox - 0.5))) / big);
    let qy: f32 = (((py - 0.5) - (0.2 * (oy - 0.5))) / big);
    said = (1.0 - smooth__1yus4sk((-w), w, select(avatarHeart_v2974f(qx, qy), avatarStar_14dtpnb(qx, qy), (kind == 11.0))));
  }
  return said;
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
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
fn avatarPlain(kind: f32, x: f32, y: f32, w: f32) -> f32 {
  if (kind == 20.0) {
    return min(1.0, max(0.0, (1.0 - y)));
  }
  if (kind == 4.0) {
    return (1.0 - smooth__1yus4sk((0.3 - w), (0.3 + w), length(vec2f(((x - floor(x)) - 0.5), ((y - floor(y)) - 0.5)))));
  }
  if (kind == 6.0) {
    let gx: f32 = floor((x * 1.6));
    let gy: f32 = floor((y * 1.6));
    let ox: f32 = avatarHash_1j47qj0(vec2f(gx, gy));
    let oy: f32 = avatarHash_1j47qj0(vec2f((gx + 3.7), (gy + 3.7)));
    return ((1.0 - smooth__1yus4sk((0.16 - w), (0.16 + w), length(vec2f(((((x * 1.6) - gx) - 0.25) - (0.5 * ox)), ((((y * 1.6) - gy) - 0.25) - (0.5 * oy)))))) * f32(select(0, 1, (avatarHash_1j47qj0(vec2f((gx + 9.1), (gy + 9.1))) >= 0.35))));
  }
  if ((kind < 1.0) || (kind > 5.0)) {
    return 0.0;
  }
  let plaid: bool = (kind == 5.0);
  let h: f32 = select(0.25, 0.125, plaid);
  let o: f32 = select(0.0, 0.375, plaid);
  let u: f32 = (x + o);
  let v: f32 = (y + o);
  let lo: f32 = (h - (0.5 * w));
  let hi: f32 = (h + (0.5 * w));
  let a: f32 = smooth__1yus4sk(lo, hi, abs(((u - floor(u)) - 0.5)));
  let b: f32 = smooth__1yus4sk(lo, hi, abs(((v - floor(v)) - 0.5)));
  if (plaid) {
    return ((9.0 - ((1.0 + (2.0 * a)) * (1.0 + (2.0 * b)))) / 8.0);
  }
  return select(select(((a + b) - ((2.0 * a) * b)), a, (kind == 2.0)), b, (kind == 1.0));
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
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarWeb(x: f32, y: f32, w: f32) -> f32 {
  let a: f32 = (atan2(x, (0.0 - y)) * 2.8648);
  let f: f32 = (2.0 * abs((a - floor((a + 0.5)))));
  let r: f32 = length(vec2f(x, y));
  let t: f32 = ((r * (1.0 + ((0.22 * f) * (2.0 - f)))) / 0.16);
  let d: f32 = min(((0.1745 * f) * r), (0.16 * abs((t - floor((t + 0.5))))));
  return max((1.0 - smooth__1yus4sk((0.0045 - w), (0.0045 + w), d)), ((0.02 * exp((((-5.0) * r) * r))) + (0.5 * exp(((((-150.0) * ((x - 0.302) + (0.44 * y))) * ((x - 0.302) + (0.44 * y))) - ((34.0 * (y - 0.37)) * (y - 0.37)))))));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarFlower(x: f32, y: f32) -> f32 {
  let a: f32 = atan2(x, y);
  let c: f32 = abs(cos((a * 2.5)));
  return (((length(vec2f(x, y)) - 0.15) - (0.2 * sqrt(c))) + (0.06 * smooth__1yus4sk(0.96, 1.0, c)));
}`;avatarWeb.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarWeb(x: f32, y: f32, w: f32) -> f32 {
  let a: f32 = (atan2(x, (0.0 - y)) * 2.8648);
  let f: f32 = (2.0 * abs((a - floor((a + 0.5)))));
  let r: f32 = length(vec2f(x, y));
  let t: f32 = ((r * (1.0 + ((0.22 * f) * (2.0 - f)))) / 0.16);
  let d: f32 = min(((0.1745 * f) * r), (0.16 * abs((t - floor((t + 0.5))))));
  return max((1.0 - smooth__1yus4sk((0.0045 - w), (0.0045 + w), d)), ((0.02 * exp((((-5.0) * r) * r))) + (0.5 * exp(((((-150.0) * ((x - 0.302) + (0.44 * y))) * ((x - 0.302) + (0.44 * y))) - ((34.0 * (y - 0.37)) * (y - 0.37)))))));
}`;
import { PRINT, smooth, clamp, mix8 } from "./person.js";
import { PRINTS, shared, avatarDye } from "./glimpse.js";

const SQUARE = 1.6, SPOT = 1.9, BACK = 1.25, BLOT = 4.1, ZEBRAX = 0.8, ZEBRAY = 1.4, BONEX = 2, BONEY = 4, ROW = 2, RING = 2;

export function avatarHash(p) { const x = p[0] * 123.34, y = p[1] * 456.21, qx = x - Math.floor(x), qy = y - Math.floor(y), d = qx * (qx + 45.32) + qy * (qy + 45.32), v = (qx + d) * (qy + d); return v - Math.floor(v); }

export function avatarWordShares(p) {
  const most = Math.max(p[0], Math.max(p[1], p[2])), least = Math.min(p[0], Math.min(p[1], p[2])), k = smooth(0.35, 0.65, (most - least) / Math.max(most, 0.001));
  const x = (p[0] - least) * (p[0] - least), y = (p[1] - least) * (p[1] - least), z = (p[2] - least) * (p[2] - least), sum = Math.max(x + y + z, 0.000001);
  return [x / sum, y / sum, z / sum, k];
}

export function avatarWordLight(p, s) { return clamp(Math.max(p[0], Math.max(p[1], p[2])) / Math.max(0.6 * s[0] + 0.4 * s[1] + 0.58 * s[2], 0.000001), 0.1, 1.7); }


export function avatarWorded(p, a, b, c) {
  const s = avatarWordShares(p);
  const t = avatarDye(s, avatarWordLight(p, s));
  return [p[0] * t[0] + a[0] * t[1] + b[0] * t[2] + c[0] * t[3],
          p[1] * t[0] + a[1] * t[1] + b[1] * t[2] + c[1] * t[3],
          p[2] * t[0] + a[2] * t[1] + b[2] * t[2] + c[2] * t[3]];
}

export function avatarBlot(x, y) { const gx = Math.floor(x), gy = Math.floor(y), u = x - gx, v = y - gy, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), p = avatarHash([gx, gy]), q = avatarHash([gx + 1, gy]), r = avatarHash([gx, gy + 1]), s = avatarHash([gx + 1, gy + 1]); return (p * (1 - a) + q * a) * (1 - b) + (r * (1 - a) + s * a) * b; }

export function avatarStar(x, y) { const a = Math.atan2(x, y) * 0.7957747, f = Math.abs(a - Math.floor(a) - 0.5) * 2; return Math.hypot(x, y) - 0.17 - 0.19 * f; }
export function avatarHeart(x, y) { const ax = Math.abs(x); return Math.hypot(ax, y - 0.06 - 0.5 * Math.sqrt(ax) * 0.72) - 0.3; }
export function avatarFlower(x, y) { const a = Math.atan2(x, y); const c = Math.abs(Math.cos(a * 2.5)); return Math.hypot(x, y) - 0.15 - 0.2 * Math.sqrt(c) + 0.06 * smooth(0.96, 1, c); }

export function avatarPlain(kind, x, y, w) {
  if (kind === PRINT.fade) return Math.min(1, Math.max(0, 1 - y));
  if (kind === PRINT.dots) return 1 - smooth(0.3 - w, 0.3 + w, Math.hypot(x - Math.floor(x) - 0.5, y - Math.floor(y) - 0.5));
  if (kind === PRINT.speckle) { const gx = Math.floor(x * SQUARE), gy = Math.floor(y * SQUARE), ox = avatarHash([gx, gy]), oy = avatarHash([gx + 3.7, gy + 3.7]); return (1 - smooth(0.16 - w, 0.16 + w, Math.hypot(x * SQUARE - gx - 0.25 - 0.5 * ox, y * SQUARE - gy - 0.25 - 0.5 * oy))) * (avatarHash([gx + 9.1, gy + 9.1]) >= 0.35 ? 1 : 0); }
  if (kind < PRINT.stripes || kind > PRINT.plaid) return 0;
  
  const plaid = kind === PRINT.plaid, h = plaid ? 0.125 : 0.25, o = plaid ? 0.375 : 0;
  const u = x + o, v = y + o, lo = h - 0.5 * w, hi = h + 0.5 * w;
  const a = smooth(lo, hi, Math.abs(u - Math.floor(u) - 0.5)), b = smooth(lo, hi, Math.abs(v - Math.floor(v) - 0.5));
  if (plaid) return (9 - (1 + 2 * a) * (1 + 2 * b)) / 8;
  return kind === PRINT.stripes ? b : kind === PRINT.pins ? a : a + b - 2 * a * b;
}

export function avatarLaid(x, y, z, nx, ny, nz) { let p = [x, y]; if (nx > nz) p = [z, y]; if (ny > Math.max(nx, nz)) p = [x, z]; return p; }

export function avatarWebbed(x, y, z) { return [Math.atan2(Math.abs(x), Math.abs(z)) * Math.hypot(x, z), y]; }

export function avatarTongue(i, x, y) { return (x + (1 - 2 * i) * 0.17 * Math.sin(3.2 * y + 1.9 * i + 0.8 * x)) * (1 + 0.45 * i) + 0.37 * i; }

export function avatarBlotted(kind, i, x, y) {
  let p = [x * 9, y * 9];
  if (kind === PRINT.camo) {  p = [x * 2.7, y * BLOT + 5.9]; if (i === 0) p = [x * 1.3, y * 1.9]; if (i === 1) p = [x * 3.1 + 7.3, y * BLOT]; if (i === 2) p = [x * 1.2 + 31.7, y * 2.1 + 11.1]; }
  if (kind === PRINT.zebra) p = [x * 0.9, y * 1.2];
  if (kind === PRINT.flames) p = [Math.floor(avatarTongue(i, x, y)) + 2, i + 1];
  if (kind === PRINT.dye) p = [x * 2, y * 2];
  if (kind === PRINT.leopard) p = [x * 5.3, y * 5.3];
  if (kind === PRINT.snake) { p = [x * 5, y * 5]; if (i === 1) p = [x * 19, y * 19]; }
  return p;
}


const FAR = PRINTS.map(shared);
export const printFar = (kind) => FAR[kind];


export const PRINTFAR = `const avatarFar = vec4f(${FAR.slice(PRINTS.indexOf("checks"), PRINTS.indexOf("speckle") + 1).join(", ")});`;


export const printNear = () => `struct AvatarNear { what: vec4u, strip: vec2f }
fn avatarNear(what: vec4u, strip: vec2f) -> AvatarNear { return AvatarNear(what, strip); }`;



export const printShare = () => `let grad9 = fwidth(q); let w9 = max(grad9.x, grad9.y);
  var share9 = avatarPrinted(f32(print), q.x, q.y, max(w9, 0.001));
  if (print <= ${PRINT.speckle}u) {
    let span9 = w9 * select(1.0, ${SQUARE}, print == ${PRINT.speckle}u);
    share9 = mix(share9, avatarFar[max(print, ${PRINT.checks}u) - ${PRINT.checks}u], smoothstep(0.25, 0.5, span9));
  }`;

export function avatarWeb(x, y, w) {
  const a = Math.atan2(x, 0 - y) * 2.8648, f = 2 * Math.abs(a - Math.floor(a + 0.5)), r = Math.hypot(x, y), t = (r * (1 + 0.22 * f * (2 - f))) / 0.16, d = Math.min(0.1745 * f * r, 0.16 * Math.abs(t - Math.floor(t + 0.5)));
  return Math.max(1 - smooth(0.0045 - w, 0.0045 + w, d), 0.02 * Math.exp(-5 * r * r) + 0.5 * Math.exp(-150 * (x - 0.302 + 0.44 * y) * (x - 0.302 + 0.44 * y) - 34 * (y - 0.37) * (y - 0.37)));
}
export function avatarPrint(kind, x, y, w) {
  if (kind === PRINT.web) return avatarWeb(x, y, w);
  const fx = x - Math.floor(x), fy = y - Math.floor(y); let said = 0, like = kind, at = y;
  
  if (kind === PRINT.polka) { const r = Math.floor(y * 2), ox = x + 0.5 * (r - 2 * Math.floor(r / 2)); said = 1 - smooth(0.16 - w, 0.16 + w, Math.hypot(ox - Math.floor(ox) - 0.5, (y * 2 - r - 0.5) * 0.5)); }
  
  if (kind === PRINT.tartan) { let left = 1, light = 0; for (let i = 0; i < 2; i++) { const f = i === 0 ? fx : fy, fine = Math.min(1, 0.036 / (0.016 + w)), broad = Math.abs(f - 0.3); left *= 3 - 2 * Math.max((1 - smooth(0.15 - w, 0.15 + w, broad)) * (1 - 0.7 * fine * (1 - smooth(0.014 - w, 0.014 + w, broad))), 0.6 * fine * (1 - smooth(0.02 - w, 0.02 + w, Math.abs(f - 0.8)))); light = Math.max(light, 0.8 * fine * (1 - smooth(0.012 - w, 0.012 + w, Math.abs(f - 0.55)))); } said = (1 - light) * (9 - left) * 0.125 - light; }
  
  const many = kind === PRINT.camo ? 4 : kind === PRINT.flames || kind === PRINT.snake ? 2 : kind === PRINT.zebra || kind === PRINT.dye || kind === PRINT.leopard ? 1 : 0; let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
  for (let i = 0; i < many; i++) { const p = avatarBlotted(kind, i, x, y), n = avatarBlot(p[0], p[1]); if (i === 0) b0 = n; else if (i === 1) b1 = n; else if (i === 2) b2 = n; else b3 = n; }
  if (kind === PRINT.camo) {  const e = 0.35 * w, n = smooth(0.5 - e, 0.5 + e, b0 * 0.62 + b1 * 0.38), m = smooth(0.54 - e, 0.54 + e, b2 * 0.65 + b3 * 0.35); said = 0.5 * n + 0.78 * m - 0.28 * n * m; }
  if (kind === PRINT.argyle) { const a = Math.abs(fx - 0.5) + Math.abs(fy - 0.5), b = Math.abs(fx - fy), c = Math.abs(fx + fy - 1); said = Math.max(0.75 * (1 - smooth(0.46 - w, 0.46 + w, a)), smooth(0.03 + w, 0.03, Math.min(b, c)) * 0.5); }
  if (kind === PRINT.houndstooth) { const i = Math.floor(fx * 4), j = Math.floor(fy * 4), a = i < 2 ? 1 : 0, b = j < 2 ? 1 : 0, s = i + j, d = s - 4 * Math.floor(s / 4) < 2 ? 1 : 0; said = a + b > 1.5 ? 1 : a + b < 0.5 ? 0 : a > 0.5 ? d : 1 - d; }
  if (kind === PRINT.scales) { const r = Math.floor(y * ROW), ox = x + 0.5 * (r - 2 * Math.floor(r / 2)), gx = ox - Math.floor(ox) - 0.5, gy = y * ROW - r; said = smooth(0.42 - w, 0.5 + w, Math.hypot(gx, (gy - 1) * 0.55)); }
  
  if (kind === PRINT.zebra) { like = PRINT.stripes; at = y * ZEBRAY + 2.6 * b0 + ZEBRAX * x; }
  if (kind === PRINT.chevron) { like = PRINT.stripes; at = y + Math.abs(fx - 0.5); }
  if (kind === PRINT.waves) { like = PRINT.stripes; at = y + 0.16 * Math.sin(x * 6.283); }
  if (kind === PRINT.herringbone) { const c = Math.floor(x); like = PRINT.stripes; at = y * BONEY + (c - 2 * Math.floor(c / 2) < 0.5 ? fx : 1 - fx) * BONEX; }
  if (like <= PRINT.speckle) said = avatarPlain(like, x, at, w);
  
  if (kind === PRINT.flames) { const c = avatarTongue(0, x, y), d = avatarTongue(1, x, y), f = 1 - 2 * Math.abs(c - Math.floor(c) - 0.5), k = 1 - 2 * Math.abs(d - Math.floor(d) - 0.5); said = smooth(-w, w, Math.max(0.3 + (0.8 + 1.5 * b0) * f * f * (0.35 + 0.65 * f), 0.25 + (0.45 + 0.9 * b1) * k * k * (0.35 + 0.65 * k)) - y) * (1 - 0.15 * Math.min(2, Math.max(0, y))); }
  if (kind === PRINT.fade) return avatarPlain(kind, x, y, w);
  if (kind === PRINT.dye) { const r = Math.hypot(x, y), a = Math.atan2(y, x), s = r * RING + a * 0.4774648 + 0.5 * b0, f = s - Math.floor(s); said = smooth(0.35, 0.65, Math.abs(f - 0.5) * 2); }
  
  
  const leopard = kind === PRINT.leopard, snake = kind === PRINT.snake, u = leopard ? (0.87 * x + 0.49 * y) * SPOT - 0.5 : snake ? y * BACK + 0.5 * Math.floor(x) : x * SQUARE, v = leopard ? (0.87 * y - 0.49 * x) * SPOT - 0.5 : snake ? x : y * SQUARE, gx = Math.floor(u), gy = Math.floor(v), sa = x * 28 + y * 20, sb = x * 28 - y * 20;
  let ox = 0, oy = 0, near = 9, next = 9, own = 0; const star = kind === PRINT.stars || kind === PRINT.hearts, flower = kind === PRINT.flowers, cells = leopard ? 4 : snake ? 2 : star || flower ? 1 : 0;
  for (let i = 0; i < cells; i++) {
    const scale = snake && i === 1, up = Math.floor(i / 2), cx = scale ? Math.floor(sa) : gx + i - 2 * up, cy = scale ? Math.floor(sb) : gy + up, h = avatarHash([cx, cy]), k = avatarHash([cx + 3.7, cy + 3.7]);
    if (leopard) { const d = Math.hypot(cx + 0.5 + 0.62 * (h - 0.5) - u - 0.5, cy + 0.5 + 0.62 * (k - 0.5) - v - 0.5); if (d < near) { next = near; near = d; own = h; } else if (d < next) next = d; } else if (scale) own = h; else { ox = h; oy = k; }
  }
  if (leopard) { const t = 37 * own - Math.floor(37 * own), e = Math.min((next - near) * 0.5 - 0.06, 0.38 + 0.14 * t - near) + 0.16 * (b0 - 0.5), rim = 0.21 + 0.05 * t, in_ = smooth(rim - w, rim + w, e); said = smooth(0 - w, w, e) * Math.max((1 - in_) * smooth(0.24 - w, 0.24 + w, b0), 0.5 * in_); }
  if (snake) {
    const up = Math.abs(u - gx - 0.5 - 0.08 * (ox - 0.5)), e = Math.abs(v - gy - 0.5 - 0.14 * (oy - 0.5) + 0.16 * (b0 - 0.5)) - 0.02 - 0.15 * Math.sqrt(Math.max(0, 1 - 4.3 * up * up)) * (0.8 + 0.4 * ox), rim = (0.018 + 0.05 * smooth(0.28, 0.5, up)) * (0.2 + 1.6 * b1);
    const back = e < 0 ? 0.36 : 0.16 + 0.5 * smooth(0.36, 0.04, e) * (0.35 + 1.1 * b0), line = smooth(0.3, 0.47, Math.max(Math.abs(sa - Math.floor(sa) - 0.5), Math.abs(sb - Math.floor(sb) - 0.5)));
    said = Math.max(Math.max(0, back * (0.55 + 0.9 * b1) + (1 - smooth(0.018, 0.04, w)) * (back * 0.12 + 0.11) * (3 * own * own - 1 + 1.2 * line)), (1 - smooth(rim - w, rim + w, Math.abs(e - 0.012))) * (0.8 + 0.2 * b1));
  }
  const px = u - gx, py = v - gy;
  if (flower) {
    
    
    const side = ox < 0.5 ? -1 : 1, size = 0.54 + 0.37 * ox;
    const sx = (px - 0.5) * side, sy = py - 0.54 - 0.21 * (oy - 0.5);
    const dx = (sx + 0.02 - 0.24 * (oy - 0.5)) / size, dy = (sy - 0.09) / size;
    const stem = sx - 0.24 * (oy - 0.5) + 0.08 * (1 - 6 * sy * sy) - 0.33 * sy;
    const sw = w * 0.6, leaf = sy + 0.21;
    const twig = (1 - smooth(0.014 - sw, 0.014 + sw, Math.abs(stem))) * smooth(0, 0.11, py);
    const blade = Math.min(Math.hypot(stem - 0.105, (leaf - 0.67 * stem) * 2.4), Math.hypot(stem + 0.092, (leaf + 0.072 + 0.85 * stem) * 2.9));
    const line = Math.max(twig, 1 - smooth(0.1 - sw, 0.1 + sw, blade)) * smooth(0.09, 0, sy);
    const bloom = 1 - smooth(0 - w, w, avatarFlower(dx + dy * 0.41, dy - dx * 0.41));
    const ring = Math.hypot(dx, dy), rim = smooth(0.17, 0.34, ring);
    said = Math.max(0.57 * line, bloom * (1 - 0.28 * rim) * (1 - 0.68 * smooth(0.04, 0.072, ring) * smooth(0.13, 0.082, ring)));
  }
  if (star) { const big = 0.75 + 0.5 * ox, qx = (px - 0.5 - 0.2 * (ox - 0.5)) / big, qy = (py - 0.5 - 0.2 * (oy - 0.5)) / big; said = 1 - smooth(-w, w, kind === PRINT.stars ? avatarStar(qx, qy) : avatarHeart(qx, qy)); }
  return said;
}


export function printLaid(hit, c, i, j, k) {
  const P = hit.print; if (!P || P.kind === "speckle") return P ? hit.base : hit.tone; const plaid = P.kind === "plaid" || P.kind === "tartan"; if (PRINT[P.kind] > PRINT.speckle && P.kind !== "polka" && !plaid) return hit.tone;
  const dots = P.kind === "dots" || P.kind === "polka", n = dots ? 1 : Math.max(1, Math.round(P.size / c / (plaid ? 3 : 2))), a = Math.floor(i / n) + Math.floor(k / n), b = Math.floor(j / n);
  if (plaid) return a % 3 === 0 || b % 3 === 0 ? mix8(hit.base, P.tone, 0.6) : hit.base;
  return (P.kind === "stripes" ? b % 2 : P.kind === "pins" ? a % 2 : dots ? b % 3 === 0 && (a + b / 3) % 3 === 0 : (a + b) % 2) ? P.tone : hit.base;
}

;$run.rule=2;$module("avatar/prints.js",$m,{});
