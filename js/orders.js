function pick(wx,wy){
if(vsCtx)return vsPicked;
let best=null,bd=1e9;
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.hidden||u.hp<=0||(u.team!==0&&(u.veil||!seen(u.x,u.y))))continue;
const d=Math.hypot(wx-u.x,wy-(u.y-(u.fly?50:16)));
if(d<u.r+9&&d<bd){bd=d;best=u;}
}
if(best)return best;
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team!==0&&!explored(b.x,b.y))continue;if(Math.hypot(wx-b.x,wy-(b.y-b.r*0.5))<b.r*1.05)return b;}
for(let i=0;i<G.mines.length;i++){const m=G.mines[i];if(Math.hypot(wx-m.x,wy-(m.y-25))<m.r+10)return m;}
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(t.alive&&Math.hypot(wx-t.x,wy-(t.y-22))<20)return t;}
return null;
}

const pkBuf=[];
let pkLast=null,pkT=0,pkX=0,pkY=0;
function pickCycle(wx,wy){
pkBuf.length=0;
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.hp<=0||u.hidden||(u.veil&&u.team!==0))continue;
if(Math.hypot(wx-u.x,wy-(u.y-(u.fly?50:16)))<u.r+9)pkBuf.push(u);
}
const now=performance.now();
if(pkBuf.length>1&&pkLast&&now-pkT<2000&&Math.hypot(wx-pkX,wy-pkY)<24){
const i=pkBuf.indexOf(pkLast);
pkLast=pkBuf[(i+1)%pkBuf.length];
}else pkLast=pick(wx,wy);
pkT=now;pkX=wx;pkY=wy;
return pkLast;
}

function mark(x,y,red){if(vsCtx&&meT)return;G.fx.push({k:'mark',x:x,y:y,t:0,d:0.6,red:!!red});}

function myUnits(){
const a=[];
for(let i=0;i<G.sel.length;i++){const e=G.sel[i];if(e.isU&&e.team===0&&e.hp>0)a.push(e);}
return a;
}

function shiftOn(){return !!(keys.Shift||ms.qm);}
function queueOrder(us,kind,x,y,t){
const now=[];
for(let i=0;i<us.length;i++){
const q=us[i];
if(q.ord==='idle'&&!(q.oq&&q.oq.length)){now.push(q);continue;}
(q.oq||(q.oq=[])).push({k:kind,x:x,y:y,t:t});
}
if(now.length){
if(kind==='attack'){for(let i=0;i<now.length;i++){const q=now[i];q.ord='attack';q.tgt=t;q.am=false;q.stuck=0;}}
else if(kind==='gather'){for(let i=0;i<now.length;i++){if(now[i].k==='worker')startGather(now[i],t);}}
else if(kind==='build'){for(let i=0;i<now.length;i++){const q=now[i];if(q.k==='worker'){q.ord='build';q.tgt=t;q.gt=0;}}}
else orderUnits(now,x,y,kind);
}
}
function orderUnits(us,tx,ty,mode){
const n=us.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
let gs=0;
if(n>1){gs=1e9;for(let i=0;i<n;i++){const q=us[i];if(q.k!=='worker'&&!q.fly&&q.spd<gs)gs=q.spd;}if(gs>=1e9)gs=0;}
for(let i=0;i<n;i++){
const u=us[i];u.gs=u.k==='worker'||u.fly?0:gs;
const ox=(i%cols-(cols-1)/2)*28,oy=((i/cols|0)-(rows-1)/2)*28;
u.tx=clamp(tx+ox,30,WW-30);u.ty=clamp(ty+oy,40,WH-30);
u.ord=(mode==='amove'&&u.k!=='worker')?'amove':'move';
u.am=u.ord==='amove';u.tgt=null;u.stuck=0;u.pat=null;u.oq=null;u.qrun=false;u.fol=null;u.hx=undefined;
}
}

function rightCommand(wx,wy){
if(vsNet&&!vsCtx){vsRight(wx,wy);return;}
const us=myUnits();
const e=pick(wx,wy);
if(us.length===0&&e&&e.team!==0&&(e.isU||e.isB||e.isM)){G.insp=e;G.inspT=4;}
if(us.length===0){
let rt=e&&(e.isM||e.alive||(e.isU&&e.team===0))?e:null;
if(!rt){rt=nearTree(wx,wy,80);if(!rt)for(let i=0;i<G.mines.length;i++){const m=G.mines[i];if(m.gold>0&&d2(wx,wy,m.x,m.y)<12100){rt=m;break;}}}
let cnt=0;
for(let i=0;i<G.sel.length;i++){
const b=G.sel[i];
if(!b.isB||b.team!==0||b.k==='farm')continue;
b.rx=clamp(wx,20,WW-20);b.ry=clamp(wy,30,WH-20);b.rt=rt;cnt++;
}
if(cnt){
mark(wx,wy);sfx('click');
say(rt?(rt.isU?'집결지: 생산된 유닛이 '+nameOf(rt)+'을(를) 따라갑니다':'집결지: 일꾼이 자동으로 채집합니다'):(cnt>1?'건물 '+cnt+'곳의 집결지를 지정했습니다':'집결지를 지정했습니다'));
}
return;
}
const foe=!!(e&&e.team!==undefined&&e.team!==0&&(e.isU||e.isB));
mark(wx,wy,foe);
if(foe){
const hit=[],cant=[];
for(let i=0;i<us.length;i++){us[i].hx=undefined;(canHit(us[i],e)?hit:cant).push(us[i]);}
if(shiftOn()){queueOrder(hit,'attack',e.x,e.y,e);if(cant.length)queueOrder(cant,'move',e.x,e.y,null);}
else{for(let i=0;i<hit.length;i++){const u=hit[i];u.ord='attack';u.tgt=e;u.am=false;u.stuck=0;u.oq=null;u.pat=null;}if(cant.length)orderUnits(cant,e.x,e.y,'move');}
sfx('click');ackSel(true);
}else if(e&&(e.isM||e.alive)&&e.team===undefined){
const ws=[],os=[];
for(let i=0;i<us.length;i++)(us[i].k==='worker'?ws:os).push(us[i]);
if(shiftOn()){const bw=ws.filter(function(w){return w.ord==='build'||(w.oq&&w.oq.length);});for(let i=0;i<bw.length;i++)(bw[i].oq||(bw[i].oq=[])).push({k:'gather',t:e});for(let i=0;i<ws.length;i++){if(bw.indexOf(ws[i])<0){ws[i].carry=ws[i].ctype===(e.isM?'gold':'wood')?ws[i].carry:0;startGather(ws[i],e);}}}
else for(let i=0;i<ws.length;i++){ws[i].oq=null;ws[i].carry=ws[i].ctype===(e.isM?'gold':'wood')?ws[i].carry:0;startGather(ws[i],e);}
if(os.length)orderUnits(os,e.x,e.y+30,'move');
sfx('move');
}else if(e&&e.isB&&e.team===0&&(!e.done||e.hp<e.mhp)){
const os=[];
for(let i=0;i<us.length;i++){const u=us[i];if(u.k==='worker'){if(shiftOn()&&u.ord==='build')(u.oq||(u.oq=[])).push({k:'build',t:e});else{u.ord='build';u.tgt=e;u.gt=0;}}else os.push(u);}
if(os.length)orderUnits(os,e.x,e.y+e.r,'move');
sfx('move');
}else if(e&&e.isB&&e.team===0&&e.k==='hall'&&e.done&&us.some(function(q){return q.k==='worker'&&q.carry>0;})){
const os=[];
for(let i=0;i<us.length;i++){const u=us[i];if(u.k==='worker'&&u.carry>0&&u.res&&(u.res.isM?u.res.gold>0:u.res.alive)){u.oq=null;startGather(u,u.res);}else os.push(u);}
if(os.length)orderUnits(os,wx,wy,'move');
sfx('move');
}else if(e&&e.isU&&e.team===0&&!shiftOn()){
orderUnits(us,e.x,e.y,'move');
for(let i=0;i<us.length;i++)if(us[i]!==e)us[i].fol=e;
sfx('move');ackSel(true);
}else{
if(shiftOn())queueOrder(us,'move',wx,wy,null);else orderUnits(us,wx,wy,'move');
sfx('move');ackSel(true);
}
}

const ACKV={worker:[330,262,'triangle'],foot:[392,330,'square'],archer:[523,440,'triangle'],knight:[262,196,'sawtooth'],priest:[587,698,'sine'],mage:[659,784,'sine'],hero:[392,523,'square'],siege:[147,110,'sawtooth'],flyer:[784,988,'sine'],merc:[330,247,'sawtooth']};
const ACKR=[1,0.85,0.75,1.15];
let ackLast=0;
function ack(u,cmd){
if(vsCtx&&meT)return;
if(!AC||!opt.sound||!u||!u.isU)return;
const t=AC.currentTime;
if(t-ackLast<0.18)return;
ackLast=t;
const v=ACKV[u.k];
if(!v)return;
const m=ACKR[G.race[0]]||1;
if(cmd){tone(v[1]*m,t,0.09,v[2],0.16,sfxG);}
else{tone(v[0]*m,t,0.08,v[2],0.16,sfxG);tone(v[1]*m,t+0.09,0.12,v[2],0.16,sfxG);}
}
function ackSel(cmd){
for(let i=0;i<G.sel.length;i++){const u=G.sel[i];if(u.isU&&u.team===0){ack(G.sel.length>1&&u.k==='worker'&&G.sel.some(function(q){return q.k!=='worker';})?G.sel.find(function(q){return q.k!=='worker';}):u,cmd);return;}}
}
function boxSelect(x0,y0,x1,y1,add){
y0=Math.min(y0,VH);y1=Math.min(y1,VH);
const ax=Math.min(x0,x1)/ZM+G.cam.x,bx=Math.max(x0,x1)/ZM+G.cam.x,ay=Math.min(y0,y1)/ZM+G.cam.y,by=Math.max(y0,y1)/ZM+G.cam.y;
const r=[];
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team!==0||u.hidden||u.hp<=0)continue;
const uy=u.y-(u.fly?50:12);
if(u.x+u.r>=ax&&u.x-u.r<=bx&&uy+u.r>=ay&&uy-u.r<=by)r.push(u);
}
if(!r.length)for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===0&&b.x>=ax&&b.x<=bx&&b.y-b.r*0.5>=ay&&b.y-b.r*0.5<=by)r.push(b);}
if(!r.length)return;
if(add&&G.sel.length&&G.sel[0].team===0&&!!G.sel[0].isU===!!r[0].isU){for(let i=0;i<r.length;i++)if(G.sel.indexOf(r[i])<0)G.sel.push(r[i]);}
else G.sel=r;
selSync();
sfx('click');ackSel(false);
}

function selectKinds(e){
const r=[e],list=e.isB?G.blds:G.units;
for(let i=0;i<list.length;i++){
const u=list[i];
if(u!==e&&u.hp>0&&!u.hidden&&u.team===e.team&&u.k===e.k&&u.ht===e.ht&&u.x>G.cam.x&&u.x<G.cam.x+W/ZM&&u.y>G.cam.y&&u.y<G.cam.y+VH/ZM)r.push(u);
}
if(r.length>12)r.length=12;
G.sel=r;
selSync();
}
