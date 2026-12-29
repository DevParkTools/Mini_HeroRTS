'use strict';
let VS=null,vsNet=false,vsCtx=0,vsSwap=false,meT=0,vsPicked=null,vsQ=[];
function vsRand(){
G.simS=(G.simS+0x6D2B79F5)|0;
let t=Math.imul(G.simS^(G.simS>>>15),1|G.simS);
t=(t+Math.imul(t^(t>>>7),61|t))^t;
return ((t^(t>>>14))>>>0)/4294967296;
}
function vsTurn(){
const sw=function(a){const x=a[0];a[0]=a[1];a[1]=x;};
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team<2)u.team^=1;}
for(let i=0;i<G.blds.length;i++)G.blds[i].team^=1;
for(let i=0;i<G.fx.length;i++){const f=G.fx[i];if(f.team<2)f.team^=1;}
sw(G.race);sw(G.col);sw(G.res);sw(G.popCap);sw(G.popUsed);sw(G.up);sw(G.hfree);
const h=G.hv;G.hv=G.hv2;G.hv2=h;
if(G.over)G.over=3-G.over;
meT^=1;vsSwap=!vsSwap;
}
function vsAs(t,fn){
if(!vsNet){fn();return;}
if(t)vsTurn();
vsCtx++;
fn();
vsCtx--;
if(t)vsTurn();
}
function vsPush(c){vsQ.push(c);}
function vsById(id){
if(!id)return null;
const l=[G.units,G.blds,G.mines,G.trees];
for(let k=0;k<4;k++)for(let i=0;i<l[k].length;i++)if(l[k][i].id===id)return l[k][i];
return null;
}
