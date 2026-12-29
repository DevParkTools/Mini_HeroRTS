let loadT=0,loadDone=false,loadPR=0,loadAR=0;
let saveOk=false,lastAuto=0,autoShow=0;
try{saveOk=!!(localStorage.getItem('cf_save')||localStorage.getItem('cf_auto'));}catch(er){}
function serG(){
const rgS=G.rg;G.rg=null;try{return serG0();}finally{G.rg=rgS;}}
function serG0(){
const ids=new Map(),list=[];
function enc(v){
if(v===null)return null;
const t=typeof v;
if(t==='number')return isFinite(v)?v:{n:String(v)};
if(t==='function'||t==='undefined')return {u:1};
if(t!=='object')return v;
let id=ids.get(v);
if(id!==undefined)return {r:id};
id=list.length;ids.set(v,id);list.push(null);
if(ArrayBuffer.isView(v))list[id]={t:v.constructor.name,d:Array.from(v)};
else if(Array.isArray(v)){const a=new Array(v.length);for(let i=0;i<v.length;i++)a[i]=enc(v[i]);list[id]={a:a};}
else{const o=[];const ks=Object.keys(v);for(let i=0;i<ks.length;i++)o.push([ks[i],enc(v[ks[i]])]);list[id]={o:o};}
return {r:id};
}
const root=enc(G);
return JSON.stringify({v:1,root:root,list:list,nid:nid,map:opt.map,zm:ZM});
}
function desG(s){
const j=JSON.parse(s),list=j.list,objs=new Array(list.length);
for(let i=0;i<list.length;i++){
const e=list[i];
if(e.t)objs[i]=new self[e.t](e.d);
else if(e.a)objs[i]=new Array(e.a.length);
else objs[i]={};
}
function dec(x){
if(x===null||typeof x!=='object')return x;
if(x.r!==undefined)return objs[x.r];
if(x.n!==undefined)return Number(x.n);
return undefined;
}
for(let i=0;i<list.length;i++){
const e=list[i];
if(e.a){for(let k=0;k<e.a.length;k++)objs[i][k]=dec(e.a[k]);}
else if(e.o){for(let k=0;k<e.o.length;k++){const v=dec(e.o[k][1]);if(v!==undefined)objs[i][e.o[k][0]]=v;}}
}
return {g:objs[j.root.r],nid:j.nid,map:j.map,zm:j.zm};
}
function saveGame(){
if(!G||G.over)return;
try{localStorage.setItem('cf_save',serG());localStorage.setItem('cf_save_ts',String(Date.now()));saveOk=true;say('저장되었습니다');sfx('lvl');}
catch(er){say('저장 실패 (저장 공간 부족)');sfx('err');}
}
function autoSave(){
if(scene!==1||!G||G.over||VS)return;
try{localStorage.setItem('cf_auto',serG());localStorage.setItem('cf_auto_ts',String(Date.now()));saveOk=true;autoShow=T+2.2;}catch(er){}
}
function loadGame(){
let s=null,fromAuto=false;
try{
const ts=+(localStorage.getItem('cf_save_ts')||0),ta=+(localStorage.getItem('cf_auto_ts')||0);
if(ta>ts&&localStorage.getItem('cf_auto')){s=localStorage.getItem('cf_auto');fromAuto=true;}
else s=localStorage.getItem('cf_save')||localStorage.getItem('cf_auto');
}catch(er){}
if(!s){return false;}
let r;
try{r=desG(s);}catch(er){return false;}
opt.map=r.map;
if(terrMap!==opt.map){applyMap(opt.map);buildTerrain();terrMap=opt.map;}
G=r.g;nid=r.nid;ZM=r.zm;spriteClear();buildRaceGround();
G.paused=false;
navDirty=true;fogDirty=true;
rebuildGrid();
scene=1;
setBgm('battle',G.race[0]);
audioInit();
say(fromAuto?'불러오기 완료 (자동 저장)':'불러오기 완료');lastAuto=G.time;
return true;
}
