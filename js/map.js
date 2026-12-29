const MS=1.5;
const WW=2000*MS,WH=1300*MS;
const LAKE={x:1000*MS,y:830*MS,rx:150,ry:75};
const MM={x:14,y:575,w:172,h:112,s:172/(2000*MS)};
const PH={x:330*MS,y:930*MS},EH={x:1670*MS,y:370*MS};
const M0={x:PH.x-220,y:PH.y+165},M1={x:EH.x+220,y:EH.y-165};
let terr=null,terrS=1,mmImg=null;
const BLP=['pebble_0','pebble_1','pebble_2'],BLG=['tuft_0','tuft_1','tuft_2'],BLD2=['dry_0','dry_1','dry_2'],BLF=['frost_0','frost_1','frost_2'],BLW=['flower_0','flower_1','flower_2'];
const MAPS=[
{hg:[[640,560,120,70],[1360,880,120,70]],n:'흙먼지 운동장',tile:'흙',lake:[150,75],base:'#dcb67a',bc:['rgba(200,156,96,.35)','rgba(236,204,146,.35)','rgba(244,214,160,.3)','rgba(196,152,92,.3)'],fade:'rgba(220,182,122,0)',s1:'rgba(176,130,76,.4)',s2:'rgba(236,212,160,.5)',fc:['#e8c070','#d98a4a','#f3e2b0','#c46a3a'],w0:'#3fb8b0',w1:'#1a6a78',bank:'#7aa05a',cliff:'#b8844c',top:'#ecca92'},
{hg:[[560,480,130,75],[1440,950,130,75]],n:'인조잔디 구장',tile:'잔디',lake:[95,50],base:'#6cb84c',bc:['rgba(88,164,66,.4)','rgba(130,206,92,.35)','rgba(146,216,104,.3)','rgba(92,170,68,.4)'],fade:'rgba(108,184,76,0)',s1:'rgba(38,86,40,.6)',s2:'rgba(130,200,90,.5)',fc:['#f6eca8','#f4b8d8','#ffffff','#b9c8ff'],w0:'#4f9ad6',w1:'#1f4f8f',bank:'#d8c48c',cliff:'#6a5a3a',top:'#86cc62'},
{hg:[[700,300,120,70],[1300,1060,120,70]],n:'눈 온 운동장',tile:'눈밭',lake:[205,92],base:'#c9d7e4',bc:['rgba(170,190,212,.45)','rgba(232,240,248,.4)','rgba(190,208,226,.35)','rgba(156,178,204,.4)'],fade:'rgba(201,215,228,0)',s1:'rgba(110,134,166,.5)',s2:'rgba(255,255,255,.6)',fc:['#ffffff','#cfe6ff','#e8f2ff','#b8d4f2'],w0:'#8fd0ee',w1:'#3f86b8',bank:'#eef4fa',cliff:'#7a8aa0',top:'#e6eef6'}
];
for(let i=0;i<MAPS.length;i++)for(let j=0;j<MAPS[i].hg.length;j++){MAPS[i].hg[j][0]*=MS;MAPS[i].hg[j][1]*=MS;}
let terrMap=0;
function inHG(x,y){
const a=MAPS[opt.map].hg;
for(let i=0;i<a.length;i++){const p=a[i],dx=(x-p[0])/p[2],dy=(y-p[1])/p[3];if(dx*dx+dy*dy<1)return true;}
return false;
}
function applyMap(m){
const d=MAPS[m]||MAPS[0];
LAKE.rx=d.lake[0];LAKE.ry=d.lake[1];
navDirty=true;
}

const UD={
worker:{hp:45,atk:5,def:0,spd:95,rng:24,cd:1.2,cost:[60,0],food:1,time:9,r:9,sight:220},
foot:{hp:170,atk:15,def:2,spd:108,rng:28,cd:1.0,cost:[100,30],food:2,time:13,r:11,sight:260},
hero:{hp:420,atk:24,def:3,spd:124,rng:32,cd:0.9,cost:[135,30],food:5,time:30,r:13,sight:300},
archer:{hp:110,atk:14,def:0,spd:105,rng:190,cd:1.2,cost:[90,40],food:2,time:14,r:10,sight:280},
priest:{hp:95,atk:5,def:0,spd:100,rng:150,cd:1.4,cost:[100,50],food:2,time:16,r:10,sight:270,mana:100},
mage:{hp:85,atk:10,def:0,spd:95,rng:170,cd:1.6,cost:[120,70],food:2,time:18,r:10,sight:270,mana:100},
siege:{hp:260,atk:46,def:1,spd:78,rng:270,cd:2.6,cost:[210,110],food:3,time:30,r:15,sight:290},
flyer:{hp:240,atk:22,def:1,spd:120,rng:120,cd:1.3,cost:[220,100],food:3,time:28,r:12,sight:280},
merc:{hp:560,atk:32,def:3,spd:104,rng:34,cd:1.3,cost:[260,0],food:3,time:0,r:16,sight:260},
knight:{hp:340,atk:26,def:4,spd:130,rng:30,cd:1.1,cost:[220,60],food:4,time:24,r:13,sight:270},
creep:{hp:140,atk:13,def:1,spd:100,rng:26,cd:1.1,cost:[0,0],food:0,time:0,r:10,sight:200},
ogre:{hp:480,atk:26,def:3,spd:90,rng:32,cd:1.4,cost:[0,0],food:0,time:0,r:16,sight:200}
};
const BD={
hall:{hp:1200,def:5,r:58,food:10,cost:[320,180],time:70},
rax:{hp:700,def:3,r:44,food:0,cost:[150,80],time:25},
farm:{hp:350,def:1,r:34,food:6,cost:[80,40],time:18},
altar:{hp:900,def:3,r:42,food:0,cost:[180,50],time:30},
tavern:{hp:700,def:2,r:40,food:0,cost:[150,40],time:25},
tower:{hp:550,def:4,r:30,food:0,cost:[100,60],time:20}
};
const NAMES=[
{worker:'일꾼',foot:'선도부원',hero:'김일등',hall:'1반 교실',rax:'훈련소',farm:'돗자리',altar:'방송실',archer:'새총 문제아',knight:'의자 기마병',tower:'감시 초소'},
{worker:'볼보이',foot:'태권도부원',hero:'주장 강철',hall:'2반 체육관',rax:'체육창고',farm:'2반 돗자리',altar:'호루라기 단상',archer:'야구부 투수',knight:'뜀틀 돌격대',tower:'심판석'},
{creep:'1학년 꼬맹이',ogre:'교감 선생님'}
];
const TNAME={0:'1반',1:'2반'};
