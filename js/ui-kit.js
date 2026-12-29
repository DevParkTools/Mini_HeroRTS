const TITLEF='"Black Han Sans",'+FONT;
const GOLD='#ffd45a',PAR='#fffbea',INK='#1d4537',MUT='#bfe0cf';
const UIMG={},RCOL=['#3a7fe8','#e8553f','#9a6ae0','#2fa05c'];
for(const k in UIA){const im=new Image();im.src=UIA[k];UIMG[k]=im;}
let stonePat=null;
function uiOk(im){return im.complete&&im.naturalWidth>0;}
function stoneFill(g){
if(!stonePat&&uiOk(UIMG.stone))stonePat=g.createPattern(UIMG.stone,'repeat');
return stonePat||'#253049';
}
function chPath(g,x,y,w,h,n){
g.beginPath();g.moveTo(x+n,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h-n);g.lineTo(x+w-n,y+h);g.lineTo(x,y+h);g.lineTo(x,y+n);g.closePath();
}
function vgrad(g,y,h,c0,c1,c2){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,c0);gr.addColorStop(0.55,c1);gr.addColorStop(1,c2);return gr;}
function goldGrad(g,x,y,w,h){
const gr=g.createLinearGradient(x,y,x+w,y+h);
gr.addColorStop(0,'#f0c080');gr.addColorStop(0.5,'#d89a58');gr.addColorStop(1,'#e8b070');
return gr;
}
function uiGem(g,x,y,r){
g.fillStyle='#f0cd6c';g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.closePath();g.fill();
g.fillStyle='#5fd0ff';g.beginPath();g.moveTo(x,y-r+3);g.lineTo(x+r-3,y);g.lineTo(x,y+r-3);g.lineTo(x-r+3,y);g.closePath();g.fill();
g.fillStyle='#fff';g.fillRect(x-2,y-3,2,2);
}
function uiFrame(g,x,y,w,h,gems){
g.fillStyle=goldGrad(g,x,y,w,h);chPath(g,x,y,w,h,14);g.fill();
g.fillStyle='#173a2e';chPath(g,x+4,y+4,w-8,h-8,11);g.fill();
g.fillStyle=stoneFill(g);chPath(g,x+7,y+7,w-14,h-14,9);g.fill();
g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+16,y+7,w-23,2);
g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+7,y+h-10,w-23,3);
if(gems){uiGem(g,x+w/2,y+2,9);uiGem(g,x+w/2,y+h-2,9);}
}
const UIK={main:['#ffe14a','#ffd21e','#ffb820','#2b1d1a','#2b1d1a'],sub:['#fffbea','#fff3d0','#f0dca8','#2b1d1a','#2b1d1a'],hov:['#ffffff','#fff8dc','#ffe9a8','#2b1d1a','#2b1d1a'],red:['#ff7a6a','#e8453a','#c8332a','#fff','#2b1d1a'],on:['#7ae09a','#4dc878','#35a860','#2b1d1a','#2b1d1a']};
function uiBtn(g,x,y,w,h,kind,label,fs,font){
const k=UIK[kind],n=Math.min(10,h/4);
const bw=h>50?4:2.5;g.fillStyle=k[4];rr(g,x,y,w,h,n+4);g.fill();
g.fillStyle=k[2];rr(g,x+bw,y+bw,w-bw*2,h-bw*2,n+2);g.fill();g.fillStyle=k[1];rr(g,x+bw,y+bw,w-bw*2,h-bw*2-Math.max(3,h*0.09),n+2);g.fill();
if(label){
g.font=(font?'400 '+fs+'px '+TITLEF:'400 '+fs+'px '+FONT);g.textAlign='center';g.textBaseline='middle';
g.fillStyle=k[3];g.fillText(label,x+w/2,y+h/2+1);
g.textAlign='left';g.textBaseline='alphabetic';
}
}
function uiHov(b){return pmx()>=b.x&&pmx()<=b.x+b.w&&pmy()>=b.y&&pmy()<=b.y+b.h;}
function uiAdd(id,x,y,w,h,kind,label,fs,font){
const b={x:x,y:y,w:w,h:h,id:id};obPush(b);
uiBtn(X,x,y,w,h,kind==='sub'&&uiHov(b)?'hov':kind,label,fs,font);
return b;
}
function uiText(t,x,y,fs,col,al,title){
X.font=title?'400 '+fs+'px '+TITLEF:'400 '+fs+'px '+FONT;X.textAlign=al||'left';X.fillStyle=col||PAR;X.fillText(t,x,y);X.textAlign='left';
}
function uiBig(g,i,cx,by,h){
const im=UIMG['big'+i];
if(!uiOk(im))return false;
const w=h*im.naturalWidth/im.naturalHeight;
g.drawImage(im,cx-w/2,by-h,w,h);
return true;
}
function uiHeroShadow(g,x,y,r){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,r,r*0.22,0,0,7);g.fill();}
function uiBack(dim){
X.fillStyle=INK;X.fillRect(-1000,-1600,3280,3920);
X.fillStyle=stoneFill(X);X.fillRect(-1000,-1600,3280,3920);
if(uiOk(UIMG.bg)&&dim<1){X.globalAlpha=1-dim;if(scene===0){if(TALL)X.drawImage(UIMG.bg,-1000,-240,2133,1200);else X.drawImage(UIMG.bg,-160,-110,1600,900);}else X.drawImage(UIMG.bg,0,0,1280,720);X.globalAlpha=1;}
}
