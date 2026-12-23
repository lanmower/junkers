import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tree.mjs";$run.rule=3;


export const read = (n, lod = 1) => gpu.readMesh(n, null).then((got) => {
  if (got === null) return undefined;
  const { vertices, instances, ...unread } = got; for (const k in unread) unread[k]?.buffer?.transfer?.(0);
  return Promise.all(instances.map((I) => gpu.mesh(I[0], undefined, lod))).then((ns) => {
    const stood = [], models = [];
    for (let k = 0; k < ns.length; k++) {
      if (ns[k] === 0) continue;
      const c = instances[k][1];
      const model = typeof instances[k][0] === "string";
      if (model) for (let i = 0; i < c.length; i += 7) c[i + 4] = c[i + 6] = c[i + 5];
      stood.push(ns[k], c); models.push(model);
    }
    return [vertices, stood, models];
  });
});
export const tree = (n) => read(n).then((got) => got && Promise.all(got[1].map((m, k) => (k % 2 === 0 ? tree(m) : m))).then((stood) => (stood.includes(undefined) ? undefined : [got[0], ...stood])));

;$run.rule=2;$module("lib/tree.mjs",$m,{});
