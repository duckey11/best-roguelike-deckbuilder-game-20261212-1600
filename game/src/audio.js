'use strict';
/* Synthesized WebAudio SFX — no audio files. Starts on first interaction. */
const SFX={ctx:null,muted:localStorage.getItem('pyre-muted')==='1',
 ensure(){if(!this.ctx){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume()},
 tone(f0,f1,dur,type,vol){if(this.muted)return;this.ensure();if(!this.ctx)return;
  const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f0,t);
  o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
  g.gain.setValueAtTime(vol||0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g).connect(this.ctx.destination);o.start(t);o.stop(t+dur+0.02)},
 noise(dur,vol,freq){if(this.muted)return;this.ensure();if(!this.ctx)return;
  const t=this.ctx.currentTime,len=this.ctx.sampleRate*dur,buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),
  d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=this.ctx.createBufferSource();src.buffer=buf;
  const f=this.ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=freq||1200;
  const g=this.ctx.createGain();g.gain.value=vol||0.15;
  src.connect(f).connect(g).connect(this.ctx.destination);src.start(t)},
 play(name){if(this.muted)return;
  if(name==='click')this.tone(660,440,0.07,'triangle',0.06);
  else if(name==='card'){this.noise(0.12,0.08,2400);this.tone(320,520,0.1,'triangle',0.05)}
  else if(name==='hit'){this.noise(0.15,0.18,900);this.tone(160,60,0.16,'square',0.08)}
  else if(name==='bigHit'){this.noise(0.3,0.25,600);this.tone(110,40,0.32,'square',0.12)}
  else if(name==='block')this.tone(220,180,0.12,'triangle',0.1);
  else if(name==='die'){this.tone(300,40,0.5,'sawtooth',0.1);this.noise(0.4,0.12,500)}
  else if(name==='reward'){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>this.tone(f,f,0.16,'triangle',0.09),i*90))}
  else if(name==='heal')this.tone(440,880,0.3,'sine',0.08);
  else if(name==='error')this.tone(140,110,0.15,'square',0.07);
  else if(name==='turn')this.tone(440,440,0.08,'triangle',0.05)},
 toggleMute(){this.muted=!this.muted;localStorage.setItem('pyre-muted',this.muted?'1':'0');return this.muted}};
