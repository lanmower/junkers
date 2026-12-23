

import { HERO, avatarHerLeans, avatarHerWay } from "./stances.js";
export { avatarHerLeans };

export function avatarHerHeel(knee) {
  return Math.max(-knee, 0);
}


export function avatarHerWalk(own) {
  const k = Math.floor(own * 127.5 + 0.25), walk = k - 3 * Math.floor(k / 3);
  return walk < 0.5 ? [2.2, -0.05, 0.13, 0] : walk < 1.5 ? [0.3, 0.25, 0.01, 0.6] : [1.2, -0.55, -0.02, 0];
}

export const leansAt = (own, hero) => avatarHerLeans(hero ? HERO.way : avatarHerWay(own)[0]);
export const leantBy = (of, leans, ease) => [of[0] + leans[0] * ease, of[1] + leans[1], of[2] + leans[2], of[3]];
