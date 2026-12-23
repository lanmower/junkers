

import {mesh as metalForm} from "./salvage.js"
import {mesh as critterForm} from "./skitter.js"
import {mesh as canopy} from "./acacia.js"
import {mesh as bush} from "./thorn.js"
import {scatter} from "./geometry/scatter.js"
import {leafSheet} from "./fronds.js"
import {build} from "./mesh/mesh.js"
const sheet=leafSheet().thornLeafPair.source.getContext('2d').getImageData(0,0,256,1024).data
const forms=[],sectors=[],centres=[]


let soup=new Float32Array(28*1024)
function model(id){
 if(forms[id])return forms[id]
 let i=0
 const metal=id>=22&&id<=25||id>=28
 const out={vertex(x,y,z,nx,ny,nz,t,r,g,b,a,rough,m,s,f,l,o,w,h,u,v){
  if(i===soup.length){const bigger=new Float32Array(i*2);bigger.set(soup);soup=bigger}
  if(!(i%28)){soup[i+24]=r;soup[i+25]=g;soup[i+26]=b;soup[i+27]=metal?Math.round(m*10):+(rough<.5)}
  soup[i++]=x;soup[i++]=y;soup[i++]=z;soup[i++]=nx;soup[i++]=ny;soup[i++]=nz;soup[i++]=u;soup[i++]=v
  if(i%28===24)i+=4
 }}
 if(id>=30)metalForm(out,1,{salvage:{kind:id-25}});else if(id===29)metalForm(out,1,{salvage:{kind:4}});else if(id>=26)critterForm(out,1,{skitter:{snake:id===27}});else if(id>=22)metalForm(out,1,{salvage:{kind:id-22}});else if(id<15)canopy(out,1,{acacia:id});else if(id<20)bush(out,1,{thorn:id-15});else build(out,id===20?scatter.grass.mesh:scatter.daisies.mesh)
 return forms[id]=soup.slice(0,i)
}
function* divide(id,src,budget){
 const bins=Array.from({length:10},()=>[])
 for(let i=0;i<src.length;i+=28){
  if((budget.left-=2)<0)yield
  const x=(src[i]+src[i+8]+src[i+16])/3,z=(src[i+2]+src[i+10]+src[i+18])/3
  const bin=(src[i+1]+src[i+9]+src[i+17]<9||x*x+z*z<1.3)?0:1+Math.floor(9+Math.atan2(z,x)*9/(2*Math.PI))%9
  bins[bin].push(i)
 }
 const parts=[],info=[]
 for(const indices of bins)if(indices.length){
  const lo=[99,99,99],hi=[-99,-99,-99]
  for(const i of indices)for(let j=i;j<i+24;j+=8)for(let d=0;d<3;d++){lo[d]=Math.min(lo[d],src[j+d]);hi[d]=Math.max(hi[d],src[j+d])}
  const center=lo.map((x,d)=>(x+hi[d])*.5)
  let r=0
  for(const i of indices)for(let j=i;j<i+24;j+=8){const x=src[j]-center[0],y=src[j+1]-center[1],z=src[j+2]-center[2];r=Math.max(r,x*x+y*y+z*z)}
  parts.push({center,indices:Uint32Array.from(indices)})
  info.push({center,ppm:Math.min(32,Math.floor(126/Math.sqrt(r)))})
  if((budget.left-=indices.length*6)<0)yield
 }
 sectors[id]=parts;centres.push({id,info})
}


function plane(side){return {data:new Uint32Array(side*side*2),lo:new Uint16Array(side).fill(65535),hi:new Int16Array(side).fill(-1),stride:0}}
function clear(p,side){
 for(let y=0;y<p.stride;y++)if(p.hi[y]>=0){
  const offset=y*p.stride;p.data.fill(0,(offset+p.lo[y])*2,(offset+p.hi[y]+1)*2)
  p.lo[y]=65535;p.hi[y]=-1
 }
 p.stride=side
}
function scratch(side,capacity){return {layers:[plane(side)],small:plane(side>>1),ink:new Uint32Array(2*capacity),edge:new Uint32Array(capacity),left:0}}
const grass=scratch(128,128*128),press=scratch(512,32000),candidates=new Int32Array(4)
function weld(x,y,z,side,gap,words){
 let total=0,n=0,low=65536,high=0
 for(let j=y-1;j<=y;j++)for(let i=x-1;i<=x;i++){
  if(i<0||j<0||i>=side||j>=side)continue
  const h=words[2*(j*side+i)]>>>16
  if(h&&Math.abs(h-z)<=gap){total+=h;n++;low=Math.min(low,h);high=Math.max(high,h)}
 }
 if(!n)return 0
 const mean=total/n,mid=n<3?mean:(total-low-high)/(n-2)
 return Math.round((mean+(mid-mean)*.7*Math.min(1,Math.max(0,(high-low)/gap*2-1))-z)/8)&255
}
function* reducePlant(src,dst,side,id,budget){
 clear(dst,side)
 const fine=src.data,words=dst.data
 for(let y=0;y<side;y++){
  const x0=Math.min(src.lo[y*2],src.lo[y*2+1])>>1,x1=Math.max(src.hi[y*2],src.hi[y*2+1])>>1
  if(x1<x0)continue
  if((budget.left-=2*(x1-x0+1))<0)yield
  dst.lo[y]=x0;dst.hi[y]=x1
  for(let x=x0;x<=x1;x++){
   let n=0
   for(let k=0;k<4;k++){
    const i=((2*y+(k>>1))*side*2+2*x+(k&1))*2,z=fine[i]>>>16
    if(!z)continue
    let j=n++
    while(j&&(fine[candidates[j-1]]>>>16)>z){candidates[j]=candidates[j-1];j--}
    candidates[j]=i
   }
   if(!n)continue
   let h=Math.imul(x+id*271,73856093)^Math.imul(y,19349663)
   h=Math.imul(h^(h>>>16),0x7feb352d)
   if(n<=(h>>>30))continue
   const pick=candidates[n>>1],at=2*(y*side+x)
   words[at]=(fine[pick]&0xffff0000)|x|(y<<8);words[at+1]=fine[pick+1]
  }
 }
}
function* raster(id,view,mid,width,density,limit,part,budget){
 const multi=id>=28?false:id<15?density<=9:id<20?density<=24:density<=36
 const deep=!!part||id>=28||id>=22&&density>=16
 const foliage=id<22||id===26||id===27,meadow=id===20||id===21
 const side=multi?width*2:width,ppm=multi?density*2:density,spacing=Math.max(42,Math.round(2200/density))
 const layers=budget.layers,n=deep?6:1
 const verts=model(id);let a=view%32*Math.PI/16,e=((view>>5)/11-.5)*Math.PI
 if(view>=1024){const k=view-1024,u=k%33-16,v=Math.floor(k/33)-16,y=16-Math.abs(u)-Math.abs(v),x=y<0?Math.sign(u)*(16-Math.abs(v)):u,z=y<0?Math.sign(v)*(16-Math.abs(u)):v;a=x||z?Math.atan2(x,z):0;e=Math.atan2(y,Math.hypot(x,z))}
 const ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e),half=side/2-.5
 const ox=part?part.center[0]:0,oy=part?part.center[1]:mid,oz=part?part.center[2]:0
 for(let l=0;l<n;l++){if(!layers[l])layers[l]=plane(512);clear(layers[l],side)}
 const end=part?part.indices.length:verts.length/28
 const front=layers[0].data
 for(let face=0;face<end;face++){
  if((budget.left-=12)<0)yield
  const i=part?part.indices[face]:face*28
  const ax=verts[i]-ox,ay=verts[i+1]-oy,az=verts[i+2]-oz,ad=ax*sa+az*ca
  const qx=verts[i+8]-ox,qy=verts[i+9]-oy,qz=verts[i+10]-oz,qd=qx*sa+qz*ca
  const rx=verts[i+16]-ox,ry=verts[i+17]-oy,rz=verts[i+18]-oz,rd=rx*sa+rz*ca
  const X=half+ppm*(ca*ax-sa*az),Y=half+ppm*(se*ad-ce*ay)
  const bx=half+ppm*(ca*qx-sa*qz)-X,by=half+ppm*(se*qd-ce*qy)-Y,cx=half+ppm*(ca*rx-sa*rz)-X,cy=half+ppm*(se*rd-ce*ry)-Y,det=bx*cy-by*cx
  if(Math.abs(det)<1e-8)continue
  const left=Math.max(0,Math.ceil(X+Math.min(0,bx,cx))),right=Math.min(side-1,Math.floor(X+Math.max(0,bx,cx))),top=Math.max(0,Math.ceil(Y+Math.min(0,by,cy))),bottom=Math.min(side-1,Math.floor(Y+Math.max(0,by,cy)))
  if(left>right||top>bottom)continue
  const Z=32768+2048*(ce*ad+se*ay),Q=32768+2048*(ce*qd+se*qy),R=32768+2048*(ce*rd+se*ry)
  for(let y=top;y<=bottom;y++){
   if((budget.left-=right-left+1)<0)yield
   for(let x=left;x<=right;x++){
    const b=((x-X)*cy-(y-Y)*cx)/det,c=((y-Y)*bx-(x-X)*by)/det,d=1-b-c
    if(b<0||c<0||d<0)continue
    const slot=(y*side+x)*2,z=Math.round(d*Z+b*Q+c*R);if(!deep&&z<=(front[slot]>>>16))continue
    let shade=1,nx=d*verts[i+3]+b*verts[i+11]+c*verts[i+19],ny=d*verts[i+4]+b*verts[i+12]+c*verts[i+20],nz=d*verts[i+5]+b*verts[i+13]+c*verts[i+21]
    if(foliage&&verts[i+27]){
     const uv=4*(Math.floor(255*(verts[i+6]*d+verts[i+14]*b+verts[i+22]*c))+256*Math.floor(511*(verts[i+7]*d+verts[i+15]*b+verts[i+23]*c)))
     if(sheet[uv+3]<112)continue
     shade=sheet[uv+1]/255;nx+=(sheet[uv+524288]-128)/160;nz+=(sheet[uv+524289]-128)/160
    }
    const sign=(nx*sa*ce+ny*se+nz*ca*ce<0?-1:1)/(Math.abs(nx)+Math.abs(ny)+Math.abs(nz)||1)
    nx*=sign;ny*=sign;nz*=sign
    const u=nz<0?(1-Math.abs(ny))*(nx<0?-1:1):nx,v=nz<0?(1-Math.abs(nx))*(ny<0?-1:1):ny
    
    let position=(multi?0:x|(y<<8))|(z<<16)
    let dye=(Math.round(127*u+128)<<16)|(Math.round(127*v+128)<<24)
    if(foliage)dye|=Math.round(31*verts[i+24]*shade)|(Math.round(63*verts[i+25]*shade)<<5)|(Math.round(31*verts[i+26]*shade)<<11)
    else dye|=(verts[i+27]<<12)|(id===28?0x5ad:0)
    for(let l=0;l<n;l++){
     const p=layers[l],layer=p.data,old=layer[slot],diff=(position>>>16)-(old>>>16)
     if(diff>0){
      const prev=layer[slot+1];layer[slot]=position;layer[slot+1]=dye
      if(!old){p.lo[y]=Math.min(p.lo[y],x);p.hi[y]=Math.max(p.hi[y],x);break}
      if(diff<spacing)break
      position=old;dye=prev
     }else if(diff>-spacing)break
    }
   }
  }
 }
 let count=0
 const gap=id>=28?Math.min(930,Math.round(6300/density)):id<15?(part?220:820):density>50?105:200
 for(let l=0;l<n;l++){
  if(multi)yield* reducePlant(layers[l],budget.small,width,id,budget)
  const plane=multi?budget.small:layers[l],pixels=plane.data
  for(let row=0;row<width;row++){
   if(plane.hi[row]<0)continue
   if((budget.left-=plane.hi[row]-plane.lo[row]+1)<0)yield
   const last=(row*width+plane.hi[row])*2
   for(let k=(row*width+plane.lo[row])*2;k<=last;k+=2)if(pixels[k]){
    const word=pixels[k],x=word&255,z=word>>>16
    budget.ink[count*2]=word;budget.ink[count*2+1]=pixels[k+1]
    if(!meadow){
     if((budget.left-=14)<0)yield
     budget.edge[count]=weld(x,row,z,width,gap,pixels)|(weld(x+1,row,z,width,gap,pixels)<<8)|(weld(x,row+1,z,width,gap,pixels)<<16)|(weld(x+1,row+1,z,width,gap,pixels)<<24)
    }
    if(++count===limit)return count
   }
  }
 }
 return count
}
const bins=[]
function* capture(j){
 const {id,view,mid,part,limit}=j
 const src=model(id)
 if(id<15&&!sectors[id])yield* divide(id,src,press)
 const component=part>=0?sectors[id][part]:null
 for(;;){
  const count=yield* raster(id,view,mid,256,j.ppm,limit,component,press)
  if(count===limit&&j.ppm>1){j.ppm=Math.max(1,component?j.ppm-3:Math.floor(j.ppm*.8));continue}
  
  const step=1<<Math.max(5,29-Math.clz32(Math.max(1,count)))
  const cap=Math.max(32,Math.ceil(count/step)*step)
  const data=bins[cap]?.pop()||new Uint32Array(cap*3)
  data.set(press.ink.subarray(0,2*count));data.set(press.edge.subarray(0,count),2*count)
  j.data=data;j.count=count
  return j
 }
}


const sides=[128,64,32,24,16],rates=[68,36,19,14,10],caps=[640,256,96,44,20],rows=[7,6,5,8,11,4,9,3,10,2,1,0]
let meadow=0,strip=null,packet=null,job=null,active=null
function* band(data){
 const flower=meadow&1,first=rows[meadow>>1]*32+flower*384
 let base=160,lastBase=0
 for(let mip=0;mip<5;mip++){
  const bank=base,cap=caps[mip]
  for(let k=0;k<32;k++){
   
   const hits=yield* raster(20+flower,first%384+k,flower?.33:.49,sides[mip],rates[mip],sides[mip]*sides[mip],null,grass)
   if((grass.left-=Math.min(hits,cap))<0)yield
   let count=Math.min(hits,cap)
   if(hits>cap){
    for(let i=0;i<cap;i++){
     const at=2*Math.floor((i+.5)*hits/cap)
     data[base+2*i]=grass.ink[at];data[base+2*i+1]=grass.ink[at+1]
    }
   }else if(count)data.set(grass.ink.subarray(0,2*count),base)
   else if(mip&&data[(mip-1)*32+k]){
    
    
    const prev=lastBase+2*(k*caps[mip-1]+(data[(mip-1)*32+k]>>1)),word=data[prev]
    const side=sides[mip],half=sides[mip-1]*.5,scale=rates[mip]/rates[mip-1]
    const x=Math.floor(((word&255)+.5-half)*scale+side*.5),y=Math.floor((((word>>8)&255)+.5-half)*scale+side*.5)
    if(x>=0&&y>=0&&x<side&&y<side){data[base]=(word&0xffff0000)|x|(y<<8);data[base+1]=data[prev+1];count=1}
   }
   data[mip*32+k]=count;base+=2*cap
  }
  lastBase=bank
 }
 meadow++
 return {first,data}
}
onmessage=({data})=>{
 const {jobs,small,reuse,spare,keep}=data
 if(spare)packet=spare
 for(const typed of reuse){const bin=bins[typed.length/3]??=[];if(bin.length<(typed.length>12000?1:3))bin.push(typed)}
 const done=[],transfer=[]
 press.left=small?126000:236000
 
 if(active&&(!keep||jobs[0]?.score< -49000&&job.score>=-49000))active=null
 let i=0
 while(press.left>0){
  if(!active){
   if(i===jobs.length)break
   job=jobs[i++];active=capture(job)
  }
  const result=active.next()
  if(!result.done)break
  done.push(result.value);transfer.push(result.value.data.buffer);active=null
 }
 let part=null
 if(meadow<24){
  grass.left=small?112000:196000
  if(!strip)strip=band(packet||new Uint32Array(160+64*1056))
  const result=strip.next()
  if(result.done){part=result.value;packet=null;strip=null;transfer.push(part.data.buffer)}
 }
 postMessage({done,part,centres,pending:active?job.stamp:0,more:meadow<24},transfer)
 centres.length=0
}
