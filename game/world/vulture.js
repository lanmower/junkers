import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./vulture.js";$run.rule=3;
export const schema={radius:'f32',phase:'f32',rise:'f32',rate:'f32'}
export const bounds=[36,16,36]
export const pointerEvents='none'
export const attributes={plume:'float32x3'}

export function captureForm(m){
 const umber=[.058,.027,.015], pitch=[.023,.014,.013], tawny=[.22,.098,.038], buff=[.49,.3,.14]
 function face(color,...ps){for(const p of ps)m.vertex(...p,...color)}
 function band(color,a,b,c,d){face(color,a,b,c,a,c,d)}
 
 let prev
 for(const [z,y,w,h,col] of [[-.55,-.04,.006,.01,pitch],[-.5,.012,.038,.034,pitch],[-.418,.018,.073,.073,buff],[-.346,.002,.058,.055,buff],[-.26,.016,.125,.115,buff],[-.085,0,.153,.139,umber],[.22,0,.1,.087,umber],[.52,.005,.205,.016,pitch],[.59,.012,.125,.005,pitch],[.6,.012,.001,.001,pitch]]){
  const ring=[]
  for(let i=0;i<=8;i++){
   ring.push([w*Math.cos(i*Math.PI/4),y+h*Math.sin(i*Math.PI/4),z])
   if(prev&&i)band(col,prev[i-1],prev[i],ring[i],ring[i-1])
  }
  prev=ring
 }
 for(const s of [-1,1]){
  let last
  for(const [x,y,f,b] of [[.055,0,-.19,.27],[.43,.09,-.185,.349],[.87,.164,-.275,.31],[1.18,.143,-.203,.282]]){
   const row=[[s*x,y,f],[s*x,y+.043,f+(b-f)*.48],[s*x,y,b]]
   if(last){band(tawny,last[0],row[0],row[1],last[1]);band(umber,last[1],row[1],row[2],last[2])}
   last=row
  }
  
  for(let i=0;i<6;i++){
   const z=-.203+.081*i, x=[1.39,1.5,1.54,1.52,1.46,1.375][i], tip=z+.043*i-.031
   const y=.137+.007*(i-2)**2
   band(pitch,[s*1.09,.16,z],[s*x,y,tip],[s*(x-.013),y,tip+.064],[s*1.09,.16,z+.109])
  }
 }
}
export const captureShader=`
struct VertexOutput {at:vec3f, feather:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let t=camera.time;
 let r=vulture_radius(k);
 let p=vulture_phase(k);
 let a=p+vulture_rate(k)*t*sign(r);
 let updraft=sin(.29*t+p*2.);
 let radial=vec3f(cos(a),0.,sin(a));
 let center=toWorld(vec3f(),k)+radial*(abs(r)+.7*updraft)+vec3f(0.,vulture_rise(k)+1.55*sin(.185*t+p*3.),0.);
 let bank=sign(r)*(.32+.105*sin(2.*a+p)+.06*updraft);
 let beat=fract(.071*t+p*.371)*14.08;
 let span=abs(v.at.x);
 let wing=.028*sin(1.33*t+p)+.215*sin(beat*8.-span*.77)*(1.-smoothstep(.3,1.72,abs(beat-2.)));
 let x=v.at.x*cos(wing);
 let y=v.at.y+max(0.,span-.12)*sin(wing);
 let side=x*cos(bank)-y*sin(bank);
 let h=x*sin(bank)+y*cos(bank);
 var o:VertexOutput;
 o.at=center+vec3f(0.,h,0.)+sign(r)*(vec3f(radial.z,0.,-radial.x)*v.at.z-radial*side);
 o.feather=v.plume;
 return o;
}
fn fragment(c:VertexOutput)->vec4f{
 let shade=.53+.64*max(0.,c.normal.y);
 return vec4f(fogged(c.feather*shade,c.at),1.);
}`

;$run.rule=2;$module("vulture.js",$m,{"game":true});
