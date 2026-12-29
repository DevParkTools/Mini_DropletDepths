let vigK='',vigG=null;
window.addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code.indexOf('Arrow')===0||e.code==='Space'||e.code==='Tab')e.preventDefault();
  if(!e.repeat)onKey(e.code);
});
window.addEventListener('keyup',e=>{keys[e.code]=false;});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;pauseGame();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame();});
cv.addEventListener('pointerdown',e=>{
  e.preventDefault();initAudio();
  if(e.pointerType==='touch'&&!touchSeen){touchSeen=true;if(SET.ctrl==='auto'&&!isTouch)resize();}
  try{cv.setPointerCapture(e.pointerId);}catch(err){}
  kbFocus=false;
  if(state==='play'){playDown(e.pointerId,e.pointerType,e.clientX,e.clientY);return;}
  ptr={id:e.pointerId,sx:e.clientX,sy:e.clientY,drag:false,a:areaAt(e.clientX,e.clientY)};
  ptr.st=ptr.a?ptr.a.y:0;
});
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){mouse.d=true;mouse.x=e.clientX;mouse.y=e.clientY;}});
window.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')mouse.d=false;});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mouse.x=e.clientX;mouse.y=e.clientY;}});
cv.addEventListener('pointermove',e=>{
  if(state==='play'){playMove(e.pointerId,e.clientX,e.clientY);return;}
  if(ptr&&ptr.id===e.pointerId){
    if(!ptr.drag&&Math.abs(e.clientY-ptr.sy)>8)ptr.drag=true;
    if(ptr.drag&&ptr.a)ptr.a.y=Math.max(0,Math.min(ptr.a.max,ptr.st-(e.clientY-ptr.sy)));
  }else if(e.pointerType==='mouse'){
    for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(h.vis&&e.clientX>=h.x&&e.clientX<=h.x+h.w&&e.clientY>=h.y&&e.clientY<=h.y+h.h){focusI=i;break;}}
  }
});
cv.addEventListener('pointerup',e=>{e.preventDefault();pointerEnd(e,true);endStick(e.pointerId);});
cv.addEventListener('pointercancel',e=>{pointerEnd(e,false);endStick(e.pointerId);});
cv.addEventListener('wheel',e=>{
  e.preventDefault();
  const a=areaAt(e.clientX,e.clientY)||areas[0];
  if(a)a.y=Math.max(0,Math.min(a.max,a.y+e.deltaY));
},{passive:false});
cv.addEventListener('contextmenu',e=>{e.preventDefault();});
let artOK=false;
loadFonts();
resize();
loadArt();
requestAnimationFrame(loop);
