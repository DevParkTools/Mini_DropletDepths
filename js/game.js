function measureSA(){if(!saEl||typeof getComputedStyle!=='function')return;const c=getComputedStyle(saEl);SA.t=parseFloat(c.paddingTop)||0;SA.r=parseFloat(c.paddingRight)||0;SA.b=parseFloat(c.paddingBottom)||0;SA.l=parseFloat(c.paddingLeft)||0;}
function defSet(){return {vol:6,shake:true,dmgnum:true,font:'noto',fsize:1,ctrl:'auto',csize:1,swap:false,vib:true,quality:'auto',diff:1,afs:true,kbm:'classic',aa:'low'};}
function dexAdd(k){if(SAVE.dex.indexOf(k)<0){SAVE.dex.push(k);putSave();}}
function srand(s){seed=(s>>>0)||1;}
function rng(){seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;}
function rgbaOf(c){
  let v=colCache[c];if(v)return v;
  if(c[0]==='#'&&c.length===7)v=[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];
  else if(c[0]==='#'&&c.length===4)v=[parseInt(c[1]+c[1],16),parseInt(c[2]+c[2],16),parseInt(c[3]+c[3],16)];
  else v=[255,0,255];
  colCache[c]=v;return v;
}
function epx(gr,w,h){
  const o=[];
  for(let y=0;y<h*2;y++)o.push(new Array(w*2).fill(null));
  const at=(x,y)=>(x<0||y<0||x>=w||y>=h)?null:gr[y][x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const P0=at(x,y),A=at(x,y-1),B=at(x+1,y),C=at(x-1,y),D=at(x,y+1);
    let q1=P0,q2=P0,q3=P0,q4=P0;
    if(C===A&&C!==D&&A!==B)q1=A;
    if(A===B&&A!==C&&B!==D)q2=B;
    if(D===C&&D!==B&&C!==A)q3=C;
    if(B===D&&B!==A&&D!==C)q4=D;
    o[y*2][x*2]=q1;o[y*2][x*2+1]=q2;o[y*2+1][x*2]=q3;o[y*2+1][x*2+1]=q4;
  }
  return o;
}
function rankT(){return floorN>=4?'1등급 생수':floorN===3?'미네랄 워터':floorN===2?'보리차':'연한 아메리카노';}
function dexInfo(i){return i<IL?ITEMS[i]:(i<IL+AL?ACTS[i-IL]:CARDS[i-IL-AL]);}
function getEB(){for(let i=0;i<ebs.length;i++){ec=(ec+1)%ebs.length;if(!ebs[ec].a)return ebs[ec];}return null;}
function clearPools(){for(let i=0;i<tears.length;i++)tears[i].a=false;for(let i=0;i<ebs.length;i++)ebs[i].a=false;for(let i=0;i<bombs.length;i++)bombs[i].a=false;}
function newPlayer(ch){
  const L=SAVE.lv,c=CHARS[ch||0],hp=c.hp+2*(L.hp||0);
  const p={x:120,y:72,vx:0,vy:0,hp:hp,mhp:hp,soul:2*(L.so||0),spd:c.spd,dmg:c.dmg+0.5*(L.dm||0),dm:1,delay:c.dl*Math.pow(0.92,L.fr||0),rng:c.rng,ss:3.2,multi:1,pierce:false,bounce:0,home:0,size:1,pois:false,burn:false,frz:false,lifest:0,split:false,crit:0,expl:false,orb:0,shield:false,shieldOn:false,berserk:false,back:false,spec:false,flyer:false,magnet:false,lucky:false,chain:false,coinT:false,react:false,regen:false,mapper:false,cd:0,inv:0,anim:0,items:[],coins:5*(L.co||0),bombs:1+(L.bo||0),keys:L.ke||0,act:-1,chg:0,card:-1,nova:0,novaR:1+0.25*(L.nv||0),combo:0,comboT:0,hold:null,holdT:0,ch:ch||0};
  if(c.perk==='burn'){p.burn=true;p.items.push('끓는 물방울');}
  if(c.perk==='frz'){p.frz=true;p.soul+=2;p.items.push('얼음 결정');}
  return p;
}
function pickItem(){if(!bag.length){for(let i=0;i<ITEMS.length;i++)bag.push(i);shuffle(bag);}return bag.pop();}
function pickAct(){return rnd(0,ACTS.length-1);}
function isKeep(c,r){
  if(r===4&&(c<=2||c>=12||c===7))return true;
  if(c===7&&(r<=2||r>=6))return true;
  return false;
}
function connected(t){
  const st=new Int16Array(COLS*ROWS),seen=new Uint8Array(COLS*ROWS);
  let sp=0,cnt=0,tot=0;
  for(let r=1;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++){const v=t[r*COLS+c];if(v===0||v===5)tot++;}
  st[sp++]=4*COLS+7;seen[4*COLS+7]=1;
  const dd=[-1,1,-COLS,COLS];
  while(sp){
    const i=st[--sp];cnt++;
    for(let k=0;k<4;k++){
      const j=i+dd[k],jc=j%COLS,jr=(j/COLS)|0;
      if(j<0||jc<1||jc>COLS-2||jr<1||jr>ROWS-2)continue;
      const v=t[j];
      if((v!==0&&v!==5)||seen[j])continue;
      seen[j]=1;st[sp++]=j;
    }
  }
  return cnt===tot;
}
function buildBg(rm){
  const th=TH[floorN-1],c=mkc(RW*K,RH*K),x=c.getContext('2d');x.scale(K,K);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  if(artOK){
    x.drawImage(ART_IMG['bg'+(floorN-1)],0,0,RW,RH);
  }else{
    x.fillStyle=th.wl;x.fillRect(0,0,RW,RH);
    x.fillStyle=th.wd;
    for(let y=0;y<RH;y+=8){x.fillRect(0,y,RW,1);for(let xx=((y/8)&1)?0:8;xx<RW;xx+=16)x.fillRect(xx,y,1,8);}
    x.fillStyle=th.fl;x.fillRect(T,T,RW-T*2,RH-T*2);
    x.fillStyle=th.f2;
    for(let r=1;r<ROWS-1;r++)for(let q=1;q<COLS-1;q++)if((q+r)&1)x.fillRect(q*T,r*T,T,T);
    x.fillStyle=th.sp;
    for(let i=0;i<50;i++)x.fillRect(T+Math.floor(Math.random()*(RW-T*2-1)),T+Math.floor(Math.random()*(RH-T*2-1)),1,1);
    x.fillStyle='rgba(0,0,0,0.28)';x.fillRect(T,T,RW-T*2,3);x.fillRect(T,T,3,RH-T*2);
    const vg=x.createRadialGradient(RW/2,RH/2,40,RW/2,RH/2,140);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.32)');x.fillStyle=vg;x.fillRect(T,T,RW-T*2,RH-T*2);
  }
  const aoS=(q,r)=>q<1||r<1||q>COLS-2||r>ROWS-2||rm.tiles[r*COLS+q]===1;
  for(let r=1;r<ROWS-1;r++)for(let q=1;q<COLS-1;q++)if(rm.tiles[r*COLS+q]!==1){const m=DPFX.aoMask(aoS,q,r);if(m)x.drawImage(DPFX.ao(m),q*T,r*T,T,T);}
  for(let r=1;r<ROWS-1;r++)for(let q=1;q<COLS-1;q++){
    const v=rm.tiles[r*COLS+q],px=q*T,py=r*T;
    if(v===1)x.drawImage(SP.rock.c,px,py+1,SP.rock.w,SP.rock.h);
    else if(v===4)x.drawImage(SP.poop.c,px,py+2,SP.poop.w,SP.poop.h);
    else if(v===5&&artOK)x.drawImage(SP.spike.c,px,py,T,T);
    else if(v===6&&artOK)x.drawImage(SP.pit.c,px,py,T,T);
    else if(v===5){
      x.fillStyle='rgba(0,0,0,0.35)';x.fillRect(px+1,py+1,T-2,T-2);
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){const sx=px+3+i*7,sy=py+3+j*7;x.fillStyle='#d6ceca';x.fillRect(sx,sy+2,3,3);x.fillRect(sx+1,sy,1,2);x.fillStyle='#7a7a8a';x.fillRect(sx+2,sy+2,1,3);}
    }else if(v===6){
      x.fillStyle='#070504';x.fillRect(px+1,py+1,T-2,T-2);x.fillStyle='#1e1612';x.fillRect(px+1,py+1,T-2,2);x.fillRect(px+1,py+1,2,T-2);
    }
  }
  return c;
}
function revealAll(){for(let i=0;i<rooms.length;i++)rooms[i].seen=true;}
function sale(k,x,y,pr,v){const o=mkPk(k,x,y,v||1);o.pr=pr;o.prS=''+pr;return o;}
function boxFree(x,y,h,pf){return !(solidAt(x-h,y-h,pf)||solidAt(x+h,y-h,pf)||solidAt(x-h,y+h,pf)||solidAt(x+h,y+h,pf));}
function moveE(o,dx,dy,h,fly,pf){
  hitX=false;hitY=false;
  const nx=o.x+dx;
  if(fly)o.x=Math.min(RW-T-h,Math.max(T+h,nx));
  else if(boxFree(nx,o.y,h,pf))o.x=nx;
  else hitX=true;
  const ny=o.y+dy;
  if(fly)o.y=Math.min(RH-T-h,Math.max(T+h,ny));
  else if(boxFree(o.x,ny,h,pf))o.y=ny;
  else hitY=true;
}
function ring(x,y,n,sp,dmg,off,sz){for(let i=0;i<n;i++)ebShoot(x,y,off+i*6.2832/n,sp,dmg,sz);}
function fan(x,y,a,n,spread,sp,dmg,sz){for(let i=0;i<n;i++)ebShoot(x,y,a+(i-(n-1)/2)*spread,sp,dmg,sz);}
function fmtTime(){const s=Math.floor(gtime/60);return ((s/60)|0)+':'+('0'+(s%60)).slice(-2);}
function buildOv(){
  ovLines.length=0;
  ovLines.push('피해 '+(P.dmg*P.dm).toFixed(1)+' · 연사 '+(60/P.delay).toFixed(1)+'/초 · 사거리 '+Math.round(P.rng)+' · 속도 '+P.spd.toFixed(2));
  let line='';
  for(let i=0;i<P.items.length;i++){
    line+=(line?' · ':'')+P.items[i];
    if((i+1)%3===0||i===P.items.length-1){ovLines.push(line);line='';}
  }
}
function pauseGame(){
  if(state!=='play')return;
  setState('pause');sticks.l.on=false;sticks.r.on=false;sticks.l.x=sticks.l.y=sticks.r.x=sticks.r.y=0;
  buildOv();ovStats=[['flag','B'+floorN+'F'],['skull',''+kills],['clock',fmtTime()],['heart',CHARS[P.ch||0].n]];ovLines.push('SEED '+runSeed+(runMode==='daily'?' (오늘의 도전)':''));
  SAVE.pt+=gtime-ptMark;ptMark=gtime;putSave();
}
function endRun(win){
  gain=Math.round((kills+(floorN-1)*15+bossKills*15+(win?60:0))*DIFFS[runDiff].gain);
  SAVE.pt+=gtime-ptMark;ptMark=gtime;SAVE.run=null;
  SAVE.sh+=gain;SAVE.runs++;SAVE.best=Math.max(SAVE.best,floorN+(win?1:0));if(win)SAVE.wins++;
  putSave();
}
function winGame(){
  setState('win');overT=0;ovTitle='배수구로 탈출했다';tr=null;
  endRun(true);
  buildOv();
  ovStats=[['trophy','클리어'],['skull',''+kills],['clock',fmtTime()],['crystal','+'+gain]];
  ovLines.push('SEED '+runSeed);
}
function splat(x,y,col,n){
  const c=cur.dcx;c.fillStyle=col;c.globalAlpha=0.55;
  for(let i=0;i<n+2;i++)c.fillRect(Math.round(x+vr(-6,6)),Math.round(y+vr(-4,6)),1+Math.floor(Math.random()*3),1+Math.floor(Math.random()*2));
  c.globalAlpha=1;
}
function drop(k,x,y,v){
  let px=Math.min(RW-T-6,Math.max(T+6,x+vr(-6,6))),py=Math.min(RH-T-6,Math.max(T+6,y+vr(-5,5)));
  if(tileAt(px,py)!==0){px=120+vr(-6,6);py=72+vr(-5,5);}
  const o=mkPk(k,px,py,v);
  if(k==='card')o.id=rndCard();
  cur.pk.push(o);
  return o;
}
function rollDrop(x,y){
  const lk=P.lucky?1.5:1,r=Math.random();
  if(r<0.22*lk)drop('coin',x,y,Math.random()<0.08?5:1);
  else if(r<0.34*lk)drop('heart',x,y,Math.random()<0.5?1:2);
  else if(r<0.42*lk)drop('bomb',x,y,1);
  else if(r<0.49*lk)drop('key',x,y,1);
  else if(r<0.54*lk)drop('soul',x,y,1);
  else if(r<0.59*lk)drop('card',x,y,1);
}
function react(e,t){
  if(e.rc>0||e.dead)return;
  const m=P.react?2:1;
  if(e.burn>0&&e.slow>0){
    e.burn=0;e.slow=0;e.rc=40;
    burst(e.x,e.y,16,'#e0f4ff',2.5,22);popup('증기 폭발!',e.x,e.y-10,'#e0f4ff');
    for(let i=0;i<enemies.length;i++){const o=enemies[i];if(!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<o.r+26)dmgEnemy(o,t.dmg*1.1*m);}
  }else if(e.burn>0&&e.pois>0){
    e.burn=0;e.pois=0;e.rc=40;
    burst(e.x,e.y,14,'#9aff5a',2.5,22);popup('맹독 불꽃!',e.x,e.y-10,'#b8ff6a');
    dmgEnemy(e,t.dmg*1.6*m);
  }else if(e.slow>0&&e.pois>0){
    e.slow=0;e.pois=0;e.rc=40;
    burst(e.x,e.y,14,'#9ad8ff',2.5,22);popup('부식 결빙!',e.x,e.y-10,'#9ad8ff');
    e.am=Math.max(e.am,1);dmgEnemy(e,t.dmg*1.3*m);e.slow=60;
  }
}
function detonate(b){
  b.a=false;
  burst(b.x,b.y,30,'#ff9a3a',3.5,30);burst(b.x,b.y,16,'#ffe080',2,18);
  shake=12;sfx('boom');
  for(let i=0;i<enemies.length;i++){const e=enemies[i];if(!e.dead&&Math.hypot(e.x-b.x,e.y-b.y)<e.r+30)dmgEnemy(e,e.boss?20:45);}
  if(Math.hypot(P.x-b.x,P.y-b.y)<28)hurtP(2);
  for(let i=0;i<ebs.length;i++)if(ebs[i].a&&Math.hypot(ebs[i].x-b.x,ebs[i].y-b.y)<30)ebs[i].a=false;
  let dirty=false;
  const c0=Math.floor((b.x-30)/T),c1=Math.floor((b.x+30)/T),r0=Math.floor((b.y-30)/T),r1=Math.floor((b.y+30)/T);
  for(let r=Math.max(1,r0);r<=Math.min(ROWS-2,r1);r++)for(let c=Math.max(1,c0);c<=Math.min(COLS-2,c1);c++){
    const i=r*COLS+c,v=cur.tiles[i];
    if((v===1||v===4)&&Math.hypot(c*T+8-b.x,r*T+8-b.y)<32){cur.tiles[i]=0;dirty=true;}
  }
  for(let k=0;k<4;k++){
    const d=DIRS[k];
    if(cur.hid[d]&&Math.hypot(b.x-DC[d][0],b.y-DC[d][1])<44){
      cur.hid[d]=false;cur.tiles[DI[d]]=3;dirty=true;
      const nb=cur.nb[d];if(nb)nb.seen=true;
      msg={t:150,a:'비밀방 발견!',b:'벽이 무너졌습니다',c:'#9ad8ff'};sfx('door');
    }
  }
  if(dirty)cur.bg=buildBg(cur);
  splat(b.x,b.y,'#191513',6);
}
function teleport(){
  for(let i=0;i<40;i++){
    const c=rnd(1,COLS-2),r=rnd(1,ROWS-2);
    if(cur.tiles[r*COLS+c]===0){P.x=c*T+8;P.y=r*T+8;P.inv=Math.max(P.inv,40);burst(P.x,P.y,16,'#eeaf8b',2,20);return;}
  }
}
function useActive(){
  if(state!=='play'||tr||intro>0||P.act<0)return;
  const a=ACTS[P.act];
  if(P.chg<a.ch)return;
  P.chg=0;a.f();sfx('item');
}
function useNova(){
  if(state!=='play'||tr||intro>0||P.nova<100)return;
  P.nova=0;P.inv=Math.max(P.inv,45);shake=10;sfx('nova');
  for(let i=0;i<24;i++){const t=fireTear(i*0.2618,0);if(t){t.dmg*=1.2;t.pierce=true;}}
  for(let i=0;i<ebs.length;i++)ebs[i].a=false;
  burst(P.x,P.y,30,'#9ae8ff',3,30);popup('물방울 파동!',P.x,P.y-14,'#9ae8ff');
}
function tgt(e){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.dx=dx/d;e.dy=dy/d;e.dd=d;}
function updEBs(){
  if(timeStop>0)return;
  for(let i=0;i<ebs.length;i++){
    const b=ebs[i];if(!b.a)continue;
    b.x+=b.vx;b.y+=b.vy;
    if(--b.life<=0||tearHit(b.x,b.y)){b.a=false;burst(b.x,b.y,2,'#ff7a9a',1,8);continue;}
    if(P.inv<=0&&Math.abs(b.x-P.x)<5+b.sz*2&&Math.abs(b.y-P.y)<5+b.sz*2){b.a=false;hurtP(b.dmg);}
  }
}
function updOrbs(){
  orbA+=0.07;
  const n=P.orb;
  for(let i=0;i<n;i++){
    const a=orbA+i*6.2832/n;
    orbX[i]=P.x+Math.cos(a)*22;orbY[i]=P.y+Math.sin(a)*22;
    for(let k=0;k<enemies.length;k++){
      const e=enemies[k];
      if(e.dead||e.sp0>0||e.ocd>0)continue;
      if(Math.hypot(e.x-orbX[i],e.y-orbY[i])<e.r+4){e.ocd=15;dmgEnemy(e,3);}
    }
    for(let k=0;k<ebs.length;k++){
      const b=ebs[k];
      if(b.a&&Math.abs(b.x-orbX[i])<6&&Math.abs(b.y-orbY[i])<6){b.a=false;burst(b.x,b.y,3,'#b8f0ff',1.2,10);}
    }
  }
}
function updPops(){for(let i=0;i<pops.length;i++){const p=pops[i];if(p.a){p.y-=0.25;if(--p.l<=0)p.a=false;}}}
function pickupItem(o){
  let it,key;
  if(o.act){it=ACTS[o.id];P.act=o.id;P.chg=it.ch;key='a'+o.id;}
  else{it=ITEMS[o.id];it.f(P);key='p'+o.id;}
  P.items.push(it.n);dexAdd(key);
  P.hold=it.ico;P.holdT=80;
  msg={t:170,a:it.n,b:it.d,c:'#ffe8a0'};sfx('item');
  burst(P.x,P.y,28,it.c[0],3,36);hitStop=10;itemFl=18;shake=6;vib(25);popup(pick(Q_ITEM),P.x,P.y-40,'#ffe080',80);
}
function applyPickup(o){
  switch(o.k){
    case 'coin':P.coins=Math.min(99,P.coins+o.v);sfx('coin');return true;
    case 'heart':if(P.hp>=P.mhp)return false;P.hp=Math.min(P.mhp,P.hp+o.v);sfx('pick');return true;
    case 'soul':if(P.soul>=12)return false;P.soul=Math.min(12,P.soul+o.v);sfx('pick');return true;
    case 'bomb':P.bombs=Math.min(99,P.bombs+o.v);sfx('pick');return true;
    case 'key':P.keys=Math.min(99,P.keys+o.v);sfx('pick');return true;
    case 'item':pickupItem(o);return true;
    case 'card':if(P.card>=0)return false;P.card=o.id;dexAdd('c'+o.id);sfx('pick');popup(CARDS[o.id].n,o.x,o.y-12,'#ffe8a0',60);return true;
  }
  return false;
}
function updPickups(){
  const pk=cur.pk;
  for(let i=pk.length-1;i>=0;i--){
    const o=pk[i],d=Math.hypot(o.x-P.x,o.y-P.y);
    if(o.cd>0)o.cd--;
    if(o.k==='trap'){if(d<7&&!tr&&cur.cleared)startTr(floorN>=4?'win':'floor','');continue;}
    if(P.magnet&&d<70&&d>1&&o.k!=='item'&&!o.pr){const mx=o.x+(P.x-o.x)/d*1.6,my=o.y+(P.y-o.y)/d*1.6;if(tileAt(mx,my)===0||tileAt(mx,my)===5){o.x=mx;o.y=my;}}
    if(d>=10)continue;
    if(o.pr){
      if(P.coins<o.pr){if(o.cd<=0){o.cd=90;popup('코인 부족',o.x,o.y-12,'#ff8a8a');}continue;}
      if(applyPickup(o)){P.coins-=o.pr;pk.splice(i,1);sfx('coin');}
      else if(o.cd<=0){o.cd=90;popup('가득 참',o.x,o.y-12,'#ffd0a0');}
      continue;
    }
    if(applyPickup(o))pk.splice(i,1);
  }
}
function updTr(){
  tr.t++;
  if(tr.t===12){
    if(tr.k==='room')changeRoom(tr.d);
    else if(tr.k==='floor')nextFloor();
    else{winGame();return;}
  }
  if(tr.t>=24)tr=null;
}
function lockCheck(){
  if(!cur.open||P.keys<=0)return;
  for(let i=0;i<4;i++){
    const d=DIRS[i];
    if(cur.lk[d]&&Math.hypot(P.x-DC[d][0],P.y-DC[d][1])<15){
      cur.lk[d]=false;
      const nb=cur.nb[d];if(nb)nb.lk[OPP[d]]=false;
      P.keys--;sfx('door');burst(DC[d][0],DC[d][1],12,'#ffd23a',2,20);
      return;
    }
  }
}
function assist(ax,ay){
  aax=ax;aay=ay;
  if(SET.aa==='off'||!touchUI)return;
  const hi=SET.aa==='high',lim=hi?0.55:0.32,bl=hi?0.85:0.55,base=Math.atan2(ay,ax),reach=P.rng*P.ss;
  let best=null,bd=9;
  for(let i=0;i<enemies.length;i++){
    const e=enemies[i];if(e.dead||e.sp0>0||e.am===0)continue;
    const dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);if(d>reach)continue;
    let df=Math.atan2(dy,dx)-base;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;df=Math.abs(df);
    const sc=df+d*0.002;if(df<lim&&sc<bd){bd=sc;best=e;}
  }
  if(best){let df=Math.atan2(best.y-P.y,best.x-P.x)-base;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;const na=base+df*bl;aax=Math.cos(na);aay=Math.sin(na);}
}
function vib(ms){if(SET.vib&&navigator.vibrate){try{navigator.vibrate(ms);}catch(e){}}}
function updPlayer(){
  readInput();
  const fr=cur.mut==='ice'?0.07:((mvx||mvy)?0.42:0.55);
  P.vx+=(mvx*P.spd-P.vx)*fr;P.vy+=(mvy*P.spd-P.vy)*fr;
  if(Math.abs(P.vx)<0.01)P.vx=0;
  if(Math.abs(P.vy)<0.01)P.vy=0;
  moveE(P,P.vx,P.vy,4,false,P.flyer);
  if(P.cd>0)P.cd--;
  if(P.inv>0)P.inv--;
  P.anim+=Math.hypot(P.vx,P.vy)*0.12;
  lockCheck();
  if(!P.flyer&&P.inv<=0&&tileAt(P.x,P.y+3)===5)hurtP(1);
  const am=Math.hypot(aimx,aimy);
  if(am>0.3&&P.cd<=0){assist(aimx/am,aimy/am);shoot(aax,aay);}
}
function updateGame(){
  if(tr){updTr();return;}
  if(hitStop>0){hitStop--;updParts();return;}
  if(intro>0){intro--;updParts();return;}
  gtime++;
  if(P.comboT>0&&--P.comboT===0)P.combo=0;
  if(P.holdT>0)P.holdT--;
  updPlayer();
  doorCheck();
  updBombs();
  updEnemies();
  updTears();
  updEBs();
  updOrbs();
  updPickups();
  if(cur.mut==='storm'&&!cur.cleared&&frame%70===0)ebShoot(vr(24,216),22,1.5708,1.3,1);
  if(!cur.cleared&&cur.spawned&&enemies.length===0){
    if(cur.type==='challenge'&&cur.wave<3){spawnEnemies(cur);sfx('boss');}
    else roomClear();
  }
  updParts();updPops();
  if(shake>0)shake*=0.85;
  if(msg&&--msg.t<=0)msg=null;
}
function step(){
  frame++;
  if(state==='play')updateGame();
  else if(state==='over'||state==='win'){overT++;updParts();updPops();}
}
function resetRun(){
  tr=null;shake=0;intro=0;timeStop=0;gain=0;ptMark=0;
  clearPools();
  for(let i=0;i<parts.length;i++)parts[i].a=false;
  for(let i=0;i<pops.length;i++)pops[i].a=false;
}
function newRun(){
  earlyN=0;P=newPlayer(curCh);floorN=1;floorS='B1F';kills=0;bossKills=0;gtime=0;bag.length=0;
  resetRun();
  enterFloor(true);
}
function wake(){try{if(navigator.wakeLock&&!wlk){navigator.wakeLock.request('screen').then(l=>{wlk=l;l.addEventListener('release',()=>{wlk=null;});}).catch(()=>{});}}catch(e){}}
function continueRun(){
  const r=SAVE.run;
  if(!r)return;
  runMode=r.mode;runDiff=r.diff;runSeed=r.seed;curCh=r.P.ch||0;
  earlyN=3;P=newPlayer(curCh);
  for(const k in r.P)P[k]=r.P[k];
  P.items=r.P.items.slice();P.hold=null;P.holdT=0;
  floorN=r.fl;floorS='B'+floorN+'F';kills=r.k;bossKills=r.bk;gtime=r.t;bag.length=0;
  for(let i=0;i<r.bag.length;i++)bag.push(r.bag[i]);
  resetRun();ptMark=gtime;
  enterFloor(false);
}
function shad(x,y,w){g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(x,y,w/2,w/5,0,0,6.2832);g.fill();}
function setScr(){ctx.setTransform(DPR,0,0,DPR,0,0);}
function setState(s){state=s;focusI=0;focusInit=true;focusReq=true;confirmDel=-1;ptr=null;}
function fmtPT(f){const s=Math.floor(f/60);const h=(s/3600)|0,m=((s%3600)/60)|0;return h>0?h+'시간 '+m+'분':m+'분 '+(s%60)+'초';}
function T2(s,x,y,sz,col,al,wt,ol){
  ctx.font=(wt||'bold')+' '+sz+'px '+FAM;ctx.textAlign=al||'left';ctx.textBaseline='middle';
  if(ol){ctx.lineJoin='round';ctx.lineWidth=Math.max(2,sz*0.2);ctx.strokeStyle=ol;ctx.strokeText(s,x,y);}
  ctx.fillStyle=col;ctx.fillText(s,x,y);
}
function wrapT(s,w,sz){
  ctx.font='bold '+sz+'px '+FAM;
  const out=[];let line='';
  for(const ch of s){
    if(ch==='\n'){out.push(line);line='';continue;}
    const t=line+ch;
    if(ctx.measureText(t).width>w&&line){out.push(line);line=ch;}else line=t;
  }
  if(line)out.push(line);
  return out;
}
function mixc(h,t){
  if(h.length!==7||h[0]!=='#')return h;
  const k=h+t;if(mcache[k])return mcache[k];
  const f=t>0?255:0,a=Math.abs(t);let r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);
  r=Math.round(r+(f-r)*a);g=Math.round(g+(f-g)*a);b=Math.round(b+(f-b)*a);
  return mcache[k]='rgb('+r+','+g+','+b+')';
}
function sbegin(a,x,y,w,h){
  a.vx=x;a.vy=y;a.vw=w;a.vh=h;
  if(areas.indexOf(a)<0)areas.push(a);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
}
function send(a,ch){
  ctx.restore();
  a.max=Math.max(0,ch-a.vh);
  if(a.y>a.max)a.y=a.max;
  if(a.y<0)a.y=0;
  if(a.max>0){
    const th=Math.max(24,a.vh*a.vh/ch),ty=a.vy+(a.vh-th)*(a.y/a.max);
    ctx.fillStyle='rgba(255,255,255,0.3)';rr(a.vx+a.vw-5,ty,4,th,2);ctx.fill();
  }
}
function colBox(){const cw=Math.min(W-16-SA.l-SA.r,600);return [(W-cw)/2,cw];}
function heroCry(sz,t){
  const ey=sz*0.16,er=sz*0.095;
  ctx.fillStyle='rgba(170,230,255,0.85)';for(let i=-1;i<=1;i+=2)for(let k=0;k<2;k++){const ph=((t*0.03+k*0.5+(i>0?0.2:0))%1);ctx.beginPath();ctx.ellipse(i*sz*0.2,ey+er*1.3+ph*sz*0.3,sz*0.022,sz*0.04*(1+ph),0,0,6.2832);ctx.globalAlpha=1-ph;ctx.fill();ctx.globalAlpha=1;}
}
function buyMeta(i){
  const m=META[i],lv=SAVE.lv[m.k]||0;
  if(lv>=m.max)return;
  if(SAVE.sh<m.cost[lv]){showToast('물 결정이 부족합니다');return;}
  SAVE.sh-=m.cost[lv];SAVE.lv[m.k]=lv+1;putSave();sfx('item');showToast(m.n+' 강화!');
}
function goHubFromRun(){clearPools();setState('hub');}
function gameBack(){
  mkSky();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(skyC,0,0,W,H);
  ctx.fillStyle='rgba(20,12,7,0.72)';ctx.fillRect(0,0,W,H);
  ctx.shadowColor='rgba(237,168,128,0.6)';ctx.shadowBlur=20;ctx.fillStyle='#0f0b08';ctx.fillRect(OX,OY,LW*S,LH*S);ctx.shadowBlur=0;
}
function playDown(id,type,x,y){
  if(x>W-58-SA.r&&y<58+SA.t){pauseGame();return;}
  const ctl=touchUI||type!=='mouse';
  if(!ctl)return;
  refBtns();
  for(let j=0;j<bn;j++){
    const bp=btnPos(j),k=bl[j];
    if(Math.hypot(x-bp[0],y-bp[1])<CT.br*1.2){
      if(k===0)placeBomb();else if(k===1)useActive();else if(k===2)useNova();else useCard();
      return;
    }
  }
  const s=x<W/2?sticks.l:sticks.r;
  if(s.on)return;
  s.on=true;s.id=id;s.ox=x;s.oy=y;s.x=0;s.y=0;
}
function playMove(id,x,y){
  const s=(sticks.l.on&&sticks.l.id===id)?sticks.l:((sticks.r.on&&sticks.r.id===id)?sticks.r:null);
  if(!s)return;
  let dx=x-s.ox,dy=y-s.oy;
  const d=Math.hypot(dx,dy);
  if(d>SR){s.ox+=dx/d*(d-SR);s.oy+=dy/d*(d-SR);dx=x-s.ox;dy=y-s.oy;}
  const dd=Math.hypot(dx,dy)||1,m=Math.min(1,dd/SR);
  s.x=m<0.12?0:dx/dd*m;s.y=m<0.12?0:dy/dd*m;
}
function loop(ts){
  requestAnimationFrame(loop);
  if(!last)last=ts;
  let dt=ts-last;last=ts;
  if(dt>100)dt=100;
  acc+=dt;
  while(acc>=16.667){acc-=16.667;step();}
  render();
}
function initAudio(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){AC=null;}}
  if(AC&&AC.state==='suspended')AC.resume();
}
function sfx(n){
  if(!AC)return;
  const now=AC.currentTime;
  if(sndLast[n]&&now-sndLast[n]<0.05)return;
  sndLast[n]=now;
  const vol=(SET.vol|0)/10;
  if(vol<=0)return;
  const d=SND[n],o=AC.createOscillator(),v=AC.createGain();
  o.type=d[3];o.frequency.setValueAtTime(d[0],now);o.frequency.exponentialRampToValueAtTime(Math.max(20,d[1]),now+d[2]);
  v.gain.setValueAtTime(Math.max(0.0002,d[4]*vol*1.6),now);v.gain.exponentialRampToValueAtTime(0.0001,now+d[2]);
  o.connect(v);v.connect(AC.destination);o.start(now);o.stop(now+d[2]+0.02);
}
function autoFS(){if(isTouch&&SET.afs&&!document.fullscreenElement)toggleFull();}
