import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./armpit.js";$run.rule=3;



import { builtOf } from "./built.js";
import { A45, BI, clamp, heavyOf, held, manly, mix, smooth } from "./person.js";
import { HALF } from "./halves.js";
import { laps } from "./laps.js";
const ARM = (b) => b === BI.leftUpperArm || b === BI.rightUpperArm || b === BI.leftLowerArm || b === BI.rightLowerArm;

const DEEP = [0.016, 0.038], WIDE = [0.042, 0.072], MID = [-0.016, -0.003], FOLD = [0.009, 0], AT = 0.026, OVER = 0.026,  BACK = 0.022;




const GOES = HALF.find((h) => h.of === BI.leftUpperArm)?.share ?? 0.5;

export function hollowed(P, std, n, bones, bw, sky, radius) {
  if (held(P) || P.move.machine || builtOf(P)) return null;
  const her = P.hers?.much ?? 0, man = manly(P), of = (two) => mix(...two, man), deep = of(DEEP) * (1 - 0.5 * heavyOf(P)), wide = of(WIDE), mid = of(MID), fold = of(FOLD), sees = sky ?? new Float32Array(n).fill(1), hump = (q) => clamp(1 - q * q) ** 2, walls = [];
  laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) {
    const x = Math.abs(std[o]), y = std[o + 1], z = std[o + 2]; if (x < 0.1 || x > 0.28 || y < 1.15 || y > 1.36) continue; const t = (x - 0.148 - y + 1.335) * A45, u = (x - 0.148 + y - 1.335) * A45; if (u >= 0) continue;
    let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARM(bones[k])) a += bw[k];
    
    const on = smooth(0.12, 0.04, t) * smooth(0, 0.015, -u), k = on * smooth(0.1, 0.45, a) * mix(1, 0.2, smooth(0.5, 1, a)) * hump((z - mid) / (wide * mix(1, 0.7, smooth(0.6, 1, a)))), f = on * smooth(0.15, 0.4, a) * smooth(1, 0.7, a) * hump((z - AT) / OVER), back9 = P.hers?.figure ? BACK * on * smooth(0.12, 0.5, a) * smooth(1, 0.7, a) * hump((z + 0.052) / 0.056) : 0, lit = on * smooth(0.05, 0.3, a) * hump((z - mid) / (wide * 1.3));
    
    
    
    const front = her && radius > 0 ? her * smooth(3 * radius, radius, t) * smooth(0, radius, -u) * 4 * a * (1 - a) * smooth(-wide, 0, z) * smooth(2 * radius, radius, z) : 0;
    if (!(k > 0 || f > 0 || lit > 0 || back9 > 0 || front > 0)) continue;
    const blend = her * smooth(0.1, 0.55, a) * smooth(1, 0.6, a);
    const way = Math.PI * (1 - 0.75 * a), d = (deep * k - fold * f - back9) * (1 - her / 2) * (1 - 0.43 * blend);
    const side = Math.sign(std[o]);
    std[o] += side * Math.cos(way) * d; std[o + 1] += Math.sin(way) * d;
    sees[i] = 1 - 0.12 * k;
    const to = Math.PI * (1 - 0.75 * (a < 0.5 ? 2 * a * GOES : 2 * a - 1 + 2 * (1 - a) * GOES));
    
    
    walls.push([o, -side * Math.cos(to), -Math.sin(to), lit, front, side * (1 - a) * smooth(0, 0.5, a), -a / 2]);
  } });
  return { sees, turned(nr) {
    for (const [o, x, y, t, front, across, down] of walls) {
      const nx = mix(nr[o], x, t), ny = mix(nr[o + 1], y, t), nz = nr[o + 2] * (1 - t);
      const u = mix(nx, across, front), v = mix(ny, down, front), w = mix(nz, 1, front);
      const l = Math.hypot(u, v, w);
      nr[o] = u / l; nr[o + 1] = v / l; nr[o + 2] = w / l;
    }
  } };
}

;$run.rule=2;$module("avatar/armpit.js",$m,{});
