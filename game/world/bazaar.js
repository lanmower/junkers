import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bazaar.js";$run.rule=3;
export const bazaar=[]
const rod=(m,x,y,z,a,b,c,r,R=r)=>bazaar.push([m,0,x,y,z,a,b,c,r,R]),post=(m,x,y,z,h,r,R=r)=>rod(m,x,y,z,x,y+h,z,r,R),box=(m,x,y,z,w,h,d)=>bazaar.push([m,1,x-w/2,y-h/2,z-d/2,w,0,0,0,h,0,0,0,d])
for(let s of [-1,1]){
 const x=s*2.53,y=.94,z=-1.83,m=s>0?3:4
 box(1,x,.45,z,2.9,.9,.68);box(3,x,.91,z,3.01,.085,.78);box(5,x,.964,z,3.08,.046,.8)
 for(let j=-2;j<=2;j++){
  const u=x+j*.55
  box(5,u,.49,z+.347,.517,.72,.073);box(m,u,.49,z+.39,.446,.65,.035)
  for(const a of [-.17,.17])for(const b of [.24,.74])rod(6,u+a,b,z+.39,u+a,b,z+.447,.03)
 }
 for(let h of [.1,.86])rod(1,x-1.52,h,z+.4,x+1.52,h,z+.4,.052)
 for(let side of [-1,1]){
  let u=x+side*1.44
  post(1,u,0,z+.32,.92,.084);post(5,u,.08,z+.32,.13,.11);post(5,u,.78,z+.32,.13,.11)
  for(let i=0;i<3;i++){
   let a=x+side*(.78+i*.21),h=[.23,.35,.27][i],v=z+.14+.04*(i%2)
   post(1,a,.98,v,.08,.095);post(s===1?5:11,a,1.02,v,h,.085,.081);post(s===1?3:11,a,1.02+h,v,.055,.081,.04);post(1,a,1.075+h,v,.073,.04);post(6,a,1.14+h,v,.025,.055)
  }
 }
 const pump=x+s*.58
 post(1,pump,.96,z,.5,.078);post(5,pump,1.02,z,.32,.102);rod(5,pump,1.4,z,pump-s*.23,1.4,z,.052);post(1,pump-s*.23,1.31,z,.11,.048)
 rod(1,pump,1.52,z,pump,1.52,z+.089,.142);rod(6,pump,1.52,z+.08,pump,1.52,z+.1,.119);rod(1,pump,1.52,z+.103,pump+s*.057,1.59,z+.103,.015)
 const side=x+s*1.9
 for(let j=0;j<2;j++){
  const u=side+s*j*.93
  post(1,u,0,-3.2,2.32,.45);post(m,u,.1,-3.2,2.08,.464);post(5,u,2.17,-3.2,.32,.47,.18);post(1,u,2.49,-3.2,.36,.14)
  for(let h of [.22,1.07,2.06])post(5,u,h,-3.2,.084,.49)
  rod(5,u,2.83,-3.2,u+s*.9,2.83,-3.2,.12)
 }
 for(let j=0;j<5;j++){
  const v=1.45+j*.85,u=s*(1.03+j*.58)
  post(1,u,0,-v-.65,.76,.085);post(5,u,.65,-v-.65,.13,.113)
  if(j<4)rod(5,u,.59,-v-.65,u+s*.58,.59,-v-1.5,.04)
 }
}

for(const s of [-1,1]){
 const X=5.22*s
 for(const z of [-2.68,2.56]){
  post(1,X,0,z,6.86,.19)
  for(const h of [.17,.65,3.43,3.68,4.49,5.75,6.63]){
   post(5,X,h,z,.118,.261);post(1,X,h+.12,z,.069,.232)
  }
  for(const a of [-1,1]){
   rod(1,X,3.53,z,X+a*1.38,5.03,z,.105)
   rod(5,X,3.94,z+.092,X+a*.96,5.03,z+.092,.047)
  }
  rod(1,X,5.02,z,X+3.65*s,5.02,z,.15)
  rod(5,X,5.25,z,X+3.65*s,5.25,z,.081)
 }
 for(let i=0;i<2;i++){
  let x=X+s*(i*.41+.27),y=4.53+i*.29
  rod(i?1:5,x,y,-8.9,x,y,6.6,i?.117:.155)
  for(let j=-4;j<4;j++)rod(1,x,y,j*2,x,y,j*2+.11,i?.158:.209)
 }
 
 const x=s*2.5,y=3.76,z=-1.11
 for(const a of [-1,1]){
  rod(5,x+a*1.45,3.12,z-.26,x+a*.56,y,z,.06)
  rod(1,x+a*.48,y,z,x+a*.48,3.08,z,.054)
 }
 
 rod(1,x,y,z-.04,x,y,z+.052,.621)
 rod(5,x,y,z+.048,x,y,z+.109,.581)
 rod(s<0?4:3,x,y,z+.106,x,y,z+.151,.496)
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6,u=Math.cos(a),v=Math.sin(a)
  rod(6,x+.538*u,y+.538*v,z+.1,x+.538*u,y+.538*v,z+.147,.032)
 }
 
 for(let j=-2;j<=2;j++){
  const u=s*2.53+j*.55
  box(1,u,.66,-1.41,.26,.101,.064);rod(5,u-.088,.65,-1.36,u+.088,.65,-1.36,.026)
  if(j===0||j===s)for(let i=0;i<4;i++)box(i%2?5:3,u,.994+i*.045,-1.65,.28,.042,.22)
 }
 const b=s*1.67
 post(5,b,.99,-1.45,.59,.037);post(1,b,.99,-1.45,.065,.152)
 rod(5,b-.31,1.56,-1.45,b+.31,1.63,-1.45,.033)
 for(const a of [-1,1]){
  const u=b+a*.294,h=1.23+a*.036
  for(const t of [-1,1])rod(5,u+t*.122,h,-1.45,u,h+.36,-1.45,.013)
  post(5,u,h-.055,-1.45,.069,.058,.152)
 }
}

for(let wall=0;wall<4;wall++){
 const a=wall*Math.PI/2,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a))
 const at=(u,y,d)=>[u*c+(d-9)*s,y,-2-u*s+(d-9)*c]
 const bar=(m,u,y,d,U,Y,D,r,R=r)=>rod(m,...at(u,y,d),...at(U,Y,D),r,R)
 const plate=(m,u,y,d,w,h,l)=>box(m,...at(u,y,d),c?w:l,h,c?l:w)
 for(const y of [3.04,5.57]){
  for(let i=-3;i<3;i++){
   let u=2.6*(i+.5)
   plate(1,u,y,.71,2.62,.16,1.45)
   plate(4,u,y-.06,1.41,2.59,.24,.132)
   for(const h of [.06,.49,.91])bar(h===.91?5:1,u-1.3,y+h,1.46,u+1.3,y+h,1.46,h===.49?.026:.049)
   for(let j=-2;j<2;j++)bar(1,u+j*.65,y,1.46,u+j*.65,y+.92,1.46,.034)
   bar(5,u,y-.83,.22,u,y-.14,1.35,.071)
   if((i+wall+(y>5?1:0))%2===0){
    bar(1,u,y-.13,1.4,u,y-.46,1.4,.03)
    bar(5,u,y-.42,1.4,u,y-.55,1.4,.082,.218)
    bar(14,u,y-.55,1.4,u,y-.84,1.4,.118)
    bar(1,u,y-.84,1.4,u,y-.91,1.4,.158,.08)
   }
  }
 }
 for(const u of [-7.12,7.12]){
  bar(4,u,0,1.02,u,8.31,1.02,.224)
  bar(5,u*.956,0,1.03,u*.956,8.3,1.03,.091)
  for(let j=0;j<7;j++)bar(5,u,.23+j*1.24,1.02,u,.38+j*1.24,1.02,.287)
  bar(1,u,5.7,1.02,u*.62,8.14,1.02,.169)
  bar(5,u,3.9,1.02,u,3.9,1.48,.185)
  bar(3,u,3.9,1.48,u,3.9,1.56,.3)
 }
 for(let j=0;j<3;j++)bar(j===0?5:1,-7.4,7.64+j*.29,.96,7.4,7.64+j*.29,.96,.129)
}

;$run.rule=2;$module("bazaar.js",$m,{"game":true});
