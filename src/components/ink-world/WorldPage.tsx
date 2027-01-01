import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '@tanstack/react-router';
import { publicRelease } from '@/data/releases';
import logo from '@/assets/velorix-logo.png';
import artwork from '@/assets/experience/lynx-landscape.webp.asset.json';
import { chapters, relics, scrollProgress } from './story';
import type { WorldEngine } from './engine/WorldEngine';
import type { AudioEngine } from './engine/AudioEngine';
import './world.css';

type Props={mode:'story'|'vault'};
/** Portal avoids inherited landing-page motion transforms; SSR keeps real text/links. */
export default function WorldPage({mode}:Props){
 const [mounted,setMounted]=useState(false);
 useEffect(()=>{setMounted(true);},[]);
 const content=<World mode={mode}/>;
 return mounted?createPortal(content,document.body):content;
}
function World({mode}:Props){
 const canvas=useRef<HTMLCanvasElement>(null),scroller=useRef<HTMLDivElement>(null),engine=useRef<WorldEngine|null>(null),audio=useRef<AudioEngine|null>(null);
 const [progress,setProgress]=useState(0),[ready,setReady]=useState(false),[fallback,setFallback]=useState(false),[entered,setEntered]=useState(mode==='vault');
 const [sound,setSound]=useState(false),[chapter,setChapter]=useState(0),[relic,setRelic]=useState(0),[notice,setNotice]=useState('');
 const pointer=useRef({id:-1,x:0,y:0,drag:false});
 useEffect(()=>{
  let live=true;let instance:WorldEngine|null=null;let soundEngine:AudioEngine|null=null;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
  if(media.matches||connection?.saveData){setFallback(true);setReady(true);return;}
  (async()=>{
   try{
    const [{WorldEngine},{AudioEngine}]=await Promise.all([import('./engine/WorldEngine'),import('./engine/AudioEngine')]);
    if(!live||!canvas.current)return;
    soundEngine=new AudioEngine();audio.current=soundEngine;
    instance=new WorldEngine({canvas:canvas.current,mode,artwork:artwork.url,logo,audio:soundEngine,onProgress:value=>{if(live)setProgress(value);},onFailure:()=>{if(live){setFallback(true);setReady(true);setSound(false);soundEngine?.disable();}}});
    engine.current=instance;await instance.warm();if(live)setReady(true);
   }catch{instance?.dispose();soundEngine?.dispose();if(live){engine.current=null;audio.current=null;setFallback(true);setReady(true);}}
  })();
  const motionChange=()=>{if(media.matches){instance?.dispose();soundEngine?.disable();engine.current=null;setFallback(true);setReady(true);setSound(false);}};
  media.addEventListener('change',motionChange);
  const visibility=()=>{if(document.hidden)setSound(false);};document.addEventListener('visibilitychange',visibility);
  return()=>{live=false;media.removeEventListener('change',motionChange);document.removeEventListener('visibilitychange',visibility);instance?.dispose();soundEngine?.dispose();engine.current=null;audio.current=null;};
 },[mode]);
 useEffect(()=>{engine.current?.setProgress(mode==='vault'?relic:chapter);},[relic,mode]);
 const enter=async(withSound:boolean)=>{if(withSound&&audio.current){try{await audio.current.enable();setSound(true);}catch{setNotice('Sound could not start. You can continue muted.');}}setEntered(true);};
 const toggleAudio=async()=>{if(sound){audio.current?.disable();setSound(false);}else if(audio.current){try{await audio.current.enable();setSound(true);}catch{setNotice('Sound is unavailable in this browser.');}}};
 const goChapter=(index:number)=>{setChapter(index);scroller.current?.scrollTo({top:index*(scroller.current.clientHeight||1),behavior:fallback?'instant':'smooth'});audio.current?.impact();};
 const selectRelic=(index:number)=>{setRelic(index);engine.current?.setProgress(index);audio.current?.impact();};
 const scroll=()=>{if(mode!=='story'||!scroller.current)return;const p=scrollProgress(scroller.current.scrollTop,scroller.current.clientHeight);engine.current?.setProgress(p);setChapter(Math.round(p));};
 const download=()=>{setNotice('Download requested. Open your browser’s downloads when it finishes.');};
 const downloadLink=<a className="ink-primary" href={publicRelease.url} download={publicRelease.filename} onClick={download}>Download APK <span>{publicRelease.sizeLabel}</span><Arrow/></a>;
 return <div className={`ink-world ${mode==='vault'?'ink-vault':''} ${fallback?'ink-still':''}`} data-testid="ink-world" data-renderer={fallback?'static':ready?'webgl2':'warming'}>
  <div className="ink-stage" aria-hidden="true">
   <img className={`ink-poster ${ready&&!fallback?'ink-poster-hidden':''}`} src={artwork.url} alt="" width={1792} height={1008} fetchPriority="high"/>
   <canvas ref={canvas} aria-hidden="true"/>
  </div>
  <header className="ink-header">
   <Link to="/" aria-label="VeloRix home" className="ink-logo"><img src={logo} alt="VeloRix" width={96} height={96}/></Link>
   <nav aria-label="Experience navigation">
    {entered&&<button type="button" className="ink-text-button" onClick={toggleAudio} disabled={!audio.current} aria-pressed={sound}>{sound?'Audio on':'Audio off'}</button>}
    <Link to={mode==='story'?'/artifacts':'/experience'} className="ink-text-link">{mode==='story'?'Skip to artifacts':'Explore the myth'}<Arrow/></Link>
   </nav>
  </header>
  {!entered&&<main className="ink-entry">
   <p className="ink-author">The myth of Lynx Onyx</p>
   <h1>The Gates of<br/>Singularity</h1>
   <p className="ink-intro">Beyond the last circle,<br/>a different kind of legend waits.</p>
   <div className="ink-entry-actions">
    <button className="ink-primary" type="button" disabled={!ready} onClick={()=>void enter(true)}>{ready?'Enter experience':`Preparing the world · ${progress}%`}<Arrow/></button>
    <button className="ink-text-button" type="button" disabled={!ready} onClick={()=>void enter(false)}>Enter muted</button>
   </div>
   <p className="ink-entry-note">An original VeloRix story. Best explored with sound.</p>
   {!ready&&<div className="ink-loading" role="progressbar" aria-label="Preparing shaders" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{width:`${progress}%`}}/></div>}
  </main>}
  {entered&&mode==='story'&&<>
   <h1 className="ink-sr-only">The Myth of Lynx Onyx: The Gates of Singularity</h1>
   <div ref={scroller} className="ink-story-scroll" onScroll={scroll} tabIndex={0} aria-label="Scroll through the story" onKeyDown={event=>{if(['ArrowDown','PageDown',' '].includes(event.key)){event.preventDefault();goChapter(Math.min(3,chapter+1));}else if(['ArrowUp','PageUp'].includes(event.key)){event.preventDefault();goChapter(Math.max(0,chapter-1));}}} onPointerMove={event=>{const rect=event.currentTarget.getBoundingClientRect();engine.current?.setPointer(event.clientX-rect.left,event.clientY-rect.top);}}>
    {chapters.map((act,index)=><section className="ink-act" id={`ink-act-${index+1}`} key={act.title} aria-labelledby={`ink-title-${index}`}>
     <div className="ink-act-copy"><div className="ink-chapter-number" aria-label={`Act ${index+1}`}>{String(index+1).padStart(2,'0')}</div><h2 id={`ink-title-${index}`}>{act.title}</h2><p>{act.line}</p><span className="ink-act-note">{act.note}</span>
      {index===3&&<div className="ink-final-actions">{downloadLink}<Link className="ink-text-link" to="/artifacts">Inspect artifacts<Arrow/></Link><p className="ink-release">Android 7.0+ · {publicRelease.version}<br/>18+ for tournaments with real rewards.</p></div>}
     </div>
     {index===1&&<span className="ink-telemetry">BGMI · FREE FIRE · CODM<br/>A battleground from the myth—not live match data.</span>}
    </section>)}
   </div>
   <footer className="ink-story-footer"><span className="ink-scroll-hint">Swipe to follow the story<DownArrow/></span><nav aria-label="Story chapters">{chapters.map((act,index)=><button key={act.title} type="button" className={chapter===index?'ink-chapter-active':''} aria-current={chapter===index?'step':undefined} aria-label={`Chapter ${index+1}: ${act.title}`} onClick={()=>goChapter(index)}>{String(index+1).padStart(2,'0')}<span/></button>)}</nav><span className="ink-footer-mark">VeloRix / An original myth</span></footer>
  </>}
  {entered&&mode==='vault'&&<main className="ink-vault-main">
   <section className="ink-relic-stage" aria-label="Interactive relic viewer">
    <h1>The Artifacts</h1><p className="ink-vault-intro">Fragments of a legend.<br/>A new chapter in your hands.</p>
    <div className="ink-drag-area" aria-label="Drag to rotate the relic" onPointerDown={event=>{pointer.current={id:event.pointerId,x:event.clientX,y:event.clientY,drag:true};event.currentTarget.setPointerCapture(event.pointerId);}} onPointerMove={event=>{if(!pointer.current.drag||pointer.current.id!==event.pointerId)return;engine.current?.rotate(event.clientX-pointer.current.x);pointer.current.x=event.clientX;}} onPointerUp={()=>{pointer.current.drag=false;}} onPointerCancel={()=>{pointer.current.drag=false;}}/>
    <p className="ink-drag-hint">{fallback?'Still presentation':ready?'Drag to turn the relic':`Preparing relics · ${progress}%`}</p>
    <nav className="ink-relic-switcher" aria-label="Select a relic">{relics.map((item,index)=><button key={item.title} type="button" aria-pressed={index===relic} onClick={()=>selectRelic(index)}><span>{String(index+1).padStart(2,'0')}</span>{item.title}</button>)}</nav>
   </section>
   <section className="ink-download-panel" aria-label="APK download vault">
    <div className="ink-relic-description" aria-live="polite"><h2>{relics[relic].title}</h2><p>{relics[relic].lore}</p><span>{relics[relic].purpose}</span><p className="ink-relic-detail">{relics[relic].detail}</p></div>
    <div className="ink-download-block">{downloadLink}<p className="ink-release">Android 7.0+ · Free download<br/>{publicRelease.version}</p><p className="ink-age-note">18+ for tournaments with real rewards.</p>
     <details className="ink-install"><summary>Android install guide <span>3 steps</span></summary><ol><li><b>Download</b><p>Save the APK from this official website.</p></li><li><b>Allow this source</b><p>Only if Android asks, allow this browser to install apps. Keep Play Protect enabled.</p></li><li><b>Install & drop in</b><p>Open the file and follow Android’s prompts. Turn off “Allow from this source” afterwards. If Android blocks it, do not bypass the warning.</p></li></ol></details>
     <Link to="/download" className="ink-text-link">Release details & checksum<Arrow/></Link>
    </div>
   </section>
  </main>}
  {fallback&&entered&&<div className="ink-fallback-note" role="status">Still mode · all chapters and downloads remain available.</div>}
  {notice&&<div className="ink-notice" role="status"><p>{notice}</p><button type="button" onClick={()=>setNotice('')} aria-label="Dismiss notification">Close</button></div>}
 </div>;
}
function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5"/></svg>;}
function DownArrow(){return <svg width="16" height="22" viewBox="0 0 16 22" fill="none" aria-hidden="true"><path d="M8 1v18m-5-5 5 5 5-5" stroke="currentColor" strokeWidth="1.2"/></svg>;}
