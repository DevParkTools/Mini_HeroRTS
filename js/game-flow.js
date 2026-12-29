function startGame(){
loadPR=opt.pr===4?(Math.random()*4)|0:opt.pr;
loadAR=opt.ar===4?(Math.random()*4)|0:opt.ar;
loadT=0;loadDone=false;scene=5;setBgm('battle',loadPR);
}

function beginGame(){
newGame(opt.diff,loadPR,loadAR);
lastAuto=0;
scene=1;
G.sel=[G.blds[0]];
setBgm('battle',G.race[0]);

}

function toTitle(){
scene=0;setBgm('title');
}
