const ddAt={prace:null,arace:null,adiff:null};
const SELI=[['주번이 함께 지으면 더 빠름','체력 40% 이하일 때 피해 20% 감소'],['볼보이가 건물 안에서 안전하게 건설','상대를 보내면 체력 15% 회복'],['이불을 깐 땅에 건물을 소환','몽유병 학생이 쓰러지면 주변에 피해'],['책상을 없애지 않고 채집','물리 공격 15% 회피']];
function selCard(i,x,y,w,h,on){
const b={x:x,y:y,w:w,h:h,id:'pr:'+i};obPush(b);
X.fillStyle=on?goldGrad(X,x,y,w,h):(uiHov(b)?'#e2b44e':'#7c612a');chPath(X,x,y,w,h,14);X.fill();
const p=on?5:2,gr=X.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,RCOL[i]);gr.addColorStop(0.65,INK);
X.fillStyle=gr;chPath(X,x+p,y+p,w-p*2,h-p*2,11);X.fill();
const cx=x+w/2,hh=Math.min(244,h-236);
uiText(RACES[i].n,cx,y+40,28,'#fff','center',true);
uiText(RACES[i].tag+(on?' · 선택됨':''),cx,y+62,14,'#ffe08a','center');
uiHeroShadow(X,cx,y+72+hh,hh*0.3);
uiBig(X,i,cx,y+76+hh,hh);
let ty=y+hh+106;
uiText(RACES[i].h,cx,ty,18,'#fff','center');
X.font='400 13px '+FONT;X.fillStyle=PAR;X.textAlign='center';
ty+=28;
for(let k=0;k<2;k++){const L=wrapLines(X,SELI[i][k],w-24);for(let j=0;j<L.length;j++){X.fillText(L[j],cx,ty);ty+=19;}ty+=8;}
X.textAlign='left';
}
function selSide(x,y,w){
const ac2=opt.ac===opt.pc?(opt.ac+1)%8:opt.ac;
uiFrame(X,x,y,w,660,true);
const ix=x+20,iw=w-40;
const mb={x:ix,y:y+20,w:iw,h:136,id:'map'};obPush(mb);
X.drawImage(mmImg.c,ix,y+20,iw,136);X.strokeStyle='#7c612a';X.lineWidth=2;X.strokeRect(ix,y+20,iw,136);
const ps=[[PH.x,PH.y,PCOL[opt.pc]],[EH.x,EH.y,PCOL[ac2]]];
for(let i=0;i<2;i++){X.fillStyle=ps[i][2];X.beginPath();X.arc(ix+ps[i][0]/WW*iw,y+20+ps[i][1]/WH*136,6,0,7);X.fill();X.strokeStyle='#000';X.lineWidth=1.5;X.stroke();}
uiText(MAPS[opt.map].n,ix,y+184,22,PAR,'left',true);
uiText('1:1 · '+MAPS[opt.map].tile+' · 약 10분',ix,y+204,13,MUT);
uiText('내 색상',ix,y+232,14,PAR);
for(let i=0;i<8;i++){
const b={x:ix+i*(iw/8),y:y+240,w:iw/8-4,h:30,id:'pc:'+i};obPush(b);
X.fillStyle=PCOL[i];X.fillRect(b.x,b.y,b.w,b.h);
if(i===opt.pc){X.strokeStyle='#fff';X.lineWidth=3;X.strokeRect(b.x+1.5,b.y+1.5,b.w-3,b.h-3);}
}
uiAdd('acol',ix,y+280,iw-46,36,'sub','상대 반 색상 바꾸기',13);
X.fillStyle=PCOL[ac2];X.fillRect(ix+iw-38,y+282,38,32);
uiAdd('ahc',ix,y+322,iw,36,'sub','상대 반 핸디캡 '+Math.round(HCM[opt.hc]*100)+'%',13);
uiText('상대 반',ix,y+380,14,PAR);
ddAt.arace=uiAdd('arace',ix,y+388,iw,42,'sub',(opt.ar===4?'무작위':RACES[opt.ar].n)+' ▾',17);
uiText('상대 반 난이도',ix,y+450,14,PAR);
ddAt.adiff=uiAdd('adiff',ix,y+458,iw,42,'sub',['쉬움','보통','어려움','악몽'][opt.diff]+' ▾',17);
uiAdd('pr:4',ix,y+512,iw,36,opt.pr===4?'main':'sub','내 반 무작위',14);
uiAdd('go',ix,y+556,iw,56,'main','게임 시작 (S)',22,true);
uiAdd('back',ix,y+616,iw,30,'sub','취소 (A)',13);
}
function drawSelect(){
uiBack(0.82);
ovBtns.length=0;
{const pr=opt.pr===4?((T/6)|0)%4:opt.pr,ar=opt.ar===4?(((T/6)|0)+2)%4:opt.ar;lobbyAmb(pr,0,DW/2);lobbyAmb(ar,DW/2,DW/2);}
if(!TALL){
uiText('어느 반로 싸울까요',48,76,38,GOLD,'left',true);
for(let i=0;i<4;i++){const on=opt.pr===i;selCard(i,40+i*218,on?104:124,206,on?560:520,on);}
selSide(924,30,316);
drawDD();
return;
}
const k=Math.min(1,(H/2-30)/1500);
pmBegin(640-640*k,360-750*k,k);
uiText('어느 반로 싸울까요',640,56,42,GOLD,'center',true);
for(let i=0;i<4;i++)selCard(i,330+(i%2)*320,80+((i/2)|0)*364,300,350,opt.pr===i);
selSide(372,820,536);
drawDD();
pmEnd();
}

function drawLoading(dt){
loadT+=dt;
if(!loadDone&&loadT>0.35){beginGame();scene=5;loadDone=true;}
const p=clamp(loadT/2.6,0,1),e=loadEase(loadT/0.6);
uiBack(1);
const side=[[loadPR,PCOL[opt.pc],0],[loadAR,PCOL[opt.ac===opt.pc?(opt.ac+1)%8:opt.ac],1]];
for(let i=0;i<2;i++){
const q=side[i],gr=X.createLinearGradient(i?1280:0,0,640,0);
gr.addColorStop(0,RCOL[q[0]]);gr.addColorStop(1,RCOL[q[0]]+'14');
X.fillStyle=gr;X.beginPath();
if(i){X.moveTo(780,-800);X.lineTo(2280,-800);X.lineTo(2280,1520);X.lineTo(640,1520);X.lineTo(640,720);}
else{X.moveTo(-1000,-800);X.lineTo(640,-800);X.lineTo(640,0);X.lineTo(500,720);X.lineTo(500,1520);X.lineTo(-1000,1520);}
X.fill();
const cx=(i?(TALL?850:1000):(TALL?430:280))+(1-e)*(i?260:-260),hh=TALL?300:390;
uiHeroShadow(X,cx,500,120);
uiBig(X,q[0],cx,506+Math.sin(T*2+i)*2,hh);
uiText(RACES[q[0]].n,cx,570,44,'#fff','center',true);
uiText(RACES[q[0]].h+' · '+(i?'상대 반':'플레이어'),cx,600,16,PAR,'center');
X.fillStyle=q[1];X.fillRect(cx-60,612,120,5);
}
uiText(MAPS[opt.map].n,640,86,46,PAR,'center',true);
uiText('1:1 맞대결 · 난이도 '+['쉬움','보통','어려움','악몽'][opt.diff],640,118,16,MUT,'center');
uiText('VS',640,350,104,'#ffe08a','center',true);
const bx=TALL?290:240,bw=1280-bx*2;
X.fillStyle='#173a2e';X.fillRect(bx,642,bw,14);
X.fillStyle=goldGrad(X,bx+2,644,bw-4,10);X.fillRect(bx+2,644,(bw-4)*p,10);
uiText(LSTAGE[Math.min(4,(p*5)|0)]+' '+((p*100)|0)+'%',640,636,13,PAR,'center');
uiText(LTIPS[((T/4)|0)%LTIPS.length],640,690,15,PAR,'center');
if(p>=1&&loadDone){scene=1;setBgm('battle',G.race[0]);}
}

function drawResult(){
const win=G.over===1,sec=G.time|0,st=G.st||{g:0,w:0,razed:0,built:0},hh=heroOf(0);
const score=Math.max(0,Math.round(G.kills*10+st.razed*50+(st.g+st.w)/10-G.lost*5+(win?1000:0)));
X.fillStyle='rgba(20,58,44,.96)';X.fillRect(-4000,-4000,9000,9000);
const px=TALL?430:640,pw=TALL?420:560;
if(!TALL){
if(win){
X.save();X.translate(340,300);X.rotate(T*0.08);X.fillStyle='rgba(255,220,130,.07)';
for(let i=0;i<18;i++){X.rotate(Math.PI/9);X.beginPath();X.moveTo(0,0);X.lineTo(900,-70);X.lineTo(900,70);X.closePath();X.fill();}
X.restore();
}
uiText(win?'승리':'패배',340,128,96,win?'#ffe08a':'#ff9a8a','center',true);
uiText(win?RACES[G.race[1]].n+'를 이겼습니다':RACES[G.race[0]].n+'의 자리이 무너졌습니다',340,180,20,PAR,'center');
uiHeroShadow(X,340,662,140);
uiBig(X,win?G.race[0]:G.race[1],340,668,440);
}
uiFrame(X,px,56,pw,608,true);
const l=px+40,r=px+pw-40;
if(TALL){
uiText(win?'승리':'패배',640,122,56,win?'#ffe08a':'#ff9a8a','center',true);
uiText('점수 '+score+(G.cheat?' (치트 사용)':''),640,168,28,GOLD,'center',true);
}else{
uiText('점수'+(G.cheat?' (치트 사용)':''),l,100,15,MUT);
uiText(''+score,l,160,64,GOLD,'left',true);
}
const rows=[['플레이 시간',((sec/60)|0)+'분 '+(sec%60)+'초'],['처치한 적',''+G.kills],['잃은 유닛',''+G.lost],['파괴한 상대 건물',''+st.razed],['건설한 건물',''+st.built],['모은 동전',''+Math.round(st.g)],['모은 책상',''+Math.round(st.w)],['대장 레벨',(hh?hh.lv:(G.hdata[0]?G.hdata[0].lv:1))+''],['난이도',['쉬움','보통','어려움','악몽'][G.diff]]];
for(let i=0;i<rows.length;i++){
const y=208+i*40;
uiText(rows[i][0],l,y,16,MUT);uiText(rows[i][1],r,y,16,PAR,'right');
X.fillStyle='rgba(170,179,200,.2)';X.fillRect(l,y+12,pw-80,1);
}
const bw=(pw-92)/2;
uiAdd('retry',l,576,bw,56,'main','다시하기',20,true);
uiAdd('title',l+bw+12,576,bw,56,'sub','타이틀로',20,true);
}
function drawBtn(g,b,label,active){
uiBtn(g,b.x,b.y,b.w,b.h,active?'on':(uiHov(b)?'hov':'sub'),label,19);
}
function panelBox(g,x,y,w,h,title){
g.fillStyle='rgba(6,9,20,.72)';g.fillRect(-4000,-4000,9000,9000);
uiFrame(g,x,y,w,h,true);
g.fillStyle=GOLD;g.font='400 32px '+TITLEF;g.textAlign='center';g.fillText(title,x+w/2,y+54);g.textAlign='left';
}
function hudPanel(g,x,y,w,h){
g.fillStyle=goldGrad(g,x,y,w,h);chPath(g,x,y,w,h,10);g.fill();
g.fillStyle='#173a2e';chPath(g,x+3,y+3,w-6,h-6,8);g.fill();
g.fillStyle='rgba(31,80,62,.95)';chPath(g,x+4,y+4,w-8,h-8,7);g.fill();
}
UIMG.stone.onload=function(){stonePat=null;hudBaseW=null;};
try{const tv=localStorage.getItem('cf_tut');if(tv==='0')opt.tut=false;}catch(er){}
try{const vv=JSON.parse(localStorage.getItem('cf_vol')||'null');if(vv){opt.bv=vv.b;opt.sv=vv.s;}}catch(er){}
buildTerrain();
setBgm('title');
blLoad();
requestAnimationFrame(frame);

function wrapText(g,t,x,y,w,lh){
let line='',yy=y;
const ws=t.split(' ');
for(let i=0;i<ws.length;i++){
const test=line?line+' '+ws[i]:ws[i];
if(g.measureText(test).width>w&&line){g.fillText(line,x,yy);line=ws[i];yy+=lh;}else line=test;
}
if(line)g.fillText(line,x,yy);
}

const lobbyLog=['[알림] 플레이어님이 게임에 참여했습니다.','[알림] 상대 반이 게임에 참여했습니다.','[알림] 반과 난이도를 정한 뒤 게임 시작을 누르세요.'];
function lobbyMsg(t){lobbyLog.push(t);if(lobbyLog.length>5)lobbyLog.shift();}

const LAMB=[];
for(let i=0;i<70;i++)LAMB.push({x:Math.random(),y:Math.random(),v:0.04+Math.random()*0.08,s:1+Math.random()*2.6,p:Math.random()*6.283});
const LAMC=[['255,230,150','#ffe6a0'],['255,150,50','#ff9632'],['130,255,170','#82ffaa'],['170,255,120','#aaff78']];
function lobbyAmb(r,x0,w){
const c=LAMC[r];
if(r===0){
X.globalAlpha=0.07;X.fillStyle='#ffe6a0';
for(let k=0;k<4;k++){const bx=x0+w*(0.15+k*0.22)+Math.sin(T*0.3+k)*18;X.beginPath();X.moveTo(bx,0);X.lineTo(bx+70,0);X.lineTo(bx-120,DH);X.lineTo(bx-190,DH);X.closePath();X.fill();}
}else{
const gr=X.createRadialGradient(x0+w/2,DH,10,x0+w/2,DH,DH*0.9);
gr.addColorStop(0,'rgba('+c[0]+',0.16)');gr.addColorStop(1,'rgba('+c[0]+',0)');
X.globalAlpha=1;X.fillStyle=gr;X.fillRect(x0,0,w,DH);
}
for(let i=0;i<LAMB.length;i++){
const q=LAMB[i];
let y=r===3?(q.y+T*q.v*0.5)%1:(q.y-T*q.v+10)%1;
const px=x0+((q.x+Math.sin(T*0.6+q.p)*0.02+1)%1)*w,py=y*DH;
const fl=0.5+0.5*Math.sin(T*2+q.p);
if(r===3){X.globalAlpha=0.5;X.fillStyle=c[1];X.save();X.translate(px,py);X.rotate(T*0.8+q.p);X.fillRect(-q.s*1.6,-q.s*0.6,q.s*3.2,q.s*1.2);X.restore();}
else{X.globalAlpha=(r===0?0.25:0.35)+fl*0.4;X.fillStyle=c[1];X.beginPath();X.arc(px,py,r===2?q.s*1.2:q.s*0.8,0,6.283);X.fill();}
}
X.globalAlpha=1;
}
const LTIPS=['소지품을 우클릭하거나 길게 누르면 버리기·다른 대장에게 주기·매점에 팔기를 할 수 있습니다.','밤에 가만히 선 4반 물총 암살자는 은신합니다. 감시 초소·교실·공중 유닛이 감지합니다.','일꾼으로 자판기와 책상을 모아 돗자리·훈련소·방송실 순서로 확장하세요.','대장이 레벨업하면 O키로 스킬을 배울 수 있습니다. 6레벨에 궁극기를 익힙니다.','동네 꼬마와 교감쌤을 처치하면 경험치와 동전, 아이템을 얻습니다.','중앙 매점에서 간식과 장비를 살 수 있습니다. 대장이 가까이 가야 합니다.','밤에는 시야가 줄어듭니다. 안개 속 적을 조심하세요.','인원이 50을 넘으면 동전 수입이 줄어듭니다(간식비).','교실을 업그레이드하면 대형 친구들을 훈련할 수 있습니다.'];
const LSTAGE=['운동장을 만드는 중','자원을 배치하는 중','동네 꼬마와 교감쌤을 배치하는 중','교실을 준비하는 중','전투 준비 완료'];
function loadEase(x){x=clamp(x,0,1);return 1-Math.pow(1-x,3);}
function portBg(dim){
const kb=Math.max(H/720,W/1280);
X.save();X.translate((W-1280*kb)/2,(H-720*kb)/2);X.scale(kb,kb);
drawTitle();
X.restore();
X.fillStyle='rgba(20,58,44,'+dim+')';X.fillRect(0,0,W,H);
}
function portMenu(dt){
const k=W/DW;
pmBegin(0,0,k);
X.beginPath();X.rect(0,0,DW,DH);X.clip();
if(scene===0)drawTitleScene();
else if(scene===2)drawSettings();
else if(scene===3)drawHelp();
else if(scene===4)drawSelect();
else if(scene===5)drawLoading(dt);
pmEnd();
}
