import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cuts.mjs";$run.rule=3;

export function cuts(css, said, nest) {
  const n = css.length; let from = 0, deep = 0, q = 0;
  for (let i = 0; i <= n; i++) {
    const c = i < n ? css.charCodeAt(i) : 0;
    if (q !== 0) { if (c === q) q = 0; else if (c === 92) i++; continue; }
    
    if (c > 47 && c < 123 && c !== 59) continue;
    if (c === 34 || c === 39) { q = c; continue; }
    if (c === 47 && css.charCodeAt(i + 1) === 42) { const e = css.indexOf("*/", i + 2); i = (e < 0 ? n : e + 2) - 1; continue; }
    if (c === 40) deep++; else if (c === 41) deep--;
    if (deep > 0) continue;
    if (c === 123) {
      let d = 1, e = i + 1; for (; e < n && d > 0; e++) { const k = css.charCodeAt(e); if (k === 123) d++; else if (k === 125) d--; }
      if (nest(from, i, d === 0 ? e - 1 : e, e)) return true; i = e - 1; from = e; continue;
    }
    if (i === n || c === 59) { if (said(from, i)) return true; from = i + 1; }
  }
  return false;
}

;$run.rule=2;$module("boxes/cuts.mjs",$m,{});
