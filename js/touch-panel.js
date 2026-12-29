const TP={y0:0,bw:300,bh:150,top:[]};
function tpLayout(){
TP.y0=H-586;
TP.top.length=0;
const lb=['일꾼','지정','1','2','3','4','5','＋','－'],bw=(1256-64)/9;
for(let i=0;i<lb.length;i++)TP.top.push({x:12+i*(bw+8),y:TP.y0,w:bw,h:96,t:lb[i],i:i});
const n=cmds.length;
for(let i=0;i<n;i++){const c=cmds[i];c.tx=12+(c.slot%4)*316;c.ty=TP.y0+110+((c.slot/4)|0)*(TP.bh+10);}
}
const TFS=new Map();
function tpFit(g,t,w,fs){
const k=fs+t;
let v=TFS.get(k);
if(v===undefined){if(TFS.size>400)TFS.clear();g.font='400 '+fs+'px '+FONT;v=Math.max(20,Math.min(fs,Math.floor(fs*w/(g.measureText(t).width||1))));TFS.set(k,v);}
g.font='400 '+v+'px '+FONT;
}
function drawTouchPanel(){
const g=X;
tpLayout();
g.fillStyle=stoneFill(g);g.fillRect(0,TP.y0-14,W,H-TP.y0+14);
g.strokeStyle=GOLD;g.lineWidth=3;g.beginPath();g.moveTo(0,TP.y0-12);g.lineTo(W,TP.y0-12);g.stroke();
g.font='400 40px '+FONT;g.textAlign='center';g.textBaseline='middle';
for(let i=0;i<TP.top.length;i++){
const b=TP.top[i],has=i>=2&&i<=6&&G.groups[i-1]&&G.groups[i-1].length>0;
uiBtn(g,b.x,b.y,b.w,b.h,(i===1&&ms.grpAssign)?'on':(has?'hov':'sub'),'',20);g.font='400 40px '+FONT;g.textAlign='center';g.textBaseline='middle';
g.fillStyle=(i<2||i>6||has)?'#2b1d1a':'#a8977a';g.fillText(b.t,b.x+b.w/2,b.y+b.h/2);
if(i===0){const ic=idleCount();if(ic>0){drawBadge(g,b.x+b.w-8,b.y+8,ic,15);g.font='400 40px '+FONT;g.textAlign='center';g.textBaseline='middle';}}
}
g.textBaseline='alphabetic';
for(let i=0;i<cmds.length;i++){
const c=cmds[i],x=c.tx,y=c.ty,w=TP.bw+8,h=TP.bh;
chPath(g,x,y,w,h,14);g.fillStyle='#1f4a3a';g.fill();g.strokeStyle=c.on?'#a98536':'#4a3d1c';g.lineWidth=3;g.stroke();
drawCmdIcon(g,c.ico||c.id,G.race[0],x+8,y+26,96,c.ic);
g.textAlign='left';
g.fillStyle=c.on?'#f5e6b8':'#a89c86';tpFit(g,c.label,c.lp>=0?134:186,38);g.fillText(c.label,x+112,y+66);
g.fillStyle='#e0c890';tpFit(g,c.sub||'',186,31);g.fillText(c.sub,x+112,y+110);
if(!c.on||c.poor||c.cd>0){
g.save();chPath(g,x,y,w,h,14);g.clip();g.fillStyle='rgba(0,0,0,.55)';
if(c.cd>0)g.fillRect(x,y,w,h*clamp(c.cd,0,1));else g.fillRect(x,y,w,h);
g.restore();
}
if(c.lm){for(let j=0;j<c.lm;j++){g.fillStyle=j<c.lv?'#ffd24a':'#3a3022';g.fillRect(x+112+j*26,y+h-22,20,10);}}
if(c.lp>=0){g.beginPath();g.arc(x+w-34,y+36,26,0,6.2832);g.fillStyle='#2fbf4a';g.fill();g.strokeStyle='#eaffea';g.lineWidth=3;g.stroke();g.fillStyle='#fff';g.font='400 40px '+FONT;g.textAlign='center';g.fillText('+',x+w-34,y+50);g.textAlign='left';}
}
g.textAlign='left';
}
function tpClick(x,y){
if(y<TP.y0-10)return false;
for(let i=0;i<TP.top.length;i++){
const b=TP.top[i];
if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){
if(i===0)idleWorker();
else if(i===1){ms.grpAssign=!ms.grpAssign;say(ms.grpAssign?'지정 모드: 번호를 누르면 현재 선택이 저장됩니다':'지정 모드 꺼짐');}
else if(i<=6){const n=i-1;if(ms.grpAssign){assignGroup(n);ms.grpAssign=false;}else selectGroup(n);}
else if(i===7)setZoom(ZM*1.25,W/2,VH/2);
else setZoom(ZM/1.25,W/2,VH/2);
sfx('click');
return true;
}
}
for(let i=0;i<cmds.length;i++){
const c=cmds[i];
if(c.tx===undefined)continue;
if(x>=c.tx&&x<=c.tx+TP.bw+8&&y>=c.ty&&y<=c.ty+TP.bh){
if(c.lp>=0&&x>=c.tx+TP.bw-62&&y<=c.ty+74){runCmd('l'+'qwer'.charAt(c.lp));return true;}
if(c.on)runCmd(c.id);else{say('사용할 수 없습니다');sfx('err');}
return true;
}
}
return true;
}
