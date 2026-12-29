const ICI={};
function itemArt(i){
let c=ICI[i];
if(c)return c;
const m=mk(64,64),g=m.g,it=ITEMS[i];
icFrame(g,it.use?'unit':'gold');
g.lineCap='round';
const cl=it.col;
if(it.use==='heal'||it.use==='mana'||it.use==='haste'){
box(g,26,10,12,10,'#d8c9a0',1.6);box(g,29,6,6,6,'#8a5a30',1.4);
g.beginPath();g.moveTo(26,20);g.quadraticCurveTo(10,28,12,44);g.quadraticCurveTo(14,58,32,58);g.quadraticCurveTo(50,58,52,44);g.quadraticCurveTo(54,28,38,20);g.closePath();P(g,cl,2.2);
g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(22,38,3,8,0.3,0,7);g.fill();
}else if(it.use==='blast'||it.use==='portal'){
box(g,12,16,40,32,'#e8d8a8',2);g.fillStyle=it.use==='portal'?'#2a6ac0':'#b23a2a';g.fillRect(12,28,40,6);circ(g,32,31,7,it.use==='portal'?it.col:'#ffb040',1.6);
}else if(it.atk){
if(i===8){limb(g,32,56,32,14,5,'#7b5230');g.beginPath();g.moveTo(34,10);g.lineTo(54,6);g.lineTo(52,34);g.lineTo(34,28);g.closePath();P(g,'#cfd4de',2);g.beginPath();g.moveTo(30,10);g.lineTo(10,6);g.lineTo(12,34);g.lineTo(30,28);g.closePath();P(g,'#cfd4de',2);}
else icSword(g,14,54,50,14,5);
}else if(it.def){icShield(g,32,32,18,22,i===9?'#8a909c':'#c9a35a','#f0e6a0');}
else if(it.spd){g.beginPath();g.moveTo(14,18);g.lineTo(34,18);g.lineTo(34,36);g.lineTo(54,40);g.lineTo(54,52);g.lineTo(14,52);g.closePath();P(g,cl,2.2);box(g,14,48,40,6,'#5a3a1a',1.4);}
else if(it.hp){g.beginPath();g.moveTo(32,54);g.quadraticCurveTo(6,34,16,18);g.quadraticCurveTo(26,8,32,22);g.quadraticCurveTo(38,8,48,18);g.quadraticCurveTo(58,34,32,54);g.closePath();P(g,'#ff6a8a',2.2);g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(22,22,4,6,-0.5,0,7);g.fill();}
else if(it.mana){circ(g,32,32,18,cl,2.4);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(25,24,6,8,-0.6,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.beginPath();g.arc(32,32,12,0.4,2.2);g.stroke();}
else if(it.rg){g.strokeStyle=OUT;g.lineWidth=9;g.beginPath();g.arc(32,36,16,0,7);g.stroke();g.strokeStyle='#f0c850';g.lineWidth=5;g.stroke();circ(g,32,18,7,cl,2);}
else circ(g,32,32,16,cl,2.4);
icBevel(g);
ICI[i]=m.c;
return m.c;
}
