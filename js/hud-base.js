const hudBase=mk(3600,360);
hudBase.g.scale(2,2);
let hudBaseW=0;
const cardBase=mk(692,360);
cardBase.g.scale(2,2);
function cardBaseBuild(){
const g=cardBase.g;
g.fillStyle=stoneFill(g);g.fillRect(0,0,346,180);
g.fillStyle=GOLD;g.fillRect(0,0,346,4);g.fillRect(0,0,4,180);
hudPanel(g,8,10,330,162);
}
function hudBaseBuild(){
cardBaseBuild();
const g=hudBase.g,ex=rex();
hudBaseW=TALL?-W:COMPACT?W+10000:W;
g.clearRect(0,0,1800,180);
g.fillStyle=stoneFill(g);g.fillRect(0,0,W,180);
g.fillStyle=vgrad(g,0,6,'#fbe7a1','#c8902c','#6e4a12');g.fillRect(0,0,W,5);
g.fillStyle='#173a2e';g.fillRect(0,5,W,2);
hudPanel(g,8,10,184,162);hudPanel(g,200,10,120,162);hudPanel(g,328,10,(TALL?464:478)+ex,162);if(!TALL)hudPanel(g,812+ex,10,124,162);if(!TALL&&!COMPACT)hudPanel(g,938+ex,7,336,168);
uiGem(g,100,9,8);if(!TALL)uiGem(g,1107+ex,9,8);
}
