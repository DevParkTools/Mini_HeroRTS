const HELPC=[
['마우스와 선택',[['좌클릭','선택, 드래그로 박스 선택'],['더블클릭','같은 종류 선택'],['우클릭','이동, 공격, 채집, 집결지'],['Shift','추가 선택, 명령 예약'],['Ctrl+숫자','부대 지정'],['Tab','하위 부대 전환'],['F1~F3','대장 선택'],['Space','대장 위치로'],['Backspace','교실로']]],
['명령',[['A','공격 이동'],['S / H','정지 / 사수'],['B','건설'],['Q W E R','대장 스킬'],['O','스킬 배우기'],['D / N / J','태세, 자동 침묵, 정화'],['Z X C V F G','소지품 사용'],['[ ]','게임 속도'],['F10 / Esc','메뉴']]],
['모바일',[['드래그','화면 이동'],['탭','선택, 이동, 공격'],['길게 끌기','박스 선택'],['두 손가락','화면 이동, 확대'],['일꾼','노는 일꾼 선택'],['지정','부대 저장'],['길게 누름','소지품 버리기·주기·팔기']]]];
const HELPS=[['1. 자원 모으기','일꾼으로 동전과 책상을 모읍니다'],['2. 돗자리 짓기','인원 한도를 늘립니다'],['3. 훈련소와 방송실','친구들을 뽑고 대장을 부릅니다'],['4. 상대 교실 공격','건물을 모두 부수면 승리']];
function helpCol(c,x,y,step){
uiText(c[0],x,y,20,PAR,'left',true);
for(let i=0;i<c[1].length;i++){
const q=c[1][i],ry=y+16+i*step;
X.fillStyle='#173a2e';X.fillRect(x,ry,100,22);X.fillStyle=GOLD;X.fillRect(x,ry+22,100,3);
uiText(q[0],x+50,ry+16,12,PAR,'center');
uiText(q[1],x+112,ry+17,14,PAR);
}
}
function drawHelp(){
uiBack(0.8);
ovBtns.length=0;
if(TALL){
uiFrame(X,400,-150,480,1020,true);
uiText('도움말',432,-92,32,GOLD,'left',true);
uiAdd('back',738,-128,110,44,'sub','돌아가기',15);
helpCol(HELPC[2],432,-36,31);helpCol(HELPC[0],432,218,31);helpCol(HELPC[1],432,538,31);
return;
}
uiFrame(X,64,40,1152,440,true);
uiText('도움말',96,98,32,GOLD,'left',true);
uiAdd('back',1074,62,110,44,'sub','돌아가기',15);
for(let i=0;i<3;i++)helpCol(HELPC[i],96+i*372,140,30);
uiText('처음이라면 이 순서로',64,522,20,PAR,'left',true);
for(let i=0;i<4;i++){
const x=64+i*290;
X.fillStyle=stoneFill(X);X.fillRect(x,540,280,76);X.fillStyle=GOLD;X.fillRect(x,540,280,3);
uiText(HELPS[i][0],x+16,570,16,PAR);uiText(HELPS[i][1],x+16,596,14,MUT);
}
uiText('동네 꼬마와 교감쌤은 경험치와 동전을 주고, 안개 속 적은 보이지 않습니다. 고지대는 시야가 넓고 원거리 공격이 덜 맞습니다.',640,652,14,MUT,'center');
}
