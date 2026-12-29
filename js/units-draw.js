function peasant(g,x,y,ph,col,skin,work){
const sw=work?Math.sin(T*9+ph):0.25;
g.save();g.translate(x,y);g.scale(1.35,1.35);
shadow(g,0,0,9);
box(g,-4.5,-8,4,8,'#5a4632',1.2);box(g,0.5,-8,4,8,'#5a4632',1.2);
g.translate(0,Math.abs(sw)*-0.8);
box(g,-6,-20,12,13,col,1.4);
box(g,-6,-11,12,3,'#6b4a22',1);
circ(g,0,-25,6,skin,1.4);
g.beginPath();g.arc(0,-26,6.6,Math.PI,0);P(g,'#8a5a30',1.4);
box(g,-8.5,-27,17,2.5,'#8a5a30',1);
g.save();g.translate(7,-16);g.rotate(-0.9+sw*0.9);
g.lineCap='round';
g.strokeStyle=OUT;g.lineWidth=4.5;g.beginPath();g.moveTo(0,4);g.lineTo(0,-16);g.stroke();
g.strokeStyle='#8a6038';g.lineWidth=2.5;g.stroke();
g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-6,-15);g.lineTo(6,-15);g.stroke();
g.strokeStyle='#c4c9d4';g.lineWidth=2;g.stroke();
g.restore();
g.restore();
}

function footman(g,x,y,ph){
const b=Math.sin(T*3+ph)*0.8;
g.save();g.translate(x,y);g.scale(1.4,1.4);
shadow(g,0,0,11);
box(g,-5.5,-9,5,9,'#4a3a30',1.2);box(g,0.5,-9,5,9,'#4a3a30',1.2);
box(g,-6.5,-3.5,6.5,3.5,'#2c2018',1.2);box(g,0,-3.5,6.5,3.5,'#2c2018',1.2);
g.translate(0,b);
box(g,-7.5,-22,15,14,'#3b6fd8',1.5);
g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-6.5,-21,5,12);
g.fillStyle='#f0c850';g.fillRect(-1,-21,2,10);
box(g,-7.5,-11,15,3.5,'#6b4a22',1.2);
circ(g,-8.5,-21,4.2,'#d7dcec',1.3);circ(g,8.5,-21,4.2,'#d7dcec',1.3);
circ(g,0,-28,7.5,'#d7dcec',1.6);
box(g,-5,-29.5,10,3,'#1f1826',1);
tri(g,-1.8,-35,0,-43,2.8,-35,'#d83a3a',1);
g.beginPath();g.ellipse(-12,-14,6.5,9,0,0,7);P(g,'#2a4fa8',1.8);
circ(g,-12,-14,2.6,'#f0c850',1);
g.lineCap='round';
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(11,-7);g.lineTo(11,-34);g.stroke();
g.strokeStyle='#f4f6ff';g.lineWidth=3;g.stroke();
box(g,7.5,-10,7,2.6,'#f0c850',1);
g.restore();
}

function brute(g,x,y,ph,sc,hn){
const b=Math.sin(T*3+ph);
g.save();g.translate(x,y);g.scale(sc,sc);
shadow(g,0,0,14);
box(g,-7.5,-10,6.5,10,'#3f3027',1.3);box(g,1,-10,6.5,10,'#3f3027',1.3);
g.translate(0,b);
box(g,-10,-31,20,22,'#5f8545',1.7);
g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-9,-30,6,19);
box(g,-10,-12,20,5,'#6b4a2e',1.2);
g.lineCap='round';
g.strokeStyle='#3a2a1e';g.lineWidth=3;g.beginPath();g.moveTo(-9,-30);g.lineTo(8,-13);g.stroke();
circ(g,-12.5,-29,6,'#4a392c',1.5);circ(g,12.5,-29,6,'#4a392c',1.5);
tri(g,-16,-33,-12.5,-43,-9,-33,'#b8bcc8',1);tri(g,9,-33,12.5,-43,16,-33,'#b8bcc8',1);
circ(g,0,-38,8.5,'#719d51',1.7);
box(g,-7,-41.5,14,3,'#37562a',1);
g.fillStyle='#ffe27a';g.fillRect(-4.5,-39,2.5,2.2);g.fillRect(2,-39,2.5,2.2);
g.fillStyle='#2b1a10';g.fillRect(-4,-34,8,2);
tri(g,-5.5,-32.5,-4.2,-39,-2,-32.5,'#f3eedd',1);tri(g,5.5,-32.5,4.2,-39,2,-32.5,'#f3eedd',1);
if(hn){
g.strokeStyle=OUT;g.lineWidth=5;
g.beginPath();g.moveTo(-6,-44);g.quadraticCurveTo(-17,-47,-14,-60);g.moveTo(6,-44);g.quadraticCurveTo(17,-47,14,-60);g.stroke();
g.strokeStyle='#efe9d6';g.lineWidth=3;g.stroke();
}
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(15,-6);g.lineTo(21,-42);g.stroke();
g.strokeStyle='#7b5230';g.lineWidth=3;g.stroke();
g.beginPath();g.moveTo(19,-44);g.lineTo(31,-49);g.lineTo(30,-33);g.lineTo(20,-37);g.closePath();P(g,'#aeb4c0',1.5);
g.restore();
}

function chief(g,x,y,ph){
aura(g,x,y-34,auraR,1.7);
brute(g,x,y,ph,2.1,true);
}

function hero(g,x,y,ph){
const b=Math.sin(T*2.6+ph)*0.9,sw=Math.sin(T*2)*2.5;
aura(g,x,y-34,auraB,1.5);
g.save();g.translate(x,y);g.scale(1.8,1.8);
shadow(g,0,0,14);
g.beginPath();g.moveTo(-9,-30);g.lineTo(9,-30);g.lineTo(15+sw,-3);g.lineTo(-15+sw,-3);g.closePath();P(g,'#2a4fa8',1.6);
box(g,-6,-10,5.5,10,'#7e8aa8',1.3);box(g,0.5,-10,5.5,10,'#7e8aa8',1.3);
box(g,-7,-3.5,6.5,3.5,'#f0c850',1.2);box(g,0.5,-3.5,6.5,3.5,'#f0c850',1.2);
g.translate(0,b);
box(g,-9,-26,18,17,'#b9c9f2',1.6);
g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-8,-25,5,15);
box(g,-9,-12,18,3.5,'#f0c850',1.2);
g.fillStyle='#f0c850';g.fillRect(-1,-24,2,10);g.fillRect(-4.5,-21,9,2);
circ(g,-11,-25,5.5,'#f0c850',1.5);circ(g,11,-25,5.5,'#f0c850',1.5);
circ(g,0,-32,7.5,'#e8ecf8',1.6);
box(g,-5,-33.5,10,3.2,'#1c2038',1);
g.fillStyle='#7ad4ff';g.fillRect(-4,-33,3,1.8);g.fillRect(1,-33,3,1.8);
tri(g,-6,-37,-13,-47,-2.5,-39,'#f0c850',1.2);tri(g,6,-37,13,-47,2.5,-39,'#f0c850',1.2);
tri(g,-2.2,-38,0,-49,2.2,-38,'#f0c850',1.2);
g.beginPath();g.moveTo(-19,-22);g.lineTo(-9,-22);g.lineTo(-9,-12);g.quadraticCurveTo(-14,-4,-19,-12);g.closePath();P(g,'#2a4fa8',1.6);
g.fillStyle='#f0c850';g.fillRect(-15,-20,2,11);g.fillRect(-18,-17,8,2);
g.lineCap='round';
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(12,-4);g.lineTo(12,-42);g.stroke();
g.strokeStyle='#8a6038';g.lineWidth=3;g.stroke();
g.fillStyle='rgba(255,240,160,.5)';g.beginPath();g.arc(12.5,-47,13,0,7);g.fill();
box(g,5,-53,15,11,'#f0c850',1.6);
g.fillStyle='rgba(255,255,255,.5)';g.fillRect(6,-52,4,9);
g.restore();
}
