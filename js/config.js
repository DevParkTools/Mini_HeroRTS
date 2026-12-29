const FONT='"Jua","Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
const OUT='#2b1d1a';
let T=0;
let scene=0;
const opt={bv:1,sv:1,spd:1,tut:false,sound:true,map:0,diff:1,pr:0,ar:1,pc:0,ac:1,hc:0,shake:1,vib:1,edge:1};
const PCOL=['#3a8aff','#ff4a3a','#2ee6b0','#9a4ad8','#ffb020','#3ddb4a','#ff7ac0','#d8d8d8'];
const HCM=[1,0.8,1.25];

function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function simR(){return vsNet?vsRand():Math.random();}
function simD(a,b){return a+simR()*(b-a);}
function rnd(a,b){return a+Math.random()*(b-a);}
function d2(ax,ay,bx,by){const dx=ax-bx,dy=ay-by;return dx*dx+dy*dy;}
