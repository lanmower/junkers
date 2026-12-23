import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fours.js";$run.rule=3;


import { BI, TALL, smooth } from "./person.js";
import { qax, qmul, qrot } from "./drawn.js";
import { C, FL, FOOT, FR, HL, HR } from "./says.js";
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], TRUNK = ["hips", "spine", "chest", "neck", "head"], add = (a, b, k = 1) => a.map((x, e) => x + b[e] * k), sub = (a, b) => a.map((x, e) => x - b[e]);

export const FOURS = 30;
export function tells(R, o, w, sk, v, euler) {
  const { J, spec: { lies } } = sk.stance, hips = J[BI.hips], k = hips[1], e = w.eases, mid = [0, hips[1], 0], Q0 = qmul(qax(Y, v[C.yaw]), qmul(qax(X, v[C.pitch]), qax(Z, v[C.roll]))), r = [v[C.rx] * k, v[C.ry] * k, v[C.rz] * k], root = (p) => add(add(mid, r), qrot(Q0, sub(p, mid))), bow = v[C.bow] - e[2], nod = v[C.nod] - e[3];
  const hand = [HL, HR].map((h) => [v[h], v[h + 1], v[h + 2]]), lift = hand.map(([out, up, ahead]) => Math.max(smooth(-0.72, -0.2, up), smooth(0.4, 0.75, ahead), smooth(0.5, 0.85, out))), rear = lies ? smooth(0.35, 0.9, Math.min(...lift)) : 0;
  
  const turned = qmul(qax(Y, 0.5 * v[C.hyaw]), qmul(qax(X, 0.5 * (v[C.hpitch] - e[1]) - 0.75 * rear), qax(Z, v[C.hroll]))), at = root(add(hips, [v[C.hx] * k, v[C.hy] * k * (lies ? 0.8 : 0.3), (v[C.hz] - e[0]) * k - 0.06 * rear])), bent = qmul(qax(Y, 0.45 * v[C.twist]), qmul(qax(X, 0.3 * bow), qax(Z, 0.45 * v[C.side]))), Qh = lies ? qmul(Q0, turned) : Q0, Qs = lies ? bent : qmul(turned, bent), Qc = qmul(qax(Y, 0.55 * v[C.twist]), qmul(qax(X, 0.35 * bow), qax(Z, 0.55 * v[C.side])));
  for (const q of [Qh, Qs, Qc, qmul(qax(Y, 0.5 * v[C.turn]), qmul(qax(X, 0.45 * nod + 0.4 * rear), qax(Z, 0.4 * v[C.tip]))), qmul(qax(Y, 0.6 * v[C.turn]), qmul(qax(X, 0.6 * nod + 0.3 * rear), qax(Z, 0.6 * v[C.tip])))]) { const a = euler(q); R[o++] = a[0]; R[o++] = a[1]; R[o++] = a[2]; }
  const put = (p) => { R[o++] = -p[0] / TALL; R[o++] = p[1] / TALL; R[o++] = -p[2] / TALL; };
  put(sub(at, hips)); for (const [f, b] of [[FL, BI.leftFoot], [FR, BI.rightFoot]]) put(root(add(J[b], [0, v[f + FOOT.up] * k, v[f + FOOT.ahead] * k * 0.6])));
  [["left", 1], ["right", -1]].forEach(([n, s], i) => {
    const S = J[BI[n + "UpperArm"]], H = J[BI[n + "Hand"]], long = Math.hypot(...sub(S, H)), [out, up, ahead] = hand[i];
    if (!lies) { const sp = J[BI.spine], ch = J[BI.chest]; put(add(add(at, qrot(Qh, add(sub(sp, hips), qrot(Qs, add(sub(ch, sp), qrot(Qc, sub(S, ch))))))), qrot(Q0, [s * out, up, ahead]), long)); return; }
    const floor = root(H), air = add(add(at, qrot(Qh, sub(S, hips))), qrot(Q0, [s * 0.35 * Math.max(0, out), 0.75 * up - 0.05, 0.6 * Math.max(0, ahead) + 0.3]), long), t = lift[i]; put(floor.map((x, q) => x + (air[q] - x) * t));
  });
}

export function sits(p, sk, high, euler) {
  const { J, spec: { chain, over = 0 } } = sk.stance, u = sk.u, turn = (b, q) => p.turn(b, ...euler(q).slice(0, 3)); if (chain) { p.move("hips", 0, high, 0); const down = Math.min(1, high / 0.12); if (!over) { turn(chain[3], qax(X, -0.8 * down)); turn(chain[4], qax(X, -0.5 * down)); } return; }
  const hips = J[BI.hips], S = J[BI.leftUpperArm], long = Math.hypot(S[1] - hips[1], S[2] - hips[2]), low = 0.16 * u, a = Math.asin(Math.min(0.9, (S[1] - low) / long)), th = a - Math.atan2(S[1] - hips[1], S[2] - hips[2]), back = S[2] - long * Math.cos(a), to = (q, floor = 0) => [-q[0] / TALL, q[1] / TALL + high - floor, -q[2] / TALL];
  turn("hips", qax(X, -th)); turn("neck", qax(X, 0.55 * th)); turn("head", qax(X, 0.35 * th)); turn("tail", qax(X, th + 0.6)); p.move("hips", ...to([0, low - hips[1], back - hips[2]]));
  for (const [n, s] of [["left", 1], ["right", -1]]) { const x = J[BI[n + "Foot"]][0]; p.ik(n + "Foot", ...to([x + s * 0.03 * u, 0.055 * u, back + 0.04 * u], 0.5)); turn(n + "Foot", qax(X, -1.05)); p.ik(n + "Hand", ...to(J[BI[n + "Hand"]], 0.5)); }
}

export function keyed(p, R, o, low, chain) { for (const b of TRUNK) { if (!low || b === "neck" || b === "head") p.turn(b, R[o], R[o + 1], R[o + 2]); o += 3; } if (low) return; p.move("hips", R[o], R[o + 1], R[o + 2]); o += 3; for (const b of ["leftFoot", "rightFoot", "leftHand", "rightHand"]) { if (!chain || b.endsWith("Hand")) p.ik(b, R[o], R[o + 1] - 0.5, R[o + 2]); o += 3; } }

;$run.rule=2;$module("avatar/fours.js",$m,{});
