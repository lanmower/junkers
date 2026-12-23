import{gpu,mainCamera}from"../../../spawn/draw/gpu.mjs";import{me}from"../../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,on,time}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./sprites.js";$run.rule=3;const $s0=$site("avatar/sprites.js",12,0);


import { PLACE, AWAY, SEEN, SLOTS, ACROSS, DOWN, SIDE, RES, CELLS, TRUNK, ARM, HAND, FOOT_, HANGS_, LOCKS, HAT, HELD, SIGN, FACE, STRAIGHT } from "./figure.js";
import { SKIN, HAIR, GLOW, NODARK, NOLIGHT, NODEEP, listed as inks } from "./inks.js";
import { PACE, STIRS } from "./held.js";
import { asks } from "./sees.js";
import { firstMade } from "./firsts.js";
import { BI, FI as F, FACE_BIT as FB, MAW, pack8, read } from "./person.js";
import { headOf } from "./figure.js";
void inks;
export const figures = $havingAt($s0, "avatar/figure");
const W = ACROSS * SIDE * RES, H = DOWN * SIDE * RES;

const SAYS = 64, FRESH = 32768, seated = new Uint32Array(SLOTS); let room = 16, due = 0, made = false;
export const textures = { figureTone: { format: "rgba8unorm", size: [W, H] }, figureForm: { format: "rgba8unorm", size: [W, H] }, figureDeep: { format: "depth32float", size: [W, H] } };
const portraitViews=new Float32Array(SLOTS*4);
export const buffers = { portraitViews, figureSeats: seated, figureWas: () => 8 * CELLS * SLOTS, figureIs: () => 8 * CELLS * SLOTS, figureSays: () => 4 * SAYS * SLOTS, figureSquares: () => 4 * CELLS * room, portraitRelief: () => 4 * ((CELLS + 4) * room + CELLS*40*Math.min(room,16)) };
const cells = () => due * CELLS;
export const passes = [
  { label: "people drawn", shader: "figureSaid", target: ["figureTone", "figureForm", "figureDeep"], camera: figureView, times: () => +(due > 0) },
  { label: "people in squares", shader: "figureMost", count: cells },
  { label: "people tidied", shader: "figureTidy", count: cells },
  { label: "people asked again", shader: "figureAsks", count: () => due },
  { label: "people inked", shader: "figureInks", count: cells },
];

export function figureView(view, out) {
  const n = due || 1, across = Math.min(n, ACROSS) * SIDE, down = Math.ceil(n / ACROSS) * SIDE;
  out.at.space = PLACE; out.at.x = across / 128; out.at.y = (DOWN * SIDE - down / 2) / 64; out.at.z = 2;
  out.rotation.x = 0; out.rotation.y = 0; out.rotation.z = 0; out.fov = -1;
  out.size.x = across / 64; out.size.y = down / 64; out.size.z = 8; out.resolution.x = across * RES; out.resolution.y = down * RES;
}

export const of = new Map(), seats = [], owed = new Set();
const drawn = [];

export function figured(key, thing, prop, whose = null) {
  let seat = seats.indexOf(null); if (seat < 0) seat = seats.length; if (seat >= room) { room *= 2; for (const f of of.values()) again(f); }
  const f = { key, thing, prop, whose, still: whose === null, seat, slot: AWAY, drew: -1, seen: whose === null, next: -1, own: false, mark: 0, came: whose === null ? 0 : -1 }; seats[seat] = f; of.set(key, f); prop(thing).seat = seat; again(f);
  
  if (whose !== null) unasked.add(f);
  return f;
}

const firsts = new Map(), unasked = new Set(), onWay = new Set(), asksFirst = (f) => { unasked.delete(f); onWay.add(f); const home = () => { onWay.delete(f); f.came = f.mark; again(f); nexts(); }; if (!firstMade(firsts, f.thing, "avatar/figure", home)) home(); };
const nexts = () => { for (const f of unasked) { if (onWay.size > 0) return; asksFirst(f); } };

export function unfigured(key) { const f = of.get(key); if (f === undefined) return null; of.delete(key); owed.delete(f); firsts.delete(f.thing); unasked.delete(f); onWay.delete(f); seats[f.seat] = null; while (seats.at(-1) === null) seats.pop(); while (room > 16 && seats.length * 4 <= room) room /= 2; lays(f, AWAY); return f; }

export const owes = (f) => { if (f.seen) owed.add(f); };

export function again(f) { f.next = -1; owes(f); }





const lays = (f, slot) => {
  const at = f.thing.at; if (at === undefined) return; if (slot === AWAY) { if (f.slot !== AWAY) { f.slot = AWAY; const is = f.prop(f.thing); if (is !== undefined) is.slot = AWAY; at.y = -100; } return; }
  if (at.space !== PLACE) at.space = PLACE; if(at.z!==0)at.z=0; const x = ((slot % ACROSS) + 0.5) * (SIDE / 64), y = (DOWN - Math.floor(slot / ACROSS) - 0.5) * (SIDE / 64);
  if (f.slot === slot && drawn[slot]===f && f.prop(f.thing).slot===slot) { if (at.x !== x || at.y !== y) { at.x = x; at.y = y; f.own = false; } return; }
  const was = drawn[slot]; f.slot = f.prop(f.thing).slot = slot; if (was!==f && was?.slot === slot) lays(was, AWAY); drawn[slot] = f; if (at.x !== x) at.x = x; at.y = y;
};

const list = [], sooner = (a, b) => a.drew - b.drew || a.seat - b.seat;



function lockCell(v,prev){return Math.abs(v-prev)<.63?prev:Math.round(v)}
function requestViews(clock){const $r=$run.rule,$t=$run.thing;try{
 const camera=mainCamera,c=camera?.at
 if(!c)return
 $run.rule=2;for(const f of of.values()){
  if(f.still)continue
  const t=f.key,p=t.at
  const g=f.thing?.['avatar/figure']
  if(!g||!t.avatar)continue
  if(g.of!==t)g.of=t
  if(g.seat!==f.seat)g.seat=f.seat
  if(!p||p.space!==c.space||p.parent!==null){f.viewSpace=0;continue}
  const dx=-(t.cameraX??(c.x-p.x)),dz=-(t.cameraZ??(c.z-p.z)),dy=-(t.cameraY??(c.y-p.y)),h=Math.hypot(dx,dz)
  
  
  if(t.player===me&&!t.walk?.hiddenCab&&camera.eye?.onFoot){
   const tick=Math.floor(clock*PACE),a=t.rotation?.y??0
   const q=-2.26-a
   const cell=lockCell(24*Math.sin(q)/(Math.abs(Math.sin(q))+Math.abs(Math.cos(q))),f.sunCell)
   const z=(Math.cos(q)<0?1:-1)*(24-Math.abs(cell))
   const key=cell*50+z,norm=1/Math.hypot(cell,z)
   const sight=f.lockedSight||(f.lockedSight=new Float32Array(4))
   sight[0]=-cell*norm;sight[1]=0;sight[2]=z*norm;sight[3]=1
   f.sunCell=cell
   if(f.viewSpace!==-1||f.shadowYaw!==key||!f.own||(t.poseUntil>=Math.floor(time.now*PACE)&&tick!==f.poseBeat)){
    f.viewSpace=-1;f.shadowYaw=key;f.poseBeat=tick;f.seen=true;again(f)
   }
   continue
  }
  const angle=t.cameraYaw??t.rotation?.y??0,sa=Math.sin(angle),ca=Math.cos(angle)
  const x=ca*dx-sa*dz,z=sa*dx+ca*dz,inv=24/(Math.abs(x)+Math.abs(dy)+Math.abs(z))
  const u=lockCell(dy>=0?x*inv:(x<0?-1:1)*(24-Math.abs(z)*inv),f.octU)
  const v=lockCell(dy>=0?z*inv:(z<0?-1:1)*(24-Math.abs(x)*inv),f.octV)
  const y=24-Math.abs(u)-Math.abs(v)
  const ax=y<0?Math.sign(u)*(24-Math.abs(v)):u,az=y<0?Math.sign(v)*(24-Math.abs(u)):v
  f.octU=u;f.octV=v
  const key=(ax+24)*2401+(y+24)*49+az+24
  
  
  const moving=t.motion?.move
  const beat=Math.floor(clock*PACE)
  if(moving&&(moving.airborne||moving.x*moving.x+moving.z*moving.z>.001))f.activeThrough=clock+.45
  const animate=(f.activeThrough>=clock||t.poseUntil>=Math.floor(time.now*PACE))&&beat!==f.poseBeat
  const exposed=t.player!==me||h>.95
  if(f.viewSpace===p.space&&f.octKey===key&&!animate&&clock-f.drew<(exposed?.32:1)&&f.own&&t['avatar/seat']===f.seat+1)continue
  f.poseBeat=beat
  f.viewSpace=p.space;f.octKey=key
  const sight=f.lockedSight||(f.lockedSight=new Float32Array(4)),norm=1/Math.hypot(ax,y,az)
  sight[0]=ax*norm;sight[1]=y*norm;sight[2]=az*norm;sight[3]=1
  if(f.seen||t.player===me||dx*dx+dy*dy+dz*dz<144){f.next=-1;f.seen=true;owed.add(f)}

 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
let lastDrawing=-1


export function flushPortraits(now){const $r=$run.rule,$t=$run.thing;try{
 if(!made)return
 
 
 if(lastDrawing===now && due>0)return
 $run.rule=2;requestViews(now);$run.rule=$r;
 if(owed.size){lastDrawing=-1;$run.rule=2;drawing(now);$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}}
export function drawing(clock) {const $r=$run.rule,$t=$run.thing;try{
  if(lastDrawing===clock)return due>0
  lastDrawing=clock
  
  
  if(seats.length>of.size){
    for(const old of seats){
      if(!old||of.get(old.key)===old)continue
      owed.delete(old);firsts.delete(old.thing);unasked.delete(old);onWay.delete(old)
      lays(old,AWAY);seats[old.seat]=null
      if(!old.still&&old.thing?.['avatar/figure']&&of.get(old.key)?.thing!==old.thing)destroy(old.thing)
    }
    while(seats.length&&seats.at(-1)===null)seats.pop()
  }
  $run.rule=2;requestViews(clock)
  
  if (due > 0) {
    for (const f of drawn) {
      if(of.get(f.key)!==f)continue
      if(!made){again(f);continue}
      f.own=true
      
      
      if(!f.still&&f.key['avatar/art']!==undefined&&f.drawn&&f.completedMark===f.mark&&f.key['avatar/seat']!==f.seat+1){
        f.key['avatar/seat']=f.seat+1
      }
    }
    due=0;asks.many=0
  };$run.rule=$r;
  if (owed.size === 0) { nexts(); return false; }
  list.length = 0; for (const f of owed) if (clock > f.next) list.push(f); list.sort(sooner);
  $run.rule=2;for (let i = 0; i < list.length && due < SLOTS; i++) {
    const f = list[i]; if(of.get(f.key)!==f){owed.delete(f);continue} if ((f.own && firsts.has(f.thing) && f.key.player!==me && clock-f.drew<.5) || (!f.still && !f.whose.stands(f))) continue;
    if (unasked.has(f)) asksFirst(f);
    
    
    
    if(!f.still && f.drawn && f.skinSource!==f.drawn){
      const tones=headOf(read(f.drawn)), fields=f.prop(f.thing);
      for(const name in tones) if(fields[name]!==tones[name]) fields[name]=tones[name];
      f.skinSource=f.drawn;
    }
    
    
    const j=due*4;
    portraitViews[j+3]=0;
    if(!f.still && f.lockedSight && (f.viewSpace===-1||f.viewSpace===f.key.at?.space)){
      portraitViews.set(f.lockedSight,j);
    }
    f.completedMark=f.mark
    lays(f, due); seated[due++] = f.seat + (f.own ? 0 : FRESH) + (f.still ? 0 : f.whose.code(f) * 65536); f.drew = clock; f.next = f.still ? clock + 1 / PACE - 0.004 : clock; owed.delete(f);
  }
  if (due > 0) { while (drawn.length > due) { const f = drawn.pop(); if (f.slot === drawn.length) lays(f, AWAY); } gpu.writeBuffer(portraitViews,0,due*4); gpu.writeBuffer(seated, 0, due); asks.many = seats.length; made = passes.every((p) => p.ran); };$run.rule=$r;
  nexts();
  return due > 0;
}finally{$run.rule=$r;$run.thing=$t}}

on("meshed", (mesh, t) => { const f = of.get(t?.["avatar/figure"]?.of ?? t); if (f !== undefined && f.thing === t) { f.came = f.mark; again(f); } });


export const waits = (f) => f.came !== f.mark || (f.next < 0 && owed.has(f));
$run.rule=2;canvas.pending(() => { let n = +(due > 0 && !made); for (const f of of.values()) if (!f.still && f.seen && waits(f)) n++; return n; });;$run.rule=3;
on("end", () => { for (const f of of.values()) firsts.delete(f.thing); of.clear(); owed.clear(); unasked.clear(); onWay.clear(); });
export const listed = ["figureSquares", "figureSaying", "figureTold", "figureCellAt", "figureHeadOf"];

export const heads = (name, things, prop, stand, skin, face) => `
fn ${name}(i: u32) {
  if (i >= ${things}_count()) { return; } let k = ${things}_k(i); let slot = u32(${prop}_slot(k) + 0.5); if (slot >= ${SLOTS}u) { return; }
  ${prop==='avatar_figure'?'if((figureSeats[slot]&32767u)!=u32(avatar_figure_seat(k)+.5)){return;}':''}
  let o = ${prop}_of(k); let s = ${stand}; let hs = ${face}, ${F.headS}); let mid = vec3f(${face}, ${F.headX}), ${face}, ${F.headY}), ${face}, ${F.headZ})); let long = ${prop}_along(k);
  // (a place of the standard head, from its middle, as it is drawn: in squares, from their floor's middle, up; z to the eye)
  var at: array<vec3f, 3>; var local = array<vec3f, 3>(vec3f(0.0, ${face}, ${F.eyeY}), 0.1), vec3f(0.0, -0.094 * long, 0.05), vec3f(0.0, 0.1 * long, 0.05)); var way = vec3f(0.0);
  for (var e = 0u; e < 3u; e++) { let r = mid + local[e] * hs; let q = ${skin}(vec3f(-r.x, r.y, -r.z) / avatarTall - vec3f(0.0, 0.5, 0.0), vec3f(0.0, 0.0, -1.0), vec4u(${BI.head}u, 0u, 0u, 0u), vec4f(1.0, 0.0, 0.0, 0.0), ${skin === "motionSkin" ? "o" : "k"}); let p = q.at * s.size + vec3f(0.0, 0.5 * s.size.y, 0.0); at[e] = vec3f(dot(p, s.across), dot(p, s.upward), -dot(p, s.to)) / s.wide; way = q.normal; }
  // (of their face's numbers: its bits, how thick a brow is, how wide a mouth, how open, what is inside it, how painted)
  let face = array<f32, 6>(${face}, ${F.bits}), ${face}, ${F.browThick}), ${face}, ${F.mouthWide}), ${face}, ${F.open}), ${face}, ${F.inside}), ${face}, ${F.lips}));
  figureHeadOf(slot, s.low, at, normalize(vec3f(dot(way, s.across), dot(way, s.upward), -dot(way, s.to))), 2.0 * 0.094 * ${prop}_across(k) * hs * s.tall / avatarTall, face, u32(${prop}_rim(k) + 0.5), u32(${prop}_lens(k) + 0.5), u32(${prop}_kinds(k) + 0.5), array<f32, ${TONES.length}>(${TONES.map((n) => `f32(${prop}_${n}(k))`).join(", ")}));
}
`;

const TONES = ["dark", "iris", "white", "lid", "brow", "lip", "half", "under", "deep", "own", "beard", "lipSmall", "halfSmall"];

const S = Object.fromEntries(["kind", "to", "eye", "first", "w", "ew", "gap", "left", "right", "turns", "mouth", "far", "edge", "noseX", "noseY", "dropX", "dropY", "hx", "bits", "dark", "iris", "white", "lid", "brow", "lip", "half", "under", "deep", "own", "beard", "rim", "lens", "maw", "making"].map((n, i) => [n, i]));
export const shader = `
var<storage, read> figureSeats: array<u32>;
var<storage, read> figureSights: array<vec4f>;
var<storage, read_write> figureStirs: array<atomic<u32>>;
var<storage, read_write> figureWake: array<u32>;
// (a drawing of another making than the one that is asked for, or in which nothing is yet, is owed another)
fn figureAsks(slot: u32) { let w = figureSeats[slot]; let making = w >> 16u; if (making != 0u && u32(figureTold(slot, ${S.making}u) + 0.5) != making) { atomicStore(&figureStirs[1u + atomicAdd(&figureStirs[0], 1u) % ${STIRS}u], 0x80000000u | (w & ${FRESH - 1}u)); figureWake[0] = 1u; } }
var<storage, read_write> figureWas: array<u32>;
var<storage, read_write> figureIs: array<u32>;
var<storage, read_write> figureSays: array<f32>;
var<storage, read_write> figureSquares: array<u32>;
fn figureByte(v: f32) -> u32 { return u32(v * 255.0 + 0.5); }
// A SQUARE IS WHAT MOST OF IT SHOWS (and half of it is enough to know: none of the rest is more)
fn figureMost(i: u32) {
  let slot = i / ${CELLS}u; let s = i % ${CELLS}u; let from = vec2i(vec2u((slot % ${ACROSS}u) * ${SIDE}u + s % ${SIDE}u, (slot / ${ACROSS}u) * ${SIDE}u + s / ${SIDE}u) * ${RES}u);
  // One point per cell, no coverage voting. The identity mark is not art.
  let isMark=s==${SIDE * (SIDE - 1)}u;
  let point=from+vec2i(${Math.floor(RES/2)});
  var tone=pack4x8unorm(textureLoad(figureTone,point,0));
  var pick=point;
  if(!isMark && tone>>24u==0u){
    for(var n=0u;n<16u;n++){
      let pt=from+vec2i(vec2u(n%4u,n/4u));let test=pack4x8unorm(textureLoad(figureTone,pt,0));
      if(test>>24u!=0u){tone=test;pick=pt;break;}
    }
  }
  if(isMark){
    var mark=0u;
    for(var n=0u;n<${RES*RES}u;n++){
      let id=pack4x8unorm(textureLoad(figureTone,from+vec2i(vec2u(n%${RES}u,n/${RES}u)),0));
      if(id>>24u!=0u){mark=(id&127u)+128u*((id>>8u)&255u)+1u;break;}
    }
    figureHold(slot,${S.making}u,f32(mark));
  }
  let filled=!isMark && tone>>24u!=0u;
  figureWas[2u*i]=select(0u,tone,filled);
  figureWas[2u*i+1u]=select(0u,pack4x8unorm(textureLoad(figureForm,pick,0)),filled);
}
fn figureWasAt(slot: u32, x: i32, y: i32) -> vec2u { if (x < 0 || y < 0 || x >= ${SIDE} || y >= ${SIDE}) { return vec2u(0u); } let i = 2u * (slot * ${CELLS}u + u32(y * ${SIDE} + x)); return vec2u(figureWas[i], figureWas[i + 1u]); }
fn figureCellAt(slot: u32, x: i32, y: i32) -> vec2u { if (x < 0 || y < 0 || x >= ${SIDE} || y >= ${SIDE}) { return vec2u(0u); } let i = 2u * (slot * ${CELLS}u + u32(y * ${SIDE} + x)); return vec2u(figureIs[i], figureIs[i + 1u]); }
fn figureLike(a: vec2u, b: vec2u) -> bool { return a.x == b.x && ((a.y ^ b.y) & 0xf00000u) == 0u; }
// (no square stands alone, and none is missing alone)
fn figureTidy(i: u32) {
  let slot = i / ${CELLS}u; let s = i % ${CELLS}u; let x = i32(s % ${SIDE}u); let y = i32(s / ${SIDE}u); var me = figureWasAt(slot, x, y);
  // Preserve isolated pixels and the original captured normals.
  figureIs[2u * i] = me.x; figureIs[2u * i + 1u] = me.y;
}
fn figureHold(slot: u32, n: u32, v: f32) { figureSays[slot * ${SAYS}u + n] = v; }
fn figureTold(slot: u32, n: u32) -> f32 { return figureSays[slot * ${SAYS}u + n]; }
fn figureSaying(slot: u32, n: u32) -> i32 { return i32(round(figureSays[slot * ${SAYS}u + n])); }
// A FACE IS A FEW DRAWN PIECES laid where the head's own places fall. figureHeadOf: how this one is laid. at: between the eyes, the chin, the crown; way: the way it faces; hw: how many squares across it is, as from before
fn figureFaceAt(slot: u32, x: i32, y: i32) -> bool { let c = figureCellAt(slot, x, y).x; return c != 0u && ((c >> 24u) & ${FACE | 3}u) == ${FACE | SKIN}u; }
fn figureFaced(slot: u32, x: i32, y: i32) -> bool { let c = figureCellAt(slot, x, y).x; return c != 0u && ((c >> 24u) & ${FACE}u) != 0u; }
// (a brow is drawn where hair leaves more of a face than it)
fn figureBare(slot: u32, x: i32, y: i32) -> bool { return figureFaceAt(slot, x, y + 1) && (figureFaceAt(slot, x - 1, y) || figureFaceAt(slot, x + 1, y)); }
fn figureSpan(slot: u32, x: i32, y: i32) -> vec3i {
  var at = x; var ok = false; for (var d = 0; d < 5; d++) { let e = x + select(-((d + 1) / 2), d / 2, d % 2 == 0); if (figureFaceAt(slot, e, y)) { at = e; ok = true; break; } } if (!ok) { return vec3i(0); }
  var lo = at; var hi = at; for (var n = 0; n < 24 && figureFaceAt(slot, lo - 1, y); n++) { lo--; } for (var n = 0; n < 24 && figureFaceAt(slot, hi + 1, y); n++) { hi++; } return vec3i(lo, hi, 1);
}
fn figureEyes(w: i32) -> vec2i { if (w <= 4) { return vec2i(1, max(w - 2, 1)); } if (w == 5) { return vec2i(1, 1); } if (w == 6) { return vec2i(1, 2); } if (w <= 9) { return vec2i(2, w - 6); } if (w <= 11) { return vec2i(3, w - 8); } if (w <= 13) { return vec2i(3, w - 9); } return vec2i(i32(round(f32(w) * 0.24)), i32(round(f32(w) * 0.28))); }
fn figureWord(t: vec3f) -> f32 { let b = vec3u(clamp(t, vec3f(0.0), vec3f(1.0)) * 255.0 + 0.5); return f32(b.x | (b.y << 8u) | (b.z << 16u)); }
fn figureHeadOf(slot: u32, low: f32, at: array<vec3f, 3>, way: vec3f, hw: f32, face: array<f32, 6>, rim: u32, lens: u32, kinds: u32, tone: array<f32, ${TONES.length}>) {
  for (var n = 0u; n < ${S.making}u; n++) { figureHold(slot, n, 0.0); }
  // (as they are drawn: across from the drawing's left, down from its top)
  let mid = vec2f(at[0].x + ${SIDE / 2}.0, ${SIDE}.0 + low - at[0].y); let chin = ${SIDE}.0 + low - at[1].y; let top = ${SIDE}.0 + low - at[2].y; let fh = chin - top; let bits = u32(face[0] + 0.5); figureHold(slot, ${S.hx}u, round(mid.x));
  // Even rear and profile captures must refresh the skin word before
  // skipping the eyes, so a seat never borrows the previous head's tone.
  figureHold(slot,${S.own}u,tone[9]);
  if ((bits & ${FB.face}u) == 0u || way.z < -0.2) { return; }
  let yaw = atan2(way.x, way.z); let side = abs(yaw) > 1.0; let to = select(-1, 1, yaw > 0.0); let e = i32(floor(mid.y)); let small = fh < 7.2;
  let span = figureSpan(slot, i32(floor(mid.x)), e); if (span.z == 0) { return; }
  // (a lash: a dark lid, and a square past the eye's outer corner)
  let lash = (kinds & 1u) != 0u && (kinds & 128u) == 0u;
  // (ITS TONES ARE OF WHO IS DRAWN, and of no drawing: laid as they are said. Each drawing worked them out here, fifteen ways back to a screen's tone in one text, and a first face waited for a compiler to lay them all)
  ${TONES.slice(0, 11).map((n, i) => `figureHold(slot, ${S[n]}u, tone[${i}]);`).join(" ")} if (fh < 6.5) { figureHold(slot, ${S.lip}u, tone[11]); figureHold(slot, ${S.half}u, tone[12]); }
  figureHold(slot, ${S.maw}u, select(face[4], ${pack8(MAW)}.0, face[4] < 0.0)); figureHold(slot, ${S.rim}u, f32(rim)); figureHold(slot, ${S.lens}u, f32(lens)); figureHold(slot, ${S.to}u, f32(to)); figureHold(slot, ${S.eye}u, f32(e)); figureHold(slot, ${S.bits}u, f32((kinds & 2u) | select(0u, 1u, lash) | ((kinds & 28u) << 3u) | select(0u, 4u, face[2] > 0.0 && fh > 4.6 && (kinds & 32u) == 0u) | select(0u, 8u, small) | select(0u, 16u, face[1] > 0.0037) | select(0u, 256u, (bits & ${FB.cat}u) != 0u) | select(0u, select(512u, 1536u, face[3] > 0.5), (bits & ${FB.grown}u) != 0u && face[3] > 0.15) | select(0u, 2048u, (bits & ${FB.teeth}u) != 0u) | select(0u, 4096u, face[5] > 0.4)));
  let chinRow = i32(floor(chin - 0.3)); let lowest = max(chinRow - 1, e + 2); figureHold(slot, ${S.mouth}u, f32(select(clamp(i32(round(f32(e) + f32(chinRow - e) * 0.62)), e + 2, lowest), min(e + 2, max(chinRow - 1, e + 1)), small)));
  let shown = span.y - span.x + 1;
  if (!side) {
    // (as wide as it is made, less as it is turned: about its own middle, or turned at the edge it is turned to; where hair leaves less of it, as wide as that)
    let turns = select(0, to, abs(yaw) > 0.2); var w = max(4, i32(round(hw * (0.7 + 0.3 * way.z)))); var first = i32(round(mid.x - f32(w) * 0.5));
    if (turns != 0) { w = max(4, min(w, shown)); first = select(span.x, span.y - w + 1, to > 0); } else if (shown < w && shown >= 5) { w = shown; first = span.x; }
    let q = figureEyes(w); let s0 = (w - 2 * q.x - q.y) / 2; figureHold(slot, ${S.kind}u, 1.0); figureHold(slot, ${S.first}u, f32(first)); figureHold(slot, ${S.w}u, f32(w)); figureHold(slot, ${S.ew}u, f32(q.x)); figureHold(slot, ${S.gap}u, f32(q.y)); figureHold(slot, ${S.left}u, f32(first + s0)); figureHold(slot, ${S.right}u, f32(first + w - s0 - q.x)); figureHold(slot, ${S.turns}u, f32(turns)); return;
  }
  let edge = select(span.x, span.y, to > 0); figureHold(slot, ${S.kind}u, 2.0); figureHold(slot, ${S.w}u, f32(shown)); figureHold(slot, ${S.edge}u, f32(edge)); figureHold(slot, ${S.far}u, f32(edge - select(0, to, shown > 3)));
  // (from the side its nose stands a square out of it, and under its lip it goes in by one, over its chin)
  let ny = select(figureSaying(slot, ${S.mouth}u) - 1, e + 1, small); var nx = edge; if (!figureFaceAt(slot, nx, ny)) { nx -= to; } for (var n = 0; n < 3 && figureFaceAt(slot, nx + to, ny); n++) { nx += to; }
  if (figureFaceAt(slot, nx, ny) && figureFaceAt(slot, nx, ny - 1) && figureCellAt(slot, nx + to, ny).x == 0u && figureCellAt(slot, nx + to, ny - 1).x == 0u && figureFaced(slot, nx - to, ny + 1)) { figureHold(slot, ${S.noseX}u, f32(nx + to)); figureHold(slot, ${S.noseY}u, f32(ny)); }
  let dy = figureSaying(slot, ${S.mouth}u) + 1; var dx = nx; if (!figureFaced(slot, dx, dy)) { dx -= to; } for (var n = 0; n < 2 && figureFaced(slot, dx + to, dy); n++) { dx += to; }
  if (!small && figureFaceAt(slot, dx, dy) && figureFaceAt(slot, dx - to, dy) && figureFaceAt(slot, dx, dy - 1) && figureFaceAt(slot, dx, dy + 1) && figureCellAt(slot, dx + to, dy).x == 0u) { figureHold(slot, ${S.dropX}u, f32(dx)); figureHold(slot, ${S.dropY}u, f32(dy)); }
}
// figureFeature: which of its tones a face has at a square of it, by where it lies in what the slot is told (-1: its own). bare: the square is skin, and not a beard
fn figureFeature(slot: u32, x: i32, y: i32, bare: bool) -> i32 {
  let kind = figureSaying(slot, ${S.kind}u); if (kind == 0) { return -1; } let e = figureSaying(slot, ${S.eye}u); let my = figureSaying(slot, ${S.mouth}u); let w = figureSaying(slot, ${S.w}u); let bits = u32(figureTold(slot, ${S.bits}u)); let r = y - e;
  let lash = (bits & 1u) != 0u; let old = (bits & 2u) != 0u; let speaks = (bits & 4u) != 0u; let small = (bits & 8u) != 0u; let brows = (bits & 16u) != 0u && !small; let high = -2; let jaw = (bits & 32u) != 0u; let chin = (bits & 64u) != 0u; let lip = (bits & 128u) != 0u;
  if (kind == 1) {
    let ew = figureSaying(slot, ${S.ew}u); let left = figureSaying(slot, ${S.left}u); let right = figureSaying(slot, ${S.right}u); let gap = figureSaying(slot, ${S.gap}u); let first = figureSaying(slot, ${S.first}u); let odd = (w & 1) != 0; let last = first + w - 1; let turns = figureSaying(slot, ${S.turns}u); let cx = first + w / 2 + turns;
    // (of either eye: how far from its outer side, 0 the outermost. The right's is the left's turned over)
    let lefts = x < (left + right + ew) / 2; let k = select(right + ew - 1 - x, x - left, lefts); let n = select(select(4, 3, odd), select(2, 1, odd), small); let x0 = first + (w - n) / 2 + turns;
    // (a beard goes round the mouth, and where the mouth is hid it goes over it; a goatee is the chin's)
    let round_ = jaw && lip; let shut = select(0, 1, round_ && n == 4);
    if (old && !small && bare && y == my - 1 && (x == first + 1 || x == last - 1)) { return ${S.under}; }
    // (a beard of any length is seen: what of it stands off the face is drawn of its own faces)
    if (bare && ((jaw && ((y > my && r > 1) || ((x == first || x == last) && r > 1))) || (chin && y > my && abs(2 * x + 1 - 2 * x0 - n) <= n) || (lip && (jaw || !chin) && y == my - 1 && x >= x0 - i32(round_) && x < x0 + n + i32(round_)) || (round_ && y == my && (!speaks || x < x0 + shut || x >= x0 + n - shut)))) { return ${S.beard}; }
    // (a cat's mouth: up in its middle and at its ends, down between)
    let cat = !small && (bits & 256u) != 0u; let u = abs(2 * x + 1 - 2 * x0 - n); if (speaks && cat && u < 6 && y == my + select(0, 1, u > 1 && u < 4)) { return ${S.lip}; }
    // (an open one: its inside, its teeth over that, and under it the lip, a row lower where it is open wide)
    if (speaks && !cat && !small && (bits & 512u) != 0u && y >= my && x >= x0 && x < x0 + n) { let deep = select(1, 2, (bits & 1024u) != 0u); let in_ = n < 4 || (x > x0 && x < x0 + n - 1); if (y < my + deep) { return select(select(${S.maw}, ${S.white}, y == my && (bits & 2048u) != 0u && deep > 1), ${S.lip}, !in_); } if (y == my + deep && bare) { return select(-1, ${S.lip}, in_); } }
    if (speaks && !cat && y == my && x >= x0 + shut && x < x0 + n - shut) { return select(${S.lip}, ${S.half}, shut == 0 && n == 4 && (x == x0 || x == x0 + 3)); }
    if (speaks && !cat && !small && (bits & 4096u) != 0u && y == my + 1) { let inset = select(0, 1, n > 3); if (x >= x0 + inset && x < x0 + n - inset) { return ${S.half}; } }
    if (!bare) { return -1; }
    if (!small && ((x == cx && ((y == my - 2 && r > 0) || y == my - 1)) || (!odd && x == cx - 1 && y == my - 1))) { return ${S.under}; }
    if (figureTold(slot, ${S.rim}u) > 0.5 && !small) { if (k >= -1 && k < ew && r == -1) { return ${S.rim}; } if (r == 0 && x >= left + ew && x < right) { return ${S.rim}; } if (figureTold(slot, ${S.lens}u) > 0.5 && k >= 0 && k < ew && r == 0) { return ${S.lens}; } }
    if (!small) {
      if (old && k == 0 && r == 1) { return ${S.under}; }
      // (under an eye the shade of a cheekbone: a face with none is a child's)
      if ((x == first || x == last) && (r == 1 || r == 2)) { return ${S.under}; } if (old && w >= 7 && (x == first + 1 || x == last - 1) && r == 3) { return ${S.under}; }
      if (brows && r == high && k >= -1 && k < ew && x >= first && x <= last && figureBare(slot, x, y)) { return ${S.brow}; } if (lash && ew > 1 && k == -1 && r == -1) { return ${S.lid}; }
    }
    if (ew == 1) { if (k == 0 && r == 0) { return ${S.dark}; } if (!small && r == -1 && (k == 0 || (k == -1 && w > 5))) { return ${S.lid}; } if (!small && w > 5 && k == -1 && r == 0) { return ${S.white}; } return -1; }
    if (k >= 0 && k < ew) { if (r == 0) { return select(select(${S.dark}, ${S.iris}, w > 7), ${S.white}, k == 0 || (ew == 3 && k == 2)); } if (r == -1) { return ${S.lid}; } } return -1;
  }
  // FROM THE SIDE. a: how far behind the eye
  let to = figureSaying(slot, ${S.to}u); let far = figureSaying(slot, ${S.far}u); let a = (far - x) * to;
  if (bare && figureTold(slot, ${S.rim}u) > 0.5 && !small && a >= 0) { if (r == -1 && a < 4) { return ${S.rim}; } if (r == 1 && a < 2) { return ${S.rim}; } if (r == 0 && a < 2 && figureTold(slot, ${S.lens}u) > 0.5) { return ${S.lens}; } }
  if (y == my || y == my + 1) {
    var m = figureSaying(slot, ${S.edge}u); for (var n = 0; n < 4 && !figureFaced(slot, m, my); n++) { m -= to; } for (var n = 0; n < 3 && figureFaced(slot, m + to, my); n++) { m += to; } let n = (m - x) * to; let lips = select(1, 2, w > 4);
    if (bare && y > my && ((chin && n < 3) || jaw)) { return ${S.beard}; } if (speaks && n >= 0 && n < lips) { if (!small && (bits & 512u) != 0u && n == 0 && (y == my || (bits & 1024u) != 0u)) { return ${S.maw}; } if (y == my) { return ${S.lip}; } if (!small && (bits & 4096u) != 0u && n == 0) { return ${S.half}; } }
  }
  if (!bare) { return -1; }
  if ((jaw && (y > my || (a > 2 && r > 1))) || (lip && (jaw || !chin) && y == my - 1 && a < 2)) { return ${S.beard}; }
  if (!small) {
    if (a == 2 && (r == 1 || r == 2)) { return ${S.under}; } if (a == 3 && (r == 2 || r == 3)) { return ${S.deep}; } if (brows && r == high && (a == 0 || a == 1) && figureBare(slot, x, y)) { return ${S.brow}; }
    if (a == 0 || (a == 1 && w > 3)) { if (r == -1) { return ${S.lid}; } if (r == 0 && a == 1) { return ${S.white}; } }
  }
  if (r == 0 && a == 0) { return select(${S.iris}, ${S.dark}, small); } return -1;
}
var<storage,read_write> portraitRelief: array<u32>;
// Micro-engraving on the held portrait, never a second camera-facing plane.
fn figureInk(c: vec2u, k: f32) -> vec3f { let t = unpack4x8unorm(c.x).rgb; let kind = (c.x >> 24u) & 3u; if (kind == ${GLOW}u && k > 0.5) { return t; } return pixelTone(t.x, t.y, t.z, f32(kind), k); }
fn figureShown(slot: u32, x: i32, y: i32) -> vec2u {  return figureCellAt(slot, x, y); }
fn figureInks(i: u32) {
  let slot = i / ${CELLS}u; let s = i % ${CELLS}u; let x = i32(s % ${SIDE}u); let y = i32(s / ${SIDE}u); var me = figureShown(slot, x, y); let w = figureSeats[slot]; let to = (w & ${FRESH - 1}u) * ${CELLS}u + s;
  // (a drawing of another's mesh, or of none, is none of theirs: what their seat keeps stands till their next; a seat that keeps none yet is emptied)
  let code = w >> 16u; let drawn = u32(figureTold(slot, ${S.making}u) + 0.5); if (code != 0u && (drawn == 0u || (drawn - 1u) >> 7u != (code - 1u) >> 7u)) { if ((w & ${FRESH}u) != 0u) { figureSquares[to] = 0u; } return; }
  var q = array<vec2u, 4>(figureShown(slot, x, y + 1), figureShown(slot, x + 1, y), figureShown(slot, x - 1, y), figureShown(slot, x, y - 1));
  // Seal single-square seams within a continuous piece of cloth or skin.
  // Only bridge opposite samples of the same body group at similar depths;
  // preserve the air between legs and between a swung arm and the trunk.
  if(me.x==0u){
    for(var axis=0u;axis<2u;axis++){
      let a=q[axis];let b=q[3u-axis];
      if(a.x!=0u && b.x!=0u && ((a.y^b.y)&0x00ff0000u)==0u &&
        abs(i32(a.y>>24u)-i32(b.y>>24u))<=3){
        me=select(a,b,(b.y>>24u)<(a.y>>24u));break;
      }
    }
  }
  // The trouser and boot have different garment IDs. Seal a one-cell
  // vertical joint only on the same leg, never across the stride.
  if(me.x==0u && q[0].x!=0u && q[3].x!=0u){
    let topGroup=(q[3].y>>16u)&15u;let lowerGroup=(q[0].y>>16u)&15u;
    for(var side=0u;side<=2u;side+=2u){
      let boot=${FOOT_}u+side;
      if((topGroup==boot||topGroup==boot-1u)&&(lowerGroup==boot||lowerGroup==boot-1u)&&abs(i32(q[3].y>>24u)-i32(q[0].y>>24u))<9){me=q[3];}
    }
  }
  // Save the actual view with the pose, not the next frame's camera.
  let first = (w & ${FRESH - 1}u) * ${CELLS+4}u;
  if (s == 0u) {
    let seenFrom = portraitDirection(slot);
    portraitRelief[first] = bitcast<u32>(seenFrom.x); portraitRelief[first+1u] = bitcast<u32>(seenFrom.y); portraitRelief[first+2u] = bitcast<u32>(seenFrom.z);
  }
  // One shared upper-left corner depth for each four pixels. Keep depth at
  // empty corners for the adjacent surface without extending the color.
  var depths = vec4u(me.y,q[2].y,q[3].y,figureCellAt(slot,x-1,y-1).y) >> vec4u(24u);
  if (all(depths == vec4u(0u))) {
    depths = vec4u(q[0].y,q[1].y,figureCellAt(slot,x-2,y).y,figureCellAt(slot,x,y-2).y) >> vec4u(24u);
    if (all(depths == vec4u(0u))) { depths = vec4u(figureCellAt(slot,x-1,y+1).y,figureCellAt(slot,x+1,y-1).y,figureCellAt(slot,x-2,y-1).y,figureCellAt(slot,x-1,y-2).y) >> vec4u(24u); }
  }
  let total = dot(vec4f(depths),vec4f(1.0));
  let z = select(0.0,total / max(1.0,dot(sign(vec4f(depths)),vec4f(1.0)))-127.5,total>0.0);
  // Every corner depth is an average of one to four integer samples,
  // minus 127.5: twelfths are exact. High bytes hold the corresponding
  // square's own facing, not an average across the depth discontinuity.
  var facing = me.y;
  if(me.x == 0u){
    for(var j=0u;j<4u;j++){
      if(q[j].x!=0u){facing=q[j].y;break;}
    }
    if(facing==0u){facing=0x8080u;}
  }
  portraitRelief[first+4u+s] = u32(round((z+128.0)*12.0)) | (facing<<16u);
  // (of whose tone this square is, and which of its ramp: the ramp is laid once, at the end, their own tone's place once, where a neighbour is another's: inks.js)
  // Cache both fine levels within the same held seat. The relief lattice
  // stays shared; each subfacet has its own mask, pigment, normal and depth.
  let owner=w&32767u;
  if(me.x!=0u && owner<16u){
    let src=vec2i(vec2u((slot%${ACROSS}u)*${SIDE}u+u32(x),(slot/${ACROSS}u)*${SIDE}u+u32(y))*4u);
    let start=arrayLength(&portraitRelief)-(to+1u)*40u;
    for(var sub=0u;sub<16u;sub++){
      let point=src+vec2i(vec2u(sub%4u,sub/4u));
      let color=pack4x8unorm(textureLoad(figureTone,point,0));
      let form=pack4x8unorm(textureLoad(figureForm,point,0));
      var word=0u;
      if(color>>24u!=0u){word=u32(figureWord(figureInk(vec2u(color,form),3.)))|(color&0xff000000u);}
      portraitRelief[start+sub*2u]=word;portraitRelief[start+sub*2u+1u]=form;
      if((sub&5u)==5u){let halfIndex=start+32u+((sub>>1u)&1u)*2u+(sub>>3u)*4u;
        portraitRelief[halfIndex]=word;portraitRelief[halfIndex+1u]=form;}
    }
  }
  var of_ = me; var k = 3; var mark = 0u;
  if (me.x == 0u) {
    figureSquares[to] = 0u; return;
  } else {
  let kind = (me.x >> 24u) & 3u; let flags = me.x >> 24u; let skin = kind == ${SKIN}u; mark = (1u | select(0u, 2u, skin) | select(0u, 4u, kind == ${GLOW}u) | select(0u,16u,(flags&32u)!=0u)) << 24u;
  let head=(flags&${FACE}u)!=0u || ((me.y>>16u)&15u)==12u;
  if(head){mark|=0x20000000u;}
  // Bare head texels use exactly the same authored skin as the hands.
  // Do not inherit a face block's default tone when the head is posed.
  if(skin && (flags & ${FACE}u)!=0u){
    figureSquares[to]=u32(figureWord(figureInk(me,3.))) | mark;return;
  }
  // All three levels use the authored hair pigment. Relief alone shapes the light.
  // (a dark beard is its dark tone, so it is seen on a face)
  if ((flags & ${FACE}u) != 0u && kind == ${HAIR}u && unpack4x8unorm(me.x).x < 0.6) { k = min(k, 2); }
  // (every second finger is a shade)
  let mine = (me.y >> 16u) & 15u; let foot = mine == ${FOOT_}u || mine == ${FOOT_ + 2}u; if ((mine == ${HAND}u || mine == ${HAND + 2}u) && (flags & ${STRAIGHT}u) != 0u) { k = min(k, 2); }
  if ((k == 2 && (flags & ${NODARK}u) != 0u) || (k == 4 && (flags & ${NOLIGHT}u) != 0u)) { k = 3; } if (k == 1 && (flags & ${NODEEP}u) != 0u) { k = 0; }
  }
  figureSquares[to] = u32(figureWord(figureInk(of_, f32(clamp(k, 0, 4))))) | mark;
}
`;

;$run.rule=2;$module("avatar/sprites.js",$m,{"game":true});
