const TUT=[
{t:'우리 교실을 클릭(탭)해서 선택하세요',ok:function(){return G.sel.length===1&&G.sel[0].isB&&G.sel[0].k==='hall'&&G.sel[0].team===0;}},
{t:'일꾼을 드래그로 선택하고 자판기를 우클릭해서 동전을 뽑게 하세요 (자동 채취는 꺼져 있습니다)',tt:'일꾼을 탭해 선택한 뒤 자판기를 탭해서 동전을 뽑게 하세요 (자동 채취는 꺼져 있습니다)',ok:function(){for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===0&&u.k==='worker'&&u.hp>0&&u.ord==='gather')return true;}return false;}},
{t:'명령 패널의 일꾼 버튼으로 일꾼을 6명까지 늘리세요',ok:function(){let n=0;for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===0&&u.k==='worker')n++;}for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===0)for(let j=0;j<b.q.length;j++)if(b.q[j].k==='worker')n++;}return n>=6;}},
{t:'일꾼을 선택해 건설 버튼으로 돗자리를 지으세요 (인원 한도 증가)',ok:function(){return hasBldAny('farm');}},
{t:'훈련소를 지으세요 (친구들을 부르는 건물)',ok:function(){return hasBldAny('rax');}},
{t:'방송실을 지으세요 (대장 소환)',ok:function(){return hasBldAny('altar');}},
{t:'방송실을 선택해 대장을 소환하세요',ok:function(){if(heroOf(0))return true;for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===0)for(let j=0;j<b.q.length;j++)if(b.q[j].k==='hero')return true;}return false;}},
{t:'훈련소에서 친구들을 3명 이상 훈련하세요',ok:function(){let n=0;for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===0&&u.k!=='worker'&&u.k!=='hero')n++;}return n>=3;}},
{t:'친구들을 모아 공격 이동(A+클릭 / 공격 버튼)으로 오른쪽 위 상대 교실을 공격하세요. 상대 건물을 모두 부수면 승리!',tt:'친구들을 모아 공격 버튼을 누르고 오른쪽 위 상대 교실을 탭하세요. 상대 건물을 모두 부수면 승리!',ok:function(){return G.kills>=4;}}
];
function hasBldAny(k){for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===0&&b.k===k)return true;}return false;}
function tutInit(){G.tut=-1;G.tutT=0;G.tutFlash=0;}
function tutUpdate(dt){
G.tut=-1;return;
G.tutT-=dt;
if(G.tutFlash>0)G.tutFlash-=dt;
if(G.tutT>0)return;
G.tutT=0.4;
if(TUT[G.tut].ok()){
G.tut++;G.tutFlash=1.2;sfx('lvl');
if(G.tut>=TUT.length){G.tut=-1;say('튜토리얼 완료! 이제 자유롭게 플레이하세요');try{localStorage.setItem('cf_tut','0');}catch(er){}}
}
}
