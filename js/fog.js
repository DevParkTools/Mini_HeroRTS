const FC=40,FW=Math.ceil(WW/FC),FH=Math.ceil(WH/FC);
const fogC=document.createElement('canvas'); fogC.width=FW; fogC.height=FH;
const fogG=fogC.getContext('2d');
const fogImg=fogG.createImageData(FW,FH);
const mfC=document.createElement('canvas'); mfC.width=FW; mfC.height=FH;
const mfG=mfC.getContext('2d');
const mfImg=mfG.createImageData(FW,FH);
let fogT=0,fogDirty=true;
function isNight(){const p=G.time%360;return p>=200&&p<340;}
function nightAmt(){const p=G.time%360;if(p<180||p>=360)return 0;if(p<200)return (p-180)/20;if(p<340)return 1;return 1-(p-340)/20;}
function fogReset(){
G.vis=new Uint8Array(FW*FH);G.exp=new Uint8Array(FW*FH);fogT=0;fogDirty=true;
}
function fogReveal(x,y,r){
const cx=(x/FC)|0,cy=(y/FC)|0,n=Math.ceil(r/FC),rr=r*r;
const x0=Math.max(0,cx-n),x1=Math.min(FW-1,cx+n),y0=Math.max(0,cy-n),y1=Math.min(FH-1,cy+n);
for(let j=y0;j<=y1;j++){
const dy=(j+0.5)*FC-y;
for(let i=x0;i<=x1;i++){
const dx=(i+0.5)*FC-x;
if(dx*dx+dy*dy<=rr){G.vis[j*FW+i]=1;G.exp[j*FW+i]=1;}
}
}
}
function fogUpdate(dt){
fogT-=dt;
if(fogT>0)return;
fogT=0.2;
G.vis.fill(0);
const m=nightAmt()>0.5?0.6:1;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===meT&&u.hp>0)fogReveal(u.x,u.y,u.sight*m*(inHG(u.x,u.y)?1.25:1));}
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===meT)fogReveal(b.x,b.y,b.k==='hall'?340*m:240*m);}
const d=fogImg.data;
for(let i=0;i<FW*FH;i++){
d[i*4]=24;d[i*4+1]=52;d[i*4+2]=44;
d[i*4+3]=G.vis[i]?0:(G.exp[i]?95:228);
const e=mfImg.data;e[i*4]=24;e[i*4+1]=52;e[i*4+2]=44;e[i*4+3]=G.vis[i]?0:(G.exp[i]?120:255);
}
fogG.putImageData(fogImg,0,0);
mfG.putImageData(mfImg,0,0);
}
function seen(x,y){return G.vis[((y/FC)|0)*FW+((x/FC)|0)]===1;}
function explored(x,y){return G.exp[((y/FC)|0)*FW+((x/FC)|0)]===1;}
function drawFog(g){
g.imageSmoothingEnabled=true;
g.drawImage(fogC,0,0,FW,FH,0,0,FW*FC,FH*FC);
}
function drawNight(g){
const a=nightAmt();
if(a<=0)return;
g.fillStyle='rgba(10,20,60,'+(0.32*a)+')';
g.fillRect(0,0,W,VH);
}
