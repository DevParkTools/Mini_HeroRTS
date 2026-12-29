function cmdPress(c,x,y){
if(c.lp>=0&&x>=c.x+54&&y<=c.y+24){runCmd('l'+'qwer'.charAt(c.lp));return;}
if(c.on)runCmd(c.id);else{say('사용할 수 없습니다');sfx('err');}
}
function hudClick(x,y,e){
if(COMPACT&&x>=W-554&&y>=H-288){
const cx=(x-W)/1.6+1280,cy=(y-H)/1.6+720,c=cmdAt(cx,cy);
if(c&&(e.button===0||ms.touch))cmdPress(c,cx,cy);
return true;
}
const TS=topK(),rk=resK();
if(e.button!==0&&!ms.touch){const q=hudPt(x,y);if(!(y>=VH&&q.x>=MM.x&&q.x<=MM.x+MM.w&&q.y>=MM.y&&q.y<=MM.y+MM.h))return y>=VH;}
if(G.tutBox&&x>=G.tutBox.x+G.tutBox.w-110&&x<=G.tutBox.x+G.tutBox.w&&y>=G.tutBox.y&&y<=G.tutBox.y+26){G.tut=-1;G.tutBox=null;try{localStorage.setItem('cf_tut','0');}catch(er){}sfx('click');return true;}
if(y<=36*rk&&x>=W-400*rk)return true;
if(!ms.touch&&!TALL&&x>=8&&x<=64&&y>=VH-46&&y<=VH-6&&idleCount()>0){idleWorker();sfx('click');return true;}
if(ms.touch&&!TALL&&y<44*TS&&x>=300*TS&&x<=640*TS){
const gx=x/TS;
if(gx<=358){idleWorker();return true;}
if(gx>=362&&gx<=412){ms.grpAssign=!ms.grpAssign;sfx('click');say(ms.grpAssign?'지정 모드: 번호를 누르면 현재 선택이 저장됩니다':'지정 모드 꺼짐');return true;}
const gi=Math.floor((gx-416)/36);
if(gi>=0&&gi<5&&gx<=416+gi*36+32){if(ms.grpAssign){assignGroup(gi+1);ms.grpAssign=false;}else selectGroup(gi+1);sfx('click');return true;}
}
const bx=x/TS,by=y/TS,tb=topBtns(),hq=heroCard(),hx=x/hq.k,hy=(y-hq.y)/hq.k;
const inB=function(b){return bx>=b[0]-3&&bx<=b[0]+b[2]+3&&by>=b[1]-4&&by<=b[1]+33;};
if(inB(tb[0])){if(VS)vsQuit();else G.paused=true;sfx('click');return true;}
if(inB(tb[1])){ms.boxMode=!ms.boxMode;sfx('click');return true;}
if(inB(tb[2])){ms.qm=!ms.qm;sfx('click');say(ms.qm?'예약 모드 켜짐: 명령이 차례로 쌓입니다':'예약 모드 꺼짐');return true;}
if(hx>=0&&hx<=84&&hy>=48&&hy<=150){
let h=heroOf(0);
if(h&&G.sel.length===1&&G.sel[0]===h){const hs=heroList(0);if(hs.length>1){const ix=hs.indexOf(h);h=hs[(ix+1)%hs.length];}}
if(h){
G.sel=[h];sfx('click');
const now=performance.now();
if(now-lastHeroT<400){camTo(h.x,h.y);}
lastHeroT=now;
}
return true;
}
if(y<VH)return false;
const hp=hudPt(x,y);x=hp.x;y=hp.y;
if(x>=MM.x&&x<=MM.x+MM.w&&y>=MM.y&&y<=MM.y+MM.h){
const wx=(x-MM.x)/MM.s,wy=(y-MM.y)/MM.s;
if(e.button===2){if(targeting()){G.build=null;G.cmdMode='';}else if(myUnits().length||(actSel()&&actSel().isB))rightCommand(wx,wy);}
else if(targeting()&&!G.build)worldClick(wx,wy,e.shiftKey);
else{camTo(wx,wy);ms.mm=true;}
return true;
}
const c=cmdAt(x,y);
if(c){cmdPress(c,x,y);return true;}
for(let i=0;i<selRects.length;i++){
const r=selRects[i];
if(x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h){
if(r.q!==undefined){if(vsNet)vsPush({f:'cq',b:r.b.id,i:r.q});else cancelQ(r.b,r.q);sfx('click');}
else{
if(e.shiftKey){const i2=G.sel.indexOf(r.e);if(i2>=0)G.sel.splice(i2,1);}
else if(e.ctrlKey||e.metaKey)G.sel=G.sel.filter(function(q){return subRank(q)===subRank(r.e);});
else if(subRank(r.e)!==subRank(actSel())){subSel=subRank(r.e);G.cmdMode='';G.build=null;}
else G.sel=[r.e];
selSync();sfx('click');}
return true;
}
}
if(x>=200&&x<=320&&actSel()){const a=actSel();camTo(a.x,a.y);}
return true;
}
