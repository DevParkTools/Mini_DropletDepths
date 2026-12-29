function resize(){
  DPR=DPQuality.ratio;
  measureSA();W=window.innerWidth;H=window.innerHeight;
  cv.width=Math.floor(W*DPR);cv.height=Math.floor(H*DPR);
  portrait=H>W;
  touchUI=SET.ctrl==='on'||(SET.ctrl==='auto'&&(isTouch||touchSeen));
  FAM=FAMS[SET.font]||FAMS.noto;
  ctrlH=touchUI&&portrait?Math.max(190,Math.min(H*0.36,340)):0;
  const ah=H-ctrlH,fm=SET.fsize;
  S=Math.min(W/LW,ah/LH);
  OX=(W-LW*S)/2;
  OY=(ah-LH*S)/2;
  F1='bold '+Math.max(6.4*S*fm,10)+'px '+FAM;
  F2='bold '+Math.max(9*S*fm,12)+'px '+FAM;
  F3='bold '+Math.max(16*S*fm,18)+'px '+FAM;
  UFS=Math.max(13,Math.min(21,Math.min(W,H*1.2)/24))*fm;
  SR=Math.max(36,Math.min(84,Math.min(W,H)*0.11))*SET.csize;
  layoutCtrl();
}
function tx(s,lx,ly,f,col,al){
  setScr();
  ctx.font=f;ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.lineJoin='round';
  const x=OX+lx*S,y=OY+ly*S;
  ctx.lineWidth=Math.max(2.5,S*1.25);ctx.strokeStyle='#120c08';ctx.strokeText(s,x,y);
  ctx.fillStyle=col;ctx.fillText(s,x,y);
}
function drawDoors(){
  for(let i=0;i<4;i++){
    const d=DOORS[i],nb=cur.nb[d[0]];
    if(!nb||cur.hid[d[0]])continue;
    const x=d[1]*T,y=d[2]*T,vert=(d[0]==='l'||d[0]==='r'),locked=cur.lk[d[0]];
    const col=nb.type==='boss'?'#b0303c':(nb.type==='item'?'#d8a820':(nb.type==='shop'?'#3aa05a':(nb.type==='challenge'?'#d04a8a':(nb.type==='secret'?'#4a8aaa':'#6a4a30'))));
    if(artOK){
      const k=nb.type==='boss'||nb.type==='item'||nb.type==='shop'||nb.type==='challenge'||nb.type==='secret'?nb.type:'n';
      const s=SP[(cur.open&&!locked?'do_':'dc_')+k];
      g.save();g.translate(x+T/2,y+T/2);g.rotate(d[0]==='r'?1.5708:(d[0]==='d'?3.1416:(d[0]==='l'?-1.5708:0)));g.drawImage(s.c,-T/2,-T/2,T,T);g.restore();
      if(locked)dspr(SP.lock,x+T/2,y+T/2,false,1,1);
      continue;
    }
    g.fillStyle='#0b0705';g.fillRect(x,y,T,T);
    g.fillStyle=col;
    if(cur.open&&!locked){
      if(vert){g.fillRect(x,y,T,2);g.fillRect(x,y+T-2,T,2);}
      else{g.fillRect(x,y,2,T);g.fillRect(x+T-2,y,2,T);}
    }else{
      g.fillRect(x+1,y+1,T-2,T-2);
      g.fillStyle='#18130f';
      for(let k=0;k<3;k++){if(vert)g.fillRect(x+1,y+3+k*4,T-2,1);else g.fillRect(x+3+k*4,y+1,1,T-2);}
      if(locked){g.fillStyle='#ffd23a';g.fillRect(x+5,y+6,6,5);g.fillStyle='#191411';g.fillRect(x+7,y+7,2,3);g.fillStyle='#ffd23a';g.fillRect(x+6,y+4,4,2);}
    }
  }
}
function drawPickups(){
  const pk=cur.pk,bob=Math.sin(frame*0.08)*1.5;
  for(let i=0;i<pk.length;i++){
    const o=pk[i];
    if((o.k==='item'||o.pr)&&artOK)dspr(SP.pedestal,o.x,o.y+7,false,1,1);
    else if(o.k==='item'||o.pr){
      g.fillStyle='#6a6a7a';g.fillRect(Math.round(o.x-8),Math.round(o.y+6),16,4);g.fillStyle='#8a8a9a';g.fillRect(Math.round(o.x-6),Math.round(o.y+4),12,3);
    }
    if(o.k==='coin')dspr(SP.coin,o.x,o.y+bob*0.5,false,o.v>=5?1.5:1,o.v>=5?1.5:1);
    else if(o.k==='heart')dspr(o.v>=2?HF:HH,o.x,o.y+bob*(o.pr?1:0.5)-(o.pr?4:0),false,1.2,1.2);
    else if(o.k==='soul')dspr(o.v>=2?SF:SH,o.x,o.y+bob*(o.pr?1:0.5)-(o.pr?4:0),false,1.2,1.2);
    else if(o.k==='bomb')dspr(SP.bombP,o.x,o.y+bob*0.5-(o.pr?4:0),false,1,1);
    else if(o.k==='key')dspr(SP.keyP,o.x,o.y+bob*0.5-(o.pr?4:0),false,1.1,1.1);
    else if(o.k==='card'){g.drawImage(CARDS[o.id].ico,o.x-6,o.y-7+bob*0.5-(o.pr?4:0),12,12);}
    else if(o.k==='item'){
      const ico=o.act?ACTS[o.id].ico:ITEMS[o.id].ico;
      g.drawImage(ico,Math.round(o.x-7),Math.round(o.y-9+bob),14,14);
    }else if(o.k==='trap'&&artOK){
      dspr(SP.trap,o.x,o.y,false,1,1);
    }else if(o.k==='trap'){
      g.fillStyle='#3a2a1a';g.fillRect(o.x-9,o.y-7,18,14);g.fillStyle='#0b0705';g.fillRect(o.x-7,o.y-5,14,10);
      g.fillStyle='#5a4a3a';g.fillRect(o.x-7,o.y+3,14,2);
    }
  }
}
function drawEnemy(e){
  if(e.sp0>0&&((e.sp0>>2)&1))return;
  const s=SP[e.sp];
  shad(e.x,e.y+e.r*0.85,e.r*1.7);
  let sx=1,sy=1,yo=-e.z;
  if(e.t==='b1'&&e.st===1){sx=1.12;sy=0.82;yo+=s.h*0.09;}
  const tel=((e.t==='b3'&&(e.st===1||e.st===4))||(e.t==='b7'&&e.ph===1&&e.st===1)||(e.t==='b5'&&e.st===1)||(e.t==='bomber'&&e.st===1))&&((e.tm>>2)&1);
  dspr(s,e.x,e.y+yo,e.fh>0||tel,sx,sy,e.t==='ghost'?0.75:(e.sp0>0?0.5:undefined));
  if(e.t==='b2'){
    const px=Math.round(e.x+e.dx*3-3),py=Math.round(e.y-2+e.dy*3-3);
    g.fillStyle='#100008';g.beginPath();g.arc(px+3,py+3,3,0,6.2832);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(px+2,py+2,0.9,0,6.2832);g.fill();
  }
  if(e.ch){g.fillStyle=e.ch===1?'#ffe040':(e.ch===2?'#d6ceca':'#ff4a4a');g.fillRect(Math.round(e.x-1),Math.round(e.y-e.r-7),3,3);}
  if(e.pois>0){g.fillStyle='#7ae06a';g.fillRect(Math.round(e.x-4),Math.round(e.y-e.r-4),2,2);}
  if(e.burn>0){g.fillStyle='#ff8a2a';g.fillRect(Math.round(e.x-1),Math.round(e.y-e.r-4),2,2);}
  if(e.slow>0){g.fillStyle='#a0e8ff';g.fillRect(Math.round(e.x+2),Math.round(e.y-e.r-4),2,2);}
}
function drawPlayer(){
  shad(P.x,P.y+6.5,11);
  if(P.inv>0&&((P.inv>>2)&1)&&state==='play')return;
  const moving=Math.abs(P.vx)+Math.abs(P.vy)>0.2;
  const q=moving?Math.sin(P.anim*3)*0.07:Math.sin(frame*0.08)*0.025;
  let lx=0,ly=0;
  if(aimx||aimy){const d=Math.hypot(aimx,aimy);lx=aimx/d;ly=aimy/d;}else if(mvx||mvy){const d=Math.hypot(mvx,mvy);lx=mvx/d;ly=mvy/d;}
  drawHero(P.x,P.y-(P.flyer?3:0)-1,17,P.ch||0,frame,false,{fine:true,sq:1+q,lx:lx,ly:ly,flash:P.inv>60,hurt:P.inv>45,acc:true});
  if(P.hp<=1&&(frame%9)===0)part(P.x-3+(frame%2)*6,P.y-3,0,0.5,18,'#9ae0ff',1.2);
  if(P.shieldOn)dspr(SP.bub,P.x,P.y,false,1,1,0.6);
  if(P.holdT>0&&P.hold)g.drawImage(P.hold,Math.round(P.x-10),Math.round(P.y-30),20,20);
}
function drawDark(){
  mg.globalCompositeOperation='source-over';
  mg.clearRect(0,0,RW,RH);
  mg.fillStyle='rgba(0,0,0,0.84)';mg.fillRect(0,0,RW,RH);
  mg.globalCompositeOperation='destination-out';
  const gr=mg.createRadialGradient(P.x,P.y,12,P.x,P.y,56);
  gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');
  mg.fillStyle=gr;mg.fillRect(0,0,RW,RH);
  g.drawImage(mask,0,0,RW,RH);
}
const plR=new DPFX.Ribbon(16);
let cofF=null;
function drawPools(){
  if(!DPFX.on)return;
  if(!cofF)cofF=DPFX.flow(['#1c0d06','#4a2612','#8a5128','#e0b07a'],64,12);
  const im=cofF[(frame>>3)%12];
  for(let r=1;r<ROWS-1;r++)for(let q=1;q<COLS-1;q++)if(cur.tiles[r*COLS+q]===6){
    g.drawImage(im,(q&3)*16,(r&3)*16,16,16,q*T+1,r*T+2,T-2,T-3);
    const m=DPFX.aoMask((a,b)=>cur.tiles[b*COLS+a]!==6,q,r);if(m)g.drawImage(DPFX.ao(m),q*T,r*T,T,T);
  }
}
function drawWorld(){
  if(!glowG)mkGlow();
  let sx=0,sy=0;
  if(shake>0.5&&SET.shake){sx=Math.round((Math.random()-0.5)*shake*0.4);sy=Math.round((Math.random()-0.5)*shake*0.4);}
  setLog(sx,HUD+sy);
  g.drawImage(cur.bg,0,0,RW,RH);
  drawPools();
  g.drawImage(cur.dec,0,0,RW,RH);
  if(cur.mut&&MUTT[cur.mut]){g.fillStyle=MUTT[cur.mut];g.fillRect(T,T,RW-T*2,RH-T*2);}
  drawDoors();
  drawPickups();
  for(let i=0;i<bombs.length;i++){const b=bombs[i];if(b.a)dspr(SP.bombW,b.x,b.y,b.t<35&&((b.t>>2)&1),1,1);}
  for(let i=0;i<enemies.length;i++)drawEnemy(enemies[i]);
  if(glowG){g.globalCompositeOperation='lighter';g.save();g.translate(P.x,P.y);g.fillStyle=glowG;g.fillRect(-48,-48,96,96);g.restore();g.globalCompositeOperation='source-over';}
  if(state==='play'){if(Math.abs(P.vx)+Math.abs(P.vy)>.25)plR.push(P.x,P.y+2,40);else plR.fade();}
  plR.draw(g,0,0,8*(P.sz||1),'#7fd0ff',.3);
  drawPlayer();
  for(let i=0;i<P.orb;i++)dspr(SP.orb,orbX[i],orbY[i],false,1,1);
  for(let i=0;i<tears.length;i++){
    const t=tears[i];if(!t.a)continue;
    const f=t.life<8?Math.max(0.4,t.life/8):1,z=6*(t.life/t.ml);
    shad(t.x,t.y+3.5,3.5*t.sz);
    DPFX.streak(g,t.x,t.y-z,t.vx,t.vy,15*t.sz,6*t.sz*f,'#8fdcff',.7);
    dspr(TS[t.k],t.x-t.vx*1.4,t.y-z-t.vy*1.4,false,t.sz*f*0.6,t.sz*f*0.6,0.3);
    dspr(TS[t.k],t.x,t.y-z,false,t.sz*f,t.sz*f);
  }
  if(cur.mut==='dark')drawDark();
  for(let i=0;i<ebs.length;i++){const b=ebs[i];if(b.a)DPFX.streak(g,b.x,b.y,b.vx,b.vy,12*b.sz,6*b.sz,'#ff8a5a',.6);if(b.a)dspr(EBS,b.x,b.y,false,b.sz,b.sz);}
  drawParts();
  if(intro>0){
    g.fillStyle='rgba(0,0,0,0.65)';g.fillRect(-4,-4,RW+8,RH+8);
    dspr(SP[introSpr],120,64,false,2,2);
  }
  setLog(0,0);
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function drawHero(cx,cy,sz,ch,t,cry,o){
  o=o||{};
  const col=CHARS[ch].col,fine=!!o.fine,sq=o.sq||(1+Math.sin(t*0.06)*0.025),bob=fine?0:Math.sin(t*0.06)*sz*0.03;
  const lw=fine?sz*0.055:Math.max(2,sz*0.035);
  ctx.save();ctx.translate(cx,cy+bob);
  if(!fine){
    ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(0,sz*0.62,sz*0.32*(2-sq),sz*0.07,0,0,6.2832);ctx.fill();
    const gl=ctx.createRadialGradient(0,0,sz*0.1,0,0,sz*0.85);gl.addColorStop(0,col+'66');gl.addColorStop(1,col+'00');
    ctx.fillStyle=gl;ctx.fillRect(-sz,-sz,sz*2,sz*2);
  }
  ctx.scale(1/sq,sq);
  if(artOK){
    const set=HERO_IMG[ch],bl=(t%200)<6,lx=o.lx!==undefined?o.lx:Math.sin(t*0.03),ly=o.ly||0;
    let li=0;
    if(Math.abs(lx)>0.45||Math.abs(ly)>0.45)li=Math.abs(lx)>=Math.abs(ly)?(lx<0?1:2):(ly<0?3:4);
    const im=o.hurt?set.hurt:(bl?set.blink:set.n[li]);
    if(o.acc){const u=sz*0.024;ctx.drawImage(ART_CASE.c,sz*(0.4+Math.sin(t*0.06)*0.02)-u*1.6,sz*0.34-u*4.2,u*14,u*14);}
    ctx.drawImage(im.c,-sz*0.52,-sz*0.6,sz*1.04,sz*1.2);
    if(o.flash){ctx.globalAlpha=0.7;ctx.drawImage(im.f,-sz*0.52,-sz*0.6,sz*1.04,sz*1.2);ctx.globalAlpha=1;}
    if(cry)heroCry(sz,t);
    if(o.acc){const u=sz*0.022;ctx.drawImage(ART_TIE.c,-u*5,sz*0.4,u*10,u*13);}
    ctx.restore();
    return;
  }
  if(o.acc){
    ctx.fillStyle='#a86f3c';ctx.strokeStyle='#2c1d14';ctx.lineWidth=lw*0.8;
    const bx=sz*(0.4+Math.sin(t*0.06)*0.02),by=sz*0.34,bw2=sz*0.26,bh2=sz*0.2;
    ctx.beginPath();ctx.arc(bx+bw2/2,by-sz*0.02,bw2*0.28,Math.PI,0);ctx.stroke();
    ctx.fillRect(bx,by,bw2,bh2);ctx.strokeRect(bx,by,bw2,bh2);
    ctx.fillStyle='#ffd95a';ctx.fillRect(bx+bw2*0.42,by+bh2*0.35,bw2*0.16,bh2*0.2);
  }
  ctx.beginPath();ctx.moveTo(0,-sz*0.55);ctx.bezierCurveTo(sz*0.12,-sz*0.3,sz*0.42,-sz*0.05,sz*0.42,sz*0.18);
  ctx.bezierCurveTo(sz*0.42,sz*0.42,sz*0.22,sz*0.55,0,sz*0.55);ctx.bezierCurveTo(-sz*0.22,sz*0.55,-sz*0.42,sz*0.42,-sz*0.42,sz*0.18);
  ctx.bezierCurveTo(-sz*0.42,-sz*0.05,-sz*0.12,-sz*0.3,0,-sz*0.55);ctx.closePath();
  ctx.fillStyle=col;ctx.fill();
  const g2=ctx.createLinearGradient(0,-sz*0.5,0,sz*0.55);g2.addColorStop(0,'rgba(255,255,255,0.45)');g2.addColorStop(0.5,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(35,16,5,0.4)');
  ctx.fillStyle=g2;ctx.fill();
  if(o.flash){ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
  ctx.lineJoin='round';ctx.lineWidth=lw;ctx.strokeStyle='#2c1d14';ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.75)';ctx.beginPath();ctx.ellipse(-sz*0.2,sz*0.02,sz*0.05,sz*0.13,0.4,0,6.2832);ctx.fill();
  const bl2=(t%200)<6?0.15:1,ey=sz*0.16,ex=sz*0.14,er=sz*0.095;
  const lx=o.lx!==undefined?o.lx:Math.sin(t*0.03),ly=o.ly||0;
  for(let i=-1;i<=1;i+=2){
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(i*ex,ey,er,er*1.2*bl2,0,0,6.2832);ctx.fill();
    ctx.lineWidth=Math.max(fine?sz*0.03:1.5,sz*0.02);ctx.stroke();
    ctx.fillStyle='#2c1d14';ctx.beginPath();ctx.ellipse(i*ex+lx*er*0.3,ey+er*0.1+ly*er*0.3,er*0.5,er*0.62*bl2,0,0,6.2832);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(i*ex-er*0.1+lx*er*0.3,ey-er*0.2+ly*er*0.3,er*0.18,0,6.2832);ctx.fill();
  }
  if(cry)heroCry(sz,t);
  ctx.strokeStyle='#2c1d14';ctx.lineWidth=Math.max(fine?sz*0.04:1.5,sz*0.025);ctx.lineCap='round';
  ctx.beginPath();
  if(o.hurt){ctx.fillStyle='#2c1d14';ctx.ellipse(0,sz*0.34,sz*0.045,sz*0.06,0,0,6.2832);ctx.fill();}
  else{ctx.arc(0,sz*0.31,sz*0.07,0.15,Math.PI-0.15);ctx.stroke();}
  ctx.fillStyle='rgba(255,120,150,0.4)';
  for(let i=-1;i<=1;i+=2){ctx.beginPath();ctx.ellipse(i*sz*0.26,sz*0.26,sz*0.06,sz*0.035,0,0,6.2832);ctx.fill();}
  if(o.acc){
    ctx.fillStyle='#e0455a';ctx.strokeStyle='#2c1d14';ctx.lineWidth=lw*0.7;
    ctx.beginPath();ctx.moveTo(-sz*0.05,sz*0.42);ctx.lineTo(sz*0.05,sz*0.42);ctx.lineTo(sz*0.03,sz*0.47);ctx.lineTo(sz*0.08,sz*0.57);ctx.lineTo(0,sz*0.62);ctx.lineTo(-sz*0.08,sz*0.57);ctx.lineTo(-sz*0.03,sz*0.47);ctx.closePath();ctx.fill();ctx.stroke();
  }
  ctx.restore();
}
function drawFx(){
  if(state!=='play'&&state!=='pause')return;
  const k=OX+'|'+OY+'|'+S;
  if(k!==vigK){vigK=k;const cx=OX+LW*S/2,cy=OY+LH*S/2;vigG=ctx.createRadialGradient(cx,cy,LH*S*0.35,cx,cy,LW*S*0.62);vigG.addColorStop(0,'rgba(0,0,0,0)');vigG.addColorStop(1,'rgba(18,8,2,0.36)');}
  setScr();ctx.fillStyle=vigG;ctx.fillRect(OX,OY,LW*S,LH*S);
  if(itemFl>0){ctx.fillStyle='rgba(255,230,140,'+(itemFl/18*0.15).toFixed(3)+')';ctx.fillRect(OX,OY,LW*S,LH*S);itemFl--;}
  if(hurtFl>0){ctx.fillStyle='rgba(255,40,70,'+(Math.min(1,hurtFl/14)*0.16).toFixed(3)+')';ctx.fillRect(OX,OY,LW*S,LH*S);hurtFl--;}
  ctx.fillStyle='rgba(244,204,181,0.5)';
  for(let i=0;i<10;i++){const x=OX+((i*97+frame*(0.12+(i%3)*0.05))%LW)*S,y=OY+(HUD+((i*53+frame*0.07*(1+i%2))%RH))*S;ctx.fillRect(x,y,S*0.7,S*0.7);}
  if(stamp>0){
    const t=50-stamp,sc=t<8?1.8-t*0.1:1,al=stamp<10?stamp/10:1;
    ctx.save();ctx.globalAlpha=al;ctx.translate(OX+LW*S/2,OY+(HUD+RH*0.42)*S);ctx.rotate(-0.12);ctx.scale(sc,sc);
    T2(stampS,0,0,Math.max(18,S*13),'#ff6a7a','center','900','#fff');
    ctx.restore();stamp--;
  }
}
function drawGame(){
  setScr();
  gameBack();
  ctx.save();
  ctx.beginPath();ctx.rect(OX,OY,LW*S,LH*S);ctx.clip();
  drawWorld();
  if(SET.shake)DPFX.rise(shake,9,14,P.x/RW,(HUD+P.y)/LH);
  DPFX.radial(ctx,cv,Math.round(OX*DPR),Math.round(OY*DPR),Math.round(LW*S*DPR),Math.round(LH*S*DPR));
  setLog(0,0);drawHUD();
  drawFx();
  ctx.restore();
  if(hc!==P.coins){hc=P.coins;hcS=''+hc;}
  if(hb!==P.bombs){hb=P.bombs;hbS=''+hb;}
  if(hk!==P.keys){hk=P.keys;hkS=''+hk;}
  tx(hcS,97,6,F1,'#ffe080','left');tx(hbS,97,13,F1,'#ffd0a0','left');tx(hkS,97,21,F1,'#ffe080','left');
  tx('물방울 파동',134,15,F1,P.nova>=100?'#aef4ff':'#7aa8c8','center');
  if(P.combo>=2&&P.comboT>0)tx('COMBO x'+P.combo,134,21,F1,'#ffe060','center');
  tx(floorS,189,20,F1,'#e7cebf','center');
  const br=intro>0?-1:bossRatio();
  if(br>=0){for(let i=0;i<enemies.length;i++)if(enemies[i].boss){tx(enemies[i].name,120,HUD+17,F1,'#ffb0b8','center');break;}}
  for(let i=0;i<cur.pk.length;i++){const o=cur.pk[i];if(o.pr)tx(o.prS,o.x,HUD+o.y+14,F1,P.coins>=o.pr?'#ffe080':'#ff8a8a','center');}
  for(let i=0;i<pops.length;i++){const p=pops[i];if(p.a){ctx.globalAlpha=Math.min(1,p.l/12);tx(p.s,p.x,HUD+p.y,F1,p.c,'center');ctx.globalAlpha=1;}}
  if(msg&&intro<=0){
    ctx.globalAlpha=Math.min(1,msg.t/20);
    tx(msg.a,120,HUD+22,F2,msg.c||'#ffe8a0','center');
    tx(msg.b,120,HUD+33,F1,'#f3e0d5','center');
    ctx.globalAlpha=1;
  }
  if(intro>0){
    tx(introName,120,HUD+112,F3,'#ff8a9a','center');
    tx(BQ[introName]||'B O S S',120,HUD+128,F2,'#fff','center');
  }
  if(tr){
    const a=tr.t<12?tr.t/12:Math.max(0,(24-tr.t)/12);
    setScr();ctx.fillStyle='rgba(0,0,0,'+a.toFixed(2)+')';ctx.fillRect(0,0,W,H);
  }
}
function render(){
  setScr();
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.globalAlpha=1;
  ctx.fillStyle='#0f0b08';ctx.fillRect(0,0,W,H);
  hits.length=0;areas.length=0;uiBack=null;bkI=-1;
  if(state==='play'){drawGame();drawSticks();}
  else if(state==='pause'){
    drawGame();
    overlay('잠시 식히는 중','#cfe8ff',ovLines,[
      {l:'계속하기',ic:'play',fn:()=>{setState('play');},col:'#2a6a4a'},
      {l:'설정',ic:'gear',fn:()=>DPSettings.open()},
      {l:'도움말',ic:'help',fn:()=>{setFrom='pause';setState('help');}},
      {l:'타이틀로',ic:'door',fn:goHubFromRun}
    ],false);
    uiBack=()=>{setState('play');};
  }else if(state==='over'||state==='win'){
    drawGame();
    overlay(ovTitle,state==='win'?'#ffe060':'#ff6a7a',ovLines,overButtons(),overT<40);
    uiBack=overT>=40?goHubFromRun:null;
  }
  else if(state==='title')scrTitle();
  else if(state==='slots')scrSlots();
  else if(state==='hub')scrHub();
  else if(state==='char')scrChar();
  else if(state==='meta')scrMeta();
  else if(state==='dex')scrDex();
  else if(state==='help')scrHelp();
  setScr();
  if(focusInit&&hits.length){focusInit=false;if(bkI>=0&&focusI===bkI&&hits.length>1)focusI=(bkI+1)%hits.length;}
  if(kbFocus&&hits.length){
    if(focusI>=hits.length)focusI=hits.length-1;
    const h=hits[focusI];
    if(focusReq){
      if(h.a){const a=h.a;if(h.y<a.vy+4)a.y-=a.vy+4-h.y;else if(h.y+h.h>a.vy+a.vh-4)a.y+=h.y+h.h-(a.vy+a.vh-4);}
      focusReq=false;
    }
    if(h.vis){ctx.strokeStyle='#ffe080';ctx.lineWidth=3;rr(h.x-2,h.y-2,h.w+4,h.h+4,10);ctx.stroke();}
  }
  if(toastT>0){
    toastT--;
    ctx.globalAlpha=Math.min(1,toastT/20);
    const fs=UFS*0.95;ctx.font='bold '+fs+'px '+FAM;
    const tw=ctx.measureText(toast).width+UFS*2;
    ctx.fillStyle='rgba(18,12,8,0.92)';rr(W/2-tw/2,H-UFS*6,tw,UFS*2.4,10);ctx.fill();
    T2(toast,W/2,H-UFS*4.8,fs,'#ffe8a0','center');
    ctx.globalAlpha=1;
  }
  if(confirmT>0&&--confirmT===0)confirmDel=-1;
}
