function hudDelta(h,cur){
if(h.l===undefined){h.l=cur;return 0;}
if(cur!==h.l){
const d=cur-h.l;
if(T<h.u&&(d>0)===(h.a>0))h.a+=d;else h.a=d;
h.u=T+1.6;h.l=cur;
}
return T<h.u?h.a:0;
}
function hudDeltaDraw(g,h,d,x){
const al=Math.min(1,(h.u-T)/0.5);
g.globalAlpha=al;g.font='400 13px '+FONT;
g.fillStyle=d>0?'#7dff8a':'#ff7a6a';
g.fillText((d>0?'+':'')+d,x,21);
g.globalAlpha=1;g.font='400 16px '+FONT;
}
function drawBadge(g,x,y,n,r){
g.fillStyle='#d8322a';g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();
g.strokeStyle='#fff3c4';g.lineWidth=1.5;g.stroke();
g.fillStyle='#fff';g.font='400 '+Math.round(r*1.25)+'px '+FONT;g.textAlign='center';g.textBaseline='middle';
g.fillText(n>9?'9+':String(n),x,y+1);
}
