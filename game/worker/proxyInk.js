


export function shadowOnly(position='c.at=afloat(toWorld(v.at,k),k);'){
 return `
 struct VertexOutput { at:vec3f, material:vec4f, uv:vec2f }
 fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput; ${position} c.material=v.material;c.uv=v.uv;return c;
 }
 fn fragment(c:VertexOutput)->vec4f{discard;}
 `
}
