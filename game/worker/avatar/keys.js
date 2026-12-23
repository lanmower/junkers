

import * as fours from "./fours.js";
import { HANGS, TALL } from "./person.js";
import { bodyOf, takes, posed, STANCE, qmul, qinv } from "./drawn.js";
import { C, read } from "./says.js";
import { euler } from "./angles.js";
onmessage = ({ data: [i, P, who, lines, groove, keys, T, TURNS, WIDE] }) => {
  const w = bodyOf(P, who), said = read(lines); said.groove = groove; const run = takes(said, w, P.move.machine, STANCE(w, (keys & 3) === 2), { keys }), R = new Float32Array(run.n * WIDE); run.run(run.n);
  for (let k = 0; k < run.n; k++) {
    const v = run.v(k); let o = k * WIDE; if (P.body.plan) { fours.tells(R, o, w, who.sk, v, euler); continue; } const B = posed(w, v, keys);
    for (let n = 0; n < T.length; n++) { const b = TURNS[T[n]], a = euler(b === 1 ? B.Q[1] : B.R?.[b] ?? qmul(qinv(B.Q[HANGS[b]]), B.Q[b])), i = o + 3 * T[n]; R[i] = a[0]; R[i + 1] = a[1]; R[i + 2] = a[2]; } o += WIDE - 16;
    const put = (x, y, z) => { R[o++] = -x / TALL; R[o++] = y / TALL; R[o++] = -z / TALL; };
    put(B.P[1][0] - w.J[1][0], B.P[1][1] - w.J[1][1], B.P[1][2] - w.J[1][2]); put(...B.M[6]); put(...B.M[9]); if (keys & 1) { put(...B.P[14]); put(...B.P[17]); R[o] = 1 + v[C.tall]; }
  }
  postMessage([i, R, run.seconds, run.first], [R.buffer]);
};
