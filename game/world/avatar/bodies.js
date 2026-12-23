import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bodies.js";$run.rule=3;



const HALF = new WeakMap(); function runs(b, o, n) { const v = new Int32Array(n); for (let i = 0; i < n; i++) { const z = b[o + i] | (b[o + n + i] << 8); v[i] = (z >>> 1) ^ -(z & 1); } return v; }


export function laid(B) {
  const { n, q, twin } = B, half = [], from = new Int32Array(n).fill(-1), to = new Int32Array(q.length);
  const low = new Uint16Array(n), P = new Int32Array(3), T = []; for (let i = 0; i < n; i++) { const t = twin[i]; if (t < i) low[i] = t; else { low[i] = i; half.push(i); } }
  for (let k = q.length - 1; k >= 0; k--) { to[k] = from[q[k]]; from[q[k]] = k; }
  const h = half.length, h3 = h * 3, near = (i) => {
    let c = 0;
    for (let t = from[i]; t >= 0; t = to[t]) { const f = t & ~3, k = t & 3, a = q[f + ((k + 1) & 3)]; if (low[a] >= i) continue; const g = q[f + ((k + 3) & 3)]; if (low[g] >= i) continue; const b = q[f + ((k + 2) & 3)]; if (low[b] >= i) continue; T[c] = a * 3; T[c + 1] = g * 3; T[c + 2] = b * 3; c += 3; }
    if (!c) for (let t = from[i]; t >= 0; t = to[t]) { const f = t & ~3, k = t & 3; for (let e = 1; e < 4; e += 2) { const x = q[f + ((k + e) & 3)]; if (low[x] < i) { T[c] = T[c + 1] = T[c + 2] = x * 3; c += 3; } } }
    return c;
  };
  const told = (R, c) => {
    let s0 = 0, s1 = 0, s2 = 0; for (let t = 0; t < c; t += 3) { const x = T[t], z = T[t + 1], y = T[t + 2]; s0 += R[x] + R[z] - R[y]; s1 += R[x + 1] + R[z + 1] - R[y + 1]; s2 += R[x + 2] + R[z + 2] - R[y + 2]; }
    const m = c / 3 || 1; P[0] = Math.round(s0 / m); P[1] = Math.round(s1 / m); P[2] = Math.round(s2 / m); return P;
  };
  
  const one = (b, j, k, Rs, outs, A) => {
    const p = half[k], i = p * 3, t = twin[p] * 3, c = near(p);
    for (let s = 0; s < Rs.length; s++, j += h3) { const R = Rs[s], out = outs[s], F = A ?? (s ? outs[0] : null), f = told(R, c); for (let e = 0; e < 3; e++) { const z = b[j] | (b[j + h3] << 8), v = ((z >>> 1) ^ -(z & 1)) + f[e], u = e === 0 && t !== i ? -v : v; R[i + e] = v; R[t + e] = u; out[i + e] = F ? v + F[i + e] : v; out[t + e] = F ? u + F[t + e] : u; j += h; } }
  };
  
  const lays = (b, o, Rs, outs, A, need, part) => {
    if (part) for (let k = h; k-- > 0; ) if (need[half[k]] === 1) for (let t = near(half[k]); t-- > 0; ) need[low[T[t] / 3]] ||= 1;
    half.forEach((p, k) => { if (need[p] === 1 || (!part && !need[p])) { need[p] = 2; one(b, o + k, k, Rs, outs, A); } });
  };
  return { n, twin, half, pred: (R, i) => told(R, near(i)), lays };
}
export function opened(buf, own) {
  const was = HALF.get(buf); if (was) return was(own);
  const [n, nq, hN, nLit, nMir, head0, head1] = new Uint32Array(buf, 0, 7), b = new Uint8Array(buf), twin = new Uint16Array(n), q = new Uint16Array(nq * 4), seen = new Uint8Array(n); let o = 28;
  const run = (k) => { const v = runs(b, o, k); o += k * 2; return v; }, tw = run(hN), lit = run(nLit * 4), flags = b.subarray(o, (o += nq)), far = run(nMir);
  (() => { let i = 0; for (let k = 0; k < hN; k++) { while (seen[i]) i++; const j = i + tw[k]; twin[i] = j; twin[j] = i; seen[i] = seen[j] = 1; } })();
  
  (() => { let l = 0, m = 0, g = 0, last = 0; for (let f = 0, o = 0; f < nq; f++, o += 4) { const t = flags[f]; if (t === 0) { for (let k = 0; k < 4; k++) q[o + k] = lit[l++] + q[last + k]; last = o; } else { const G = (g += far[m++]) * 4; for (let k = 0; k < 4; k++) q[o + k] = twin[q[G + ((t + 3 - k) & 3)]]; } } })();
  const L = laid({ n, q, twin }), all = [0, 1, 2, 3].map(() => new Int16Array(n * 3)), shape = all.slice(0, 2), at = o + hN * 24, bones = b.subarray(at, at + n * 4), B = { n, nq, head: [head0, head1], shape, bones, w: b.subarray(at + n * 4, at + n * 8), q, twin, laid: L }, owns = new Set(); let whole;
  const pair = (s) => { let R, last = 0; const need = new Uint8Array(n); return (own) => { if (R === null || own === last) return; R ??= [0, 1].map(() => new Int32Array(n * 3)); if ((last = own)) for (const k of own) for (let j = bones.indexOf(k); j >= 0; j = bones.indexOf(k, j + 1)) need[Math.min(j >> 2, twin[j >> 2])] ||= 1; L.lays(b, o + s * hN * 6, R, all.slice(s), s ? all[0] : null, need, own); if (!own) R = null; }; }, first = pair(0), rest = pair(2);
  for (const s of [2, 3]) Object.defineProperty(shape, s, { get: () => { if (whole) rest(); else owns.forEach(rest); return all[s]; } });
  const asked = (own) => { if (own) owns.add(own); else whole = 1; first(whole ? undefined : own); return B; };
  HALF.set(buf, asked); return asked(own);
}
export const RING = 255;

export function openCloth(buf, B) {
  const [nq, n, nLit] = new Uint32Array(buf, 0, 3), b = new Uint8Array(buf); let o = 16; const run = (k) => { const v = runs(b, o, k); o += k * 2; return v; };
  const fd = run(nq), bits = b.subarray(o, (o += (nq * 4 + 7) >> 3)), lit = run(nLit), fq = new Uint16Array(nq), uv = new Uint16Array(nq * 8), U = new Uint16Array(n), V = new Uint16Array(n); let last = 0, l = 0, u = 0, v = 0; fd.forEach((delta, f) => (fq[f] = (last += delta)));
  fq.forEach((face, f) => { for (let k = 0; k < 4; k++) { const c = f * 4 + k, i = B.q[face * 4 + k]; if (bits[c >> 3] & (1 << (c & 7))) { U[i] = u = (u + lit[l++]) & 65535; V[i] = v = (v + lit[l++]) & 65535; } uv[f * 8 + k * 2] = U[i]; uv[f * 8 + k * 2 + 1] = V[i]; } });
  
  const h = [0, 1, 2, 3, 4, 5].map(() => new Float32Array(b.subarray(o, (o += n)))), cloth = { nq, np: n, fq, uv, h };
  if (o < b.length) { const t = new DataView(buf); h.forEach((a) => { for (let i = 0; i < n; i++) if (a[i] === RING) { a[i] = t.getFloat32(o, true); o += 4; } }); return cloth; }
  const S = B.shape[1], by = new Array(n), rows = [], q = B.q;
  const add = (i, j) => { if (h[0][i] !== RING) return; if (!by[i]) rows.push(by[i] = [i]); const x = i * 3, y = j * 3; by[i].push(j, 1 / (1 + Math.hypot(S[x] - S[y], S[x + 1] - S[y + 1], S[x + 2] - S[y + 2]))); };
  q.forEach((i, c) => { const j = q[(c & ~3) | ((c + 1) & 3)]; add(i, j); add(j, i); });
  h.forEach((a) => { for (let k = 0; k < 99; k++) rows.forEach((l) => { let s = 0, w = 0; for (let t = 1; t < l.length; t += 2) { const v = a[l[t]]; if (v !== RING) { s += l[t + 1] * v; w += l[t + 1]; } } if (w > 0) a[l[0]] = s / w; }); });
  return cloth;
}

export function unpack(sent, B) {
  const L = B.laid ?? laid(B), n = L.n, outs = [new Int16Array(n * 3)]; L.lays(new Uint8Array(sent), 0, [new Int32Array(n * 3)], outs, B.shape[0], new Uint8Array(n)); return outs[0];
}

;$run.rule=2;$module("avatar/bodies.js",$m,{});
