import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./shell.js";$run.rule=3;
import { PLAIN, smooth } from "./person.js";
import { K, S, faceOf, parts, pointsOf, std } from "./headnet.js";
import { lipsOf, opened } from "./muzzle.js";

export const PUPIL = [20, 16, 18], ballOf = (e) => e.ball ?? (e.white ? [226, 222, 216] : e.iris);

export const PS = 0.75 / 32767;

export const MAW = [58, 18, 24], TONGUE = [196, 104, 112];

const SEAMS = new WeakMap(); function seamsOf(buf, { n, pos, is, jaw }) { let s = SEAMS.get(buf); if (!s) { const at = new Map(); for (let i = 0; i < n; i++) if (is[i] < 6) { const k = String.fromCharCode(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], jaw[i]); at.has(k) ? at.get(k).push(i) : at.set(k, [i]); } SEAMS.set(buf, (s = [...at.values()].filter((l) => l.length > 1))); } return s; }

export function wholeFace(buf, nv) {
  const face = faceOf(buf, nv), from = ((nv * 6 + 3) & ~3) + ((nv + 3) & ~3) + 64; if (buf.byteLength <= from) return face;
  const part = parts(buf, from), cover = part(Uint8Array, nv), c = part(Uint32Array, 8), hung = part(Float32Array, 4), n = c[0]; const pos = part(Int16Array, n * 3), is = part(Uint8Array, n), jaw = part(Uint8Array, n); return { ...face, cover, hung, more: { n, pos, is, jaw, seams: seamsOf(buf, { n, pos, is, jaw }), dark: part(Uint8Array, n), near: part(Uint16Array, n), uv: part(Uint16Array, n * 2), faces: [1, 2, 3, 4].map((k) => part(Uint16Array, c[k])), shade: c[5] ? part(Uint8Array, n) : null } };
}

function wordsOfKin(P) { const raw = P.raw?.head ?? {}, e = P.face.eyes, num = (v, d, a, b) => (typeof v === "number" ? Math.max(a, Math.min(b, v)) : d), nose = num(raw.nose, 1, 0, 2.5); return { num, raw, long: nose < 1 ? 0.6 + 0.4 * nose : 1 + 0.4 * (nose - 1), wide: 0.8 + 0.4 * num(raw.jaw, 0.5, 0, 1), brow: 0.014 * (num(raw.brow, P.kinBrow ?? 0.3, 0, 1) - 0.3), size: Math.max(0.8, Math.min(1.25, e.size)), apart: Math.max(-0.25, Math.min(0.25, e.apart - 1)), high: 0.007 * e.high, lean: 0.3 * e.tilt }; }
function carried(q, n, ball, P) {
  const H = P.head, { long, wide, brow, size, apart: by, high, lean } = wordsOfKin(P), [ex, ey, ez, R] = ball, z0 = ez + 0.5 * R, apart = 0.2 * ex * by;
  for (let o = 0, L = n * 3; o < L; o += 3) {
    let x = q[o], y = q[o + 1], z = q[o + 2]; const side = x < 0 ? -1 : 1, m = smooth(z0 - 0.012, z0 + 0.02, z) * smooth(ey + 0.03, ey - 0.004, y) * smooth(-0.15, -0.11, y); z += (z - z0) * (long - 1) * m; x *= 1 + (wide - 1) * m;
    const ax = x < 0 ? -x : x, dx = ax - ex, dy = y - ey, dz = 0.6 * (z - ez), w = 1 - smooth(1.15 * R, 1.9 * R, Math.sqrt(dx * dx + dy * dy + dz * dz)); z += brow * (1 - smooth(0.006, 0.02, Math.abs(y - ey - 1.05 * R))) * smooth(0.07, 0.045, ax) * smooth(z0 - 0.035, z0 - 0.01, z);
    if (w > 0) { const s = 1 + (size - 1) * w, c = Math.cos(lean * w), t = Math.sin(lean * w), rx = dx * s, ry = dy * s; x = side * (ex + apart * w + rx * c - ry * t); y = ey + high * w + rx * t + ry * c; }
    q[o] = x * H.wide; q[o + 1] = y * H.long; q[o + 2] = z;
  }
}
export function animal(q, n, balls, P) {
  const H = P.head, { size, apart: by, high } = wordsOfKin(P), ball = [...(balls[0][0] > 0 ? balls[0] : balls[1])], apart = 0.2 * ball[0] * by; carried(q, n, ball, P);
  for (const b of balls) { b[0] = (b[0] + Math.sign(b[0]) * apart) * H.wide; b[1] = (b[1] + high) * H.long; b[2] -= b[3] * (size - 1); b[3] *= size; }
  return { cheek: new Float32Array(n), size };
}

export function outsideOf(A, B, share, P, ball, open, rest) {
  const M = A.more, n = M.n, o = new Float32Array(n * 3), a = pointsOf(A, A, 0), m = share > 0 ? pointsOf(A, B, share) : a, { num, raw } = wordsOfKin(P), full = 0.3 + 1.8 * num(raw.cheeks, 0.5, 0, 1), e = num(raw.ears, 0.5, 0, 2), ear = 1.2 * (e < 0.5 ? 0.5 + e : 1 + 0.7 * (e - 0.5)) * (P.ears?.size ?? 1), roots = [[0, 0, 0, 0], [0, 0, 0, 0]], ends = [[-9, 9, 0, 0, 0], [-9, 9, 0, 0, 0]];
  for (let i = 0, q = 0; i < n; i++, q += 3) {
    const at = M.near[i] * 3, d0 = std(M.pos[q] * PS, 0) - a[at], d1 = std(M.pos[q + 1] * PS, 1) - a[at + 1], d2 = std(M.pos[q + 2] * PS, 2) - a[at + 2], off = Math.sqrt(d0 * d0 + d1 * d1 + d2 * d2), s0 = M.is[i], g = s0 === 5 || s0 === 0 ? 1 + (full - 1) * smooth(0.004, 0.012, off) * (s0 === 5 ? 0.5 : 1) : 1;
    o[q] = m[at] + d0 * g; o[q + 1] = m[at + 1] + d1 * g; o[q + 2] = m[at + 2] + d2 * g;
    if (s0 === 2) { const s = o[q] < 0 ? 0 : 1, r = roots[s], e = ends[s], y = o[q + 1]; r[0] += m[at]; r[1] += m[at + 1]; r[2] += m[at + 2]; r[3]++; if (y > e[0]) { e[0] = y; e[2] = off; } if (y < e[1]) e[1] = y; if (off > e[3]) { e[3] = off; e[4] = y; } }
  }
  
  const joins = [[], []], sail = [0, 0]; if (ear !== 1) { M.joined ??= M.seams.filter((l) => l.some((i) => M.is[i] !== 2)).map((l) => l.find((i) => M.is[i] === 2)).filter((i) => i !== undefined); for (const i of M.joined) joins[o[i * 3] < 0 ? 0 : 1].push(o.slice(i * 3, i * 3 + 3)); joins.forEach((J, s) => { const ys = J.map((v) => v[1]); sail[s] = Math.max(...ys) - Math.min(...ys) > 0.17; }); }
  if (ear !== 1) for (let i = 0, q = 0; i < n; i++, q += 3) if (M.is[i] === 2) { const s = o[q] < 0 ? 0 : 1, r = roots[s], [top, foot, off, , far] = ends[s], y = r[1] / r[3], low = (top - foot) / 5; let k = ear; if (off < low && far - foot < low) k = ear / (1 + (ear - 1) * Math.max(0, (o[q + 1] - y) / (top - y))); else if (sail[s]) { let best2 = Infinity; const ox = o[q], oy = o[q + 1], oz = o[q + 2], J = joins[s]; for (let j = 0; j < J.length; j++) { const v = J[j], dx = ox - v[0], dy = oy - v[1], dz = oz - v[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < best2) best2 = d2; } k = 1 + (ear - 1) * smooth(0, 0.05, Math.sqrt(best2)); } const inv = 1 / r[3]; o[q] = r[0] * inv + (o[q] - r[0] * inv) * k; o[q + 1] = r[1] * inv + (o[q + 1] - r[1] * inv) * k; o[q + 2] = r[2] * inv + (o[q + 2] - r[2] * inv) * k; }
  
  for (let i = 0, q = 0; i < n; i++, q += 3) if (M.is[i] === 5) { const low = smooth(-0.1, -0.19, o[q + 1]); o[q + 1] -= 0.03 * low; o[q] *= 1 + 0.22 * low; o[q + 2] = -0.01 + (o[q + 2] + 0.01) * (1 + 0.22 * low); }
  carried(o, n, ball, P);
  const [cz, cy] = A.hung, bend = Math.max(-0.8, Math.min(0.6, P.face.mouth.curve - 0.4));
  if (bend || rest) for (let i = 0, q = 0; i < n; i++, q += 3) {
    if (M.is[i] !== 5) { const dy = o[q + 1] - cy, dz = o[q + 2] - cz, off = Math.sqrt(dy * dy + dz * dz); o[q + 1] += 0.012 * (bend * (1 - smooth(0.004, 0.032, off)) + rest * Math.max(1 - smooth(0.004, 0.05, off), 0.6 * smooth(0.005, 0.02, Math.abs(o[q])) * (1 - smooth(0.012, 0.03, Math.abs(dy))) * smooth(cz - 0.012, cz + 0.004, o[q + 2]))); }
  }
  if (open > 0) opened(o, M, A.hung, Math.min(1, open), lipsOf(o, M.is));
  
  for (const l of M.seams) { const f = l.find((i) => M.is[i] === 5), from = f === undefined ? l : [f]; for (let c = 0; c < 3; c++) { let t = 0; for (const i of from) t += o[i * 3 + c]; for (const i of l) o[i * 3 + c] = t / from.length; } }
  return o;
}

export function shellShown({ is, faces: sizes }, k, P) { const faces = sizes[k], L = faces.length, G = new Uint16Array(L), hair = !!P.hair, noEars = !P.ears; let n = 0; for (let f = 0; f < L; f += 3) { const a = faces[f], s = is[a]; if ((s === 4 && hair) || (s === 2 && noEars)) continue; G[n++] = a; G[n++] = faces[f + 1]; G[n++] = faces[f + 2]; } return n === L ? G : G.subarray(0, n); }
export function netShown(faces, C, cover, P, lids) { const L = faces.length, G = new Uint16Array(L), bare = !P.bareNeck, hair = !!P.hair, noEars = !P.ears, noLids = !lids; let n = 0; const at = (c) => { const s = cover[C[c * 3]]; return (s === 0 && noLids) || (s === 3 && bare) || (s === 2 && hair) || (s === 4 && noEars); }; for (let f = 0; f < L; f += 3) { const a = faces[f], b = faces[f + 1], c = faces[f + 2]; if (at(a) && at(b) && at(c)) { G[n++] = a; G[n++] = b; G[n++] = c; } } return n === L ? G : G.subarray(0, n); }
const PLAINEYES = { size: 1, apart: 1, high: 0, tilt: 0, ball: null, white: true };

export function wordNet(H, [A, B, share], whose, its, at, rest, rim, of9) {
  const P0 = whose ?? { head: PLAIN.head, face: { eyes: { ...PLAINEYES, iris: its }, mouth: { curve: 0.4 } } }, eyes = [0, 1].map((e) => [0, 1, 2, 3].map((k) => { const v = (1 - share) * A.rows[e * 4 + k] + share * B.rows[e * 4 + k]; return k < 3 ? std(v, k) : v * K * S; })), ball = [...(eyes[0][0] > 0 ? eyes[0] : eyes[1])]; animal(new Float32Array(0), 0, eyes, P0);
  
  const EYE = [], TONE = [], EF = [], RINGS = [0, 0.3, 0.32, 0.66, 0.68, 1.1, 1.5], N9 = 10, iris = P0.face.eyes.iris, white = ballOf(P0.face.eyes); for (const [x, y, z, r] of eyes) { const o = EYE.length / 3; RINGS.forEach((a, j) => { for (let k = 0; k < N9; k++) { const t = (k / N9) * 2 * Math.PI; EYE.push(x + r * Math.sin(a) * Math.cos(t), y + r * Math.sin(a) * Math.sin(t), z + r * Math.cos(a)); TONE.push(j < 2 ? PUPIL : j < 4 ? iris : white); } }); for (let j = 0; j + 1 < RINGS.length; j++) for (let k = 0; k < N9; k++) { const a = o + j * N9 + k, b = o + j * N9 + ((k + 1) % N9); EF.push(a, a + N9, b + N9, a, b + N9, b); } }
  const M = A.more, n = M.n, n3 = EYE.length / 3, q = outsideOf(A, B, share, P0, ball, whose?.face.mouth.open ?? 0, rest), P = new Int16Array((n + n3) * 3), said = new Uint8Array((n + n3) * 4);
  
  let crown = -9; if (rim) for (let i = 0; i < n; i++) if (M.is[i] === 0 && Math.abs(q[i * 3]) < 0.02 && q[i * 3 + 1] > crown) crown = q[i * 3 + 1];
  const faces = new Float32Array(rim ? n * 3 : 0), front = (i) => M.dark[i] > 127 || faces[i * 3 + 2] > -0.1 * Math.hypot(faces[i * 3], faces[i * 3 + 1], faces[i * 3 + 2]);
  if (rim) for (let F = M.faces[0], f = 0; f + 2 < F.length; f += 3) { const [a, b, c] = [F[f] * 3, F[f + 1] * 3, F[f + 2] * 3]; if (M.is[F[f]] !== 2 && M.is[F[f + 1]] !== 2 && M.is[F[f + 2]] !== 2) continue; const u = [0, 1, 2].map((k) => q[b + k] - q[a + k]), v = [0, 1, 2].map((k) => q[c + k] - q[a + k]), w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const o of [a, b, c]) for (let k = 0; k < 3; k++) faces[o + k] += w[k]; }
  const ear = rim ? [false, true].map((right) => { const e = [9, -9, -9]; for (let i = 0; i < n; i++) if (M.is[i] === 2 && q[i * 3] > 0 === right && q[i * 3 + 1] > crown && front(i)) { e[0] = Math.min(e[0], q[i * 3]); e[1] = Math.max(e[1], q[i * 3]); e[2] = Math.max(e[2], q[i * 3 + 1]); } return e; }) : null;
  const inside = (i) => { if (!ear) return M.dark[i] > 127; const e = ear[+(q[i * 3] > 0)]; return q[i * 3] - e[0] > rim[0] && e[1] - q[i * 3] > rim[0] && e[2] - q[i * 3 + 1] > rim[1] && front(i); };
  for (let i = 0; i < n; i++) { const v = at([q[i * 3], q[i * 3 + 1], q[i * 3 + 2]]), fx = Math.abs(0.4484 - M.uv[i * 2 + 1] / 65535) * 532, fy = (0.306 - M.uv[i * 2] / 65535) * 347, s = M.is[i]; for (let c = 0; c < 3; c++) P[i * 3 + c] = v[c]; said[i * 4] = s === 6 || (s === 0 && M.dark[i] > 136) ? 2 : s === 8 || s === 9 || (s === 4 && of9?.mane && M.dark[i] > 136) || (of9?.hangsAt && (s === 2 ? inside(i) : s === 0 && M.dark[i] > 3 && M.dark[i] < 9)) ? 3 : (s === 2 && inside(i)) || (s === 5 && q[i * 3 + 2] > 0.02) ? 1 : s === 0 && (of9?.muzzle ? M.dark[i] > 38 : fy - 0.55 * (fx - 60) < -37 && q[i * 3 + 2] > -0.01) ? 1 : 0; if (s > 7) said.set(s === 8 ? MAW : TONGUE, i * 4 + 1); else if (said[i * 4] === 3) said.set((s === 4 ? of9.mane : (s === 2 && of9.ears?.tone2) || (of9.fell ?? of9.skin.tone).map((v) => 0.85 * v)).map(Math.round), i * 4 + 1); }
  for (let i = 0; i < n3; i++) { const v = at([EYE[i * 3], EYE[i * 3 + 1], EYE[i * 3 + 2]]), o = n + i; for (let c = 0; c < 3; c++) { P[o * 3 + c] = v[c]; said[o * 4 + 1 + c] = TONE[i][c]; } said[o * 4] = 3; }
  
  const shown = (k, hair) => shellShown(M, k, { ...P0, hair, ears: P0.ears ?? (P0.ears === undefined ? {} : null) }), net = (k) => { const C = [...shown(k, P0.hair), ...EF.map((i) => n + i)]; return { n: n + n3, c: C.length, kind: 0, P, bind: null, bw: null, C: Uint16Array.from(C), uv: new Uint16Array(C.length * 2), said, whole: P0.hair ? () => shown(k, null) : null }; };
  return { ...net(0), lo: net(1), bare: true };
}

export function throat(p) { const at = [0, 9, 0.05]; for (let o = 0; o < p.length; o += 3) if (Math.abs(p[o]) < 0.01 && p[o + 2] > 0.035 && p[o + 2] < 0.065 && p[o + 1] < at[1] && p[o + 1] > -0.13) { at[1] = p[o + 1]; at[2] = p[o + 2]; } return at; }

;$run.rule=2;$module("avatar/shell.js",$m,{});
