function popup(s,x,y,c,l){for(let i=0;i<pops.length;i++){const p=pops[i];if(!p.a){p.a=true;p.s=s;p.x=x;p.y=y;p.l=l||55;p.c=c;return;}}}
function rndCard(){return rnd(0,CARDS.length-1);}
function useCard(){
  if(state!=='play'||tr||intro>0||P.card<0)return;
  const c=CARDS[P.card];
  P.card=-1;c.f();sfx('item');popup(c.n,P.x,P.y-16,'#ffe8a0',60);
}
function drawHUD(){
  g.fillStyle='#16100c';g.fillRect(0,0,LW,HUD);
  g.fillStyle='#31241d';g.fillRect(0,HUD-1,LW,1);
  const nr=Math.ceil(P.mhp/2),ns=Math.ceil(P.soul/2);
  for(let i=0;i<nr+ns;i++){
    let s;
    if(i<nr){const v=P.hp-i*2;s=v>=2?HF:(v===1?HH:HE);}
    else{const v=P.soul-(i-nr)*2;s=v>=2?SF:SH;}
    g.drawImage(s.c,3+(i%9)*9,2+((i/9)|0)*10,s.w,s.h);
  }
  g.drawImage(SP.coin.c,88,2,SP.coin.w,SP.coin.h);g.drawImage(SP.bombP.c,87,9,SP.bombP.w,SP.bombP.h);g.drawImage(SP.keyP.c,87,17,SP.keyP.w,SP.keyP.h);
  g.fillStyle='#31241d';g.fillRect(114,4,40,5);
  g.fillStyle=P.nova>=100?((frame>>3)&1?'#ffffff':'#7ae8ff'):'#3aa8d8';g.fillRect(115,5,Math.floor(38*P.nova/100),3);
  if(P.act>=0){
    const a=ACTS[P.act];
    g.drawImage(a.ico,164,1,14,14);
    g.fillStyle='#31241d';g.fillRect(164,17,14,4);
    g.fillStyle=P.chg>=a.ch?((frame>>3)&1?'#ffffff':'#ffd23a'):'#947d70';g.fillRect(165,18,Math.floor(12*P.chg/a.ch),2);
  }
  g.fillStyle='#31241d';g.fillRect(181,1,14,14);
  if(P.card>=0)g.drawImage(CARDS[P.card].ico,181,1,14,14);
  const cw=5,ch=3,ox=LW-GN*cw-3,oy=1;
  g.fillStyle='rgba(0,0,0,0.5)';g.fillRect(ox-1,oy-1,GN*cw+2,GN*ch+2);
  for(let i=0;i<rooms.length;i++){
    const r=rooms[i];if(!r.seen)continue;
    let col=r.visited?'#8a8a9a':'#48403c';
    if(r.type==='boss')col=r.visited?'#d04050':'#7a2030';
    else if(r.type==='item')col=r.visited?'#e8c030':'#8a7020';
    else if(r.type==='shop')col=r.visited?'#3ac070':'#1f7040';
    else if(r.type==='challenge')col=r.visited?'#e050a0':'#80285a';
    else if(r.type==='secret')col='#5ab8e8';
    if(r===cur)col='#ffffff';
    g.fillStyle=col;g.fillRect(ox+r.gx*cw,oy+r.gy*ch,cw-1,ch-1);
  }
  const br=intro>0?-1:bossRatio();
  if(br>=0){
    g.fillStyle='#2a1018';g.fillRect(40,HUD+3,160,7);
    g.fillStyle='#d03a4a';g.fillRect(41,HUD+4,Math.floor(158*br),5);
  }
}
function refBtns(){bn=0;if(P.bombs>0)bl[bn++]=0;if(P.act>=0)bl[bn++]=1;if(P.nova>=100)bl[bn++]=2;if(P.card>=0)bl[bn++]=3;}
function btnPos(i){return portrait?[W/2+(i-(bn-1)/2)*CT.br*2.5,CT.by]:[W-CT.br-10-SA.r,Math.max(CT.br+62+SA.t,H*0.22)+i*CT.br*2.35];}
function setLog(ox,oy){ctx.setTransform(S*DPR,0,0,S*DPR,(OX+(ox||0)*S)*DPR,(OY+(oy||0)*S)*DPR);}
function showToast(s){toast=s;toastT=150;}
function panel(x,y,w,h,f,b){
  const r=Math.min(14,h*0.25);
  rr(x,y,w,h,r);ctx.fillStyle=f||'rgba(42,28,20,0.9)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=b||'#785b4b';ctx.stroke();
  rr(x+2,y+2,w-4,Math.min(h*0.5,20),r*0.8);ctx.fillStyle='rgba(255,255,255,0.045)';ctx.fill();
}
function btn(x,y,w,h,label,fn,o){
  o=o||{};
  const a=o.area||null,vis=!a||(y+h>a.vy&&y<a.vy+a.vh),dis=!!o.dis;
  if(vis){
    const base=dis?'#332a25':(o.sel?'#3a6ab0':(o.col||'#5c4132')),bdc=dis?'#453a33':(o.sel?'#9ad8ff':(o.bd||mixc(base,0.4)));
    const dep=Math.min(5,h*0.1),rad=Math.min(14,h*0.32);
    const pr=(ptr&&!ptr.drag&&!dis&&ptr.sx>=x&&ptr.sx<=x+w&&ptr.sy>=y&&ptr.sy<=y+h)?dep*0.7:0;
    rr(x,y+dep,w,h-dep,rad);ctx.fillStyle=mixc(base,-0.5);ctx.fill();
    const fy=y+pr,fh=h-dep;
    if(o.glow){ctx.shadowColor=bdc;ctx.shadowBlur=14+Math.sin(frame*0.1)*6;}
    rr(x,fy,w,fh,rad);ctx.fillStyle=base;ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle=bdc;ctx.stroke();
    ctx.shadowBlur=0;
    if(!dis){rr(x+3,fy+3,w-6,fh*0.4,rad*0.75);ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fill();}
    let fs=o.fs||UFS,lx=x+w/2;
    if(o.ic){
      const is=Math.min(fh*0.52,fs*1.5);ico(o.ic,x+h*0.5,fy+fh/2,is,dis?'#8c7c72':(o.ict||'#ffe8a0'));
      if(label){
        const l0=x+h*0.5+is*0.6,av=x+w-6-l0;
        ctx.font='bold '+fs+'px '+FAM;const tw=ctx.measureText(label).width;
        if(tw>av)fs=Math.max(fs*0.6,fs*av/tw);
        lx=l0+av/2;
      }
    }
    if(label){
      if(o.sub){
        T2(label,lx,fy+fh*0.36,fs,dis?'#8c7c72':(o.tc||'#fff'),'center');
        T2(o.sub,lx,fy+fh*0.75,fs*0.72,dis?'#7c6c62':'#eedace','center');
      }else T2(label,lx,fy+fh/2,fs,dis?'#8c7c72':(o.tc||'#fff'),'center');
    }
  }
  if(fn&&!dis){const mh=Math.max(0,44-h)/2;hits.push({x:x,y:y-mh,w:w,h:h+mh*2,fn:fn,vis:vis,a:a});}
}
function uiBg(){
  KV.bg(ctx,W,H,frame/60);return;
  mkSky();ctx.drawImage(skyC,0,0,W,H);
  for(let i=0;i<22;i++){
    const x=((i*173)%100)/100*W,y=((frame*(0.35+(i%4)*0.18)+i*89)%(H+40))-20;
    ctx.fillStyle='rgba(150,220,255,'+(0.12+(i%3)*0.06)+')';
    ctx.beginPath();ctx.ellipse(x,y,2+(i%3)*0.8,4+(i%3)*1.4,0,0,6.2832);ctx.fill();
  }
  const v=ctx.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(16,10,6,0.35)');v.addColorStop(1,'rgba(16,10,6,0.1)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function header(title,backFn,backLabel){
  const hb=Math.max(UFS*3,50),hh=hb+SA.t;
  const g1=ctx.createLinearGradient(0,0,0,hh);g1.addColorStop(0,'rgba(36,22,14,0.95)');g1.addColorStop(1,'rgba(64,41,28,0.9)');
  ctx.fillStyle=g1;ctx.fillRect(0,0,W,hh);
  ctx.fillStyle='#ffd95a';ctx.fillRect(0,hh-3,W,3);ctx.fillStyle='rgba(255,217,90,0.25)';ctx.fillRect(0,hh,W,3);
  T2(title,W/2,SA.t+hb/2,UFS*1.4,'#ffe27a','center','900','#2c1a10');
  bkI=backFn?hits.length:-1;
  if(backFn)btn(8+SA.l,SA.t+hb*0.12,Math.max(UFS*3.4,48),hb*0.76,'',backFn,{ic:'back',ict:'#fff',col:'#5c4132'});
  uiBack=backFn||null;
  return hh;
}
function logoT(str,x,y,sz,col){
  ctx.font='900 '+sz+'px '+FAM;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.miterLimit=2;
  ctx.lineWidth=sz*0.13;ctx.strokeStyle='#150c07';ctx.fillStyle='#150c07';
  ctx.strokeText(str,x,y+sz*0.08);ctx.fillText(str,x,y+sz*0.08);
  ctx.strokeStyle='#331f14';ctx.strokeText(str,x,y);
  ctx.fillStyle=col;ctx.fillText(str,x,y);
}
function scrTitle(){
  const lnd=W>H*1.1,cx0=lnd?W*.74:W/2,bw0=Math.min(W*(lnd?.42:.84),400),bh0=UFS*3.7,gp0=UFS*.7,sh0=UFS*2.9,y0=H-SA.b-bh0-gp0*2-sh0*2-(lnd?H*.06:UFS*1.6),hw0=(bw0-gp0)/2;
  KV.draw(ctx,W,H,frame/60,y0-UFS*.6,SA.t);
  btn(cx0-bw0/2,y0,bw0,bh0,'커피머신 탈출',()=>{autoFS();setState('slots');},{fs:UFS*1.4,col:'#2196c8',bd:'#bff0ff',ic:'play',ict:'#fff',glow:true});
  btn(cx0-bw0/2,y0+bh0+gp0,bw0,sh0,'온라인 대전',()=>Match.open(),{ic:'sword',ict:'#fff',fs:UFS*1.1,col:'#a8481f',bd:'#ffc48a'});
  btn(cx0-bw0/2,y0+bh0+gp0*2+sh0,hw0,sh0,'설정',()=>{setFrom='title';setState('set');},{ic:'gear',ict:'#ffe6c4',fs:UFS*.95,col:'#5a2f1a'});
  btn(cx0-bw0/2+hw0+gp0,y0+bh0+gp0*2+sh0,hw0,sh0,DPRotate.can?'화면 회전':'전체화면',()=>DPRotate.can?DPRotate.toggle():toggleFull(),{ic:'full',ict:'#ffe6c4',fs:UFS*.95,col:'#5a2f1a'});
  return;
  uiBg();
  const land=W>H*1.25,m=Math.min(W,H);
  const cxL=land?W*0.28:W/2,cxR=land?W*0.72:W/2;
  const fs=land?Math.min(W*0.085,H*0.15):Math.min(W*0.15,H*0.085);
  const ly=land?H*0.4:Math.max(SA.t+fs*2.0,H*0.15);
  ctx.save();ctx.letterSpacing=Math.max(2,fs*0.08)+'px';
  T2('DROPLET DEPTHS',cxL,ly-fs*1.25,fs*0.3,'#9fe0ff','center','900','#24160e');
  ctx.restore();
  logoT('커피 되기 싫은',cxL,ly,fs,'#7fd4ff');
  logoT('물방울',cxL,ly+fs*1.1,fs*1.35,'#ffd95a');
  const tg=TAGS[(frame/260|0)%TAGS.length],tw=Math.max(UFS*14,fs*4.4);
  rr(cxL-tw/2,ly+fs*2.0,tw,UFS*2.1,UFS*1.05);ctx.fillStyle='rgba(36,22,14,0.7)';ctx.fill();ctx.strokeStyle='#96715c';ctx.lineWidth=2;ctx.stroke();
  T2(tg,cxL,ly+fs*2.0+UFS*1.05,Math.max(UFS*0.95,fs*0.2),'#f4e5dc','center');
  const bw=Math.min(W*(land?0.34:0.8),360),bh=UFS*3.8,gap=UFS*0.7,sh=UFS*3.1;
  const blockH=bh+gap+sh,botY=H-SA.b-UFS*3.2;
  const top=land?H*0.1:ly+fs*2.0+UFS*3.2;
  const avail=Math.max(60,botY-blockH-top);
  const hs=Math.min(avail/1.05,m*(land?0.46:0.38),land?H*0.44:1e9);
  const hy=top+avail/2;
  drawHero(cxR,hy,hs,0,frame,true,{acc:true});
  const by=hy+hs*0.62+UFS*0.6;
  btn(cxR-bw/2,by,bw,bh,'커피머신 탈출',()=>{autoFS();setState('slots');},{fs:UFS*1.45,col:'#2f9a5e',bd:'#8af0b0',ic:'play',ict:'#fff',glow:true});
  const hw=(bw-gap)/2;
  btn(cxR-bw/2,by+bh+gap,hw,sh,'설정',()=>{setFrom='title';setState('set');},{ic:'gear',ict:'#cfe8ff',fs:UFS*0.95});
  btn(cxR-bw/2+hw+gap,by+bh+gap,hw,sh,'전체화면',()=>toggleFull(),{ic:'full',ict:'#cfe8ff',fs:UFS*0.95});
  T2(touchUI?'화면을 눌러 시작':'Enter로 시작',cxR,H-UFS*1.1-SA.b,UFS*0.85,'rgba(244,224,211,'+(0.5+0.4*Math.sin(frame*0.08))+')','center');
  T2('v2.4',W-8-SA.r,H-8-SA.b,UFS*0.7,'rgba(226,203,190,0.5)','right');
}
function scrHub(){
  uiBg();
  const hh=header('내 컵',()=>setState('slots'));
  const cb=colBox(),cw=Math.min(cb[1],560),px=(W-cw)/2,a=sc.hub,top=hh+6;
  sbegin(a,px-4,top,cw+8,H-top-4);
  let y=top-a.y+6;
  const ih=Math.max(UFS*7,106);
  if(y+ih>a.vy&&y<a.vy+a.vh){
    panel(px,y,cw,ih,'rgba(59,39,27,0.95)','#d3a387');
    const pw=ih*0.74,pxx=px+UFS*0.8,ph=pw*1.12,pyy=y+(ih-ph)/2;
    const pg=ctx.createLinearGradient(0,pyy,0,pyy+ph);pg.addColorStop(0,'#bfe6ff');pg.addColorStop(1,'#7fb4f0');
    rr(pxx,pyy,pw,ph,10);ctx.fillStyle=pg;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
    drawHero(pxx+pw/2,pyy+ph*0.52,pw*0.78,SAVE.ch||0,frame,false,{acc:true});
    const tx0=pxx+pw+UFS*1.1;
    T2('컵 No.'+(DB.cur+1),tx0,y+ih*0.18,UFS*1.05,'#ffe27a','left','900');
    ico('crystal',tx0+UFS*0.6,y+ih*0.43,UFS*1.7,'#9ae8ff');T2(''+SAVE.sh,tx0+UFS*1.7,y+ih*0.43,UFS*1.6,'#9ae8ff','left','900');
    const st=[['trophy','B'+Math.max(1,SAVE.best)+'F','#ffe080'],['flag',''+SAVE.wins,'#a0f0b8'],['skull',''+SAVE.runs,'#ff9aa8'],['book',SAVE.dex.length+'/'+DEXN,'#ebd8cd']];
    const sw=(cw-(tx0-px)-UFS*0.6)/4;
    for(let i=0;i<4;i++){const x=tx0+i*sw;ico(st[i][0],x+UFS*0.5,y+ih*0.77,UFS*1.0,st[i][2]);T2(st[i][1],x+UFS*1.2,y+ih*0.77,UFS*0.8,'#fcf0e9','left');}
  }
  y+=ih+UFS*0.8;
  const now=new Date(),ds=('0'+(now.getMonth()+1)).slice(-2)+'/'+('0'+now.getDate()).slice(-2);
  const bh=UFS*4.2;
  if(SAVE.run){
    btn(px,y,cw,bh,'이어서 탈출',()=>continueRun(),{sub:'B'+SAVE.run.fl+'F · '+CHARS[SAVE.run.P.ch||0].n+' · 처치 '+SAVE.run.k,area:a,col:'#2f9a5e',bd:'#8af0b0',ic:'replay',ict:'#fff',fs:UFS*1.25,glow:true});y+=bh+UFS*0.6;
    btn(px,y,cw,UFS*3.3,'새 모험',()=>{pendMode='normal';selChar=SAVE.ch||0;selDiff=SET.diff;setState('char');},{area:a,ic:'sword',col:'#2a4a7a',bd:'#7ab8ff'});y+=UFS*3.3+UFS*0.8;
  }else{
    btn(px,y,cw,bh,'새 탈출',()=>{pendMode='normal';selChar=SAVE.ch||0;selDiff=SET.diff;setState('char');},{area:a,ic:'sword',col:'#2f9a5e',bd:'#8af0b0',ict:'#fff',fs:UFS*1.4,glow:true});y+=bh+UFS*0.8;
  }
  const cols=cw>=480?3:2,gp=UFS*0.6,tw=(cw-gp*(cols-1))/cols,th=UFS*5.2;
  const tl=[['오늘의 도전',ds,'cal',()=>{pendMode='daily';selChar=SAVE.ch||0;selDiff=SET.diff;setState('char');}],['영구 강화',SAVE.sh>=25?'구매 가능':'','up',()=>setState('meta')],['도감',SAVE.dex.length+'/'+DEXN,'book',()=>setState('dex')],['설정','','gear',()=>{setFrom='hub';setState('set');}],['도움말','','help',()=>setState('help')],['컵 변경','','door',()=>setState('slots')]];
  for(let i=0;i<tl.length;i++){const c=i%cols,r=(i/cols)|0,tx=px+c*(tw+gp),ty=y+r*(th+gp);tile(tx,ty,tw,th,tl[i][0],tl[i][1],tl[i][2],tl[i][3],a);if(i===1&&SAVE.sh>=25&&ty+th>a.vy&&ty<a.vy+a.vh){const bx=tx+tw-UFS*1.1,by=ty+UFS*1.1,pu=1+Math.sin(frame*0.15)*0.12;ctx.fillStyle='#ff4a6a';ctx.beginPath();ctx.arc(bx,by,UFS*0.85*pu,0,6.2832);ctx.fill();T2('!',bx,by,UFS*1.0,'#fff','center','900');}}
  y+=Math.ceil(tl.length/cols)*(th+gp);
  send(a,y-(top-a.y)+6);
}
function scrChar(){
  uiBg();
  const hh=header(pendMode==='daily'?'오늘의 도전':'캐릭터 선택',()=>setState('hub'));
  const cb=colBox(),cx=cb[0],cw=cb[1],a=sc.char,barH=UFS*4.8,top=hh+4,ah=H-top-barH;
  sbegin(a,cx-4,top,cw+8,ah);
  const chh=Math.max(UFS*6,96),gap=UFS*0.7;
  let y=top-a.y+6;
  for(let i=0;i<3;i++){
    const un=i===0||((SAVE.lv['c'+i]||0)>0),c=CHARS[i];
    btn(cx,y,cw,chh,'',()=>{if(un){selChar=i;if(kbFocus&&hits.length){focusI=hits.length-1;focusReq=true;}}else showToast('영구 강화에서 해금할 수 있어요');},{area:a,sel:selChar===i&&un,col:un?'#3e2d23':'#221a16'});
    if(y+chh>a.vy&&y<a.vy+a.vh){
      ctx.globalAlpha=un?1:0.35;
      drawHero(cx+UFS*0.8+chh*0.3,y+chh/2,chh*0.62,i,frame);
      ctx.globalAlpha=1;
      const tx0=cx+UFS*0.8+chh*0.62+UFS;
      T2(c.n+(un?'':'  (잠김)'),tx0,y+chh*0.2,UFS*1.15,un?(selChar===i?'#fff':'#ffe27a'):'#a38f83','left','900');
      const ls=wrapT(c.d,cx+cw-tx0-UFS,UFS*0.8);
      for(let j=0;j<Math.min(2,ls.length);j++)T2(ls[j],tx0,y+chh*(0.43+j*0.19),UFS*0.8,'#ebd8cd','left');
      T2(un?c.sub:'영구 강화에서 해금 ('+(i===1?60:120)+' 결정)',tx0,y+chh*0.85,UFS*0.76,un?'#ffe080':'#ff9a9a','left');
    }
    y+=chh+gap;
  }
  T2('난이도',cx+UFS*0.3,y+UFS*0.9,UFS*1.0,'#ffe080','left','900');y+=UFS*2;
  const dw=(cw-UFS*1.2)/3;
  for(let i=0;i<3;i++)btn(cx+i*(dw+UFS*0.6),y,dw,UFS*3,DIFFS[i].n,()=>{selDiff=i;},{area:a,sel:selDiff===i,sub:DIFFS[i].d});
  y+=UFS*3.6;
  T2(DIFFS[selDiff].t,cx+UFS*0.3,y+UFS*0.5,UFS*0.78,'#bfaca1','left');y+=UFS*1.4;
  send(a,y-(top-a.y)+4);
  ctx.fillStyle='rgba(14,9,6,0.85)';ctx.fillRect(0,H-barH,W,barH);
  btn(cx,H-barH+UFS*0.55,cw,barH-UFS*1.1,'출발!  ('+CHARS[selChar].n+' · '+DIFFS[selDiff].n+')',()=>startRun(pendMode,selChar,selDiff),{fs:UFS*1.25,col:'#2a6a4a',bd:'#7ae0a0'});
}
function scrMeta(){
  uiBg();
  const hh=header('영구 강화',()=>setState('hub'));
  const cb=colBox(),cx=cb[0],cw=cb[1],a=sc.meta;
  T2('물 결정 '+SAVE.sh,W/2,hh+UFS*1.5,UFS*1.15,'#9ae8ff','center','900');
  const top=hh+UFS*3,bh=UFS*4.2,gap=UFS*0.5;
  sbegin(a,cx-4,top,cw+8,H-top-4);
  let y=top-a.y+2;
  for(let i=0;i<META.length;i++){
    const m=META[i],lv=SAVE.lv[m.k]||0,mx=lv>=m.max;
    btn(cx,y,cw,bh,m.n+'   Lv '+lv+'/'+m.max,()=>buyMeta(i),{area:a,sub:m.d+(mx?'   (최대)':'   ·   '+m.cost[lv]+' 결정'),col:mx?'#24463a':(SAVE.sh>=m.cost[lv]?'#4a362b':'#31251e'),bd:mx?'#5ac08a':'#96715c',dis:mx});
    y+=bh+gap;
  }
  send(a,y-(top-a.y)+4);
}
function scrDex(){
  uiBg();
  const hh=header('도감 '+SAVE.dex.length+'/'+DEXN,()=>setState('hub'));
  const cb=colBox(),cx=cb[0],cw=cb[1],a=sc.dex,dh=UFS*5.4,top=hh+4,ah=H-top-dh-6;
  const ts=Math.max(44,Math.min(64,UFS*3.5)),gp=8,cols=Math.max(3,Math.floor((cw+gp)/(ts+gp))),gw=cols*(ts+gp)-gp,gx=(W-gw)/2;
  sbegin(a,cx-4,top,cw+8,ah);
  for(let i=0;i<DEXN;i++){
    const x=gx+(i%cols)*(ts+gp),y=top-a.y+6+((i/cols)|0)*(ts+gp),found=SAVE.dex.indexOf(dexKey(i))>=0;
    btn(x,y,ts,ts,'',()=>{dexSel=i;},{area:a,sel:dexSel===i,col:'#2c1f18'});
    if(y+ts>a.vy&&y<a.vy+a.vh){
      if(found){const ic=dexInfo(i).ico;ctx.drawImage(ic,x+ts*0.12,y+ts*0.12,ts*0.76,ts*0.76);}
      else T2('?',x+ts/2,y+ts/2,ts*0.5,'#614d42','center','900');
    }
  }
  send(a,6+Math.ceil(DEXN/cols)*(ts+gp)+6);
  const py=H-dh-4,found=SAVE.dex.indexOf(dexKey(dexSel))>=0,inf=dexInfo(dexSel);
  panel(cx,py,cw,dh);
  T2(found?inf.n:'???',cx+UFS,py+dh*0.3,UFS*1.15,found?'#ffe8a0':'#a38f83','left','900');
  T2(found?inf.d:'아직 발견하지 못했습니다',cx+UFS,py+dh*0.68,UFS*0.88,'#ebd8cd','left');
}
function setRows(){
  const rows=[];
  rows.push({sec:'소리',ic:'sound'});
  rows.push({lab:'효과음 볼륨',key:'vol',opts:[[0,'끔'],[3,'작게'],[6,'보통'],[10,'크게']]});
  rows.push({sec:'화면',ic:'eye'});
  rows.push({lab:'글꼴',key:'font',opts:[['noto','기본 고딕'],['sys','시스템'],['round','둥근체']]});
  rows.push({lab:'글자 크기',key:'fsize',opts:[[0.9,'작게'],[1,'보통'],[1.15,'크게'],[1.3,'아주 크게']]});
  rows.push({lab:'화면 품질(해상도)',key:'quality',opts:[['low','낮음'],['auto','자동'],['high','최대']]});
  rows.push({lab:'화면 흔들림',key:'shake',opts:[[true,'켜짐'],[false,'꺼짐']]});
  rows.push({lab:'피해량 숫자',key:'dmgnum',opts:[[true,'켜짐'],[false,'꺼짐']]});
  rows.push({lab:'전체 화면',act:toggleFull,label:'전체 화면 전환'});
  if(DPRotate.can)rows.push({lab:'화면 회전',act:()=>DPRotate.toggle(),label:DPRotate.on?'켜짐':'꺼짐'});
  rows.push({lab:'시작 시 자동 전체화면 (모바일)',key:'afs',opts:[[true,'켜짐'],[false,'꺼짐']]});
  rows.push({sec:'조작',ic:'pad'});
  rows.push({lab:'화면 조이스틱/버튼',key:'ctrl',opts:[['auto','자동'],['on','항상 표시'],['off','숨김']]});
  rows.push({lab:'조이스틱 크기',key:'csize',opts:[[0.8,'작게'],[1,'보통'],[1.25,'크게'],[1.5,'아주 크게']]});
  rows.push({lab:'키보드 조작',key:'kbm',opts:[['classic','WASD 이동 · 방향키 발사'],['all','WASD·방향키 이동 · 마우스/IJKL 발사']]});
  rows.push({lab:'조준 보조 (터치)',key:'aa',opts:[['off','끔'],['low','약'],['high','강']]});
  rows.push({lab:'좌우 반전 (왼쪽=발사)',key:'swap',opts:[[false,'기본'],[true,'반전']]});
  rows.push({lab:'진동',key:'vib',opts:[[true,'켜짐'],[false,'꺼짐']]});
  rows.push({sec:'게임',ic:'sword'});
  rows.push({lab:'기본 난이도',key:'diff',opts:[[0,'쉬움'],[1,'보통'],[2,'어려움']]});
  return rows;
}
function setOpt(key,v){
  SET[key]=v;putSave();
  if(key==='font'||key==='fsize'||key==='quality'||key==='ctrl'||key==='csize'){loadFonts();resize();}
  if(key==='vol')sfx('pick');
}
function toggleFull(){
  try{
    if(document.fullscreenElement){document.exitFullscreen();}
    else{const de=document.documentElement,f=de.requestFullscreen||de.webkitRequestFullscreen;if(f){const r=f.call(de,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{});}}
  }catch(e){}
}
function scrSet(){
  uiBg();
  const hh=header('설정',()=>{setState(setFrom==='pause'?'pause':setFrom);});
  const cb=colBox(),cx=cb[0],cw=cb[1],a=sc.set,top=hh+4;
  sbegin(a,cx-4,top,cw+8,H-top-4);
  const rows=setRows();
  let y=top-a.y+4;
  for(const r of rows){
    if(r.sec){y+=UFS*0.6;ico(r.ic,cx+UFS*1.0,y+UFS*0.8,UFS*1.3,'#ffe080');T2(r.sec,cx+UFS*2.0,y+UFS*0.8,UFS*1.15,'#ffe080','left','900');y+=UFS*1.9;continue;}
    T2(r.lab,cx+UFS*0.3,y+UFS*0.7,UFS*0.95,'#fcf0e9','left');y+=UFS*1.6;
    const bh=UFS*2.7;
    if(r.act){
      btn(cx,y,cw,bh,r.label,r.act,{area:a,ic:'full',ict:'#cfe8ff'});
    }else{
      const n=r.opts.length,bw=(cw-(n-1)*UFS*0.5)/n;
      for(let i=0;i<n;i++){
        const o=r.opts[i];
        btn(cx+i*(bw+UFS*0.5),y,bw,bh,o[1],()=>setOpt(r.key,o[0]),{area:a,sel:SET[r.key]===o[0],fs:UFS*0.9});
      }
    }
    y+=bh+UFS*0.9;
  }
  send(a,y-(top-a.y)+6);
}
function scrHelp(){
  uiBg();
  const hh=header('조작법 · 도움말',()=>setState(setFrom==='pause'?'pause':'hub'));
  const cb=colBox(),cx=cb[0],cw=cb[1],a=sc.help,top=hh+4;
  sbegin(a,cx-4,top,cw+8,H-top-4);
  let y=top-a.y+8;
  const lh=UFS*1.4;
  for(const sec of mkHelp()){
    ico(sec[0]==='move'&&touchUI?'pad':sec[0],cx+UFS*1.3,y+lh*0.6,UFS*1.5,'#ffe080');
    T2(sec[1],cx+UFS*2.6,y+lh*0.6,UFS*1.05,'#ffe080','left','900');y+=lh*1.3;
    const ls=wrapT(sec[2],cw-UFS*2.8,UFS*0.88);
    for(const l of ls){T2(l,cx+UFS*2.6,y+lh*0.4,UFS*0.88,'#f4e5dc','left');y+=lh;}
    y+=lh*0.6;
  }
  send(a,y-(top-a.y)+6);
}
function overlay(title,tcol,lines,buttons,dis){
  setScr();
  ctx.fillStyle='rgba(11,7,4,0.74)';ctx.fillRect(0,0,W,H);
  const pw=Math.min(W-20,480),bh=UFS*3,gap=UFS*0.6,th=UFS*3.2,lh=UFS*1.35;
  const wl=[];
  for(const l of lines){const w2=wrapT(l,pw-UFS*2.4,UFS*0.88);for(const q of w2)wl.push(q);}
  const sth=ovStats.length?UFS*3.6:0,lineH=wl.length*lh+UFS+sth,bt=buttons.length*(bh+gap);
  const ph=Math.min(H-16,th+lineH+bt+UFS*1.2),px=(W-pw)/2,py=(H-ph)/2;
  panel(px,py,pw,ph,'rgba(35,22,15,0.96)','#96715c');
  T2(title,W/2,py+th*0.55,UFS*1.6,tcol,'center','900');
  const a=sc.ov,ah=Math.max(UFS*3,ph-th-bt-UFS*0.8);
  sbegin(a,px+6,py+th,pw-12,ah);
  if(sth){const n=ovStats.length,cw2=(pw-UFS*2)/n;for(let i=0;i<n;i++){const xx=px+UFS+i*cw2+cw2/2,yy=py+th-a.y;ico(ovStats[i][0],xx,yy+UFS*1.0,UFS*1.4,'#ffe080');T2(ovStats[i][1],xx,yy+UFS*2.6,UFS*0.95,'#fff','center');}}
  for(let i=0;i<wl.length;i++)T2(wl[i],W/2,py+th-a.y+sth+i*lh+lh*0.6,UFS*0.88,'#ebd8cd','center');
  send(a,lineH);
  let by=py+ph-bt+gap*0.3;
  for(let i=0;i<buttons.length;i++){const b=buttons[i];btn(px+UFS,by,pw-UFS*2,bh,b.l,b.fn,{ic:b.ic,col:b.col,dis:dis&&b.gate,fs:UFS*1.05});by+=bh+gap;}
}
function overButtons(){
  return [
    {l:'한 잔 더 도전',ic:'replay',fn:()=>startRun(runMode,P.ch||0,runDiff),col:'#2a6a4a',gate:true},
    {l:'타이틀로',ic:'door',fn:goHubFromRun,gate:true}
  ];
}
function tipPill(items,y){
  ctx.font='bold '+UFS*0.95+'px '+FAM;
  let tw=0;for(const it of items)tw+=UFS*1.8+ctx.measureText(it[1]).width+UFS*1.2;
  const h=UFS*2.6,x0=W/2-tw/2-UFS*0.6;
  ctx.globalAlpha=Math.min(1,0.4+0.3*Math.sin(frame*0.1)+0.5);
  panel(x0,y,tw+UFS*1.2,h,'rgba(33,22,15,0.88)','#ffe080');
  let x=x0+UFS*0.6;
  for(const it of items){ico(it[0],x+UFS*0.9,y+h/2,UFS*1.5,'#ffe080');T2(it[1],x+UFS*1.8,y+h/2,UFS*0.95,'#fff','left');x+=UFS*1.8+ctx.measureText(it[1]).width+UFS*1.2;}
  ctx.globalAlpha=1;
}
function drawTips(){
  if(SAVE.runs>0||floorN!==1||state!=='play')return;
  tipT++;
  const y=OY+HUD*S+UFS*0.6;
  if(tipClear){if(tipT<420)tipPill([['door','문이 열렸습니다']],y);return;}
  if(tipT>120&&tipT<720)tipPill(touchUI?[['move','왼쪽 = 이동'],['aim','오른쪽 = 발사']]:[['move','WASD = 이동'],['aim',SET.kbm==='all'?'마우스 = 발사':'방향키 = 발사']],y);
}
