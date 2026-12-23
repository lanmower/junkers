import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./told.js";$run.rule=3;






export class Told {
  constructor(list, turns = []) { this.list = list; this.turns = turns; this.rows = []; this.as = []; this.n = this.from = this.came = this.old = this.since = 0; this.keeps = 1; this.due = this.seen = false; this.left = true; }
  begins() {
    
    if (this.left) { this.left = false; for (let k = 0, o = this.n; k < this.came; k++) this.swaps(k, o + k); this.n = this.old = 0; }
    this.from = this.n += this.came; this.came = 0;
  }
  swaps(i, j) { const r = this.rows[i], a = this.as[i]; this.rows[i] = this.rows[j]; this.as[i] = this.as[j]; this.rows[j] = r; this.as[j] = a; }
  ends(list = this.list, turns = this.turns) { this.due = true; this.lays(list, turns, 0, this.n); }
  ticks(list = this.list, turns = this.turns) { this.lays(list, turns, this.due ? this.from : this.n, this.n + this.came); this.due = false; }
  
  frames() { this.seen = true; }
  leaves(list = this.list, turns = this.turns, now) {
    if (this.seen || now === undefined) { this.seen = false; this.left = true; this.since = now ?? 0; if (list.length !== 0) list.length = 0; return; }
    if (this.left) return;
    if (this.since === 0) this.since = now;
    if (now - this.since < this.keeps / 2) return;
    const o = this.old, m = this.n + this.came;
    if (o > 0) { for (let k = o; k < m; k++) this.swaps(k - o, k); this.n -= o; this.from = Math.max(0, this.from - o); this.lays(list, turns, 0, this.n); }
    this.old = this.n; this.since = now;
  }
  lays(l, t, from, to) { const n = to - from; for (let k = 0; k < n; k++) { l[k] = this.rows[from + k]; t[k] = this.as[from + k]; } if (l.length !== n) l.length = n; }
  
  trim() { if (this.left && this.came === 0 && this.rows.length > 256) { this.rows.length = 0; this.as.length = 0; } }
}

;$run.rule=2;$module("physics/told.js",$m,{});
