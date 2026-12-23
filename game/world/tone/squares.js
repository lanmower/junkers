import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./squares.js";$run.rule=3;

export const listed = ["rises_"];
export const shader = `
fn rises_(uv: vec2f, n: vec2f) -> vec2f {
  let count = squaresHigh_();
  if (count <= 0.0) { if (camera.dense <= 0.0) { return sharp(uv, n); } return uv; }
  if (camera.dense < 0.0) { return sharp(uv, n); }
  let display = mainCamera.display; let l = squaresLaid_(display, count);
  let mid = squareOf_(uv, display, l).zw;
  return (floor(clamp(mid, vec2f(0.0), vec2f(0.99999)) * n) + 0.5) / n;
}
`;

;$run.rule=2;$module("tone/squares.js",$m,{});
