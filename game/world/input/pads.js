import{pad}from"../../../spawn/device/device.mjs";import{me}from"../../../spawn/net/players.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pads.js";$run.rule=3;

export function pads(V, spin, OWN, first, parts) {
  
  const AXES = new Float64Array(17), SAME = new Uint8Array(5);
  const padly = (k) => (k < first ? 0 : 2 + (((k - first) / parts) | 0)), whole = (k) => k >= first && (k - first) % parts === 0;
  const anyKey = (held, is) => is(held & 255) || is((held >>> 8) & 255) || is((held >>> 16) & 255) || is(held >>> 24), apart = (held) => anyKey(held, padly);
  let run = -1, runs = null, ran = 0, at = 0;
  return {
    apart,
    
    polls(aims, n) {
      let moved = 0;
      for (let k = 5; k < 17; k++) if (pad.axes[k] !== AXES[k]) { AXES[k] = pad.axes[k]; moved |= 1; }
      for (let i = 0; i < n; i++) { const p = apart(aims[i]); if (p !== 0 && (AXES[4 * p - 1] !== 0 || AXES[4 * p] !== 0)) moved |= 4; }
      return moved;
    },
    
    stick(index, name, l, r, d, w) {
      if (index === run && name === runs && l === ran) return at;
      run = index; runs = name; ran = l; if (index === 0) SAME.fill(0);
      const p = apart(l) || apart(r) || apart(d) || apart(w), nth = p !== 0 && !anyKey(l, whole) ? 2 : SAME[p]++;
      return (at = nth > 1 ? -1 : (p === 0 ? 0 : 4 * p - 3) + 2 * nth);
    },
    
    turns(own, mine) {const $r=$run.rule,$t=$run.thing;try{
      $run.rule=2;const p = apart(own), x = +pad.axes[4 * p - 1], y = +pad.axes[4 * p], by = spin(Math.sqrt(x * x + y * y)) * (mine ? me.lookSensitivity : 1);
      V[OWN] = x * by; V[OWN + 1] = y * (mine && me.invertY ? -by : by);;$run.rule=$r;
    }finally{$run.rule=$r;$run.thing=$t}},
  };
}

;$run.rule=2;$module("input/pads.js",$m,{});
