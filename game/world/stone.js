import{module as $module,nearAt as $nearAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./stone.js";$run.rule=3;const $s0=$site("stone.js",72,0),$s1=$site("stone.js",73,1);import { cuts } from "./rockfaces.js"



const shapes=cuts.map(([verts,tris],form)=>{
 const points=form<10?verts:verts.map(([x,y,z])=>[x*3.82,(y-.36)*3.82+.85,z*3.82])
 const indices=[]
 for(const f of tris)indices.push(f[0],f[1],f[2])
 let radius=0
 const src=new Float32Array(points.length*3)
 for(let i=0;i<points.length;i++){
  const p=points[i],j=3*i
  src[j]=p[0];src[j+1]=p[1];src[j+2]=p[2]
  radius=Math.max(radius,Math.hypot(src[j],src[j+1],src[j+2]))
 }
 return {src,indices,radius,tmp:new Float64Array(src.length)}
})



const N=12,STRIDE=10
function cell(v){return Math.min(N-1,Math.max(0,Math.floor(v)))}
function projection(t,form,X,Z,reach=6){
 const p=t.at,s=t.size,r=t.rotation
 const x=p.x,y=p.y,z=p.z,w=s.x,h=s.y,d=s.z,rx=r.x,ry=r.y,rz=r.z
 const old=t.stoneProjection
 if(old && old.source===shapes[form] && old.bins && old.form===form && old.x===x && old.y===y && old.z===z &&
    old.w===w && old.h===h && old.d===d && old.rx===rx && old.ry===ry && old.rz===rz)return old
 const {src,indices,radius,tmp}=shapes[form]
 if(Math.max(Math.abs(X-x),Math.abs(Z-z))>reach+radius*Math.max(Math.abs(w),Math.abs(h),Math.abs(d)))return null
 const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz)
 let left=Infinity,right=-Infinity,back=Infinity,front=-Infinity,top=-Infinity,bottom=Infinity
 for(let i=0;i<src.length;i+=3){
  
  const a=src[i]*w,b=src[i+1]*h,c=src[i+2]*d
  const u=cz*a-sz*b,v=sz*a+cz*b,q=sx*v+cx*c
  const A=x+cy*u+sy*q,B=y+cx*v-sx*c,C=z-sy*u+cy*q
  tmp[i]=A;tmp[i+1]=B;tmp[i+2]=C
  left=Math.min(left,A);right=Math.max(right,A)
  back=Math.min(back,C);front=Math.max(front,C);top=Math.max(top,B);bottom=Math.min(bottom,B)
 }
 const gx=N/(right-left||1),gz=N/(front-back||1)
 const faces=new Float64Array(indices.length/3*STRIDE)
 const bins=Array.from({length:N*N},()=>[])
 for(let i=0,j=0;i<indices.length;i+=3,j+=STRIDE){
  const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2]
  const A=tmp[a],B=tmp[a+1],C=tmp[a+2]
  const bx=tmp[b]-A,bz=tmp[b+2]-C,ex=tmp[c]-A,ez=tmp[c+2]-C
  const det=bx*ez-bz*ex
  if(det===0)continue
  faces[j]=Math.max(B,tmp[b+1],tmp[c+1])
  faces[j+1]=A;faces[j+2]=C;faces[j+3]=B
  faces[j+4]=ez/det;faces[j+5]=-ex/det;faces[j+6]=-bz/det;faces[j+7]=bx/det
  faces[j+8]=tmp[b+1]-B;faces[j+9]=tmp[c+1]-B
  const lo=cell((Math.min(A,tmp[b],tmp[c])-left)*gx),hi=cell((Math.max(A,tmp[b],tmp[c])-left)*gx)
  const first=cell((Math.min(C,tmp[b+2],tmp[c+2])-back)*gz),last=cell((Math.max(C,tmp[b+2],tmp[c+2])-back)*gz)
  for(let row=first;row<=last;row++)for(let col=lo;col<=hi;col++)bins[row*N+col].push(j)
 }
 const out={source:shapes[form],form,x,y,z,w,h,d,rx,ry,rz,left,right,back,front,top,bottom,gx,gz,faces,bins}
 t.stoneProjection=out
 return out
}

export function rocksAt(x,y,z,r=6){
 const rocks=[]
 function add(t,form){
  const a=projection(t,form,x,z,r)
  if(a && x+r>=a.left && x-r<=a.right && z+r>=a.back && z-r<=a.front)rocks.push(a)
 }
 
 const center=[1,x,y,z],reach=18+r+Math.abs(y)
 for(const t of $nearAt($s0, center,reach,'kopje'))add(t,t.kopje.form%10)
 for(const t of $nearAt($s1, center,reach,'thorn'))if(t.thorn===5||t.thorn===6)add(t,t.thorn+5)
 rocks.sort((a,b)=>b.top-a.top)
 return function stoneHeight(x,z,ground){
  let h=ground
  for(let i=0;i<rocks.length;i++){
   const a=rocks[i]
   if(a.top<=h)break
   
   if(a.bottom-ground>3.08)continue
   if(x<a.left || x>a.right || z<a.back || z>a.front)continue
   const bin=a.bins[cell((z-a.back)*a.gz)*N+cell((x-a.left)*a.gx)],f=a.faces
   for(let k=0;k<bin.length;k++){
    const j=bin[k]
    if(f[j]<=h)continue
    const dx=x-f[j+1],dz=z-f[j+2],u=f[j+4]*dx+f[j+5]*dz
    if(u< -1e-9 || u>1.000000002)continue
    const v=f[j+6]*dx+f[j+7]*dz
    if(v>=-1e-9 && u+v<=1.000000001)h=Math.max(h,f[j+3]+u*f[j+8]+v*f[j+9])
   }
  }
  return h
 }
}

;$run.rule=2;$module("stone.js",$m,{"game":true});
