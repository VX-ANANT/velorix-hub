/** User-gesture-only synthesis. No remote audio or automatic playback. */
export class AudioEngine {
 private ctx: AudioContext | null=null;
 private master: GainNode | null=null;
 private filter: BiquadFilterNode | null=null;
 private analyser: AnalyserNode | null=null;
 private drones: OscillatorNode[]=[];
 private transientNodes = new Set<OscillatorNode>();
 private bins=new Uint8Array(16);
 enabled=false;
 async enable(){
  if(!this.ctx){
   const ctx=new AudioContext({sampleRate:48000});this.ctx=ctx;
   const master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);this.master=master;
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=180;this.filter=filter;
   const analyser=ctx.createAnalyser();analyser.fftSize=32;this.analyser=analyser;
   filter.connect(analyser);analyser.connect(master);
   for(const frequency of [48,72.05]){const o=ctx.createOscillator();o.type='sine';o.frequency.value=frequency;const gain=ctx.createGain();gain.gain.value=.12;o.connect(gain);gain.connect(filter);o.start();this.drones.push(o);}
  }
  await this.ctx.resume();this.enabled=true;this.master?.gain.setTargetAtTime(.38,this.ctx.currentTime,.18);
 }
 disable(){this.enabled=false;if(this.ctx)this.master?.gain.setTargetAtTime(0,this.ctx.currentTime,.06);}
 update(tension:number){if(!this.ctx||!this.enabled)return 0;this.filter?.frequency.setTargetAtTime(110*Math.pow(6,tension),this.ctx.currentTime,.15);this.analyser?.getByteFrequencyData(this.bins);let e=0;for(let i=0;i<16;i++)e+=this.bins[i];return e/(16*255);}
 impact(){if(!this.ctx||!this.master||!this.enabled)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,c.currentTime);o.frequency.exponentialRampToValueAtTime(35,c.currentTime+.3);g.gain.setValueAtTime(.35,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.4);o.connect(g);g.connect(this.master);this.transientNodes.add(o);o.onended=()=>{o.disconnect();g.disconnect();this.transientNodes.delete(o);};o.start();o.stop(c.currentTime+.42);}
 dispose(){this.disable();for(const o of this.drones){o.stop();o.disconnect();}for(const o of this.transientNodes){o.onended=null;o.stop();o.disconnect();}this.transientNodes.clear();this.filter?.disconnect();this.analyser?.disconnect();this.master?.disconnect();void this.ctx?.close();this.ctx=null;}
}
