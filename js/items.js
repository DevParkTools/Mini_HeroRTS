const RING=['120,190,255','255,150,90','190,120,255','110,230,150'];

const ITEMS=[
{n:'딸기우유',c:60,use:'heal',v:200,col:'#ff6a6a',t:'사용 시 체력 200 회복'},
{n:'이온음료',c:70,use:'mana',v:150,col:'#6aa8ff',t:'사용 시 집중력 150 회복'},
{n:'성적표 공개',c:100,use:'blast',v:170,col:'#ffb04a',t:'사용 시 주변 적에게 피해 170'},
{n:'연극부 칼',c:150,atk:6,col:'#d8d8e8',t:'공격력 +6'},
{n:'냄비뚜껑',c:130,def:2,col:'#c9a35a',t:'방어력 +2'},
{n:'새 운동화',c:120,spd:18,col:'#9bd86a',t:'이동속도 +18'},
{n:'엄마의 쪽지',c:140,hp:90,col:'#ff9ad0',t:'최대 체력 +90'},
{n:'왕구슬',c:130,mana:60,col:'#8ae0ff',t:'최대 집중력 +60'},
{n:'연극부 도끼',c:180,atk:10,col:'#e86a4a',t:'공격력 +10'},
{n:'연극부 갑옷',c:200,def:4,col:'#aab4c4',t:'방어력 +4'},
{n:'뽑기 반지',c:150,rg:2,col:'#7dffb0',t:'초당 체력 +2 회복'},
{n:'에너지 음료',c:90,use:'haste',col:'#ff8ad0',t:'사용 시 10초간 공격·이동 가속'},
{n:'조퇴증',c:130,use:'portal',col:'#5ab8ff',t:'3초 뒤 주변 우리 반과 교실로 귀환'}
];
function equipItem(h,id){
const it=ITEMS[id];
if(it.atk)h.atk+=it.atk;
if(it.def)h.def+=it.def;
if(it.spd)h.spd+=it.spd;
if(it.rg)h.rg=(h.rg||0)+it.rg;
if(it.hp){h.mhp+=it.hp;h.hp+=it.hp;}
if(it.mana){h.mmana+=it.mana;h.mana+=it.mana;}
}
function giveItem(h,id){
for(let i=0;i<6;i++)if(h.inv[i]===null){h.inv[i]=id;equipItem(h,id);return true;}
return false;
}
function unequipItem(h,id){
const it=ITEMS[id];
if(it.atk)h.atk-=it.atk;
if(it.def)h.def-=it.def;
if(it.spd)h.spd-=it.spd;
if(it.rg)h.rg=(h.rg||0)-it.rg;
if(it.hp){h.mhp-=it.hp;h.hp=Math.max(1,Math.min(h.hp,h.mhp));}
if(it.mana){h.mmana-=it.mana;h.mana=Math.min(h.mana,h.mmana);}
}
function homeHall(team){
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===team&&b.k==='hall'&&b.done&&b.hp>0)return b;}
return null;
}
function holdItem(h,i){
const id=h.inv[i];
if(id===null||id===undefined)return;
G.iheld={h:h,i:i};G.cmdMode='item';G.build=null;
say(ITEMS[id].n+': 버릴 땅, 건넬 대장, 팔 매점(반값)을 선택하세요');
}
function placeItem(wx,wy){
const q=G.iheld;G.iheld=null;
if(!q||!alive(q.h)||q.h.inv[q.i]===null)return;
const h=q.h,tg=pick(wx,wy),sr=G.shop.r+16;
const job={t:'drop',i:q.i,id:h.inv[q.i],x:clamp(wx,30,WW-30),y:clamp(wy,40,WH-30),to:null};
if(d2(wx,wy,G.shop.x,G.shop.y-20)<sr*sr){job.t='sell';job.x=G.shop.x;job.y=G.shop.y;}
else if(tg&&tg.isU&&tg!==h&&tg.team===h.team&&tg.k==='hero'){job.t='give';job.to=tg;}
h.job=job;h.ord='item';h.tgt=null;h.oq=null;h.pat=null;h.fol=null;h.stuck=0;
mark(job.x,job.y);sfx('move');
}
function doItem(u,dt){
const j=u.job;
if(!j||u.inv[j.i]!==j.id||(j.t==='give'&&!alive(j.to))){u.ord='idle';u.job=null;return;}
if(j.t==='give'){j.x=j.to.x;j.y=j.to.y;}
const reach=j.t==='sell'?170:(j.t==='give'?70:50);
if(d2(u.x,u.y,j.x,j.y)>reach*reach){
stepTo(u,j.x,j.y,dt,reach-10);
if(u.stuck>3){u.ord='idle';u.job=null;u.stuck=0;}
return;
}
const it=ITEMS[j.id];
u.ord='idle';u.job=null;u.stuck=0;
if(j.t==='give'&&j.to.inv.indexOf(null)<0){if(u.team===meT){say('받는 대장의 인벤토리가 가득 찼습니다');sfx('err');}return;}
u.inv[j.i]=null;unequipItem(u,j.id);
if(j.t==='give')giveItem(j.to,j.id);
else if(j.t==='sell'){const v=(it.c/2)|0;G.res[u.team].g+=v;addText(u.x,u.y-44,'+'+v,'#ffd24a');}
else G.items.push({x:u.x+u.face*24,y:u.y+6,id:j.id,skip:u.id});
sfx('click');
}
function startPortal(h){
if(!homeHall(h.team)){if(h.team===0){say('돌아갈 교실이 없습니다');sfx('err');}return false;}
if(h.ord==='portal')return false;
h.ord='portal';h.ptm=3;h.tgt=null;h.oq=null;h.pat=null;h.fol=null;
G.fx.push({k:'pillar',x:h.x,y:h.y,t:0,d:3,c:'110,190,255'});
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:1.2,c:'110,190,255',rad:320});
return true;
}
function doPortal(u,dt){
u.ptm-=dt;
if(u.ptm>0)return;
u.ord='idle';
const b=homeHall(u.team),id=u.inv[u.pslot];
if(!b||id===null||id===undefined||ITEMS[id].use!=='portal')return;
u.inv[u.pslot]=null;
const ox=u.x,oy=u.y;
let n=0;
for(let i=0;i<G.units.length;i++){
const e=G.units[i];
if(e.team!==u.team||e.hp<=0||e.hidden||d2(ox,oy,e.x,e.y)>320*320)continue;
e.x=clamp(b.x+(n%8-3.5)*30,30,WW-30);e.y=clamp(b.y+b.r+34+((n/8)|0)*28,40,WH-30);n++;
e.ord='idle';e.tgt=null;e.pat=null;e.oq=null;e.fol=null;e.stuck=0;e.hx=undefined;
}
G.fx.push({k:'pillar',x:b.x,y:b.y+b.r+40,t:0,d:1.2,c:'110,190,255'});
if(u.team===meT){sfx('lvl');if(G.sel.indexOf(u)>=0)camTo(b.x,b.y);}
}
function useItem(h,slot){
if(vsNet&&!vsCtx){vsPush({f:'ui',h:h.id,i:slot});return;}
const id=h.inv[slot];
if(id===null||id===undefined)return;
const it=ITEMS[id];
if(!it.use)return;
if(h.stun>0){if(h.team===0){say('기절 상태입니다');sfx('err');}return;}
if(it.use==='portal'){if(!startPortal(h))return;h.pslot=slot;sfx('beam');return;}
if(it.use==='heal'){h.hp=Math.min(h.mhp,h.hp+it.v);addText(h.x,h.y-44,'+'+it.v,'#7dff8a');}
else if(it.use==='haste'){h.buff=10;addText(h.x,h.y-44,'가속!','#ff9ad0');G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.6,c:'255,140,200',rad:80});}
else if(it.use==='mana'){h.mana=Math.min(h.mmana,h.mana+it.v);addText(h.x,h.y-44,'+'+it.v,'#7dc8ff');}
else{
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==h.team&&e.hp>0&&d2(e.x,e.y,h.x,h.y)<200*200)hurt(e,it.v,h,'magic');}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.7,c:'255,170,70',rad:200});
}
h.inv[slot]=null;
sfx('click');
}
function dropItem(x,y){
const w=[0,0,1,1,2,3,4,5,6,7,8,9,10,11];
G.items.push({x:x,y:y,id:w[(simR()*w.length)|0]});
}
function nearShop(h){
return h&&h.hp>0&&d2(h.x,h.y,G.shop.x,G.shop.y)<230*230;
}
function buyItem(id){
if(vsNet&&!vsCtx){vsPush({f:'bi',i:id});return;}
const h=curHero(),it=ITEMS[id];
if(!nearShop(h)){say('대장이 매점 가까이 있어야 합니다');sfx('err');return;}
if(G.res[0].g<it.c){say('동전이 부족합니다');sfx('err');return;}
if(!giveItem(h,id)){say('인벤토리가 가득 찼습니다');sfx('err');return;}
G.res[0].g-=it.c;
sfx('train');
}
