function spawnEnemies(rm){
  if(rm.type==='boss'){
    const pool=BOSSF[floorN-1],bt=pool[rnd(0,pool.length-1)];
    const e=mkEnemy(bt,120,44);
    enemies.push(e);bossMax=e.mhp;
    if(bt==='b6'){e.x=84;const b=mkEnemy('b6',156,44);b.w=3;enemies.push(b);bossMax+=b.mhp;}
    intro=110;introName=e.name;introSpr=e.sp;sfx('boss');
    return;
  }
  const free=[];
  for(let r=1;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++)if(rm.tiles[r*COLS+c]===0)free.push([c*T+8,r*T+8]);
  shuffle(free);
  const pool=[];
  for(let i=0;i<SPAWNS.length;i++)if(ET[SPAWNS[i]].minF<=floorN)pool.push(SPAWNS[i]);
  let budget=3+floorN*2+rnd(0,3)+DIFFS[runDiff].ex,n=0;
  if(rm.type==='challenge'){budget+=2+rm.wave*2;rm.wave++;}
  while(budget>0&&n<9&&free.length){
    const opts=[];
    for(let i=0;i<pool.length;i++)if(ET[pool[i]].cost<=budget)opts.push(pool[i]);
    if(!opts.length)break;
    const k=opts[rnd(0,opts.length-1)];
    let idx=-1;
    for(let i=0;i<free.length;i++)if(Math.hypot(free[i][0]-P.x,free[i][1]-P.y)>56){idx=i;break;}
    if(idx<0)break;
    const p=free.splice(idx,1)[0];
    const e=mkEnemy(k,p[0],p[1]);
    if(floorN>=2&&ET[k].cost>=2&&rng()<0.12){e.ch=rnd(1,3);if(e.ch===2){e.hp*=2;e.mhp*=2;}}
    enemies.push(e);
    budget-=ET[k].cost;n++;
  }
  if(!enemies.length)enemies.push(mkEnemy('zombie',free.length?free[0][0]:120,free.length?free[0][1]:40));
  if(rm.type==='challenge'){msg={t:120,a:'웨이브 '+rm.wave+' / 3',b:'모든 적을 처치하세요',c:'#ff9ad0'};return;}
  rm.mut=rng()<0.28?MUTK[rnd(0,MUTK.length-1)]:'';
  if(rm.mut)msg={t:150,a:MUT[rm.mut].n,b:MUT[rm.mut].d,c:MUT[rm.mut].c};
}
function mkEnemy(t,x,y){
  const d=ET[t],m=(d.boss?1:1+(floorN-1)*0.3)*DIFFS[runDiff].hp;
  return {t:t,x:x,y:y,vx:0,vy:0,hp:d.hp*m,mhp:d.hp*m,r:d.r,sp:d.spr,spd:d.spd,dmg:d.dmg,fl:!!d.fl,boss:!!d.boss,name:d.name||'',sp0:d.boss?70:45,tm:rnd(0,30),st:0,fh:0,pois:0,burn:0,slow:0,ocd:0,rc:0,dead:false,dx:0,dy:0,dd:0,cx:0,cy:0,tx:0,ty:0,sx:0,sy:0,z:0,ang:0,p2:false,w:0,cyc:0,ph:0,ch:0,am:1};
}
function clampBoss(e){e.x=Math.min(RW-T-e.r,Math.max(T+e.r,e.x));e.y=Math.min(RH-T-e.r,Math.max(T+e.r,e.y));}
function dmgEnemy(e,d){
  if(e.sp0>0||e.dead)return;
  if(e.am===0){sfx('hit');return;}
  d*=e.am;
  e.hp-=d;e.fh=4;sfx('hit');
  if(SET.dmgnum&&d>=1)popup(''+Math.round(d),e.x+vr(-4,4),e.y-e.r-3,d>=10?'#ffd060':'#ffffff',26);
  P.nova=Math.min(100,P.nova+Math.min(d,12)*0.35*P.novaR);
  if(e.hp<=0)killEnemy(e);
}
function enemyBlast(x,y,r){
  burst(x,y,18,'#ff8a3a',2.5,22);shake=Math.max(shake,8);sfx('boom');
  if(Math.hypot(P.x-x,P.y-y)<r+4)hurtP(2);
}
function killEnemy(e){
  if(e.dead)return;
  e.dead=true;kills++;hitStop=e.boss?8:2;if(shake<(e.boss?10:3))shake=e.boss?10:3;if(e.boss)vib(35);
  if(kills===1&&!e.boss){for(let i=0;i<3;i++)drop('coin',e.x,e.y,1);popup('첫 헹굼 완료',e.x,e.y-18,'#ffe080',70);}if(!e.boss&&Math.random()<0.12)popup(pick(Q_KILL),e.x,e.y-8,'#ffe080',40);
  splat(e.x,e.y,BLOOD[e.t]||'#8a2030',e.boss?6:3);
  burst(e.x,e.y,e.boss?40:10,e.boss?'#ffd060':'#ff7a8a',e.boss?3:2,e.boss?40:22);
  sfx(e.boss?'boss':'kill');
  if(P.comboT>0)P.combo++;else P.combo=1;
  P.comboT=150;
  if(P.combo>=5&&P.combo%5===0){drop('coin',e.x,e.y,1);popup('콤보 x'+P.combo,e.x,e.y-12,'#ffe060');}
  if(e.t==='splitter'){for(let i=0;i<2;i++){const ox=e.x+(i?6:-6),ok=boxFree(ox,e.y,3.5);const m=mkEnemy('mini',ok?ox:e.x,e.y);m.sp0=10;enemies.push(m);}}
  if(e.t==='bomber')enemyBlast(e.x,e.y,24);
  if(e.ch===3)ring(e.x,e.y,8,1.3,1,0,1);
  if(!e.boss){
    const lk=P.lucky?1.5:1;
    if(Math.random()<P.lifest)drop('heart',e.x,e.y,1);
    if(Math.random()<(cur.mut==='bounty'?0.5:0.12)*lk)drop('coin',e.x,e.y,1);
    if(Math.random()<0.02*lk)drop('key',e.x,e.y,1);
    if(Math.random()<0.03*lk)drop('bomb',e.x,e.y,1);
    if(e.ch)drop('coin',e.x,e.y,5);
  }else{
    let alive=false;
    for(let i=0;i<enemies.length;i++){const o=enemies[i];if(o!==e&&!o.dead&&o.boss)alive=true;}
    if(!alive){
      bossKills++;
      for(let i=0;i<enemies.length;i++){const o=enemies[i];if(o!==e&&!o.dead){o.dead=true;burst(o.x,o.y,8,'#ff7a8a',2,20);}}
      for(let i=0;i<ebs.length;i++)ebs[i].a=false;
      shake=14;
    }
  }
}
function updEnemy(e){
  if(e.fh>0)e.fh--;
  if(e.sp0>0){e.sp0--;return;}
  e.tm++;
  if(e.ocd>0)e.ocd--;
  if(e.rc>0)e.rc--;
  if(e.pois>0){e.pois--;if(e.pois%30===0)dmgEnemy(e,P.dmg*0.35);}
  if(e.burn>0){e.burn--;if(e.burn%12===0)dmgEnemy(e,P.dmg*0.2);}
  if(e.slow>0)e.slow--;
  if(e.dead)return;
  tgt(e);
  const sf=(e.slow>0?0.5:1)*(cur.mut==='haste'&&!e.boss?1.35:1)*(e.ch===1?1.4:1);
  AI[e.t](e,sf);
  if(!e.dead&&P.inv<=0&&e.dd<e.r+3&&e.z<6)hurtP(e.dmg);
}
function updEnemies(){
  if(timeStop>0)timeStop--;
  else for(let i=0;i<enemies.length;i++){const e=enemies[i];if(!e.dead)updEnemy(e);}
  let j=0;
  for(let i=0;i<enemies.length;i++)if(!enemies[i].dead)enemies[j++]=enemies[i];
  enemies.length=j;
}
function bossRatio(){
  let h=0,has=false;
  for(let i=0;i<enemies.length;i++){const e=enemies[i];if(e.boss&&!e.dead){h+=e.hp;has=true;}}
  return has?Math.max(0,h/bossMax):-1;
}
