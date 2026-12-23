import{me}from"../../../spawn/net/players.mjs";import{changedAt as $changedAt,groupOf,havingAt as $havingAt,module as $module,on,perPlayer,time,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./beside.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("lib/beside.mjs",19,0),$s1=$site("lib/beside.mjs",33,1),$s2=$site("lib/beside.mjs",92,2),$s3=$site("lib/beside.mjs",148,3),$s4=$site("lib/beside.mjs",170,4);



import { bodies } from "./bodies.mjs";
import { mine, whose } from "./own.mjs";
import { own } from "../physics/share.js";
import { raycast } from "../ray/ray.js";
import { feet } from "../mesh/feet.js";
import { HEARD } from "./cube.mjs";
import { seen } from "./viewer.mjs";
const FROM = [0, 0, 0, 0], TO = [0, 0, 0, 0], WAY = [0, 0, 0], DOWN = [0, -1, 0], Q = new Float64Array(7), V = new Float64Array(7);

export const tallOf = (t) => (t.size?.y > 0 ? t.size.y : 1.9), wideOf = (t) => (t.size?.x > 0 ? Math.max(t.size.x, t.size.z > 0 ? t.size.z : 0) : tallOf(t) / 3);

const body = (t) => $within("skeleton" , t) || $within("physics/body" , t) || bodies.moves?.(t) !== undefined;
const deep = (s) => (s.z > 0 ? s.z : s.x);

export const deals = () => { for (const d of $havingAt($s0, "portal/beside")) if (!d.portal.beside) return true; return false; };

const EX = [0, 0, 0];
const bars = (q) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  q.player !== me && groupOf(q) !== 0 && (body(q) || whose(q.player) === q);}finally{$run.rule=$r;$run.thing=$t}};
const boxOf = (s, by, o, k) => { const a = Math.abs(Math.cos(by)) / 2, b = Math.abs(Math.sin(by)) / 2, ds = deep(s); o[k] = a * s.x + b * ds; o[k + 1] = s.y / 2; o[k + 2] = b * s.x + a * ds; };
const overlaps = (x, y, z, hx, hy, hz, c, n, ox, oy, oz, ohx, ohy, ohz) =>
  Math.abs(oy - y) < hy + ohy && Math.abs((ox - x) * c - (oz - z) * n) < hx + ohx && Math.abs((ox - x) * n + (oz - z) * c) < hz + ohz;

function meets(q, space, x, y, z, turn, hx, hy, hz) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!bars(q) || !worldPosition(q, Q) || Q[0] !== space) return false;
  boxOf(q.size, Q[4] - turn, EX, 0);
  return overlaps(x, y, z, hx, hy, hz, Math.cos(turn), Math.sin(turn), Q[1], Q[2], Q[3], EX[0], EX[1], EX[2]);
}finally{$run.rule=$r;$run.thing=$t}}
export function taken(space, x, y, z, turn, hx, hy, hz) {const $r=$run.rule,$t=$run.thing;try{
  for (const q of $havingAt($s1, "player", "at", "size")) {let $g0=$run.rule=$runs($run.thing=q);{$run.rule=2;if (meets(q, space, x, y, z, turn, hx, hy, hz)) return true;;$run.rule=$g0;};};$run.rule=$r;$run.thing=$t;
  return false;
}finally{$run.rule=$r;$run.thing=$t}}


let floor = NaN, reach = 0, carrier = null;

export const late = [];
const passes = (t) => t.player !== undefined || t === carrier;
export function begins(space, x, y, z, down, ride = null) {
  FROM[0] = space; FROM[1] = x; FROM[2] = y; FROM[3] = z; reach = down; carrier = ride; late.length = 0;
  const under = asks(FROM, DOWN, reach);
  return (floor = under === null ? NaN : under.y);
}
export function free(dx, dz, far, wide) {
  WAY[0] = dx; WAY[2] = dz;
  const met = asks(FROM, WAY, far + wide);
  
  if (met !== null && met.distance > 0) return NaN;
  if (floor !== floor) return 0;
  TO[0] = FROM[0]; TO[1] = FROM[1] + dx * far; TO[2] = FROM[2]; TO[3] = FROM[3] + dz * far;
  const under = asks(TO, DOWN, reach);
  return under === null || under.distance === 0 ? NaN : under.y - floor;
}
function asks(from, way, far) { const met = raycast(from, way, far, passes); own.asks?.waits(late); return met; }


function lays(p, t, ox, oz, wide, up, anew) {
  p.laid = late.length === 0 && own.asks !== null ? null : { from: FROM.slice(), reach, ox, oz, wide, up, x: t.at.x, z: t.at.z, late: late.slice(), asks: own.asks, anew };
  if (p.laid !== null) looks = 0;
}

function comes(p, t) {
  const l = p.laid, a = t.at;
  if (!placed(t) || Math.abs(a.x - l.x) + Math.abs(a.z - l.z) >= t.size.x) { p.laid = null; return false; }
  if (l.asks === own.asks && !own.asks?.came(l.late)) return true;
  const far = Math.sqrt(l.ox * l.ox + l.oz * l.oz); p.laid = null;
  begins(l.from[0], l.from[1], l.from[2], l.from[3], l.reach);
  const up = far > 0 ? free(l.ox / far, l.oz / far, far, l.wide) : NaN;
  if (up !== up) l.anew(); else { if (up !== l.up) $z(a.y += $adds(up - l.up)); lays(p, t, l.ox, l.oz, l.wide, up, l.anew); }
  return p.laid !== null;
}




let OTHERS = new Float64Array(64 * 6);
const CANDS = [];
let turn = 0, high = 0, hx = 0, hy = 0, hz = 0, row = false;

function boxes(t, y) {
  const s = t.size, side = seen(V) === 2;
  row = side || s.z === 0; turn = side ? V[4] : row || t.rotation === undefined ? 0 : t.rotation.y;
  high = y + s.y / 2 - feet(t); hx = s.x / 2; hy = s.y / 2; hz = deep(s) / 2 + s.y;
}
function aside(t, p, skip) {const $r=$run.rule,$t=$run.thing;try{
  const a = t.at, space = a.space, x = a.x, y = a.y, z = a.z, anew = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;a.x = x; a.y = y; a.z = z;;$run.rule=$r; sets(t, p, skip); }finally{$run.rule=$r;$run.thing=$t}}, wide = 2 * hx, pitch = 2 * hz - 2 * hy + wide, c = Math.cos(turn), n = Math.sin(turn);
  
  let many = 0, nOthers = 0;
  for (const q of $havingAt($s2, "player", "at", "size")) {let $g1=$run.rule=$runs($run.thing=q);
    $run.rule=2;if (q.player !== me && body(q)) many++;
    if (!bars(q) || !worldPosition(q, Q) || Q[0] !== space) continue;
    if (nOthers + 6 > OTHERS.length) { const next = new Float64Array(OTHERS.length * 2); next.set(OTHERS); OTHERS = next; }
    OTHERS[nOthers] = Q[1]; OTHERS[nOthers + 1] = Q[2]; OTHERS[nOthers + 2] = Q[3];
    boxOf(q.size, Q[4] - turn, OTHERS, nOthers + 3);
    nOthers += 6;;$run.rule=$g1;
  };$run.rule=$r;$run.thing=$t;
  const rows = row ? 0 : Math.ceil(Math.sqrt(many)), most = row ? 2 * many + 2 : (rows * pitch) / wide;
  CANDS.length = 0;
  for (let j = 0; Math.abs(j) <= rows; j = j > 0 ? -j : 1 - j) {
    for (let i = j & 1; Math.abs(i) <= most; i = i > 0 ? -i : 2 - i) {
      const off = i * wide, back = j * pitch, far = Math.sqrt(off * off + back * back);
      if (far === 0) continue;
      CANDS.push({ far, dx: off * c + back * n, dz: back * c - off * n });
    }
  }
  CANDS.sort((u, v) => u.far - v.far);
  $run.rule=2;begins(space, x, high, z, 3 * hy);
  let found = 0, bx = 0, by = 0, bz = 0;
  for (let k = 0; k < CANDS.length; k++) {
    const cand = CANDS[k], dx = cand.dx, dz = cand.dz, far = cand.far, cx = x + dx, cz = z + dz;
    let hit = false;
    for (let o = 0; o < nOthers; o += 6) if (overlaps(cx, high, cz, hx, hy, hz, c, n, OTHERS[o], OTHERS[o + 1], OTHERS[o + 2], OTHERS[o + 3], OTHERS[o + 4], OTHERS[o + 5])) { hit = true; break; }
    if (hit) continue;
    const up = free(dx / far, dz / far, far, hx);
    if (up === up) {
      bx = dx; by = up; bz = dz;
      if (found++ === skip) {
        a.x = x + bx; a.y = y + by; a.z = z + bz;
        return lays(p, t, bx, bz, hx, by, anew);
      }
    }
  }
  return lays(p, t, 0, 0, hx, 0, anew);
}finally{$run.rule=$r;$run.thing=$t}}

function sets(t, p, skip) {const $r=$run.rule,$t=$run.thing;try{
  const a = t.at, x = a.x, z = a.z;
  boxes(t, a.y); $run.rule=2;if (taken(a.space, a.x, high, a.z, turn, hx, hy, hz) && !deals()) aside(t, p, skip);;$run.rule=$r;
  p.x = a.x; p.z = a.z;
  if (p.x !== x || p.z !== z) again(p);
}finally{$run.rule=$r;$run.thing=$t}}




const came = new Map(), SURE = 2;
let due = 0, ticked = false, looks = Infinity;
const placed = (t) => t.at !== undefined && t.size !== undefined && t.at.parent === null && t.at.space !== 0;
const again = (p) => { p.sure = time.now + SURE; if (p.sure < looks) looks = p.sure; };

const within = (q, t) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  meets(q, t.at.space, t.at.x, high, t.at.z, turn, hx, hy, hz - 2 * hy);}finally{$run.rule=$r;$run.thing=$t}};
on("tick", () => { ticked = true; for (const t of came.keys()) if (t.player === undefined) came.delete(t); });
$run.rule=2;on("flush", () => {const $r=$run.rule,$t=$run.thing;try{
  if (!me) return;
  $run.rule=2;for (const t of $changedAt($s3, "player", "size")) {$run.thing=t;
    if (!body(t)) continue;
    if (t.player === me) { if (!came.has(t) && (perPlayer(t) || t === mine())) { came.set(t, { x: NaN, z: NaN, sure: Infinity, laid: null, went: false }); due = 2; } }
    else if (t.at !== undefined) for (const [b, p] of came) if (placed(b)) { boxes(b, b.at.y); if (within(t, b)) again(p); }
  };$run.thing=$t;
  if (due > 0) {
    let told = true;
    for (const [t, p] of came) {
      if (!placed(t)) continue;
      const a = t.at;
      sets(t, p, 0); again(p); if (!HEARD.at(t, a.x, a.y, a.z)) told = false;
    }
    if (ticked && (told || due > 1)) due--;
  } else if (time.now >= looks) {
    looks = Infinity;
    for (const [t, p] of came) {
      if (p.laid !== null && comes(p, t)) looks = 0;
      if (time.now < p.sure) { if (p.sure < looks) looks = p.sure; continue; }
      p.sure = Infinity;
      if (!placed(t) || !(Math.abs(t.at.x - p.x) + Math.abs(t.at.z - p.z) < t.size.x)) continue;
      
      
      boxes(t, t.at.y); let late = 0, all = 0; for (const q of $havingAt($s4, "player", "at", "size")) {$run.thing=q;if (body(q) && within(q, t)) { all++; if (q.player < me) late++; };};$run.thing=$t;
      if (p.went ? all > 0 : late > 0) { sets(t, p, p.went ? late : late - 1); p.went = true; }
    }
  }
  ticked = false; if (due === 0 && looks === Infinity) return "rest";;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}, "lib/beside.mjs");;$run.rule=3;

;$run.rule=2;$module("lib/beside.mjs",$m,{});
