const sndRand=Math.random;
function applyVol(){if(bgmG)bgmG.gain.value=0.2*opt.bv;if(sfxG)sfxG.gain.value=0.55*opt.sv;}
let AC=null,master=null,bgmG=null,sfxG=null,noiseBuf=null;
let bgmMode='title',bgmNext=0,bgmStepN=0,bgmTimer=0;
const sfxLast={};
const PROG=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
const SCALE=[69,72,74,76,79,81,84];

function noteHz(n){return 440*Math.pow(2,(n-69)/12);}

function audioInit(){
if(AC){if(AC.state==='suspended')AC.resume();return;}
try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
master=AC.createGain();master.gain.value=opt.sound?0.8:0;master.connect(AC.destination);
bgmG=AC.createGain();bgmG.gain.value=0.2;bgmG.connect(master);
sfxG=AC.createGain();sfxG.gain.value=0.55;sfxG.connect(master);
applyVol();
noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
const d=noiseBuf.getChannelData(0);
for(let i=0;i<d.length;i++)d[i]=sndRand()*2-1;
bgmNext=AC.currentTime+0.1;
bgmTimer=setInterval(bgmTick,100);
}

function setSound(on){
opt.sound=on;
if(master)master.gain.value=on?0.8:0;
}

function tone(f,t,d,type,vol,dest,slide){
const o=AC.createOscillator(),g=AC.createGain();
o.type=type;o.frequency.setValueAtTime(f,t);
if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);
g.gain.setValueAtTime(0.0001,t);
g.gain.exponentialRampToValueAtTime(vol,t+0.012);
g.gain.exponentialRampToValueAtTime(0.0001,t+d);
o.connect(g);g.connect(dest);
o.start(t);o.stop(t+d+0.05);
}

function noiseHit(t,d,vol,freq,dest){
const s=AC.createBufferSource();s.buffer=noiseBuf;
const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=0.8;
const g=AC.createGain();
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
s.connect(f);f.connect(g);g.connect(dest);
s.start(t,sndRand()*0.5);s.stop(t+d+0.05);
}

function sfx(n){if(vsCtx&&meT)return;
if(opt.vib&&IS_TOUCH&&(n==='click'||n==='err')&&navigator.vibrate)navigator.vibrate(n==='err'?25:8);
if(!AC||!opt.sound)return;
const t=AC.currentTime;
const last=sfxLast[n]||0;
if(t-last<0.05)return;
sfxLast[n]=t;
switch(n){
case 'click':tone(660,t,0.06,'square',0.12,sfxG);break;
case 'move':tone(300,t,0.08,'triangle',0.2,sfxG,200);break;
case 'err':tone(140,t,0.18,'sawtooth',0.18,sfxG,100);break;
case 'swing':noiseHit(t,0.08,0.18,1800,sfxG);break;
case 'hit':noiseHit(t,0.1,0.35,900,sfxG);tone(150,t,0.1,'square',0.18,sfxG,70);break;
case 'bhit':noiseHit(t,0.14,0.4,500,sfxG);tone(90,t,0.16,'square',0.22,sfxG,50);break;
case 'die':tone(260,t,0.35,'sawtooth',0.18,sfxG,60);noiseHit(t,0.2,0.25,700,sfxG);break;
case 'spell':tone(300,t,0.5,'sawtooth',0.18,sfxG,1200);tone(600,t,0.5,'sine',0.15,sfxG,1800);break;
case 'beam':noiseHit(t,0.35,0.5,2500,sfxG);tone(900,t,0.35,'square',0.2,sfxG,120);break;
case 'shield':tone(520,t,0.4,'sine',0.22,sfxG,780);tone(780,t+0.08,0.4,'sine',0.18,sfxG,1040);break;
case 'shout':tone(180,t,0.5,'sawtooth',0.22,sfxG,260);tone(270,t,0.5,'square',0.12,sfxG,390);break;
case 'build':tone(200,t,0.05,'square',0.2,sfxG);noiseHit(t,0.06,0.2,1500,sfxG);break;
case 'done':tone(523,t,0.12,'triangle',0.25,sfxG);tone(659,t+0.1,0.12,'triangle',0.25,sfxG);tone(784,t+0.2,0.25,'triangle',0.25,sfxG);break;
case 'train':tone(660,t,0.1,'triangle',0.25,sfxG);tone(880,t+0.09,0.18,'triangle',0.25,sfxG);break;
case 'gold':tone(1200,t,0.08,'sine',0.18,sfxG);tone(1600,t+0.06,0.12,'sine',0.18,sfxG);break;
case 'wood':noiseHit(t,0.06,0.3,400,sfxG);tone(120,t,0.07,'square',0.15,sfxG);break;
case 'lvl':for(let i=0;i<4;i++)tone(noteHz(72+i*4),t+i*0.08,0.3,'triangle',0.22,sfxG);break;
case 'alert':tone(440,t,0.15,'square',0.2,sfxG);tone(440,t+0.2,0.15,'square',0.2,sfxG);break;
case 'win':for(let i=0;i<6;i++)tone(noteHz(60+[0,4,7,12,16,19][i]),t+i*0.14,0.5,'triangle',0.25,sfxG);break;
case 'lose':for(let i=0;i<5;i++)tone(noteHz(64-i*2),t+i*0.22,0.6,'sawtooth',0.16,sfxG);break;
}
}

let bgmRace=0;
const BGR=[
{bpm:112,prog:[[60,64,67],[65,69,72],[55,59,62],[57,60,64]],sc:[72,74,76,79,81,84],pad:'sine',padV:0.11,bass:'triangle',arp:'triangle',arpV:0.15,arpD:0.9,lead:'triangle',leadV:0.15,leadP:48,leadD:2.2},
{bpm:100,prog:[[45,48,52],[46,50,53],[45,48,52],[43,46,50]],sc:[57,60,62,64,67,69],pad:'sawtooth',padV:0.05,bass:'square',arp:'square',arpV:0.05,arpD:0.7,lead:'sawtooth',leadV:0.07,leadP:30,leadD:1.6},
{bpm:72,prog:[[57,60,64],[56,59,63],[53,56,60],[54,57,61]],sc:[81,84,87,88,91,93],pad:'sine',padV:0.14,bass:'sine',arp:'sine',arpV:0.07,arpD:2.4,lead:'sine',leadV:0.12,leadP:22,leadD:3.4},
{bpm:96,prog:[[55,59,62],[57,60,64],[52,55,59],[50,54,57]],sc:[74,76,79,81,83,86],pad:'sine',padV:0.09,bass:'triangle',arp:'triangle',arpV:0.2,arpD:0.5,lead:'sine',leadV:0.14,leadP:40,leadD:2.6}
];
function bgmStepRace(t,s,sd){
const P=BGR[bgmRace]||BGR[0],bar=(s>>3)&3,i=s&7,ch=P.prog[bar];
if(i===0)for(let k=0;k<3;k++)tone(noteHz(ch[k]),t,sd*8,P.pad,P.padV,bgmG);
if(i%4===0)tone(noteHz(ch[0]-12),t,sd*3.6,P.bass,0.42,bgmG);
tone(noteHz(ch[i%3]+12),t,sd*P.arpD,P.arp,P.arpV,bgmG);
const h=((s*2654435761)>>>0)%100;
if(i%2===0&&h<P.leadP)tone(noteHz(P.sc[h%P.sc.length]),t,sd*P.leadD,P.lead,P.leadV,bgmG,bgmRace===2?noteHz(P.sc[h%P.sc.length])*0.97:0);
if(bgmRace===0){
if(i%4===0)tone(120,t,0.18,'sine',0.45,bgmG,40);
if(i===4)noiseHit(t,0.14,0.25,1800,bgmG);
if(i%2===1)noiseHit(t,0.04,0.07,7000,bgmG);
if(i===0&&bar%2===0)tone(noteHz(ch[0]),t,sd*2,'sawtooth',0.06,bgmG);
}else if(bgmRace===1){
if(i%4===0)tone(90,t,0.25,'sine',0.6,bgmG,35);
if(i===3||i===6)tone(140,t,0.15,'sine',0.4,bgmG,60);
if(i===4)noiseHit(t,0.16,0.3,1200,bgmG);
if(i===0)tone(noteHz(ch[0]-24),t,sd*8,'sawtooth',0.09,bgmG);
}else if(bgmRace===2){
if(i===0)tone(55,t,0.3,'sine',0.5,bgmG,35);
if(i===1)tone(55,t,0.25,'sine',0.35,bgmG,35);
if(i===0&&bar%2===1)tone(noteHz(ch[2]+24),t,sd*6,'sine',0.07,bgmG);
if(h<10&&i%2===1)noiseHit(t,0.5,0.05,3000,bgmG);
}else{
if(i%4===0)tone(110,t,0.12,'sine',0.25,bgmG,50);
if(i%2===1)noiseHit(t,0.03,0.05,8000,bgmG);
if(i===6)noiseHit(t,0.06,0.1,2500,bgmG);
}
}
function setBgm(m,r){
r=r|0;
if(m==='battle'&&bgmMode==='battle'&&bgmRace===r&&bgmStepN>0)return;
bgmRace=r;
bgmMode=m;bgmStepN=0;
if(AC)bgmNext=AC.currentTime+0.1;
}

function bgmTick(){
if(!AC||!opt.sound)return;
const battle=bgmMode==='battle';
const sd=60/(battle?(BGR[bgmRace]||BGR[0]).bpm:76)/2;
if(bgmNext<AC.currentTime)bgmNext=AC.currentTime+0.05;
while(bgmNext<AC.currentTime+0.4){
if(battle)bgmStepRace(bgmNext,bgmStepN,sd);else bgmStep(bgmNext,bgmStepN,sd,battle);
bgmNext+=sd;bgmStepN++;
}
}

function bgmStep(t,s,sd,battle){
const bar=(s>>3)&3,i=s&7;
const ch=PROG[bar];
if(i===0){
for(let k=0;k<3;k++)tone(noteHz(ch[k]),t,sd*8,'sine',0.1,bgmG);
}
if(i%4===0)tone(noteHz(ch[0]-12),t,sd*3.6,'triangle',0.45,bgmG);
tone(noteHz(ch[i%3]+12),t,sd*0.9,'sine',battle?0.16:0.1,bgmG);
const h=((s*2654435761)>>>0)%100;
if(i%2===0&&h<(battle?48:36))tone(noteHz(SCALE[h%SCALE.length]),t,sd*2.2,'triangle',0.15,bgmG);
if(battle){
if(i%4===0){tone(120,t,0.18,'sine',0.5,bgmG,40);}
if(i%4===2)noiseHit(t,0.14,0.25,1800,bgmG);
if(i%2===1)noiseHit(t,0.04,0.08,7000,bgmG);
}
}
