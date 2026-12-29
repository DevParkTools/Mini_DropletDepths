function getTear(){for(let i=0;i<tears.length;i++){tc=(tc+1)%tears.length;if(!tears[tc].a)return tears[tc];}return null;}
function burst(x,y,n,col,sp,life){for(let i=0;i<n;i++){const a=Math.random()*6.2832,s=Math.random()*sp;part(x,y,Math.cos(a)*s,Math.sin(a)*s,life||20,col,Math.random()<0.5?0.75:1.5);}}
function tearHit(x,y){
  const c=Math.floor(x/T),r=Math.floor(y/T);
  if(c<0||r<0||c>=COLS||r>=ROWS)return 2;
  const t=cur.tiles[r*COLS+c];
  if(t===0||t===5||t===6)return 0;
  if(t===3)return(!cur.open||cur.lk[doorDir(c,r)])?2:0;
  return t;
}
function ebShoot(x,y,a,sp,dmg,sz){
  const b=getEB();if(!b)return;
  b.a=true;b.x=x;b.y=y;b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;b.life=260;b.dmg=dmg||1;b.sz=sz||1;
}
function hurtP(d){
  if(P.inv>0||tr||intro>0||state!=='play')return;
  if(P.shieldOn){P.shieldOn=false;P.inv=50;burst(P.x,P.y,12,'#7ad8ff',2,20);sfx('hit');return;}
  if(P.soul>0){const s=Math.min(P.soul,d);P.soul-=s;d-=s;}
  P.hp-=d;hitStop=4;P.inv=DIFFS[runDiff].inv;shake=7;sfx('hurt');P.combo=0;P.comboT=0;
  if(SET.vib&&navigator.vibrate){try{navigator.vibrate(40);}catch(e){}}
  burst(P.x,P.y,10,'#ff5a6a',2,20);hurtFl=14;
  popup(P.hp===1?pick(Q_LOW):pick(Q_HURT),P.x,P.y-14,'#ff9aa8',50);
  if(P.hp<=0){P.hp=0;die();}
}
function die(){
  setState('over');overT=0;ovTitle='추출 완료';
  endRun(false);
  buildOv();
  ovStats=[['flag','B'+floorN+'F'],['skull',''+kills],['clock',fmtTime()],['crystal','+'+gain]];
  ovLines.unshift('추출된 원인: '+pick(CAUSE),'"'+rankT()+'"','생수 보존율 '+Math.min(99,floorN*floorN*0.9+kills*0.02).toFixed(1)+'%');
  ovLines.push('SEED '+runSeed);
  burst(P.x,P.y,30,'#5cc8ff',3,40);
}
function explode(x,y,d){
  burst(x,y,14,'#ff9a3a',2.5,18);sfx('kill');
  for(let i=0;i<enemies.length;i++){const e=enemies[i];if(!e.dead&&Math.hypot(e.x-x,e.y-y)<e.r+24)dmgEnemy(e,d);}
}
function curDmg(){return P.dmg*P.dm*(P.berserk&&P.hp<=2?1.8:1)*(P.multi>1?0.8:1);}
function fireTear(a,ox){
  const t=getTear();if(!t)return null;
  t.a=true;t.x=P.x+Math.cos(a)*4-Math.sin(a)*ox;t.y=P.y-3+Math.sin(a)*4+Math.cos(a)*ox;
  t.vx=Math.cos(a)*P.ss+P.vx*0.35;t.vy=Math.sin(a)*P.ss+P.vy*0.35;
  t.life=P.rng;t.ml=P.rng;t.dmg=curDmg();t.crit=false;
  if(P.crit>0&&Math.random()<P.crit){t.dmg*=2;t.crit=true;}
  t.sz=P.size;t.pierce=P.pierce;t.bounce=P.bounce;t.home=P.home;t.lh=null;t.split=P.split;t.expl=P.expl;t.spec=P.spec;
  t.pois=P.pois;t.burn=P.burn;t.frz=P.frz;
  t.k=P.coinT?4:(P.burn?1:(P.pois?2:(P.frz?3:0)));
  return t;
}
function shoot(ax,ay){
  const base=Math.atan2(ay,ax),n=P.multi;
  for(let i=0;i<n;i++)fireTear(base+(i-(n-1)/2)*0.15,0);
  if(P.back)fireTear(base+Math.PI,0);
  P.cd=P.delay;sfx('shot');
}
function splitTear(t){
  const a=Math.atan2(t.vy,t.vx);
  for(let s=-1;s<=1;s+=2){
    const n=getTear();if(!n)return;
    n.a=true;n.x=t.x;n.y=t.y;n.vx=Math.cos(a+s*1.1)*3;n.vy=Math.sin(a+s*1.1)*3;
    n.life=16;n.ml=16;n.dmg=t.dmg*0.4;n.sz=0.6;n.pierce=false;n.bounce=0;n.home=0;n.lh=null;n.split=false;n.expl=false;n.crit=false;n.spec=false;n.pois=t.pois;n.burn=t.burn;n.frz=t.frz;n.k=t.k;
  }
}
function chainHit(e,t){
  let best=null,bd=52;
  for(let i=0;i<enemies.length;i++){const o=enemies[i];if(o===e||o.dead||o.sp0>0)continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<bd){bd=d;best=o;}}
  if(!best)return;
  const n=6;
  for(let i=1;i<=n;i++)part(e.x+(best.x-e.x)*i/n,e.y+(best.y-e.y)*i/n,0,0,8,'#bfe4ff',1);
  dmgEnemy(best,t.dmg*0.6);
}
function hitByTear(t,e){
  dmgEnemy(e,t.dmg);
  if(t.pois)e.pois=130;
  if(t.burn)e.burn=100;
  if(t.frz)e.slow=140;
  if(t.pois||t.burn||t.frz)react(e,t);
  burst(t.x,t.y,3,t.crit?'#ffe060':'#7ad0ff',1.2,12);
  if(P.coinT&&Math.random()<0.08)drop('coin',e.x,e.y,1);
  if(P.chain&&Math.random()<0.35)chainHit(e,t);
  if(t.expl)explode(t.x,t.y,t.dmg*0.6);
  if(t.split)splitTear(t);
  if(t.pierce){t.lh=e;t.dmg*=0.9;}else t.a=false;
}
function hitPoop(x,y){
  const c=Math.floor(x/T),r=Math.floor(y/T),i=r*COLS+c;
  burst(x,y,4,'#7a5a34',1.4,14);
  if(--cur.hp[i]<=0){
    cur.tiles[i]=0;cur.bg=buildBg(cur);sfx('kill');
    burst(c*T+8,r*T+8,10,'#7a5a34',2,22);
    if(Math.random()<0.3)drop('coin',c*T+8,r*T+8,1);
    else if(Math.random()<0.1)drop('heart',c*T+8,r*T+8,1);
  }
}
function placeBomb(){
  if(P.bombs<=0||tr||intro>0)return;
  for(let i=0;i<bombs.length;i++){const b=bombs[i];if(!b.a){b.a=true;b.x=P.x;b.y=P.y+2;b.t=70;P.bombs--;sfx('pick');return;}}
}
function updBombs(){
  for(let i=0;i<bombs.length;i++){const b=bombs[i];if(b.a&&--b.t<=0)detonate(b);}
}
function updTears(){
  for(let i=0;i<tears.length;i++){
    const t=tears[i];if(!t.a)continue;
    if(t.home>0){
      let best=null,bd=9999;
      for(let k=0;k<enemies.length;k++){const e=enemies[k];if(e.dead||e.sp0>0)continue;const d=Math.hypot(e.x-t.x,e.y-t.y);if(d<bd){bd=d;best=e;}}
      if(best&&bd<110&&bd>0){
        const sp=Math.hypot(t.vx,t.vy)||1;
        t.vx+=(best.x-t.x)/bd*t.home;t.vy+=(best.y-t.y)/bd*t.home;
        const m=Math.hypot(t.vx,t.vy)||1;t.vx=t.vx/m*sp;t.vy=t.vy/m*sp;
      }
    }
    t.x+=t.vx;t.y+=t.vy;
    if(--t.life<=0){t.a=false;burst(t.x,t.y,3,'#7ad0ff',1,10);continue;}
    const th=tearHit(t.x,t.y);
    if(th){
      if(t.spec&&(th===1||th===4)){}
      else{
        if(th===4)hitPoop(t.x,t.y);
        if(t.bounce>0){
          const px=t.x-t.vx,py=t.y-t.vy;
          if(!tearHit(t.x,py))t.vy=-t.vy;
          else if(!tearHit(px,t.y))t.vx=-t.vx;
          else{t.vx=-t.vx;t.vy=-t.vy;}
          t.x=px;t.y=py;t.bounce--;
        }else{t.a=false;burst(t.x,t.y,3,'#7ad0ff',1,10);continue;}
      }
    }
    for(let k=0;k<enemies.length;k++){
      const e=enemies[k];
      if(e.dead||e.sp0>0||t.lh===e)continue;
      const rr=e.r+2.5*t.sz;
      if(Math.abs(e.x-t.x)>rr||Math.abs(e.y-t.y)>rr)continue;
      if(Math.hypot(e.x-t.x,e.y-t.y)>rr)continue;
      hitByTear(t,e);
      if(!t.a)break;
    }
  }
}
