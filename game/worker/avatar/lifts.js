


export function avatarLifts(x, y, z, px, py, pz) {
  const ll = x * x + y * y + z * z, k = (px * x + py * y + pz * z) / Math.max(ll, 1e-6), ox = px - x * k, oy = py - y * k, oz = pz - z * k, e = y + (Math.sqrt(Math.max(1 - ll, 0)) * oy) / Math.max(Math.sqrt(ox * ox + oy * oy + oz * oz), 1e-6);
  const a = Math.min(1, Math.max(0, (e + 0.5) / 1.5)), b = Math.min(1, Math.max(0, (z - 0.5 * Math.min(x, 0) - 0.2) / 0.8)), up = a * a * (3 - 2 * a), on = b * b * (3 - 2 * b);
  return [-0.06 * up - 0.03 * on, 0.13 * up, 0.06 * on * (1 - up)];
}
