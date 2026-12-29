const WL=new Map();
function wrapLines(g,t,w){
const k=g.font+'|'+w+'|'+t;let r=WL.get(k);if(r)return r;
r=[];let line='';const ws=t.split(' ');
for(let i=0;i<ws.length;i++){
let wd=ws[i];
while(g.measureText(wd).width>w){let c=wd.length;while(c>1&&g.measureText(wd.substr(0,c)).width>w)c--;if(line){r.push(line);line='';}r.push(wd.substr(0,c));wd=wd.substr(c);}
const test=line?line+' '+wd:wd;
if(line&&g.measureText(test).width>w){r.push(line);line=wd;}else line=test;
}
if(line)r.push(line);
WL.set(k,r);return r;
}
const ms={x:0,y:0,wx:0,wy:0,down:false,sx:0,sy:0,drag:false,boxing:false,touch:false,inside:false,btn:0,boxMode:false};
const dl=[];
const cmds=[];
const selRects=[];
function byY(a,b){return a.y-b.y;}
