import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./walls.js";$run.rule=3;


"no things";

const FORM = 2, HOLDS = 32;

export const wallOf = (shapes, formOf, inside) => FORM | (shapes.some((s) => { if (s.carve) return false; const f = formOf(s); return inside.some((p) => f.d(p) < -0.02); }) ? HOLDS : 0);
const of = (bits) => `(c.what.z & ${(bits << 8) | 255}u) == ${FORM << 8}u`;

export const near = `(c.frontFacing || !(${of(FORM)}))`, both = `if (${of(FORM | HOLDS)}) { shows = 1.0 - (1.0 - shows) * (1.0 - shows); }`;
export const walled = `fn keep(c: VertexOutput) -> bool { return ${near}; }
`;

;$run.rule=2;$module("avatar/walls.js",$m,{});
