import * as THREE from 'three';
import { damp, clampProgress } from '../story';
import { screenVertex, flowFragment, compositeFragment } from '../shaders/passes';
import { sceneVertex, inkFragment, backgroundFragment, artworkFragment, crestFragment } from '../shaders/scene';
import { particleVertex, particleFragment } from '../shaders/particles';
import type { AudioEngine } from './AudioEngine';

type Options={ canvas:HTMLCanvasElement; mode:'story'|'vault'; artwork:string; logo:string; audio:AudioEngine; onProgress:(value:number)=>void; onFailure:()=>void };
/** All graphics imports stay behind the route's dynamic engine import. */
export class WorldEngine {
 readonly renderer:THREE.WebGLRenderer;
 private scene=new THREE.Scene();
 private camera=new THREE.PerspectiveCamera(42,1,.1,80);
 private screenCamera=new THREE.Camera();
 private postScene=new THREE.Scene(); private flowScene=new THREE.Scene();
 private groups:THREE.Group[]=[];
 private materials:THREE.ShaderMaterial[]=[]; private geometries:THREE.BufferGeometry[]=[]; private textures:THREE.Texture[]=[];
 private a:THREE.WebGLRenderTarget; private b:THREE.WebGLRenderTarget;
 private flowA=new THREE.WebGLRenderTarget(128,128,{depthBuffer:false});private flowB=new THREE.WebGLRenderTarget(128,128,{depthBuffer:false});
 private pointer=new THREE.Vector2(.5,.5);private previousPointer=new THREE.Vector2(.5,.5); private velocity=new THREE.Vector2();
 private flow:THREE.ShaderMaterial;private composite:THREE.ShaderMaterial;
 private frame=0;private disposed=false;private ready=false;private last=0;private time=0;private progress=0;private target=0;
 private orbit=0;private orbitTarget=0;private width=1;private height=1;private ratio=1;private slow=0;
 private background:THREE.ShaderMaterial;
 private resizeObserver:ResizeObserver;
 constructor(private options:Options){
  const gl=options.canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl)throw new Error('WebGL 2 unavailable');
  this.renderer=new THREE.WebGLRenderer({canvas:options.canvas,context:gl,antialias:false,alpha:false});this.renderer.setClearColor(0x090908);
  this.ratio=Math.min(window.devicePixelRatio||1,1.75);this.renderer.setPixelRatio(this.ratio);
  this.a=new THREE.WebGLRenderTarget(1,1);this.b=this.a.clone();
  this.camera.position.set(0,.1,8);
  this.background=this.material(screenVertex,backgroundFragment,{uTime:{value:0},uAct:{value:0},uAspect:{value:1},uAudioEnergy:{value:0}});
  const bg=new THREE.Mesh(this.geometry(new THREE.PlaneGeometry(2,2)),this.background);bg.frustumCulled=false;bg.renderOrder=-10;this.background.depthTest=false;this.background.depthWrite=false;this.scene.add(bg);
  this.flow=this.material(screenVertex,flowFragment,{uPrevious:{value:this.flowA.texture},uPointer:{value:this.pointer},uVelocity:{value:this.velocity},uDt:{value:.016},uAspect:{value:1}});
  this.flowScene.add(new THREE.Mesh(this.geometry(new THREE.PlaneGeometry(2,2)),this.flow));
  this.composite=this.material(screenVertex,compositeFragment,{uA:{value:this.a.texture},uB:{value:this.b.texture},uFlow:{value:this.flowB.texture},uMix:{value:0},uTime:{value:0},uAudioEnergy:{value:0},uAspect:{value:1}});
  this.postScene.add(new THREE.Mesh(this.geometry(new THREE.PlaneGeometry(2,2)),this.composite));
  this.buildScenes();this.resizeObserver=new ResizeObserver(this.resize);this.resizeObserver.observe(options.canvas);
  options.canvas.addEventListener('webglcontextlost',this.contextLost);document.addEventListener('visibilitychange',this.visibility);
  this.resize();
 }
 private material(vertexShader:string,fragmentShader:string,uniforms:Record<string,THREE.IUniform>){const m=new THREE.ShaderMaterial({vertexShader,fragmentShader,uniforms});this.materials.push(m);return m;}
 private geometry<T extends THREE.BufferGeometry>(g:T){this.geometries.push(g);return g;}
 private ink(color=0x171411,rim=0x9b4430){return this.material(sceneVertex,inkFragment,{uInk:{value:new THREE.Color(color)},uRim:{value:new THREE.Color(rim)},uTime:{value:0},uAudioEnergy:{value:0}});}
 private mesh(g:THREE.BufferGeometry,m:THREE.ShaderMaterial,parent:THREE.Group,x=0,y=0,z=0){const mesh=new THREE.Mesh(this.geometry(g),m);mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
 private talons(){const group=new THREE.Group();const material=this.ink(0x201b17,0xc07655);
  for(const sign of [-1,1]){const shape=new THREE.Shape();shape.moveTo(-.12,-1.6);shape.lineTo(.18,-1.6);shape.lineTo(.28,-.6);shape.bezierCurveTo(1.0,.0,.8,1.4,.08,2.0);shape.bezierCurveTo(.48,1.1,.1,.45,-.2,-.1);shape.closePath();const blade=this.mesh(new THREE.ExtrudeGeometry(shape,{depth:.14,bevelEnabled:true,bevelThickness:.025,bevelSize:.03,bevelSegments:1,steps:1}),material,group,sign*.55,0,0);blade.rotation.z=sign*-.24;blade.scale.x=sign;this.mesh(new THREE.CylinderGeometry(.12,.14,.7,6),material,group,sign*.68,-1.45,.1);}
  return group;
 }
 private monolith(){const g=new THREE.Group(),m=this.ink(0x1c1b19,0x8f8266);this.mesh(new THREE.BoxGeometry(1.6,2.1,1.3),m,g);const wire=this.ink(0x85785c,0xd3ae73);for(const y of [-.8,.8]){const band=this.mesh(new THREE.BoxGeometry(1.68,.08,1.38),wire,g,0,y,0);band.rotation.y=.01;}this.mesh(new THREE.OctahedronGeometry(.4,0),this.ink(0x803723,0xd29155),g,0,0,.85);return g;}
 private core(){const g=new THREE.Group(),m=this.ink(0x403a2b,0x9b9d78);const core=this.mesh(new THREE.OctahedronGeometry(1.45,0),m,g);core.scale.set(.7,1.4,.7);for(let i=0;i<3;i++){const ring=this.mesh(new THREE.TorusGeometry(1.35,.018,4,48),this.ink(0x7b6b50,0xc5ae78),g);ring.rotation.set(i*.65,.4+i*.7,.2);}return g;}
 private gates(){const g=new THREE.Group(),m=this.ink(0x161512,0x8d7960);for(const x of [-1.4,1.4]){this.mesh(new THREE.BoxGeometry(.55,4.6,.65),m,g,x,0,0);this.mesh(new THREE.BoxGeometry(.8,.22,.9),m,g,x,2.1,0);}this.mesh(new THREE.BoxGeometry(3.65,.45,.75),m,g,0,2.25,0);for(let i=0;i<12;i++){const x=Math.sin(i*17.1)*4.5,z=-2-i*.6;const h=.7+(i%4)*.65;this.mesh(new THREE.BoxGeometry(.3,h,.4),m,g,x,-2+h*.5,z);}return g;}
 private buildScenes(){
  if(this.options.mode==='vault'){this.groups=[this.talons(),this.monolith(),this.core()];}
  else {const first=new THREE.Group();const gate=this.gates(),talons=this.talons(),last=new THREE.Group();this.groups=[first,gate,talons,last];}
  for(const g of this.groups){this.scene.add(g);g.visible=false;}
  const count=160,positions=new Float32Array(count*3),seeds=new Float32Array(count);
  for(let i=0;i<count;i++){const s=(Math.sin(i*91.27)*43758.5)%1;positions[i*3]=Math.sin(i*34.2)*5;positions[i*3+1]=Math.sin(i*7.8)*3;positions[i*3+2]=-2-Math.abs(s)*5;seeds[i]=Math.abs(s);}
  const geo=this.geometry(new THREE.BufferGeometry());geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('aSeed',new THREE.BufferAttribute(seeds,1));
  const pm=this.material(particleVertex,particleFragment,{uTime:{value:0},uPointer:{value:this.pointer},uAudioEnergy:{value:0}});pm.transparent=true;pm.depthWrite=false;this.scene.add(new THREE.Points(geo,pm));
 }
 async warm(){
  const loader=new THREE.TextureLoader();
  const image=await loader.loadAsync(this.options.artwork);if(this.disposed){image.dispose();return;}this.textures.push(image);image.colorSpace=THREE.SRGBColorSpace;
  if(this.options.mode==='story'){
   const art=this.material(screenVertex,artworkFragment,{uImage:{value:image},uAspect:{value:this.width/this.height},uTime:{value:0}});art.depthTest=false;art.depthWrite=false;
   const plane=new THREE.Mesh(this.geometry(new THREE.PlaneGeometry(2,2)),art);plane.frustumCulled=false;plane.renderOrder=-5;this.groups[0].add(plane);
   const logo=await loader.loadAsync(this.options.logo);if(this.disposed){logo.dispose();return;}this.textures.push(logo);logo.colorSpace=THREE.SRGBColorSpace;
   const m=this.material(sceneVertex,crestFragment,{uImage:{value:logo}});m.transparent=true;this.mesh(new THREE.PlaneGeometry(3.7,3.7),m,this.groups[3],.5,.4,0);
  }
  const total=this.groups.length+2;let done=0;
  this.renderer.setRenderTarget(this.a);this.renderer.setViewport(0,0,1,1);
  for(const g of this.groups){if(this.disposed)return;g.visible=true;await this.renderer.compileAsync(this.scene,this.camera);if(this.disposed)return;this.renderer.render(this.scene,this.camera);g.visible=false;this.options.onProgress(Math.round(++done/total*100));await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));}
  if(this.disposed)return;
  this.renderer.compile(this.flowScene,this.screenCamera);this.renderer.setRenderTarget(this.flowB);this.renderer.render(this.flowScene,this.screenCamera);this.options.onProgress(Math.round(++done/total*100));
  this.renderer.compile(this.postScene,this.screenCamera);this.renderer.setRenderTarget(this.a);this.renderer.render(this.postScene,this.screenCamera);this.options.onProgress(100);
  this.renderer.setRenderTarget(null);this.resize();this.ready=true;this.last=performance.now();this.frame=requestAnimationFrame(this.tick);
 }
 setProgress(p:number){this.target=clampProgress(p,this.groups.length-1);}
 setPointer(x:number,y:number){this.pointer.set(x/this.width,1-y/this.height);}
 rotate(delta:number){this.orbitTarget+=delta*.008;}
 private resize=()=>{if(this.disposed)return;this.width=this.options.canvas.clientWidth||1;this.height=this.options.canvas.clientHeight||1;this.renderer.setSize(this.width,this.height,false);this.a.setSize(Math.ceil(this.width*this.ratio),Math.ceil(this.height*this.ratio));this.b.setSize(Math.ceil(this.width*this.ratio),Math.ceil(this.height*this.ratio));this.flowA.setSize(Math.min(384,Math.ceil(this.width*.25)),Math.min(384,Math.ceil(this.height*.25)));this.flowB.setSize(this.flowA.width,this.flowA.height);this.camera.aspect=this.width/this.height;this.camera.position.z=this.camera.aspect<.8?10:8;this.camera.updateProjectionMatrix();for(const m of this.materials)if(m.uniforms['uAspect'])m.uniforms['uAspect'].value=this.width/this.height;};
 private renderAct(index:number,target:THREE.WebGLRenderTarget){for(let i=0;i<this.groups.length;i++)this.groups[i].visible=i===index;const g=this.groups[index];if(g){g.rotation.y=this.options.mode==='vault'?this.orbit+this.time*.08:Math.sin(this.time*.15)*.08+(this.pointer.x-.5)*.18;g.position.x=this.options.mode==='vault'&&this.width>850?-.9:0;}
  this.background.uniforms['uAct'].value=index;this.renderer.setRenderTarget(target);this.renderer.render(this.scene,this.camera);
 }
 private tick=(now:number)=>{if(this.disposed||!this.ready)return;const raw=(now-this.last)/1000,dt=Math.min(.05,raw);this.last=now;this.time+=dt;this.progress=damp(this.progress,this.target,dt);this.orbit=damp(this.orbit,this.orbitTarget,dt);
  this.velocity.copy(this.pointer).sub(this.previousPointer);this.previousPointer.copy(this.pointer);
  const fraction=this.progress-Math.floor(this.progress),energy=this.options.audio.update(Math.sin(fraction*Math.PI));
  for(const m of this.materials){if(m.uniforms['uTime'])m.uniforms['uTime'].value=this.time;if(m.uniforms['uAudioEnergy'])m.uniforms['uAudioEnergy'].value=energy;}
  this.flow.uniforms['uPrevious'].value=this.flowA.texture;this.flow.uniforms['uDt'].value=dt;this.renderer.setRenderTarget(this.flowB);this.renderer.render(this.flowScene,this.screenCamera);
  this.composite.uniforms['uFlow'].value=this.flowB.texture;const swap=this.flowA;this.flowA=this.flowB;this.flowB=swap;
  const index=Math.floor(this.progress);this.renderAct(index,this.a);if(fraction>.002)this.renderAct(Math.min(index+1,this.groups.length-1),this.b);
  this.composite.uniforms['uMix'].value=fraction>.002?fraction:0;this.renderer.setRenderTarget(null);this.renderer.render(this.postScene,this.screenCamera);
  // Adaptive resolution handles sustained pressure; refresh rate remains browser-driven.
  if(raw>.027)this.slow++;else this.slow=Math.max(0,this.slow-1);if(this.slow>90&&this.ratio>.85){this.ratio=Math.max(.85,this.ratio-.2);this.renderer.setPixelRatio(this.ratio);this.resize();this.slow=0;}
  this.frame=requestAnimationFrame(this.tick);
 };
 private contextLost=(event:Event)=>{event.preventDefault();cancelAnimationFrame(this.frame);this.options.onFailure();};
 private visibility=()=>{cancelAnimationFrame(this.frame);if(!document.hidden&&this.ready&&!this.disposed){this.last=performance.now();this.frame=requestAnimationFrame(this.tick);}else this.options.audio.disable();};
 dispose(){if(this.disposed)return;this.disposed=true;cancelAnimationFrame(this.frame);this.resizeObserver.disconnect();this.options.canvas.removeEventListener('webglcontextlost',this.contextLost);document.removeEventListener('visibilitychange',this.visibility);for(const g of this.geometries)g.dispose();for(const m of this.materials)m.dispose();for(const t of this.textures)t.dispose();this.a.dispose();this.b.dispose();this.flowA.dispose();this.flowB.dispose();this.renderer.dispose();this.renderer.forceContextLoss();}
}
