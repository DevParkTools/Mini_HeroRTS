function worldClick(wx,wy,shift,ctrl){
if(vsNet&&!vsCtx&&vsClick(wx,wy,shift))return;
if(G.cmdMode==='item'){G.cmdMode='';placeItem(wx,wy);return;}
if(G.build&&!myUnits().some(function(u){return u.k==='worker';})){G.build=null;G.bpend=null;G.cmdMode='';}
if(G.build){
const us=myUnits().filter(function(u){return u.k==='worker';});
if(ms.touch){
const sp=snapPos(G.build,wx,wy),bh=bHalf(G.build);
const bp=G.bpend;
if(!bp||Math.abs(wx-bp.x)>bh+14||Math.abs(wy-bp.y)>bh+14){G.bpend={x:sp.x,y:sp.y};return;}
}
if(us.length&&placeBuild(G.build,wx,wy,us,shiftOn())){if(!(shift||shiftOn()))G.build=null;G.bpend=null;G.cmdMode='';}
return;
}
const us=myUnits();
if(G.cmdMode==='q'||G.cmdMode==='r'){
const h=curHero();
const er=canCast(h,G.cmdMode);
if(er){say(er);sfx('err');}
else{h.ord='cast';h.pend=G.cmdMode;h.oq=null;h.tx=wx;h.ty=wy;h.tgt=null;mark(wx,wy);}
G.cmdMode='';
return;
}
if(G.cmdMode==='ground'){
if(us.length){
for(let i=0;i<us.length;i++){const q=us[i];if(q.k!=='siege')continue;q.ord='ground';q.gx=wx;q.gy=wy;q.tgt=null;q.oq=null;q.pat=null;q.fol=null;q.stuck=0;}
mark(wx,wy,true);sfx('move');
}
G.cmdMode='';
return;
}
if(G.cmdMode==='patrol'){
if(us.length){
for(let i=0;i<us.length;i++){
const q=us[i];
if(q.k==='worker')continue;
if(shiftOn()){
if(q.pat){q.pat.splice(q.pat.length-2,0,wx,wy);continue;}
if(q.ord!=='idle'||(q.oq&&q.oq.length)){(q.oq||(q.oq=[])).push({k:'patrol',x:wx,y:wy});continue;}
}
const ox=q.x,oy=q.y;orderUnits([q],wx,wy,'amove');q.pat=[ox,oy];
}
mark(wx,wy);sfx('move');}
G.cmdMode='';
return;
}
if(G.cmdMode==='amove'||G.cmdMode==='move'){
const tg=pick(wx,wy);
if(us.length&&G.cmdMode==='amove'&&tg&&tg.team===0&&(tg.isU||tg.isB)){
for(let i=0;i<us.length;i++){const q=us[i];if(q===tg)continue;q.ord='attack';q.tgt=tg;q.am=false;q.oq=null;q.pat=null;q.fol=null;q.stuck=0;q.hx=undefined;}
mark(tg.x,tg.y,true);sfx('move');G.cmdMode='';return;
}
if(us.length&&tg&&tg.team!==undefined&&(G.cmdMode==='move'?tg.isU||tg.isB:tg.team!==0)){rightCommand(wx,wy);G.cmdMode='';return;}
if(us.length){if(shiftOn())queueOrder(us,G.cmdMode,wx,wy,null);else orderUnits(us,wx,wy,G.cmdMode);mark(wx,wy,G.cmdMode==='amove');sfx('move');}
G.cmdMode='';
return;
}
const e=ms.touch?pickCycle(wx,wy):pick(wx,wy);
const now=performance.now();
const rb=G.sel.length===1&&G.sel[0].isB&&G.sel[0].team===0&&G.sel[0].done&&G.sel[0].k!=='farm'?G.sel[0]:null;
if(ms.touch&&rb&&us.length===0&&(!e||(e.team===undefined&&(e.isM||e.alive)))){rightCommand(wx,wy);return;}
if(ms.touch&&e&&e.isB&&e.team===0&&(!e.done||e.hp<e.mhp)&&us.some(function(q){return q.k==='worker';})){rightCommand(wx,wy);return;}
if(ms.touch&&!e){
if(us.length)rightCommand(wx,wy);
return;
}
if(ms.touch&&e&&e.team!==0&&us.length){rightCommand(wx,wy);return;}
if(e){
const dbl=now-lastClickT<350&&lastClickE===e;
if(e.team===0&&(ctrl||dbl))selectKinds(e);
else if(shift&&e.isU&&e.team===0){const i=G.sel.indexOf(e);if(i>=0)G.sel.splice(i,1);else if(G.sel.length&&G.sel[0].isU&&G.sel[0].team===0)G.sel.push(e);else G.sel=[e];}
else{G.sel=[e];G.inspT=0;}
selSync();
lastClickT=now;lastClickE=e;
sfx('click');if(e.isU&&e.team===0)ack(e,false);
}
G.cmdMode='';
}

function runCmd(id){
if(vsNet&&!vsCtx&&vsOrder(id))return;
selSync();
const s=selInfo();
sfx('click');
switch(id){
case 'q':case 'r':{const er=canCast(s.hero,id);if(er){say(er);sfx('err');}else{G.cmdMode=id;say(sk(0,id==='q'?0:3,s.hero.ht).f+': 지정할 위치를 선택하세요');}break;}
case 'w':{const er=canCast(s.hero,'w');if(er){say(er);sfx('err');}else castW(s.hero);break;}
case 'e':{const er=canCast(s.hero,'e');if(er){say(er);sfx('err');}else castE(s.hero);break;}
case 'learn':G.cmdMode='learn';break;
case 'lq':case 'lw':case 'le':case 'lr':{if(!s.hero)break;const er=learnSkill(s.hero,'qwer'.indexOf(id[1]));if(er){say(er);sfx('err');}else{sfx('lvl');say(sk(0,'qwer'.indexOf(id[1]),s.hero.ht).f+' 습득');}if(s.hero.pts<=0)G.cmdMode='';break;}
case 'atk':G.cmdMode='amove';G.build=null;say('공격 이동할 위치를 선택하세요');break;
case 'ground':G.cmdMode='ground';G.build=null;say('발사할 위치를 선택하세요');break;
case 'move':G.cmdMode='move';G.build=null;say('이동할 위치를 선택하세요');break;
case 'stance':{let v=-1;const us=myUnits();for(let i=0;i<us.length;i++){if(us[i].k==='worker')continue;if(v<0)v=us[i].stance?0:1;us[i].stance=v;}say(v===1?'방어적 태세: 가까운 적만 공격하고 제자리로 돌아옵니다':'공격적 태세: 멀리 있는 적도 추격합니다');break;}
case 'auto':{let v=-1;const us=myUnits(),ak=actSel()&&actSel().k==='mage'?'mage':'priest';for(let i=0;i<us.length;i++){if(us[i].k!==ak)continue;if(v<0)v=us[i].noAuto?0:1;us[i].noAuto=!!v;}say(v?'자동 시전 꺼짐':'자동 시전 켜짐');break;}
case 'dispel':{const us=myUnits();let er='보건 담당이 없습니다';for(let i=0;i<us.length;i++){if(us[i].k!=='priest')continue;er=dispel(us[i]);if(!er)break;}if(er){say(er);sfx('err');}break;}
case 'hold':{const us=myUnits();for(let i=0;i<us.length;i++){us[i].ord='hold';us[i].tgt=null;us[i].pat=null;us[i].oq=null;us[i].fol=null;}G.cmdMode='';say('위치 사수');break;}
case 'pat':G.cmdMode='patrol';G.build=null;say('순찰할 위치를 선택하세요');break;
case 'tech':G.cmdMode='tech';break;
case 'sf':case 'sa':case 'sk':case 'sc':{const er=research(s.bld,id);if(er){say(er);sfx('err');}else{sfx('build');G.cmdMode='';}break;}
case 'rw':case 'ra':{const er=research(s.bld,id==='rw'?'w':'a');if(er){say(er);sfx('err');}else sfx('build');break;}
case 'stop':{const us=myUnits();for(let i=0;i<us.length;i++){us[i].ord='idle';us[i].tgt=null;us[i].pat=null;us[i].oq=null;us[i].fol=null;}G.cmdMode='';G.build=null;break;}
case 'build':G.cmdMode='build';break;
case 'bcancel':G.cmdMode='';G.build=null;break;
case 'bfarm':G.build='farm';G.cmdMode='build';say('건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
case 'btavern':G.build='tavern';G.cmdMode='build';say('건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
case 'baltar':G.build='altar';G.cmdMode='build';say('건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
case 'brax':G.build='rax';G.cmdMode='build';say('건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
case 'tw':case 'tf':case 'th':case 'th1':case 'th2':case 'ta':case 'tk':case 'tp':case 'tg':case 'ts':case 'tm':{
const b=s.bld;
if(b){const er=enqueue(b,{tw:'worker',tf:'foot',th:'hero',th1:'hero',th2:'hero',ta:'archer',tk:'knight',tp:'priest',tm:'mage',ts:'siege',tg:'flyer'}[id],id==='th1'?1:id==='th2'?2:0);if(er){say(er);sfx('err');}}
break;}
case 'tup':{const er=upgradeHall(s.bld);if(er){say(er);sfx('err');}else sfx('build');break;}
case 'bhall':G.build='hall';G.cmdMode='build';say('자판기 근처에 건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
case 'ccancel':{const b=s.bld;if(b&&!b.done){cancelBld(b);say('건설을 취소했습니다 (75% 환급)');}break;}
case 'btower':G.build='tower';G.cmdMode='build';say('건설할 위치를 선택하세요 (우클릭/Esc 취소)');break;
}
}
