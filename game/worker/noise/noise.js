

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
