const cv=document.getElementById('cv');
const X=cv.getContext('2d');
const DW=1280,DH=720,HK=1.125,HR=203;
let W=1280,H=720,VH=540,PORT=false,TALL=false,COMPACT=false,RS=1,RSCAP=2,RSF=0.0167,RSD=0,RST=0;
const IS_TOUCH=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const LAY={w:0,h:0};
const ROTN=['자동','가로 고정','세로 고정'];
let ROT=0,ROTD=false;
try{ROT=parseInt(localStorage.getItem('cf_rot'),10)||0;if(ROT<0||ROT>2)ROT=0;}catch(er){}
function layoutCheck(){
const vv=window.visualViewport;
const iw=Math.round((vv&&vv.width)||window.innerWidth||0),ih=Math.round((vv&&vv.height)||window.innerHeight||0);
if(iw&&ih&&(iw!==LAY.w||ih!==LAY.h)){const ow=W,oh=H;setLayout();if(typeof G!=='undefined'&&G&&scene===1)camTo(G.cam.x+ow/ZM/2,G.cam.y+270/ZM);}
}
function setLayout(){
const vv=window.visualViewport;
let iw=Math.round((vv&&vv.width)||window.innerWidth||document.documentElement.clientWidth||1280),ih=Math.round((vv&&vv.height)||window.innerHeight||document.documentElement.clientHeight||720);
LAY.w=iw;LAY.h=ih;
ROTD=(ROT===1&&ih>iw)||(ROT===2&&iw>ih);
const cs=cv.style;
if(ROTD){cs.width=ih+'px';cs.height=iw+'px';cs.transformOrigin='0 0';cs.transform='translateX('+iw+'px) rotate(90deg)';const t=iw;iw=ih;ih=t;}
else{cs.width='';cs.height='';cs.transformOrigin='';cs.transform='';}
const port=ih>iw*1.15;
if(port){W=1280;H=Math.max(1320,Math.min(3000,Math.round(1280*ih/iw)));VH=H-780;}
else if(iw*9>=ih*16){W=Math.max(1280,Math.min(1800,Math.round(720*iw/ih)));H=720;VH=540;}
else{W=1280;H=Math.max(720,Math.min(960,Math.round(1280*ih/iw)));VH=H-180;}
PORT=false;TALL=port;COMPACT=!port&&ih<500&&window.matchMedia('(pointer:coarse)').matches;RS=Math.max(1,Math.min(RSCAP,Math.round(Math.min(iw/W,ih/H)*(window.devicePixelRatio||1)*4)/4));cv.width=Math.round(W*RS);cv.height=Math.round(H*RS);X.setTransform(RS,0,0,RS,0,0);X.imageSmoothingQuality='medium';
if(window.__vigReady)rebuildVig();
}
setLayout();
let ZM=1;
function zmMin(){return Math.max(W/WW,VH/WH,0.6);}
function camClamp(){G.cam.x=clamp(G.cam.x,0,WW-W/ZM);G.cam.y=clamp(G.cam.y,0,WH-VH/ZM);}
function camTo(x,y){ZM=clamp(ZM,zmMin(),1.8);G.cam.x=clamp(x-W/ZM/2,0,WW-W/ZM);G.cam.y=clamp(y-VH/ZM/2,0,WH-VH/ZM);}
function setZoom(z,sx,sy){const wx=G.cam.x+sx/ZM,wy=G.cam.y+sy/ZM;ZM=clamp(z,zmMin(),1.8);G.cam.x=wx-sx/ZM;G.cam.y=wy-sy/ZM;camClamp();}
