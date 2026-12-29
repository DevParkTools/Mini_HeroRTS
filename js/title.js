function drawTitleScene(){
ovBtns.length=0;
const tall=TALL;
uiBack(0);
let gr=X.createLinearGradient(0,0,720,0);
gr.addColorStop(0,'rgba(127,208,248,.0)');gr.addColorStop(0.62,'rgba(127,208,248,0)');gr.addColorStop(1,'rgba(127,208,248,0)');
X.fillStyle=gr;X.fillRect(0,-1000,720,2720);
gr=X.createLinearGradient(0,720,0,460);gr.addColorStop(0,'rgba(180,120,60,0)');gr.addColorStop(1,'rgba(180,120,60,0)');
X.fillStyle=gr;X.fillRect(0,460,1280,260);
const hs=tall?[[2,114,690,178],[3,404,690,178],[1,188,772,216],[0,330,778,226]]:[[2,590,660,300],[3,1180,664,300],[1,780,704,350],[0,1000,706,370]];
for(let i=0;i<hs.length;i++){
const q=hs[i],bob=Math.sin(T*1.6+i*1.7)*2;
uiHeroShadow(X,q[1],q[2]-6,q[3]*0.24);
uiBig(X,q[0],q[1],q[2]+bob,q[3]);
}
const ty=tall?70:196;
if(uiOk(UIMG.logo)){const lw=tall?520:470;X.drawImage(UIMG.logo,tall?52:14,tall?-74:14,lw*(tall?0.76:1),lw*(tall?0.76:1)*4/9);}
X.font='400 24px '+FONT;X.textAlign='left';X.lineJoin='round';X.lineWidth=7;X.strokeStyle=OUT;X.strokeText('점심시간 50분, 네 반이 맞붙는다',70,ty+(tall?66:58));X.fillStyle='#fff';X.fillText('점심시간 50분, 네 반이 맞붙는다',70,ty+(tall?66:58));X.textAlign='left';
const list=[['start','점심시간 시작',80,'main',34],['help','도움말',58,'sub',22],['settings','설정',58,'sub',22]];
if(saveOk)list.push(['load','이어하기',58,'sub',22]);
let y=tall?170:(saveOk?284:310);
for(let i=0;i<list.length;i++){
const q=list[i];uiAdd(q[0],64,y,370,q[2],q[3],q[1],q[4],true);y+=q[2]+14;
}
if(!IS_TOUCH)uiText('Enter 키로 바로 시작',68,690,16,'#2b1d1a');
}

function segRow(label,key,vals,names,cur,y,px,pw){
uiText(label,px+32,y+29,17,PAR);
const x0=px+(TALL?150:190),tw=pw-(TALL?172:222),cw=tw/vals.length;
for(let i=0;i<vals.length;i++)uiAdd('set:'+key+':'+i,x0+i*cw,y,cw-3,44,cur===i?'main':'sub',names[i],TALL?14:15);
}
function nearIdx(a,v){let r=0;for(let i=1;i<a.length;i++)if(Math.abs(a[i]-v)<Math.abs(a[r]-v))r=i;return r;}
