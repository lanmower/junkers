import{module as $module,on,time}from"../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./detailYard.js";$run.rule=3;import {cabins} from "./outpost.js"
import {bazaar} from "./bazaar.js"
import {mill} from "./mill.js"
import {lost} from "./fleet.js"
import {plating} from "./plating.js"
import {pieces} from "./fittings.js"
import {heldView} from "./heldView.js"


const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+b[i]*v,0),len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),unit=a=>a.map(v=>v/len(a)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]


const ironBlocks=new Uint32Array(1024)
let blockCount=0, marketWarm=0


const uploadLo=new Uint16Array(22).fill(2560),uploadHi=new Uint16Array(22)
const pendingLo=new Uint16Array(22).fill(2560),pendingHi=new Uint16Array(22)
let sentIron=false
on("frame",()=>{if(marketWarm>0)marketWarm--})
export function startIron(){
 if(sentIron){pendingLo.fill(2560);pendingHi.fill(0);sentIron=false;blockCount=0}
 if(ironReady&&ironBoot<=0){
  for(let i=0;i<22;i++){
   const o=owners[i],cache=o?.ironCache
   if(o?.yard?.side===41&&cache?.used&&(cache.refresh>0||marketWarm>0&&o.wreck.kind===15)){if(cache.refresh>0)cache.refresh--;queueIron(i,0,cache.used)}
  }
 }
 if(ironBoot>0){
  ironBoot--
  for(let i=0;i<owners.length;i++){
   const o=owners[i];if(o?.yard?.side===41&&o.ironCache?.used)queueIron(i,0,o.ironCache.used)
  }
 }
}
export function finishIron(){
 blockCount=0
 for(let slot=0;slot<22;slot++)if(pendingHi[slot]>pendingLo[slot]){
  
  
  const end=Math.min(pendingHi[slot],owners[slot]?.ironCache?.used??0)
  if(end>pendingLo[slot])sendIron(slot,pendingLo[slot],end)
 }
 if(blockCount){ironBlocks[0]=blockCount;gpu.writeBuffer(ironBlocks,0,blockCount+1)}}
export const ironPasses=[{label:'Expand fitting labels',shader:'expandIron',count:()=>blockCount*64},{label:'Pack fitting runs',shader:'packIron',count:()=>{sentIron=true;return blockCount*64}}]
function queueIron(slot,first,last){
 if(last<=first)return
 pendingLo[slot]=Math.min(first,pendingLo[slot]);pendingHi[slot]=Math.max(last,pendingHi[slot])
}
function sendIron(slot,first,last){
 const lo=slot*2560+first,hi=slot*2560+last
 
 if(uploadHi[slot]>uploadLo[slot]){
  gpu.writeBuffer(labels,(slot*2560+uploadLo[slot])*4,(uploadHi[slot]-uploadLo[slot])*4)
  uploadLo[slot]=2560;uploadHi[slot]=0
 }
 for(let i=lo;i<hi;i+=64)ironBlocks[++blockCount]=i|((Math.min(64,hi-i)-1)<<16)
}
const profiles=()=>22*2560*112
const directions=new Float32Array(384*4)


const platedStock=pieces.concat(lost,mill,cabins).map((stock,i)=>plating(i===15?bazaar:stock))
const shapes=new Float32Array(platedStock.reduce((n,stock)=>n+stock.length,0)*20),runs=()=>22*32768*4,labels=new Uint32Array(22*2560*4)
export const buffers={ironBlocks,ironParts:shapes,ironRuns:runs,ironLabels:labels,heldDirections:directions,ironProfiles:profiles}

const sets=new Array(25)


let millJob=null,quietFrames=0
function warmExchange(){
 if(sets[15]?.geometry===shapes)return
 if(!millJob||millJob.geometry!==shapes)millJob={geometry:shapes,rows:castStock(15)}
 if(millJob.rows.next().done)millJob=null
}
$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 if(!ironReady||sets[15]?.geometry===shapes||mainCamera?.at?.space!==1)return
 $run.rule=2;if(++quietFrames>15)warmExchange();$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}})
function materialize(idx){
 if(idx===15){do{warmExchange()}while(millJob);return sets[idx]}
 return castStock(idx).next().value
}
function* castStock(idx){
 let begin=0;for(let j=0;j<idx;j++)begin+=platedStock[j].length
 let index=begin
 const rows=platedStock[idx],piecesHere=new Array(rows.length)
 for(let i=0;i<rows.length;i++){
  if(idx===15&&i&&i%160===0)yield
  const v=rows[i],type=v[1],a=[v[2],v[3],v[4]],b=[v[5],v[6],v[7]],c=type===1?[v[8],v[9],v[10]]:[0,0,0],d=type?[v[11],v[12],v[13]]:c
  const r=type?0:v[8],R=type?0:v[9],id=index++,at=id*20
  for(let j=0;j<3;j++){
   if(type!==1)b[j]-=a[j]
   if(type===2)d[j]-=a[j]
   a[j]+=(b[j]+c[j]+d[j])*.5
   shapes[at+j]=a[j];shapes[at+4+j]=b[j];shapes[at+8+j]=c[j];shapes[at+12+j]=d[j]
  }
  const lb=len(b),lc=len(c),ld=len(d),long=lb>=lc&&lb>=ld?b:lc>=ld?c:d
  shapes[at+3]=v[0];shapes[at+7]=r;shapes[at+11]=R;shapes[at+15]=type
  for(let j=0;j<3;j++)shapes[at+16+j]=long[j]
  piecesHere[i]={radius:.5*(lb+lc+ld)+Math.max(r,R),id,center:a,b,c,d,r:Math.max(r,R),long}
 }
 
 
 
 let best=0
 if(idx<15)for(const p of piecesHere){
  if(p.r||!len(p.c))continue
  const b=len(p.b),c=len(p.c),d=len(p.d)
  if(Math.min(b,c,d)<.6||b*d<6||b*d<=best||Math.abs(dot(p.b,p.d))>.001*b*d)continue
  best=b*d
  piecesHere.block=[p.d,p.c].map(axis=>({center:p.center,u:unit(p.b),v:unit(axis),n:unit(cross(p.b,axis)),w:b*.5,h:len(axis)*.5}))
 }
 
 
 const tree=[]
 function branch(lo,end){
  let a=Infinity,b=Infinity,c=Infinity,A=-Infinity,B=-Infinity,C=-Infinity
  let l=Infinity,m=Infinity,n=Infinity,L=-Infinity,M=-Infinity,N=-Infinity
  for(let i=lo;i<end;i++){
   const p=piecesHere[i],x=p.center[0],y=p.center[1],z=p.center[2]
   const u=project(p,1,0,0)*.5,v=project(p,0,1,0)*.5,w=project(p,0,0,1)*.5
   a=Math.min(a,x-u);b=Math.min(b,y-v);c=Math.min(c,z-w)
   A=Math.max(A,x+u);B=Math.max(B,y+v);C=Math.max(C,z+w)
   l=Math.min(l,x);m=Math.min(m,y);n=Math.min(n,z);L=Math.max(L,x);M=Math.max(M,y);N=Math.max(N,z)
  }
  const g={lo,end,x:(A+a)*.5,y:(B+b)*.5,z:(C+c)*.5,u:(A-a)*.5,v:(B-b)*.5,w:(C-c)*.5,r:0,next:0,leaf:end-lo<=10}
  g.r=Math.sqrt(g.u*g.u+g.v*g.v+g.w*g.w);tree.push(g)
  if(!g.leaf){
   const axis=L-l>=Math.max(M-m,N-n)?0:M-m>=N-n?1:2
   const mid=(lo+end)>>1
   let i=lo,j=end-1
   while(i<j){
    const pivot=piecesHere[(i+j)>>1].center[axis];let h=i,k=j
    while(h<=k){
     while(piecesHere[h].center[axis]<pivot)h++
     while(piecesHere[k].center[axis]>pivot)k--
     if(h<=k){const tmp=piecesHere[h];piecesHere[h++]=piecesHere[k];piecesHere[k--]=tmp}
    }
    if(mid<=k)j=k;else if(mid>=h)i=h;else break
   }
   branch(lo,mid);branch(mid,end)
  }
  g.next=tree.length
 }
 if(piecesHere.length)branch(0,piecesHere.length)
 piecesHere.tree=tree;piecesHere.begin=begin;piecesHere.geometry=shapes
 if(ironReady&&index>begin)gpu.writeBuffer(shapes,begin*20,(index-begin)*20)
 sets[idx]=piecesHere
 return piecesHere
}
 const bands=[6,9,12,16,22,29,38,46,55,67,81,99],rates=[31,25,21,17,14,11,9,7.5,6,5,4,3,2.25]
function project(p,x,y,z){
 const b=p.b,c=p.c,d=p.d
 return Math.abs(x*b[0]+y*b[1]+z*b[2])+Math.abs(x*c[0]+y*c[1]+z*c[2])+Math.abs(x*d[0]+y*d[1]+z*d[2])+2*p.r
}
const heldAxes=Array.from({length:384},(_,i)=>{
 const a=(i%32)*Math.PI/16,e=((i>>5)/11-.5)*Math.PI,sx=Math.sin(a),cx=Math.cos(a)
 directions[i*4]=sx;directions[i*4+1]=cx;directions[i*4+2]=Math.sin(e);directions[i*4+3]=Math.cos(e)
 return {x:sx*Math.cos(e),y:Math.sin(e),z:cx*Math.cos(e),sx,cx}
})
const owners=new Array(22).fill(null)



const fullPlanes=new Float64Array(16)
const floorRates=[0,6,9,12,16,22,29,38,46,55,67,81,99]
const yawGuard=heldAxes.map((a,i)=>{const row=i>>5;return row===0||row===11?-1:Math.cos((.5+.13/Math.sin(row*Math.PI/11))*Math.PI/16)})
const rowLow=Array.from({length:12},(_,r)=>r===0?-2:Math.sin(((r-.63)/11-.5)*Math.PI))
const rowHi=Array.from({length:12},(_,r)=>r===11?2:Math.sin(((r+.63)/11-.5)*Math.PI))
function basisFor(t,cam,ax,cs,sn,fx,fy,fz){
 const pitch=cam.rotation.x,bank=cam.rotation.z,sa=Math.sin(ax),ca=Math.cos(ax),sp=Math.sin(pitch),cp=Math.cos(pitch),caB=Math.cos(bank),saB=Math.sin(bank)
 const y=Math.tan(cam.camera*.5),x=y*canvas.width/canvas.height
 for(let j=0;j<4;j++){
  const hor=j<2,k=(j&1)?1:-1
  
  const u=(hor?caB:-saB)*k,v=(hor?saB:caB)*k,w=hor?x:y
  const a=ca*u+sa*sp*v-fx*w,b=v*cp-fy*w,c=ca*sp*v-sa*u-fz*w
  const X=(a*cs+b*sn)*t.size.x,Y=(b*cs-a*sn)*t.size.y,Z=c*t.size.z
  const den=1/Math.sqrt(X*X+Y*Y+Z*Z),o=j*4
  fullPlanes[o]=X*den;fullPlanes[o+1]=Y*den;fullPlanes[o+2]=Z*den;fullPlanes[o+3]=Math.sqrt(1+w*w)*den
 }
}


function sheetView(old,x,y,z,dist){
 if(old!==undefined){
  const row=old>>5,axis=heldAxes[old]
  if(y>rowLow[row]*dist&&y<rowHi[row]*dist&&((row===0||row===11)||x*axis.sx+z*axis.cx>yawGuard[old]*Math.sqrt(x*x+z*z)))return old
 }
 return heldView(old,Math.atan2(x,z)*16/Math.PI,(Math.atan2(y,Math.sqrt(x*x+z*z))/Math.PI+.5)*11)
}
let ironReady=false,ironBoot=0;$run.rule=3;
on('gpu',()=>{ironReady=true;ironBoot=3;gpu.writeBuffer(directions);gpu.writeBuffer(shapes);gpu.writeBuffer(labels)})
const strideFactors=[1,.67,.4489,.300763,.20151121,.133,.085]
export function flushMill(market){
 for(let i=0;i<owners.length;i++){
 const o=owners[i];if(o?.at?.space!==2||!o.yard||o.yard.side!==41||(o.wreck?.kind===15)!==market)continue
 const words=o.ironCache?.total||0;if(words){queueIron(i,0,o.ironCache.used||0)}
 }
}



function shadeCone(b,X,Y,Z,cone){
 if(!b)return false
 const x=b.center[0]-X,y=b.center[1]-Y,z=b.center[2]-Z
 const n=b.n,dir=x*n[0]+y*n[1]+z*n[2],D=Math.abs(dir)
 const span=Math.sqrt(x*x+y*y+z*z),pad=.17+span*.009
 if(D<.5*span||D<1||span>30||Math.min(b.w,b.h)<pad+.25)return false
 const sign=dir<0?-1:1
 for(let i=0;i<3;i++)cone[i]=n[i]*sign
 cone[3]=D
 for(let j=1;j<=4;j++){
  const u=j<3?b.u:b.v,S=j%2?1:-1,o=j*4
  const k=(j<3?b.w:b.h)-pad-S*(x*u[0]+y*u[1]+z*u[2]),inv=1/Math.sqrt(k*k+D*D)
  for(let i=0;i<3;i++)cone[o+i]=(cone[i]*k+S*D*u[i])*inv
 }
 return true
}
function buried(x,y,z,r,cone){
 if(x*cone[0]+y*cone[1]+z*cone[2]<cone[3]+r)return false
 for(let i=4;i<20;i+=4)if(x*cone[i]+y*cone[i+1]+z*cone[i+2]<r)return false
 return true
}


function footprint(v,far){return far&&v<=1?1:far&&v<=2?3:Math.max(2,Math.ceil(v))}
let lastSpace=0,drawEpoch=0
export function detail(t,X,Y,Z,focus=600){const $r=$run.rule,$t=$run.thing;try{
 if(lastSpace!==t.at.space){lastSpace=t.at.space;drawEpoch++;owners.fill(null)}
 const cam=mainCamera,rot=cam.rotation,ax=rot.y-t.rotation.y,cy=Math.cos(rot.x),fx=-Math.sin(ax)*cy,fy=Math.sin(rot.x),fz=-Math.cos(ax)*cy,cs=Math.cos(t.rotation.z),sn=Math.sin(t.rotation.z)
 const F=(cs*fx+sn*fy)*t.size.x,G=(cs*fy-sn*fx)*t.size.y,H=fz*t.size.z
 const angle=Math.atan(Math.tan(cam.camera*.5)*Math.hypot(1,canvas.width/canvas.height))+.13,limit=-Math.cos(angle)
 const wire=!!cam.eye?.wire
 const kind=t.wreck.kind,parts=sets[kind]?.geometry===shapes?sets[kind]:materialize(kind),scale=Math.max(t.size.x,t.size.y,t.size.z),minimum=Math.min(t.size.x,t.size.y,t.size.z)
 let cache=t.ironCache
 const same=cache&&cache.packRevision===9&&cache.geometry===shapes&&cache.source===runs&&cache.parts===parts&&cache.labels===labels&&cache.profiles===profiles
 let slot=same?cache.slot:-1
 if(slot<0||owners[slot]!==t)slot=owners.indexOf(t)
 const good=!!same&&cache.capture===detail&&cache.space===t.at.space&&cache.epoch===drawEpoch&&cache.used!==undefined&&slot>=0&&t.yard?.side===41&&slot===cache.slot&&cache.total!==undefined
 const travel=good?(cache.x-X)**2+(cache.y-Y)**2+(cache.z-Z)**2:Infinity
 const rotation=good?(cache.f-F)**2+(cache.g-G)**2+(cache.h-H)**2:Infinity
 const dist2=X*X+(Y-5)*(Y-5)+Z*Z
 if(good&&dist2>4900&&cache.total>0&&cache.wire===wire&&travel<Math.min(6.25,dist2*.00032)&&rotation<.004*minimum*minimum&&cache.aspect===canvas.width/canvas.height&&cache.fov===cam.camera&&cache.scale===scale){t.ironStamp=time.now;return true}
 $run.rule=2;if(good&&cache.focus===focus&&travel<Math.min(.0144,.000009*dist2+.0000001)&&rotation<.0012*minimum*minimum&&cache.l===limit&&Math.abs(cache.bank-rot.z)<.018&&cache.aspect===canvas.width/canvas.height&&cache.fov===cam.camera&&cache.scale===scale){
  if(cache.wire!==wire){t.yard.cells=wire?cache.used:cache.total*16;cache.wire=wire}
  return true
 }
 
 if(kind>=22){slot=17+t.wreck.slot;owners[slot]=t}
 if(slot<0){slot=owners.findIndex((o,i)=>i<(t.at.space===2?22:17)&&(!o||o.yard?.side!==41&&o.ironStamp!==time.now));if(slot<0)slot=owners.length;if(slot>=22)return false;owners[slot]=t}
 t.ironStamp=time.now
 const start=slot*16384,runStart=start*2,base=slot*10240
 if(!same){
  cache=t.ironCache={packRevision:9,farPitch:new Uint16Array(parts.length),weight:new Float32Array(parts.length),hidden:new Uint8Array(parts.length),geometry:shapes,source:runs,profiles,parts,labels,slot,ext:new Float64Array(3*parts.length),visible:new Uint16Array(parts.length),density:new Float64Array(parts.length),layout:new Uint32Array(parts.length*3),tiles:[],levels:new Uint8Array(parts.length)}
 }
 const {ext,visible,density,layout,tiles,levels}=cache
 const planes=fullPlanes
 basisFor(t,cam,ax,cs,sn,fx,fy,fz)
 
 
 const surface=kind<15||kind>=22,detailScale=kind>=16&&kind<22?.74:1
 const invFocus=surface?Math.max(1,Math.min(2,565/focus)):1
 const budget=kind>=22&&dist2<576?Math.round(Math.max(16384,Math.min(57000,focus*focus*.134))):surface?Math.round(Math.max(9600,Math.min(36000,focus*focus*.068))):65536
 const {weight,hidden}=cache
 const cone=cache.occlusion??=new Float64Array(20)
 const masked=kind>=5&&dist2>196&&surface&&focus>=400&&parts.block&&(shadeCone(parts.block[0],X,Y,Z,cone)||shadeCone(parts.block[1],X,Y,Z,cone))
 let used=0,blocked=0,skipped=0,visited=0
 const wholeCabin=kind<5||kind>=22&&dist2<225
 const tree=parts.tree
 
 
 for(let cursor=0;cursor<tree.length;){
  const g=tree[cursor++],dx=g.x-X,dy=g.y-Y,dz=g.z-Z
  const far=Math.sqrt(dx*dx+dy*dy+dz*dz)+g.r,margin=.53+.058*far*scale
  let outside=false
  visited++
  for(let j=0;j<16;j+=4){
   const a=planes[j],b=planes[j+1],c=planes[j+2]
   if(dx*a+dy*b+dz*c>Math.abs(a)*g.u+Math.abs(b)*g.v+Math.abs(c)*g.w+.12+margin*planes[j+3]){outside=true;break}
  }
  if(!wholeCabin&&outside||masked&&buried(dx,dy,dz,g.r+.12+.009*far,cone)){
   skipped+=g.end-g.lo;if(!outside)blocked+=g.end-g.lo
   cursor=g.next;continue
  }
  if(!g.leaf)continue
  for(let i=g.lo;i<g.end;i++){
  const p=parts[i],x=X-p.center[0],y=Y-p.center[1],z=Z-p.center[2]
  const length=Math.sqrt(x*x+y*y+z*z),dist=length*scale
  if(!wholeCabin&&dist>14&&x*F+y*G+z*H>dist*limit+p.radius*scale+.45)continue
  
  
  const slack=.53+.058*dist
  const radius=p.radius+.12
  if(!wholeCabin&&(-x*planes[0]-y*planes[1]-z*planes[2]>radius+slack*planes[3]||
     -x*planes[4]-y*planes[5]-z*planes[6]>radius+slack*planes[7]||
     -x*planes[8]-y*planes[9]-z*planes[10]>radius+slack*planes[11]||
     -x*planes[12]-y*planes[13]-z*planes[14]>radius+slack*planes[15]))continue
  if(surface&&kind>=5&&kind<22){
   if(masked&&buried(-x,-y,-z,p.radius+.12+.009*length,cone)){blocked++;continue}
   
   
   const depth=-(x*F+y*G+z*H),r=p.radius*scale
   if(depth>r+1&&2*r*focus<(hidden[i]?1.65:1.15)*(depth-r)){
    hidden[i]=1;continue
   }
   hidden[i]=0
   
   
   if(p.radius>.5){
    let miss=false
    for(let j=0;j<16;j+=4){
     const a=planes[j],b=planes[j+1],c=planes[j+2],gap=-x*a-y*b-z*c
     if(gap>.12+slack*planes[j+3]&&gap>.12+slack*planes[j+3]+.5*project(p,a,b,c)){miss=true;break}
    }
    if(miss)continue
   }
  }
  const tile=sheetView(tiles[i],x,y,z,length);tiles[i]=tile
  let lev=levels[i]
  
  const range=dist*invFocus*(kind>=22?.58+.42*Math.max(0,Math.min(1,(dist-14)/16)):1)
  while(lev<bands.length&&range>bands[lev]*(lev>=7?1.1:1.025))lev++
  while(lev>0&&range<floorRates[lev]*(lev>=7?.9:.975))lev--
  levels[i]=lev
  
  const distantHull=kind>=5&&kind<15&&lev>=11
  let rate=distantHull?(range>100?Math.max(.45,225/range):rates[lev-1]):range>100&&kind>=5?Math.max(.45,115/range):rates[lev]
  
  if(surface&&kind>=5&&range>100){
   const old=cache.farPitch[i]/256
   if(old&&rate>old*.84&&rate<old*1.16)rate=old
   else {rate=Math.max(.45,2**(Math.round(Math.log2(rate)*8)/8));cache.farPitch[i]=Math.round(rate*256);rate=cache.farPitch[i]/256}
  }
  const off=i*3
  if(ext[off]!==tile+1){
   const axis=heldAxes[tile],ax=axis.x,ay=axis.y,az=axis.z,L=p.long
   let ux=ay*L[2]-az*L[1],uy=az*L[0]-ax*L[2],uz=ax*L[1]-ay*L[0]
   const len=Math.sqrt(ux*ux+uy*uy+uz*uz)
   if(len<.00001){ux=axis.cx;uy=0;uz=-axis.sx}else{ux/=len;uy/=len;uz/=len}
   ext[off+1]=project(p,uy*az-uz*ay,uz*ax-ux*az,ux*ay-uy*ax)
   ext[off+2]=project(p,ux,uy,uz);ext[off]=tile+1
  }
  
  
  weight[used]=surface?Math.min(1,.42+lev*.09):1
  visible[used]=i;density[used++]=rate*detailScale*scale
 }
 }
 cache.branchSkipped=skipped;cache.nodesVisited=visited
 
 
 let total=0
 for(let pass=0;pass<7;pass++){
  const f=strideFactors[pass];total=0
  for(let j=0;j<used;j++){
   const i=visible[j],off=i*3,ppm=(surface&&pass<4?1-(1-f)*weight[j]:f)*density[j],far=surface&&levels[i]>=8,width=footprint(ext[off+1]*ppm,far),height=footprint(ext[off+2]*ppm,far)
   const n=Math.ceil(width*height/16)
   layout[3*j]=width*65536+height;layout[3*j+1]=Math.round(ppm*256);layout[3*j+2]=n
   total+=n;if(total>(pass<4?budget:65536))break
  }
  if(total<=budget||pass>=4&&total<=65536)break
 }
 if(total>65536||used>2560||(!used&&kind<5&&dist2<196))return false
 let first=used,last=0,offset=0
 for(let j=0;j<used;j++){
  const i=visible[j],tag=parts[i].id*512+tiles[i],wh=layout[3*j],res=layout[3*j+1],n=layout[3*j+2]
  const addr=base+j*4
  if(!good||labels[addr]!==tag||labels[addr+1]!==wh||labels[addr+2]!==res||labels[addr+3]!==offset){
   labels[addr]=tag;labels[addr+1]=wh;labels[addr+2]=res;labels[addr+3]=offset
   if(j<first)first=j;last=j+1
  }
  offset+=n
 }
 if(surface&&!good)cache.refresh=6
 if(kind===15&&!good)marketWarm=90
 if(ironReady&&last>first){uploadLo[slot]=Math.min(uploadLo[slot],first);uploadHi[slot]=Math.max(uploadHi[slot],last);queueIron(slot,first,last)}
 
 if(!good&&used&&ironReady){gpu.writeBuffer(shapes,parts.begin*20,parts.length*20);queueIron(slot,0,used)}
 const count=wire?used:total*16
 if(t.yard?.side!==41||t.yard.start!==start)t.yard={start,cells:count,side:41}
 else if(t.yard.cells!==count)t.yard.cells=count
 cache.capture=detail;cache.space=t.at.space;cache.epoch=drawEpoch;cache.focus=focus;cache.used=used;cache.blocked=blocked;cache.wire=wire
 cache.slot=slot;cache.total=total;cache.x=X;cache.y=Y;cache.z=Z;cache.f=F;cache.g=G;cache.h=H;cache.l=limit;cache.bank=rot.z;cache.aspect=canvas.width/canvas.height;cache.fov=cam.camera;cache.scale=scale
 return true
}finally{$run.rule=$r;$run.thing=$t}}
export const shader=`
struct IronPart{center:vec4f,b:vec4f,c:vec4f,d:vec4f,base:vec4f}
var<storage,read> ironParts:array<IronPart>;
var<storage,read_write> ironRuns:array<u32>;
var<storage,read> ironLabels:array<vec4u>;
struct IronProfile { right:vec4f,up:vec4f,axis:vec4f, u:vec4f,v:vec4f,w:vec4f,extent:vec4f }
var<storage,read_write> ironProfiles:array<IronProfile>;
var<storage,read> heldDirections:array<vec4f>;
var<storage,read> ironBlocks:array<u32>;
fn expandIron(i:u32){
 if(i/64u>=ironBlocks[0]){return;}let head=ironBlocks[1u+i/64u];let lane=i%64u;if(lane>(head>>16u)){return;}
 let id=(head&65535u)+lane;let row=ironLabels[id];let p=ironParts[row.x/512u];
 let h=heldDirections[row.x%512u];let axis=vec3f(h.x*h.w,h.z,h.y*h.w);
 let perp=cross(axis,p.base.xyz);let up=select(normalize(perp),vec3f(h.y,0.,-h.x),dot(perp,perp)<1e-10);
 let pitch=256./f32(row.z);
 // A one-column print still covers its silhouette, not a metre-wide plank.
 let grid=vec2u(row.y>>16u,row.y&65535u);
 let right=cross(up,axis);
 var U:vec4f;var V:vec4f;var W:vec4f;var extent:vec4f;
 if(p.d.w==0.){
  let h=length(p.b.xyz);let u=p.b.xyz/h;let dy=dot(u,axis);let slope=(p.c.w-p.b.w)/h;let s=axis-u*dy;
  U=vec4f(u,h);V=vec4f(s,dy);W=vec4f(slope,.5*(p.b.w+p.c.w),dot(s,s)-dy*dy*slope*slope,0.);
 }else{
  let ux=normalize(p.b.xyz);let uz=normalize(p.d.xyz);let uy=normalize(cross(uz,ux));let ray=axis*mat3x3f(ux,uy,uz)+vec3f(.0000001);
  U=vec4f(ux,ray.x);V=vec4f(uy,ray.y);W=vec4f(uz,ray.z);
  extent=vec4f(max(vec3f(.008),.5*vec3f(length(p.b.xyz),length(p.c.xyz),length(p.d.xyz)))/abs(ray),0.);
 }
 var width=vec2f(pitch);
 if(any(grid==vec2u(1u))){
  var span=abs(vec2f(dot(right,p.b.xyz),dot(up,p.b.xyz)));
  if(p.d.w==0.){span+=2.*max(p.b.w,p.c.w);}else{
   span+=abs(vec2f(dot(right,p.c.xyz),dot(up,p.c.xyz)))+abs(vec2f(dot(right,p.d.xyz),dot(up,p.d.xyz)));
  }
  width=select(width,clamp(span,vec2f(min(.09,pitch)),width),grid==vec2u(1u));
 }
 extent.w=width.x*1.2141;
 ironProfiles[id]=IronProfile(vec4f(right,pitch),vec4f(up,width.y*1.2141),vec4f(axis,pitch*2.5),U,V,W,extent);
}
fn packIron(i:u32){
 if(i/64u>=ironBlocks[0]){return;}let head=ironBlocks[1u+i/64u];let lane=i%64u;if(lane>(head>>16u)){return;}
 let id=(head&65535u)+lane;let row=ironLabels[id];
 // Only the even sample owns its packed pair. Its odd neighbour belongs
 // either to this label or to the very next nonempty label.
 let end=row.w+(((row.y>>16u)*(row.y&65535u)+15u)/16u);
 let base=(id/2560u)*32768u;
 for(var j=(row.w+1u)&0xfffffffeu;j<end;j+=2u){ironRuns[base+j/2u]=id|(select(id,id+1u,j+1u==end)<<16u);}
}
`
export const closeInk=`
fn heldAxesFor(view:u32)->mat3x3f{
 let h=heldDirections[view];
 let axis=vec3f(h.x*h.w,h.z,h.y*h.w);let side=vec3f(h.y,0.,-h.x);
 return mat3x3f(side,cross(side,axis),axis);
}

fn fittingVertex(vi:u32,k:Thing,i:u32)->VertexOutput{
 let slot=u32(yard_start(k));let inspecting=inspectingInk();
 let label=select((ironRuns[slot*2u+i/32u]>>((i&16u)))&65535u,(slot>>14u)*2560u+i,inspecting);
 let row=ironLabels[label];let p=ironParts[row.x/512u];let t=row.x%512u;let side=vec2u(row.y>>16u,row.y&65535u);let cell=select(i-row.w*16u,0u,inspecting);
 let empty=yardOut(toWorld(p.center.xyz,k),0u,p.center.xyz,YardInk());if(label/2560u!=(slot>>14u)||cell>=side.x*side.y){return empty;}
 let profile=ironProfiles[label];if(!(profile.right.w>0.)||row.z==0u){return empty;}let axis=profile.axis.xyz;let right=profile.right.xyz;let up=profile.up.xyz;
 let b=p.b.xyz;let c=p.c.xyz;let d=p.d.xyz;
 if(inspectingInk()){
  if(cell!=0u){return empty;}
  return wireIron(k,vi,p.center.xyz,right,up,f32(max(side.x,side.y))*256./f32(row.z));
 }
 let pitch=profile.right.w;let xy=(vec2f(f32(cell%side.x),f32(cell/side.x))+.5-vec2f(side)*.5)*pitch;
 let o=right*xy.x+up*xy.y;var depthHit=-1e5;var n=axis;
 if(p.d.w==0.){
 let h=profile.u.w;let u=profile.u.xyz;let slope=profile.w.x;let mid=profile.w.y;let y=dot(u,o);let dy=profile.v.w;let q=o-u*y;let s=profile.v.xyz;let r=mid+y*slope;
 let A=profile.w.z;let B=dot(s,q)-dy*slope*r;let C=dot(q,q)-r*r;let disc=B*B-A*C;
 if(disc>=0.&&abs(A)>.000001){let z=(-B+sqrt(disc))/A;if(abs(y+dy*z)<=h*.5){depthHit=z;n=normalize(normalize(q+z*s)-u*slope);}}
 if(abs(dy)>.00001){let z=(sign(dy)*h*.5-y)/dy;if(z>depthHit&&length(q+s*z)<=select(p.b.w,p.c.w,dy>0.)){depthHit=z;n=u*sign(dy);}}
 if(depthHit< -1e4){return empty;}
 }else{
 let ux=profile.u.xyz;let uy=profile.v.xyz;let uz=profile.w.xyz;let basis=mat3x3f(ux,uy,uz);
 let ray=vec3f(profile.u.w,profile.v.w,profile.w.w);let rel=o*basis;let z0=-rel/ray;let dz=profile.extent.xyz;let lo=z0-dz;let hi=z0+dz;depthHit=min(hi.x,min(hi.y,hi.z));if(depthHit<max(lo.x,max(lo.y,lo.z))){return empty;}
 n=select(select(uz*sign(ray.z),uy*sign(ray.y),depthHit==hi.y),ux*sign(ray.x),depthHit==hi.x);
 }
 let sampleDepth=round(depthHit*256.)/256.;let pos=p.center.xyz+o+axis*sampleDepth;let norm=n/dot(abs(n),vec3f(1.));let oct=vec2u(round(128.+127.*select(norm.xy,(1.-abs(norm.yx))*select(vec2f(-1.),vec2f(1.),norm.xy>=vec2f(0.)),norm.z<0.)));
 let code=(u32(p.center.w)<<12u)|(oct.x<<16u)|(oct.y<<24u);let corner=frameCorner(vi);
 // Continue each sample on the actual tangent plane. At grazing incidence
 // even neighbouring samples can be many pitches apart in depth.
 let delta=right*(corner.x*profile.extent.w)+up*(corner.y*profile.up.w);
 let slope=dot(delta,n)/max(.001,dot(axis,n));
 // A grazing sample must never stretch into a long fake polygon.
 // Limit the footprint in sprite space and keep depth on the held grid.
 let reach=profile.axis.w;
 return yardPixel(toWorld(pos+delta-axis*clamp(slope,-reach,reach),k),code,pos,k,axis);
}
`

;$run.rule=2;$module("detailYard.js",$m,{"game":true});
