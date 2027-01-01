import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./neckform.js";$run.rule=3;

const COLS = 13, ROWS = 15, LOW = 1.36, STEP = 0.01, WAY = Math.PI / (COLS - 1), read = (t) => Float64Array.from({ length: COLS * ROWS }, (_, i) => ((t.charCodeAt(2 * i) - 40) * 52 + t.charCodeAt(2 * i + 1) - 40) * 6e-5);
const WOMAN = read(">R?2A3DRJDQ;S4PIH6AI=X;9:H=X>C@,BBGFO;R*MTED@3=::Y:4<4=+>?@+C[K/NUJ:C0?(<J:F9Y9?:8;U=/@*ERIRG5B/>?<(:69R76899?:+<9A2E=E,AO>/;?9V9C5I6X7U7K90=*@ZB*@6=3:I908U585Y7(6F7*9F<==W=A;B9<8(7L5E5E6;6B62758V:.:<9?7X6F645T5O5[6F636,6Q7G8)7J6E584X6<655Z696C5P5O686G6:5>493Z7,6T6<6/6E6(5:5H5P5<4C3F367J7@6[6@6;695>5/504M3V3+2Q828+7L726B6:5R4Y4L453B2Q2D8N8K8?8,756<6.5-4A4)3;2O2D9898949(8:6V6+594C3[3?2X2N");
const MAN = read("=T?.A7F0M[RKR5QEQ>NYI:C+@[>5?-?8@+EZMZQJQ5O8KOFJAH@(>6>T>D<U>LFIN-NSL-H<D1@<?3<B<U<E;3;4@OGRJ2HHEFB4?C>Q8R9U9G8Q9@=?BREQELCMA0?->F5.7(7O6V7Q;)?+B1C2B5@9>I>24:5*6X6D6O98<@?@A4A-?H=Z=A5A4T63746N8.:K=C?P@0>U=(<<6K5W5J7D7E7E9><*>@?0=Y;Q;)7O7.5O6W8>7R8C:N<W=O<N:C9K8D7Z6D658:8J829J;><4;>9@8K8T8>786=7B968E8U:7:Y:78K7[8Z8L7X737+8V988G9>9Y9=8.7D9)8V8A8/7K809H8X8T938P7O759,9,9*9+8V8+8S9)8C8G847>7)");

const BUILT = read(">:?MCFHAKWV2W?W-PBJ:F(B/?M>>?;A+CTF(U.VPV1M5H(D.@F>G>F?*?B@LB)SOV7UWKLF7B;?(=;>>>Q=E=K>JORTVT6IODB@V=P<7<H<O<2;7<(KLQ[QNGVC2?Z=0;R969D9S9B:1EHM1M9D@AJ>X<=;25S6Y6N889,>=F9F7A,@2=Z;N:I4K5969738,:B@)@2@/>Z=+;*:,55566*6S7B8M;V=??.=Q<2:=9E6;6)6/6N78809J;L=><I;;9R9,7=6X636R798)9(:G<,;F:G958H8>8(6R6X748D8<95:C:H9V8O838N8A7B757;8A8R8P9@9P94877S8X8P877N7M8.9-8T8Q9.8M7X7C9,9,9+8P83898F8N8;8@8.7B72");
const ease = (x) => { const t = x < 0 ? 0 : x > 1 ? 1 : x; return t * t * (3 - 2 * t); }, clamp = (x, a, b) => Math.min(b, Math.max(a, x));

let A = new Float64Array(4), B = new Float64Array(4), dA = new Float64Array(4), dB = new Float64Array(4);
const spline = (t, w, d) => { const u = 1 - t, tt = t * t; w[0] = (u * u * u) / 6; w[1] = (3 * tt * t - 6 * tt + 4) / 6; w[2] = (3 * t + 3 * tt - 3 * tt * t + 1) / 6; w[3] = (tt * t) / 6; d[0] = -(u * u) / 2; d[1] = (3 * tt - 4 * t) / 2; d[2] = (1 + 2 * t - 3 * tt) / 2; d[3] = tt / 2; };

const SOFT = WOMAN.slice(); for (let j = 0; j < ROWS; j++) { const k = ((t) => t * t * (3 - 2 * t))(Math.min(1, Math.max(0, (LOW + j * STEP - 1.385) / 0.035))), c = [0, 1, 2].map((h) => { let t = 0; for (let i = 0; i < COLS; i++) t += WOMAN[j * COLS + i] * Math.cos(h * i * WAY) * (i % (COLS - 1) ? 1 : 0.5); return (t * (h ? 2 : 1)) / (COLS - 1); }); for (let i = 0; i < COLS; i++) SOFT[j * COLS + i] += k * (c[0] + c[1] * Math.cos(i * WAY) + c[2] * Math.cos(2 * i * WAY) - WOMAN[j * COLS + i]); }




const MUSCLE = WOMAN.map((_, i) => {
  const t = Math.floor(i / COLS) / (ROWS - 1), a = (i % COLS) * WAY;
  const ridge = a - (0.24 + 1.54 * t), bell = x => Math.exp(-x*x);
  return Math.sin(Math.PI*t)**2 * (0.0033 * bell(ridge / 0.3)
    - 0.0024 * bell((ridge - 0.52) / 0.55) - 0.0016 * bell(a / 0.65));
});
export function neckOf(m, fat = 0, slim = 1, heft = fat, soft = false, root = 0) { const G = soft ? SOFT : WOMAN.map((v, i) => v + (MAN[i] - v) * m + (BUILT[i] - MAN[i]) * root + MUSCLE[i] * (1 + 0.48*m) * (1 - 0.85*fat)), far = 0.035 + 0.052 * Math.min(heft, 1), grow = 1 + 0.16 * fat;
  
  return (s, c, y, q, ends) => { const before = ease((c - 0.2) / 0.5); q[4] = before; q[5] = ease((-c - 0.3) / 0.6); q[6] = 1.442 - 0.037 * before; if (ends) return q;
    const u = Math.atan2(s, c) / WAY, i = Math.min(COLS - 2, Math.floor(u)), v = clamp((y - LOW) / STEP, 0, ROWS - 1), j = Math.min(ROWS - 2, Math.floor(v)); spline(u - i, A, dA); spline(v - j, B, dB); let r = 0, ru = 0, ry = 0;
    for (let b = 0; b < 4; b++) { const o = clamp(j - 1 + b, 0, ROWS - 1) * COLS; let g = 0, d = 0; for (let a = 0; a < 4; a++) { const k = i - 1 + a, n = G[o + (k < 0 ? -k : k >= COLS ? 2 * COLS - 2 - k : k)]; g += A[a] * n; d += dA[a] * n; } r += B[b] * g; ru += B[b] * d; ry += dB[b] * g; }
    ru /= WAY; ry = v > 0 && v < ROWS - 1 ? ry / STEP : 0;
    
    const x = clamp((y - 1.4) / far, 0, 1), k = grow * (1 + (slim - 1) * ease(x)); q[0] = r * k; q[1] = ry * k + (r * grow * (slim - 1) * 6 * x * (1 - x)) / far; q[2] = s - (ru / r) * c; q[3] = c + (ru / r) * s; return q; }; }

export function standsOn(axis, side) { const a = [0, 0, 0, 0, 0, 0, 0, 0, 0], b = a.slice(); return (x, y, z, q, f) => { axis[0].at(y, a); const c1 = x / a[3], c2 = (z - a[2]) / a[4], l = Math.sqrt(c1 * c1 + c2 * c2) || 1e-6, s = Math.abs(c1) / l, c = c2 / l; side(s, c, a[1], f, true); const k = f[4] + f[5]; if (k > 0) axis[f[4] > 0 ? 1 : 2].at(y, b); for (let i = 0; i < 9; i++) q[i] = k > 0 ? a[i] + (b[i] - a[i]) * k : a[i]; side(s, c, q[1], f); const d1 = x / q[3], d2 = (z - q[2]) / q[4]; return Math.sqrt(d1 * d1 + d2 * d2) || 1e-6; }; }

export function slopes(side, m) { const q = [0, 0, 0, 0]; return (s, c, y, r) => (y > 1.388 || y < 1.335 || c < 0.3 ? r : r + m * Math.max(0, side(s, c, 1.388, q)[0] + ((1.388 - y) * 0.66 * ease((c - 0.3) / 0.45)) / Math.sqrt(c) - r)); }

export { neckSlim } from "./necks.js";

;$run.rule=2;$module("avatar/neckform.js",$m,{});
