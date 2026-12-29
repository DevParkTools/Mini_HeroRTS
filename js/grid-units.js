function rebuildGrid(){
navDirty=true;
grid.clear();
const add=function(o){
const x0=((o.x-o.r)/80)|0,x1=((o.x+o.r)/80)|0,y0=((o.y-o.r)/80)|0,y1=((o.y+o.r)/80)|0;
for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){
const k=cx*1000+cy;
let a=grid.get(k);
if(!a){a=[];grid.set(k,a);}
a.push(o);
}
};
for(let i=0;i<G.trees.length;i++)if(G.trees[i].alive)add(G.trees[i]);
for(let i=0;i<G.mines.length;i++)add(G.mines[i]);
for(let i=0;i<G.blds.length;i++)add(G.blds[i]);
}

function pushOut(u){
if(u.fly)return;
const cx=(u.x/80)|0,cy=(u.y/80)|0;
for(let ax=cx-1;ax<=cx+1;ax++)for(let ay=cy-1;ay<=cy+1;ay++){
const a=grid.get(ax*1000+ay);
if(!a)continue;
for(let i=0;i<a.length;i++){
const o=a[i];
const rad=(o.isB?o.r*0.85:o.r*0.9)+u.r;
const dx=u.x-o.x,dy=u.y-o.y,dd=dx*dx+dy*dy;
if(dd<rad*rad&&dd>0.01){
const d=Math.sqrt(dd),k=(rad-d)/d;
u.x+=dx*k;u.y+=dy*k;
}
}
}
const lx=(u.x-LAKE.x)/(LAKE.rx+u.r),ly=(u.y-LAKE.y)/(LAKE.ry+u.r);
const ld=lx*lx+ly*ly;
if(ld<1){
const d=Math.sqrt(ld)||0.01;
u.x=LAKE.x+(u.x-LAKE.x)/d;u.y=LAKE.y+(u.y-LAKE.y)/d;
}
u.x=clamp(u.x,20,WW-20);u.y=clamp(u.y,30,WH-20);
}

const GRID=32,BCELLS={hall:4,rax:3,farm:2,altar:3,tavern:3,tower:2};
function bHalf(k){return (BCELLS[k]||2)*GRID/2;}
function snapPos(k,x,y){
const n=BCELLS[k]||2,off=(n%2)?GRID/2:0;
return {x:Math.round((x-off)/GRID)*GRID+off,y:Math.round((y-off)/GRID)*GRID+off};
}
function bldFree(k,x,y){
const h=bHalf(k);
if(x<h+20||y<h+30||x>WW-h-20||y>WH-h-20)return false;
const lx=(x-LAKE.x)/(LAKE.rx+h),ly=(y-LAKE.y)/(LAKE.ry+h);
if(lx*lx+ly*ly<1)return false;
for(let i=0;i<G.blds.length;i++){const b=G.blds[i],bh=bHalf(b.k);if(Math.abs(x-b.x)<h+bh&&Math.abs(y-b.y)<h+bh)return false;}
for(let i=0;i<G.mines.length;i++){const m=G.mines[i],e=h+m.r+10;if(Math.abs(x-m.x)<e&&Math.abs(y-m.y)<e)return false;}
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(!t.alive)continue;const e=h+t.r;if(Math.abs(x-t.x)<e&&Math.abs(y-t.y)<e)return false;}
if(d2(x,y,G.shop.x,G.shop.y)<(G.shop.r+h)*(G.shop.r+h)||d2(x,y,G.fountain.x,G.fountain.y)<(G.fountain.r+h)*(G.fountain.r+h)||d2(x,y,G.merc.x,G.merc.y)<(G.merc.r+h)*(G.merc.r+h))return false;
return true;
}
function spotFree(x,y,r){
if(x<r+20||y<r+30||x>WW-r-20||y>WH-r-20)return false;
const lx=(x-LAKE.x)/(LAKE.rx+r),ly=(y-LAKE.y)/(LAKE.ry+r);
if(lx*lx+ly*ly<1)return false;
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(d2(x,y,b.x,b.y)<(b.r+r+8)*(b.r+r+8))return false;}
for(let i=0;i<G.mines.length;i++){const m=G.mines[i];if(d2(x,y,m.x,m.y)<(m.r+r+14)*(m.r+r+14))return false;}
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(t.alive&&d2(x,y,t.x,t.y)<(t.r+r)*(t.r+r))return false;}
return true;
}

function addUnit(k,team,x,y,ht){
const d=ud(team,k);
const u={id:nid++,isU:true,k:k,team:team,x:x,y:y,r:d.r,hp:d.hp,mhp:d.hp,def:d.def,atk:d.atk,spd:d.spd,rng:d.rng,cd:d.cd,acd:0,sight:d.sight,
ord:'idle',tx:x,ty:y,tgt:null,res:null,carry:0,ctype:'',gph:0,gt:0,flash:0,shield:0,buff:0,ph:simR()*6,moving:false,face:1,home:null,stuck:0,auto:false,scd:0,swing:0,
xp:0,lv:1,mana:0,mmana:0,cq:0,cw:0,ce:0,cr:0,cast:null,sk:[0,0,0,0],pts:0,inv:[null,null,null,null,null,null],batk:1.35,smul:0.5,hidden:false,camp:null,aiT:0,fly:k==='flyer'};
if(k==='hero'){
u.mana=u.mmana=d.mana;
const ha=HA[G.race[team]||0];u.str=ha[0];u.agi=ha[1];u.int=ha[2];u.pa=ha[3];
u.ht=ht||0;
if(u.ht===1){u.mhp=u.hp=Math.round(d.hp*1.2);u.def=d.def+1;u.atk=Math.round(d.atk*0.92);u.spd=Math.round(d.spd*0.94);u.str+=6;u.r=d.r+1;}
else if(u.ht===2){u.mana=u.mmana=Math.round(d.mana*1.5);u.atk=Math.round(d.atk*0.95);u.mhp=u.hp=Math.round(d.hp*1.08);u.cdm=0.8;u.int+=7;}
if(team===0||vsNet)u.pts=1;
else{u.mhp=u.hp=Math.round(d.hp*1.5);u.atk=d.atk+8;u.def=d.def+1;u.r=17;}
}
if(k==='priest'||k==='mage'){u.mana=u.mmana=d.mana;}
if(team<2&&G.up){const U=upg(team);for(const t in TECH)if(U[t]&&TECH[t].who(u))TECH[t].fx(u);}
G.units.push(u);
return u;
}

function addBld(k,team,x,y,done){
const d=bd(team,k);
const b={id:nid++,isB:true,k:k,team:team,x:x,y:y,r:d.r,hp:done?d.hp:d.hp*0.1,mhp:d.hp,def:d.def,done:done,prog:done?1:0,q:[],rx:x+(team?-1:1)*(d.r+30),ry:y+d.r+20,rt:null,flash:0,ph:simR()*6,tier:0,upT:0,acd:0};
G.blds.push(b);
rebuildGrid();
return b;
}

function addTrees(){
const cl=[[120,200,26],[420,140,20],[760,110,18],[1300,150,22],[1600,90,16],[1900,150,20],[60,620,18],[250,1220,22],[620,1180,26],[1000,1230,18],[1380,1150,22],[1800,1180,26],[1940,720,22],[1500,740,18],[880,430,16],[560,580,16],[1120,1030,10],[1700,840,14],[400,660,12],[140,780,16],[500,1130,16],[1850,520,16],[1530,200,16],[820,980,12]];
const keep=[[PH.x,PH.y,140],[EH.x,EH.y,140],[M0.x,M0.y,90],[M1.x,M1.y,90],[1000*MS,540*MS,90]];
for(let i=0;i<cl.length;i++){cl[i][0]*=MS;cl[i][1]*=MS;}
for(let i=0,n=Math.round(cl.length*(MS*MS-1)*0.7);i<n;i++)cl.push([60+simR()*(WW-120),100+simR()*(WH-200),14+simR()*12]);
for(let c=0;c<cl.length;c++){
const k=cl[c];
for(let i=0;i<k[2];i++){
const a=simR()*6.283,d=simR()*85;
const x=k[0]+Math.cos(a)*d*1.35,y=k[1]+Math.sin(a)*d*0.8;
if(x<30||x>WW-30||y<50||y>WH-30)continue;
let ok=true;
for(let j=0;j<keep.length;j++)if(d2(x,y,keep[j][0],keep[j][1])<keep[j][2]*keep[j][2])ok=false;
const lx=(x-LAKE.x)/(LAKE.rx+30),ly=(y-LAKE.y)/(LAKE.ry+30);
if(lx*lx+ly*ly<1||inHG(x,y))ok=false;
for(let j=G.trees.length-1;j>=0&&ok;j--)if(d2(x,y,G.trees[j].x,G.trees[j].y)<500)ok=false;
if(ok)G.trees.push({id:nid++,x:x,y:y,r:11,s:0.85+simR()*0.5,v:simR()<0.5?0:1,wood:100,alive:true});
}
}
G.trees.sort(function(a,b){return a.y-b.y;});
}

function addCamps(){
const cs=[[1085,465,3,1,2],[880,230,3,0,1],[1290,960,3,1,2],[1650,900,3,0,1],[560,560,4,1,2],[1420,740,4,1,2],[1000,230,2,3,3]];
for(let c=0;c<cs.length;c++){
const k=cs[c].slice();k[0]*=MS;k[1]*=MS;
for(let i=0;i<k[2]+k[3];i++){
const a=i*2.1,u=addUnit(i<k[2]?'creep':'ogre',2,k[0]+Math.cos(a)*(i<k[2]?36:0),k[1]+Math.sin(a)*(i<k[2]?24:0));
u.camp={x:u.x,y:u.y};
const tr=k[4];u.ct=tr;if(tr>1){u.mhp=u.hp=Math.round(u.hp*(1+0.4*(tr-1)));u.atk=Math.round(u.atk*(1+0.3*(tr-1)));u.def+=tr-1;}
}
}
}
