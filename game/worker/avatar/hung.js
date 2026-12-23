

export const EACH = [-0.28, -0.22, 0.08, 0.32], HUNG = [0.28, 0.16, 0.23];
export function fallen(g, e) { return g * (1 + e * (1 - g)); }

export const RESTS = [0.28, 0.22, 0.3, 0.36, 0.42, 0];
export const restsOf = (e, own = [0, 0, 0, 0]) => [HUNG[0] + own[0], ...EACH.map((x, i) => fallen(HUNG[i ? 2 : 1] + own[[1, 2, 2, 3][i]], x)), 0].map((x, i) => RESTS[i] + (x - RESTS[i]) * e);
