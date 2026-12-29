function camUpdate(dt){
let dx=0,dy=0;
if(keys.ArrowLeft)dx-=1;if(keys.ArrowRight)dx+=1;if(keys.ArrowUp)dy-=1;if(keys.ArrowDown)dy+=1;
if(ms.down&&ms.boxing&&!ms.touch&&G){ms.sx=(ms.awx-G.cam.x)*ZM;ms.sy=(ms.awy-G.cam.y)*ZM;}
if(opt.edge&&!DPSettings.isOpen&&ms.inside&&!ms.touch&&(!ms.down||ms.boxing)&&!ms.mm){
if(ms.x<20)dx-=1;if(ms.x>W-20)dx+=1;if(ms.y<14)dy-=1;if(ms.y>H-14)dy+=1;
}
if(dx||dy){
G.cam.x+=dx*820*dt/ZM;G.cam.y+=dy*820*dt/ZM;camClamp();
}
}
