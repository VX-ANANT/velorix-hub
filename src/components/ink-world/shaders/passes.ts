export const screenVertex = /* glsl */`
 varying vec2 vUv;
 void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }
`;
export const flowFragment = /* glsl */`
 varying vec2 vUv; uniform sampler2D uPrevious; uniform vec2 uPointer; uniform vec2 uVelocity; uniform float uDt; uniform float uAspect;
 void main(){
  vec2 trail=texture2D(uPrevious,vUv).rg*2.-1.;
  vec2 d=vUv-uPointer; d.x*=uAspect;
  float force=exp(-dot(d,d)*120.);
  trail=trail*exp(-uDt*4.)+uVelocity*force*.22;
  gl_FragColor=vec4(clamp(trail,-.8,.8)*.5+.5,0.,1.);
 }
`;
export const compositeFragment = /* glsl */`
 varying vec2 vUv; uniform sampler2D uA; uniform sampler2D uB; uniform sampler2D uFlow;
 uniform float uMix; uniform float uTime; uniform float uAudioEnergy; uniform float uAspect;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec2 p=vUv-.5; p.x*=uAspect;
  float radius=length(p), angle=atan(p.y,p.x);
  float tension=sin(uMix*3.14159265);
  vec2 drift=(texture2D(uFlow,vUv).rg*2.-1.)*.018;
  float curl=tension*.10*sin(angle*3.+radius*12.-uTime*.2);
  vec2 uv=clamp(vUv+drift+vec2(-p.y,p.x)*curl,.001,.999);
  float edge=uMix*2.2-radius+hash(floor(vUv*320.))*.13;
  float mask=smoothstep(-.12,.12,edge);
  mask=mix(mask,0.,step(uMix,.001)); mask=mix(mask,1.,step(.999,uMix));
  vec3 color=mix(texture2D(uA,uv).rgb,texture2D(uB,uv).rgb,mask);
  color.r+=tension*.025+uAudioEnergy*.014;
  color*=1.-smoothstep(.22,1.1,radius)*.38;
  color+=(hash(gl_FragCoord.xy+floor(uTime*24.))-.5)*.018;
  gl_FragColor=vec4(color,1.);
 }
`;
