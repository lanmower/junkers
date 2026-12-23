import{havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{detail,gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./wheelhouse.js";$run.rule=3;const $s0=$site("wheelhouse.js",7,0),$s1=$site("wheelhouse.js",309,1);import "./marketTrim.js"
import {heldView} from "./heldView.js"

export const local=true
export const schema={view:'u16',first:'u32',cells:'u16',n:'u8',fire:'f32'}
export const vertexCount=6
export const waterPlates=$havingAt($s0, 'wheelhouse','at','size')
export const instances='wheelhouse_cells'
const pitch=120*120,depths=new Float32Array(pitch),ink=new Uint32Array(pitch),normals=new Uint32Array(pitch)

let ready=false
on('gpu',()=>{ready=true})

function shoot(stock,n,view,first){
 const a=view%32*Math.PI/16,e=((view>>5)/11-.5)*Math.PI,c=Math.cos(a),s=Math.sin(a),u=Math.cos(e),v=Math.sin(e),k=n/stock.size,mid=(n-1)*.5
 depths.fill(-1000,0,n*n)
 for(const rod of stock.rods){
  const [X,Y,Z,H,J,L,R,col,metal]=rod
  const x=(c*X-s*Z)*k+mid,y=((s*X+c*Z)*v-u*Y)*k+mid,z=((s*X+c*Z)*u+v*Y)*k,r=R*k
  const dx=(c*H-s*L)*k+mid-x,dy=((s*H+c*L)*v-u*J)*k+mid-y,dz=((s*H+c*L)*u+v*J)*k-z
  const d=dx*dx+dy*dy,inv=1/Math.max(d,1e-12),bias=dz*Math.sqrt(inv/Math.max(d+dz*dz,1e-12))
  const lo=Math.max(0,Math.ceil(x+Math.min(0,dx)-r)),hi=Math.min(n-1,x+Math.max(0,dx)+r),top=Math.max(0,Math.ceil(y+Math.min(0,dy)-r)),bot=Math.min(n-1,y+Math.max(0,dy)+r)
  for(let j=top;j<=bot;j++)for(let i=lo;i<=hi;i++){
   const b=i-x,f=j-y,side=b*dy-f*dx,h=r*r-side*side*inv
   if(h<0)continue
   const t=Math.max(0,Math.min(1,(b*dx+f*dy)*inv+bias*Math.sqrt(h))),nx=b-t*dx,ny=f-t*dy,q=r*r-nx*nx-ny*ny
   if(q<0)continue
   const nz=Math.sqrt(q),p=i+j*n,D=z+dz*t+nz
   if(D<=depths[p])continue
   depths[p]=D;ink[p]=col|(metal<<24)
   normals[p]=(128+127*nx/r|0)|((128+127*ny/r|0)<<8)|((128+127*nz/r|0)<<16)
  }
 }
 let count=0
 for(let p=0;p<n*n;p++){
  const d=depths[p];if(d< -500)continue
  const addr=(first+count++)*4
  plates[addr]=p|((32768+Math.round(d*512))<<16);plates[addr+1]=ink[p];plates[addr+2]=normals[p]
  let corners=0,occlusion=0
  for(let i=0;i<4;i++){
   const x=i&1?1:-1,y=i&2?n:-n
   
   const diff=depths[p+2*(x+y)]-d
   if(diff>.6&&diff<6)occlusion+=Math.min(1,(diff-.6)*.76,(6-diff)*.45)
   let sum=0,num=1
   for(let j=0;j<3;j++){
    const q=p+(j===0?x:j===1?y:x+y),delta=depths[q]-d
    if(q>=0&&q<n*n&&Math.abs(delta)<3){sum+=delta;num++}
   }
   corners|=(Math.round(sum*48/num)&255)<<(8*i)
  }
  plates[addr+3]=corners;plates[addr+2]|=Math.round(occlusion*30)<<24
 }
 return count
}
const cache=new Map()
let captureBytes=0
function storeDie(key,image){
 captureBytes+=image.byteLength
 cache.set(key,image)
 while((captureBytes>3145728||cache.size>176)&&cache.size>1){
  const oldest=cache.keys().next().value
  captureBytes-=cache.get(oldest).byteLength;cache.delete(oldest)
 }
}
export const shader=`
var<storage,read> soukTexels:array<vec4u>;
var<storage,read> sluiceCells:array<vec4u>;
var<storage,read_write> soukLight:array<vec2u>;
var<storage,read_write> sluiceLight:array<vec2u>;
fn lampPlate(i:u32){
 let id=i/256u;if(id>=waterPlates_count()){return;}
 let k=waterPlates_k(id);let n=u32(wheelhouse_n(k));if(n==0u||at_space(k)!=2.){return;}
 let stall=wheelhouse_fire(k)>.5;let mat=groveAxes[u32(wheelhouse_view(k))];
 for(var j=i%256u;j<u32(wheelhouse_cells(k));j+=256u){
  let slot=u32(wheelhouse_first(k))+j;
  var t:vec4u;if(stall){t=soukTexels[slot];}else{t=sluiceCells[slot];}
  let p=t.x&65535u;let xy=vec2f(vec2u(p%n,p/n))+.5-f32(n)*.5;
  let mid=mat*vec3f(xy,(f32(t.x>>16u)-32768.)/512.)/f32(n);
  let normal=mat*(vec3f(vec3u(t.z&255u,(t.z>>8u)&255u,(t.z>>16u)&255u))-128.);
  let fac=vec4f(normalize(worldNormal(normal,k)),1.-f32(t.z>>24u)/255.);
  var rgb:vec3f;
  if(stall){rgb=stallInk(toWorld(mid,k),t.y,fac);}else{rgb=wheelInk(toWorld(mid,k),t.y,fac,mid*size_x(k));}
  let ink=vec2u(pack2x16float(rgb.xy),pack2x16float(vec2f(rgb.z,0.)));
  if(stall){soukLight[slot]=ink;}else{sluiceLight[slot]=ink;}
 }
}
fn readMillLight(v:vec2u)->vec3f{return vec3f(unpack2x16float(v.x),unpack2x16float(v.y).x);}
struct VertexOutput{at:vec3f,@interpolate(flat) enamel:u32,@interpolate(flat) fac:vec4f,point:vec3f,@interpolate(flat) colorInk:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let slot=u32(wheelhouse_first(k))+i;let stall=wheelhouse_fire(k)>.5;var t:vec4u;if(stall){t=soukTexels[slot];}else{t=sluiceCells[slot];}let n=u32(wheelhouse_n(k));let p=t.x&65535u;
 let a=u32(wheelhouse_view(k));let mat=groveAxes[a];
 if(inspectingInk()){
  let center=toWorld(vec3f(),k);
  if(i!=0u){return VertexOutput(center,0u,vec4f(),vec3f(),vec3f());}
  let f=frameCorner(v.vertexIndex);let panel=vec3f(f,frameWidth(center,size_y(k)));
  return VertexOutput(toWorld(mat*vec3f(f,0.),k),0u,vec4f(),panel,vec3f());
 }
 let c=array<u32,6>(0,1,3,0,3,2)[v.vertexIndex%6u];let dz=i32(((t.w>>(8u*c))&255u)^128u)-128;
 let corner=(vec2f(vec2u(c&1u,c>>1u))-.5)*1.09;
 let xy=vec2f(vec2u(p%n,p/n))+.5+corner-f32(n)*.5;
 let z=(f32(t.x>>16u)-32768.)/512.+f32(dz)/48.;
 var cell=mat*vec3f(xy,z)/f32(n);
 if(stall){return VertexOutput(toWorld(cell,k),t.y,vec4f(),vec3f(),readMillLight(soukLight[slot]));}
 let kind=t.y>>24u;
 if(kind==1u||kind==2u){
  let size=size_x(k);let local=cell*size;
  let now=floor(camera.time*24.)/24.;let seed=at_y(k)*3.7+at_x(k);
  if(kind==1u){
   let drop=saturate(.5-local.y/max(.1,size-1.34));
   let bow=4.*drop*(1.-drop);let phase=now*5.1+local.y*2.45+seed;
   let braid=sin(phase+local.x*5.7)*.047+.029*sin(phase*1.61+local.z*7.3);
   cell+=bow*vec3f(braid+.041*sin(phase*.63),0.,.042*cos(phase+local.x*7.)+.033*sin(phase*1.9))/size;
  }else{
   let lane=floor((mat*vec3f(vec2f(vec2u(p%n,p/n))+.5-f32(n)*.5,(f32(t.x>>16u)-32768.)/512.)).x*size*15./f32(n));
   let phase=fract(now*(1.69+.42*sin(lane+seed))+lane*.618+seed);
   let weight=smoothstep(.04,.32,local.y);
   cell.y+=(weight*local.y*(4.*phase*(1.-phase)-1.)+.045*sin(now*9.+lane+seed))/size;
   cell.x+=weight*local.x*(phase-.4)*.67/size;
  }
 }
 return VertexOutput(toWorld(cell,k),t.y,vec4f(),vec3f(),readMillLight(sluiceLight[slot]));
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn stallInk(pos:vec3f,col:u32,fac:vec4f)->vec3f{
 let mat=col>>24u;let p=pow(vec3f(vec3u((col>>16u)&255u,(col>>8u)&255u,col&255u))/255.,vec3f(2.2));
 let n=printNormal(fac.xyz);
 let ray=normalize(camera.at-pos);
 let st=vec2f(pos.x+.83*pos.z,pos.y+.42*pos.z);
 let t=tradeMap(st*.62);
 let light=deepLamp(pos,normalize(n+.19*(t.bra-.5)));
 let oak=tradeMap(select(st.yx,st,pos.y>1.47&&abs(pos.x)<4.1)*.71);
 let stock=counterStock(pos);let cut=smoothstep(.54,.8,stock.a+.15*t.a);
 let grain=(.13+oak.r*.85+.29*t.a)*(.26+1.32*stock.b)*(1.-.39*cut);
 var rgb=p*grain*light;
 if(mat==3u){
  // Light passing through woven canvas; strongest just above the flame.
  let side=abs(pos.x)>5.;
  let back=pos.z>2.;
  let along=select(abs(pos.x)-2.35,pos.z-select(.32,3.71,back),side);
  let hem=select(2.25,select(2.48,2.76,back),side)+select(0.,.08,select(along>0.,along<0.,side&&!back));
  let d=vec3f(abs(along)-1.08,pos.y-hem,select(pos.z+1.4,abs(pos.x)-6.62,side));
  let cloth=.65*light+vec3f(.14,.079,.029)/(.34+dot(d,d));
  let woven=tradeMap(vec2f(along,pos.y+.58*d.z)*.49);
  let seam=abs(fract(along/.54+.004)-.5);
  let salt=smoothstep(.54,.83,t.a+.21*abs(along));
  let dye=mix(p*.71,vec3f(.42,.287,.153),.43*salt);
  let thread=(.43+.65*woven.g+.35*woven.a)*select(1.,.46,seam<.043);
  rgb=dye*thread*cloth/(1.+.55*cloth);
 }
 if(mat==1u){let rub=smoothstep(.13,.45,p.g)*.59;
  rgb=mix(tradeAlloy(p,t,rub),vec3f(.026,.071,.066),cut*.75)*light+exchangeGlint(pos,n)*(.39+.92*t.b)*(1.-.72*cut);}
 // Contact around bindings and feet of stacked goods.
 if(abs(pos.x)>4. && pos.y<1.7){
  let h=abs(pos.y-.7*round(pos.y/.7));
  rgb*=.58+.42*smoothstep(.0,.11,h);
 }
 rgb*=fac.w*(.26+.74*smoothstep(0.,.32,pos.y));
 if(mat==2u){rgb=vec3f(5.8,2.24,.48)+vec3f(2.1,2.,.85)*inkPower5(saturate(dot(n,ray)));}
 return rgb;
}

fn wheelInk(spot:vec3f,col:u32,fac:vec4f,p:vec3f)->vec3f{
 let id=col>>24u;let n=printNormal(fac.xyz);
 let eyeRay=normalize(camera.at-spot);
 let pt=p.xy+p.z*vec2f(.31,.84);
 let pat=textureLoad(hammerRelief,vec2i(fract(pt/2.25)*512.),0);
 
 var base=pow(vec3f(vec3u((col>>16u)&255u,(col>>8u)&255u,col&255u))/255.,vec3f(2.2));
 let moss=smoothstep(.61,.76,pat.b+.18*n.y);
 base=mix(base,vec3f(.024,.18,.17),moss*.53)*(.52+pat.b);
 let light=deepLamp(spot,n);
 let wetRay=reflect(-eyeRay,n);
 let ridge=exchangeGlint(spot,n)+vec3f(1.74,.87,.31)*copperReflection(wetRay,vec3f(1.27*sign(spot.x),2.25,-1.4)-spot,11.);
 let radius=length(spot.xy-vec2f(0.,4.));
 // The outer rings and boss sit proud of the spokes, the shaft recedes behind.
 let recess=1.-smoothstep(.42,.68,abs(spot.z+6.8));
 let joint=1.-smoothstep(.04,.36,min(abs(radius-.71),abs(radius-2.68)));
 let back=1.-smoothstep(-8.7,-6.97,spot.z);
 let ao=(1.-.56*joint*recess)*(1.-.44*back)*fac.w*(.22+.78*smoothstep(0.,.61,spot.y));
 let tarnish=tradeMap(pt*.44);
 let wet=1.-smoothstep(.45,3.5,spot.y+.61*tarnish.a);
 let crown=1.-smoothstep(.02,.105,min(abs(radius-.71),abs(radius-2.68)));
 let body=mix(tradeAlloy(base,tarnish,smoothstep(.21,.51,base.g)*.65),vec3f(.47,.212,.061)*(.45+pat.b),crown*.89);
 var rgb=(body*light*(1.-.38*wet)+ridge*(.62+pat.b+wet)+vec3f(.021,.114,.134)*wet*tarnish.b)*ao;
 if(id==1u || id==2u){
  let t=floor(camera.time*24.)/24.;let world=spot;
  let u=world.x+.27*world.z;let fall=world.y+3.47*t;
  let broad=tradeMap(vec2f(u*.49,fall*.126));
  let thin=tradeMap(vec2f(u*1.72+.086*broad.r,fall*.34+.039*t));
  let streak=sin(52.*u+2.8*broad.g+thin.b+world.y*2.15);
  let flow=saturate(.47*broad.b+.39*thin.a+.19*streak+.17*n.y);
  let foam=smoothstep(.53,.85,flow+.13*thin.g);
  let lip=1.-smoothstep(.02,.56,abs(fract((world.y+.06)/2.34+.5)-.5)*2.34);
  let churn=select(foam*(.42+.48*lip),.56+.44*flow,id==2u);
  let fresnel=inkPower3(1.-saturate(dot(n,eyeRay)));
  let water=mix(vec3f(.006,.057,.081),vec3f(.047,.38,.415),flow);
  let flash=smoothstep(.78,.97,flow+.19*fresnel);
  rgb=(mix(water,vec3f(.61,.892,.91),churn)*(.38+.76*light)+ridge*.72+vec3f(.48,.79,.87)*flash+vec3f(.017,.073,.083)*fresnel)*(.42+.58*fac.w);
 }
 return rgb;
}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.point,1u);}
 return printDepth(c.colorInk,c.at);
}
`
const {cos,sin,PI,hypot,atan2}=Math
const dies=[],parts=[]
let rods
function die(size){dies.push({size,rods:rods=[]});return dies.length-1}
const iron=0x4d302c,coal=0x28212a,rust=0xa75632,cu=0xc57944,lip=0xe6aa5c,oxide=0x356e67
function rod(c,r,x,y,z,X=x,Y=y,Z=z){rods.push([x,y,z,X,Y,Z,r,c,c<=2?c:0])}
function band(c,w,r,z,a=-PI,b=PI,cx=0){let N=Math.ceil((b-a)*6);for(let j=0;j<N;j++){
 const f=a+(b-a)*j/N,g=a+(b-a)*(j+1)/N
 rod(c,w,cx+r*cos(f),r*sin(f),z,cx+r*cos(g),r*sin(g),z)
}}
const segment=die(3.76)

for(const s of [-1,1]){
 rod(iron,.125,-1,0,s*.38,1.14,0,s*.38)
 for(let k of [-1,1])rod(rust,.036,-.94,k*.078,s*.453,1.19,k*.078,s*.453)
 rod(oxide,.046,.34,0,s*.38,1.04,s*.49,s*.38)
 for(let x of [-.72,.68,1.06]){rod(cu,.063,x,-.12,s*.49,x,.12,s*.49);rod(lip,.046,x,0,s*.55)}
 for(let [c,w,r,z] of [[iron,.135,2.71,.46],[rust,.074,2.73,.566],[cu,.036,2.6,.56],[lip,.024,2.81,.565]])band(c,w,r,z*s,-PI/12,PI/12,-1.55)
}
for(const a of [-PI/24,PI/24]){
 for(let j=0;j<4;j++){
 const d=2.68+j*.124,h=a+j*.016,x=d*cos(h)-1.55,y=d*sin(h)
 rod([coal,iron,rust,oxide][j],.085,x,y,-.56,x,y,.56)
 if(j==3){rod(cu,.038,x+.065,y,-.62,x+.065,y,.62);for(let s of [-1,1])rod(lip,.049,x,y,s*.635)}
 }
 for(let s of [-1,1])rod(lip,.054,2.73*cos(a)-1.55,2.73*sin(a),s*.639)
}
const hub=die(3.05)
rod(coal,.39,0,0,-.95,0,0,.57)
rod(cu,.21,0,0,.85)
rod(lip,.078,0,0,1.04)
for(let s of [-1,1]){
 for(let [r,w,z,c] of [[.57,.17,.435,iron],[.63,.084,.56,rust],[.68,.03,.627,lip],[.498,.114,.574,cu],[.35,.09,.72,oxide],[.34,.04,.834,lip],[.25,.068,.884,rust],[.14,.072,.966,cu]])band(c,w,r,s*z)
 for(let i=0;i<16;i++){let a=i*PI/8;rod(lip,.048,.55*cos(a),.55*sin(a),.681*s)}
}
const still=[]
function place(size,x,y,z){still.push([die(size),x,y,z])}
place(4.4,0,4,-9.03)
rod(coal,.34,0,0,-1.7,0,0,1.47)
for(let i=-4;i<5;i++)band(i%2?iron:cu,.067,.41,i*.29)
for(let s of [-1,1])rod(iron,.22,0,0,.5,s*1.24,-1.48,-.45)
for(let k of [-1,1]){
 place(4.9,k*.81,1.78,-8.18)
 rod(iron,.23,k*.43,-2,0,-k*.56,1.99,0)
 rod(rust,.095,k*.43,-2,.2,-k*.56,1.99,.2)
 for(let j=-3;j<=3;j++)rod(cu,.073,-k*.25*j*.5-.31,.5*j,.22,-k*.25*j*.5+.31,.5*j,.22)
}

for(let k=0;k<4;k++){
 place(3.7,-4.18,1.1+k*2.34,-7.27)
 for(let s of [-1,1]){
  rod(iron,.19,s*.56,-1.24,-.25,s*.56,1.23,-.25)
  rod(oxide,.08,s*.67,-1.24,-.12,s*.67,1.23,-.12)
  rod(rust,.12,s*.56,-.07,-.25,s*.56,.98,.74)
  rod(iron,.155,s*.61,.98,-.8,s*.61,.98,.76)
  rod(lip,.064,s*.61,.98,.9)
 }
 for(let j=-4;j<5;j++)rod(j%2?rust:iron,.093,j*.141,.98,-.69,j*.141,.98,.68)
 rod(cu,.042,-.73,.89,.694,.73,.89,.694)
}
place(4.55,-2.9,9.08,-7.05)
for(let j=-4;j<=4;j++)rod(j%2?iron:rust,.12,-1.55,0,j*.16,1.61,0,j*.16)
for(let j of [-1,1])rod(cu,.069,-1.62,.127,.68*j,1.66,.127,.68*j)
function stream(x,y,z,X,Y,Z,w,arc,foam){
 const h=y-Y
 place(h+1.34,(x+X)/2,(y+Y)/2,(z+Z)/2)
 for(let i=-6;i<=6;i++){
 let prev
 for(let j=0;j<=8;j++){
 let a=j/8,t=a-.5,q=sin(a*PI),p=[(X-x)*t+i*w/12*(1-.24*q+.21*a*a)+.046*q*cos(i*1.17+j*.61+y)+.012*sin(i*7.3),(y-Y)*-t,(Z-z)*t+arc*q+.058*sin(i*13.7+j*.64)+.088*q*cos(i*1.53+y)]
 if(prev)rod(1,w*(.052+.013*cos(i*1.6+y))+.014,...prev,...p);prev=p
 }
 }
 if(!foam)return
 place(2.82,X,Y+.05,Z)
 for(let i=0;i<57;i++){
 let f=sin(i*317.2),b=cos(i*26.06)
 rod(2,.062+.051*sin(i*41)**2,f*w*.72,.087*sin(i*21.84),b*.34)
 if(i%3===0)rod(2,.032,f*w*.49,.02,b*.19,f*w*.78,.19+.11*cos(i*97),b*.36)
 if(i%2===1)rod(2,.022+.016*b*b,f*w*.91,.39+.21*sin(i*72),b*.44)
 }
}
for(let k=0;k<4;k++)stream(-4.18,2.21+2.34*k,-6.5,-4.18,k*2.34-(k?.12:0),-6.53,.79,.18,true)
stream(-4.2,10.6,-7,-4.2,9.16,-6.53,1,.09,true)
stream(-1.22,9.2,-6.89,-1.56,6.52,-6.69,.88,.19,true)
stream(-1.53,6.6,-6.54,-2.85,4.69,-6.51,.55,.3,false)
stream(-2.87,4.72,-6.55,-3,2.28,-6.45,.53,.14,false)
stream(-3,2.34,-6.45,-3.06,0,-6.32,.63,.14,true)
stream(-2.33,5.83,-6.18,-2.63,3.19,-6.04,.17,.1,false)
stream(-2.63,3.23,-6.04,-2.66,0,-6.01,.17,.02,true)
const offsets=[]
let sheetSize=0
for(const id of [...Array(12).fill(segment),hub,...still.map(row=>row[0])]){
 offsets.push(sheetSize);sheetSize+=Math.min(120,Math.ceil(dies[id].size*29))**2
}
const plates=new Uint32Array(sheetSize*4)
export const buffers={sluiceCells:plates,sluiceLight:()=>sheetSize*8}
function put(i,id,x,y,z,r,camera,C=1,S=0){
 const stock=dies[id],first=offsets[i],h=stock.size
 let p=parts[i]
 if(!p?.wheelhouse)p=parts[i]=$spawnAt($s1, {at:[2,x,y,z],size:[h,h,h],rotation:[0,0,r],wheelhouse:{first},passable:true})
 if(i<13){p.at.x=x;p.at.y=y;p.rotation.z=r}
 let dx=camera.x-x,dy=camera.y-y,Z=camera.z-z,X=dx*C+dy*S,Y=dy*C-dx*S
 let t=p.wheelhouse,a=heldView(t.cells?t.view:null,atan2(X,Z)*16/PI,(atan2(Y,hypot(X,Z))/PI+.5)*11)
 const n=Math.min(120,Math.ceil(h*(detail<.72?19:29)))
 if(t.n!==n||t.view!==a||p.sourceDie!==stock||p.stockBuffer!==plates){
 t.first=first;p.stockBuffer=plates
 const key=id*65536+a*128+n
 let image=cache.get(key)
 if(!image){let count=shoot(stock,n,a,first);image=plates.slice(first*4,(first+count)*4);storeDie(key,image)}else{cache.delete(key);cache.set(key,image);plates.set(image,first*4)}
 if(image.length)gpu.writeBuffer(plates,first*4,image.length)
 t.cells=image.length/4;t.n=n;t.view=a;p.sourceDie=stock
 }
}
let stillX,stillY,stillZ,stillTier,stillSource
$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 const c=mainCamera?.at
 if(!ready||c?.space!==2||c.x>10)return
 let r=time.now*.24
 $run.rule=2;for(let j=0;j<12;j++){const a=r+j*PI/6,C=cos(a),S=sin(a);put(j,segment,1.55*C,4+1.55*S,-6.8,a,c,C,S)}
 put(12,hub,0,4,-6.8,r,c,cos(r),sin(r))
 if(stillSource!==plates||c.x!==stillX||c.y!==stillY||c.z!==stillZ||stillTier!==(detail<.72)||!parts[13]?.wheelhouse){
  stillSource=plates;stillX=c.x;stillY=c.y;stillZ=c.z;stillTier=detail<.72
  for(let j=0;j<still.length;j++){const q=still[j];put(13+j,q[0],q[1],q[2],q[3],0,c)}
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});$run.rule=3;

;$run.rule=2;$module("wheelhouse.js",$m,{"game":true});
