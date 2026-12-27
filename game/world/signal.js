import{havingAt as $havingAt,module as $module,random as $random,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./signal.js";$run.rule=3;const $s0=$site("signal.js",26,0),$s1=$site("signal.js",82,1);import {job} from "./freight.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
import {bedHeight} from "./bedHeight.js"
export const schema={panels:"u16",riseSeconds:'range',ventAge:'f32',pullAge:'f32',pulled:'time',site:'u8',up:'time',down:'time',lift:'f32',shine:'f32'}
export const local=['panels','ventAge','pullAge','lift','shine']

export const starts={riseSeconds:{value:9,min:5,max:18}}
export function starterRadius(k){return k.round?10:26}
export function risingText(s){return 'LIFT RISING · '+Math.max(1,Math.ceil(s.up+s.riseSeconds.value-time.now))+'s'}
export function callLift(s,pilot){
 const now=time.now
 if(s.up>now){s.up=now;if(!pilot)s.down=now+s.riseSeconds.value+40}
 if(s.down-now<(pilot?14:12))s.down=now+(pilot?40:32)
}
export function live(t){return t.signal&&time.now>=t.signal.up+t.signal.riseSeconds.value&&time.now<t.signal.down-.85}
function ease(v){const x=Math.min(1,Math.max(0,v));return x*x*(3-2*x)}
function hoist(u){
 if(u<=0)return 0
 if(u>=1)return 1
 const step=Math.floor(u*4),v=u*4-step
 
 return Math.min(1.003,(step+1.022*ease(v/.84)-.022*ease((v-.84)/.12))*.25)
}
function calledOnFoot(t,s){
 for(const p of $havingAt($s0, 'walk','kit','at')){
  if(p.at.space!==1)continue
  const destination=job(p.kit)?.site===s.site
  if(!destination&&s.site!==1)continue
  const radius=destination?32:starterRadius(p.kit)
  if(Math.hypot(p.at.x-t.at.x,p.at.z-t.at.z)<radius)return true
 }
 return false
}
function schedule(t,s,now,span){
 
 if(s.down&&calledOnFoot(t,s))callLift(s,false)
 if(s.down&&now<s.down)return
 let wait=0
 if(s.down)wait=72+62*($random()+$random())+31*$random()-span+1.1
 else if(s.site!==1)wait=$random()*98
 s.up=now+wait
 s.down=s.up+span-1.1+24+$random()*31
}
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 const s=t.signal,now=time.now,span=s.riseSeconds.value
 const y=bedHeight(t);if(Math.abs(t.at.y-y)>.005)t.at.y=y
 if(s.site===10){
  if(!s.down){s.up=now+86400;s.down=s.up+60}
  if(s.pulled&&s.down-now<60)s.down=now+3600
 }else schedule(t,s,now,span)
 const pull=s.pulled?Math.min(2,now-s.pulled):2;if(s.pullAge!==pull)s.pullAge=pull
 const age=now-s.up,remain=s.down-now,u=(age/span-.10)/.9
 const lift=Math.min(hoist(u),remain<.96?ease(remain/.96):1.01)
 const phase=(age-span)%(2.36+s.site*.081)
 const flash=!live(t)?0:s.site===1?Math.max(0,1.7-Math.abs(phase-.38)*4.4,1.15-Math.abs(phase-1.16)*3.4):Math.max(0,1-Math.abs(phase-.24)/.24, .78-Math.abs(phase-.82)/.27)
 const cam=mainCamera?.at
 const panels=lift<=0||cam?.space!==1?0:(cam.x-t.at.x)**2+(cam.z-t.at.z)**2<400?256:1
 $run.rule=2;if(s.panels!==panels)s.panels=panels;$run.rule=$r;
 if(s.lift!==lift)s.lift=lift
 if(s.shine!==flash)s.shine=flash
 const stage=age<0?-1:u<0?0:u>=1?5:1+Math.floor(u*4)
 const hit=stage===0?age:stage<0?10:(u*4-stage+1)*span*.225
 const vent=hit>=0&&hit<1.15?hit:-1
 if(s.ventAge!==vent)s.ventAge=vent
 const eye=mainCamera?.at,nearby=eye?.space===1&&(eye.x-t.at.x)**2+(eye.z-t.at.z)**2<85**2
 const moving=nearby&&stage>=0&&stage<5
 $run.rule=2;if(moving&&!t.ramLoop)t.ramLoop=sound(tape.drive,t,{rate:.61,gain:.84,loop:true})
 if(!moving&&t.ramLoop){t.ramLoop.stop(.28);t.ramLoop=null};$run.rule=$r;
 if(t.ramStage!==stage){
  t.ramStage=stage
  $run.rule=2;if(nearby&&hit<.38){
   sound(stage===0?tape.vent:tape.load,t,{gain:stage===5?1.6:1,rate:stage===5?.57:.76})
   if(stage>0)sound(stage===5?tape.seat:tape.valve,t,{gain:1,rate:.73+stage*.04})
  };$run.rule=$r;
 }
}finally{$run.rule=$r;$run.thing=$t}}
export const vertexCount=54
export const instances='signal_panels'
export const bounds=26
export const textures={liftFine:{source:'cdn/value.11e339404407bd06e5e012afeaa6615b9d61cd2e8ce42055a328922e98a324d2.png',format:'rgba8unorm'},liftForm:{source:'cdn/value.1d1b65f5aba0d10da5bf56edaf627dea09feb86c554265e9e61e15238eb32d14.png',format:'rgba8unorm'},poleViews:{source:'cdn/value.4a139849d56c66579639c79beaecf65dc6636fa512252adaed685bd86d009024.png',format:'rgba8unorm'}}
export const liftRoots=$havingAt($s1, 'signal','at')
export const buffers={liftParts:()=>90*80,liftGrid:()=>90*289*16,liftSpray:()=>1940*16}
export const shader=`
struct LiftPart{center:vec4f,right:vec4f,up:vec4f,front:vec4f,tile:vec4f}
var<storage,read_write> liftParts:array<LiftPart>;
fn solveLift(index:u32){
 if(index>=90u||index/9u>=liftRoots_count()){return;}
 let k=liftRoots_k(index/9u);let j=index%9u;let i=array<u32,9>(0u,1u,1u,1u,2u,3u,4u,5u,1u)[j];let lift=signal_lift(k);
 if(lift<=0.){return;}
 let h=array<f32,9>(.56,2.97,4.97,6.94,8.85,10.5,.24,.50,2.22)[j]-select(12.*(1.-lift),1.5*(1.-smoothstep(.71,1.,lift)),i>=4u);
 let w=array<f32,6>(2.66,2.52,1.95,2.22,2.05,1.22)[i];
 let age=signal_pullAge(k);let angle=select(0.,-.43+1.63*clamp(min(age*6.,(1.2-age)*3.),0.,1.),i==5u);
 let cs=cos(angle);let sn=sin(angle);let spin=mat3x3f(vec3f(cs,sn,0),vec3f(-sn,cs,0),vec3f(0,0,1));
 let p=toWorld(vec3f(select(0.,1.92,i>=4u),h,0),k)+spin*vec3f(0,select(0.,.28,i==5u),0);
 let r=transpose(spin)*(camera.at-p);let d=r/max(.00001,dot(abs(r),vec3f(1.)));
 let want=8.*select(d.xz,(1.-abs(d.zx))*select(vec2f(-1.),vec2f(1.),d.xz>=vec2f(0.)),d.y<0.);
 let addr=9u*(u32(signal_site(k))-1u)+j;
 let old=liftParts[addr];let prev=old.tile.xy-17.*floor(old.tile.xy/17.)-8.;
 let known=old.center.w==w;
 let uv=select(round(want),prev,(abs(want-prev)<vec2f(.68)) & vec2<bool>(known));
 let y=8.-abs(uv.x)-abs(uv.y);let xz=select(uv,(8.-abs(uv.yx))*sign(uv),y<0.);
 let f=normalize(vec3f(xz.x,y,xz.y));let u=normalize(select(vec3f(f.z,0.,-f.x),vec3f(1,0,0),abs(f.y)>.9999));let b=cross(f,u);
 let fine=(i==0u||i>=4u)&&distance(camera.at,p)<select(7.,8.,known&&old.tile.x>=17.);
 let tile=uv+8.+vec2f(select(0.,17.,fine),17.*select(f32(i),max(0.,f32(i)-3.),fine));
 let close=distance(camera.at,toWorld(vec3f(),k))<=select(14.,16.,known&&old.up.w>.5);
 liftParts[9u*(u32(signal_site(k))-1u)+j]=LiftPart(vec4f(p,w),vec4f(spin*u,angle),vec4f(spin*b,select(0.,1.,close)),vec4f(spin*f,frameWidth(p,w)),vec4f(tile,cs,sn));
}
// Every 16x16 panel shares 17x17 real depth corners. Only close wells
// need relief; a workgroup covers one part, not a copy for each triangle.
var<storage,read_write> liftGrid:array<vec4f>;
fn liftCorners(i:u32){
 let id=i/64u;if(id>=90u||id/9u>=liftRoots_count()){return;}
 let k=liftRoots_k(id/9u);let spray=i%576u;if(spray<97u){prepSpray(k,spray);}
 if(signal_lift(k)<=0.){return;}
 let part=9u*(u32(signal_site(k))-1u)+id%9u;
 let row=liftParts[part];if(row.up.w<.5){return;}
 let tile=vec2i(row.tile.xy);
 for(var j=i%64u;j<289u;j+=64u){
  let grid=vec2i(i32(j%17u),i32(j/17u));let uv=vec2i(grid.x,16-grid.y);
  var z=0.;
  if(tile.x>=17){z=textureLoad(liftForm,(tile-vec2i(17,0))*144+clamp(uv*10-8,vec2i(),vec2i(143)),0).a;}
  else{z=textureLoad(poleViews,tile*80+min(uv*5,vec2i(79))+vec2i(1360,0),0).a;}
  let q=vec2f(grid)/16.-.5;
  let delta=row.right.xyz*q.x+row.up.xyz*q.y+row.front.xyz*select(0.,z-.5,z>0.);
  liftGrid[part*289u+j]=vec4f(row.center.xyz+delta*row.center.w,0.);
 }
}
struct VertexOutput{at:vec3f,edge:vec3f,@interpolate(flat) base:vec4f,axis:vec3f}
fn vertex(v:VertexInput,k:Thing,patchIndex:u32)->VertexOutput{
 let cell=v.vertexIndex/6u;
 if(signal_lift(k)<=0.){return VertexOutput(camera.at,vec3f(),vec4f(),vec3f());}
 let part=9u*(u32(signal_site(k))-1u)+cell%9u;let row=liftParts[part];let close=row.up.w>.5&&!inspectingInk();
 if(patchIndex>0u&&!close){return VertexOutput(camera.at,vec3f(),vec4f(),vec3f());}
 var q=frameCorner(v.vertexIndex);let p=row.center.xyz;let w=row.center.w;let tile=row.tile.xy;let angle=row.right.w;
 let f=row.front.xyz;let u=row.right.xyz;let b=row.up.xyz;
 var scale=w;var at=p+(u*q.x+b*q.y)*w;
 if(close){
  let grid=vec2u(q+.5)+vec2u(patchIndex%16u,patchIndex/16u);
  q=vec2f(grid)/16.-.5;scale=0.;
  at=liftGrid[part*289u+grid.y*17u+grid.x].xyz;
 }
 return VertexOutput(at,vec3f(q,row.front.w),row.tile,f*scale);
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.edge,1u);}
 let t=vec2i(c.base.xy)*80+clamp(vec2i((c.edge.xy*vec2f(1,-1)+.5)*80.),vec2i(0),vec2i(79));
 var a:vec4f;var b:vec4f;
 if(c.base.x>=17.){
  let local=vec2i((c.edge.xy*vec2f(1,-1)+.5)*160.)-8;
  if(any(local<vec2i())||any(local>=vec2i(144))){discard;}
  let coord=(vec2i(c.base.xy)-vec2i(17,0))*144+local;
  a=textureLoad(liftFine,coord,0);b=textureLoad(liftForm,coord,0);
 }else{
  a=textureLoad(poleViews,t,0);b=textureLoad(poleViews,t+vec2i(1360,0),0);
  // Resolve narrow edges from the same octahedral print. Carry colour,
  // depth and normal as one sample; never bleed from an adjacent pose.
  if(a.a<.5 && dot(c.at-camera.at,c.at-camera.at)>900.){
   let lo=vec2i(c.base.xy)*80;
   for(var j=0u;j<4u;j++){
    let q=clamp(t+array<vec2i,4>(vec2i(1,0),vec2i(-1,0),vec2i(0,1),vec2i(0,-1))[j],lo,lo+79);
    let cand=textureLoad(poleViews,q,0);
    if(cand.a>=.5){a=cand;b=textureLoad(poleViews,q+vec2i(1360,0),0);break;}
   }
  }
 }
 if(a.a<.5){discard;}
 let raw=b.rgb*2.-1.;let cs=c.base.z;let sn=c.base.w;let n=printNormal(vec3f(cs*raw.x-sn*raw.y,sn*raw.x+cs*raw.y,raw.z));let pos=c.at+c.axis*(b.a-.5);
 let metal=pow(a.rgb,vec3f(2.2));let stock=round((a.a*255.-175.)/20.);let glass=stock>3.5;
 let polished=stock>1.5;let gloss=select(.59,.415,polished);let alloy=select(.13,select(.61,.77,polished),stock>.5);
 let v=normalize(camera.at-pos);let skyR=reflect(-v,n);let rim=inkPower4(1.-saturate(dot(n,v)));
 let reflected=mix(vec3f(.22,.084,.031),vec3f(.45,.54,.59),smoothstep(-.13,.27,skyR.y));
 let glint=select(metal*.048+reflected*(.021+.18*rim)*(.17+alloy),vec3f(.34,.51,.61)+vec3f(15.,14.,10.)*signal_shine(c.thing),glass);
 faceNormal(n);brassRadius=select(.019,.011,c.base.x>=17.);return printDepth(printLighting(Lit(metal,pos+n*.008,n,gloss,alloy,glint)),pos);
}`

;$run.rule=2;$module("signal.js",$m,{"step":"each","game":true});
