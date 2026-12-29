const VOLS=[0,0.25,0.5,0.75,1],SPDS=[0.75,1,1.5,2];
function drawSettings(){
uiBack(0.75);
ovBtns.length=0;
const pw=TALL?520:700,px=640-pw/2;
uiFrame(X,px,60,pw,600,true);
uiText('설정',px+32,116,32,GOLD,'left',true);
uiAdd('back',px+pw-142,82,110,44,'sub','돌아가기',15);
const vn=['0','25','50','75','100'];
segRow('소리','sound',[1,0],['켜짐','꺼짐'],opt.sound?0:1,150,px,pw);
segRow('배경음 크기','bv',VOLS,vn,nearIdx(VOLS,opt.bv),212,px,pw);
segRow('효과음 크기','sv',VOLS,vn,nearIdx(VOLS,opt.sv),274,px,pw);
segRow('게임 속도','spd',SPDS,['x0.75','x1','x1.5','x2'],nearIdx(SPDS,opt.spd),336,px,pw);
segRow('화면 방향','rot',[0,1,2],['자동','가로','세로'],ROT,398,px,pw);
segRow('적 AI 난이도','diff',[0,1,2,3],['쉬움','보통','어려움','악몽'],opt.diff,460,px,pw);
uiText('난이도는 다음 대전부터 적용됩니다',px+32,542,14,MUT);
}
function setPick(key,i){
if(key==='sound')setSound(i===0);
else if(key==='bv'||key==='sv'){opt[key]=VOLS[i];applyVol();try{localStorage.setItem('cf_vol',JSON.stringify({b:opt.bv,s:opt.sv}));}catch(er){}}
else if(key==='spd')opt.spd=SPDS[i];
else if(key==='rot'){ROT=i;try{localStorage.setItem('cf_rot',String(ROT));}catch(er){}LAY.w=0;layoutCheck();}
else opt.diff=i;
}
