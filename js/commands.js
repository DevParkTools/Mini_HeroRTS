function selInfo(){
let workers=0,units=0,foe=null;
const a=actSel(),own=!!a&&a.team===0;
for(let i=0;i<G.sel.length;i++){
const e=G.sel[i];
if(e.isU&&e.team===0){units++;if(e.k==='worker')workers++;}
else if(!(e.isB&&e.team===0))foe=e;
}
return {act:a,hero:own&&a.isU&&a.k==='hero'?a:null,workers:own&&a.k==='worker'&&a.isU?workers:0,units:units,bld:own&&a.isB?a:null,foe:foe};
}
const SLOT={move:0,stop:1,hold:2,atk:3,pat:4,build:5,learn:6,stance:7,auto:8,dispel:9,ground:8,tm:6,tech:7,sf:0,sa:1,sk:2,sc:3,q:8,w:9,e:10,r:11,lq:8,lw:9,le:10,lr:11,bfarm:0,brax:1,baltar:2,bhall:3,btower:4,btavern:5,ccancel:11,tw:0,tup:1,tf:0,ta:1,tk:2,tp:3,tg:4,ts:5,rw:8,ra:9,th:0,th1:1,th2:2};
function cmdSlot(c){return c.id==='bcancel'?(cmds.learnMenu?7:11):SLOT[c.id];}
function slotCmp(a,b){return a.slot-b.slot;}

function cmdCost(id){
switch(id){
case 'tf':return ud(0,'foot').cost;case 'ta':return ud(0,'archer').cost;case 'tk':return ud(0,'knight').cost;
case 'tm':return ud(0,'mage').cost;case 'sf':case 'sa':case 'sk':case 'sc':return TECH[id].cost;case 'tw':return ud(0,'worker').cost;case 'tp':return ud(0,'priest').cost;case 'tg':return ud(0,'flyer').cost;case 'ts':return ud(0,'siege').cost;
case 'bfarm':return bd(0,'farm').cost;case 'brax':return bd(0,'rax').cost;case 'baltar':return bd(0,'altar').cost;case 'bhall':return bd(0,'hall').cost;case 'btavern':return bd(0,'tavern').cost;case 'btower':return bd(0,'tower').cost;
case 'tup':{const b=actSel();if(b&&!b.isB)return null;return b&&b.tier<2?UPC[Math.min(b.tier,1)]:null;}
case 'th':case 'th1':case 'th2':{const t=id==='th'?0:+id.slice(2),hd=G.hv[t];if(hd&&hd.dead)return [100+hd.lv*40,0];if(t===0)return G.hfree[0]?null:[135,30];return [135+40*t,30+10*t];}
}
return null;
}
function addCmd(key,id,label,sub,ic,on,cd,tip){
cmds.push({key:key,id:id,label:label,sub:sub,ic:ic,on:on,cd:cd,tip:tip,x:0,y:0});
}

function buildCmds(){
cmds.length=0;
selSync();
const s=selInfo();
cmds.learnMenu=G.cmdMode==='learn';
if(s.units>0&&targeting()&&G.cmdMode!=='build'&&!G.build){
addCmd('Esc','bcancel','취소','',5,true,0,'명령 취소 (Esc 또는 우클릭)');
}else if(G.cmdMode==='build'&&s.workers>0){
const smf=function(k){return consumes(0,k)?' · 일꾼 소모, 자동 건설':(hides(0)?' · 일꾼이 내부에서 건설(안전)':'');};
{const bf=bd(0,'farm'),br=bd(0,'rax'),ba=bd(0,'altar'),bt=bd(0,'tower');
addCmd('Q','bfarm',rn(0,'farm'),cs(bf.cost),10,true,0,rn(0,'farm')+' (동전 '+bf.cost[0]+', 책상 '+bf.cost[1]+') - 인원 한도 +6'+smf('farm'));
addCmd('W','brax',rn(0,'rax'),cs(br.cost),6,true,0,rn(0,'rax')+' (동전 '+br.cost[0]+', 책상 '+br.cost[1]+') - 친구들 훈련'+smf('rax'));
addCmd('E','baltar',rn(0,'altar'),cs(ba.cost),2,true,0,rn(0,'altar')+' (동전 '+ba.cost[0]+', 책상 '+ba.cost[1]+') - 대장 소환'+smf('altar'));
addCmd('T','bhall',rn(0,'hall').split(' ').pop(),cs(bd(0,'hall').cost),11,true,0,rn(0,'hall')+' (동전 '+bd(0,'hall').cost[0]+', 책상 '+bd(0,'hall').cost[1]+') - 다른 자판기 옆에 분점 건설'+smf('hall'));
if(hasBld(0,'altar')){const bv=bd(0,'tavern');addCmd('Y','btavern',rn(0,'tavern'),cs(bv.cost),2,true,0,rn(0,'tavern')+' (동전 '+bv.cost[0]+', 책상 '+bv.cost[1]+') - 대장을 최대 3명까지 둘 수 있음'+smf('tavern'));}
addCmd('R','btower',rn(0,'tower'),cs(bt.cost),9,hasBld(0,'rax'),0,rn(0,'tower')+' (동전 '+bt.cost[0]+', 책상 '+bt.cost[1]+') - 훈련소 필요, 자동 공격'+smf('tower'));}
addCmd('Esc','bcancel','취소','',5,true,0,'건설 메뉴 닫기');
}else if(s.units>0&&s.act&&s.act.isU){
const h=s.hero;
if(h){
if(h.pts>0&&G.cmdMode!=='learn')addCmd('O','learn','스킬 습득','P '+h.pts,0,true,0,'스킬 포인트 사용 (O)');
const ks=['Q','W','E','R'],ids=['q','w','e','r'],ics=[0,1,2,3];
if(G.cmdMode==='learn'){
for(let i=0;i<4;i++){const er=canLearn(h,i);addCmd(ks[i],'l'+ids[i],sk(0,i,h.ht).n,'Lv'+(i===3?1:h.sk[i]+1),ics[i],er==='',0,'배우기 - '+sk(0,i,h.ht).f+': '+sk(0,i,h.ht).t+(er?' ['+er+']':''));}
addCmd('Esc','bcancel','취소','',5,true,0,'닫기');
s.learn=true;
}else{
for(let i=0;i<4;i++){
const L=h.sk[i],lrn=canLearn(h,i)==='';
if(i===3&&!L&&!lrn)continue;
const cdv=[h.cq,h.cw,h.ce,h.cr][i],cdm=sk(0,i,h.ht).cd;
addCmd(ks[i],ids[i],sk(0,i,h.ht).n,L?'집중력'+sk(0,i,h.ht).mana[L]:'미습득',ics[i],L>0&&cdv<=0&&h.mana>=sk(0,i,h.ht).mana[L],L?Math.max(0,cdv/cdm):0,sk(0,i,h.ht).f+' Lv'+L+': '+sk(0,i,h.ht).t);
if(h.ht)cmds[cmds.length-1].ico=ids[i]+h.ht;
const lc=cmds[cmds.length-1];lc.lp=lrn?i:-1;lc.lv=L;lc.lm=i===3?1:3;
}
}
}
if(!s.learn){
addCmd('A','atk','공격','',6,true,0,'공격 이동: 지정한 곳으로 가며 적을 공격');
addCmd('M','move','이동','',4,true,0,'이동 (우클릭으로도 가능)');
addCmd('S','stop','정지','',5,true,0,'현재 명령 중지');
if(s.units>0){addCmd('H','hold','사수','',5,true,0,'제자리에서 사거리 안의 적만 공격 (H)');addCmd('P','pat','순찰','',6,true,0,'두 지점을 오가며 적을 발견하면 공격 (P)');
let fu=null,pr=null;
for(let i=0;i<G.sel.length;i++){const q=G.sel[i];if(!q.isU||q.team!==0)continue;if(q.k!=='worker'&&!fu)fu=q;if(q.k==='priest'&&!pr)pr=q;}
if(fu&&s.act.k!=='worker')addCmd('D','stance',fu.stance?'방어적':'공격적',' ',5,true,0,'태세 변경 (D): 공격적=멀리 있는 적도 추격, 방어적=가까운 적만 공격하고 제자리로 복귀');
if(s.act.k==='mage'){
const mg=s.act,desc=['적 무리를 둔화','주변 우리 반 흥분','조는 친구로 몽유병 학생 소환','적 하나를 붕대로 묶기'][G.race[0]];
addCmd('N','auto','자동시전',mg.noAuto?'꺼짐':'켜짐',5,true,0,'자동 시전 (N): '+desc+' (집중력 45)');
}
if(pr&&s.act.k==='priest'){
addCmd('N','auto','자동시전',pr.noAuto?'꺼짐':'켜짐',5,true,0,'보건 담당 자동 시전 (N): 자동 치유와 적 대장 침묵을 켜고 끕니다');
addCmd('J','dispel','정화','집중력25',5,!(pr.dcd>0)&&pr.mana>=25,pr.dcd>0?pr.dcd/15:0,'정화 (J): 주변 우리 반의 기절·둔화·침묵을 해제하고 적의 보호막·강화를 지웁니다');
}
}
if(s.act.k==='siege'){addCmd('G','ground','지면 공격','',6,true,0,'지정한 땅을 계속 발사 (G)');cmds[cmds.length-1].ico='atk';}
if(s.workers>0)addCmd('B','build','건설','',7,true,0,'건물 짓기');
}
}else if(s.bld&&s.bld.team===0&&!s.bld.done){
addCmd('Esc','ccancel','취소','',5,true,0,'건설 취소 (비용 75% 환급)');
}else if(s.bld&&s.bld.team===0&&s.bld.done){
const b=s.bld;
if(b.k==='hall'){addCmd('Q','tw',rn(0,'worker').split(' ').pop(),cs(ud(0,'worker').cost),11,true,0,rn(0,'worker')+' 부르기 (동전 '+ud(0,'worker').cost[0]+', 인원 1)');const uc=UPC[Math.min(b.tier,1)];addCmd('W','tup',b.tier>=2?'최대':(b.tier?'대승급':'승급'),b.tier>=2?'완료':(b.upT>0?((b.upT)|0)+'초':uc[0]+'/'+uc[1]),11,b.tier<2&&!(b.upT>0),0,'교실 업그레이드 (동전 '+uc[0]+', 책상 '+uc[1]+', '+uc[2]+'초) - 체력 +600, 상위 친구들 해금');}
if(b.k==='rax'&&G.cmdMode==='tech'){
const U=upg(0),ks=[['Q','sf','ra'],['W','sa','rw'],['E','sk','tk'],['R','sc','tp']];
for(let i=0;i<4;i++){const id=ks[i][1],t=TECH[id],busy=techBusy(0,id);addCmd(ks[i][0],id,t.n,U[id]?'완료':(busy?'연구 중':cs(t.cost)),6,!U[id]&&!busy&&maxTier(0)>0,0,t.n+': '+t.d+' (동전 '+t.cost[0]+', 책상 '+t.cost[1]+', 확장 교실 필요)');cmds[cmds.length-1].ico=ks[i][2];}
addCmd('Esc','bcancel','취소','',5,true,0,'닫기');
}else{
if(b.k==='rax'){
const ks=[['Q','tf','foot',8],['W','ta','archer',8],['E','tk','knight',8]];
for(let i=0;i<3;i++){const d=ud(0,ks[i][2]);addCmd(ks[i][0],ks[i][1],RN[G.race[0]].s[ks[i][2]],cs(d.cost),ks[i][3],ks[i][2]!=='knight'||maxTier(0)>0,0,rn(0,ks[i][2])+' 부르기 (동전 '+d.cost[0]+', 책상 '+d.cost[1]+', 인원 '+d.food+')'+(ks[i][2]==='knight'?' - 업그레이드 필요':''));}
}
if(b.k==='rax'){
const U=upg(0),mt=maxTier(0);
const lw=U.w,la=U.a;
addCmd('R','rw',b.rs&&b.rs.k==='w'?((b.rs.time-b.rs.t)|0)+'초':'도구',lw>=3?'MAX':'L'+lw+' '+UPG_C[lw][0],6,lw<3&&!b.rs&&mt>=lw,0,'도구 강화: 공격력 +15% (Lv'+(lw+1)+'은 교실 승급 '+lw+'단계 필요)');
addCmd('T','ra',b.rs&&b.rs.k==='a'?((b.rs.time-b.rs.t)|0)+'초':'방어',la>=3?'MAX':'L'+la+' '+UPG_C[la][0],2,la<3&&!b.rs&&mt>=la,0,'체육복 강화: 방어력 +1 (Lv'+(la+1)+'은 교실 승급 '+la+'단계 필요)');
}
if(b.k==='rax'){
const hb=maxTier(0),mt2=hb;
const pd=ud(0,'priest'),sd=ud(0,'siege'),fd=ud(0,'flyer');
addCmd('D','tp',RN[G.race[0]].s.priest,cs(pd.cost),9,hb>0,0,rn(0,'priest')+' 부르기 (동전 '+pd.cost[0]+', 책상 '+pd.cost[1]+', 인원 '+pd.food+') - 부상 우리 반 자동 치유, 확장 교실 필요');
addCmd('U','tg',RN[G.race[0]].s.flyer,cs(fd.cost),9,hb>0,0,rn(0,'flyer')+' 부르기 (동전 '+fd.cost[0]+', 책상 '+fd.cost[1]+', 인원 '+fd.food+') - 공중 유닛: 근접 유닛과 대포는 공격 불가, 확장 교실 필요');
addCmd('Y','ts',RN[G.race[0]].s.siege,cs(sd.cost),6,mt2>=2,0,rn(0,'siege')+' 부르기 (동전 '+sd.cost[0]+', 책상 '+sd.cost[1]+', 인원 '+sd.food+') - 건물에 강한 장거리 대포, 최종 확장 필요');
}
if(b.k==='rax'){
const md=ud(0,'mage');
addCmd('F','tm',RN[G.race[0]].s.mage,cs(md.cost),9,maxTier(0)>0,0,rn(0,'mage')+' 부르기 (동전 '+md.cost[0]+', 책상 '+md.cost[1]+', 인원 '+md.food+') - 마법 병종, 확장 교실 필요');
addCmd('V','tech',b.rs&&TECH[b.rs.k]?((b.rs.time-b.rs.t)|0)+'초':'병종 연구','',7,true,0,'병종별 기술 연구 (V)');
cmds[cmds.length-1].ico='build';
}
}
if(b.k==='altar'){
const cap=heroCap(0),ks=['Q','W','E'];
for(let t=0;t<3;t++){
const hd=G.hv[t],dd=hd&&hd.dead,nm=heroName(0,t).split(' ').pop();
const lock=t>0&&cap<2;
const rc=dd?100+hd.lv*40:(t===0&&G.hfree[0]?0:135+40*t);
addCmd(ks[t],t===0?'th':'th'+t,dd?'재등장':nm,dd?rc+'':(t===0&&G.hfree[0]?'무료':(135+40*t)+'/'+(30+10*t)),0,!lock,0,(dd?'대장 재등장: ':'대장 소환: ')+heroName(0,t)+' (동전 '+rc+(dd?', '+(20+hd.lv*5)+'초) - 레벨·스킬 유지':')')+['',' - 방어형: 체력·방어 강화',' - 술사형: 집중력·스킬 회전 강화'][t]+(lock?' [상담실 필요]':''));
}
}
}
for(let i=0;i<cmds.length;i++){const c=cmds[i];c.slot=cmdSlot(c);c.x=946+(c.slot%4)*81;c.y=553+((c.slot/4)|0)*53;const k=cmdCost(c.id);c.poor=!!(c.on&&k&&(G.res[0].g<k[0]||G.res[0].w<k[1]));}
cmds.sort(slotCmp);
}

function cmdAt(x,y){
if(TALL)return null;
for(let i=0;i<cmds.length;i++){const c=cmds[i];if(x>=c.x&&x<c.x+78&&y>=c.y&&y<c.y+50)return c;}
return null;
}
