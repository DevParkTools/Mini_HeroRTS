function flagDraw(g,x,y,col,ph){
const wv=Math.sin(T*4+ph)*3;
g.lineCap='round';
g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-34);g.stroke();
g.beginPath();g.moveTo(x,y-34);g.lineTo(x+26,y-29+wv);g.lineTo(x+22,y-20+wv*0.6);g.lineTo(x,y-16);g.closePath();P(g,col,1.6);
}

const auraB=X.createRadialGradient(0,0,2,0,0,46);
auraB.addColorStop(0,'rgba(140,200,255,.55)'); auraB.addColorStop(1,'rgba(140,200,255,0)');
const auraR=X.createRadialGradient(0,0,2,0,0,46);
auraR.addColorStop(0,'rgba(255,80,60,.5)'); auraR.addColorStop(1,'rgba(255,80,60,0)');
const spellG=X.createRadialGradient(0,0,2,0,0,70);
spellG.addColorStop(0,'rgba(255,235,150,.85)'); spellG.addColorStop(1,'rgba(255,200,80,0)');
const beamG=X.createLinearGradient(-34,0,34,0);
beamG.addColorStop(0,'rgba(255,240,170,0)'); beamG.addColorStop(0.5,'rgba(255,252,220,.95)'); beamG.addColorStop(1,'rgba(255,240,170,0)');
const buffG=X.createRadialGradient(0,0,2,0,0,60);
buffG.addColorStop(0,'rgba(255,190,80,.5)'); buffG.addColorStop(1,'rgba(255,190,80,0)');

function aura(g,x,y,grad,k){
g.save();g.translate(x,y);g.scale(k,k);g.globalAlpha=0.75+0.25*Math.sin(T*3);
g.fillStyle=grad;g.beginPath();g.arc(0,0,46,0,7);g.fill();
g.restore();
}
function flame(g,x,y,s,c1,c2){
const f=1+Math.sin(T*9+x*0.7)*0.18;
g.beginPath();g.moveTo(x-3*s,y);g.quadraticCurveTo(x-4*s,y-8*s*f,x,y-15*s*f);g.quadraticCurveTo(x+4*s,y-8*s*f,x+3*s,y);g.closePath();P(g,c1,1);
g.beginPath();g.moveTo(x-1.5*s,y);g.quadraticCurveTo(x-2*s,y-5*s*f,x,y-9*s*f);g.quadraticCurveTo(x+2*s,y-5*s*f,x+1.5*s,y);g.closePath();g.fillStyle=c2;g.fill();
}
