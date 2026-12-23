import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./outpost.js";$run.rule=3;
export const cabins=[]
for(let i=0;i<2;i++){
 const a=[];cabins.push(a)
 function slab(m,x,y,z,w,h,d,rise=0){a.push([m,1,x-w/2,y-h/2-rise/2,z-d/2,w,0,0,0,h,0,0,rise,d])}
 function rod(m,x,y,z,X,Y,Z,r){a.push([m,0,x,y,z,X,Y,Z,r,r])}
 const e=i?3.65:3.18
 const s=i?-1:1
 
 slab(1,0,-1.51,.78,8.23,3.38,6.72)
 slab(2,0,(e+.32)/2,0,8,e+.46,4.25,-.61)
 slab(3,0,e+.32,0,8.72,.3,5.87,-.89)
 slab(1,0,e-.14,2.9,8.81,.21,.19)
 slab(5,0,.23,.86,8.42,.16,6.83)
 for(const x of [-3.92,3.92])for(const z of [-2.1,2.1])slab(1,x,1.72,z,.27,3.55,.27)
 slab(0,s*1.98,1.48,2.24,1.55,2.39,.22)
 for(const x of [1.18,2.78])slab(5,s*x,1.47,2.35,.13,2.51,.18)
 slab(0,-s*1.46,1.74,2.23,2.87,1.45,.23)
 for(let j=-2;j<=2;j++)slab(5,-s*1.46+j*.61,1.74,2.39,.095,1.49,.14)
 for(const y of [1,2.48])slab(1,-s*1.46,y,2.39,3,.15,.31)
 slab(3,0,2.95,3.19,6.48,.22,2.44,-.55)
 for(const x of [-3.07,.56,3.07]){
  slab(1,x,1.36,4.04,.19,2.84,.21);rod(5,x,1.95,4,x,2.87,3.26,.094)
  slab(5,x,.6,4.04,.3,.48,.32)
 }
 slab(1,0,2.58,4.07,6.5,.18,.19)
 for(let j=0;j<5;j++){
  slab(1,s*1.92,-1.61-j*.12,4.41+j*.36,1.73,3.67-j*.24,.4)
  slab(4,s*1.92,.23-j*.24,4.43+j*.36,1.76,.082,.41)
 }
 
 function stack(x,z,y,h,r){
  rod(4,x,y,z,x,y+h,z,r)
  for(const f of [.08,.55,.93])rod(5,x,y+h*f-.095,z,x,y+h*f+.095,z,r+.078)
  rod(1,x,y+h,z,x,y+h+.32,z,r*.82,r*.82)
 }
 stack(s*1.78,-.55,3.2,1.69,1.04)
 stack(s*1.78,-.55,5.13,i?1.53:2.27,.35)
 stack(-s*2.7,-1.07,3.1,i?3:1.93,.39)
 rod(5,-s*2.7,4.57,-1.07,s*1.78,4.57,-.55,.18)
 for(const side of [-1,1]){
  const x=side*4.13
  rod(1,side*3.94,1.79,0,x,1.79,0,1.29)
  const face=x+side*.15
  rod(7,x,1.79,0,face,1.79,0,1.18)
  
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,y=1.79+1.035*Math.sin(a),z=1.035*Math.cos(a)
   rod(4,face-side*.085,y,z,face+side*.064,y,z,.108)
  }
  rod(4,x,1.79,0,face+side*.106,1.79,0,.34)
  rod(5,face+side*.07,1.79,0,face+side*.17,1.79,0,.19)
  rod(5,side*3.59,.28,2.47,side*3.59,4.33,2.47,.156)
  rod(5,side*3.59,4.3,2.47,side*3.59,4.3,-.55,.16)
  rod(5,side*3.59,4.3,-.55,s*1.78,4.3,-.55,.16)
  rod(6,side*2.54,2.01,4.12,side*2.54,2.49,4.12,.16)
  rod(1,side*2.54,2.43,4.12,side*2.54,2.57,4.12,.25)
 }
}

;$run.rule=2;$module("outpost.js",$m,{"game":true});
