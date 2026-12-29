let lastMs=0;
const CUR_ATK='url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'32\' height=\'32\'><circle cx=\'16\' cy=\'16\' r=\'9\' fill=\'none\' stroke=\'black\' stroke-width=\'5\'/><circle cx=\'16\' cy=\'16\' r=\'9\' fill=\'none\' stroke=\'%23ff4a3a\' stroke-width=\'2.6\'/><path d=\'M16 2V10M16 22V30M2 16H10M22 16H30\' stroke=\'black\' stroke-width=\'5\'/><path d=\'M16 2V10M16 22V30M2 16H10M22 16H30\' stroke=\'%23ff4a3a\' stroke-width=\'2.6\'/></svg>") 16 16,crosshair';
const CUR_GATHER='url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'32\' height=\'32\'><path d=\'M8 27L21 9\' stroke=\'black\' stroke-width=\'6\'/><path d=\'M8 27L21 9\' stroke=\'%23b8844a\' stroke-width=\'3\'/><path d=\'M11 8Q22 4 28 15\' fill=\'none\' stroke=\'black\' stroke-width=\'6\'/><path d=\'M11 8Q22 4 28 15\' fill=\'none\' stroke=\'%23ffd24a\' stroke-width=\'3\'/></svg>") 16 16,cell';
let curName='',curT=0,hovE=null;
function setCursor(n,v){if(n!==curName){curName=n;cv.style.cursor=v;}}
function updateCursor(){
if(scene!==1||!G||G.paused||G.over||ms.touch||!ms.inside){hovE=null;setCursor('d','default');return;}
if(ms.y>=VH){hovE=null;setCursor('d','default');return;}
if(T-curT>=0.08){curT=T;hovE=pick(ms.wx,ms.wy);}
if(G.build){setCursor('b','cell');return;}
if(targeting()){setCursor('a',CUR_ATK);return;}
const e=hovE;
if(!e){setCursor('d','default');return;}
let hasU=false,hasW=false;
for(let i=0;i<G.sel.length;i++){const q=G.sel[i];if(q.isU&&q.team===0){hasU=true;if(q.k==='worker')hasW=true;}}
if(hasU&&e.team!==0&&(e.isU||e.isB)){setCursor('a',CUR_ATK);return;}
if(hasW&&(e.isM||e.alive)){setCursor('g',CUR_GATHER);return;}
if(e.team===0)setCursor('p','pointer');else setCursor('d','default');
}
function frame(t){
const rdt=(t-lastMs)/1000,dt=Math.min(0.05,rdt);
lastMs=t;T=t/1000;
if(scene===1&&!G.paused&&rdt>0&&rdt<0.12){RSF+=(rdt-RSF)*0.05;if(RSF>0.027&&RSCAP>1&&T-RST>2){RSCAP=Math.max(1,RSCAP-0.25);RSD++;RSF=0.02;RST=T;setLayout();}else if(RSF<0.019&&RSCAP<2&&RSD<2&&T-RST>10){RSCAP+=0.25;RST=T;setLayout();}}
layoutCheck();X.setTransform(RS,0,0,RS,0,0);
if(scene===1){
if(TALL){X.fillStyle='#000';X.fillRect(0,0,W,H);}
camUpdate(dt);
updateCursor();
if(!VS&&!G.paused&&!G.over&&G.time-lastAuto>=90){lastAuto=G.time;autoSave();}
if(VS)vsFrame(dt);
else{const n=Math.ceil(opt.spd);for(let i=0;i<n;i++)updateGame(dt*opt.spd/n);}
drawWorld();
drawHud();
if(TALL)drawTouchPanel();
if(G.over&&G.overT<2.0){const va=Math.min(0.55,G.overT*0.3);const gr=X.createRadialGradient(W/2,VH/2,200,W/2,VH/2,Math.max(W,VH)*0.6);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,(G.over===1?'rgba(255,220,120,':'rgba(120,0,0,')+va.toFixed(3)+')');X.fillStyle=gr;X.fillRect(0,0,W,VH);}
drawInvShop();
if(G.paused||(G.over&&G.overT>2.0&&!VS)){dsBegin(2,false);drawOverlays();dsEnd();}else drawOverlays();
}else{
setCursor('d','default');
if(PORT){X.fillStyle='#000';X.fillRect(0,0,W,H);portMenu(dt);}
else{
dsBegin(2,true);
if(scene===0)drawTitleScene();
else if(scene===2)drawSettings();
else if(scene===4)drawSelect();
else if(scene===5)drawLoading(dt);
else drawHelp();
dsEnd();
}
}
requestAnimationFrame(frame);
}
