import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./impostor.js";$run.rule=3;const $s0=$site("impostor.js",7,0);import {hardware} from "./airlock.js"
export const local=true
export const schema='u8'
export const textures={gearReserve:{source:'cdn/value.90be02011c177c0f2d1c6e2ae10dede5e51d3c5ab3b77bd2d7e3f43dfa566c90.png',format:'rgba8unorm'},ankleSkin:{source:'cdn/value.6fc74c9a3f4b5a80de07647038d86f44d4d80f3733ec41c31f03905717395775.png'},ankleFinish:{source:'cdn/value.391056dec728a6ec294136f747e947372fac57855c80e7e423406d0353a64013.png',format:'rgba8unorm'},boilerSkin:{source:'cdn/value.9c54678a5a3c387c7ed757de5ad215f4f52a160c8279ddb8d8ef40cd71773c34.png'},boilerFinish:{source:'cdn/value.66be058d25dd1107df30a89a078a8dcc93928aed131d58bff025e6c02f4283e4.png',format:'rgba8unorm'},pressureLeaf:{source:hardware()},telescopeAtlas:{source:'cdn/value.4742b9a564fc2e5479f075e6095c3b32e509878b5cc884eecebf76b60a11ac47.png'}, alloyNormals:{source:'cdn/value.862412e24a480b5a251d93b4fa2899f742b106a8e7a3e2cd1feca096f5ad5324.png',format:'rgba8unorm'},gateDepth:{source:'cdn/value.2caadb517b8acb95941d4dd8b52b3ef9f5397da0e365a8a9e0d42bf32063fe8a.png'},gateNormals:{source:'cdn/value.0282c3172f1430378bc32a44b53726e085f9ba1960012f3adf0100d8984a897f.png',format:'rgba8unorm'}}
export const vertexCount=6
export const instances='rivets_cells'
export const wheelSheets=$havingAt($s0, 'weldSlot','impostor','rivets','plateAngle')
export const buffers={weldCache:()=>64*11032*16}
export const shader=`
struct JointPrint{tags:array<vec4u,64>,sun:array<vec4f,64>,frames:array<mat4x4f,64>,values:array<vec4u>}
var<storage,read_write> weldCache:JointPrint;
fn partTag(tile:u32,width:u32)->vec4u{
 let level=select(0u,select(1u,2u,camera.detail>=.85),camera.detail>=.75);
 return vec4u(tile,width,textureDimensions(telescopeAtlas,0).x+level*16384u+textureDimensions(gearReserve,0).x*65536u+select(0u,2147483648u,textureDimensions(alloyNormals,0).x==4992u),textureDimensions(gateDepth,0).x+textureDimensions(ankleSkin,0).y+textureDimensions(ankleFinish,0).y+textureDimensions(boilerSkin,0).x);
}
fn alloyBevel(pos:vec2i,tile:vec2i,edge:i32,baseN:vec3f,z:f32,code:i32)->vec4f{
 let atlasSpan=f32(edge*48);let taps=9;
 var accum=baseN*3.;var totalW=3.;var recess=0.;
 for(var i=0;i<taps;i++){
  if(i==4||(camera.detail<.85&&i%2==0)){continue;}
  let q=clamp(pos+vec2i(i%3,i/3)-1,tile,tile+(edge-1));
  let uv=(vec2f(q)+.5)/atlasSpan;let other=alloyPixel(uv);let h=botPixel(uv).a;
  let dir=other.rgb*2.-1.;
  recess+=smoothstep(.009,.039,h-z)*(1.-smoothstep(.06,.16,h-z));
  if(h>.002&&abs(z-h)<.045&&round(other.a*255./32.)==f32(code)){
   let w=smoothstep(.25,.85,dot(dir,baseN))*select(.55,1.,i%2==1);accum+=dir*w;totalW+=w;
  }
 }
 return vec4f(accum/totalW,recess);
}
// One workgroup per visible-space component. Tags publish separately after all writes.
fn weldParts(i:u32){
 let part=i/64u;if(part>=wheelSheets_count()){return;}
 let k=wheelSheets_k(part);let slot=u32(weldSlot(k))-1u;
 if(slot>=64u||at_space(k)!=f32(camera.space)||plateAngle(k)<1.||rivets_die(k)>=64.||rivets_cells(k)==10815.){return;}
 let width=u32(round(sqrt(rivets_cells(k))));if(width==0u||width>104u){return;}
 let tile=u32(impostor(k))*384u+u32(plateAngle(k))-1u;
 let tag=partTag(tile,width);
 let lane=i%64u;
 if(all(weldCache.tags[slot]==tag)){return;}
 let pitch=select(104.,208.,tile>=2304u&&tile<3072u);
 let origin=vec2f(vec2u(tile%48u,tile/48u))*pitch;
 let stride=width+1u;
 for(var j=lane;j<stride*stride;j+=64u){
  let q=vec2f(vec2u(j%stride,j/stride));
  let lo=(origin+floor((max(q-1.,vec2f())+.5)*pitch/f32(width))+.5)/(pitch*48.);
  let hi=(origin+floor((min(q,vec2f(f32(width-1u)))+.5)*pitch/f32(width))+.5)/(pitch*48.);
  let samples=vec4f(botPixel(lo).a,botPixel(vec2f(lo.x,hi.y)).a,botPixel(vec2f(hi.x,lo.y)).a,botPixel(hi).a);
  var bevel=vec4f();
  if(camera.detail>=.75&&samples.w>.002&&all(q<vec2f(f32(width)))){
   let coat=alloyPixel(hi);let original=i32(round(coat.a*255./32.));
   let code=select(original,7,(tile<384u||tile>=3072u)&&original==5);
   bevel=alloyBevel(vec2i(hi*(pitch*48.)),vec2i(origin),i32(pitch),coat.rgb*2.-1.,samples.w,code);
  }
  let relief=seamDepth(samples*255.,260./f32(width));
  weldCache.values[slot*11025u+j]=vec4u(bitcast<u32>(relief),bitcast<u32>(samples.w*255.),pack2x16float(bevel.xy),pack2x16float(bevel.zw));
 }
}
fn projectLinkSun(i:u32){
 if(i>=wheelSheets_count()){return;}
 let k=wheelSheets_k(i);let slot=u32(weldSlot(k))-1u;
 if(slot>=64u||at_space(k)!=f32(camera.space)){return;}
 let lightDir=sunDirection();let shaft=rotate(vec3f(0,1,0),k);
 let axis=normalize((lightDir*mat3x3f(rotate(vec3f(1,0,0),k),shaft,rotate(vec3f(0,0,1),k)))*vec3f(1.,size_x(k)/size_y(k),1.));
 let row=i32(round((asin(clamp(axis.y,-1.,1.))/3.141593+.5)*11.));
 let col=select((i32(round(atan2(axis.x,axis.z)*5.092958))+32)%32,0,row==0||row==11);
 let a=f32(col)*.19634954;let e=(f32(row)/11.-.5)*3.14159265;
 let right=rotate(vec3f(cos(a),0.,-sin(a)),k);
 let face=rotate(vec3f(sin(a)*cos(e),sin(e),cos(a)*cos(e)),k);
 let ray=normalize(rotate(axis,k));
 weldCache.sun[slot]=vec4f(lightDir,f32(row*32+col));
 weldCache.frames[slot]=mat4x4f(vec4f(right,0.),vec4f(cross(face,right),0.),vec4f(ray/max(.6,dot(face,ray)),0.),vec4f(shaft,0.));
}
fn publishWeld(i:u32){
 if(i>=wheelSheets_count()){return;}
 let k=wheelSheets_k(i);let slot=u32(weldSlot(k))-1u;
 if(slot>=64u||at_space(k)!=f32(camera.space)){return;}
 if(eye_bridge(camera.thing)>.5){return;}
 if(plateAngle(k)<1.||rivets_die(k)>=64.||rivets_cells(k)==10815.){return;}
 let width=u32(round(sqrt(rivets_cells(k))));if(width==0u||width>104u){return;}
 weldCache.tags[slot]=partTag(u32(impostor(k))*384u+u32(plateAngle(k))-1u,width);
}

// Same ordered four samples for every face sharing a corner. Trim isolated
// depth outliers, not empty space. Two equal sheets retain a welded seam.
fn seamDepth(d:vec4f,stepZ:f32)->f32{
 let valid=step(vec4f(.002),d);
 let n=dot(valid,vec4f(1.));
 let sum=dot(d,valid);
 let mean=sum/max(1.,n);
 let z=select(vec4f(1e4),d,valid>.5);
 let lo=min(min(z.x,z.y),min(z.z,z.w));
 let hi=max(max(d.x,d.y),max(d.z,d.w));
 let median=(sum-hi-lo)/max(1.,n-2.);
 let pivot=select(mean,median,n>=3.);
 let delta=(d-pivot)/max(.00001,stepZ);
 let w=valid/(1.+delta*delta);
 return mix(mean,dot(w,d)/max(.00001,dot(w,vec4f(1.))),.91*smoothstep(stepZ,stepZ*3.,hi-lo));
}
struct AtlasPose { tile:i32, axis:vec3f, right:vec3f, up:vec3f }
fn selectAtlasPose(k:Thing,localDir:vec3f,kind:i32)->AtlasPose{
 if(camera.fov!=0.&&plateAngle(k)>0.){
  let held=i32(plateAngle(k))-1;
  let axes=groveAxes[u32(held)];let dir=rotate(axes[2],k);let side=rotate(axes[0],k);
  return AtlasPose(kind*384+held,dir,side,cross(dir,side));
 }
 let a=atan2(localDir.x,localDir.z);
 var col=(i32(round(a*5.092958))+32)%32;
 var row=i32(round((asin(clamp(localDir.y,-1.,1.))/3.141593+.5)*11.));
 
 if(camera.fov==0.&&(row==0||row==11)){col=0;}
 let idx=kind*384+row*32+col;
 // Reconstruct in the exact orthographic bake frame. Each part can
 // choose its own tile without shifting its pivot under perspective.
 let axes=groveAxes[u32(row*32+col)];let axis=rotate(axes[2],k);let right=rotate(axes[0],k);
 let up=cross(axis,right);
 return AtlasPose(idx,axis,right,up);
}
struct VertexOutput {at:vec3f, tileUV:vec2f,metalCenter:vec3f}
fn vertex(v:VertexInput,k:Thing,rivetIndex:u32)->VertexOutput{
 if(camera.fov>0.&&eye_bridge(camera.thing)>0.&&localCoach(k)>.5){return VertexOutput(camera.at,vec2f(),camera.at);}
 let shadowView=camera.fov==0.;
 if(inspectingInk()){
  let center=toWorld(vec3f(),k);
  if(rivetIndex!=0u||rivets_cells(k)==10815.){return VertexOutput(center,vec2f(),center);}
  let f=frameCorner(v.vertexIndex);
  let h=i32(plateAngle(k))-1;let a=f32(h%32)*.19634954;let e=(f32(h/32)/11.-.5)*3.14159265;
  let right=vec3f(cos(a),0.,-sin(a));let up=vec3f(-sin(a)*sin(e),cos(e),-cos(a)*sin(e));
  return VertexOutput(toWorld(right*f.x+up*f.y,k),f,vec3f(f,frameWidth(center,size_y(k))));
 }
 // The full shell always casts. It covers a pending close set until that
 // set has published, and is absent only from the eye's ready image.
 if(!shadowView&&rivets_cells(k)==10815.&&castReady(livery(k))){return VertexOutput(vec3f(),vec2f(),vec3f());}
 if(shadowView&&rivetIndex>=4096u){return VertexOutput(vec3f(),vec2f(),vec3f());}
 let fullWidth=u32(round(sqrt(rivets_cells(k))));
 // Keep the exact near silhouette. Stop oversampling the smaller shadow cascades.
 let center=toWorld(vec3f(),k);
 var width=fullWidth;
 if(shadowView){
  let span=size_y(k)*.5*camera.resolution.y*length(vec3f(camera.matrix[0].y,camera.matrix[1].y,camera.matrix[2].y));
  width=min(fullWidth,u32(clamp(ceil(span*1.06/8.)*8.,32.,64.)));
 }
 let nSide=f32(width);
 if(rivetIndex>=width*width){return VertexOutput(center,vec2f(0.),center);}
 // Sun cascades share a projection basis and stretch. Other lights use the generic path.
 if(shadowView){
  let bank=u32(weldSlot(k))-1u;
  if(bank<64u){
   let cached=weldCache.sun[bank];let diff=cached.xyz+camera.forward;
   if(dot(diff,diff)<.0000001){
    let idx=u32(impostor(k))*384u+u32(cached.w);
    let pitch=select(104.,208.,idx>=2304u&&idx<3072u);
    let xy=vec2f(vec2u(rivetIndex%width,rivetIndex/width))+.5;
    let uv=(vec2f(vec2u(idx%48u,idx/48u))*pitch+floor(xy*pitch/nSide)+.5)/(48.*pitch);
    let z=botPixel(uv).a*255.;if(z<.5){return VertexOutput(center,vec2f(),center);}
    let f=weldCache.frames[bank];let st=(xy+frameCorner(v.vertexIndex)*1.12)/nSide-.5;
    let d=(f[0].xyz*st.x-f[1].xyz*st.y+f[2].xyz*((z-127.5)/240.))*size_y(k);
    let ratio=size_x(k)/size_y(k);let shaft=f[3].xyz;
    return VertexOutput(center+ratio*d+(1.-ratio)*dot(d,shaft)*shaft,vec2f(),center);
   }
  }
 }
 // Orthographic shadow rays are parallel. A sun camera's moving centre
 // must never select a different facet of a stationary piston.
 let sight=select(normalize(camera.at-center),-camera.forward,camera.fov==0.);
 let localDir=sight * mat3x3f(rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
 let bore=size_x(k)/size_y(k);
 if(!shadowView&&rivets_die(k)>=64.){
  let job=packedCoachJobs[u32(rivets_die(k))];let start=u32(job.pad.w);
  if(job.data.z!=nSide){return VertexOutput(center,vec2f(),center);}
  let z=packedCoachInk[start+rivetIndex].x>>24u;
  if(z==0u){return VertexOutput(center,vec2f(),center);}
  let xy=vec2u(rivetIndex%width,rivetIndex/width);
  let corner=array<vec2u,6>(vec2u(0),vec2u(1,0),vec2u(1),vec2u(0),vec2u(1),vec2u(0,1))[v.vertexIndex%6u];
  let grid=xy+corner;let hit=packedCoachHits[start+grid.y*(width+1u)+grid.x];
  let metal=dieCenter(start+rivetIndex);
  return VertexOutput(toWorld(hit.xyz,k),vec2f(xy)+.5,toWorld(metal,k));
 }
 let bake=selectAtlasPose(k,normalize(localDir*vec3f(1.,bore,1.)),i32(impostor(k)));
 let idx=bake.tile; let axis=bake.axis; let right=bake.right; let up=bake.up;
 let corner=array<vec2f,6>(vec2f(0,0),vec2f(1,0),vec2f(1,1),vec2f(0,0),vec2f(1,1),vec2f(0,1))[v.vertexIndex%6u];
 let cell=rivetIndex;
 let texel=vec2f(f32(cell%width),f32(cell/width));
 let xy=(texel+.5)/nSide;
 var o:VertexOutput;
 o.at=center+size_y(k)*((xy.x-.5)*right+(.5-xy.y)*up);
 // Snap reduced grids to the source texel centre BEFORE raster interpolation.
 let cellSize=select(104.,208.,idx>=2304&&idx<3072);let pageSpan=48.*cellSize;
 let tile=vec2f(f32(idx%48),f32(idx/48))*cellSize;
 let sourceCell=floor((texel+.5)*cellSize/nSide);
 o.tileUV=(tile+sourceCell+.5)/pageSpan;
 let slot=u32(weldSlot(k))-1u;
 let readySheet=!shadowView&&slot<64u&&all(weldCache.tags[slot].xy==vec2u(u32(idx),width));
 var depthCode=0.;
 if(readySheet){depthCode=bitcast<f32>(weldCache.values[slot*11025u+u32(texel.y)*(width+1u)+u32(texel.x)].y);}
 else{depthCode=botPixel(o.tileUV).a*255.;}
 o.metalCenter=o.at+axis*((depthCode-127.5)/240.*size_y(k));
 // Keep neighbouring sun texels welded too: the held bake axis can
 // be several degrees off the actual sun. Loose cells leave moving cracks.
 if(depthCode<.5){return VertexOutput(center,vec2f(0.),center);}else{
 // Adjacent pixels use the same physical corner, while color stays nearest.
 // Ignore empty neighbors so silhouettes never spike into the background.
 // Sun projection: a single depth per opaque sprite texel. Slight
 // overlap closes the quantized silhouette without four atlas reads.
 if(shadowView){
  // Project the complete sprite as one continuous sheet in light space.
  // Depth is carried along the sun ray, not along the quantised bake
  // axis: even large depth steps now have identical projected edges.
  let ray=normalize(rotate(normalize(localDir*vec3f(1.,bore,1.)),k));
  let plane=o.at+((corner.x-.5)*right+(.5-corner.y)*up)*(size_y(k)*1.12/nSide);
  o.at=plane+ray*((depthCode-127.5)/240.*size_y(k)/max(.6,dot(axis,ray)));
  if(bore!=1.){let shaft=rotate(vec3f(0,1,0),k);let delta=o.at-center;o.at=center+bore*delta+(1.-bore)*dot(delta,shaft)*shaft;}
  return o;
 }
 var relief=0.;
 if(readySheet){
  let grid=vec2u(texel+corner);relief=bitcast<f32>(weldCache.values[slot*11025u+grid.y*(width+1u)+grid.x].x);
 }else{
 let base=texel+corner-1.;
 let d00=botPixel((tile+floor((clamp(base,vec2f(0),vec2f(nSide-1.))+.5)*cellSize/nSide)+.5)/pageSpan).a;
 let d01=botPixel((tile+floor((clamp(base+vec2f(0,1),vec2f(0),vec2f(nSide-1.))+.5)*cellSize/nSide)+.5)/pageSpan).a;
 let d10=botPixel((tile+floor((clamp(base+vec2f(1,0),vec2f(0),vec2f(nSide-1.))+.5)*cellSize/nSide)+.5)/pageSpan).a;
 let d11=botPixel((tile+floor((clamp(base+1.,vec2f(0),vec2f(nSide-1.))+.5)*cellSize/nSide)+.5)/pageSpan).a;
 let samples=vec4f(d00,d01,d10,d11);
 relief=seamDepth(samples*255.,260./nSide);
 }
 o.at+=((corner.x-.5)*right+(.5-corner.y)*up)*(size_y(k)/nSide);
 let measured=o.at+axis*((relief-127.5)/240.*size_y(k));
 o.at=measured;
 // A clevis is a stack of shallow discs. At jumps between their depths
 // a welded edge can fold back over a whole bolt. Keep the silhouette
 // and the pixel grid on a common tangent sheet; carry depth along the
 // actual eye ray. Centre that sheet at the visible cheek, not the axle.
 if(impostor(k)==3.){
  let plane=o.at-axis*((relief-127.5)/240.-.255)*size_y(k);
  let ray=plane-camera.at;
  let advance=(.255-(relief-127.5)/240.)*size_y(k)/max(.1,-dot(ray,axis));
  o.at=mix(measured,plane+ray*min(advance,1.25),smoothstep(.45,.92,dot(camera.at-center,axis)/size_y(k)));
 }
 // Extend along the shaft, never across the bore. Apply the same
 // transform to the colour sample, welded edges and sun geometry.
 if(bore!=1.){
  let shaft=rotate(vec3f(0,1,0),k);
  let d=o.at-center;let s=o.metalCenter-center;
  o.at=center+bore*d+(1.-bore)*dot(d,shaft)*shaft;
  o.metalCenter=center+bore*s+(1.-bore)*dot(s,shaft)*shaft;
 }
 }
 return o;
}
// Virtual 48-column addresses; store the two halves of each hatch row
// one above the other to stay below the 8192 texture limit.
fn gateAddress(uv:vec2f)->vec2f{
 let v=(uv.y-1.)*48.;
 return vec2f(fract(uv.x*2.),(floor(v)*2.+floor(uv.x*2.)+fract(v))/32.);
}
fn alloyPixel(uv:vec2f)->vec4f{
 if(uv.y>=4./6.&&uv.y<5./6.&&textureDimensions(ankleSkin,0).y==832u&&textureDimensions(ankleFinish,0).y==832u){return textureSampleLevel(ankleFinish,nearestSampler,vec2f(uv.x,uv.y*6.-4.),0.);}
 if(uv.y>=1.3333333){return textureSampleLevel(boilerFinish,nearestSampler,vec2f(uv.x,uv.y*2.-8./3.),0.);}
 if(uv.y>=1.){return textureSampleLevel(gateNormals,nearestSampler,gateAddress(uv),0.);}
 if(reserveGear()){return textureSampleLevel(gearReserve,nearestSampler,vec2f(uv.x,.5+.5*uv.y),0.);}
 return textureSampleLevel(alloyNormals,nearestSampler,uv,0.);
}
// All 384 views of parts 1–5 encode depths 24..246; an opaque
// placeholder (255) is not a surface. Zero it before welding as well
// as in the colour / depth / shadow passes. Body 0 has real 255s.
// Both halves come from the same 384 views, sampled at 32 pixels per tile.
// Keep the pair together; normal codes and depth must be read as linear bytes.
fn reserveGear()->bool{
 return textureDimensions(gearReserve,0).x==1536u && (textureDimensions(telescopeAtlas,0).x!=4992u || textureDimensions(alloyNormals,0).x!=4992u);
}
fn runningGearPixel(uv:vec2f,texel:vec4f)->vec4f{
 return select(texel,vec4f(0.),uv.y>=1./6. && texel.a>.998);
}
fn botPixel(uv:vec2f)->vec4f{
 if(uv.y>=4./6.&&uv.y<5./6.&&textureDimensions(ankleSkin,0).y==832u&&textureDimensions(ankleFinish,0).y==832u){return runningGearPixel(uv,textureSampleLevel(ankleSkin,nearestSampler,vec2f(uv.x,uv.y*6.-4.),0.));}
 if(uv.y>=1.3333333){return textureSampleLevel(boilerSkin,nearestSampler,vec2f(uv.x,uv.y*2.-8./3.),0.);}
 if(uv.y>=1.){return textureSampleLevel(gateDepth,nearestSampler,gateAddress(uv),0.);}
 if(reserveGear()){
  let c=textureSampleLevel(gearReserve,nearestSampler,vec2f(uv.x,.5*uv.y),0.);
  return vec4f(pow(c.rgb,vec3f(2.2)),c.a);
 }
 return runningGearPixel(uv,textureSampleLevel(telescopeAtlas,nearestSampler,uv,0.));}
// Transparent samples already collapse to a single point in vertex.
fn castShadow(c:VertexOutput)->bool{return true;}

// Through the curved optic: reuse the carriage's colour and relief dies at
// three depths. Project in the hull frame so the seats stay put as you pass.
fn portInk(q:vec2f,rect:vec4f,sun:vec3f,grade:f32)->vec4f{
 if(max(abs(q.x),abs(q.y))>=.5){return vec4f();}
 let uv=(rect.xy+(.5+q*vec2f(1,-1))*rect.zw)/2048.;
 let ink=textureSampleLevel(carriageSheet,nearestSampler,uv,grade);
 let die=textureSampleLevel(cabStamp,nearestSampler,uv,grade).rgb*2.-1.;
 let n=normalize(vec3f(die.yz*1.35,1.));
 let light=.56+.19*die.x+.65*saturate(dot(n,sun));
 return vec4f(ink.rgb*light,ink.a);
}
fn portRoom(k:Thing,at:vec3f,whole:bool)->vec3f{
 let basis=mat3x3f(rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
 let v=normalize(camera.at-at)*basis;
 if(v.z<.15){return vec3f();}
 var p=(at-toWorld(vec3f(),k))*basis;
 var r=0.;
 if(whole){
  let id=min(3u,u32(livery(k)));let dual=id==0u||id==2u;
  r=array<f32,4>(.5104,.3078,.3969,.6156)[id]*select(1.,-1.,dual&&p.x<0.);
  p-=vec3f(array<f32,4>(.696,0.,.73,0.)[id]*sign(r),array<f32,4>(0.,0.,.59,1.27)[id],array<f32,4>(2.15,3.62,1.99,2.26)[id]);
 }else{let f=portView(k);p+=f.xyz;r=f.w;}
 if(abs(r)<.1||length(p.xy)>abs(r)*1.14||abs(p.z)>.32){return vec3f();}
 let range=distance(camera.at,at);let grade=clamp(floor(log2(max(1.,range*1.45))),1.,3.);
 let sun=sunDirection()*basis;
 // Trace from the convex front surface to a recessed coaming, then into
 // one shared room. The cylinder intercepts oblique rays before the dash.
 let ray=-v.xy/max(.38,v.z);
 let uv=p.xy/abs(r)+ray*p.z/abs(r);let single=abs(r)<.32||abs(r)>.55;
 let off=select(sign(r)*1.36,0.,single);
 let throat=uv+ray*.52;
 let edge=length(throat);
 if(edge>.93){
  let A=max(.0001,dot(ray,ray));let B=dot(uv,ray);
  let t=clamp((sqrt(max(0.,B*B+A*(.93*.93-dot(uv,uv))))-B)/A,0.,.52);
  let q=uv+ray*t;
  let ring=portInk(vec2f(fract(atan2(q.y,q.x)*1.27324)-.5,.49-t*1.9),vec4f(2,1246,646,178),sun,grade);
  return ring.rgb*(.24-.33*t)*smoothstep(.15,.62,v.z);
 }
 let center=vec2f(off,0.);
 let back=uv+ray*3.95+center;
 let side=abs(back.x)>3.52;
 let ceiling=abs(back.y)>2.16;
 let wall=vec2f(fract(back.x/2.05)-.5,fract(back.y/2.92+.5)-.5);
 var col=portInk(wall,vec4f(1345,827,690,465),sun,grade).rgb*.32;
 let hatch=portInk((back+vec2f(0,.35))/2.75,vec4f(42,1441,596,596),sun,grade);
 col=mix(col,hatch.rgb*.24,hatch.a);
 let ribs=portInk(vec2f((abs(back.x)-2.12)/.42,back.y/4.4),vec4f(512,821,136,420),sun,grade);
 col=mix(col,ribs.rgb*.42,ribs.a);
 let pipe=portInk(vec2f(wall.x,(back.y-.82)/.37),vec4f(2,1246,646,178),sun,grade);
 col=mix(col,pipe.rgb*.46,pipe.a);
 if(side||ceiling){
  let hit=min((3.52-sign(ray.x)*(uv.x+off))/max(.001,abs(ray.x)),(2.16-sign(ray.y)*uv.y)/max(.001,abs(ray.y)));
  let w=uv+center+ray*hit;
  let along=select(w.x,w.y,abs(w.x)>3.51);
  col=portInk(vec2f(hit/4.-.5,fract(along*.5)-.5),vec4f(1345,827,690,465),sun,grade).rgb*.36;
  let rib=portInk(vec2f((fract(hit*.82)-.5)*4.,along/5.),vec4f(512,821,136,420),sun,grade);
  col=mix(col,rib.rgb*.54,rib.a);
 }
 let mid=uv+ray*2.24+center+vec2f(0.,.21);
 let width=select(1.,.74,single);let sx=select(1.36,.62,single);
 let seat=portInk(vec2f((mid.x-sign(mid.x)*sx)/(1.16*width),mid.y/(1.69*width)),vec4f(select(670.,1010.,mid.x>0.),827,330,485),sun,grade);
 col=mix(col,seat.rgb*.68,seat.a);
 let nearP=uv+ray*1.22+center;
 let localX=nearP.x-sign(nearP.x)*sx;
 let wheel=portInk(vec2f(localX,nearP.y+.39)/(.88*width),vec4f(0,964,216,216),sun,grade);
 col=mix(col,wheel.rgb*1.08,wheel.a);
 let front=uv+ray*.76;
 let rail=portInk((front+vec2f(0.,.97))/vec2f(2.55,.68),vec4f(2,1246,646,178),sun,grade);
 col=mix(col,rail.rgb*.76,rail.a);
 let lamp=portInk((vec2f(abs(front.x),front.y)-vec2f(.57,-.58))/.107,vec4f(1530,1780,100,100),sun,1.);
 col=mix(col,lamp.rgb*.88,lamp.a);
 return col*vec3f(.4,.38,.34)*smoothstep(.15,.63,v.z)*(1.-.74*smoothstep(.7,.96,edge));
}
// Fixed hatch-space relief prints. Project from the gate plane, not the
// bumpy sampled surface, so the aisle stays anchored across atlas changes.
fn rearPort(k:Thing,at:vec3f,delta:vec3f,z:vec3f)->vec3f{
 let up=rotate(vec3f(0,1,0),k);
 let eye=camera.at-at;
 let axis=z*sign(dot(eye,z));let right=cross(up,axis);
 let uv=vec2f(dot(delta,right),dot(delta,up))/.803;
 let ray=-vec2f(dot(eye,right),dot(eye,up))/max(.32,abs(dot(eye,axis)));
 let sun=sunDirection()*mat3x3f(right,up,axis);
 let grade=clamp(floor(log2(max(1.,length(eye)))),1.,3.);
 let face=uv+ray*dot(delta,axis)/.803;
 let lip=face+ray*.63;
 let fade=1.-smoothstep(.91,1.,length(uv));
 // Thick rolled brass return, sampled only where it obscures the room.
 if(dot(lip,lip)>.87){
  let A=max(.00001,dot(ray,ray));let B=dot(face,ray);
  let depth=clamp((sqrt(max(0.,B*B+A*(.87-dot(face,face))))-B)/A,0.,.63);
  let hit=face+ray*depth;
  let band=portInk(vec2f(fract(atan2(hit.y,hit.x)*1.27324)-.5,.49-depth*1.55),vec4f(2,1246,646,178),sun,grade);
  return band.rgb*fade*(.32-.41*depth);
 }
 // Recessed end wall and a foreshortened floor, ceiling or side return.
 let back=face+ray*4.35;
 let bounds=vec2f(1.94,1.31);
 let span=(bounds-sign(ray)*face)/max(vec2f(.0001),abs(ray));
 let stop=min(span.x,span.y);
 var ink=vec3f();
 if(stop<4.35){
  let hit=face+ray*stop;
  let along=select(hit.x,hit.y,span.x<span.y);
  let roomUV=vec2f(fract(along*.56+.5)-.5,fract(stop*.51)-.5);
  ink=portInk(roomUV,vec4f(1345,827,690,465),sun,grade).rgb*.32;
  let rail=portInk(vec2f(fract(stop*.53)-.5,(abs(along)-.36)/.18),vec4f(2,1246,646,178),sun,grade);
  ink=mix(ink,rail.rgb*.63,rail.a);
 }else{
  ink=portInk(back/vec2f(3.9,2.64),vec4f(1345,827,690,465),sun,grade).rgb*.36;
  let window=select(vec2f(abs(back.x)-.58,back.y-.24),(back-vec2f(0.,.2))*.55,livery(k)==3.);
  let radius=length(window);
  ink=mix(ink,vec3f(.39,.17,.042),1.-smoothstep(.38,.406,radius));
  ink=mix(ink,mix(vec3f(.51,.213,.061),vec3f(.69,.77,.71),smoothstep(-.15,.11,window.y)),1.-smoothstep(.34,.36,radius));
 }
 let dashP=face+ray*3.47;
 let dash=portInk(vec2f(dashP.x/3.78,(dashP.y+.53)/.56),vec4f(2,1246,646,178),sun,grade);
 ink=mix(ink,dash.rgb*.76,dash.a);
 let mid=face+ray*2.83;
 let wheel=portInk((mid+vec2f(.46,.23))/.68,vec4f(0,964,216,216),sun,grade);
 ink=mix(ink,wheel.rgb*.91,wheel.a);
 let nearP=face+ray*1.37;
 let seat=portInk(vec2f((nearP.x-select(-.81,.81,nearP.x>0.))/.89,(nearP.y+.43)/1.45),vec4f(select(670.,1010.,nearP.x>0.),827,330,485),sun,grade);
 ink=mix(ink,seat.rgb*.68,seat.a);
 return ink*vec3f(.63,.55,.48)*fade*(1.-.76*smoothstep(.72,.94,length(lip)));
}
fn spritePaint(k:Thing,at:vec3f,metalCenter:vec3f,tileUV:vec2f,pigmentCell:vec4f,part:i32)->vec4f{
 if(impostor(k)==6.){

  if(pigmentCell.r<.025){
   let delta=at-toWorld(vec3f(),k);
   let axis=rotate(vec3f(0,0,1),k);let axial=dot(delta,axis);
   if(dot(delta,delta)-axial*axial<.803*.803){return vec4f(hazed(rearPort(k,at,delta,axis),at),1.);}
  }
 }
 // Both sheets use the same normal filter, metal, wear and lighting.
 // Held dies have integer cell coordinates and interleaved pigment/normal.
 var edge=select(104,208,part<0&&tileUV.y>=1.&&tileUV.y<4./3.);
 let atlasSpan=f32(edge*48);var page=0;var pos=vec2i(tileUV*atlasSpan);var tile=pos/edge*edge;
 var coat:vec4f;
 if(part>=0){
  let job=packedCoachJobs[part];edge=i32(job.data.z);page=i32(job.pad.w);
  pos=vec2i(tileUV);tile=vec2i();coat=unpack4x8unorm(packedCoachInk[page+pos.y*edge+pos.x].y);
 }else{coat=alloyPixel(tileUV);}
 // The unified distant hull atlas still contains luminous cyan lens
 // discs. Treat those samples as the same smoked panes as close dies.
 let originalCode=i32(round(coat.a*255./32.));
 let shellGlass=part<0&&(impostor(k)==0.||(impostor(k)>=8.&&impostor(k)<=10.));
 let code=select(originalCode,7,shellGlass&&originalCode==5);
 let wear=(coat.a*255.-32.*f32(originalCode))/21.;
 let baseN=2.*coat.rgb-1.;
 let z=pigmentCell.a;
 var accum=baseN*3.;var totalW=3.;var recess=0.;
 if(part>=0&&camera.detail>=.75){
  let bevel=coachBevels[page+pos.y*edge+pos.x];let pair=unpack2x16float(bevel.y);
  accum=vec3f(unpack2x16float(bevel.x),pair.x);totalW=1.;recess=pair.y;
 }
 if(part<0&&camera.detail>=.75){
  let slot=u32(weldSlot(k))-1u;
  var found=false;
  if(slot<64u && rivets_cells(k)!=10815.){
   let tag=weldCache.tags[slot];let w=tag.y;
   let coord=vec2u((vec2f(pos-tile)+.5)*f32(w)/f32(edge));
   if(tag.x==u32(impostor(k))*384u+u32(plateAngle(k))-1u && w*w==u32(rivets_cells(k)) && all(coord<vec2u(w))){
    let cached=weldCache.values[slot*11025u+coord.y*(w+1u)+coord.x];
    let zr=unpack2x16float(cached.w);
    accum=vec3f(unpack2x16float(cached.z),zr.x);totalW=1.;recess=zr.y;found=true;
   }
  }
  if(!found){let bevel=alloyBevel(pos,tile,edge,baseN,z,code);accum=bevel.xyz;totalW=1.;recess=bevel.w;}
 }
 let N=printNormal(rotate(accum*vec3f(1.,size_x(k)/size_y(k),1.),k));
 var paint=pigmentCell.rgb;
 // Keep the rim's captured alloy and raised fasteners. Only the recessed door uses the painted leaf.
 if((part<0||part>=64) && code==3 && impostor(k)<6. && livery(k)>0.){
  let enamel=array<vec3f,4>(vec3f(1.),vec3f(.05,.72,.87),vec3f(.91,.066,.018),vec3f(.98,.88,.51));
  paint=mix(paint,enamel[u32(livery(k))]*max(.09,paint.r*1.47),.87);
 }
 var rough=.57;var metal=.29;var emission=vec3f();
 switch(code){
  case 2:{rough=.345;metal=.72;}
  case 3:{rough=.46;metal=.39;}
  case 4:{rough=.26;metal=.79;}
  case 5:{rough=.19;metal=.08;emission=1.08*paint;}
  case 6:{rough=.68;metal=.05;emission=1.95*paint;}
  case 7:{rough=.22;metal=.16;}
  default:{}
 }
 // Geometry here is a stitched relief, not the physical face of the casting.
 // Keep the lighting point fixed on the captured casting, independent
 // of the welded corners and their silhouette depth interpolation.
 faceNormal(N);
 brassRadius=min(.036,size_y(k)*.012);
 let receiver=metalCenter+N*brassRadius*.32;
 // Trace the relief toward the sun for narrow contacts lost by the whole-frame caster.
 var contact=0.;
 if(part>=0 && camera.space==1u && dot(N,sunDirection())>0.){
  let j=packedCoachJobs[part];let l=sunDirection();
  let ray=vec3f(dot(l,rotate(j.side.xyz,k)),-dot(l,rotate(j.up.xyz,k)),dot(l,rotate(j.axis.xyz,k)));
  let origin=(z*255.-127.5)/240.;let uv0=(vec2f(pos)+.5)/f32(edge)-.5;
  for(var tap=0;tap<6;tap++){
   if(contact>=1.){break;}
   let march=(2.+f32(tap*tap)*.84)/f32(edge);
   let height=origin+ray.z*march;
   let uv=(uv0*(1.-origin*j.side.w)+ray.xy*march/j.up.w)/max(.1,1.-height*j.side.w)+.5;
   if(any(uv<vec2f())||any(uv>=vec2f(1.))){break;}
   // Blend coverage rather than depths so gaps between trim and glass
   // remain open. Fade unresolved microcontacts in the chase view.
   let xy=uv*f32(edge)-.5;let q=vec2i(floor(xy));let f=fract(xy);
   let a=clamp(q,vec2i(),vec2i(edge-1));let b=min(q+1,vec2i(edge-1));
   let row0=page+a.y*edge;let row1=page+b.y*edge;
   let z4=vec4f(vec4u(packedCoachInk[row0+a.x].x,packedCoachInk[row0+b.x].x,packedCoachInk[row1+a.x].x,packedCoachInk[row1+b.x].x)>>vec4u(24u));
   let gap=(z4-127.5)/240.-height;
   let cover=smoothstep(vec4f(.009+.12*march),vec4f(.026+.21*march),gap)*(1.-smoothstep(vec4f(.12),vec4f(.27),gap));
   contact=max(contact,mix(mix(cover.x,cover.y,f.x),mix(cover.z,cover.w,f.x),f.y));
  }
 }
 let variance=saturate(1.-length(accum)/totalW);
 let eyeGap=distance(camera.at,receiver);let far=smoothstep(6.,28.,eyeGap);
 contact*=1.-.72*smoothstep(5.,14.,eyeGap);
 let pit=saturate(recess*.125);
 let dust=select(.0,.17*smoothstep(.46,.96,N.y)*(1.-far),code<5);
 let pigment=mix(paint,vec3f(.53,.24,.092),dust);
 if(code==3){metal=.11;}
 // Packed surface response follows the same local casting across all views.
 metal*=1.-dust;
 metal*=1.-.74*max(wear,0.);
 rough+=.48*wear+.065*far;
 if(code==4){rough=.235+.36*wear+.12*pit;metal=.84-.45*max(wear,0.);}
 if(code==7){rough=.21;metal=.28;}
 rough=max(.235+.235*far,min(.9,rough+.18*sqrt(variance)+.16*pit+dust));
 var finish=pigment;
 if(impostor(k)==6.){
  let hub=(metalCenter-toWorld(vec3f(),k))*mat3x3f(rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
  if(hub.z<-.086&&code==1&&length(hub.xy)>.819){
   finish=mix(pigment,vec3f(.52,.235,.084),.65-.35*pit);
   rough=.41+.23*pit;metal=.57;
  }
 }
 // Only the original die carries wear. No world-space scratch layer.
 let V=normalize(camera.at-receiver);let R=reflect(-V,N);
 let fres=inkPower4(1.-saturate(dot(N,V)));
 let horizon=smoothstep(-.085,.14,R.y);
 let env=mix(vec3f(.38,.135,.048),vec3f(.32,.49,.63),horizon)+vec3f(.61,.39,.22)*(1.-smoothstep(.0,.105,abs(R.y-.035)));
 if(code==7||code==5){
  let gleam=pow(saturate(dot(R,sunDirection())),112.);
  let optic=select(vec3f(.1,.68,.69),vec3f(.96,.68,.34),paint.r>paint.g);
  if(code==5){emission=optic*(.38+.48*saturate(dot(N,V)))*(1.-.48*pit);finish*=.22;}
  else{finish=mix(finish*.67,vec3f(.004,.043,.048),.4);}
  let glassTint=vec3f(.23,.86,.91);
  emission+=glassTint*env*(.065+.048*fres)+vec3f(1.34,1.07,.76)*gleam;
  if(code==7){
   let distant=smoothstep(7.,16.,eyeGap);
   finish=vec3f(.003,.053,.064)*(.76+.38*N.y)*(1.-.52*distant);
   emission*=1.-.88*distant;metal=.19;rough=.24+.16*distant;
   if(distant<1.&&(shellGlass||(part>=0&&part<64))){
    let room=portRoom(k,at,shellGlass);
    emission=emission*(.295+.705*fres)+room*(1.-distant);finish*=.34;
   }
  }
 }else if(code<5){
  emission+=env*mix(vec3f(.053),finish,metal)*(.12+.74*fres)*(1.-rough)*(1.-pit*(.61+.37*rough-.14*fres));
 }
 let enamel=mix(finish,vec3f(dot(finish,vec3f(.245,.669,.086))),select(.046,.124,code==3));
 if(camera.space==2u){
  let alloy=millMetal(receiver,N,enamel,metal,max(.34,rough));
  let low=.4+.6*smoothstep(-.02,.91,receiver.y);
  return vec4f(alloy*(1.-.62*pit)*low+emission*.71,1.);
 }
 let diffuse=enamel*(1.-metal);
 let bounce=ambient(receiver,N)*(1.-.43*pit)*mix(vec3f(1.21,1.12,1.045),vec3f(1.),smoothstep(-.8,.32,N.y));
 castingPit=pit;
 let shine=specular(receiver,N,max(.33+.135*far+.06*sqrt(variance),rough),mix(vec3f(.04),enamel,metal))*select(1.,.24,code==7);
 let sunlitMetal=sunlight(receiver,N);
 let shelter=max(contact,1.-sunOn_(receiver,N));
 let shade=1.-.36*shelter;
 return vec4f(hazed(diffuse*(sunlitMetal*(1.-.86*contact)+lamplight(receiver,N)+bounce*shade)+shine*shade*(1.-.53*contact)+emission,receiver),1.);}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.metalCenter,1u);}
 let slot=i32(rivets_die(c.thing));
 var pigmentCell:vec4f;
 if(slot>=64){
  let job=packedCoachJobs[slot];let xy=vec2i(c.tileUV);
  let data=unpack4x8unorm(packedCoachInk[i32(job.pad.w)+xy.y*i32(job.data.z)+xy.x].x);
  pigmentCell=vec4f(pow(data.rgb,vec3f(2.2)),data.a);
 }else{pigmentCell=botPixel(c.tileUV);}if(pigmentCell.a<=.002){discard;}
 let ink=max(spritePaint(c.thing,c.at,c.metalCenter,c.tileUV,pigmentCell,select(-1,slot,slot>=64)).rgb,vec3f(0.));
 let dist=distance(camera.at,c.at);
 let v=vec3f(velocity_x(c.thing),velocity_y(c.thing),velocity_z(c.thing));
 let motion=vec2f(dot(v,camera.right),-dot(v,camera.up));
 let motion2=dot(motion,motion);let span2=max(dist*dist,4.);
 if(motion2<.0961*span2){return printDepth(ink,c.at);}
 // Sign bits encode four shutter axes and two widths without losing depth.
 let axis=i32(round(atan2(motion.y,motion.x)*1.27323954))&3;
 let mark=max(ink,vec3f(.0001));
 return shadePrint(vec4f(select(mark.r,-mark.r,(axis&1)!=0),select(mark.g,-mark.g,(axis&2)!=0),select(mark.b,-mark.b,motion2>1.5625*span2),-dist));
}
`

;$run.rule=2;$module("impostor.js",$m,{"game":true});
