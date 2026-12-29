function drawOverlays(){
ovBtns.length=0;
if(G.paused&&G.confirm){
panelBox(X,430,190,420,300,'확인');
X.fillStyle='#e8d9b0';X.font='400 18px '+FONT;X.textAlign='center';
X.fillText(G.confirm==='retry'?'현재 판을 버리고 다시 시작할까요?':'타이틀로 나갈까요?',640,290);
X.font='400 15px '+FONT;X.fillStyle='#bfa77a';
X.fillText('저장하지 않은 진행은 사라집니다',640,322);X.textAlign='left';
const cy={x:470,y:370,w:160,h:52,id:'cyes'},cn={x:650,y:370,w:160,h:52,id:'cno'};
obPush(cy,cn);drawBtn(X,cy,'예',false);drawBtn(X,cn,'아니오',false);
}else if(G.paused){
panelBox(X,430,132,420,420,'일시정지');
const a={x:480,y:210,w:320,h:58,id:'resume'},sv={x:480,y:280,w:154,h:48,id:'save'},ld={x:646,y:280,w:154,h:48,id:'load'},b={x:480,y:340,w:320,h:48,id:'sound'},c={x:480,y:400,w:320,h:48,id:'pretry'},d={x:480,y:460,w:320,h:48,id:'ptitle'};
obPush(a,sv,ld,b,c,d);
uiBtn(X,a.x,a.y,a.w,a.h,'main','계속하기',22,true);drawBtn(X,sv,'저장',false);drawBtn(X,ld,'불러오기',false);drawBtn(X,b,'소리  '+(opt.sound?'켜짐':'꺼짐'),opt.sound);drawBtn(X,c,'다시 시작',false);uiBtn(X,d.x,d.y,d.w,d.h,'red','타이틀로',19);
}else if(G.over&&G.overT>2.0){
drawResult();
}}
