const UPC=[[320,210,40],[400,250,55]];
function upgradeHall(b){
if(!b)return '건물이 없습니다';
const r=G.res[b.team];
if(!b.done)return '건설 중입니다';
if(b.upT>0)return '업그레이드 중입니다';
if(b.tier>=2)return '최대 단계입니다';
const c=UPC[b.tier];
if(r.g<c[0]||r.w<c[1])return r.g<c[0]?'동전이 부족합니다':'책상이 부족합니다';
r.g-=c[0];r.w-=c[1];b.upT=c[2];b.upN=b.tier;
return '';
}

function maxTier(team){let m=0;for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===team&&b.k==='hall'&&b.done&&b.hp>0&&b.tier>m)m=b.tier;}return m;}
const UPG_C=[[100,40,30],[160,80,45],[220,120,60]];
const TECH={
sf:{n:'방패 훈련',d:'근접 보병 방어력 +3',cost:[140,90],time:30,who:function(u){return u.k==='foot';},fx:function(u){u.def+=3;}},
sa:{n:'장거리 사격',d:'원거리 보병 사거리 +40',cost:[150,100],time:30,who:function(u){return u.k==='archer';},fx:function(u){u.rng+=40;}},
sk:{n:'중장 훈련',d:'돌격 병종 체력 +120',cost:[170,110],time:35,who:function(u){return u.k==='knight';},fx:function(u){u.mhp+=120;u.hp+=120;}},
sc:{n:'마력 수련',d:'보건 담당·마법 병종 집중력 +60',cost:[130,90],time:30,who:function(u){return u.k==='priest'||u.k==='mage';},fx:function(u){u.mmana+=60;u.mana+=60;}}
};
function techBusy(team,k){
for(let i=0;i<G.blds.length;i++){const o=G.blds[i];if(o.team===team&&o.rs&&o.rs.k===k)return true;}
return false;
}
function finishTech(team,k){
const U=upg(team);U[k]=(U[k]||0)+1;
const t=TECH[k];
if(t)for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===team&&u.hp>0&&t.who(u))t.fx(u);}
}
function research(b,k){
if(!b)return '건물이 없습니다';
if(!b.done||b.rs)return b.rs?'연구 중입니다':'건설 중입니다';
const U=upg(b.team),L=U[k]||0;
if(techBusy(b.team,k))return '이미 연구 중입니다';
const tc=TECH[k];
if(tc){
if(L>=1)return '이미 연구했습니다';
if(maxTier(b.team)<1)return '교실 확장이 필요합니다';
const tr=G.res[b.team];
if(tr.g<tc.cost[0]||tr.w<tc.cost[1])return tr.g<tc.cost[0]?'동전이 부족합니다':'책상이 부족합니다';
tr.g-=tc.cost[0];tr.w-=tc.cost[1];b.rs={k:k,t:0,time:tc.time};
return '';
}
if(L>=3)return '최대 단계입니다';
if(maxTier(b.team)<L)return '교실 승급이 필요합니다';
const c=UPG_C[L],r=G.res[b.team];
if(r.g<c[0]||r.w<c[1])return r.g<c[0]?'동전이 부족합니다':'책상이 부족합니다';
r.g-=c[0];r.w-=c[1];b.rs={k:k,t:0,time:c[2]};
return '';
}
