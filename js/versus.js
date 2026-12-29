let vsQuitAt=0;
function vsQuit(){
 const n=Date.now();
 if(n-vsQuitAt<2500){mp.leave();return;}
 vsQuitAt=n;
 mp.toast('한 번 더 누르면 대전을 그만둡니다');
}

let vsRun=false,vsMe=0,vsRace=0,vsTheir=-1,vsOpt=null;
const VSUI={q:1,r:1,learn:1,atk:1,ground:1,move:1,pat:1,tech:1,build:1,bcancel:1,bfarm:1,btavern:1,baltar:1,brax:1,bhall:1,btower:1};
function vsMake(f,x,y){
selSync();
const h=curHero(),e=x===undefined?null:pick(x,y);
return {f:f,s:G.sel.map(function(q){return q.id;}),u:subSel,h:h?h.id:0,q:shiftOn()?1:0,x:x,y:y,p:e?e.id:0,m:G.cmdMode,b:G.build};
}
function vsRight(wx,wy){
const us=myUnits(),e=pick(wx,wy);
if(us.length===0&&e&&e.team!==0&&(e.isU||e.isB||e.isM)){G.insp=e;G.inspT=4;}
if(us.length||G.sel.some(function(b){return b.isB&&b.team===0;}))vsPush(vsMake('rc',wx,wy));
}
function vsClick(wx,wy,shift){
const us=myUnits();
if(G.build&&!us.some(function(u){return u.k==='worker';})){G.build=null;G.bpend=null;G.cmdMode='';}
if(G.build){
const k=G.build,sp=snapPos(k,wx,wy),bh=bHalf(k),bp=G.bpend;
if(ms.touch&&(!bp||Math.abs(wx-bp.x)>bh+14||Math.abs(wy-bp.y)>bh+14)){G.bpend={x:sp.x,y:sp.y};return true;}
if(!bldFree(k,sp.x,sp.y)){say('이곳에는 지을 수 없습니다');sfx('err');return true;}
vsPush(vsMake('wc',wx,wy));
if(!(shift||shiftOn()))G.build=null;
G.bpend=null;G.cmdMode='';
return true;
}
const m=G.cmdMode;
if(m==='item'){
const q=G.iheld;G.iheld=null;G.cmdMode='';
if(q&&alive(q.h)){const c=vsMake('pi',wx,wy);c.h=q.h.id;c.i=q.i;vsPush(c);}
return true;
}
if(m==='q'||m==='r'||m==='ground'||m==='patrol'||m==='amove'||m==='move'){vsPush(vsMake('wc',wx,wy));G.cmdMode='';return true;}
return false;
}
function vsOrder(id){
if(VSUI[id])return false;
selSync();
const c=vsMake('cm');c.i=id;vsPush(c);
if(id==='hold'||id==='stop'||id==='sf'||id==='sa'||id==='sk'||id==='sc'){G.cmdMode='';if(id==='stop')G.build=null;}
if(id.length===2&&id[0]==='l'){const h=selInfo().hero;if(h&&h.pts<=1)G.cmdMode='';}
return true;
}
function vsDo(c){
const h=vsById(c.h);
switch(c.f){
case 'rc':rightCommand(c.x,c.y);break;
case 'wc':G.cmdMode=c.m;G.build=c.b;worldClick(c.x,c.y,!!c.q,false);break;
case 'cm':G.cmdMode=c.m;runCmd(c.i);break;
case 'pi':if(h&&h.team===0){G.iheld={h:h,i:c.i};placeItem(c.x,c.y);}break;
case 'ui':if(alive(h)&&h.team===0)useItem(h,c.i);break;
case 'bi':if(ITEMS[c.i])buyItem(c.i);break;
case 'hm':hireMerc();break;
case 'cq':{const b=vsById(c.b);if(b&&b.isB&&b.team===0&&b.q[c.i])cancelQ(b,c.i);break;}
case 'cb':{const b=vsById(c.b);if(b&&b.isB)cancelBld(b);break;}
}
}
function vsExec(c,t){
const k=[G.sel,G.cmdMode,G.build,G.bpend,G.ah,subSel,ms.qm,ms.touch,keys.Shift,G.iheld,G.insp,G.inspT];
vsAs(t,function(){
G.sel=(c.s||[]).map(vsById).filter(function(e){return e&&e.hp>0;});
selSeen.clear();
for(let i=0;i<G.sel.length;i++)selSeen.add(G.sel[i]);
G.cmdMode='';G.build=null;G.ah=vsById(c.h);
subSel=c.u===undefined?-1:c.u;ms.qm=!!c.q;ms.touch=false;keys.Shift=false;vsPicked=vsById(c.p);
vsDo(c);
});
[G.sel,G.cmdMode,G.build,G.bpend,G.ah,subSel,ms.qm,ms.touch,keys.Shift,G.iheld,G.insp,G.inspT]=k;
selSeen.clear();
for(let i=0;i<G.sel.length;i++)selSeen.add(G.sel[i]);
vsPicked=null;
}
function vsStep(a,b){
if(a)for(let i=0;i<a.length;i++)vsExec(a[i],0);
if(b)for(let i=0;i<b.length;i++)vsExec(b[i],1);
updateGame(0.025);
}
function vsSample(){
if(!vsQ.length)return 0;
const q=vsQ;vsQ=[];return q;
}
function vsHash(){
let h=G.simS;
for(let i=0;i<G.units.length;i++){const u=G.units[i];h=(h*31+u.id*7+Math.round(u.x*20)+Math.round(u.y*20)*3+Math.round(u.hp*10)*5+u.team)|0;}
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];h=(h*31+b.id+Math.round(b.hp*10)+b.q.length)|0;}
return (h*31+Math.round(G.res[0].g*10)+Math.round(G.res[1].g*10)*3+Math.round(G.res[0].w*10)*5+Math.round(G.res[1].w*10)*7)|0;
}
function vsLoadState(s){
const o=G,r=desG(s),id=function(e){return e.id;};
G=r.g;nid=r.nid;G.rg=o.rg;G.cam=o.cam;G.vis=o.vis;G.exp=o.exp;G.cmdMode=o.cmdMode;G.build=o.build;G.bpend=o.bpend;G.shopOpen=o.shopOpen;G.lastAlert=o.lastAlert;G.iheld=null;G.shopDrag=null;G.ipress=null;G.insp=null;
G.sel=o.sel.map(id).map(vsById).filter(Boolean);
G.groups={};
for(const k in o.groups)G.groups[k]=o.groups[k].map(id).map(vsById).filter(Boolean);
hovE=null;meT=vsMe;vsSwap=false;
rebuildGrid();
if(vsMe)vsTurn();
}
function vsFrame(dt){
if(!vsRun)return;
if(!vsNet){updateGame(dt);if(G.over&&G.overT>1.2)vsFinish();return;}
if(vsMe)vsTurn();
Lock.pump(dt);
if(vsMe)vsTurn();
if(G.over&&G.overT>1.2)vsFinish();
}
function vsFinish(){
if(!vsRun||(vsNet&&vsMe))return;
vsRun=false;
VS.result(G.over===1);
}
function vsBegin(){
const o=vsOpt;
opt.map=VS.seed%MAPS.length;
meT=vsNet?vsMe:0;vsSwap=false;vsCtx=0;vsQ=[];
if(terrMap!==opt.map){applyMap(opt.map);buildTerrain();terrMap=opt.map;}
if(vsNet){
G={simS:VS.seed|0};
const s=vsRand;
let r=VS.seed|0;
vsRand=function(){r=(Math.imul(r,1664525)+1013904223)|0;return (r>>>0)/4294967296;};
const a=vsMe?vsTheir<0?1:vsTheir:vsRace,b=vsMe?vsRace:vsTheir<0?1:vsTheir;
Lock.run(function(){newGame(1,a,b);});
vsRand=s;
G.simS=VS.seed|0;G.hv2=[null,null,null];G.hc=1;G.col=[PCOL[0],PCOL[1]];upg(0);
if(vsMe){vsTurn();camTo(EH.x,EH.y);}
}else newGame([0,1,2][VS.level],vsRace,o.ar===4?(VS.seed>>3)%4:o.ar);
spriteClear();
lastAuto=0;scene=1;G.sel=[G.blds[vsMe]];

setBgm('battle',G.race[0]);
}
const mp=DPMulti.setup({
game:'Mini_HeroRTS',version:1,title:'운동장 1대1 찜 전쟁',desc:'같은 운동장에서 반 대 반으로 맞붙습니다. 상대 건물을 모두 부수면 승리. 반은 점심시간 시작 화면에서 고른 반으로 나갑니다.',
rule:'custom',time:0,
theme:{accent:'#ffd24a',accentInk:'#2b1d1a',bg:'#fff3d0',ink:'#2b1d1a',line:'#2b1d1a'},
launcher:{text:'친구와 1대1',css:'right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px)',when:function(){return scene===0||scene===4;}},
onPrepare(m){
if(!VS)vsOpt=Object.assign({},opt);
VS=m;vsRun=false;vsNet=m.mode!=='ai';vsMe=vsNet?m.me:0;
vsRace=opt.pr===4?Math.floor(Math.random()*4):opt.pr;
if(vsNet){
m.send({c:vsRace});
Lock.prep(m,{tick:0.025,every:80,random:false,empty:0,sample:vsSample,step:vsStep,hash:vsHash,save:serG,load:vsLoadState,stall:function(){mp.toast('상대 신호를 기다리는 중');}});
}
vsBegin();
},
onData(d){
if(d.c!==undefined){vsTheir=clamp(d.c|0,0,3);if(VS&&!vsRun&&!VS.over)vsBegin();return;}
Lock.recv(d);
},
onStart(){vsRun=true;if(vsNet)Lock.start();},
onEnd(){vsRun=false;Lock.stop();},
onExit(){
Lock.stop();VS=null;vsNet=false;vsTheir=-1;meT=0;vsSwap=false;vsCtx=0;
opt.map=vsOpt.map;
G.over=0;G.paused=false;
toTitle();
}
});
DPRotate.button({css:'left:14px;bottom:14px',when:function(){return scene===0&&!mp.busy;}});
