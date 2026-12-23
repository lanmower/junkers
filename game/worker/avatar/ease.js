


export { avatarFoot, avatarLists, avatarOwnHand } from "./leans.js";

export function avatarEase(ease, heft) {
  const bow = ease * (1 - heft);
  return [0.022 * ease * (1 - 0.5 * heft), -0.055 * bow, 0.13 * bow, -0.05 * bow];
}

export function avatarEaseHand(ease, heft) {
  const e = ease * (1 - 0.5 * heft);
  return [0.11 * e, -0.035 * e, 0.1 * e];
}

export function avatarStands(live, heft, small, bone, she, he) {
  return [0.04 * live + 0.06 * heft - 0.12 * small - 0.16 * bone + (0.006 * she - 0.006 * he), -0.045 * live + 0.12 * heft + 0.1 * small + 0.34 * bone - 0.01 * she];
}

export function avatarOut(x, side) {
  const d = x - side;
  return 0.5 * (x + side + Math.sqrt(d * d + 0.0004));
}
export function avatarDown(x, y, out) {
  return -Math.sqrt(Math.max(y * y + x * x - out * out, 0.04));
}




const CLEAR = 0.11, REACH = [0.309, 0.383];


export function avatarRound(wide, side, t) {
  return (side + wide) * Math.sqrt(Math.max(1 - t * t, 0)) - wide;
}


export function avatarRests(wide, side, deep, y, z, bow) {
  const n = (wide + CLEAR) / (side + wide), need = Math.sqrt(Math.max(1 - n * n, 0)), s = Math.min(1, Math.max(0, (need * deep - REACH[0]) / (REACH[1] - REACH[0]))), t = need * (1 - s * s * (3 - 2 * s));
  return [t, y - 0.012, Math.max(z, (t * deep - y * Math.sin(bow)) / Math.cos(bow))];
}
