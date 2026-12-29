const NC=40,NW=Math.ceil(WW/NC)+1,NH=Math.ceil(WH/NC)+1;
const nav=new Uint8Array(NW*NH);
let navDirty=true;
const navG=new Float32Array(NW*NH),navP=new Int32Array(NW*NH),navC=new Uint8Array(NW*NH),navOpen=[];
function navMark(x,y,r){
const x0=Math.max(0,((x-r)/NC)|0),x1=Math.min(NW-1,((x+r)/NC)|0),y0=Math.max(0,((y-r)/NC)|0),y1=Math.min(NH-1,((y+r)/NC)|0);
for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const dx=cx*NC+NC/2-x,dy=cy*NC+NC/2-y;if(dx*dx+dy*dy<r*r)nav[cy*NW+cx]=1;}
}
function navBuild(){
nav.fill(0);navDirty=false;
for(let cx=0;cx<NW;cx++)for(let cy=0;cy<NH;cy++){
const x=cx*NC+NC/2,y=cy*NC+NC/2,lx=(x-LAKE.x)/(LAKE.rx+14),ly=(y-LAKE.y)/(LAKE.ry+14);
if(lx*lx+ly*ly<1)nav[cy*NW+cx]=1;
}
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(t.alive)navMark(t.x,t.y,t.r+9);}
for(let i=0;i<G.mines.length;i++){const m=G.mines[i];navMark(m.x,m.y,m.r+12);}
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];navMark(b.x,b.y,b.r*0.9+16);}
navMark(G.shop.x,G.shop.y,G.shop.r+10);navMark(G.fountain.x,G.fountain.y,G.fountain.r+10);navMark(G.merc.x,G.merc.y,G.merc.r+10);
}
function navBlocked(x,y){
const cx=(x/NC)|0,cy=(y/NC)|0;
if(cx<0||cy<0||cx>=NW||cy>=NH)return true;
return nav[cy*NW+cx]===1;
}
function navClear(x0,y0,x1,y1,skipA,skipB){
const d=Math.hypot(x1-x0,y1-y0);
if(d<1)return true;
const n=Math.ceil(d/16);
for(let i=1;i<=n;i++){
const t=i/n,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t;
if(i*16<skipA)continue;
if(d-i*16<skipB)break;
if(navBlocked(px,py))return false;
}
return true;
}
function navFind(sx,sy,tx,ty){
if(navDirty)navBuild();
const sc=Math.min(NW-1,Math.max(0,(sx/NC)|0)),sr=Math.min(NH-1,Math.max(0,(sy/NC)|0));
let tc=Math.min(NW-1,Math.max(0,(tx/NC)|0)),tr=Math.min(NH-1,Math.max(0,(ty/NC)|0));
if(nav[tr*NW+tc]){
let best=1e9,bc=tc,br=tr;
for(let r=1;r<=6&&best>1e8;r++)for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){
const c=tc+dx,rr2=tr+dy;if(c<0||rr2<0||c>=NW||rr2>=NH||nav[rr2*NW+c])continue;
const dd=dx*dx+dy*dy;if(dd<best){best=dd;bc=c;br=rr2;}
}
if(best>1e8)return null;
tc=bc;tr=br;
}
const N=NW*NH;
navG.fill(1e9);navC.fill(0);navOpen.length=0;
const si=sr*NW+sc,ti=tr*NW+tc;
navG[si]=0;navP[si]=-1;navOpen.push(si);
const hf=function(i){const dx=Math.abs((i%NW)-tc),dy=Math.abs(((i/NW)|0)-tr);return (dx+dy)+(1.414-2)*Math.min(dx,dy);};
let it=0;
while(navOpen.length&&it<4000){
it++;
let bi=0,bf=1e9;
for(let k=0;k<navOpen.length;k++){const f=navG[navOpen[k]]+hf(navOpen[k]);if(f<bf){bf=f;bi=k;}}
const cur=navOpen[bi];navOpen[bi]=navOpen[navOpen.length-1];navOpen.pop();
if(cur===ti)break;
navC[cur]=1;
const cx=cur%NW,cy=(cur/NW)|0;
for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
if(!dx&&!dy)continue;
const nx=cx+dx,ny=cy+dy;
if(nx<0||ny<0||nx>=NW||ny>=NH)continue;
const ni=ny*NW+nx;
if(navC[ni]||(nav[ni]&&ni!==si))continue;
if(dx&&dy&&(nav[cy*NW+nx]||nav[ny*NW+cx]))continue;
const ng=navG[cur]+(dx&&dy?1.414:1);
if(ng<navG[ni]){if(navG[ni]>=1e9)navOpen.push(ni);navG[ni]=ng;navP[ni]=cur;}
}
}
if(navG[ti]>=1e9)return null;
const pts=[];
let c=ti;
while(c!==-1&&c!==si){pts.push({x:(c%NW)*NC+NC/2,y:((c/NW)|0)*NC+NC/2});c=navP[c];}
pts.reverse();
const out=[];
let ax=sx,ay=sy,i=0;
while(i<pts.length){
let j=pts.length-1;
while(j>i&&!navClear(ax,ay,pts[j].x,pts[j].y,0,0))j--;
out.push(pts[j]);ax=pts[j].x;ay=pts[j].y;i=j+1;
}
return out;
}
