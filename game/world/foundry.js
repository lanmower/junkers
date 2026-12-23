import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./foundry.js";$run.rule=3;
export const foundry=`
fn yardStamp(p:vec3f,w:u32)->u32{
 let n=botanicalNormal(w);
 let uv=vec2f(p.x+.686*p.z,p.y+.35*p.z-.16*p.x);
 let grain=cuGrain(uv*8.);
 let cloud=cuCloud(uv*.76);
 let pits=cuCloud(uv*3.1);
 let bleed=cuCloud(vec2f(p.x*3.4+p.z*2.7,p.y*.61+cloud*.28));
 let corrosion=.34*cloud+.27*bleed+.29*pits+.1*grain;
 let a=min(8u,(w>>12u)&15u);
 var mat=a;
 var col=array<vec3f,9>(vec3f(.47,.31,.21),vec3f(.245,.235,.257),vec3f(.374,.398,.437),vec3f(.652,.279,.148),vec3f(.29,.36,.35),vec3f(.745,.53,.322),vec3f(.945,.834,.63),vec3f(.94,.31,.085),vec3f(1.,.725,.215))[a];
 var value=.858+.235*cloud+.078*pits+.04*(grain-.5);
 if(a<7u){
 let wheel=vec2f(p.x+.75,p.y-5.15);let radius=length(wheel);
 let groove=abs(fract(radius*8.5)-.5);
 if(a==5u){
 if(corrosion>.723){mat=9u;col=vec3f(.23,.49,.412);}else if(corrosion<.33||grain>.989){mat=10u;col=vec3f(1.,.808,.482);}else{value*=.77+.22*bleed+.13*groove;}
 }else if(corrosion>.637||a==3u){
 mat=3u;col=mix(vec3f(.324,.195,.14),vec3f(.666,.36,.218),clamp((bleed*.56+pits*.44-.2)*1.63,0.,1.));
 if(grain>.982&&pits>.64){mat=2u;col=vec3f(.56,.507,.427);}
 }else if(corrosion>.619||grain>.996){mat=2u;col=vec3f(.669,.602,.49);}
 else if(a==4u){value*=.68+.63*bleed;}
 let dust=(1.-smoothstep(-.1,2.,p.y+.44*cloud))*.5+.116*max(n.y,0.);
 col=mix(col,vec3f(.733,.494,.31),dust);
 value*=.96+.095*n.y;
 }
 value*=1.-.079*f32(w&7u);
 let c=vec3u(round(15.*clamp(col*value,vec3f(0.),vec3f(1.))));
 let dent=n+vec3f(grain-.5,pits-.5,bleed-.5)*select(.042,.085,mat==3u);
 let b=dent/dot(abs(dent),vec3f(1.));
 let oct=vec2u(round(128.+127.*select(b.xy,(1.-abs(b.yx))*select(vec2f(-1.),vec2f(1.),b.xy>=vec2f(0.)),b.z<0.)));
 return c.x|(c.y<<4u)|(c.z<<8u)|(mat<<12u)|(oct.x<<16u)|(oct.y<<24u);
}`

;$run.rule=2;$module("foundry.js",$m,{"game":true});
