import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./art.js";$run.rule=3;

export * from "./pixel.js"
import {SIDE,TALLS,FOOT,CELLS} from "./figure.js"
import {SENDS} from "./corner.js"
export const bounds = 3000
export function mesh(m) {
  const v=(x,y)=>m.vertex(x/SIDE-.5,.5-y/SIDE,0)
  for(let y=0;y<SIDE;y++)for(let x=0;x<SIDE;x++){
    v(x,y);v(x,y+1);v(x+1,y+1);v(x,y);v(x+1,y+1);v(x+1,y)
  }
}
export const shader=`

var<storage,read> portraitRelief: array<u32>;
struct VertexOutput { at:vec3f, @interpolate(linear) grid:vec2f, @interpolate(flat) row:u32, @interpolate(flat) east:vec3f, @interpolate(flat) skyward:vec3f }
fn crewRotate(v:vec3f,a:f32)->vec3f{return vec3f(v.x*cos(a)+v.z*sin(a),v.y,v.z*cos(a)-v.x*sin(a));}
fn vertex(v:VertexInput,k:Thing)->VertexOutput {
  var o:VertexOutput;
  let seat=u32(avatar_seat(k)+0.5); _=unseen_;
  o.at=toWorld(vec3f(0),k);
  let cam=mainCamera.thing;
  let crew=eye_bridge(cam)>.5&&player(k)==eye_mate(cam)&&player(k)!=me()&&walk_hiddenCab(k)>.5;
  if(seat==0u||(walk_hiddenCab(k)>.5&&!crew)||(player(k)==me()&&portraitShade(k)>.5)){return o;}
  o.row=seat-1u;
  let first=o.row*${CELLS+4}u;
  let dir=bitcast<vec3f>(vec3u(portraitRelief[first],portraitRelief[first+1u],portraitRelief[first+2u]));
  let basis=figureStand(k,dir,${TALLS}.0,-${FOOT}.0);
  // Do not rotate an old capture edge-on while a turn is being drawn.
  // Rebase the signed surface onto the current octahedral cell, around
  // the captured body centre (not the feet), only during a view mismatch.
  // A grazing light can see straight through the relief sheet. For the
  // shadow pass unfold the captured silhouette onto the solar meridian,
  // deprojecting pitch around mid-body. Preserve the person's handedness.
  if(camera.fov==0.0){
    let grid=round((v.at.xy*vec2f(1,-1)+.5)*${SIDE}.0);
    o.grid=vec2f(grid.x,${SIDE}.0-grid.y);
    let q=(o.grid-vec2f(${SIDE/2}.0,${FOOT}.0))*basis.wide;
    let sunAxis=normalize(cross(vec3f(.77175,0.,.63592),vec3f(0.,1.,0.)));
    let east=rotate(basis.across,k);
    let signX=select(-1.,1.,dot(east,sunAxis)>=0.);
    let h=q.y/max(.42,basis.upward.y);
    let crouch=walk_duck(k);
    o.at+=sunAxis*(q.x*signX)+vec3f(0.,h*(1.-crouch)-.5*basis.size.y-.014,0.);
    o.at+=rotate(vec3f(0.,0.,-.32*crouch*h*h),k);
    return o;
  }
  let current=figureStand(k,figureOwn(k,normalize(o.at-mainCamera.at)),${TALLS}.0,-${FOOT}.0);
  let stale=dot(current.to,basis.to)<.99;
  let right=select(basis.across,current.across,stale);
  let up=select(basis.upward,current.upward,stale);
  let forward=select(basis.to,current.to,stale);
  o.east=rotate(right,k); o.skyward=rotate(up,k);
  let grid=round((v.at.xy*vec2f(1,-1)+0.5)*${SIDE}.0);
  let cell=min(vec2u(grid),vec2u(${SIDE-1}u));
  let relief=clamp(f32(portraitRelief[first+4u+cell.x+cell.y*${SIDE}u]&65535u)/12.0-128.0,-110.,110.);
  o.grid=vec2f(grid.x,${SIDE}.0-grid.y);
  let q=o.grid-vec2f(${SIDE/2}.0,${FOOT}.0);
  let halfBody=vec3f(0,.5*basis.size.y,0);
  let centerDepth=dot(halfBody,basis.to);
  let sheet=basis.wide*q.x*right+(basis.wide*q.y-dot(halfBody,basis.upward))*up;
  let dz=basis.wide*relief-centerDepth;
  // Hold the captured axes and place the shared pixel corners in object space.
  if(crew){
    let a=eye_cabYaw(cam);
    let offset=vec3f(eye_seatX(cam),eye_seatY(cam),eye_seatZ(cam));
    o.east=crewRotate(basis.across,a);o.skyward=crewRotate(basis.upward,a);
    let body=basis.wide*(q.x*basis.across+q.y*basis.upward+relief*basis.to)-halfBody;
    o.at=mainCamera.at+crewRotate((offset+body*1.12)*.36,a);
    return o;
  }
  o.at+=rotate(sheet+forward*dz,k);
  let crouch=walk_duck(k);
  let heightAboveBoot=clamp(o.at.y-at_y(k)+.9,0.,2.);
  o.at.y-=heightAboveBoot*crouch;
  o.at+=rotate(vec3f(0.,0.,-.32*crouch*heightAboveBoot*heightAboveBoot),k);
  return o;
}
fn castShadow(c:VertexOutput)->bool{
 if(walk_hiddenCab(c.thing)>.5){return false;}
 if(figureAt(c.row,c.grid)!=0u){return true;}
 // Close only isolated holes between connected cells, not the stride.
 for(var i=0u;i<2u;i++){
  let d=select(vec2f(1.,0.),vec2f(0.,1.),i==1u);
  if(figureAt(c.row,c.grid+d)!=0u&&figureAt(c.row,c.grid-d)!=0u){return true;}
 }
 return false;
}
fn keep(c:VertexOutput)->bool{return inspectingInk()||figureAt(c.row,c.grid)!=0u;}

${SENDS}
// Same mip for pigment, captured normals and signed depth. Reserve the
// highest sample density for the whole head, not the full coat.
fn portraitMip(row:u32,dist:f32,ink:u32)->u32 {
 if(row>=16u || dist>=10.){return 1u;}
 if((ink&0x20000000u)!=0u){return 2u;}
 return select(1u,2u,dist<4.5);
}
fn spritePaint(c:VertexOutput,ink:u32,count:u32)->vec4f {
 // Match figureAt's bottom-up grid to the top-down capture. The two
 // signed components face the capture eye, not today's viewing ray.
 let cell=vec2u(clamp(floor(c.grid),vec2f(0),vec2f(${SIDE-1}.0)));
 let i=c.row*${CELLS+4}u+4u+cell.x+(${SIDE-1}u-cell.y)*${SIDE}u;

 let fine=count>1u;

 var xy=unpack4x8unorm(portraitRelief[i]).zw*2.0-1.0;
 var finishInk=ink;

 if(fine){
  let sub=min(vec2u(count-1u),vec2u(fract(c.grid)*f32(count)));
  let to=c.row*${CELLS}u+cell.x+(${SIDE-1}u-cell.y)*${SIDE}u;
  let addr=arrayLength(&portraitRelief)-(to+1u)*40u+select(32u,0u,count==4u)+2u*(sub.x+count*(count-1u-sub.y));
  let raw=portraitRelief[addr];let form=portraitRelief[addr+1u];
  if(raw==0u){discard;}
  xy=unpack4x8unorm(form).xy*2.-1.;
  if((raw&0x04000000u)==0u || (ink&0x20000000u)!=0u){finishInk=raw;}
 }
 let z=sqrt(max(0.,1.-dot(xy,xy)));
 let root=vec3f(xy,z);
 let skin=(ink&0x02000000u)!=0u;
 let metallic=!skin && (ink&0x10000000u)!=0u;
 let glow=(ink&0x04000000u)!=0u;
 let eye=normalize(camera.at-c.at);
 let n0=printNormal(c.east*root.x+c.skyward*root.y+cross(c.east,c.skyward)*root.z);
 let n=select(n0,-n0,dot(n0,eye)<0.);
 let paint=finishInk;
 let pigment=avatarLinear(unpack4x8unorm(paint).rgb);
 let albedo=mix(pigment,vec3f(dot(pigment,vec3f(.2126,.7152,.0722))),select(.09,.025,skin||metallic));
 // Light closes up under hems and close to the soles. Measure from
 // the actual foot plane, not a row of the tilted portrait.
 let h=c.at.y-at_y(c.thing)+.5*size_y(c.thing);
 let openHeel=smoothstep(.01,.29,h);
 let openCoat=smoothstep(.05,1.12,h);
 let underside=saturate(-n.y);
 let ao=(.59+.41*openHeel)*(.82+.18*openCoat)*(1.-.17*underside);
 let nv=saturate(dot(n,eye));
 let grazing=inkPower3(1.-nv);
 let luminous=select(vec3f(),pigment*1.5,glow);
 let weights=vec3f(.2126,.7152,.0722);
 if(walk_hiddenCab(c.thing)>.5){
  let key=normalize(crewRotate(vec3f(0.,.58,-1.),eye_cabYaw(camera.thing)));
  return vec4f(albedo*(vec3f(.52,.4,.32)+vec3f(1.34,1.17,.95)*saturate(dot(n,key))+.22*nv)+luminous,1.);
 }
 if(camera.space==2u){
  return vec4f(pigment+luminous,1.);
 }
 let direct=sunlight(c.at,n);
 let skyFill=ambient(c.at,n)+lamplight(c.at,n);
 // Clay bounce catches the underside of the coat, fading into contact.
 let bounce=vec3f(.123,.061,.034)*(.52-.48*n.y)*(1.-.5*openCoat);
 let irradiance=skyFill+bounce+direct;
 // The same pigmentation and diffuse response for hands and face.
 // Retain sky scatter in shade but let the key model the lit side.
 // Trade a little frontal light for a soft, warm grazing response only on lit skin.
 let softKey=direct*(vec3f(1.12,.98,.91)*smoothstep(.03,.64,grazing)-.19)*.13;
 let skinLight=mix(irradiance+softKey,vec3f(dot(irradiance,weights)),.13);
 let scattered=albedo*select(select(irradiance,skinLight,skin),.09*irradiance,metallic);
 let sheen=select((.011+.04*sqrt(albedo))*grazing*(skyFill+direct),vec3f(),skin||metallic);
 let rough=select(select(.79,.62,skin),.34,metallic);
 let f0=select(vec3f(select(.021,.03,skin)),albedo*.88,metallic);
 let reflected=specular(c.at,n,rough,f0);
 let radiance=(scattered+sheen+reflected)*ao+luminous;
 // Unlined silhouette: grazing normals at the cut edge retain cloth colour,
 // never a black contour. Do not expand coverage beyond the captured cells.
 let border=any(vec4u(figureAt(c.row,c.grid+vec2f(1,0)),figureAt(c.row,c.grid-vec2f(1,0)),figureAt(c.row,c.grid+vec2f(0,1)),figureAt(c.row,c.grid-vec2f(0,1)))==vec4u(0));
 let natural=select(radiance,max(radiance,albedo*(.29+.24*skyFill)),border);
 return vec4f(hazed(natural,c.at),1.);
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,vec3f(c.grid/${SIDE}.0-.5,frameWidth(toWorld(vec3f(),c.thing),size_y(c.thing)*1.625)),3u);}
 if(!keep(c)){discard;}
 let ink=figureAt(c.row,c.grid);
 let dim=portraitMip(c.row,distance(camera.at,c.at),ink);
 let rgb=spritePaint(c,ink,dim).rgb;
 var at=c.at;
 if(dim>1u){
  let xy=vec2u(clamp(floor(c.grid),vec2f(0),vec2f(${SIDE-1}.0)));
  let cell=xy.x+(${SIDE-1}u-xy.y)*${SIDE}u;
  let uv=min(vec2u(dim-1u),vec2u(fract(c.grid)*f32(dim)));
  let base=arrayLength(&portraitRelief)-(c.row*${CELLS}u+cell+1u)*40u;
  let form=portraitRelief[base+select(33u,1u,dim==4u)+2u*(uv.x+dim*(dim-1u-uv.y))];
  let coarse=f32(portraitRelief[c.row*${CELLS+4}u+4u+cell]&65535u)/12.-128.;
  let dz=clamp(f32(form>>24u)-127.5-coarse,-1.5,1.5);
  at-=cross(c.east,c.skyward)*select(1.,.4032,walk_hiddenCab(c.thing)>.5)*dz*size_y(c.thing)/${TALLS}.;
 }
 return printDepth(rgb,at);
}
`

;$run.rule=2;$module("avatar/art.js",$m,{"game":true});
