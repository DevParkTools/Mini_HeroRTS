function saveOpt(){
try{localStorage.setItem('cf_vol',JSON.stringify({b:opt.bv,s:opt.sv,m:opt.sound?0:1,spd:opt.spd,diff:opt.diff,shake:opt.shake,vib:opt.vib,edge:opt.edge}));}catch(er){}
}
