

export const LIES = [[[-0.311, -0.325, 0.162], [-0.179, -0.402, -0.035], [-0.092, -0.166, 0.031]], [[-0.006, 0.223, 0.149], [0.013, 0.081, 0.055], [0.036, 0.048, -0.032]]];

export function looseBend(j, c) { return j < 0.5 ? 1.5 * c : j < 1.5 ? 1.7 * c : c * (1.2 - 0.6 * c); }
export function loosePast(c) { const t = Math.min(1, Math.max(0, (c - 0.5) / 0.5)); return t * t * (3 - 2 * t); }
