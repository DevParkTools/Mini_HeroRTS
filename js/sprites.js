function mb(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const R=mb(20261104);

const BLS={},BLN={worker:[],foot:[],archer:[],knight:[],priest:[],mage:[],siege:[],flyer:[],hero:[]},BLB={hall:[],rax:[],farm:[],altar:[],tavern:[],tower:[]},BLSH={hall:100,rax:60,farm:56,altar:46,tavern:52,tower:28},BLT=[],BLUA={dir:0,wp:0,mv:false,sw:0};
let blReady=false;
for(const k in BLN)for(let r=0;r<4;r++){if(k==='hero')for(let h=0;h<3;h++)BLN.hero.push('hero_'+r+'_'+h);else BLN[k].push(k+'_'+r);}
for(const k in BLB)for(let r=0;r<4;r++)BLB[k].push('b_'+k+'_'+r);
for(let v=0;v<2;v++)for(let i=0;i<3;i++)BLT.push('tree_'+v+'_'+i);
function blDraw(g,n,f,x,y,s){
const a=BLS[n];
if(!a)return false;
const q=a.f[f];
if(!q)return false;
g.drawImage(a.im,q[0],q[1],q[2],q[3],x+q[4]*0.5*s,y+q[5]*0.5*s,q[2]*0.5*s,q[3]*0.5*s);
return true;
}
function blLoad(){
let left=Object.keys(BLD).length;
const end=()=>{
if(--left)return;
blReady=true;
PTC.clear();spriteClear();
for(const k in ICC)delete ICC[k];
buildTerrain();
};
for(const k in BLD){
const im=new Image();
im.onload=()=>{BLS[k]={im:im,f:BLD[k].f};end();};
im.onerror=end;
im.src=BLD[k].u;
}
}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return {c:c,g:c.getContext('2d')};}
