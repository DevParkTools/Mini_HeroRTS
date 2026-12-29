function newGame(diff,pr,ar){
nid=1;
if(terrMap!==opt.map){applyMap(opt.map);buildTerrain();terrMap=opt.map;}
G={aiHt:(Math.random()*3)|0,aiSt:(Math.random()*4)|0,hv:[null,null,null],race:[pr,ar],col:[PCOL[opt.pc],PCOL[opt.ac===opt.pc?(opt.ac+1)%8:opt.ac]],hc:HCM[opt.hc],items:[],shop:{x:950*MS,y:690*MS,r:34},fountain:{x:1170*MS,y:690*MS,r:30},merc:{x:1000*MS,y:1150*MS,r:34,stock:3,cd:0},units:[],blds:[],trees:[],mines:[],fx:[],res:[{g:500,w:150},{g:500,w:150}],cam:{x:0,y:0},sel:[],groups:{},hdata:[{lv:1,xp:0,sk:[0,0,0,0],pts:1},null],kills:0,lost:0,time:0,over:0,diff:diff,mode:'',cmdMode:'',build:null,hint:'',hintT:0,paused:false,popCap:[0,0],popUsed:[0,0],alertT:0,hfree:[true,true],ai:{wave:0,next:[300,250,200,170][diff],t:0,bt:0},bq:null,xpGain:0};
fogReset();
spriteClear();
ZM=TALL?1.7:COMPACT?1.25:1;
tutInit();
addCamps();
buildRaceGround();
G.mines.push({id:nid++,x:M0.x,y:M0.y,r:44,gold:5000,mg:5000,isM:true});
G.mines.push({id:nid++,x:M1.x,y:M1.y,r:44,gold:5000,mg:5000,isM:true});
G.mines.push({id:nid++,x:1000*MS,y:540*MS,r:44,gold:6000,mg:6000,isM:true});
addTrees();
const ph=addBld('hall',0,PH.x,PH.y,true);
const eh=addBld('hall',1,EH.x,EH.y,true);
ph.rt=G.mines[0];eh.rt=G.mines[1];
for(let i=0;i<5;i++){
const w=addUnit('worker',0,PH.x-52+i*26,PH.y+90);
const e=addUnit('worker',1,EH.x-52+i*26,EH.y+90);
w.home=ph;e.home=eh;
startGather(e,G.mines[1]);
}
camTo(PH.x,PH.y);
rebuildGrid();
}

function heroOf(team){
let f=null;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.k!=='hero'||u.team!==team||u.hp<=0)continue;if(!f)f=u;if(team===0&&G.sel.indexOf(u)>=0){G.ah=u;return u;}}
if(team===0&&G.ah&&G.ah.hp>0&&G.units.indexOf(G.ah)>=0)return G.ah;
return f;
}
const hl=[];
function heroList(team){
hl.length=0;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.k==='hero'&&u.team===team&&u.hp>0)hl.push(u);}
hl.sort(function(a,b){return a.ht-b.ht;});
return hl;
}
function heroCap(team){return hasBld(team,'tavern')?3:1;}
function heroName(team,ht){const r=G.race[team];return r===undefined?'대장':RN[r].hv[ht||0];}
