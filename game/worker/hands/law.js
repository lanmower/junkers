

export const HAND_END = 2 / 3, HAND_EARLY = 0.6, HAND_SIDE = 0.2;

export function handEnd(a, b, middle, fist) { const u = Math.min(1, Math.max(0, (a - HAND_EARLY) / (1 - HAND_EARLY))), s = u * u * (3 - 2 * u); return b * (HAND_END * middle + (fist - HAND_END * middle) * s); }

export function handAside(a, open, shut) { const u = Math.min(1, Math.max(0, (a - HAND_SIDE) / (1 - HAND_SIDE))); return open + (shut - open) * u * u * (3 - 2 * u); }

export const HAND_EASE = 0.25, HAND_WIDE = 0.6;
export function handRoad(x) { const a = Math.min(1, Math.max(0, x / HAND_EASE)), b = Math.min(1, Math.max(0, (x - HAND_EASE) / (HAND_WIDE - HAND_EASE))), c = Math.min(1, Math.max(0, (x - HAND_WIDE) / (1 - HAND_WIDE))); return [1 - a, a - b, b - c, c]; }
