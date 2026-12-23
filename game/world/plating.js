import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./plating.js";$run.rule=3;
export function plating(list){
 const out=[]
 for(const row of list){
 const [m,type,...v]=row
 if(type!==1){out.push(row);continue}
 const [a,b,c,d]=[0,3,6,9].map(i=>v.slice(i,i+3)),w=Math.hypot(...b),h=Math.hypot(...c),l=Math.hypot(...d)
 if(w<1.8||l<3.6||h>.4){out.push(row);continue}
 const xyz=(x,y,z)=>a.map((u,i)=>u+b[i]*(.5+x/w)+c[i]*(.5+y/h)+d[i]*(.5+z/l))
 function panel(mat,x,y,z,W,H,L){out.push([mat,1,...xyz(x-W/2,y-H/2,z-L/2),...b.map(u=>u*W/w),...c.map(u=>u*H/h),...d.map(u=>u*L/l)])}
 function pin(mat,x,y,z,Y,Z,r){out.push([mat,0,...xyz(x,y,z),...xyz(x,Y,Z),r,r])}
 const n=Math.ceil(l/1.65),s=l/n,k=Math.ceil(w/1.55),q=w/k
 for(let j=0;j<n;j++){
 const z=(j+.5)*s-l/2
 for(let i=0;i<k;i++)panel((j*7+i*3)%13===3?2:m,(i+.5)*q-w/2,0,z,q+.012,h+.012*((i+j)%3),s+.012)
 for(const sign of [-1,1]){
 const edge=sign*h*.5,rail=-w*.31
 panel(1,0,edge,z-s*.5,w,.118,.105)
 panel(2,0,edge+sign*.052,z-s*.5,w,.05,.064)
 for(let i=1;i<k;i++)panel(2,i*q-w*.5,edge,z,.06,.083,s)
 for(let i=0;i<=k;i++)pin(i%2?5:2,(i-k*.5)*(w-.18)/k,edge,z-s*.5,edge+.116*sign,z-s*.5,.043)
 const y=edge+sign*.16
 pin(3,rail,y,z-s*.5,y,z+s*.5,.073)
 pin(5,rail+.15,y,z-s*.5,y,z+s*.5,.033)
 pin(1,rail,y,z-.12,y,z+.02,.105)
 pin(5,rail,y,z-.09,y,z-.04,.112)
 panel(2,rail+.06,edge+sign*.09,z,.34,.22,.075)
 if(j%3===1){panel(1,w*.24,edge,z,.55,.14,.86);panel(4,w*.24,edge+.067*sign,z,.47,.08,.78);for(let r=-2;r<=2;r++)panel(2,w*.24,edge+.125*sign,z+r*.126,.38,.052,.068)}
 }
 }
 }
 return out
}

;$run.rule=2;$module("plating.js",$m,{"game":true});
