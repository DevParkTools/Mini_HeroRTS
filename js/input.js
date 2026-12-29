cv.addEventListener('contextmenu',function(e){e.preventDefault();});
const ptrs={};
let twoMx=0,twoMy=0,twoD=0;
function ptrDist(){const a=[];for(const k in ptrs)a.push(ptrs[k]);return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);}
function ptrCount(){let n=0;for(const k in ptrs)n++;return n;}
function ptrMid(){let sx=0,sy=0,n=0;for(const k in ptrs){sx+=ptrs[k].x;sy+=ptrs[k].y;n++;}return {x:sx/n,y:sy/n};}
cv.addEventListener('pointerdown',function(e){
if(e.pointerType==='touch'&&scene===1&&!G.paused){
ptrs[e.pointerId]=pt(e);
if(ptrCount()>=2){ms.down=false;ms.two=true;const m=ptrMid();twoMx=m.x;twoMy=m.y;twoD=ptrDist();return;}
}
audioInit();
keys.Shift=e.shiftKey;
const p=pt(e);
ms.x=p.x;ms.y=p.y;ms.lx=p.x;ms.ly=p.y;ms.touch=e.pointerType==='touch';ms.inside=true;
try{cv.setPointerCapture(e.pointerId);}catch(er){}
if(scene!==1||G.paused||(G.over&&G.overT>2.0)){ovClick(p.x,p.y);return;}
if(TALL&&p.y>=TP.y0-10&&tpClick(p.x,p.y)){ms.down=false;return;}
if(invShopClick(p.x,p.y,e)){ms.down=false;return;}
if(hudClick(p.x,p.y,e)){ms.down=false;return;}
ms.wx=p.x/ZM+G.cam.x;ms.wy=p.y/ZM+G.cam.y;
if(e.button!==2&&!targeting()&&p.y<VH&&d2(ms.wx,ms.wy,G.shop.x,G.shop.y-20)<(G.shop.r+16)*(G.shop.r+16)){if(nearShop(heroOf(0))){G.shopOpen=true;G.shopScroll=0;sfx('click');}else{say('대장이 매점 가까이 있어야 합니다');sfx('err');}ms.down=false;return;}
if(e.button===2){
if(G.build||G.cmdMode){G.build=null;G.bpend=null;G.cmdMode='';}else rightCommand(ms.wx,ms.wy);
return;
}
ms.mpan=e.button===1;
if(ms.mpan)e.preventDefault();
ms.onUnit=false;
if(ms.touch&&!G.build&&!G.cmdMode){for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===0&&!u.hidden&&Math.abs(u.x-ms.wx)<u.r+10&&Math.abs(u.y-12-ms.wy)<u.r+14){ms.onUnit=true;break;}}}
ms.down=true;ms.sx=p.x;ms.sy=p.y;ms.drag=false;ms.boxing=ms.mpan?false:(ms.touch?ms.boxMode||ms.onUnit:!targeting());ms.awx=ms.wx;ms.awy=ms.wy;ms.lpT=performance.now();
});
cv.addEventListener('pointermove',function(e){
const p=pt(e);
if(ptrs[e.pointerId]){ptrs[e.pointerId]=p;if(ms.two&&ptrCount()>=2&&scene===1){const m=ptrMid(),dd=ptrDist();G.cam.x-=(m.x-twoMx)/ZM;G.cam.y-=(m.y-twoMy)/ZM;if(twoD>10&&dd>10)setZoom(ZM*dd/twoD,m.x,m.y);else camClamp();twoMx=m.x;twoMy=m.y;twoD=dd;return;}}
ms.x=p.x;ms.y=p.y;ms.inside=true;ms.touch=e.pointerType==='touch';
if(!ms.touch&&e.button===2&&(e.buttons&2)&&scene===1&&!G.paused&&p.y<VH){if(targeting()){G.build=null;G.cmdMode='';}else rightCommand(p.x/ZM+G.cam.x,p.y/ZM+G.cam.y);}
if(G&&G.shopDrag){const d=G.shopDrag;if(Math.abs(p.y/winK()-d.sy)>6)d.m=true;if(d.m)G.shopScroll=clamp(d.s-(p.y/winK()-d.sy),0,Math.max(0,ITEMS.length*SW.rh-SW.lh));return;}
if(scene===1){ms.wx=p.x/ZM+G.cam.x;ms.wy=p.y/ZM+G.cam.y;}
if(ms.mm){
const hq=hudPt(p.x,Math.max(p.y,VH));
const wx=(hq.x-MM.x)/MM.s,wy=(hq.y-MM.y)/MM.s;
camTo(wx,wy);
return;
}
if(ms.down){
if(!ms.drag&&Math.hypot(p.x-ms.sx,p.y-ms.sy)>dragThr()){ms.drag=true;if(ms.touch&&performance.now()-ms.lpT>450)ms.boxing=true;}
if(ms.drag&&!ms.boxing&&scene===1&&(ms.touch||ms.mpan)){
G.cam.x-=(p.x-ms.lx)/ZM;G.cam.y-=(p.y-ms.ly)/ZM;camClamp();
}
}
ms.lx=p.x;ms.ly=p.y;
});
function pUp(e){
if(G&&G.ipress&&G.ipress.p===e.pointerId){const q=G.ipress;G.ipress=null;delete ptrs[e.pointerId];ms.down=false;if(performance.now()-q.t>450)holdItem(q.h,q.i);else useItem(q.h,q.i);return;}
if(G&&G.shopDrag){const d=G.shopDrag;G.shopDrag=null;if(!d.m&&d.row>=0)buyItem(d.row);ms.down=false;return;}
if(e.button===1&&ms.mpan&&ms.down){ms.down=false;ms.drag=false;ms.mpan=false;return;}
if(ptrs[e.pointerId]){delete ptrs[e.pointerId];if(ms.two){if(ptrCount()===0)ms.two=false;ms.down=false;return;}}
keys.Shift=e.shiftKey;
ms.mm=false;
if(scene!==1||!ms.down)return;
ms.down=false;
const p=pt(e);
if(e.button===2)return;
if(ms.drag&&ms.boxing){boxSelect(ms.sx,ms.sy,p.x,p.y,e.shiftKey);}
else if((!ms.drag||(!ms.touch&&!ms.mpan))&&p.y<VH){
worldClick(p.x/ZM+G.cam.x,p.y/ZM+G.cam.y,e.shiftKey,e.ctrlKey||e.metaKey);
}
ms.drag=false;
}
cv.addEventListener('wheel',function(e){if(scene!==1||G.paused)return;const p=pt(e);if(G.shopOpen&&p.x/winK()>=SW.x&&p.x/winK()<SW.x+SW.w&&p.y/winK()>=SW.y&&p.y/winK()<SW.y+SW.h){e.preventDefault();G.shopScroll=clamp((G.shopScroll||0)+e.deltaY*0.6,0,Math.max(0,ITEMS.length*SW.rh-SW.lh));return;}if(p.y>=VH)return;e.preventDefault();setZoom(ZM*(e.deltaY<0?1.1:1/1.1),p.x,p.y);},{passive:false});
cv.addEventListener('pointerup',pUp);
cv.addEventListener('pointercancel',function(e){if(G)G.ipress=null;delete ptrs[e.pointerId];if(ptrCount()===0)ms.two=false;ms.down=false;ms.mm=false;ms.drag=false;});
cv.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse'||!document.hasFocus()){ms.inside=false;return;}const p=pt(e);ms.x=clamp(p.x,0,W);ms.y=clamp(p.y,0,H);});

window.addEventListener('keydown',function(e){
if(DPSettings.isOpen||mp.busy&&!VS)return;
audioInit();
const c2=e.code||'';
const k=/^Key[A-Z]$/.test(c2)?(e.shiftKey?c2.slice(3):c2.slice(3).toLowerCase()):e.key;
if(k==='Shift'){keys.Shift=true;return;}
if(k==='Alt'){keys.Alt=true;e.preventDefault();return;}
if(scene!==1){
if(k==='Enter'&&scene===0)scene=4;
if(k==='Enter'&&scene===4)startGame();
if((k==='s'||k==='S')&&scene===4)startGame();
if((k==='a'||k==='A')&&scene===4)scene=0;
if(k==='Escape'&&scene!==0)scene=0;
return;
}
if(G.over&&G.overT>2.0)return;
if(k==='F10'){e.preventDefault();if(VS){vsQuit();return;}G.confirm=null;G.paused=!G.paused;return;}
if(k==='Escape'){
if(G.confirm){G.confirm=null;return;}
if(G.paused){G.paused=false;return;}
if(G.build){G.build=null;G.bpend=null;return;}
if(G.cmdMode){G.cmdMode='';return;}
if(G.shopOpen){G.shopOpen=false;return;}
selSync();
const a=actSel();
if(a&&a.isB&&a.team===0){
if(!a.done){if(vsNet){vsPush({f:'cb',b:a.id});return;}cancelBld(a);say('건설을 취소했습니다 (75% 환급)');return;}
if(a.q&&a.q.length){if(vsNet)vsPush({f:'cq',b:a.id,i:a.q.length-1});else cancelQ(a,a.q.length-1);sfx('click');return;}
}
if(VS)vsQuit();else G.paused=true;
return;
}
if(G.paused)return;
if(k.length===1&&!VS){
cheatBuf=(cheatBuf+k.toLowerCase()).slice(-12);
const cc=[['goldrush',function(){G.res[0].g+=2000;G.res[0].w+=2000;}],['heroup',function(){giveXp(1500);}],['mapall',function(){G.exp.fill(1);fogDirty=true;}]];
for(let i=0;i<cc.length;i++){if(cheatBuf.endsWith(cc[i][0])){cc[i][1]();G.cheat=true;say('치트 사용: '+cc[i][0]);sfx('lvl');cheatBuf='';break;}}
}
if(k.indexOf('Arrow')===0){keys[k]=true;e.preventDefault();return;}
if(k===' '){if(G.lastAlert&&G.time-G.lastAlert.t<10){camTo(G.lastAlert.x,G.lastAlert.y);G.lastAlert=null;}else{const h=curHero();if(h){camTo(h.x,h.y);}}e.preventDefault();return;}
selSync();
if(k==='Backspace'){e.preventDefault();nextHall();return;}
const dm=/^Digit([1-9])$/.exec(c2);
if(dm){
const n=+dm[1];
e.preventDefault();
if(e.ctrlKey||e.metaKey)assignGroup(n);
else if(e.shiftKey)addGroup(n);
else selectGroup(n);
return;
}
if(k==='['||k===']'){const sp=[0.75,1,1.5,2];let ix=sp.indexOf(opt.spd);ix=clamp(ix+(k===']'?1:-1),0,3);opt.spd=sp[ix];say('게임 속도 x'+opt.spd);e.preventDefault();return;}
if(k==='Tab'){tabSub(e.shiftKey);e.preventDefault();return;}
if(k==='.'||k==='F8'){idleWorker();e.preventDefault();return;}
if(e.ctrlKey||e.metaKey||e.altKey)return;
if(e.repeat){e.preventDefault();return;}
let K=k.length===1?k.toUpperCase():k;
const np=NUMPAD.indexOf(c2),si=np>=0?np:(K.length===1?'ZXCVFG'.indexOf(K):-1);
if(si>=0&&!(K.length===1&&cmds.some(function(c){return c.key===K;}))){const hh=curHero();if(hh)useItem(hh,si);return;}
if(K==='F1'||K==='F2'||K==='F3'){
e.preventDefault();
const hs=heroList(0),h=hs[+K[1]-1];
if(h){const now=performance.now();if(G.sel.length===1&&G.sel[0]===h&&now-lastHeroT<400)camTo(h.x,h.y);lastHeroT=now;G.sel=[h];selSync();}
return;
}
if(K==='L')K='O';
for(let i=0;i<cmds.length;i++){
const c=cmds[i];
if(c.key===K){if(c.on)runCmd(c.id);else{say('사용할 수 없습니다');sfx('err');}break;}
}
});
window.addEventListener('keyup',function(e){keys[e.key]=false;if(e.key==='Alt')e.preventDefault();});
document.addEventListener('visibilitychange',function(){if(document.hidden)autoSave();});
window.addEventListener('pagehide',function(){autoSave();});
window.addEventListener('blur',function(){for(const k in keys)keys[k]=false;ms.inside=false;if(scene===1&&G&&!G.over&&!VS)G.paused=true;});
