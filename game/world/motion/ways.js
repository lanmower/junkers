import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ways.js";$run.rule=3;





export const BONE = (nth) => `let r = first + motionHead + ${nth} * 2u; let T = skeletons[r]; let A = skeletons[r + 1u];`;

export const walk = (name, is, ways, made, said, rows = said || BONE, rest = "motionRested") => `${said ? "" : `struct ${is} { ${made > 0 ? "at: vec3f, " : ""}${ways.map(([way]) => `${way}: vec3f`).join(", ")} }`}
fn ${name}(${made > 0 ? "at: vec3f, " : ""}${ways.map(([way]) => `${way}: vec3f`).join(", ")}, bones: vec4u, weights: vec4f, k: Thing) -> ${is} {
  let first = u32(motion_body_first(k)); let h = skeletons[first];${made > 0 ? " let own = motionSize(k);\n  // (a body MADE: its mesh, in the measure of its height as a person's is)" : ""}
  if (!motionShown(k, first, h)) { return ${is}(${made > 0 ? `select(vec3f(0.0), own.y * at / own, first == 0u && motion_body_seat(k) == ${made}.0), ` : ""}${ways.map(([way]) => way).join(", ")}); }
  ${made > 0 ? "let v = " + rest + "(at, own, motion_body_tall(k) > 0.5, k); var p = vec3f(0.0); var all = 0.0; " : ""}${ways.map(([, sum]) => `var ${sum} = vec3f(0.0);`).join(" ")}
  ${Array.from("xyzw", (j, nth) => `if (weights.${j} > 0.0) {
    let j = ${nth}u; let w = weights.${j};
    ${rows("bones." + j)} let s = dot(A, A); let q = A * inverseSqrt(s);
    ${made > 0 ? "all += w; p += w * (T.xyz + T.w * motionTurns(q, vec3f(v.x, v.y * s, v.z))); " : ""}${ways.map(([way, sum]) => `${sum} += w * motionTurns(q, ${way});`).join(" ")}
  }`).join("\n  ")}
  return ${is}(${made > 0 ? "p / (own * max(all, 1.0e-6)), " : ""}${ways.map(([, sum]) => sum).join(", ")});
}`;
export const listed = ["MotionWays", "motionWays"];
export const turns = (said) => walk("motionWays", "MotionWays", [["x", "a"], ["y", "b"], ["z", "c"]], 0, said);
export const shader = turns();

;$run.rule=2;$module("motion/ways.js",$m,{});
