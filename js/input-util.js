function targeting(){
const m=G.cmdMode;
return !!G.build||m==='q'||m==='r'||m==='amove'||m==='move'||m==='patrol'||m==='item'||m==='ground';
}
function dragThr(){
const cw=cv.getBoundingClientRect().width;
return (ms.touch?14:5)*(W/(cw||W));
}
function pt(e){
const r=cv.getBoundingClientRect(),lw=r.width,lh=r.height,lx=e.clientX-r.left,ly=e.clientY-r.top;
const k=Math.min(lw/W,lh/H);
const ox=(lw-W*k)/2,oy=(lh-H*k)/2;
const q={x:(lx-ox)/k,y:(ly-oy)/k};
const m=ptMode();
if(m)return dsInv(q.x,q.y,m);
return q;
}
