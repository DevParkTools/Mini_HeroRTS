let AI_T=1,AI_O=0;
function aiHome(){return AI_T===1?EH:PH;}
function aiFoe(){return AI_T===1?PH:EH;}
function aiGo(dt){AI_T=1;AI_O=0;aiUpdate(dt);if(G.aiBoth){if(!G.ai0)G.ai0={wave:0,next:G.ai.next,t:0,bt:0};AI_T=0;AI_O=1;aiUpdate(dt);AI_T=1;AI_O=0;}}
function aiBuild(k,hall){
const d=bd(AI_T,k),r=G.res[AI_T];
if(r.g<d.cost[0]||r.w<d.cost[1])return false;
let w=null;
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team===AI_T&&u.k==='worker'&&u.hp>0&&u.ord!=='build'&&u.carry===0){if(!w||u.ctype==='wood')w=u;}
}
if(!w)return false;
for(let t=0;t<24;t++){
const a=Math.random()*6.283,dist=hall.r+d.r+rnd(40,170);
const sp=snapPos(k,hall.x+Math.cos(a)*dist,hall.y+Math.sin(a)*dist),x=sp.x,y=sp.y;
{const fo=aiFoe();if(Math.hypot(x-fo.x,y-fo.y)<Math.hypot(hall.x-fo.x,hall.y-fo.y)-60&&Math.random()<0.7)continue;}
if(!bldFree(k,x,y))continue;
if(G.race[AI_T]===2&&!blighted(AI_T,x,y))continue;
r.g-=d.cost[0];r.w-=d.cost[1];
const b=addBld(k,AI_T,x,y,false);
w.ord='build';w.tgt=b;w.gt=0;w.carry=0;
return true;
}
return false;
}

function aiExpand(hall,workers){
if(G.diff===0||G.time<240||workers<6)return;
let halls=0;
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===AI_T&&b.k==='hall'&&b.hp>0)halls++;}
if(halls>=2||G.res[AI_T].g<bd(AI_T,'hall').cost[0]+120||G.res[AI_T].w<bd(AI_T,'hall').cost[1])return;
let m=null,md=1e18;
for(let i=0;i<G.mines.length;i++){const c=G.mines[i];if(c.gold<=0||G.blds.some(function(b){return b.k==='hall'&&b.hp>0&&d2(b.x,b.y,c.x,c.y)<420*420;}))continue;const d=d2(c.x,c.y,aiHome().x,aiHome().y);if(d<md){md=d;m=c;}}
if(!m)return;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===2&&u.hp>0&&d2(u.x,u.y,m.x,m.y)<420*420)return;}
const d=bd(AI_T,'hall'),r=G.res[AI_T];
let w=null;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===AI_T&&u.k==='worker'&&u.hp>0&&u.ord!=='build'&&u.carry===0){w=u;break;}}
if(!w)return;
const ah=aiHome(),ax=ah.x-m.x,ay=ah.y-m.y,al=Math.hypot(ax,ay)||1;
for(let t=0;t<16;t++){
const a=Math.atan2(ay,ax)+(t%2?1:-1)*Math.floor(t/2)*0.35,dist=m.r+d.r+26+Math.floor(t/4)*18;
const x=m.x+Math.cos(a)*dist,y=m.y+Math.sin(a)*dist;
if(!spotFree(x,y,d.r))continue;
r.g-=d.cost[0];r.w-=d.cost[1];
const b=addBld('hall',AI_T,x,y,false);
w.ord='build';w.tgt=b;w.gt=0;w.carry=0;
return;
}
}

function aiUpdate(dt){
if(G.over)return;
const a=AI_T===1?G.ai:G.ai0;
a.t+=dt;
if(a.t<1)return;
a.t=0;
const r=G.res[AI_T];
const hall=hallFor({team:AI_T,x:aiHome().x,y:aiHome().y})||G.blds.find(function(b){return b.team===AI_T&&b.hp>0;});
if(!hall)return;
let workers=0,golds=0,woods=0,soldiers=[],chief=null,farmBuilding=false,raxBuilding=false,raxCount=0,altar=null,towers=0;
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team!==AI_T||u.hp<=0)continue;
if(u.k==='worker'){workers++;if(u.ord==='gather'){if(u.ctype==='gold')golds++;else woods++;}}
else if(u.k==='hero')chief=u;
else soldiers.push(u);
}
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(b.team!==AI_T)continue;
if(b.k==='rax'){raxCount++;if(!b.done)raxBuilding=true;}
if(b.k==='farm'&&!b.done)farmBuilding=true;
if(b.k==='altar')altar=b;
if(b.k==='tower')towers++;
}
let qw=0;
for(let i=0;i<hall.q.length;i++)if(hall.q[i].k==='worker')qw++;
const want=[6,7,9,10][G.diff];
if(workers+qw<want&&hall.q.length<2)enqueue(hall,'worker');
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team!==AI_T||u.k!=='worker'||u.hp<=0||u.ord!=='idle')continue;
if(golds<=woods*1.4){
const m=nearMine(hall.x,hall.y,AI_T);
if(m){startGather(u,m);golds++;}
}else{
const t=nearTree(hall.x,hall.y,700);
if(t){startGather(u,t);woods++;}
}
}
if(golds>=3&&woods<golds*0.6){
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team===AI_T&&u.k==='worker'&&u.hp>0&&u.ord==='gather'&&u.ctype==='gold'&&u.carry===0&&u.gph===0){
const t=nearTree(hall.x,hall.y,700);
if(t){startGather(u,t);break;}
}
}
}
aiExpand(hall,workers);
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===AI_T&&b.k==='rax'&&b.done&&!b.rs&&G.diff>=1&&G.time>300&&G.res[AI_T].g>450){const pick2=['w','a','w','a','sf','sa','sk','sc'];research(b,pick2[(Math.random()*pick2.length)|0]);break;}}
if(G.popCap[AI_T]-G.popUsed[AI_T]<=4&&!farmBuilding&&G.popCap[AI_T]<46)aiBuild('farm',hall);
const st=G.aiSt;
const wantRax=(G.time>25?1:0)+(G.time>(st===1?120:260)&&(G.diff>=1||st===1)?1:0)+(G.time>(st===2?520:400)&&G.diff>=2?1:0)+(st===1&&G.time>300&&G.diff>=2?1:0);
if(raxCount<wantRax&&!raxBuilding)aiBuild('rax',hall);
if(!altar&&G.time>70&&!farmBuilding&&!raxBuilding)aiBuild('altar',hall);
if(G.time>(st===2?300:420)&&G.diff>=1&&hall.tier<2&&hall.upT<=0&&altar&&altar.done&&G.res[AI_T].g>=(hall.tier?650:400)&&(hall.tier===0||G.time>650))upgradeHall(hall);
if(G.time>200&&towers<(G.diff===0?0:(G.time>480?2:1))&&raxCount>0&&!raxBuilding&&!farmBuilding)aiBuild('tower',hall);
if(chief){a.hadHero=true;a.hlv=chief.lv;}else if(a.hadHero){a.hadHero=false;a.hnext=G.time+20+(a.hlv||1)*5;}
const needHero=altar&&altar.done&&!chief&&altar.q.length===0&&G.time>=(a.hnext||0);
if(needHero)enqueue(altar,'hero',G.aiHt);
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(b.team===AI_T&&b.k==='rax'&&b.done&&b.q.length<2&&!needHero){
const roll=Math.random();
let k='foot';
const mt=maxTier(AI_T);
if(mt>=2&&roll<0.12&&Math.random()<0.6)k='siege';
else if(mt>=1&&roll<0.26)k=Math.random()<0.5?'priest':'mage';
else if(mt>=1&&roll<(st===3?0.5:0.3)&&Math.random()<(st===3?0.8:0.4))k='flyer';
else if(hall.tier&&roll<0.38)k='knight';
else if(roll<0.35)k='archer';
enqueue(b,k);
}
}
let home=[],threat=null;
for(let i=0;i<soldiers.length;i++)if(!soldiers[i].wave)home.push(soldiers[i]);
for(let i=0;i<G.units.length;i++){
const u=G.units[i];
if(u.team===AI_O&&u.hp>0&&u.k!=='worker'&&d2(u.x,u.y,hall.x,hall.y)<520*520){threat=u;break;}
}
for(let i=0;i<G.blds.length&&!threat;i++){
const b=G.blds[i];
if(b.team===AI_O&&d2(b.x,b.y,hall.x,hall.y)<650*650)threat=b;
}
if(chief&&chief.hp>0&&!chief.wave&&!threat&&chief.inv.indexOf(null)>=0&&r.g>=330){
if(d2(chief.x,chief.y,G.shop.x,G.shop.y)<200*200){
const opts=[0,0,3,4,6,2,5],id=opts[(Math.random()*opts.length)|0];
if(r.g>=ITEMS[id].c+150){r.g-=ITEMS[id].c;giveItem(chief,id);}
}else if(chief.ord==='idle'){chief.ord='move';chief.tx=G.shop.x;chief.ty=G.shop.y;}
}
const guards=home.slice();
if(chief&&!chief.wave)guards.push(chief);
for(let i=0;i<guards.length;i++){
const u=guards[i];
if(threat){
if(u.ord==='idle'||(u.ord==='move'&&u!==chief)||(u===chief&&u.ord==='move')){u.ord='amove';u.am=true;u.tx=threat.x;u.ty=threat.y;}
}else if(u.ord==='idle'&&d2(u.x,u.y,hall.x,hall.y)>260*260){
u.ord='move';u.tx=hall.rx;u.ty=hall.ry;
}
}
const size=Math.round(([4,5,7,9][G.diff]+a.wave*[2,2,3,4][G.diff])*(st===1?0.6:st===2?1.4:1));
if(chief&&chief.wave&&chief.hp<chief.mhp*0.3){chief.wave=false;chief.ord='move';chief.am=false;chief.tx=hall.rx;chief.ty=hall.ry;}
if(G.time>=a.next&&home.length>=size){
const tgt=aiTarget();
for(let i=0;i<home.length;i++){const u=home[i];u.wave=true;u.ord='amove';u.am=true;u.tx=tgt.x;u.ty=tgt.y;}
if(chief&&a.wave>=1&&!chief.wave){chief.wave=true;chief.ord='amove';chief.am=true;chief.tx=tgt.x;chief.ty=tgt.y;}
a.wave++;
a.next=G.time+[180,150,120,100][G.diff]*(st===1?0.7:st===2?1.25:1);
G.waveMsg=3;
say('상대 반이 몰려합니다!');
sfx('alert');
}
for(let i=0;i<soldiers.length;i++){
const u=soldiers[i];
if(u.wave&&u.ord==='idle'){const t=aiTarget();u.ord='amove';u.am=true;u.tx=t.x;u.ty=t.y;}
}
if(chief&&chief.wave&&chief.ord==='idle'){const t=aiTarget();chief.ord='amove';chief.am=true;chief.tx=t.x;chief.ty=t.y;}
}

function aiTarget(){
let best=null,bd=1e12;
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(b.team!==AI_O)continue;
const ah=aiHome(),d=d2(b.x,b.y,ah.x,ah.y);
if(d<bd){bd=d;best=b;}
}
if(best)return best;
return {x:aiFoe().x,y:aiFoe().y};
}
