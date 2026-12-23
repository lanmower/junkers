import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./giraffe.js";$run.rule=3;import {height} from "./land/land.js"
export const schema={phase:'f32',calf:'bool',grade:'vec4f'}
export const bounds=[13,13,13]
export const attributes={hide:'float32x4',joint:'float32'}
const feet=[[-.99,-.22],[-.72,.22],[.61,-.22],[.91,.22]]
export function step(t){
 if(time.now<t.nextBrowse)return
 t.nextBrowse=time.now+3+t.giraffe.phase*.15
 const a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),p=t.at,r=t.size.x
 const y=height(1,p.x,p.z)
 if(Math.abs(p.y-y)>.001)p.y=y
 const grades=feet.map(([x,z])=>(height(1,p.x+r*(x*c+z*s),p.z+r*(z*c-x*s))-y)/r)
 const old=t.giraffe.grade
 if(Math.max(...grades.map((g,i)=>Math.abs(g-[old.x,old.y,old.z,old.w][i])))>.001)t.giraffe.grade=grades
}

function reticulation(){
 const sheet=new OffscreenCanvas(512,512),g=sheet.getContext('2d'),im=g.createImageData(512,512)
 let seed=2871
 function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 const centers=Array.from({length:256},()=>[.11+.78*rnd(),.11+.78*rnd(),rnd()])
 for(let i=0;i<512*512;i++){
  const u=(i%512)/32,v=(i>>9)/32,x=u+.055*Math.sin(4.71239*v+Math.sin(u*3.14159)),y=v+.043*Math.sin(7.854*u+v*3.14159)
  let a=20,b=20,k=0
  for(let h=Math.floor(y)-1;h<=Math.floor(y)+1;h++)for(let j=Math.floor(x)-1;j<=Math.floor(x)+1;j++){
   const p=centers[(j&15)+16*(h&15)],d=(x-j-p[0])**2+(y-h-p[1])**2
   if(d<a){b=a;a=d;k=p[2]}else if(d<b)b=d
  }
  im.data[i*4]=2550*(Math.sqrt(b)-Math.sqrt(a)-.055-a*.24);im.data[i*4+1]=120+135*k;im.data[i*4+3]=255
 }
 g.putImageData(im,0,0);return sheet
}
export const textures={marulaCoat:{source:reticulation()}}

export function captureForm(m){
 const ivory=[.97,.72,.39,0],gold=[.88,.49,.16,0],hide=[1,.71,.32,1],chestnut=[.23,.065,.017,0],ink=[.027,.012,.009,0],umber=[.095,.041,.024,0],buff=[.68,.34,.125,0]
 
 function form(axis,stations,bone=0,n=10){
  let prev
  for(const [x,y,z,r,w,col] of stations){
   const ring=[]
   for(let i=0;i<=n;i++){
    const a=i*6.2831853/n,u=r*Math.cos(a),v=w*Math.sin(a)
    ring.push([x+(axis===0?0:u),y+(axis===0?u:axis===1?0:v),z+(axis===2?0:v),...col,bone])
    if(prev&&i)for(const p of [ring[i-1],prev[i-1],prev[i],ring[i-1],prev[i],ring[i]])m.vertex(...p)
   }
   prev=ring
  }
 }
 const oval=(x,y,z,r,h,d,col,b)=>form(1,[-1,-.65,0,.65,1].map(q=>[x,y+h*q,z,r*Math.sqrt(1-q*q),d*Math.sqrt(1-q*q),col]),b,8)
 form(0,[[-1.2,2.29,0,0,0,hide],[-1.13,2.28,0,.27,.22,hide],[-.91,2.27,0,.45,.365,hide],[-.61,2.26,0,.503,.39,hide],[-.32,2.31,0,.52,.387,hide],[.09,2.37,0,.59,.438,hide],[.46,2.44,0,.656,.434,hide],[.69,2.49,0,.674,.388,hide],[.93,2.49,0,.535,.31,hide],[1.065,2.52,0,.34,.205,hide],[1.12,2.62,0,0,0,hide]],0,14)
 feet.forEach(([f,z],i)=>{
  const front=i>1,a=front?.7:-.77,k=front?.73:-.97,d=f-(front?.013:.03)
  form(1,[[a,2.68,z,0,0,hide],[a,2.39,z,.294,.176,hide],[a-.045,2.11,z,.255,.198,hide],[front?.574:-.676,1.83,z,.177,.147,hide],[front?.64:-.728,1.58,z,.113,.098,hide],[(a+k)*.5,1.27,z,.086,.069,hide],[k,1.11,z,.093,.077,hide],[k,1,z,.081,.062,ivory],[(k+d)*.5,.68,z,.057,.052,ivory],[d,.323,z,.05,.043,ivory],[d,.23,z,.072,.058,buff],[f,.15,z,.055,.046,ivory],[f,.138,z,.073,.062,umber],[f+.036,.014,z,.112,.078,ink],[f+.036,-.008,z,0,0,ink]],10+i,8)
 })
 const neck=[[.72,2.61,.421,.29],[.814,2.942,.378,.251],[.953,3.25,.315,.211],[1.134,3.68,.256,.18],[1.298,4.128,.214,.15],[1.41,4.53,.186,.131],[1.5,4.808,.171,.12],[1.58,4.996,.106,.102],[1.64,5.03,0,0]]
 form(1,neck.map(([x,y,r,w])=>[x,y,0,r,w,hide]),1,12)
 form(1,neck.slice(1,-1).map(([x,y,r],i)=>[x-r-.028,y,0,i===6?.03:.088,.052,umber]),1,6)
 for(let i=0;i<32;i++){
  const t=i/32,y=3.03+t*1.873,x=.408+t*1.004
  form(1,[[x+.072,y,0,.047,.043,umber],[x-.031,y+.076,0,.08,.031,umber],[x-.104,y+.135+.034*Math.sin(i*17),0,0,0,ink]],1,4)
 }
 form(0,[[1.391,4.85,0,0,0,ivory],[1.53,4.892,0,.208,.152,gold],[1.703,4.883,0,.234,.194,gold],[1.832,4.878,0,.191,.149,ivory],[2.037,4.79,0,.108,.103,gold],[2.167,4.734,0,.102,.125,buff],[2.246,4.714,0,.082,.109,umber],[2.278,4.712,0,0,0,umber]],2,12)
 oval(1.887,4.694,0,.338,.094,.103,ivory,3)
 oval(2.128,4.644,0,.131,.047,.11,umber,3)
 for(const s of [-1,1]){
  const b=s===1?4:5
  form(2,[[1.596,4.972,.11*s,.035,.034,gold],[1.524,5.028,.246*s,.088,.091,ivory],[1.444,5.114,.379*s,.071,.056,ivory],[1.394,5.178,.459*s,0,0,buff]],b,7)
  oval(1.553,5.076,.307*s,.04,.044,.076,chestnut,b)
  form(1,[[1.66,5.014,.088*s,.083,.065,gold],[1.644,5.207,.117*s,.035,.034,buff],[1.64,5.273,.127*s,.041,.04,chestnut]],2,7)
  oval(1.638,5.277,s*.127,.054,.061,.055,ink,2)
  oval(1.773,4.933,s*.157,.098,.088,.055,ivory,2)
  oval(1.795,4.937,s*.191,.06,.057,.04,ink,2)
  oval(1.817,4.96,s*.226,.012,.012,.009,[1,1,.85,0],2)
  oval(2.212,4.755,s*.095,.041,.022,.019,ink,2)
 }
 form(1,[[-1.084,2.544,0,.071,.071,hide],[-1.245,2.295,0,.055,.05,gold],[-1.317,1.87,0,.039,.04,gold],[-1.34,1.48,0,.028,.026,buff],[-1.345,1.288,0,.038,.031,ink],[-1.374,1.113,0,.076,.062,ink],[-1.427,.815,0,0,0,ink]],6,7)
}
export const captureShader=`
struct VertexOutput{at:vec3f, paint:vec4f, mark:vec2f}
fn marulaRot(p:vec2f,a:f32)->vec2f{return p*cos(a)+vec2f(-p.y,p.x)*sin(a);}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let seed=giraffe_phase(k);
 let young=giraffe_calf(k);
 let t=camera.time*(.92+.19*young)+seed;
 var p=v.at;let b=v.joint;
 if(b>=10.){p.y+=giraffe_grade(k)[u32(b-10.)]*(1.-smoothstep(.16,1.96,p.y));}
 if(b==6.){let d=max(0.,2.49-p.y);p.z+=d*(.087*sin(t*1.9-d)+.436*sin(t*4.3-d*1.4)*pow(.5+.5*sin(t*.74),6.));p.y+=.27*p.z*p.z;}
 if(b>0.&&b<6.){
 let root=vec3f(.77,2.72,0.);
 let poll=vec3f(1.551,4.87,0.);
 let reach=pow(.5+.5*sin(.393*t),3.);
 let chew=sin(5.62*t);
 if(b>1.){
 if(b==3.){p.y-=.012*(1.+chew);p.z+=.014*sin(5.62*t+.7);}
 if(b>=4.){p.x+=smoothstep(.14,.47,abs(p.z))*.112*sin(t*15.)*pow(.5+.5*sin(t*1.48+b*2.3),15.);}
 var h=(p-poll)*(1.+young*.205);
 let nod=.087*sin(1.23*t)+.034*chew+.53*reach-.12;
 h=vec3f(marulaRot(h.xy,nod),h.z);
 let turn=marulaRot(h.xz,.44*sin(.532*t)+.181*cos(.93*t));
 p=poll+vec3f(turn.x,h.y,turn.y);
 }
 let bend=select(smoothstep(2.7,4.65,v.at.y),1.,b>1.);
 let q=p-root;
 let lift=marulaRot(q.xy,bend*(.086*sin(.72*t)-.218*reach+.061));
 p=root+vec3f(lift,q.z+.22*sin(t*.471)*bend);
 }
 p.y+=.014*sin(1.932*t)*smoothstep(1.51,2.8,p.y);
 var o:VertexOutput;o.at=toWorld(p,k);o.paint=v.hide;
 o.paint.a*=smoothstep(1.94,2.143,v.at.y)+1.-smoothstep(1.68,1.94,v.at.y);
 if(b>=10.){o.paint.a=v.hide.a;}
 o.mark=(v.at.xy+vec2f(.19,.37)*v.at.z+vec2f(seed,0.))/4.84;
 return o;
}
fn fragment(c:VertexOutput)->Lit{
 let coat=textureSample(marulaCoat,repeatSampler,c.mark);
 let spot=vec3f(.336,.094,.019)*(.61+.81*coat.g+.23*giraffe_calf(c.thing));
 let col=mix(c.paint.rgb,spot,coat.r*c.paint.a);
 return Lit(col,c.at,c.normal,1.,0.,vec3f());
}`

;$run.rule=2;$module("giraffe.js",$m,{"step":"each","game":true});
