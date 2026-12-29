const TK=1.5;
const BK=1.6,ITC={x:0,y:0};
function winK(){return TALL?2.4:COMPACT?1.4:1;}
function itemCard(){ITC.x=W-140*BK;ITC.y=VH-172*BK;return ITC;}
function hudPt(x,y){
if(TALL){
if(y>=VH)return {x:x/BK,y:540+(y-VH)/BK};
const q=itemCard();
if(invRects.length&&x>=q.x&&y>=q.y)return {x:812+(x-q.x)/BK,y:550+(y-q.y)/BK,inv:true};
return {x:x,y:y};
}
if(y<VH)return {x:x,y:y};
const ex=rex(),yy=y-VH+540;
if(x<324)return {x:x,y:yy};
if(x>=810+ex)return {x:x-ex,y:yy};
const m=x-ex/2;
return {x:m<324?-1:m,y:yy};
}
function rex(){return COMPACT?W-1490:W-1280;}
function hudPass(off,fn){
X.save();
if(TALL){const q=itemCard();X.translate(q.x,q.y);X.scale(BK,BK);X.translate(-812,-550);hudPanel(X,812,550,124,162);}
else X.translate(off,VH-540);
fn(X);X.restore();
}

function menuK(){return Math.min(W/DH,H/DW);}
const MV={title:{cx:249,w:420,h:880},set:{cx:640,w:540},help:{cx:640,w:500,h:1060},pause:{cx:640,w:440},end:{cx:640,w:440},sel:{cx:640,w:640,h:720},load:{cx:640,w:760},full:{cx:640,w:1280}};
function menuView(){
if(scene===0)return MV.title;
if(scene===2)return MV.set;
if(scene===3)return MV.help;
if(scene===4)return MV.sel;
if(scene===5)return MV.load;
if(scene===1&&G)return G.over&&!G.paused?MV.end:MV.pause;
return MV.full;
}
function dsBegin(mode,clear){
X.save();
if(clear){X.fillStyle='#000';X.fillRect(0,0,W,H);}
if(mode===1){
const k=menuK();
X.translate(W/2,H/2);X.rotate(Math.PI/2);X.scale(k,k);X.translate(-DW/2,-DH/2);
}else{
const v=menuView(),k=W===0||!TALL?1:Math.min(W/v.w,H/(v.h||720));
X.translate(W/2,H/2);X.scale(k,k);X.translate(-(TALL?v.cx:DW/2),-DH/2);
}
}
function dsEnd(){X.restore();}
function dsInv(x,y,mode){
if(mode===1){
const k=menuK(),sx=x-W/2,sy=y-H/2;
return {x:sy/k+DW/2,y:-sx/k+DH/2};
}
const v=menuView(),k=TALL?Math.min(W/v.w,H/(v.h||720)):1;
return {x:(x-W/2)/k+(TALL?v.cx:DW/2),y:(y-H/2)/k+DH/2};
}
function ptMode(){
if(scene!==1)return PORT?0:2;
if(G.paused||(G.over&&G.overT>2.0))return 2;
return 0;
}
window.addEventListener('resize',function(){
const ow=W,ov=VH;
setLayout();
if(typeof G!=='undefined'&&G&&scene===1)camTo(G.cam.x+ow/ZM/2,G.cam.y+ov/ZM/2);
});

const PM={tx:0,ty:0,sc:1};
function pmBegin(tx,ty,sc){X.save();X.translate(tx,ty);X.scale(sc,sc);PM.tx=tx;PM.ty=ty;PM.sc=sc;}
function pmEnd(){X.restore();PM.tx=0;PM.ty=0;PM.sc=1;}
function pmx(){return (ms.x-PM.tx)/PM.sc;}
function pmy(){return (ms.y-PM.ty)/PM.sc;}
