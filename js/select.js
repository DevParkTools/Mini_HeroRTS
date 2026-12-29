const keys={},NUMPAD=['Numpad7','Numpad8','Numpad4','Numpad5','Numpad1','Numpad2'];
const ovBtns=[];
function obPush(){for(let i=0;i<arguments.length;i++){const b=arguments[i];b.tx=PM.tx;b.ty=PM.ty;b.sc=PM.sc;ovBtns.push(b);}}
let cheatBuf='',lastClickT=0,lastClickE=null,lastGrpT=0,lastGrp=0,lastHeroT=0;

function selectGroup(n){
const g=(G.groups[n]||[]).filter(function(x){return x.hp>0;});
G.groups[n]=g;
if(!g.length)return;
G.sel=g.slice();
selSync();
const now=performance.now();
if(lastGrp===n&&now-lastGrpT<400){let x=0,y=0;for(let i=0;i<g.length;i++){x+=g[i].x;y+=g[i].y;}camTo(x/g.length,y/g.length);}
lastGrp=n;lastGrpT=now;
}
function assignGroup(n){
G.groups[n]=G.sel.filter(function(x){return (x.isU||x.isB)&&x.team===0;});
say('부대 '+n+' 지정');
}
function addGroup(n){
const g=(G.groups[n]||[]).filter(function(x){return x.hp>0;});
for(let i=0;i<G.sel.length&&g.length<12;i++){const x=G.sel[i];if((x.isU||x.isB)&&x.team===0&&g.indexOf(x)<0)g.push(x);}
G.groups[n]=g;
say('부대 '+n+'에 추가');
}
let hallI=0;
function nextHall(){
const hs=[];
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===0&&b.k==='hall'&&b.hp>0)hs.push(b);}
if(!hs.length)return;
const h=hs[hallI++%hs.length];
camTo(h.x,h.y);
}
function idleCount(){
let n=0;
for(let i=0;i<G.units.length;i++){const w=G.units[i];if(w.team===0&&w.k==='worker'&&w.hp>0&&w.ord==='idle'&&!(w.oq&&w.oq.length))n++;}
return n;
}
function idleWorker(){
let best=null,start=G.idleIdx||0;
const n=G.units.length;
for(let i=0;i<n;i++){
const w=G.units[(start+i)%n];
if(w.team===0&&w.k==='worker'&&w.hp>0&&w.ord==='idle'&&!(w.oq&&w.oq.length)){best=w;G.idleIdx=((start+i)%n)+1;break;}
}
if(best){G.sel=[best];camTo(best.x,best.y);sfx('click');}
else{say('놀고 있는 일꾼이 없습니다');}
}
let subSel=-1;
const selSeen=new Set(),subBuf=[],subSorted=[];
function subRank(e){
if(e.isB)return 20;
if(!e.isU)return 30;
if(e.k==='hero')return e.ht||0;
const r=SUBR[e.k];
return r===undefined?11:r;
}
const SUBR={knight:3,priest:4,mage:4.5,foot:5,archer:6,flyer:7,siege:8,merc:9,worker:10};
function subCmp(a,b){return subRank(a)-subRank(b);}
function selSync(){
if(!G)return;
let added=false;
for(let i=0;i<G.sel.length;i++)if(!selSeen.has(G.sel[i])){added=true;break;}
if(added){
subSel=-1;G.cmdMode='';G.build=null;G.bpend=null;
G.sel.sort(subCmp);
if(G.sel.length>12&&G.sel[0].isU)G.sel.length=12;
}
if(added||selSeen.size!==G.sel.length){selSeen.clear();for(let i=0;i<G.sel.length;i++)selSeen.add(G.sel[i]);}
}
function actSel(){
let best=null,br=1e9;
for(let i=0;i<G.sel.length;i++){
const e=G.sel[i];
if(e.team!==0||!(e.hp>0))continue;
const r=subRank(e);
if(r===subSel)return e;
if(r<br){br=r;best=e;}
}
return best||G.sel[0]||null;
}
function curHero(){
const a=actSel();
return a&&a.isU&&a.team===0&&a.k==='hero'&&a.hp>0?a:heroOf(0);
}
function tabSub(back){
selSync();
subBuf.length=0;
for(let i=0;i<G.sel.length;i++){const e=G.sel[i];if(e.team!==0||!(e.hp>0))continue;const r=subRank(e);if(subBuf.indexOf(r)<0)subBuf.push(r);}
if(subBuf.length<2)return;
subBuf.sort(function(a,b){return a-b;});
const a=actSel(),i=subBuf.indexOf(subRank(a)),n=subBuf.length;
subSel=subBuf[(i+(back?n-1:1))%n];
G.cmdMode='';G.build=null;
sfx('click');
}
