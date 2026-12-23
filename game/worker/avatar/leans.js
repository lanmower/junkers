


export function avatarFoot(ease, bears, she, he, own) {
  const far = 0.4 + 0.8 * own;
  return [ease * (0.034 + 0.01 * (he - she) - 0.02 * own), ease * far * (0.12 - 0.17 * bears), ease * (0.3 - 0.25 * own + (0.22 + 0.25 * own - 0.1 * she) * bears)];
}

export function avatarLists(ease, heft, she, he) {
  const e = ease * (1 - 0.5 * heft);
  return [e * (0.5 + 0.12 * she - 0.08 * he), 0.22 + 0.05 * she, -0.13 - 0.03 * she, 0.14 * e];
}

export function avatarOwnHand(ease, heft, bears, own) {
  const e = ease * (1 - 0.5 * heft);
  return [(0.02 * own - 0.03 * bears) * e, (0.025 * bears + 0.02 * own) * e, (-0.07 * bears - 0.03 * own) * e];
}
