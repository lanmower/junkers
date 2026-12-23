import{module as $module,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./turn.mjs";$run.rule=3;

export const E = new Float64Array(3);
export function turnOf(m, o) {
  const cx = Math.cos(E[0]), sx = Math.sin(E[0]), cy = Math.cos(E[1]), sy = Math.sin(E[1]), cz = Math.cos(E[2]), sz = Math.sin(E[2]);
  m[o] = cy * cz + sy * sx * sz; m[o + 1] = cx * sz; m[o + 2] = cy * sx * sz - sy * cz; m[o + 3] = sy * sx * cz - cy * sz; m[o + 4] = cx * cz; m[o + 5] = sy * sz + cy * sx * cz; m[o + 6] = sy * cx; m[o + 7] = -sx; m[o + 8] = cy * cx;
}


export function turned(t, at, m) {
  if (t === null || !worldPosition(t, at)) return false;
  E[0] = at[5]; E[1] = at[4]; E[2] = at[6]; turnOf(m, 0);
  return true;
}

export function quat(m) {
  const t = m[0][0] + m[1][1] + m[2][2]; if (t > 0) { const s = 2 * Math.sqrt(t + 1); return [(m[2][1] - m[1][2]) / s, (m[0][2] - m[2][0]) / s, (m[1][0] - m[0][1]) / s, s / 4]; }
  const i = m[0][0] > m[1][1] && m[0][0] > m[2][2] ? 0 : m[1][1] > m[2][2] ? 1 : 2, j = (i + 1) % 3, k = (i + 2) % 3, s = 2 * Math.sqrt(1 + m[i][i] - m[j][j] - m[k][k]), q = [0, 0, 0, (m[k][j] - m[j][k]) / s];
  q[i] = s / 4; q[j] = (m[j][i] + m[i][j]) / s; q[k] = (m[k][i] + m[i][k]) / s; return q;
}

export const about = (n, a) => { const s = Math.sin(a / 2); return [n[0] * s, n[1] * s, n[2] * s, Math.cos(a / 2)]; };
export const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qrot = (q, v) => { const x = q[0], y = q[1], z = q[2], a = (y * v[2] - z * v[1]) * 2, b = (z * v[0] - x * v[2]) * 2, c = (x * v[1] - y * v[0]) * 2; return [v[0] + a * q[3] + (y * c - z * b), v[1] + b * q[3] + (z * a - x * c), v[2] + c * q[3] + (x * b - y * a)]; };

;$run.rule=2;$module("lib/turn.mjs",$m,{});
