function rr(g,x,y,w,h,r){
g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
}

function P(g,fill,lw){
g.fillStyle=fill;g.fill();
g.lineWidth=lw||2;g.strokeStyle=OUT;g.lineJoin='round';g.stroke();
}
function box(g,x,y,w,h,fill,lw){g.beginPath();g.rect(x,y,w,h);P(g,fill,lw);}
function circ(g,x,y,r,fill,lw){g.beginPath();g.arc(x,y,r,0,7);P(g,fill,lw);}
function ell(g,x,y,rx,ry,fill,lw){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);P(g,fill,lw);}
function tri(g,ax,ay,bx,by,cx,cy,fill,lw){g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.lineTo(cx,cy);g.closePath();P(g,fill,lw);}
function poly(g,p,fill,lw){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();P(g,fill,lw);}

function shadow(g,x,y,r){
g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x+2,y+2,r,r*0.4,0,0,7);g.fill();
}
