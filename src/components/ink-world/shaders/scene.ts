export const sceneVertex = /* glsl */`
 varying vec2 vUv; varying vec3 vNormal; varying vec3 vPosition;
 void main(){vUv=uv; vNormal=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); vPosition=p.xyz; gl_Position=projectionMatrix*p;}
`;
export const inkFragment = /* glsl */`
 varying vec2 vUv; varying vec3 vNormal; varying vec3 vPosition;
 uniform vec3 uInk; uniform vec3 uRim; uniform float uTime; uniform float uAudioEnergy;
 void main(){
  vec3 n=normalize(vNormal); float light=dot(n,normalize(vec3(-.5,.8,1.)))*.5+.5;
  float rim=pow(1.-abs(dot(n,normalize(-vPosition))),2.3);
  vec2 pixel=gl_FragCoord.xy; float hatch=step(.65,fract((pixel.x+pixel.y)*.19));
  float cross=step(.8,fract((pixel.x-pixel.y)*.15));
  float texture=1.-(hatch+cross)*.18*(1.-light);
  vec3 color=uInk*(.45+light*.55)*texture+uRim*rim*(.38+uAudioEnergy*.3);
  gl_FragColor=vec4(color,1.);
 }
`;
export const backgroundFragment = /* glsl */`
 varying vec2 vUv; uniform float uTime; uniform float uAct; uniform float uAspect; uniform float uAudioEnergy;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec2 p=vUv-.5;p.x*=uAspect;
  float halo=exp(-dot(p-vec2(.22,.12),p-vec2(.22,.12))*2.5);
  vec3 c=mix(vec3(.035,.032,.028),vec3(.42,.36,.26),halo*.68);
  float ridges=sin(vUv.x*12.+sin(vUv.x*19.)*.6)*.035;
  c*=.55+.45*smoothstep(.04,.24,vUv.y+ridges);
  c+=(hash(gl_FragCoord.xy)-.5)*.025;
  c+=vec3(.16,.03,.015)*uAudioEnergy*.1;
  gl_FragColor=vec4(c,1.);
 }
`;
export const artworkFragment = /* glsl */`
 varying vec2 vUv; uniform sampler2D uImage; uniform float uAspect; uniform float uTime;
 void main(){
  vec2 uv=vUv; float imageAspect=1.7777778;
  if(uAspect<imageAspect){uv.x=(uv.x-.5)*uAspect/imageAspect+.62;}
  else{uv.y=(uv.y-.5)*imageAspect/uAspect+.5;}
  uv+=vec2(sin(uTime*.15+uv.y*9.)*.001,0.);
  vec3 c=texture2D(uImage,uv).rgb;
  float left=smoothstep(.04,.48,vUv.x);
  c*=mix(.38,1.,left);
  gl_FragColor=vec4(c,1.);
 }
`;
export const crestFragment = /* glsl */`
 varying vec2 vUv; uniform sampler2D uImage;
 void main(){vec4 c=texture2D(uImage,vUv); if(c.a<.05)discard; gl_FragColor=c;}
`;
