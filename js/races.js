const RACES=[
{n:'1반 모범생',h:'김일등',col:'#3a8aff',fam:0,tag:'균형',perk:'선도부와 과학부가 버티는 반. 주번이 직접 나와 짓고, 여럿이 붙으면 빨라짐. [벼락치기] 체력 40% 이하인 친구는 받는 피해 20% 감소'},
{n:'2반 운동부',h:'주장 강철',col:'#ff4a3a',fam:1,tag:'강습',perk:'뜀틀 돌격대와 축구공 대포. 체력과 공격력이 높음. 볼보이가 건물 안에서 안전하게 짓지만 건물은 약함. [승부욕] 상대를 보내면 체력 15% 회복'},
{n:'3반 잠꾸러기',h:'꿀잠 반장',col:'#b07cff',fam:1,tag:'물량',perk:'싸고 빠른 몽유병 떼와 이불 덩어리. 일꾼이 잠들며 건물이 생기고, 이불을 깐 땅에만 지음. [하품 전염] 몽유병 학생이 쓰러지면 주변 상대에게 피해'},
{n:'4반 중2병',h:'흑염룡 반장',col:'#4ddb7a',fam:0,tag:'기동',perk:'택배 상자 기사와 종이 용. 건물에 낙서장이를 쓰고, 책상을 없애지 않고 모음. [잔상 회피] 물리 공격 15% 회피'}
];
const RN=[
{worker:'주번',foot:'선도부원',archer:'새총 문제아',knight:'의자 기마병',hero:'김일등',hall:'1반 교실',rax:'선도부실',farm:'1반 돗자리',altar:'방송실',tavern:'상담실',hv:['김일등','철벽 부반장','전교 1등'],tower:'감시 초소',keep:'1반 본관',castle:'1반 대강당',merc:'복학생 형',mage:'과학부원',s:{mage:'과학부',foot:'선도부',archer:'새총',knight:'의자 기마',priest:'보건위원',siege:'책 투석기',flyer:'종이비행기'},priest:'보건위원',siege:'책 투석기',flyer:'종이비행기'},
{worker:'볼보이',foot:'태권도부원',archer:'야구부 투수',knight:'뜀틀 돌격대',hero:'주장 강철',hall:'2반 체육관',rax:'체육창고',farm:'2반 돗자리',altar:'호루라기 단상',tavern:'탈의실',hv:['주장 강철','골키퍼 철손','체육쌤'],tower:'심판석',keep:'2반 대체육관',castle:'2반 올림픽관',merc:'복학생 형',mage:'줄넘기 도사',s:{mage:'줄넘기',foot:'태권도부',archer:'투수',knight:'뜀틀',priest:'주전자',siege:'축구공 대포',flyer:'셔틀콕'},priest:'주전자 당번',siege:'축구공 대포',flyer:'인간 셔틀콕'},
{worker:'지각생',foot:'몽유병 학생',archer:'알람 투척수',knight:'이불 덩어리',hero:'꿀잠 반장',hall:'3반 침대',rax:'이불 동굴',farm:'3반 돗자리',altar:'기상나팔',tavern:'수면실',hv:['꿀잠 반장','안대 대장','밤샘 여왕'],tower:'불침번 초소',keep:'3반 퀸 침대',castle:'3반 킹 침대',merc:'복학생 형',mage:'자장가 술사',s:{mage:'자장가',foot:'몽유병',archer:'알람',knight:'이불',priest:'곰인형',siege:'베개 대포',flyer:'구름 이불'},priest:'곰인형 요정',siege:'베개 대포',flyer:'구름 이불'},
{worker:'낙서장이',foot:'택배 상자 기사',archer:'물총 암살자',knight:'종이말 기사',hero:'흑염룡 반장',hall:'4반 상자성',rax:'비밀 결사대',farm:'4반 돗자리',altar:'소환진',tavern:'만화방',hv:['흑염룡 반장','상자 성기사','봉인된 마녀'],tower:'결계탑',keep:'4반 큰 상자성',castle:'4반 마왕성',merc:'복학생 형',mage:'마법소녀',s:{mage:'마법소녀',foot:'상자 기사',archer:'물총',knight:'종이말',priest:'붕대 치유사',siege:'지우개 대포',flyer:'종이 용'},priest:'붕대 치유사',siege:'지우개 대포',flyer:'종이 용'}
];
const RNC={creep:'1학년 꼬맹이',ogre:'교감 선생님'};
function ov(b,o){const r={};for(const k in b)r[k]=b[k];for(const k in o)r[k]=o[k];return r;}
const UDR=[{foot:ov(UD.foot,{hp:182,atk:16}),archer:ov(UD.archer,{hp:116,atk:16}),knight:ov(UD.knight,{hp:370,atk:27})},
{worker:ov(UD.worker,{cost:[55,0]}),foot:ov(UD.foot,{hp:178,atk:16,spd:106}),archer:ov(UD.archer,{hp:120,atk:16,rng:170,cost:[90,40]}),knight:ov(UD.knight,{hp:370,atk:26,def:3,spd:135,cost:[230,60],r:14}),hero:ov(UD.hero,{hp:480,atk:27,def:4,spd:118,mana:110}),creep:UD.creep,ogre:UD.ogre},
{worker:ov(UD.worker,{hp:40,cost:[55,0]}),foot:ov(UD.foot,{hp:108,atk:12,def:0,spd:114,cost:[80,14],time:10,food:1,r:10}),archer:ov(UD.archer,{hp:100,atk:17,rng:175,cost:[85,45]}),knight:ov(UD.knight,{hp:560,atk:32,def:3,spd:82,cost:[260,60],food:5,time:30,r:17}),hero:ov(UD.hero,{hp:380,atk:22,def:2,spd:120,mana:160}),creep:UD.creep,ogre:UD.ogre},
{worker:ov(UD.worker,{hp:32,spd:112,cost:[50,0],r:8}),foot:ov(UD.foot,{hp:345,atk:18,def:5,spd:90,cost:[92,44],food:3,time:16,r:14}),archer:ov(UD.archer,{hp:122,atk:17,rng:215,cost:[84,36]}),knight:ov(UD.knight,{hp:360,atk:26,spd:155,cost:[208,60],r:13}),hero:ov(UD.hero,{hp:380,atk:27,def:2,spd:132,rng:160,cd:1.0,mana:130}),creep:UD.creep,ogre:UD.ogre}
];
UD.hero.mana=120;
const BDR=[
{hall:ov(BD.hall,{hp:1200,def:5}),rax:ov(BD.rax,{hp:700}),farm:ov(BD.farm,{hp:380}),altar:BD.altar,tavern:BD.tavern,tower:BD.tower},
{hall:ov(BD.hall,{hp:1100}),rax:ov(BD.rax,{hp:650}),farm:ov(BD.farm,{cost:[75,40],hp:330}),altar:BD.altar,tavern:BD.tavern,tower:BD.tower},
{hall:ov(BD.hall,{hp:1100}),rax:ov(BD.rax,{cost:[140,70],hp:600}),farm:ov(BD.farm,{cost:[70,30],hp:300}),altar:ov(BD.altar,{cost:[170,50]}),tavern:BD.tavern,tower:ov(BD.tower,{hp:480})},
{hall:ov(BD.hall,{hp:1250,def:6}),rax:ov(BD.rax,{cost:[160,80],hp:650}),farm:ov(BD.farm,{cost:[80,30]}),altar:BD.altar,tavern:BD.tavern,tower:ov(BD.tower,{cost:[110,60],hp:480})}
];
function ud(team,k){const r=G.race[team];return r===undefined?UD[k]:(UDR[r][k]||UD[k]);}
const HA=[[22,15,18,0],[26,14,12,0],[18,12,25,2],[16,26,15,1]];
const HAN=['힘','민첩','지능'];
function applyLv(h){
const p=h.pa;
h.str+=p===0?3:2;h.agi+=p===1?3:1;h.int+=p===2?3:1.5;
h.mhp+=Math.round((p===0?3:2)*20);h.mmana+=Math.round((p===2?3:1.5)*16);h.atk+=3;h.def+=0.25;
}
function bd(team,k){const r=G.race[team];return BDR[r===undefined?0:r][k];}
function rn(team,k){const r=G.race[team];return r===undefined?RNC[k]:RN[r][k];}
function fam(team){const r=G.race[team];return r===undefined?1:RACES[r].fam;}
