


export const BENDS = [-0.1, 0.05, -0.15], BESIDE = [[-0.083, 0.099, 0.314], [-0.128, -0.144, 0.1], [-0.073, 0.022, 0.237], [-0.148, 0.066, 0.293], [-0.155, -0.315, -0.022], [0.031, 0.275, 0.293]];


export function avatarLolls(own, bears, she, he) {
  const a = 6.2832 * own + 2.5 * bears, all = 0.02 + 0.05 * Math.sin(2 * a) + 0.02 * he - 0.02 * she;
  return [0.015 + 0.015 * Math.cos(3 * a), 0.5 * all - 0.03 + 0.04 * Math.sin(3 * a + 1), all, all + 0.02 + 0.04 * Math.sin(5 * a + 2)];
}
