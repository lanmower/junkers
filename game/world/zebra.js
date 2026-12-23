import{havingAt as $havingAt,module as $module,nearAt as $nearAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,law as $law,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./zebra.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("zebra.js",15,0),$s1=$site("zebra.js",16,1),$s2=$site("zebra.js",17,2),$s3=$site("zebra.js",21,3);import {height} from "./land/land.js"
export const schema={home:'vec2f',bearing:'f32',seed:'f32',scale:'f32',pace:'f32',stride:'f32',alarm:'f32',low:'f32',turn:'f32'}
export const starts={scale:1}
export const bounds=[5,5,5]
export const pointerEvents='none'
const clamp=x=>Math.min(1,Math.max(0,x))
export function step(t,dt=$run.dt){
 const b=t.zebra,p=t.at,r=t.rotation,k=b.seed
 const cycle=(time.now*(.92+.07*Math.cos(k))+k)%18
 let danger=100,ax=0,az=0,px=0,pz=0
 function watch(q,reach){
  const x=p.x-q.at.x,z=p.z-q.at.z,d=Math.hypot(x,z)-reach
  if(d<danger){danger=d;ax=x;az=z}
 }
 for(const q of $havingAt($s0, 'rig','at'))watch(q,9)
 for(const q of $havingAt($s1, 'player','walk','at'))watch(q,5.8)
 for(const q of $nearAt($s2, t,3,'acacia')){
  const x=p.x-q.at.x,z=p.z-q.at.z,d=x*x+z*z
  if(d<5){px+=x*(5-d)*.7;pz+=z*(5-d)*.7}
 }
 for(const q of $havingAt($s3, 'zebra','at')){
  const x=p.x-q.at.x,z=p.z-q.at.z,d=x*x+z*z
  if(d<8&&d>.0001){px+=x*(8-d)*.17;pz+=z*(8-d)*.17}
 }
 const flee=Math.atan2(-az,ax),a=r.y
 b.alarm=danger<0?2.15:Math.max(0,b.alarm-dt)
 const run=b.alarm>0,aware=run||danger<4
 const x=b.home.x-p.x,z=b.home.y-p.z,range=Math.hypot(x,z)
 let goal=b.bearing+.32*Math.sin(.31*time.now+k),speed=cycle>15&&!aware?.41:0
 if(range>2&&!aware){goal=Math.atan2(-z,x);speed=range>4?1.42:.66}
 if(run){goal=flee+.32*Math.sin(2.3*k);speed=(4.7+.45*Math.cos(k))*clamp(b.alarm*1.7)}
 if(Math.hypot(px,pz)>.45&&!aware)speed=Math.max(.58,speed)
 if(Math.hypot(p.x,p.z)>80){px-=p.x*.028;pz-=p.z*.028}
 goal=Math.atan2(Math.sin(goal)-pz,Math.cos(goal)+px)
 const err=Math.atan2(Math.sin(goal-a),Math.cos(goal-a))
 if(speed>0)$z(r.y+=$adds(Math.sign(err)*Math.min(Math.abs(err),dt*(run?4.8:1.4))))
 speed*=clamp(1.25-.64*Math.abs(err))
 $z(b.pace+=$adds((speed-b.pace)*Math.min(1,dt*(run?5:3))))
 const ds=b.pace*dt
 if(ds>.00001){$z(p.x+=$law(Math.cos(r.y)*ds));$z(p.z-=$law(Math.sin(r.y)*ds))}
 p.y=height(1,p.x,p.z)-.018
 b.stride=(b.stride+ds/(b.scale*(1.07+.275*b.pace)))%1
 const graze=!aware&&cycle<10.8&&b.pace<.75
 $z(b.low+=$adds(((graze?1:0)-b.low)*Math.min(1,dt*(aware?8:3))))
 $z(b.turn+=$adds(((aware&&!run?.53*Math.sin(flee-a+Math.PI):.15*Math.sin(time.now+k))-b.turn)*Math.min(1,dt*4)))
}

export const attributes={coat:'float32x3'}

export function captureForm(m){
 function skin(part,n,rows,map,vertical=false){
  let prev
  for(const row of rows){
   const [x,y,w,h,z=0]=row,ring=[]
   for(let i=0;i<=n;i++){
    const s=Math.sin(i*6.283185/n),c=Math.cos(i*6.283185/n)
    const X=x+(vertical?h*s:0),Y=y+(vertical?0:h*s),Z=z+w*c
    const [phase,dye]=map(X,Y,Z,s,c,row)
    ring.push([X,Y,Z,part,phase,dye])
    if(prev&&i)for(const p of [prev[i-1],prev[i],ring[i],prev[i-1],ring[i],ring[i-1]])m.vertex(...p)
   }
   prev=ring
  }
 }
 const black=()=>[0,1],cream=()=>[0,0]
 skin(0,14,[[-.86,1.14,0,0],[-.8,1.1,.17,.2],[-.67,1.09,.258,.292],[-.49,1.079,.28,.342],[-.3,1.044,.267,.335],[-.14,1.007,.289,.356],[.09,1.01,.315,.387],[.32,1.045,.287,.394],[.5,1.056,.246,.374],[.633,1.05,.18,.26],[.695,1.1,0,0]],(x,y,z,s,c)=>{
  const hip=Math.max(0,-x-.094),chest=Math.max(0,x-.23)
  return [x*6.36+.15*Math.sin(10*x+4*y)+hip*(4*(y-1)+.65)+chest*3*(y-1)+.1*s*s,-Math.max(.08,Math.min(1,3.8*(s+.96)))]
 })
 skin(1,10,[[-.12,0,0,0],[0,0,.192,.25],[.21,.016,.197,.266],[.45,.039,.158,.219],[.64,.049,.113,.164],[.78,.05,.09,.115],[.84,.05,0,0]],(x,y)=>[x*8-y*1.5+.09*Math.sin(17*x+6*y),-1])
 
 skin(1,6,[[.06,.21,0,0],[.19,.289,.052,.089],[.36,.31,.046,.092],[.58,.269,.038,.082],[.74,.196,.036,.064],[.81,.135,0,0]],(x,y)=>[x*8-y*1.5,-2])
 skin(2,10,[[-.141,0,0,0],[-.085,-.014,.099,.12],[.052,-.026,.128,.17],[.169,-.028,.116,.147],[.27,0,.088,.105],[.377,.008,.083,.092],[.415,.008,.092,.092],[.505,.002,.079,.077],[.533,0,0,0]],(x,y,z,s,c)=>[x*8+1.24*s+.26*Math.sin(x*9),x>.399?1:x>.35?0:-1])
 for(const side of [-1,1]){
  function dot(x,y,z,w,h,d,dye){skin(2,7,[[x-w,y,0,0,z*side],[x,y,d,h,z*side],[x+w,y,0,0,z*side]],()=>[0,dye])}
  dot(.098,.037,.11,.052,.036,.019,1);dot(.1,.04,.121,.028,.026,.016,2);dot(.111,.047,.135,.008,.008,.004,0)
  dot(.454,.042,.079,.032,.017,.008,2);dot(.49,-.03,.07,.04,.007,.009,2)
  skin(6,7,[[-.04,.066,.027,.032,side*.056],[-.119,.124,.049,.037,side*.102],[-.18,.173,.042,.032,side*.121],[-.226,.198,0,0,side*.13]],(x,y,z,s,c)=>[0,x<-.16||s*-.6+c*side>.57?1:0])
  for(const f of [-1,1]){
   const leg=f>0?[[.404,1.21,.051,.104],[.45,1,.112,.164],[.426,.805,.093,.119],[.462,.635,.061,.08],[.497,.439,.05,.064],[.485,.37,.042,.044],[.47,.187,.033,.042],[.475,.144,.044,.048],[.506,.078,.036,.038]]:[[-.548,1.214,.033,.09],[-.55,1.063,.095,.196],[-.524,.873,.112,.19],[-.477,.749,.091,.148],[-.564,.619,.071,.103],[-.694,.459,.055,.067],[-.668,.39,.043,.05],[-.619,.169,.033,.04],[-.607,.14,.043,.047],[-.58,.079,.035,.04]]
   const part=f>0?3:4,z=side*.149
   skin(part,8,leg.map(v=>[...v,z]),(x,y,z,s)=>[y*9+.13*s+(f>0?-.66:.82)*s*Math.max(0,y-.45),y<.15?1:-1],true)
   const u=f>0?.53:-.551
   skin(part,7,[[u-.022,.1,.039,.047,z],[u,.016,.055,.08,z],[u,.003,0,0,z]],black,true)
  }
 }
 skin(5,7,[[-.78,1.237,.037,.04],[-.884,1.134,.034,.046],[-.927,.91,.024,.026],[-.958,.651,.023,.022],[-.982,.523,.053,.05],[-1.018,.364,.055,.042],[-1.07,.277,0,0]],(x,y)=>[y*8,y<.68?1:-1],true)
}
export const captureShader=`
struct VertexOutput{at:vec3f, pigment:vec2f}
fn zebraRot(p:vec2f,a:f32)->vec2f{return p*cos(a)+vec2f(-p.y,p.x)*sin(a);}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let part=v.coat.x;
 var p=v.at;
 let t=camera.time+zebra_seed(k)*2.;
 let low=zebra_low(k);
 let speed=zebra_pace(k);
 let trot=smoothstep(.7,3.6,speed);
 let moving=smoothstep(.015,.41,speed);
 let phase=zebra_stride(k);
 let beat=cos(phase*12.56637);
 let bob=.009*sin(2.75*t)+moving*(.017+.044*trot)*(.46-.65*beat);
 if(part==1.||part==2.||part==6.){
  let angle=.84-1.82*low+(.033+.025*low)*sin(3.4*t)+.073*trot*beat;
  if(part==6.){
   let flick=sin(9.*t+p.z*12.)*.29*pow(.5+.5*sin(t*1.92+p.z),4.);
   p.z+=flick*max(0.,.04-p.x);
  }
  if(part!=1.){p=vec3f(zebraRot(p.xy,-.91-.58*low+.047*sin(5.*t))+zebraRot(vec2f(.746,.05),angle),p.z);}
  else{p=vec3f(zebraRot(p.xy,angle),p.z);}
  let q=zebraRot(p.xz,-zebra_turn(k));
  p=vec3f(q.x+.444,p.y+1.17,q.y);
 }else if(part==5.){
  let swish=sin(t*5.)*(.16+.49*pow(.5+.5*sin(t*1.41),5.));
  let tail=1.23-p.y;
  p.z+=tail*swish;
  p.x-=tail*(.065+.56*trot);
  p.y+=tail*(.48*swish*swish+.25*trot);
 }else if(part>=3.){
  let front=part==3.;
  let u=fract(phase+select(.0,.5,p.z>0.)+select(.26+.24*trot,0.,front));
  let stance=.594-.15*trot;
  let swing=clamp((u-stance)/(1.-stance),0.,1.);
  let lift=sin(3.14159*swing)*moving;
  let weight=1.-smoothstep(.06,1.055,p.y);
  let slide=(stance*.5-u+smoothstep(0.,1.,swing))*(1.07+.275*speed);
  p.x+=weight*mix(sign(p.z)*.075,slide,moving)+lift*select(-.089,.154,front)*max(0.,1.-abs(p.y-.465)*2.36);
  p.y+=weight*(lift*(.109+.21*trot)-bob);
 }
 p.y+=bob;
 var o:VertexOutput;
 o.at=toWorld(p*zebra_scale(k),k);
 o.pigment=v.coat.yz;
 return o;
}
fn fragment(c:VertexOutput)->Lit{
 let h=c.pigment.x;
 let dye=c.pigment.y;
 let pen=sin(h*6.283185);
 let edge=clamp(fwidth(h)*2.3,.035,1.);
 let stripe=mix(smoothstep(-edge,edge,pen),.48,smoothstep(.41,1.,fwidth(h)));
 let ink=select(clamp(dye,0.,1.),mix(stripe,1.,clamp(-dye-1.,0.,1.)*.83)*min(1.,-dye),dye<0.);
 let col=mix(vec3f(.91,.847,.727),vec3f(.017,.014,.017),ink);
 return Lit(select(col,vec3f(.004,.002,.002),dye>1.5),c.at,c.normal,select(.79,.22,dye>1.5),0.,vec3f());
}`

;$run.rule=2;$module("zebra.js",$m,{"step":"each","game":true});
