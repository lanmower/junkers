import{detail,mainCamera}from"../../spawn/draw/gpu.mjs";import{canvas}from"../../spawn/device/device.mjs";import{me}from"../../spawn/net/players.mjs";import{drop as $drop,havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./yard.js";$run.rule=3;const $s0=$site("yard.js",25,0),$s1=$site("yard.js",41,1);import {startIron,finishIron} from "./detailYard.js"
import {detail as fittings,flushMill,closeInk} from "./detailYard.js"
import {heldView} from "./heldView.js"
export const schema={flash:'f32',start:"u32",p0:'u16',p1:'u16',p2:'u16',p3:'u16',p4:'u16',p5:'u16',p6:'u16',p7:'u16',p8:'u16',p9:'u16',p10:'u16',p11:'u16',tile:'u16',cells:'u32',side:'u8'}
export const local=true
const patches=[[-3.6973, 2.8118, -0.79, 4.5131], [-0.0173, 2.8847, -0.955, 4.52], [3.6408, 3.1795, -0.725, 4.4551], [-3.1945, 8.0302, -0.675, 3.192], [-0.0174, 7.8603, -0.79, 3.3565], [3.638, 8.2756, -0.62, 3.8114], [-3.6973, 2.8115, 1.6157, 4.7013], [0.0008, 2.8532, 1.7075, 4.6713], [3.2804, 2.992, 1.1432, 4.1978], [-3.1839, 8.0302, 0.425, 3.0456], [-0.0368, 7.8603, 0.815, 3.3608], [2.8965, 7.6507, 0.09, 2.8759], [-3.0139, 1.7292, -0.6261, 3.2875], [0.0506, 0.1457, -3.453, 7.99], [2.7785, 3.106, -2.3708, 4.6992], [-0.0794, -0.0991, 3.5645, 7.8274], [0.5904, 9.4671, -2.3708, 5.1859], [2.6138, 9.6733, -1.171, 4.4375], [-3.2936, 2.6495, 1.6086, 4.3644], [0.0506, 0.7369, 2.8928, 6.8514], [3.3597, 2.908, 1.0138, 4.1849], [-2.5384, 6.125, 0.6, 0.825], [0.5343, 9.3787, 2.3533, 5.2255], [2.6084, 9.7193, 2.2498, 4.9354], [-3.0784, 1.8365, -2.6819, 4.3724], [-0.079, 1.8817, -2.9166, 4.5214], [2.9991, 2.0577, -2.6189, 4.1344], [-3.5234, 5.8686, -2.3026, 4.0182], [-0.034, 6.593, -2.7634, 4.9437], [3.6085, 5.5363, -2.8697, 4.1403], [-3.3563, 0.6453, 1.6157, 3.081], [0.0442, 1.7072, 1.7575, 3.8011], [3.3437, 1.7222, 1.0209, 3.2249], [-2.5155, 6.1585, 0.3844, 2.2476], [-0.0526, 5.9188, 0.8389, 3.1423], [2.7267, 5.5934, 0.9979, 2.4269], [-3.6445, 3.2329, -2.1234, 4.2717], [-0.0697, 0.9922, -2.1532, 3.0158], [3.6445, 3.2329, -2.1402, 4.2628], [-3.6445, 8.7714, -2.1424, 4.2642], [0.0697, 10.9313, -2.1677, 3.0905], [3.6445, 8.7714, -2.1424, 4.2647], [-3.6445, 3.2286, 2.1824, 4.3764], [-0.0697, 0.9922, 2.21, 3.0604], [3.6445, 3.2286, 2.1824, 4.2894], [-3.6445, 8.7671, 2.1802, 4.2874], [0.0697, 10.9313, 2.2077, 3.1212], [3.6445, 8.7671, 2.1802, 4.3745], [-3.6445, 3.2329, -2.1234, 4.2717], [-0.0697, 0.9922, -2.1532, 3.0158], [3.6445, 3.2329, -2.1402, 4.2628], [-3.6445, 8.7714, -2.1424, 4.2642], [0.0697, 11.0078, -2.17, 3.116], [3.6445, 8.7714, -2.1424, 4.2647], [-3.4997, 3.2286, 2.6749, 4.645], [-0.0411, 3.0845, 3.0, 4.5252], [3.4997, 3.2286, 2.6749, 4.645], [-3.4997, 8.7671, 2.6727, 4.6409], [0.0, 8.9489, 3.0, 4.4869], [3.5153, 8.7671, 2.6727, 4.6327]]
export const bounds=228
export const textures={boilerPlate:{source:"cdn/value.f52bd8bf753b73d9940202e923a419c839de72e9cfc6ebd61b4ac293aaf60a3a.png",format:"rgba8unorm"},soukGrain:{source:"cdn/value.0661ee4062a8073c2c7de107e4c748eed1eeee8d7e0acb20c223852d53224daa.png",format:"rgba8unorm"},hammerRelief:{source:"cdn/value.a76f817b45283f483429e8e98de4be610d89f9273abf7ad15acfa5f2db99c9ec.png",format:"rgba8unorm"},wreckIndex:{source:'cdn/value.7c86fa3c8b343fa961ebf733c0b73a6aa1748eb5d9e2fdf1e41524697bc510ca.png',format:'rgba8unorm'},wreckSpan:{source:'cdn/value.c6a2a52804d89a6527a13135d811b970f53b25cddb0acfd9cefdb9f1d0d4b918.png',format:'rgba8unorm'}}
export const vertexCount=6
export const instances='yard_cells'
let warmMill=0,lastYardEye=null,heldFocus=0


let opening=0,pendingFirst=false
export function refreshYard(cam){const $r=$run.rule,$t=$run.thing;try{startIron();$run.rule=2;drawYard(cam);finishIron();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function drawYard(cam){const $r=$run.rule,$t=$run.thing;try{if(!cam)return;
 const inBay=cam.space===2&&cam.x>10
 const eye=mainCamera,rot=eye?.rotation,prevEye=lastYardEye
 const wire=!!eye?.eye?.wire
 
 
 const px=canvas.height/Math.max(.1,2*Math.tan(.5*eye.camera))
 if(px>heldFocus*1.10||px<heldFocus*.90)heldFocus=Math.max(96,Math.round(px/32)*32)
 let flash=0
 if(inBay)for(const p of $havingAt($s0, 'kit','player'))if(p.player===me&&p.shopBolt){let age=time.now-p.shopBolt;if(age<1.22)flash=1.22-age}
 $run.rule=2;if(rot&&(cam.space===1||cam.space===2&&warmMill>=4)){

  if(!pendingFirst&&prevEye&&prevEye.space===cam.space&&prevEye.flash===flash&&prevEye.capture===detail&&prevEye.focus===heldFocus&&prevEye.program===fittings&&prevEye.pages===patches&&prevEye.wire===wire&&prevEye.x===cam.x&&prevEye.y===cam.y&&prevEye.z===cam.z&&prevEye.pitch===rot.x&&prevEye.yaw===rot.y&&prevEye.bank===rot.z&&prevEye.fov===eye.camera&&prevEye.width===canvas.width&&prevEye.height===canvas.height&&prevEye.at<=time.now&&time.now-prevEye.at<.45)return
  const state=lastYardEye??={}
  state.space=cam.space;state.flash=flash;state.capture=detail;state.focus=heldFocus;state.program=fittings;state.pages=patches;state.wire=wire;state.x=cam.x;state.y=cam.y;state.z=cam.z;state.pitch=rot.x;state.yaw=rot.y;state.bank=rot.z;state.fov=eye.camera;state.width=canvas.width;state.height=canvas.height;state.at=time.now
 }else lastYardEye=null
 if(cam.space!==2)warmMill=0

 const surface=cam.space===1&&rot
 let distant=0
 pendingFirst=false
 const stage=surface&&opening++<20
 const sy=surface?Math.sin(rot.y):0,cy=surface?Math.cos(rot.y):1
 const sp=surface?Math.sin(rot.x):0,cp=surface?Math.cos(rot.x):1
 const slope=surface?Math.tan(eye.camera*.5)*Math.hypot(1,canvas.width/canvas.height):0,edge=Math.sqrt(1+slope*slope)
 for(const t of $havingAt($s1, 'wreck','at')){$run.thing=t;
 if(t.at.space!==cam.space||(cam.space===2&&(cam.x>10)!==(t.wreck.kind>=16))){if(t.yard)$drop(t, "yard");continue}
 if(t.flora)$drop(t, "flora");const x=cam.x-t.at.x,z=cam.z-t.at.z,y=cam.y-t.at.y-6*t.size.y,d2=x*x+z*z
 if(surface&&(t.wreck.kind>=5?d2>(t.yard?65025:55225):d2+y*y>(t.yard?67600:57600)*t.size.y*t.size.y)){if(t.yard)$drop(t, "yard");continue}
  if(surface){
   
   const forward=(x*sy+z*cy)*cp-y*sp,radius=t.wreck.kind>=22?15:t.wreck.kind>=5?110:21*Math.max(t.size.x,t.size.y,t.size.z)
   if(forward< -radius||Math.sqrt(Math.max(0,d2+y*y-forward*forward))>slope*forward+radius*edge){if(t.yard)$drop(t, "yard");continue}
  }
  if(stage&&d2>3600&&!t.yard&&!t.ironCache&&t.wreck.kind>=5&&distant++>=1){pendingFirst=true;continue}
  if(t.wreck.kind>=5){
   const a=t.rotation.y,ca=Math.cos(a),sa=Math.sin(a),C=Math.cos(t.rotation.z),S=Math.sin(t.rotation.z),u=ca*x-sa*z,v=cam.y-t.at.y
   fittings(t,(C*u+S*v)/t.size.x,(C*v-S*u)/t.size.y,(sa*x+ca*z)/t.size.z,heldFocus);if(t.wreck.kind===19&&t.yard&&t.yard.flash!==Math.fround(flash))t.yard.flash=flash;continue
  }
  const d=Math.sqrt(d2),r=Math.sqrt(d2+y*y)/t.size.y;const tile=heldView(t.yard?.tile,(Math.atan2(x,z)-t.rotation.y)*16/Math.PI,(Math.atan2(y,d)/Math.PI+.5)*11)
 
 
 const lodR=r*Math.max(1,Math.min(1.7,480/heldFocus))
 const prev=t.yard?.side||0,side=lodR<(prev===128?66:60)?128:lodR<(prev>=64?162:129)?64:lodR<(prev>=32?238:205)?32:16,cells=wire?1:side*side*(r<(t.yard?.cells===32768?33:29)?2:1)
 const close=r<(prev===40||prev===41?42:39)
 
 if(close){
 const a=t.rotation.y,ca=Math.cos(a),sa=Math.sin(a),k=t.wreck.kind,roll=t.rotation.z,C=Math.cos(roll),S=Math.sin(roll),u=ca*x-sa*z,v=cam.y-t.at.y
 const X=(C*u+S*v)/t.size.x,Y=(C*v-S*u)/t.size.y,Z=(sa*x+ca*z)/t.size.z
 
 
 
 if(r<(prev===41?16:13)&&fittings(t,X,Y,Z,heldFocus))continue
 
 const data=t.patchScratch??={tile,cells:38400,side:40};data.tile=tile;data.cells=wire?12:38400;let dirty=t.yard?.side!==40||t.yard.cells!==data.cells
 for(let i=0;i<12;i++){
 const p=patches[k*12+i],dx=X-p[0],dy=Y-p[1],dz=Z-p[2],key='p'+i,old=t.yard?.[key]??0
 const yaw=Math.atan2(dx,dz)*12/Math.PI,el=(Math.atan2(dy,Math.hypot(dx,dz))/Math.PI+.5)*7,row=Math.abs(el-Math.floor(old/24))<.63?Math.floor(old/24):Math.round(el),diff=yaw-old%24
 const idx=row*24+(Math.abs(diff-24*Math.round(diff/24))<.63?old%24:(Math.round(yaw)+24)%24)
 data[key]=idx;if(old!==idx)dirty=true
 }
 if(dirty)t.yard=data
 }else {
 const last=t.skyline,dist=Math.sqrt(d2+y*y)
 if(r>55&&last&&t.yard?.side===side&&t.yard.cells===cells&&x*last[0]+y*last[1]+z*last[2]>.992*dist)continue
 if(t.yard?.tile!==tile||t.yard?.cells!==cells||t.yard?.side!==side){t.yard={tile,cells,side};t.skyline=[x/dist,y/dist,z/dist]}
 }
};$run.thing=$t;
 if(cam.space===2&&warmMill<4){warmMill++;flushMill(!inBay)};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export const shader=`
const yardBounds=array<vec4f,60>(vec4f(-3.6973,2.8118,-0.79,4.5131),vec4f(-0.0173,2.8847,-0.955,4.52),vec4f(3.6408,3.1795,-0.725,4.4551),vec4f(-3.1945,8.0302,-0.675,3.192),vec4f(-0.0174,7.8603,-0.79,3.3565),vec4f(3.638,8.2756,-0.62,3.8114),vec4f(-3.6973,2.8115,1.6157,4.7013),vec4f(0.0008,2.8532,1.7075,4.6713),vec4f(3.2804,2.992,1.1432,4.1978),vec4f(-3.1839,8.0302,0.425,3.0456),vec4f(-0.0368,7.8603,0.815,3.3608),vec4f(2.8965,7.6507,0.09,2.8759),vec4f(-3.0139,1.7292,-0.6261,3.2875),vec4f(0.0506,0.1457,-3.453,7.99),vec4f(2.7785,3.106,-2.3708,4.6992),vec4f(-0.0794,-0.0991,3.5645,7.8274),vec4f(0.5904,9.4671,-2.3708,5.1859),vec4f(2.6138,9.6733,-1.171,4.4375),vec4f(-3.2936,2.6495,1.6086,4.3644),vec4f(0.0506,0.7369,2.8928,6.8514),vec4f(3.3597,2.908,1.0138,4.1849),vec4f(-2.5384,6.125,0.6,0.825),vec4f(0.5343,9.3787,2.3533,5.2255),vec4f(2.6084,9.7193,2.2498,4.9354),vec4f(-3.0784,1.8365,-2.6819,4.3724),vec4f(-0.079,1.8817,-2.9166,4.5214),vec4f(2.9991,2.0577,-2.6189,4.1344),vec4f(-3.5234,5.8686,-2.3026,4.0182),vec4f(-0.034,6.593,-2.7634,4.9437),vec4f(3.6085,5.5363,-2.8697,4.1403),vec4f(-3.3563,0.6453,1.6157,3.081),vec4f(0.0442,1.7072,1.7575,3.8011),vec4f(3.3437,1.7222,1.0209,3.2249),vec4f(-2.5155,6.1585,0.3844,2.2476),vec4f(-0.0526,5.9188,0.8389,3.1423),vec4f(2.7267,5.5934,0.9979,2.4269),vec4f(-3.6445,3.2329,-2.1234,4.2717),vec4f(-0.0697,0.9922,-2.1532,3.0158),vec4f(3.6445,3.2329,-2.1402,4.2628),vec4f(-3.6445,8.7714,-2.1424,4.2642),vec4f(0.0697,10.9313,-2.1677,3.0905),vec4f(3.6445,8.7714,-2.1424,4.2647),vec4f(-3.6445,3.2286,2.1824,4.3764),vec4f(-0.0697,0.9922,2.21,3.0604),vec4f(3.6445,3.2286,2.1824,4.2894),vec4f(-3.6445,8.7671,2.1802,4.2874),vec4f(0.0697,10.9313,2.2077,3.1212),vec4f(3.6445,8.7671,2.1802,4.3745),vec4f(-3.6445,3.2329,-2.1234,4.2717),vec4f(-0.0697,0.9922,-2.1532,3.0158),vec4f(3.6445,3.2329,-2.1402,4.2628),vec4f(-3.6445,8.7714,-2.1424,4.2642),vec4f(0.0697,11.0078,-2.17,3.116),vec4f(3.6445,8.7714,-2.1424,4.2647),vec4f(-3.4997,3.2286,2.6749,4.645),vec4f(-0.0411,3.0845,3.0,4.5252),vec4f(3.4997,3.2286,2.6749,4.645),vec4f(-3.4997,8.7671,2.6727,4.6409),vec4f(0.0,8.9489,3.0,4.4869),vec4f(3.5153,8.7671,2.6727,4.6327));
struct YardInk{color:vec3f,normal:vec3f,rm:vec2f,glow:vec3f,bias:f32}
struct VertexOutput{at:vec3f,@interpolate(flat) code:u32,stamp:vec3f,@interpolate(flat) surfA:vec4f,@interpolate(flat) surfB:vec4f,@interpolate(flat) surfC:vec4f}
fn yardOut(a:vec3f,b:u32,d:vec3f,m:YardInk)->VertexOutput{return VertexOutput(a,b,d,vec4f(m.color,m.bias),vec4f(m.normal,m.rm.x),vec4f(m.glow,m.rm.y));}
${closeInk}
// Two opaque PNGs, sharing one dictionary. Both sheets are
// stacked in the index; each row holds the addresses of two 4px scan bands.
// The first payload row is 1560, so blue=0 always means an empty block.
fn yardSample(pt:vec2u)->vec3u{
 if(textureDimensions(wreckIndex,0).x!=4096u||textureDimensions(wreckSpan,0).x!=4096u){return vec3u(0u);}
 let key=vec2u((pt.x>>2u)|((pt.y&4u)<<9u),pt.y>>3u);
 let p=vec3u(round(textureLoad(wreckIndex,vec2i(key),0).rgb*255.));
 if(p.z==0u){return vec3u(0u);}
 let x=(p.x<<2u)|((p.z&3u)<<10u)|(pt.x&3u);
 let y=(p.y<<2u)|((p.z&12u)<<8u)|(pt.y&3u);
 let q=vec2i(i32(x),i32(y));
 if(p.z>=16u){return vec3u(round(textureLoad(wreckSpan,q,0).rgb*255.));}
 return vec3u(round(textureLoad(wreckIndex,q,0).rgb*255.));
}
fn wireIron(k:Thing,vi:u32,center:vec3f,right:vec3f,up:vec3f,w:f32)->VertexOutput{
 let f=frameCorner(vi);
 return yardOut(toWorld(center+w*(right*f.x+up*f.y),k),0u,vec3f(f,frameWidth(toWorld(center,k),w*size_y(k))),YardInk());
}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let s=u32(yard_side(k));if(s==41u){return fittingVertex(v.vertexIndex,k,i);}let split=s==40u;let part=select(i/3200u,i,inspectingInk());
 var t=u32(yard_tile(k));var center=vec3f(0,6,0);var scale=1.;let cols=select(32u,24u,split);
 if(split){t=u32(array<f32,12>(yard_p0(k),yard_p1(k),yard_p2(k),yard_p3(k),yard_p4(k),yard_p5(k),yard_p6(k),yard_p7(k),yard_p8(k),yard_p9(k),yard_p10(k),yard_p11(k))[part]);let patchInfo=yardBounds[u32(wreck_kind(k))*12u+part];center=patchInfo.xyz;scale=patchInfo.w/9.14;}
 let frame=groveAxes[select(t,1473u+t,split)];let right=frame[0];let axis=frame[2];let up=select(-frame[1],frame[1],split);
 if(inspectingInk()){

  return wireIron(k,v.vertexIndex,center,right,up,scale*128./7.);
 }
 let xy=vec2u(i%s,(i/s)%s);let offset=vec2u(t%32u+32u*(i/(s*s)),t/32u+12u*u32(wreck_kind(k)))*128u;
 let stepSize=128u/s;let texel=offset+xy*stepSize+stepSize/2u;
 var pt=texel;
 if(split){let cell=((u32(wreck_kind(k))*12u+part)*192u+t)*2u+(i/1600u)%2u;
 pt=vec2u(cell%192u,cell/192u)*40u+xy+vec2u(0u,7680u);}
 let w=yardSample(pt);
 if(w.x==0u){return yardOut(toWorld(center,k),0u,center,YardInk());}
 let corner=botanicalCorner(v.vertexIndex);
 let plane=(vec2f(xy)+.5)*select(f32(stepSize),3.2,split)-64.;let pos=center+scale*((right*plane.x-up*plane.y)/7.+axis*((f32(w.x)-128.)/14.));
 let q=(vec2f(f32(w.y&248u)+4.,f32(w.z%16u)*16.+8.)-128.)/126.;let n=printNormal(right*q.x+up*q.y+axis*sqrt(max(.0001,1.-dot(q,q))));
 let b=n/dot(abs(n),vec3f(1.));let oct=vec2u(round(128.+127.*select(b.xy,(1.-abs(b.yx))*select(vec2f(-1.),vec2f(1.),b.xy>=vec2f(0.)),b.z<0.)));
 let code=(w.y&7u)|((w.z/16u)<<12u)|(oct.x<<16u)|(oct.y<<24u);
 return yardPixel(toWorld(pos+axis*(.00055*f32(i%13u))+(right*(corner.x-.5)-up*(corner.y-.5))*scale*select(.176*f32(stepSize),.569,split),k),code,pos,k,axis);
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
// Polished edges reflect the two hanging cages. All diffuse light comes from deepLamp.
fn tradeMap(st:vec2f)->vec4f{
 return textureLoad(soukGrain,vec2i(fract(st)*512.),0);
}
fn tradeAlloy(base:vec3f,t:vec4f,edge:f32)->vec3f{
 let bloom=smoothstep(.62,.85,t.a+.31*(t.b-.5)-.24*edge);
 let rubbed=mix(base*.61,vec3f(.68,.392,.146),.58*edge);
 return mix(rubbed,vec3f(.027,.109,.091),bloom*.88)*(.36+.86*t.b+.31*t.a);
}
fn cageGlint(delta:vec3f,r:vec3f)->f32{
 let d2=max(.001,dot(delta,delta));
 let q=saturate(dot(delta,r)*inverseSqrt(d2));
 return pow(q,14.)/(.9+d2);
}
fn exchangeGlint(pos:vec3f,n:vec3f)->vec3f{
 return stallGlint(pos,n,normalize(camera.at-pos));
}
fn stallGlint(pos:vec3f,n:vec3f,axis:vec3f)->vec3f{
 let p=vec3f(abs(pos.x),pos.yz);
 let r=reflect(-axis,n)*vec3f(select(-1.,1.,pos.x>=0.),1.,1.);
 var a=vec3f(1.27,2.25,-1.4);var b=vec3f(3.43,2.33,-1.4);
 if(p.x>5.35){
  a=vec3f(6.62,2.56,-.76);b=vec3f(6.62,2.48,1.4);
  if(p.z>2.){a=vec3f(6.62,2.76,2.63);b=vec3f(6.62,2.84,4.79);}
 }
 return vec3f(1.,.59,.29)*(cageGlint(a-p,r)+cageGlint(b-p,r));
}
struct CounterSample { pigment:vec3f, normal:vec3f }
fn inkCounter(spot:vec3f,nn:vec3f,id:u32,axis:vec3f)->CounterSample{
 let uv=spot.xy+spot.zy*vec2f(.78,.12)+spot.zz*vec2f(0.,.68);
 let t=tradeMap(uv*.59);let scum=tradeMap(uv*.206);
 let stock=counterStock(spot);let n=printNormal(nn+.14*(t.bra-.5)+vec3f(stock.rg-.5,0.)*.67);
 let brass=id==5u||id==6u;let glass=id==11u;
 let light=deepLamp(spot,n);
 let panel=abs(abs(spot.x)-2.53);let localX=abs(panel-round(panel/.55)*.55);
 let trim=max(localX-.174,abs(spot.y-.49)-.268);
 let door=abs(spot.x)<4. && spot.y<.85 && spot.z> -1.51;
 let rim=select(.0,smoothstep(-.04,.05,trim),door);
 var base=tradeAlloy(vec3f(.12,.092,.083),t,.03);
 if(brass){base=tradeAlloy(vec3f(.51,.244,.071),t,select(.19,.79,id==6u));}
 if(id==3u||id==4u){
  let coat=select(vec3f(.278,.074,.038),vec3f(.014,.152,.158),id==4u);
  let chip=smoothstep(.75,.87,t.b*.51+scum.a*.49+.23*rim);
  base=mix(coat*(.44+.56*t.b+.31*scum.a),tradeAlloy(vec3f(.29,.127,.046),t,.48),chip);
  if(door){base*=.63+.37*smoothstep(.0,.074,-trim+.047);base+=vec3f(.059,.041,.023)*(1.-smoothstep(.003,.013,abs(trim+.011)));}
 }
 if(glass){base=vec3f(.009,.119,.135)*(.61+t.b);}
 let salt=smoothstep(.55,.83,stock.a+.19*(1.-smoothstep(.2,.77,spot.y)));
 if(brass){base=mix(base,vec3f(.032,.084,.073),salt*.81);}
 if(!brass&&!glass){base*=.38+1.01*stock.b;}
 if(id==3u||id==4u){
  let streak=smoothstep(.59,.83,stock.a+.18*rim+.14*scum.a);
  base=mix(base,vec3f(.122,.047,.019)*(.35+1.32*stock.b),streak*.78);
  if(door){
   let u=vec2f(localX,spot.y-.48);let groove=length(u*vec2f(1.,.72));
   let inset=abs(groove-.119);let rivet=length(abs(u)-vec2f(.148,.211));
   base*=.44+.56*smoothstep(.002,.017,inset);
   base=mix(base,vec3f(.48,.236,.083)*(.29+stock.b),1.-smoothstep(.003,.009,abs(groove-.112)));
   if(rivet<.024){base=vec3f(.51,.28,.09)*(.4+smoothstep(.0,.022,rivet));}
  }
 }
 let fres=inkPower3(1.-saturate(dot(n,axis)));
 var rgb=base*light+stallGlint(spot,n,axis)*select(.11,1.84,brass||glass)*(.39+t.b)*(1.-.76*salt)+vec3f(.031,.066,.081)*fres*(1.-.74*salt);
 if(id==14u){return CounterSample(vec3f(3.8,1.48,.34)*(.7+.33*t.b),n);}
 if(max(abs(spot.x),abs(spot.z+2.))>7.1&&spot.y>1.7){
  let pos=spot;let bay=select(pos.x,pos.z+2.,abs(pos.x)>abs(pos.z+2.));
  let deck=fract((pos.y-3.04)/2.53+.5)-.5;
  let riv=length(vec2f(fract(bay*3.07692)-.5,deck*7.));
  rgb+=base*(.35+.72*max(0.,dot(n,normalize(vec3f(-pos.x,5.-pos.y,-2.-pos.z))))) *vec3f(1.21,.81,.58);
  if(abs(deck)<.046&&riv<.14){rgb+=vec3f(.55,.26,.065);}
  rgb+=vec3f(.081,.21,.26)*fres;
 }
 // Inlaid trade marks on the captured enamel plane, in metres.
 if(abs(spot.y-3.76)<.55 && abs(abs(spot.x)-2.5)<.55 && spot.z> -1.014 && spot.z< -.765){
  let ray=-axis;
  let plane=spot.xy+ray.xy*clamp((-.959-spot.z)/select(ray.z,.001,abs(ray.z)<.001),-.22,.22);
  let p=vec2f(abs(plane.x)-2.5,plane.y-3.76);
  let r=length(p);
  if(r<.488){
   let water=spot.x<0.;
   var d=length(p-vec2f(0.,-.087))-.218;
   if(p.y>.019){d=abs(p.x)*.874+(p.y-.36)*.486;}
   if(!water){
    let angle=abs(fract(atan2(p.y,p.x)*1.27323954+.5)-.5);
    d=max(.114-r,r-mix(.319,.243,smoothstep(.202,.256,angle)));
   }
   let edge=min(d,abs(r-.397)-.012);
   let glaze=select(vec3f(.29,.029,.011),vec3f(.007,.16,.167),water);
   let metal=mix(vec3f(.74,.31,.054),vec3f(1.69,1.08,.38),smoothstep(-.01,.023,-edge));
   rgb=mix(glaze*(.63+.34*p.y),metal,1.-smoothstep(-.005,.005,edge))*(.76+.38*t.b)*(.74+.38*light);
   if(water && length((p-vec2f(.103,-.098))*vec2f(1.,.49))<.036){rgb+=vec3f(.81,.69,.46);}
  }
 }
 // Lip of the counter overhangs the enamel doors; bottle feet darken the shelf.
 let ax=abs(spot.x);
 if(ax<4.08 && spot.z> -2.23){
  let under=smoothstep(.64,.93,spot.y)*(1.-smoothstep(.93,.964,spot.y));
  let feet=vec2f(abs(ax-2.53)-.99,spot.z+1.67);
  let seat=length(feet-vec2f(clamp(round(feet.x/.21),-1.,1.)*.21,0.));
  rgb*=(1.-.58*under)*(1.-.61*(1.-smoothstep(.04,.17,seat))*(1.-smoothstep(.02,.12,abs(spot.y-.99))));
 }
 rgb*=.24+.76*smoothstep(0.,.44,spot.y);
 if(id==12u){rgb=vec3f(3.82,1.68,.39);}return CounterSample(rgb,n);
}
// Every corner carries the same held texel. No surface sampling at display.
fn yardPixel(at:vec3f,code:u32,pos:vec3f,k:Thing,axis:vec3f)->VertexOutput{
 if(at_space(k)!=2u){return yardOut(at,code,pos,yardFinish(k,pos,code));}
 if(at_x(k)>10.){var m=YardInk();m.color=millPaint(toWorld(pos,k),worldNormal(botanicalNormal(code),k),(code>>12u)&15u);return yardOut(at,code,pos,m);}
 let sample=inkCounter(toWorld(pos,k),worldNormal(botanicalNormal(code),k),(code>>12u)&15u,rotate(axis,k));
 let n=figureOwn(k,sample.normal);let b=n/dot(abs(n),vec3f(1.));
 let oct=vec2u(round(128.+127.*select(b.xy,(1.-abs(b.yx))*select(vec2f(-1.),vec2f(1.),b.xy>=vec2f(0.)),b.z<0.)));
 return yardOut(at,(code&65535u)|(oct.x<<16u)|(oct.y<<24u),sample.pigment,YardInk());
}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.stamp,select(4u,1u,yard_side(c.thing)==41.));}
 if(camera.space==2u){
 let nn=worldNormal(botanicalNormal(c.code),c.thing);let id=(c.code>>12u)&15u;
 if(c.at.x>10.){faceNormal(nn);var finish=c.surfA.rgb;
 if(wreck_kind(c.thing)==19.){
  let flash=yard_flash(c.thing);let d=distance(c.stamp,vec3f(1.47,1.33,.27));
  if(id==13u && flash<=0.){discard;}
  if(flash>0.){finish+=vec3f(.65,1.41,2.35)*smoothstep(-.6,.4,sin(flash*43.))/(.08+8.*d*d);}
 }
 return printDepth(finish,c.at);}
 faceNormal(nn);return printDepth(c.stamp,c.at);}

 let m=YardInk(c.surfA.rgb,c.surfB.xyz,vec2f(c.surfB.w,c.surfC.w),c.surfC.rgb,c.surfA.w);faceNormal(m.normal);
 return printDepth(printLighting(Lit(m.color,c.at+m.normal*m.bias,m.normal,m.rm.x,m.rm.y,m.glow)),c.at);
}
fn yardFinish(k:Thing,stamp:vec3f,code:u32)->YardInk{
 let spot=toWorld(stamp,k);
 // Raw material ids on boiler houses: the salvage corrosion remap would
 // occasionally turn rivets into lamps or erase brass in isolated cells.
 if(wreck_kind(k)>=22.){
  let m=(code>>12u)&15u;let p=stamp;let ln=botanicalNormal(code);
  let n=printNormal(worldNormal(ln,k));let side=abs(ln.x)>abs(ln.z);
  let U=select(vec3f(1,0,0),vec3f(0,0,1),side);
  let V=select(vec3f(0,1,0),select(vec3f(0,0,1),vec3f(1,0,0),side),abs(ln.y)>.7);
  let uv=vec2f(dot(p,U),dot(p,V));let eyeDist=distance(spot,camera.at);
  let seed=wreck_slot(k);let close=1.-smoothstep(17.,52.,eyeDist);
  let plate=textureSampleLevel(boilerPlate,repeatSampler,uv*vec2f(.49,.392)+vec2f(.24,.39),clamp(log2(max(1.,eyeDist*.25)),0.,5.));
  let pat=tradeMap(uv*vec2f(.33,.115)+seed*.29);let tile=m==2u||m==3u||m==1u;
  let fleck=smoothstep(.48,.83,plate.a*.75+pat.b*.53);
  let damp=1.-smoothstep(.24,.95,p.y-.32*pat.b);
  let grime=saturate(fleck+.44*damp);let cu=m>=4u;
  var color=array<vec3f,8>(vec3f(.008,.011,.014),vec3f(.058,.045,.04),vec3f(.064,.137,.139),vec3f(.19,.062,.032),vec3f(.32,.112,.046),vec3f(.45,.236,.084),vec3f(.74,.38,.1),vec3f(.39,.202,.077))[m];
  if(m==2u){color=mix(color,vec3f(.22,.172,.115),fract(.61*seed)*.93);}
  var ao=.46+.54*smoothstep(.04,.84,p.y);let q=p.yz-vec2f(1.79,0.);let r=length(q);
  var relief=select(.19,.98,tile)*(plate.rg-.5)*close;
  var polish=select(.19,.72,cu);var edge=0.;
  if(m==7u){
   let radial=q/max(r,.001);let a=abs(q);let diagonal=abs(a.x-a.y)*.707;
   let spoke=min(min(a.x,a.y),diagonal);let rim=abs(r-1.035);
   let d=min(spoke-.09,rim-.123);let brass=1.-smoothstep(-.022,.018,d);
   let slant=select(select(vec2f(1,0),vec2f(0,1),a.y<a.x),vec2f(.707,-.707)*sign(a.x-a.y),diagonal<min(a.x,a.y))*sign(q);
   let bevel=select(slant,radial*sign(r-1.035),rim-.123<spoke-.09);
   edge=smoothstep(-.068,-.023,d)*(1.-smoothstep(-.022,.012,d));
   relief+=bevel.yx*edge*.84;polish*=brass;
   color=mix(vec3f(.018,.014,.011),color,brass);ao*=.4+.6*smoothstep(.3,.54,r);
  }
  if(m==2u){
   let eave=select(3.18,3.65,wreck_kind(k)>22.5)-.145*p.z;
   ao*=.29+.71*smoothstep(.0,.72,eave-p.y);
   ao*=select(.52+.48*smoothstep(1.21,1.77,r),.54+.46*smoothstep(2.2,2.85,abs(p.x)),p.z>2.);
   ao*=.54+.46*smoothstep(.08,.37,min(abs(abs(p.x)-3.92)+abs(abs(p.z)-2.1),1.));
  }
  if(m==4u){ao*=1.-.65*smoothstep(4.8,6.6,p.y);}
  color=mix(color,select(vec3f(.164,.05,.018),vec3f(.031,.106,.089),cu),grime*select(.79,.91,cu));
  color*=ao*(.49+.71*plate.b)*(.61+.73*pat.b)*(1.+.54*edge);
  let bump=rotate(U*relief.x+V*relief.y,k);let nn=printNormal(n+bump-n*dot(n,bump));
  let metal=polish*(1.-grime*.86);let rough=clamp(.77-.56*metal+.19*grime-.17*edge,.21,.96);
  let bounce=color*mix(vec3f(.21,.104,.058),vec3f(.078,.104,.15),nn.y*.5+.5);
  let lamp=p-vec3f(sign(p.x)*2.54,2.25,4.12);
  let glow=select(bounce+color*vec3f(.77,.335,.085)/(.44+dot(lamp,lamp)*4.),vec3f(3.3,1.31,.24),m==6u);
  return YardInk(color,nn,vec2f(rough,metal),glow,.053);
 }
 let w=yardStamp(stamp,code);let n=printNormal(worldNormal(botanicalNormal(w),k));let col=pow(vec3f(f32(w&15u),f32((w>>4u)&15u),f32((w>>8u)&15u))/15.,vec3f(2.2));let m=(w>>12u)&15u;
 let metal=array<f32,11>(.1,.5,.61,.13,.21,.7,.09,.01,.01,.13,.79)[min(m,10u)];let fill=mix(vec3f(.43,.26,.15),vec3f(.21,.31,.45),n.y*.5+.5);
 // The proxy casts shadows from its facets, not from the reconstructed sprite.
 let span=max(size_x(k),max(size_y(k),size_z(k)));
 let clearance=select(min(.32,.069*span),min(.19,.033*span),yard_side(k)==41.);
 let localN=botanicalNormal(w);let an=abs(localN);
 let tangent=select(vec3f(1,0,0),vec3f(0,0,1),an.x>an.z);
 let vertical=select(vec3f(0,1,0),select(vec3f(0,0,1),vec3f(1,0,0),an.x>an.z),an.y>max(an.x,an.z));
 let st=vec2f(dot(tangent,stamp),dot(vertical,stamp))*span;
 let tex=textureLoad(hammerRelief,vec2i(fract(st/6.4)*512.),0);
 let wear=textureLoad(hammerRelief,vec2i(fract(st*vec2f(.41,.103)+.219)*512.),0).b;
 let close=1.-smoothstep(30.,92.,distance(spot,camera.at));
 let bare=smoothstep(.6,.75,tex.a);let cavity=smoothstep(.05,.46,tex.a);
 let oxide=smoothstep(.60,.84,.56*tex.b+.44*wear)*(1.-bare);
 let grime=close*oxide;
 let soften=smoothstep(7.,38.,distance(spot,camera.at));
 let tilt=(tex.rg-.5)*vec2f(1.43,1.09)*close*(1.-.78*soften);
 let bump=rotate(tangent*tilt.x+vertical*tilt.y,k);
 let reliefN=printNormal(n+bump-n*dot(n,bump));
 let polish=clamp(mix(metal,.88,bare*close)*(1.-.82*grime),.01,.95);
 let rough=clamp(.81-.62*polish+close*(tex.b-.5)*.31+.15*grime+.08*(1.-cavity),.22+.28*soften,.97);
 let corrosion=select(vec3f(.235,.065,.021),vec3f(.045,.193,.155),m==5u||m==10u);
 let polished=mix(col,vec3f(.53,.41,.27),bare*.8*close);
 let tintIron=mix(polished,corrosion,grime*.72)*mix(1.,(.51+.49*cavity)*(.76+.43*wear),close);
 let rim=inkPower3(1.-abs(clamp(dot(reliefN,normalize(camera.at-spot)),-1.,1.)));
 let bounce=tintIron*(.12+polish*(fill+.21*rim))*(1.-(1.-cavity)*(.39+.32*rough-.15*rim));
 return YardInk(tintIron,reliefN,vec2f(rough,polish),bounce,clearance);
}`

;$run.rule=2;$module("yard.js",$m,{"game":true});
