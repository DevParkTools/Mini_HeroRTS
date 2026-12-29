DPQuality.onChange(setLayout);
let optPaused=false;
const optRow=(tab,type,label,k,o)=>Object.assign({tab,type,label,get:()=>type==='toggle'?!!opt[k]:opt[k],set:v=>{opt[k]=+v;}},o);
DPSettings.setup({
theme:{bg:'#fff3d0',text:'#2b1d1a',accent:'#ffd21e',accentText:'#2b1d1a',line:'#2b1d1a',off:'#d8c79a'},
onChange(){applyVol();saveOpt();},
onOpen(){if(scene===1&&!VS&&!G.over&&!G.paused){G.paused=true;optPaused=true;}},
onClose(){if(optPaused){optPaused=false;G.paused=false;}},
rows:[
optRow('sound','range','배경음','bv'),
optRow('sound','range','효과음','sv',{done:()=>sfx('click')}),
{tab:'sound',type:'toggle',label:'소리 끄기',get:()=>!opt.sound,set:v=>setSound(!v)},
optRow('screen','toggle','화면 흔들림','shake'),
DPGfx.row,
optRow('control','toggle','진동','vib',{when:()=>IS_TOUCH}),
optRow('control','toggle','가장자리 스크롤','edge',{when:()=>!IS_TOUCH,hint:'마우스를 화면 끝에 대면 지도가 움직입니다'}),
optRow('game','choice','게임 속도','spd',{options:[[.75,'0.75배'],[1,'1배'],[1.5,'1.5배'],[2,'2배']],when:()=>!VS}),
optRow('game','choice','난이도','diff',{options:[[0,'쉬움'],[1,'보통'],[2,'어려움'],[3,'악몽']],hint:'다음 판부터 적용됩니다',when:()=>!VS}),
{tab:'game',type:'button',label:'대전 그만두기',text:'나가기',danger:true,close:true,when:()=>!!VS,run:()=>mp.leave()}
]
});
