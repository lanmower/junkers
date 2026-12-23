import{destroy,module as $module,on,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{detail,gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./marketTrim.js";$run.rule=3;const $s0=$site("marketTrim.js",212,0);import {heldView} from "./heldView.js"
export const local=true
export const schema={root:'bool',view:'u16',first:'u32',cells:'u16',n:'u8'}


const {sin,cos,atan2,hypot,PI}=Math
const parts=[]
let capacity=0
function part(x,y,z,size,res,yaw=0){
 const item={x,y,z,size,res,yaw,rods:[],patches:[],first:capacity};parts.push(item);capacity+=res*res;return item
}
const iron=0x1433537,bronze=0x1c66e37,brass=0x1e4ae61,oak=0x0884a32,dark=0x0543028
function rod(p,x,y,z,X,Y,Z,r,col){p.rods.push([x,y,z,X,Y,Z,r,col,col>>>24])}
function ring(p,y,r,R,col,x=0,z=0){for(let i=0;i<12;i++){
 const a=i*PI/6,b=a+PI/6;rod(p,x+r*cos(a),y,z+r*sin(a),x+r*cos(b),y,z+r*sin(b),R,col)
}}
function lamp(x,y,z,s=1){
 const p=part(x,y,z,1.32,64,.26);p.size*=s
 for(let i=0;i<6;i++)rod(p,0,.269+i*.065,0,0,.304+i*.065,0,i%2?.022:.033,i%2?bronze:iron)
 for(let a of [-1,1])for(let b of [-1,1]){
  rod(p,a*.129,-.167,b*.129,a*.129,.167,b*.129,.022,iron)
  for(let h of [-.183,.183,-.124,.124]){
   let r=Math.abs(h)>.14?.15:.136
   rod(p,a*r,h,b*r,-a*r,h,b*r,.023,h>0?bronze:iron);rod(p,a*r,h,b*r,a*r,h,-b*r,.023,h>0?bronze:iron)
  }
  rod(p,a*.133,.184,b*.133,0,.272,0,.044,bronze)
 }
 rod(p,0,-.06,0,0,.06,0,.137,0x2ffbd48);rod(p,0,-.206,0,0,-.225,0,.075,brass)
}
function mast(x,z,y){
 for(let i=0;i<2;i++){
 const p=part(x,(.25+i*.5)*y,z,y*.5+.4,68),h=y*.25
 rod(p,0,-h+.07,0,0,h-.04,0,.092,dark)
 for(let j=0;j<7;j++){const a=j*.898;rod(p,.071*cos(a),-h+.04,.071*sin(a),.071*cos(a),h-.04,.071*sin(a),.039,j%2?oak:dark)}
 for(let l of [-h+.085,h-.28,h-.16]){ring(p,l,.11,.029,iron);ring(p,l+.04,.11,.017,brass)}
 if(!i)rod(p,0,-h+.1,0,0,-h+.16,0,.158,iron)
 else rod(p,0,h-.07,0,0,h,0,.139,bronze)
 }
}

function roof(x,z,tone,y=3.13,turn=0){
 const pale=0x3c68b51,dyed=tone<0?0x31c7484:0x3942821
 const map=(u,v)=>[x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn)]
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
 let U=1.08*i,V=.56-j*1.12,[a,b]=map(U,V)
 let p=part(a,y+(.49*j-.27),b,2.18,88,turn)
 function pt(u,v,drop=0){
 const f=(v+1.12)/2.24,h=y+.24-.22*f-.235*sin(f*PI)+.15*(u*u*.38-1)+.034*cos(11.64*u)+.021*sin(8*u+v*3)
 return [u-U,h-p.y-drop,v-V+.03*cos(u*9)+drop*.13]
 }
 for(let k=0;k<24;k++){
 const u=U-.54+.045*k,col=(k===2||k===21||k===5||k===18)?pale:dyed
 for(let q=0;q<8;q++){let v=V-.56+.14*q;p.patches.push([pt(u,v),pt(u+.045,v),pt(u+.045,v+.14),pt(u,v+.14),col])}
 if(!j){
 let d=.19+.265*Math.sqrt(Math.max(0,1-((k-11.5)/12)**2))+.014*cos(u*12)
 for(let [l,r,C] of [[0,d-.061,col],[d-.061,d-.034,0x3ebaa57],[d-.034,d,col]])p.patches.push([pt(u,1.12,l),pt(u+.045,1.12,l),pt(u+.045,1.12,r),pt(u,1.12,r),C])
 if(k%6===0){const t=pt(u,1.12,d);rod(p,...t,t[0],t[1]-.077,t[2],.016,brass)}
 }
 }
 if(!j)rod(p,-.56,.13,.31,.56,.13,.31,.046,dark)
 }
 for(let side of [-1,1]){
 const [a,b]=map(side*1.45,.87);mast(a,b,y+.17)
 const [l,m]=map(side*1.08,.84);lamp(l,y-.88+(side*tone===1?.08:0),m,.83)
 }
}
function crate(x,y,z,turn){
 const p=part(x,y+.35,z,1.51,64,turn)
 for(let s of [-1,1]){
 for(let i=-2;i<=2;i++){
 let l=i*.131-.063,r=l+.127,c=i%2?oak:dark
 p.patches.push([[-.4,l,.33*s],[.4,l,.33*s],[.4,r,.33*s],[-.4,r,.33*s],c],[[.4*s,l,-.33],[.4*s,l,.33],[.4*s,r,.33],[.4*s,r,-.33],c],[[-.4,.33,l],[.4,.33,l],[.4,.33,r],[-.4,.33,r],dark])
 }
 for(let h of [-.294,.294]){
 rod(p,-.41,h,s*.335,.41,h,s*.335,.046,iron);rod(p,.4*s,h,-.33,.4*s,h,.33,.046,iron)
 for(let u of [-.33,0,.33])rod(p,u,h,s*.363,u,h,s*.384,.026,brass)
 rod(p,s*.367,-.255,Math.sign(h)*.33,s*.367,.255,Math.sign(h)*.33,.043,bronze)
 }
 rod(p,-.32,-.25,s*.35,.32,.25,s*.35,.037,oak)
 }
}
function goods(x,y,z,t){
 const p=part(x,y+.38,z,1.55,64,t*.18)
 rod(p,0,-.14,0,0,.077,0,.248,t>0?bronze:0x1378a81)
 for(let h of [-.228,-.17,.121,.199])ring(p,h,.232,.027,h<0?iron:brass)
 rod(p,0,.23,0,0,.4,0,.103,bronze);ring(p,.412,.09,.027,brass)
 for(let i=0;i<6;i++){
 let a=i*PI/3;rod(p,.245*cos(a),-.157,.245*sin(a),.245*cos(a),.103,.245*sin(a),.015,iron)
 }
 rod(p,.13,.29,0,.32,.285,0,.038,brass);rod(p,.32,.285,0,.32,.05,0,.038,bronze);rod(p,.32,.05,0,.22,.03,0,.038,bronze)
}
for(let s of [-1,1]){
 roof(2.35*s,-2.24,s)
 for(let i=0;i<4;i++){
 let x=s*(4.45+.88*i),z=-1.82-.52*(i%2);crate(x,0,z,s*i*.17)
 if(i===1||i===3)crate(x,.7,z,-.15*s)
 if(i!==2||s<0)goods(x,.7+.7*(i%2),z,s*(i%2?-1:1))
 }
 for(let j=0;j<2;j++){
 let z=.32+j*3.39;roof(s*7.46,z,j?s:-s,3.36+j*.28,-s*PI*.5)
 for(let i=-1;i<=1;i++){let v=z+i;crate(6.83*s,0,v,s*.11);goods(6.83*s,.7,v,i?1:-1)}
 }
}


const heldMarket=new Map()
function capture(q,n,view,first){
 const key=q.family*65536+view*128+n
 const twin=heldMarket.get(key)
 if(twin&&twin.lastKey===key){
  const len=twin.cells*4
  if(twin!==q){
   if(q.lastKey!==undefined&&heldMarket.get(q.lastKey)===q)heldMarket.delete(q.lastKey)
   q.lastKey=key;q.cells=twin.cells;plates.copyWithin(first*4,twin.first*4,twin.first*4+len)
  }
  return len/4
 }
 if(q.lastKey!==undefined&&heldMarket.get(q.lastKey)===q)heldMarket.delete(q.lastKey)
 const cells=shoot(q,n,view,first);q.lastKey=key;q.cells=cells;heldMarket.set(key,q)
 return cells
}
for(let i=0;i<parts.length;i++){
 const item=parts[i];item.family=i
 if(item.patches.length)continue
 for(let j=0;j<i;j++){
  const other=parts[j];if(item.size!==other.size||item.rods.length!==other.rods.length||other.patches.length)continue
  if(item.rods.every((rod,r)=>rod.every((v,d)=>v===other.rods[r][d]))){item.family=other.family;break}
 }
}
const plates=new Uint32Array(capacity*4),depths=new Float32Array(88*88),ink=new Uint32Array(88*88),normals=new Uint32Array(88*88)
export const buffers={soukTexels:plates,soukLight:()=>capacity*8}
let ready=false
on('gpu',()=>{ready=true})
const quadA=new Float64Array(3),quadB=new Float64Array(3),quadC=new Float64Array(3),quadD=new Float64Array(3)
function shoot(stock,n,view,first){
 const a=view%32*Math.PI/16,e=((view>>5)/11-.5)*Math.PI,c=Math.cos(a),s=Math.sin(a),u=Math.cos(e),v=Math.sin(e),k=n/stock.size,mid=(n-1)*.5
 depths.fill(-1000,0,n*n)
 function project(point,row){
  const x=point[0],y=point[1],z=point[2],along=s*x+c*z
  row[0]=(c*x-s*z)*k+mid;row[1]=(along*v-u*y)*k+mid;row[2]=(along*u+v*y)*k
 }
 function print(A,B,C,col){
 const [x,y,z]=A,dx=B[0]-x,dy=B[1]-y,dz=B[2]-z,ex=C[0]-x,ey=C[1]-y,ez=C[2]-z,D=dx*ey-dy*ex
 if(Math.abs(D)<.00001)return
 const nx=(dy*ez-dz*ey)/D,ny=(dz*ex-dx*ez)/D,r=127/hypot(nx,ny,1)
 const code=(128+r*nx|0)|((128+r*ny|0)<<8)|((128+r|0)<<16)
 let l=Math.max(0,Math.ceil(Math.min(x,B[0],C[0]))),h=Math.min(n-1,Math.max(x,B[0],C[0])),t=Math.max(0,Math.ceil(Math.min(y,B[1],C[1]))),b=Math.min(n-1,Math.max(y,B[1],C[1]))
 for(let j=t;j<=b;j++)for(let i=l;i<=h;i++){
 const w=((i-x)*ey-(j-y)*ex)/D,g=((j-y)*dx-(i-x)*dy)/D
 if(w<-.0001||g<-.0001||w+g>1.0001)continue
 let p=i+j*n,d=z+w*dz+g*ez;if(depths[p]>=d)continue
 depths[p]=d;ink[p]=col;normals[p]=code
 }
 }
 const A=quadA,B=quadB,C=quadC,D=quadD
 for(const block of stock.patches){project(block[0],A);project(block[1],B);project(block[2],C);project(block[3],D);print(A,B,C,block[4]);print(A,C,D,block[4])}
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
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 if(!t.marketTrim.root||!ready)return
 const cam=mainCamera?.at
 $run.rule=2;if(!cam||cam.space!==2||cam.x>10){if(t.bazaar){for(const p of t.bazaar)if(p?.at)destroy(p);t.bazaar=null;t.lastMarketX=null}return}
 const list=t.bazaar??=[]
 while(list.length>parts.length){const old=list.pop();if(old?.at)destroy(old)}
 if(t.bazaarGpu!==plates){t.bazaarGpu=plates;t.lastMarketX=null}
 else if(t.lastMarketX===cam.x&&t.lastMarketY===cam.y&&t.lastMarketZ===cam.z&&list.length===parts.length&&!t.moreTrim)return
 t.lastMarketX=cam.x;t.lastMarketY=cam.y;t.lastMarketZ=cam.z
 
 
 const captureBudget=24500+24500*Math.min(1,detail)
 let pixels=0;t.moreTrim=false
 for(let i=0;i<parts.length;i++){
 let q=parts[i],p=list[i],{x,y,z,yaw,size,res,first}=q
 if(p?.at&&(!p.wheelhouse||Math.abs(p.at.x-x)+Math.abs(p.at.y-y)+Math.abs(p.at.z-z)>.001)){destroy(p);p=null}
 if(!p?.at)p=list[i]=$spawnAt($s0, {at:[2,x,y,z],size:[size,size,size],rotation:[0,yaw,0],passable:true,wheelhouse:{first,fire:1}})
 const a=cam.x-x,b=cam.y-y,c=cam.z-z,d2=a*a+b*b+c*c
 if(p.sheet===plates&&(a-p.heldX)**2+(b-p.heldY)**2+(c-p.heldZ)**2<d2*.000016)continue
 const view=heldView(p.sheet===plates?p.wheelhouse.view:null,(atan2(a,c)-yaw)*16/PI,(atan2(b,hypot(a,c))/PI+.5)*11)
 const old=p.wheelhouse.n
 const n=Math.round(res*(d2<(old===res?23.04:22.09)?1:d2<(old>=Math.round(.77*res)?51.84:49)?.77:d2<(old>=Math.round(.57*res)?106.09:100)?.57:.44))
 if(view!==p.wheelhouse.view||n!==p.wheelhouse.n||p.sheet!==plates){
 if(pixels>=captureBudget&&d2>12.96){t.moreTrim=true;continue}
 pixels+=n*n
 let cells=capture(q,n,view,first);if(cells)gpu.writeBuffer(plates,first*4,cells*4)
 p.wheelhouse.view=view;p.wheelhouse.n=n;p.wheelhouse.cells=cells;p.sheet=plates
 }
 p.heldX=a;p.heldY=b;p.heldZ=c
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("marketTrim.js",$m,{"step":"each","game":true});
