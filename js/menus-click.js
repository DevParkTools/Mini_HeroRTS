let dd=null;
function ddItems(){
if(dd==='arace'&&ddAt.arace)return {x:ddAt.arace.x,y:ddAt.arace.y+44,w:ddAt.arace.w,n:5,lab:function(i){return i===4?'무작위':RACES[i].n+'  ['+RACES[i].tag+']';},cur:opt.ar};
if(dd==='adiff'&&ddAt.adiff)return {x:ddAt.adiff.x,y:ddAt.adiff.y+44,w:ddAt.adiff.w,n:4,lab:function(i){return ['쉬움','보통','어려움','악몽'][i];},cur:opt.diff};
return null;
}
function drawDD(){
const d=ddItems();
if(!d)return;
const rh=34,h=d.n*rh+8;
rr(X,d.x-2,d.y-2,d.w+4,h,6);X.fillStyle='#0a0e1e';X.fill();X.strokeStyle='#ddaa3c';X.lineWidth=2;X.stroke();
const its=[];
for(let i=0;i<d.n;i++){
const b={x:d.x+2,y:d.y+2+i*rh,w:d.w-4,h:rh-2,id:'dd:'+dd+':'+i};
b.tx=PM.tx;b.ty=PM.ty;b.sc=PM.sc;its.push(b);
const hov=pmx()>=b.x&&pmx()<=b.x+b.w&&pmy()>=b.y&&pmy()<=b.y+b.h;
rr(X,b.x,b.y,b.w,b.h,4);X.fillStyle=hov?'#2a4aa8':(i===d.cur?'#1a2f6a':'#141a38');X.fill();
X.fillStyle=i===d.cur?'#ffe08a':'#e8e8f0';X.font='400 15px '+FONT;X.textAlign='left';X.textBaseline='middle';X.fillText(d.lab(i),b.x+12,b.y+b.h/2+1);
if(i===d.cur){X.textAlign='right';X.fillText('✓',b.x+b.w-12,b.y+b.h/2+1);}
X.textAlign='left';X.textBaseline='alphabetic';
}
for(let i=its.length-1;i>=0;i--)ovBtns.unshift(its[i]);
}
function btnClick(id){
sfx('click');
if(id.indexOf('set:')===0){const q=id.split(':');setPick(q[1],+q[2]);return;}
if(id.indexOf('pr:')===0){opt.pr=+id.slice(3);dd=null;return;}
if(id.indexOf('pc:')===0){opt.pc=+id.slice(3);dd=null;return;}
if(id.indexOf('dd:')===0){
const q=id.split(':'),i=+q[2];
if(q[1]==='prace'){opt.pr=i;lobbyMsg('[알림] 플레이어가 반을 '+(i===4?'무작위':RACES[i].n)+'(으)로 변경했습니다.');}
else if(q[1]==='arace'){opt.ar=i;lobbyMsg('[알림] 상대 반이 반을 '+(i===4?'무작위':RACES[i].n)+'(으)로 변경했습니다.');}
else{opt.diff=i;lobbyMsg('[알림] 상대 반 난이도가 '+['쉬움','보통','어려움','악몽'][i]+'(으)로 변경되었습니다.');}
dd=null;return;
}
if(id!=='prace'&&id!=='arace'&&id!=='adiff')dd=null;
switch(id){
case 'start':scene=4;break;
case 'go':case 'retry':startGame();break;
case 'prace':case 'arace':dd=(dd===id?null:id);break;
case 'map':opt.map=(opt.map+1)%MAPS.length;applyMap(opt.map);buildTerrain();terrMap=opt.map;lobbyMsg('[알림] 지도가 '+MAPS[opt.map].n+'(으)로 변경되었습니다.');break;
case 'adiff':dd=(dd===id?null:id);break;
case 'pcol':opt.pc=(opt.pc+1)%8;break;
case 'acol':opt.ac=(opt.ac+1)%8;break;
case 'ahc':opt.hc=(opt.hc+1)%3;lobbyMsg('[알림] 상대 반 핸디캡이 '+Math.round(HCM[opt.hc]*100)+'%로 변경되었습니다.');break;
case 'help':scene=3;break;
case 'settings':scene=2;break;
case 'back':scene=0;break;
case 'sound':setSound(!opt.sound);break;
case 'rot':ROT=(ROT+1)%3;try{localStorage.setItem('cf_rot',String(ROT));}catch(er){}LAY.w=0;layoutCheck();break;
case 'bv':case 'sv':{const vl=[0,0.33,0.66,1],k=id==='bv'?'bv':'sv';let ix=0;for(let q=0;q<4;q++)if(Math.abs(vl[q]-opt[k])<0.01)ix=q;opt[k]=vl[(ix+3)%4];applyVol();try{localStorage.setItem('cf_vol',JSON.stringify({b:opt.bv,s:opt.sv}));}catch(er){}break;}
case 'spd':opt.spd=opt.spd===1?1.5:opt.spd===1.5?2:opt.spd===2?0.75:1;break;
case 'tut':opt.tut=!opt.tut;try{localStorage.setItem('cf_tut',opt.tut?'1':'0');}catch(er){}break;
case 'd0':opt.diff=0;break;
case 'd1':opt.diff=1;break;
case 'd2':opt.diff=2;break;
case 'd3':opt.diff=3;break;
case 'resume':G.paused=false;G.confirm=null;break;
case 'pretry':G.confirm='retry';break;
case 'ptitle':G.confirm='title';break;
case 'cno':G.confirm=null;break;
case 'cyes':{const cf=G.confirm;G.confirm=null;if(cf==='retry')startGame();else toTitle();break;}
case 'save':saveGame();break;
case 'load':if(!loadGame()&&G)say('저장된 게임이 없습니다');break;
case 'title':toTitle();break;
}
}

function ovClick(x,y){
for(let i=0;i<ovBtns.length;i++){
const b=ovBtns[i];
const qx=(x-b.tx)/b.sc,qy=(y-b.ty)/b.sc;
if(qx>=b.x&&qx<=b.x+b.w&&qy>=b.y&&qy<=b.y+b.h){btnClick(b.id);return true;}
}
if(dd){dd=null;return true;}
return false;
}
