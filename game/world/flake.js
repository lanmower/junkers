import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./flake.js";$run.rule=3;

export const schema='bool'
export const vertexCount=6
export const instances='relief_cells'
export const bounds=[21,23,21]
export const shader=`
struct VertexOutput {at:vec3f, st:vec2f, mineral:vec3f,@interpolate(flat) bed:vec4f,@interpolate(flat) norm:vec3f,@interpolate(flat) location:vec3f}
var<storage,read_write> stoneVotes:array<u32>;
var<storage,read> stoneFacets:array<u32>;
fn stoneGrain(uv:vec2f,l:f32)->vec2f{return textureSampleLevel(grain,repeatSampler,uv,l).rg-.5;}
fn rockDensity(k:Thing)->f32{return select(1.,2.,relief_cells(k)>quarry_span(k)*quarry_span(k));}
fn rockWord(k:Thing,uv:vec2f)->u32{
 let w=u32(quarry_span(k)*rockDensity(k));let p=min(vec2u(uv),vec2u(w-1u));
 return stonePixels[4u*u32(quarry_offset(k))+p.y*w+p.x];
}
fn rockPixel(k:Thing,uv:vec2f)->vec4f{
 let word=rockWord(k,uv);
 let facet=stoneFacets[u32(quarry_cut(k))*1024u+(word>>16u)];
 return vec4f(f32(facet&255u)/128.,f32((facet>>8u)&255u)/255.,f32((facet>>16u)&255u)/255.,f32(word&65535u)/4096.);
}
fn vertex(v:VertexInput,k:Thing,index:u32)->VertexOutput{
 let center=stoneMid(k);
 let basis=stoneBasis(k);
 if(inspectingInk()){
  if(index!=0u){return VertexOutput(center,vec2f(),vec3f(),vec4f(),vec3f(),vec3f());}
  let f=frameCorner(v.vertexIndex);let span=quarry_span(k)*.1;
  return VertexOutput(center+basis*vec3f(f*span,0.),f,vec3f(f,frameWidth(center,span)),vec4f(),vec3f(),vec3f());
 }
 let uv=vec2f(0.);
 let density=rockDensity(k);let span=quarry_span(k)*density;
 let res=u32(round(sqrt(max(relief_cells(k),1.))));
 let stride=span/f32(res);
 let ij=vec2f(f32(index%res),f32(index/res));
 let corner=array<vec2f,6>(vec2f(0,0),vec2f(1,0),vec2f(1,1),vec2f(0,0),vec2f(1,1),vec2f(0,1))[v.vertexIndex%6u];
 var o:VertexOutput;
 let mid=uv+(ij+.5)*stride;
 o.st=mid;o.at=center;o.mineral=vec3f();
 let coarse=stride>=1.8;
 var a=0.;
 if(coarse){
  let vote=stoneVotes[4u*u32(quarry_offset(k))+index];
  a=f32(vote&65535u)/4096.;
  o.st=vec2f(f32((vote>>16u)&255u),f32(vote>>24u))+.5;
 }else{a=f32(rockWord(k,mid)&65535u)/4096.;}
 if(a>.001){
  // Weld adjacent corners in depth only. One unfiltered texel supplies all
  // colour and base normal; no transparent background contributes depth.
  let cell=min(vec2u(ij+corner),vec2u(res-1u));
  let rawDepth=stoneSeams[4u*u32(quarry_offset(k))+cell.y*res+cell.x];
  let h=select(a-8.,rawDepth,abs(rawDepth)<=span*.055/density);
  let xy=((ij+corner)*stride-span*.5)/(10.*density);
  // Lower grids hold the nearest captured facet for the full cell.
  
  let world=basis*vec3f(xy.x,-xy.y,h);
  let axes=mat3x3f(rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
  o.mineral=world*axes;
  o.at=center+world;
  let held=basis*vec3f((floor(o.st)+.5-span*.5)*vec2f(.1,-.1)/density,a-8.);
  return stoneStamp(k,o.st,center,held*axes,o);
 }
 return o;
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.mineral,4u);}
 if(c.bed.w==0.){discard;}faceNormal(vec3f());
 let rgb=printLighting(Lit(c.bed.rgb,c.location,c.norm,c.bed.w,0.,vec3f()));
 return printDepth(rgb,c.at);
}
fn stoneStamp(k:Thing,st0:vec2f,center:vec3f,source:vec3f,inputCell:VertexOutput)->VertexOutput{
 var o=inputCell;
 let tex=rockPixel(k,st0);
 if(tex.a<.002){return o;}
 // One nearest lookup: unlit mineral grade, octahedral normal, depth.
 // One mineral sample per decimetre in the stone's own axes. The
 // quarry block fixes the wash offset, even for repeats of a cut.
 let density=rockDensity(k);let cell=floor(source*10.*density);
 let m=(cell+.5)*(.1/density);
 let block=u32(quarry_offset(k));
 let seed=vec2f(f32(block&127u),f32((block>>7u)&127u));
 // Two oblique cuts through the shared random field. Long leached
 // patches cut across finer, dipping beds; neither repeats by height.
 let mineralMip=max(0.,4.*smoothstep(2.5,10.,distance(camera.at,center))-1.);
 let wash=stoneGrain((seed+vec2f(m.x-.57*m.z,m.z+.52*m.x+.86*m.y)*1.24)/128.,mineralMip);
 let dip=m.y+.057*m.x-.036*m.z+.15*wash.y;
 let bed=stoneGrain((seed.yx+vec2f(.62*m.x+.47*m.z,dip*3.8))/128.,mineralMip);
 let chip=(1.-.25*mineralMip)*(textureLoad(grain,vec2i(cell.xz+cell.y*vec2f(41.,23.)+seed)&vec2i(127),0).r-.5);
 let pale=smoothstep(.14,.53,wash.x+.61*bed.x+.13*chip);
 let iron=smoothstep(.24,.55,wash.y-.55*wash.x+.44*bed.y+.19*chip);
 // Linear reflectance: dusty haematite, buff cores, umber varnish.
 let sand=mix(vec3f(.517,.181,.094),vec3f(.733,.393,.212),pale);
 let mineral=mix(sand,vec3f(.171,.077,.052),iron);
 let albedo=min(vec3f(.96),mineral*tex.r*tex.r*(1.+.32*bed.x-.17*bed.y+.15*chip));
 let p=tex.gb*2.-1.;
 let z=1.-abs(p.x)-abs(p.y);
 let surfaceN=vec3f(p-sign(p)*max(0.,-z),z);

 var localN=normalize(surfaceN)*2.;
 for(var i=0;i<4;i++){
  let d=array<vec2f,4>(vec2f(1,0),vec2f(0,1),vec2f(-1,0),vec2f(0,-1))[i];
  let q=rockPixel(k,max(vec2f(0.),st0+d));
  let xy=q.gb*2.-1.;let zz=1.-abs(xy.x)-abs(xy.y);
  let v=normalize(vec3f(xy-sign(xy)*max(0.,-zz),zz));
  if(q.a>.002&&abs(q.a-tex.a)<.19){localN+=v*smoothstep(.5,.92,dot(v,normalize(surfaceN)));}
 }
 let n=printNormal(rotate(localN/vec3f(size_x(k),size_y(k),size_z(k)),k));

 // Shadow receiver is the exact centre of this native relief sample.
 // Welded quad corners still give continuous depth for occlusion.
 let uv=(floor(st0)+.5-quarry_span(k)*density*.5)*vec2f(.1,-.1)/density;
 let receiver=stoneMid(k)+stoneBasis(k)*vec3f(uv,tex.a-8.);
 // Cross-bedding and a dark weather rind, tied to the native rock cells.
 let st=vec2f(m.x+.76*m.z,dip+.033*bed.x)+seed;
 let grit=textureLoad(hammerRelief,vec2i(fract(st*vec2f(.21,.34))*512.),0);
 let layer=fract(dip*1.21+.048*grit.b+.047*bed.y+seed.y*.13);
 let fissure=1.-smoothstep(.018,.092,abs(layer-.28));
 let vein=1.-smoothstep(.014,.073,abs(layer-.39));
 let relief=vec3f(grit.r-.5,grit.g-.5-.14*fissure+.09*vein,.76*(grit.r-.5));
 let bump=rotate(relief,k);let normalBed=printNormal(n+.78*(bump-dot(n,bump)*n));
 let strata=mix(albedo,vec3f(.66,.362,.185),.23*vein*(.4+grit.b));
 let rockTone=strata*(.83+.35*grit.b)*(1.-.32*fissure)*(.78+.22*smoothstep(.06,.43,grit.a));
 o.bed=vec4f(rockTone,.94-.15*iron);o.norm=normalBed;o.location=receiver;return o;
}
`
;$run.rule=2;$module("flake.js",$m,{"game":true});
