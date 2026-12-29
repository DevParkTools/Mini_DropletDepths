function dexKey(i){return i<IL?'p'+i:(i<IL+AL?'a'+(i-IL):'c'+(i-IL-AL));}
function readInput(){
  let x=0,y=0,ax=0,ay=0;
  if(keys.KeyA)x-=1;if(keys.KeyD)x+=1;if(keys.KeyW)y-=1;if(keys.KeyS)y+=1;
  const ms=SET.swap?sticks.r:sticks.l,as=SET.swap?sticks.l:sticks.r;
  if(ms.on){x+=ms.x;y+=ms.y;}
  const m=Math.hypot(x,y);if(m>1){x/=m;y/=m;}
  mvx=x;mvy=y;
  if(SET.kbm==='all'){
    if(keys.ArrowLeft)x-=1;if(keys.ArrowRight)x+=1;if(keys.ArrowUp)y-=1;if(keys.ArrowDown)y+=1;
    const m2=Math.hypot(x,y);if(m2>1){x/=m2;y/=m2;}mvx=x;mvy=y;
    if(keys.KeyJ)ax-=1;if(keys.KeyL)ax+=1;if(keys.KeyI)ay-=1;if(keys.KeyK)ay+=1;
    if(!ax&&!ay&&mouse.d){const dx=(mouse.x-OX)/S-P.x,dy=(mouse.y-OY)/S-HUD-P.y,dd=Math.hypot(dx,dy)||1;ax=dx/dd;ay=dy/dd;}
  }else{if(keys.ArrowLeft)ax-=1;if(keys.ArrowRight)ax+=1;if(keys.ArrowUp)ay-=1;if(keys.ArrowDown)ay+=1;}
  if(as.on){ax+=as.x;ay+=as.y;}
  aimx=ax;aimy=ay;
}
function layoutCtrl(){
  const br=Math.max(22,Math.min(32,SR*0.52));
  CT.br=br;
  if(portrait){CT.lx=Math.max(SR+12,W*0.2);CT.ly=H-ctrlH*0.56-SA.b*0.5;CT.by=H-br-10-SA.b;}
  else{CT.lx=Math.max(SR*1.3+6,OX/2)+SA.l*0.6;CT.ly=H-SR*1.3-6-SA.b;CT.by=H-br-8-SA.b;}
  CT.rx=W-CT.lx-(SA.r-SA.l)*0.6;
}
function drawSticks(){
  setScr();
  drawTips();
  if(touchUI){
    if(portrait){const pg=ctx.createLinearGradient(0,H-ctrlH,0,H);pg.addColorStop(0,'rgba(40,26,18,0.92)');pg.addColorStop(1,'rgba(14,9,6,0.96)');ctx.fillStyle=pg;ctx.fillRect(0,H-ctrlH,W,ctrlH);ctx.fillStyle='#ffd95a';ctx.fillRect(0,H-ctrlH,W,2);}
    const roles=SET.swap?['발사','이동']:['이동','발사'];
    ctx.lineWidth=3;
    for(let i=0;i<2;i++){
      const s=i?sticks.r:sticks.l,bx=i?CT.rx:CT.lx,by=CT.ly;
      ctx.globalAlpha=s.on?0.18:0.5;
      ctx.strokeStyle='#cfe8ff';ctx.fillStyle='rgba(180,210,255,0.12)';
      ctx.beginPath();ctx.arc(bx,by,SR,0,6.2832);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.arc(bx,by,SR*0.4,0,6.2832);ctx.stroke();
      if(s.on){
        ctx.globalAlpha=0.55;ctx.strokeStyle='#fff';ctx.fillStyle='rgba(255,255,255,0.12)';
        ctx.beginPath();ctx.arc(s.ox,s.oy,SR,0,6.2832);ctx.fill();ctx.stroke();
        ctx.globalAlpha=0.75;ctx.fillStyle='#fff';
        ctx.beginPath();ctx.arc(s.ox+s.x*SR,s.oy+s.y*SR,SR*0.42,0,6.2832);ctx.fill();
      }
    }
    refBtns();
    for(let j=0;j<bn;j++){
      const i=bl[j],bp=btnPos(j),bx=bp[0],by=bp[1];
      const ready=i===0?P.bombs>0:(i===1?(P.act>=0&&P.chg>=ACTS[P.act].ch):(i===2?P.nova>=100:P.card>=0));
      ctx.globalAlpha=ready?0.9:0.4;
      ctx.fillStyle=ready?'rgba(60,40,10,0.6)':'rgba(255,255,255,0.08)';
      ctx.strokeStyle=ready?'#ffe080':'#cfe8ff';ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(bx,by,CT.br,0,6.2832);ctx.fill();ctx.stroke();
      ico(['bomb','bolt','wave','card'][i],bx,by-(i===0?CT.br*0.06:0),CT.br*0.95,ready?'#fff2c0':'#e0e8ff');
      if(i===0)T2(''+P.bombs,bx+CT.br*0.62,by+CT.br*0.62,Math.max(11,CT.br*0.42),'#fff','center','900','#2c1a10');
    }
    ctx.globalAlpha=1;
  }
  ctx.fillStyle='rgba(29,20,15,0.7)';rr(W-52-SA.r,6+SA.t,46,46,10);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=2;ctx.stroke();
  ico('pause',W-29-SA.r,29+SA.t,24,'#fff');
}
function clickAt(x,y){
  for(let i=hits.length-1;i>=0;i--){
    const h=hits[i];
    if(!h.vis||x<h.x||x>h.x+h.w||y<h.y||y>h.y+h.h)continue;
    if(h.a&&(x<h.a.vx||x>h.a.vx+h.a.vw||y<h.a.vy||y>h.a.vy+h.a.vh))continue;
    sfx('pick');h.fn();return true;
  }
  if(state==='title'){sfx('pick');autoFS();setState('slots');return true;}
  return false;
}
function onKey(c){
  initAudio();
  if(state==='play'){
    if(c==='KeyP'||c==='Escape')pauseGame();
    else if(c==='KeyE')placeBomb();
    else if(c==='Space')useActive();
    else if(c==='KeyQ'||c==='ShiftLeft'||c==='ShiftRight')useNova();
    else if(c==='KeyZ'||c==='KeyC')useCard();
    return;
  }
  kbFocus=true;
  if(c==='ArrowUp'||c==='ArrowLeft'||c==='KeyW'||c==='KeyA'){if(hits.length){focusI=(focusI+hits.length-1)%hits.length;focusReq=true;}}
  else if(c==='ArrowDown'||c==='ArrowRight'||c==='KeyS'||c==='KeyD'||c==='Tab'){if(hits.length){focusI=(focusI+1)%hits.length;focusReq=true;}}
  else if(c==='Enter'||c==='Space'){if(hits.length){const h=hits[Math.min(focusI,hits.length-1)];sfx('pick');h.fn();}}
  else if(c==='Escape'||c==='Backspace'){if(uiBack)uiBack();}
  else if(c==='KeyP'&&state==='pause')setState('play');
  else if(c==='PageDown'){const a=areas[0];if(a)a.y=Math.min(a.max,a.y+a.vh*0.8);}
  else if(c==='PageUp'){const a=areas[0];if(a)a.y=Math.max(0,a.y-a.vh*0.8);}
}
function endStick(id){
  if(sticks.l.on&&sticks.l.id===id){sticks.l.on=false;sticks.l.x=0;sticks.l.y=0;}
  if(sticks.r.on&&sticks.r.id===id){sticks.r.on=false;sticks.r.x=0;sticks.r.y=0;}
}
function pointerEnd(e,click){
  if(state==='play'){endStick(e.pointerId);return;}
  if(ptr&&ptr.id===e.pointerId){
    const p=ptr;ptr=null;
    if(click&&!p.drag)clickAt(e.clientX,e.clientY);
  }
}
