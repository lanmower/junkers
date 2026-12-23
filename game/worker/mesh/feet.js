import{parts}from"../../../spawn/device/worker.mjs";

export function feet(t) {
  if (t.size === undefined) return 0;
  const ps = parts(t);
  for (let k = 0; k < ps.length; k++) if (ps[k].model !== undefined) return 0;
  return t.size.y / 2;
}
