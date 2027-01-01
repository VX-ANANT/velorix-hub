export const particleVertex=/* glsl */`
 attribute float aSeed; uniform float uTime; uniform vec2 uPointer; uniform float uAudioEnergy; varying float vAlpha;
 void main(){vec3 p=position; p.y=mod(p.y+uTime*(.08+aSeed*.12)+3.,6.)-3.; p.x+=sin(uTime*.2+aSeed*20.)*.18+uPointer.x*.08;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(4.,(1.+aSeed*2.)*12./max(1.,-mv.z));vAlpha=.2+aSeed*.35+uAudioEnergy*.1;}
`;
export const particleFragment=/* glsl */`
 varying float vAlpha; void main(){float a=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.72,.57,.36,a*vAlpha);}
`;
