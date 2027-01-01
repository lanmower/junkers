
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
