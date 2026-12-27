import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,module as $module,on}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./ground.js";$run.rule=3;const $s0=$site("land/ground.js",99,0),$s1=$site("land/ground.js",100,1),$s2=$site("land/ground.js",107,2),$s3=$site("land/ground.js",108,3),$s4=$site("land/ground.js",111,4);
import { noise2 } from "../noise/noise.js";
export const surfaces={clay:'cdn/texture-fine-terracotta-red-clay-dust-pebbles.png.pbr.json',sandstone:'cdn/texture-weathered-rough-red-sandstone-fine-pitted-stone-sedimentary.png.pbr.json'}
function ease(a,b,x){const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}


export function wash(x,z){
 const n=x-7.2*Math.sin(z*.069)+3.7*Math.sin(z*.124)
 const e=z-8.4*Math.sin(x*.061)-3*Math.sin(x*.137)
 const bend=162+19*Math.sin((x+z)*.034)
 return Math.min(Math.abs(n),Math.abs(e),Math.abs(Math.sqrt(x*x+z*z)-bend)+1.3)
}
export function lies(x,y,z,up,deep){
 const r=Math.sqrt(x*x+z*z)
 const rock=Math.max(1-ease(.57,.89,up),ease(5.5,11,y)*.93)
 const grit=1-ease(.78,3.8,wash(x,z)+1.48*noise2(x*.19,z*.19)+.54*noise2(x*.81,z*.81)+.28*noise2(x*2.2,z*2.2))
 const apron=1-ease(8.65,12.7,r+1.25*noise2(x*.29,z*.29))
 return [(1-rock)*Math.max(apron,ease(8,13,r)*grit),rock]
}
export function column(x,z,space){
 if(space===2)return 0
 const r=Math.sqrt(x*x+z*z)
 if(r<14)return 0
 const w=wash(x,z)
 const l=noise2(x/29+16,z/29)
 const medium=noise2(x/9,z/9)
 const grit=noise2(x*.47,z*.47)
 
 const rolling=2.32*noise2(x/61+3,z/66-1)+1.15*l+.25*medium
 const pool=ease(33,94,r)
 const bed=ease(14,51,r)*((.48+.52*pool)*rolling-(.42+1.52*pool)*(1-ease(2,12,w))+.06*grit)
 
 
 const lip=-z-117+13*Math.sin(x*.055)+7*l
 const rim=Math.min(lip,98-Math.abs(x-28)+10*l,z+234+15*l)
 
 
 const grainHeight=2.9*medium+.46*grit
 let rock=0
 if(Math.min(w-10,rim)+grainHeight> -4.1){
 const d=Math.min(w-10,rim,18+noise2(x/53,z/50)*16)+2.9*medium+.46*grit
 const toe=2.75*ease(-4.1,3.5,d)
 const wall=6.4*ease(2.5,5.1,d)+1.5*ease(4.,8.,d)
 const cap=6.3*ease(7.,9.25,d)+1.15*ease(9.6,10.7,d)
 const split=noise2(x/24+3,z/24-7)
 const rise=.63+.43*ease(-.65,.64,l)+.08*medium
 const crown=(2.+2.75*ease(.12,.43,split))*ease(10.,12.1,d+3.8*split)
 
 const shoulder=.54+.72*ease(-.54,.59,noise2(x/41+12,z/39-8))
 rock=toe+rise*shoulder*(wall+cap*(.58+.42*ease(-.42,.15,split))+crown)
 }
 
 const far=(r<=134?0:ease(134,386,r)*(8+16*noise2(x/161,z/175)))+(r<=318?0:ease(318,945,r)*(49+51*noise2(x/254,z/343)))
 const peak=Math.sqrt((x+331)*(x+331)*.64+(z+561)*(z+561))
 const massif=peak>=344?0:(1-ease(51,344,peak))*(54+13*noise2(x/75,z/101))+23*(1-ease(32,91,peak))
 
 let fins=0
 if(r>35&&w>5&&r<510){
  
  
  const row=Math.floor(z/96),u=x+row*39+6*l,v=z-row*96
  const col=Math.floor(u/104)
  const dx=Math.abs(u-col*104-52),dz=Math.abs(v-48+4*l)
  const d=Math.min(19-dx+3*l,32-dz+4*l,w-6,r-35)+1.18*medium
  if(d> -9){
   const tall=((col+2*row)%3===0)
   const base=ease(-9,17,d)*(5.2+2.1*l)
   const j=d+1.2*medium
   
   
   const seed=(col*17+row*31+col*row*7+1430)%13
   const rank=seed/12
   const crest=.36+.98*rank*rank
   fins=base*(.74+.45*rank)+(tall?(1+.21*l)*(4*ease(-1,8,d)+crest*(12*ease(5,10,j)+10*ease(11,15,j+1.5*l))):0)
  }
 }
 if(fins>0){
  const well=Math.min((x-40)**2+(z-62)**2,(x+53)**2+(z+40)**2,(x-65)**2+(z+20)**2,(x+161)**2+(z+20)**2,(x-81)**2+(z+31)**2)
  fins*=ease(110,540,well)*(1-ease(420,510,r))*ease(35,52,r)*ease(5,16,w)*ease(0,10,Math.min(z-96*Math.floor(z/96),96-(z-96*Math.floor(z/96))))
 }
 if(x< -181&&x> -317&&z> -88&&z<48){
  const d=Math.sqrt((x+249)*(x+249)+(z+20)*(z+20))
  const cut=d+.8*medium+.15*grit
  const stairs=7.75*(3-ease(54,56,cut)-ease(36,38,cut)-ease(18,20,cut))
  return (bed+far+fins)*ease(50,66,d)+(1-ease(50,66,d))*(.5+.24*medium)+stairs
 }
 return bed+rock+far+massif+fins

}
export function land(x, y, z, column, lod, space) { if(space===2&&x>10){
 const r=Math.sqrt((x-24)*(x-24)+z*z)
 const deck=Math.min(1.35,Math.max(0,(r-6.55)*3.4))
 return Math.max(deck-y,y-15.7+.038*r*r+.71*noise2(x,z),r-13.61+.27*noise2(x+z,y))
 } if(space===2)return Math.max(-y,y-10.5+.025*x*x+.55*noise2(x,z),Math.abs(x)-9+.52*noise2(y,z),Math.abs(z+2)-9+.53*noise2(x,y)); return column - y; }

const FIELD = [0.363, 0.183, 0.087];
export const dye = FIELD;
export const textures={raceSwell:{source:'cdn/value.e67a5c6edc84dce63da021dd3c0415168e17d30f1bf67ace86c41e57f82d45ba.png',format:'rgba8unorm'},pointClay:{source:'cdn/value.0d4de556f28bba6ea321188c79b661a2cdf02f53488196befb41c6df640d454c.png',format:'rgba8unorm'}}
export const pilotsOnFoot=$havingAt($s0, 'walk','at','avatar/seat')
export const deepPeople=$havingAt($s1, 'avatar/seat','at')
const stoves=new Float32Array(4+8*32)
export const buffers={rawStoves:stoves,stovePool:()=>16*(512+16385+24336)}
let heatDirty=true,shaftGpu=false
on('gpu',()=>{heatDirty=true;shaftGpu=true})
on('frame',()=>{
 if(!shaftGpu)return
 for(const t of $changedAt($s2, 'salvage','at','rotation')){heatDirty=true;break}
 for(const t of $goneAt($s3, 'salvage')){heatDirty=true;break}
 if(!heatDirty)return
 let n=0
 for(const t of $havingAt($s4, 'salvage','at')){
  if(t.at.space!==1||t.salvage.kind!==3||!t.salvage.batch)continue
  const a=t.rotation?.y||0
  stoves.set([t.at.x,t.at.y,t.at.z,t.size?.y||1,a,0,0,0],4+n*8)
  if(++n===32)break
 }
 stoves[0]=n;gpu.writeBuffer(stoves,0,4+n*8);heatDirty=false
})
export const shader = `
var<storage,read> rawStoves:array<vec4f>;
var<storage,read_write> stovePool:array<vec4f>;

fn stampWash(i:u32){
 if(i>=16385u){return;}
 let a=(f32(i)-8192.)*.125;
 stovePool[512u+i]=vec4f(-7.2*sin(a*.069)+3.7*sin(a*.124),-8.4*sin(a*.061)-3.*sin(a*.137),162.+19.*sin(a*.034),.5+.5*sin((f32(i)-8192.)*7.23));
}
fn washCurve(x:f32,lane:u32)->f32{
 let f=x*8.+8192.;let lo=u32(f);
 return mix(stovePool[512u+lo][lane],stovePool[512u+lo+1u][lane],fract(f));
}
fn basinEdge(uv:vec2f)->f32{
 if(abs(uv.x)+abs(uv.y)<1023.){
  let n=uv.x+washCurve(uv.y,0u);let e=uv.y+washCurve(uv.x,1u);
  return min(min(abs(n),abs(e)),abs(length(uv)-washCurve(uv.x+uv.y,2u))+1.3);
 }
 let n=uv.x-7.2*sin(uv.y*.069)+3.7*sin(uv.y*.124);
 let e=uv.y-8.4*sin(uv.x*.061)-3.*sin(uv.x*.137);
 return min(min(abs(n),abs(e)),abs(length(uv)-162.-19.*sin((uv.x+uv.y)*.034))+1.3);
}
fn stoveSpill(p:vec3f,N:vec3f,dye:vec3f)->vec3f{
 if(stovePool[0].x==0.){return vec3f();}
 var heat=0.;
 for(var i=0u;i<u32(stovePool[0].x);i++){
  let stove=stovePool[1u+i*2u];let v=(p-stove.xyz)/max(.05,stove.w);
  let r2=dot(v.xz,v.xz);if(r2>2.56||abs(v.y)>.6){continue;}
  let radius=sqrt(r2);let angle=atan2(v.x,v.z+.00001)-stovePool[2u+i*2u].x;
  let foot=smoothstep(.025,.205,abs(fract(angle*.477465+.5)-.5));
  let spread=smoothstep(.4,1.23,radius);
  let beams=smoothstep(.33-.96*spread,.92,cos(18.*angle));
  let pulse=stovePool[2u+i*2u].y;
  let L=vec3f(-v.x,.24-v.y,-v.z);
  let face=saturate(dot(N,normalize(L))+.33);
  let fade=smoothstep(.22,.385,radius)*(1.-smoothstep(.39,1.57,radius))*(1.-smoothstep(.14,.56,abs(v.y)));
  heat+=pulse*face*fade*(.36+.79*beams*(1.-spread))*(.27+.73*foot);
 }
 return heat*vec3f(1.,.265,.036)*(.4+1.45*sqrt(max(vec3f(0.),dye)));
}
var<storage,read> coachAnchors:array<vec4f>;
fn coachProject(q:vec3f,h:f32)->vec2f{
 let lamp=vec3f(18.,8.78,.69);
 return q.xz+(q.xz-lamp.xz)*((q.y-h)/max(1.,lamp.y-q.y));
}
fn rodFall(p:vec2f,a:vec2f,b:vec2f,w:f32)->f32{
 let e=b-a;let r=p-a;let u=clamp(dot(e,r)/max(.0001,dot(e,e)),0.,1.);
 let d=r-u*e;return 1.-smoothstep(.012,w*w,dot(d,d));
}
fn coachContact(p:vec3f,inMill:bool)->f32{
 let start=select(0u,20u,inMill);let h=coachAnchors[start];let v=p.xz-h.xz;
 if(h.w==0.||dot(v,v)>select(61.,175.,inMill)){return 1.;}
 var cover=0.;var occ=0.;
 let gap=max(0.,h.y-p.y);
 occ=.48*(1.-smoothstep(.5,5.,gap))*(1.-smoothstep(.17,2.7,length(v)/h.w));
 if(inMill){
  let f=length((p.xz-coachProject(h.xyz,p.y))*vec2f(.76,1.))/h.w;
  cover=1.-smoothstep(1.26,2.17,f);
 }
 for(var j=0u;j<u32(coachAnchors[start+1u].x);j++){
  let i=start+2u+j*3u;let s=coachAnchors[i];let k=coachAnchors[i+1u];let d=p.xz-s.xz;
  if(dot(d,d)<3.){
   let u=vec2f(coachAnchors[i+2u].w,k.w);let g=abs(p.y-s.y);
   let r=vec2f(dot(d,u.yx*vec2f(1.,-1.)),dot(d,u)-.105*s.w)/s.w;
   let b=max(abs(r)-vec2f(.119,.199),vec2f());
   occ=max(occ,.87*(1.-smoothstep(.0,.175+.38*g,length(b)))*(1.-smoothstep(.08,.69,g)));
  }
  if(inMill){
   let joint=coachProject(k.xyz,p.y);let shoulder=coachProject(coachAnchors[i+2u].xyz,p.y);
   cover=max(cover,.86*rodFall(p.xz,s.xz,joint,.51));
   cover=max(cover,.77*rodFall(p.xz,joint,shoulder,.66));
  }
 }
 return (1.-occ)*(1.-.69*cover);
}
// The hidden local body has exactly one projection, on the receiver.
// All visible bodies instead cast from the depth sprite itself.
fn prepSand(i:u32){
 if(i<65u){
  var data=rawStoves[i];
  if(i>0u&&(i&1u)==0u){let stove=rawStoves[i-1u];let t=camera.time+stove.x*3.+stove.z;data.y=1.+.064*sin(t*9.)+.037*sin(t*17.3);}
  stovePool[i]=data;
 }
 if(i!=0u){return;}
 stovePool[450]=vec4f();
 var n=0u;
 for(var j=0u;j<min(128u,pilotsOnFoot_count());j++){
  let k=pilotsOnFoot_k(j);
  if(walk_hiddenCab(k)>.5||at_space(k)!=camera.space){continue;}
  let dst=66u+n*2u;n++;
  let firstPerson=player(k)==me()&&portraitShade(k)>.5;
  if(firstPerson&&avatar_seat(k)>.5){
   let row=u32(avatar_seat(k)+.5)-1u;
   let pitch=bitcast<f32>(portraitRelief[row*24340u+1u]);
   if(abs(pitch)<.08){
    var top=false;var body=false;
    for(var x=60.;x<=96.;x+=3.){
     top=top||figureAt(row,vec2f(x,99.))!=0u;
     body=body||figureAt(row,vec2f(x,68.))!=0u;
    }
    if(top&&body){stovePool[450]=vec4f(avatar_seat(k),0.,0.,0.);}
   }
  }
  stovePool[dst+1u]=vec4f(select(0.,avatar_seat(k),firstPerson),walk_duck(k),0.,0.);
  stovePool[dst]=vec4f(at_x(k),at_y(k),at_z(k),.5*size_y(k));
 }
 stovePool[65]=vec4f(f32(n),f32(pilotsOnFoot_count()),0.,0.);
}
// Keep the last complete upright local shadow. Validate head and torso
// before committing any part of a capture to the sand receiver.
fn cacheSelfShadow(i:u32){
 if(i>=24336u){return;}
 let data=stovePool[450];
 if(data.x<.5){return;}
 let row=u32(data.x+.5)-1u;
 let cell=vec2f(f32(i%156u),f32(i/156u))+.5;
 var solid=figureAt(row,cell)!=0u;
 for(var j=0u;j<2u&&!solid;j++){
  let d=select(vec2f(1.,0.),vec2f(0.,1.),j==1u);
  solid=figureAt(row,cell+d)!=0u&&figureAt(row,cell-d)!=0u;
 }
 stovePool[16897u+i]=vec4f(select(0.,1.,solid),0.,0.,0.);
}
fn sandSelf(delta:vec3f,feet:f32,halfTall:f32,seat:f32,duck:f32)->f32{
 let sun=sunDirection();let along=normalize(sun.xz);
 let side=dot(delta.xz,vec2f(along.y,-along.x));
 let height=feet-dot(delta.xz,along)*sun.y/max(.01,length(sun.xz));
 if(abs(side)>1.1||height<-.06||height>2.4||seat<.5){return 0.;}
 let grid=vec2f(78.,16.)+vec2f(side,height/(1.-duck))*(48./halfTall);
 if(any(grid<vec2f())||any(grid>=vec2f(156.))){return 0.;}
 return .68*stovePool[16897u+u32(grid.y)*156u+u32(grid.x)].x;
}
fn pilotShade(at:vec3f)->f32{
 var amount=0.;let counts=stovePool[65];if(counts.y<=128.&&counts.x==0.){return 0.;}
 for(var j=0u;j<u32(counts.x);j++){
  let dst=66u+j*2u;let p=stovePool[dst];let delta=at-p.xyz;
  if(dot(delta,delta)>81.){continue;}
  let feet=delta.y+p.w;let contact=length(delta.xz*vec2f(1.,.92));
  amount=max(amount,.46*(1.-smoothstep(.07,.42,contact))*(1.-smoothstep(.08,.29,abs(feet))));
  let info=stovePool[dst+1u];if(info.x>.5){amount=max(amount,sandSelf(delta,feet,p.w,info.x,info.y));}
 }
 if(counts.y>128.){return max(amount,overflowPilots(at));}
 return amount;
}
fn overflowPilots(at:vec3f)->f32{
 var amount=0.;
 for(var j=128u;j<pilotsOnFoot_count();j++){
  let k=pilotsOnFoot_k(j);
  let delta=at-vec3f(at_x(k),at_y(k),at_z(k));
  if(dot(delta,delta)>81.||walk_hiddenCab(k)>.5||at_space(k)!=camera.space){continue;}
  let feet=delta.y+.5*size_y(k);
  let contact=length(delta.xz*vec2f(1.,.92));
  amount=max(amount,.46*(1.-smoothstep(.07,.42,contact))*(1.-smoothstep(.08,.29,abs(feet))));
  if(player(k)==me()&&eye_onFoot(mainCamera.thing)>.5){amount=max(amount,sandSelf(delta,feet,.5*size_y(k),avatar_seat(k),walk_duck(k)));}
 }
 return amount;
}

const field = vec3f(${FIELD}); const rockFar = vec3f(0.2122, 0.1441, 0.1221);
// One nearest texel per layer. Choose a whole mip from the unrounded footprint.
struct SoilTap {rgb:vec3f, du:vec3f, dv:vec3f, large:vec3f}
fn washRead(tile:vec2f,uv2:vec2f,lod:f32)->SoilTap{
 // Stable threshold per parent texel. Keep the nearest footprint at level zero.
 let parent=min(i32(floor(lod))+1,i32(textureNumLevels(dryWash))-1);
 let patchId=vec2u(fract(tile)*vec2f(textureDimensions(dryWash,parent)));
 let shift=(hash(patchId.x,patchId.y).x-.5)*.64*smoothstep(.0,1.,lod);
 let l=i32(round(lod+shift));let m=max(0,i32(round(lod-.8+shift)));
 let n=vec2i(textureDimensions(dryWash,l));let tap=vec2i(fract(tile)*vec2f(n));
 let c=textureLoad(dryWash,tap,l).rgb;
 var x=c;var y=c;
 if(lod<4.){
 x=textureLoad(dryWash,select((tap+vec2i(1,0)),vec2i(),(tap+vec2i(1,0))>=n),l).rgb;
 y=textureLoad(dryWash,select((tap+vec2i(0,1)),vec2i(),(tap+vec2i(0,1))>=n),l).rgb;
 }
 let ma=textureLoad(dryWash,vec2i(fract(uv2)*vec2f(textureDimensions(dryWash,m))),m).rgb;
 return SoilTap(c,x-c,y-c,ma);
}
fn fragment(c: VertexOutput) -> vec4f { discard; }
fn objectInk(c: VertexOutput) -> vec4f {
  faceNormal(vec3f());
  // Grain changes shading, never the position of the shadow lookup.
  shadeNormal_(normalize(c.normal));
  // the field is this land's own paint: a surface this file names lies over it, its picture 3 m across, the higher of the two showing where they meet. .5: how high the field stands against a picture's own heights
  // Flats use their own baked wash and clay relief below. Do not evaluate
  // both full cliff PBR layers over the flats or under the exchange.
  var s=Surface(vec3f(.36,.21,.13),normalize(c.normal),.95,0.,.5);
  if(camera.space!=2u&&(abs(c.normal.y)<.93||c.at.y>5.5)){
    s=groundOver(Surface(mix(field,rockFar,smoothstep(70.,190.,c.at.y)),normalize(c.normal),1.,0.,.5),c,48.);
  }
  if(camera.space==2u){
    if(c.at.x>10.){
      let q=c.at;let v=q.xz-vec2f(24.,0.);let r=length(v);let a=atan2(v.x,v.y)*.159154943;
      let pat=textureLoad(hammerRelief,vec2i(fract((q.xz+q.yy*vec2f(.75,1.))/5.)*512.),0);
      let l=millPoint(q)-q;let gap=length(l.xz);
      var stone=vec3f(.197,.091,.062)*(.35+pat.b)*(.81+.19*cos(floor(q.y*1.7+pat.b)*43.21));
      var ao=.64;var spark=vec3f();
      if(q.y<1.54 && r<12.7){
        let deck=r>6.84;let angle=a*select(24.,48.,deck);let rim=abs(r-6.96);
        let uv=vec2f(fract(angle),fract(r*1.46));let h=abs(uv-.5);
        let bolt=length((h-vec2f(.38,.34))*vec2f(1.,.71));
        let plate=select(vec3f(.23,.109,.052),vec3f(.176,.107,.073),deck);
        let brass=vec3f(.72,.368,.089);let iron=vec3f(.043,.036,.045);
        stone=plate*(.79+.21*cos(floor(angle)*31.+floor(1.46*r)*4.87));
        if(h.x>.478||h.y>.467||bolt<.058){stone=iron;}
        if(h.x>.487||bolt<.038){stone=brass;}
        if(deck&&r>7.78&&r<9.81&&h.x<.39&&h.y<.36){stone=mix(iron,stone,step(.26,abs(fract(uv.x*9.+uv.y*2.)-.5)));}
        if(rim<.64){stone=select(iron,plate,fract(a*48.+rim*.11)>.073);}
        if(rim<.088||abs(r-5.24)<.13||abs(r-10.36)<.19||abs(r-2.76)<.12){stone=select(brass,iron,h.x>.43);}
        if(abs(r-6.14)<.08||abs(r-10.57)<.05){spark=vec3f(.73,.21,.03)*step(.07,fract(angle*.5));}
        if(abs(r-4.94)<.19){stone=select(iron,brass,fract(a*160.)<.19);}
        ao=coachContact(q,true)*(1.-.86*smoothstep(10.69,11.32,r));
        ao*=.36+.64*smoothstep(.07,.62,rim);
        for(var i=0u;i<deepPeople_count();i++){
          let k=deepPeople_k(i);if(at_space(k)!=2u||at_x(k)<10.){continue;}
          let foot=vec2f(at_x(k),at_z(k));let off=q.xz-foot;let d=.27*(foot-millPoint(vec3f(foot.x,1.,foot.y)).xz);
          let t=saturate(dot(off,d)/max(.001,dot(d,d)));ao*=.23+.77*smoothstep(.13,.54+.19*t,length(off-t*d));
        }
      }
      let rgb=millMetal(q,normalize(c.normal),stone*(.42+pat.b),.44,.6)*ao;
      return shadePrint(vec4f(rgb+spark,distance(q,camera.at)));
    }
    // Exchange only: wall, floor and ceiling shading hook.
    let q=c.at;let roof=c.normal.y<-.63;let wall=q.y>.18;
    let face=select(q.x,q.z,abs(q.x)>8.25);
    let st=select(q.xz,vec2f(face,q.y),wall&&!roof);
    let grain=tradeMap(st*.31);let slag=tradeMap(st*.108);
    let worn=grain.b;
    let uv=st*select(vec2f(.92,1.39),vec2f(1.1,2.41),wall)+.031*(grain.ba-.5);
    let tile=uv+vec2f(floor(uv.y)*.49,0.);
    let delta=fract(tile)-.5;let width=abs(delta);
    let edge=.5-max(width.x,width.y)-.039*(grain.b-.42);
    let bevel=smoothstep(.006,.064,edge);
    let chip=fract(dot(floor(tile),vec2f(.371,.817)));
    let rust=mix(vec3f(.147,.084,.064),vec3f(.323,.227,.159),chip*.65+.35*slag.a);
    let stone=rust*(.21+.79*bevel)*(.53+.74*grain.b+.22*grain.a);
    let slope=sign(delta)*select(vec2f(0.,1.),vec2f(1.,0.),width.x>width.y)*(1.-bevel);
    let bn=normalize(s.normal+.43*(grain.bra-.5)+select(vec3f(slope.x,0.,slope.y),vec3f(slope,0.),wall));
    let u=vec2f(abs(q.x),q.z);
    var groundGap=length(vec2f(max(abs(u.x-2.35)-1.38,0.),u.y+1.85));
    for(var i=0.;i<3.;i+=1.){
      groundGap=min(groundGap,length(u-vec2f(4.68-.41*i,1.+.63*i))-.18);
      groundGap=min(groundGap,length(u-vec2f(1.62+i*1.24,-4.08))-.41);
    }
    for(var j=0u;j<4u;j++){
      let beam=vec2f(5.45,array<f32,4>(-3.,0.,3.,5.)[j]);
      groundGap=min(groundGap,length((u-beam)*vec2f(.77,1.))-.2);
    }
    groundGap=min(groundGap,length(q.xz-vec2f(0.,-4.4))-.55);
    groundGap=min(groundGap,length(u-vec2f(.43,5.63))+.08);
    var pool=mix(.22,1.,smoothstep(.04,.87,groundGap));
    for(var i=0u;i<deepPeople_count();i++){
      let k=deepPeople_k(i);if(at_space(k)!=2u){continue;}
      let foot=vec2f(at_x(k),at_z(k));let v=q.xz-foot;
      var lamp=vec2f(select(1.27,3.43,abs(foot.x)>2.35),-1.4);
      if(abs(foot.x)>4.8){lamp=vec2f(6.62,select(select(-.76,1.4,foot.y>.32),select(2.63,4.79,foot.y>3.71),foot.y>2.01));}
      lamp.x*=select(-1.,1.,foot.x>0.);
      let cast=(foot-lamp)*.42;
      let stepOut=clamp(dot(v,cast)/max(.001,dot(cast,cast)),0.,1.);
      let person=length(v-stepOut*cast);
      pool*=.26+.74*smoothstep(.11,.47+.19*stepOut,person)+.12*stepOut*(1.-smoothstep(.1,.45,person));
    }
    let shadow=smoothstep(.29,1.21,length(vec2f(max(abs(abs(q.x)-2.35)-1.38,0.),q.z+1.85)));
    let run=abs(q.x)-min(5.8,.87+max(0.,-q.z-2.9)*1.54);
    let bank=max(run,q.z+1.69);
    let castLight=vec3f(.013,.31,.32)*exp(-.24*length(q-vec3f(0.,1.,-4.5)));
    let damp=smoothstep(.42,.73,slag.a+.26*grain.b-.14*max(bank,0.));
    let baseShade=stone*(deepLamp(q,bn)+castLight)*(1.-.44*damp);
    var paving=(baseShade+exchangeGlint(q,bn)*damp*1.4)*min(pool,.19+.81*shadow);
    if(!wall){
      let puddle=smoothstep(.53,.74,slag.a+.24*grain.b+.07*bevel);
      let r=reflect(normalize(q-camera.at),normalize(vec3f(.17*bn.x,1.,.17*bn.z)));
      let deltaLamp=vec3f(sign(q.x)*select(1.27,3.43,abs(q.x)>1.38),2.3,-1.4)-q;
      let sheen=vec3f(9.8,4.31,1.27)*copperReflection(r,deltaLamp,15.);
      let wash=vec3f(.09,1.78,2.04)*copperReflection(r,vec3f(-1.4,4.,-5.5)-q,9.);
      paving=paving*mix(vec3f(.68,.74,.81),vec3f(.37,.41,.5),puddle)+(sheen+wash)*(.19+.81*puddle)*bevel*pool;
      // Recessed iron drains follow the two worn cart tracks. Broken lamp
      // streaks stay on the wet low stones rather than the high joints.
      let path=abs(abs(q.x)-2.26);
      let dampTrack=(1.-smoothstep(.08,.69,path+.22*(slag.b-.5)))*bevel;
      let shine=pow(max(.0,1.-abs(r.y)),3.);
      paving*=mix(vec3f(.68,.74,.87),vec3f(1.14,.92,.72),dampTrack);
      let reflected=abs(abs(q.x)-mix(1.27,3.43,step(2.31,abs(q.x)))+.18*(grain.r-.5));
      paving+=vec3f(1.,.442,.117)*exp(-6.*reflected)*(.08+.93*puddle)*(.09+.43*shine)*bevel*pool;
      let drain=abs(abs(q.x)-.96);
      if(drain<.126){
        let grate=abs(fract(9.*q.z)-.5);
        let lip=abs(drain-.093);
        paving=vec3f(.012,.013,.019)+vec3f(.123,.077,.041)*smoothstep(.22,.33,grate)*grain.b;
        if(lip<.018||abs(fract(q.z*1.5)-.5)<.044){paving=vec3f(.39,.197,.067)*(.19+grain.b)*pool;}
      }
      let crates=max(6.39-abs(q.x),abs(q.z-2.)-3.13);
      let boxes=max(3.98-abs(q.x),abs(q.z+2.05)-.57);
      let posts=length(vec2f(abs(abs(q.x)-2.35)-1.45,q.z+1.37))-.13;
      paving*=.18+.82*smoothstep(.0,.44,min(posts,min(crates,boxes)));
    }
    if(q.y<.13&&bank<.14){
      // Cross currents, spreading wave fronts from both spillways and a drowned stone ledge.
      let t=floor(camera.time*16.)/16.;let p=(floor(q.xz*48.)+.5)/48.;let waterPoint=vec3f(p.x,0.,p.y);
      let a=p-vec2f(-4.18,-6.53);let b=p-vec2f(-2.95,-6.27);
      let da=length(a);let db=length(b);let hits=min(da,db);
      let swell=textureSampleLevel(raceSwell,repeatSampler,p*vec2f(.152,.31)-t*vec2f(.026,.077),0.);
      let drift=textureSampleLevel(raceSwell,repeatSampler,p*vec2f(.33,.78)+t*vec2f(.028,-.118)+.05*swell.rg,0.);
      let wave=sin(vec2f(da*14.,db*17.)-t*vec2f(5.,6.)+swell.b*2.);
      let chop=(swell.rg-.5)*vec2f(.24,.4)+(drift.rg-.5)*vec2f(.14,.27)+.13*(a*wave.x/(.25+da*da)+b*wave.y/(.25+db*db));
      let ripple=normalize(vec3f(chop.x,1.,chop.y));
      let view=normalize(waterPoint-camera.at);let bounce=reflect(view,ripple);
      let skim=inkPower3(1.-saturate(-dot(view,ripple)));
      let waterline=-bank-.02;
      let bed=p+.27*view.xz-.21*chop;
      let ledge=1.-smoothstep(.04,.48,waterline-.16*dot(view.xz,vec2f(sign(p.x),1.))+.12*chop.y);
      let cut=abs(fract(bed*vec2f(2.,2.6))-.5);
      let stoneBed=.28+.72*(1.-smoothstep(.447,.49,max(cut.x,cut.y)));
      let lightNet=textureSampleLevel(raceSwell,repeatSampler,bed*.38+.078*drift.rg+vec2f(.01,-.045)*t,0.);
      let caustic=smoothstep(.76,1.,lightNet.a)*(.25+.75*drift.a);
      var race=mix(vec3f(.002,.024,.039),vec3f(.008,.121,.134),swell.b*.66+drift.b*.34);
      race+=vec3f(.018,.097,.083)*caustic;
      race=mix(race,vec3f(.078,.158,.127)*stoneBed*(.48+lightNet.b+.97*caustic),ledge*.85);
      race*=.29+.71*smoothstep(.01,.24,waterline);
      // Project the wheel, buckets, spokes and hanging lights along the reflected ray.
      let reach=(-6.8-p.y)/min(-.06,bounce.z);
      let mirror=waterPoint.xy+bounce.xy*reach-vec2f(0.,4.);
      let radius=length(mirror);let wheel=abs(radius-2.68);
      let tooth=cos(12.*(atan2(mirror.y,mirror.x+.0001)-t*.24));
      let metal=exp(-13.*wheel)+(.27+.52*smoothstep(.94,1.,tooth))*step(radius,2.69)*smoothstep(.1,.86,tooth);
      let spill=exp(-2.3*abs(mirror.x+4.18))+.55*exp(-3.*abs(mirror.x+2.8));
      race+=vec3f(.066,.161,.194)*skim;
      race+=(vec3f(.115,.47,.52)*spill*(.22+.73*drift.b)+vec3f(.62,.288,.081)*metal)*smoothstep(.0,.8,reach)*(.38+skim);
      let lamp=p+bounce.xz*(2.25/max(.09,bounce.y));
      let off=vec2f(abs(lamp.x)-1.27,lamp.y+1.4);
      let halo=1./(1.+dot(off*vec2f(1.8,1.),off*vec2f(1.8,1.)));
      race+=vec3f(1.3,.51,.115)*(.15*halo+halo*halo*halo);
      let crest=drift.b+.3*swell.b+.07*(wave.x+wave.y);
      let wake=exp(-1.12*hits)+.39*exp(-12.*max(0.,waterline));
      let foam=smoothstep(1.13,1.32,crest+wake+.21*drift.a)+.6*(1.-smoothstep(.004,.03+.026*swell.b,waterline));
      race=mix(race,vec3f(.48,.79,.76)*(.4+.65*drift.a),saturate(foam));
      paving=select(race,vec3f(.39,.191,.062)*(.5+worn),bank>-.02);
    }else if(q.y>.18){
     let seep=tradeMap(st*vec2f(.19,.043));
     let streak=smoothstep(.47,.79,seep.r+.33*slag.b);
     paving=(baseShade+stone*vec3f(.27,.188,.158))*(1.-.51*streak);
     let above=q.y-.45;
     let row=floor(above/2.53);let arc=vec2f(fract(face*.49+row*.48)-.5,fract(above/2.53));
     let pit=max(length(vec2f(arc.x,max(0.,arc.y-.38)*1.32))-.31,.04-arc.y);
     if(roof){paving=stone*vec3f(.146,.115,.113)*(.46+.76*slag.a);}
     if(!roof&&q.y<9.2&&q.y>1.2&&(q.z< -9.||abs(q.x)>8.25||q.z>6.)){
       let seed=fract(floor(face*.49+row*.48)*.37+row*.67);
       let home=.13+.87*smoothstep(.26,.62,seed);
       let window=mix(vec3f(1.54,.48,.12),vec3f(1.34,.78,.33),seed)*home*(.88+.12*sin(camera.time*4.+seed*10.));
       let dome=atan2(arc.x,max(.001,arc.y-.38));
       let seam=select(fract(arc.y*8.),fract(dome*3.5+.5),arc.y>.38);
       let spill=exp(-max(0.,pit)*11.);
       let halo=exp(-4.*length(arc-vec2f(0.,.32)));
       paving+=window*stone*(spill*.94+halo*1.9);
       paving*=.35+.65*smoothstep(.0,.26,1.-arc.y);
       if(pit<.075){
        let key=smoothstep(.015,.085,min(seam,1.-seam)+.042*(grain.b-.5));
        paving=(vec3f(.093,.054,.038)+.145*window)*(.32+.68*key)*(.43+grain.b)*(.42+.58*smoothstep(.0,.043,pit));
       }
       if(pit<0.){
        let door=abs(arc.x)+.0;
        let plank=fract(arc.x*16.);
        paving=vec3f(.016,.009,.009)*(.45+grain.b)*(.33+.67*smoothstep(.0,.12,plank))+window*.115*exp(-5.*door);
        if(door<.146&&arc.y<.466&&arc.y>.143){
         let pane=abs(fract((arc.y-.143)*6.2)-.5);
         let shutter=seed<.57&&arc.x<.044||seed>.84&&arc.y>.34;
         let grille=door<.012||door>.128||pane>.456||shutter;
         paving=window*select(.35+.54*grain.a+.29*arc.y,.056,grille)+vec3f(.009,.007,.006);
        }
        if(arc.y>.498&&abs(pit+.113)<.012){paving+=vec3f(.085,.047,.021);}
       }
       if(arc.y<.073||arc.y>.96){paving=vec3f(.036,.019,.016)*(.28+grain.b)*select(.34,1.6,arc.y>.051&&arc.y<.073);}
     }
    }
    if(wall){
      let depthFog=smoothstep(6.,18.,distance(camera.at,q));
      let soot=smoothstep(4.8,10.,q.y);
      if(roof){
       let rib=abs(fract(q.z*.25)-.5);
       let seam=abs(fract(q.x*.5)-.5);
       paving*=.36+.64*smoothstep(.042,.135,rib);
       if(rib<.046||seam<.034){paving=vec3f(.091,.049,.022)*(.39+grain.b)*(.56+.44*cos(rib*123.));}
      }
      paving=mix(paving*mix(vec3f(.78,.74,.83),vec3f(.29,.35,.51),soot),vec3f(.027,.044,.067),depthFog*.38);
      paving+=vec3f(.004,.032,.044)*exp(-.094*abs(q.x+2.)-.20*abs(q.z+7.));
    }
    return shadePrint(vec4f(paving,distance(camera.at,q)));}
  // Displaced bedding planes continue around corners. Dark recessed shale,
  // narrow pale seams and projecting sun-bleached caps share rock grain.
  let a0=c.at;
  let slope=1.-smoothstep(.52,.93,c.normal.y);
  let cliff=max(slope,smoothstep(5.5,10.,a0.y));
  // Dry river bed. The two old tracks of the wash lose their edge where
  // the finer dust has drifted across the heavier red alluvium.
  let uv=a0.xz;
  let basin=grained(uv*.00089);
  let bank=grained(uv*.0036+vec2f(.37,.82));
  let chips=grained(uv*.014);
  let stipple=grained(uv*.049);
  let edgeD=basinEdge(uv);
  let dist=distance(camera.at,c.at);
  let swirl=uv+basin*.42+.085*bank;
  let tile=swirl*.0078125;

  let uv2=vec2f(.8*uv.x+.6*uv.y,.8*uv.y-.6*uv.x)*.0044375+vec2f(.29,.36);
  let footprint=max(length(dpdx(tile)),length(dpdy(tile)))*f32(textureDimensions(dryWash,0).x);
  // Four extra mip levels across the middle distance. Keep the near field unchanged.
  let farMix=smoothstep(5.,20.,dist);
  let limit=min(9.,f32(textureNumLevels(dryWash))-1.);
  let lod=clamp(log2(max(1.,footprint))-.35+4.*farMix,0.,limit);
  let clayUV=a0.xz/62.4;
  let claySpan=max(length(dpdx(clayUV)),length(dpdy(clayUV)))*1024.;
  let geo=normalize(c.normal);
  var groundN=geo;var earth=vec3f();
  if(cliff<1.){
  let A=washRead(tile,uv2,lod);
  let layer=A.rgb;
  let macro=A.large;
  let fieldNoise=1.47*basin.x+.82*bank.x+.53*chips.x+.28*stipple.x;
  let spice=(macro.g-.53)*2.1+(layer.g-.53)*2.3;
  let radius=length(uv);
  let w=min(edgeD-2.05,radius-8.55)+fieldNoise+.38*spice;
  let loose=smoothstep(-1.55,1.25,w);
  let gravel=1.-smoothstep(.18,1.69,abs(w+.46*bank.y));
  let plate=smoothstep(-.39,.31,basin.y+bank.y*.75+.42*chips.y+.35*spice);
  let ripples=(layer.g-.53)*.9+(macro.g-.53)*.62;
  let cracks=(layer.r-.52)*1.13+(macro.r-.52)*.54;
  // Snap the clay sample position but retain continuous gradients for mip selection.
  let clayLevel=clamp(round(log2(max(1.,claySpan))+4.*farMix),0.,9.);
  let cl=min(i32(clayLevel),i32(textureNumLevels(pointClay))-1);
  let cn=vec2i(textureDimensions(pointClay,cl));
  let cp=vec2i(fract(clayUV)*vec2f(cn));
  let tex=textureLoad(pointClay,cp,cl).rgb;
  let clayColor=pow(tex,vec3f(2.2));
  var cx=tex.g;var cz=tex.g;
  if(dist<20.){
  cx=textureLoad(pointClay,select((cp+vec2i(1,0)),vec2i(),(cp+vec2i(1,0))>=cn),cl).g;
  cz=textureLoad(pointClay,select((cp+vec2i(0,1)),vec2i(),(cp+vec2i(0,1))>=cn),cl).g;
  }
  let clayNormal=normalize(c.normal+vec3f(tex.g-cx,0.,tex.g-cz)*1.8);
  let dust=mix(vec3f(.39,.165,.072),vec3f(.64,.377,.174),clamp(.51+basin.x+.74*bank.y+.31*chips.x,0.,1.));
  let loam=mix(vec3f(.23,.084,.036),vec3f(.438,.214,.094),smoothstep(-.6,.45,basin.y+chips.x+.44*bank.x));
  let packed=mix(clayColor*vec3f(.97,1.26,1.17),loam,.43+.45*farMix);
  let tracks=1.-smoothstep(.09,.4,abs(edgeD+.29*basin.x+.128*bank.x-.92));
  let scrub=mix(packed,dust,.23+.39*plate);
  let bed=mix(scrub,dust,.61*loose)*(1.-.14*tracks*(1.-loose));
  let chipsDark=(layer.b-.52)+.86*(macro.b-.52);
  let vein=clamp(.45*loose+.74*plate-.21,0.,1.);
  let wear=mix(cracks,ripples,vein)+chipsDark*(.56+1.22*gravel+.34*plate);
  let soil=max(vec3f(.021),mix(bed,vec3f(.238,.113,.048),gravel*(.31+.4*chips.y))*(1.+clamp(wear+.12*stipple.y*(1.-farMix)+.22*bank.x,-.74,.64)));
  // Finite differences in the packed wind, silt and gravel relief atlas.
  let dx=A.du;
  let dz=A.dv;
  let scale=vec3f(1.-vein,vein,.57+gravel)*1.02*(1.-smoothstep(6.,32.,dist));
  let bump=normalize(mix(clayNormal,normalize(c.normal),.57+.43*farMix)+vec3f(-dot(dx,scale),0.,-dot(dz,scale)));
  groundN=bump;earth=soil;
  }
  // Stratification, not just the two PBR layers, only contributes on rock.
  if(cliff>0.){
  let grainA=grained((a0.xz+vec2f(a0.y*.18,a0.y*.29))*.021);
  let h=a0.y+.42*sin(a0.x*.17+a0.z*.092)+.14*sin(a0.z*.41-a0.x*.27)+grainA.x*.115;
  let seam=fract(h*.205);
  let band=fract(h*.74+.12*sin(h*1.47));
  let pale=smoothstep(.76,.8,seam)*(1.-smoothstep(.945,.98,seam));
  let ledge=mix(smoothstep(.02,.065,band)*(1.-smoothstep(.105,.15,band)),.085,smoothstep(38.,110.,dist));
  let shale=1.-smoothstep(.023,.079,seam);
  let chalk=vec3f(.76,.346,.114);
  let rust=mix(vec3f(.305,.058,.034),vec3f(.54,.144,.058),stovePool[512u+u32(clamp(floor(h*1.58)+8192.,0.,16384.))].w);
  let stone=mix(rust,chalk,.42*pale+.36*ledge+.18*(1.-slope))*(1.-.45*shale);
  let flutes=grained(vec2f(a0.x*.023+a0.z*.031,a0.y*.003)).x;
  let relief=.74+.34*flutes+.16*grainA.y+.67*clamp(s.color.r,0.,.71);
  // Bedrock strata protrude along the local uphill direction. The flanks of a
  // shelf point toward and away from the sky even on a near-vertical wall.
  let shelfAxis=vec3f(0,1,0)-geo*geo.y;
  let ridges=.28*(smoothstep(.014,.065,band)-2.*smoothstep(.065,.109,band)+smoothstep(.109,.16,band));
  let crackEdge=.22*(smoothstep(.005,.028,seam)-smoothstep(.028,.084,seam));
  let cliffN=normalize(mix(s.normal,geo,.67*farMix)-shelfAxis*(ridges+crackEdge)*(1.-smoothstep(31.,115.,dist)));
  groundN=normalize(mix(groundN,cliffN,cliff));
  earth=mix(earth*vec3f(1.04,.83,.77),mix(stone*relief,vec3f(.59,.187,.081)*(.88+.21*flutes-.33*shale),smoothstep(16.,47.,a0.y)),cliff);
  }
  sandReceiver=true;
  let earthPixel=lit(Lit(earth,c.at,groundN,mix(.95,s.roughness,cliff),s.metalness*cliff,vec3f())).rgb;
  let pilot=pilotShade(c.at);
  let shaded=stoveSpill(c.at,groundN,earth)+earthPixel*mix(.16,1.,plumeLight(c.at))*coachContact(c.at,false)*(1.-pilot*vec3f(1.,.86,.68)*select(1.,mix(.12,1.,sunOf),sunHas.w>.5));
  let print=shadePrint(vec4f(shaded.rg,-max(.0001,shaded.b),dist));
  return vec4f(select(print.r,-abs(print.r),pilot>.5),print.gba);
}
// The escarpment shades the wash below.
fn castShadow(c: VertexOutput) -> bool { return c.at.y > .28; }
`;

;$run.rule=2;$module("land/ground.js",$m,{"game":true});
