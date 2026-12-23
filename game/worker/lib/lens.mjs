import{gpu,mainCamera}from"../../../spawn/device/worker.mjs";


export const lookOf = () => gpu.eye ?? null;

const one = new Float64Array(1);
export const lensTo = (to, at) => { const l = gpu.eye ?? null, c = mainCamera; if (l !== null) to[at] = l.fov; else to[at] = c === null ? -1 : c.camera ?? -1; };
export const lensOf = () => (lensTo(one, 0), one[0]);
export const boxOf = () => ((gpu.eye ?? null) !== null || mainCamera === null ? undefined : mainCamera.size);
