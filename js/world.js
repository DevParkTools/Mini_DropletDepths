function doorDir(c,r){return r===0?'u':(r===ROWS-1?'d':(c===0?'l':'r'));}
function mkRoom(x,y){return {gx:x,gy:y,type:'normal',cleared:false,open:false,visited:false,seen:false,spawned:false,nb:{u:null,d:null,l:null,r:null},lk:{u:false,d:false,l:false,r:false},hid:{u:false,d:false,l:false,r:false},wave:0,tiles:null,hp:null,bg:null,dec:null,dcx:null,pk:[],dist:0,mut:''};}
function genFloorSeeded(){srand((runSeed*131+floorN*7919)>>>0);genFloor();}
function genFloor(){
  for(let at=0;at<400;at++){
    const gr=[];for(let y=0;y<GN;y++)gr.push(new Array(GN).fill(null));
    const list=[];
    const mk=(x,y)=>{const r=mkRoom(x,y);gr[y][x]=r;list.push(r);return r;};
    const target=6+floorN+rnd(0,2);
    const st=mk(3,3);
    const q=[st];
    while(q.length&&list.length<target){
      const c=q.shift();
      const dirs=shuffle([[0,-1],[0,1],[-1,0],[1,0]]);
      for(let i=0;i<4;i++){
        const nx=c.gx+dirs[i][0],ny=c.gy+dirs[i][1];
        if(nx<0||ny<0||nx>=GN||ny>=GN||gr[ny][nx]||list.length>=target)continue;
        let cnt=0;
        if(nx>0&&gr[ny][nx-1])cnt++;
        if(nx<GN-1&&gr[ny][nx+1])cnt++;
        if(ny>0&&gr[ny-1][nx])cnt++;
        if(ny<GN-1&&gr[ny+1][nx])cnt++;
        if(cnt>1||rng()<0.4)continue;
        q.push(mk(nx,ny));
      }
    }
    if(list.length<target)continue;
    for(let i=0;i<list.length;i++){
      const r=list[i];
      r.nb.u=r.gy>0?gr[r.gy-1][r.gx]:null;
      r.nb.d=r.gy<GN-1?gr[r.gy+1][r.gx]:null;
      r.nb.l=r.gx>0?gr[r.gy][r.gx-1]:null;
      r.nb.r=r.gx<GN-1?gr[r.gy][r.gx+1]:null;
    }
    const leaves=[];
    for(let i=0;i<list.length;i++){
      const r=list[i];
      const n=(r.nb.u?1:0)+(r.nb.d?1:0)+(r.nb.l?1:0)+(r.nb.r?1:0);
      if(r!==st&&n===1)leaves.push(r);
    }
    if(leaves.length<2)continue;
    const bq=[st],seen=[st];st.dist=0;
    while(bq.length){
      const c=bq.shift(),ns=[c.nb.u,c.nb.d,c.nb.l,c.nb.r];
      for(let k=0;k<4;k++){const n=ns[k];if(n&&seen.indexOf(n)<0){n.dist=c.dist+1;seen.push(n);bq.push(n);}}
    }
    shuffle(leaves);
    leaves.sort((a,b)=>b.dist-a.dist);
    const rest=leaves.slice(1);
    finishFloor(list,st,leaves[0],rest[0],rest.length>1?rest[1]:null,rest.length>2&&floorN>=2?rest[2]:null);
    return;
  }
  const a=mkRoom(3,3),b=mkRoom(4,3),c=mkRoom(2,3),d=mkRoom(3,2);
  a.nb.r=b;b.nb.l=a;a.nb.l=c;c.nb.r=a;a.nb.u=d;d.nb.d=a;
  finishFloor([a,b,c,d],a,c,b,d,null);
}
function finishFloor(list,st,boss,item,shop,chal){
  st.type='start';st.cleared=true;st.open=true;
  boss.type='boss';
  item.type='item';item.cleared=true;item.open=true;
  const act=rng()<0.28;
  const ip=mkPk('item',120,72,1);ip.id=act?pickAct():pickItem();ip.act=act;
  item.pk.push(ip);
  if(floorN>=2){
    for(let i=0;i<4;i++){const d=DIRS[i],nb=item.nb[d];if(nb){item.lk[d]=true;nb.lk[OPP[d]]=true;}}
    st.pk.push(mkPk('key',60,50,1));
  }
  if(shop){
    shop.type='shop';shop.cleared=true;shop.open=true;
    const si=sale('item',40,64,15);si.id=pickItem();
    const sc2=sale('card',200,64,6,1);sc2.id=rndCard();
    shop.pk.push(si,sale('heart',80,64,3,2),sale('bomb',120,64,5,1));
    shop.pk.push(rng()<0.5?sale('key',160,64,5,1):sale('soul',160,64,4,2),sc2);
  }
  if(chal){chal.type='challenge';}
  const occ={};
  for(let i=0;i<list.length;i++)occ[list[i].gx*10+list[i].gy]=list[i];
  const cands=[];
  for(let i=0;i<list.length;i++){
    const r=list[i];
    if(r.type!=='normal')continue;
    for(let k=0;k<4;k++){
      const d=DIRS[k],nx=r.gx+(d==='l'?-1:(d==='r'?1:0)),ny=r.gy+(d==='u'?-1:(d==='d'?1:0));
      if(nx<0||ny<0||nx>=GN||ny>=GN||occ[nx*10+ny])continue;
      let cnt=0;
      if(occ[(nx-1)*10+ny])cnt++;if(occ[(nx+1)*10+ny])cnt++;if(occ[nx*10+ny-1])cnt++;if(occ[nx*10+ny+1])cnt++;
      if(cnt===1)cands.push([r,d,nx,ny]);
    }
  }
  if(cands.length&&floorN>=1){
    const c=cands[rnd(0,cands.length-1)],sr=mkRoom(c[2],c[3]);
    sr.type='secret';sr.cleared=true;sr.open=true;
    c[0].nb[c[1]]=sr;sr.nb[OPP[c[1]]]=c[0];c[0].hid[c[1]]=true;
    sr.pk.push(mkPk('coin',84,72,5),mkPk('heart',120,72,2));
    const cd=mkPk('card',156,72,1);cd.id=rndCard();sr.pk.push(cd);
    if(rng()<0.4){const si2=mkPk('item',120,44,1);si2.id=pickItem();sr.pk.push(si2);}
    list.push(sr);
  }
  rooms=list;startRoom=st;
  if(P&&P.mapper)revealAll();
}
function setupRoom(rm){
  if(!rm.tiles){
    rm.tiles=mkTiles(rm);
    rm.hp=new Uint8Array(COLS*ROWS);
    for(let i=0;i<rm.tiles.length;i++)if(rm.tiles[i]===4)rm.hp[i]=4;
    rm.bg=buildBg(rm);rm.dec=mkc(RW*K,RH*K);rm.dcx=rm.dec.getContext('2d');rm.dcx.scale(K,K);
  }
  rm.visited=true;rm.seen=true;
  const ns=[rm.nb.u,rm.nb.d,rm.nb.l,rm.nb.r];
  for(let i=0;i<4;i++)if(ns[i]&&!rm.hid[DIRS[i]])ns[i].seen=true;
  enemies.length=0;timeStop=0;
  rm.open=rm.cleared;
  if(P.shield)P.shieldOn=true;
  if(!rm.cleared&&!rm.spawned){rm.spawned=true;spawnEnemies(rm);}
}
function tileAt(x,y){
  const c=Math.floor(x/T),r=Math.floor(y/T);
  if(c<0||r<0||c>=COLS||r>=ROWS)return 2;
  return cur.tiles[r*COLS+c];
}
function solidAt(x,y,pf){
  const c=Math.floor(x/T),r=Math.floor(y/T);
  if(c<0||r<0||c>=COLS||r>=ROWS)return true;
  const t=cur.tiles[r*COLS+c];
  if(t===0||t===5)return false;
  if(t===6)return !pf;
  if(t===3)return !cur.open||cur.lk[doorDir(c,r)];
  return true;
}
function roomClear(){
  stamp=50;stampS=pick(Q_CLEAR);
  if(!tipClear&&SAVE.runs===0&&floorN===1){tipClear=true;tipT=0;}
  cur.cleared=true;cur.open=true;sfx('door');
  if(P.act>=0&&P.chg<ACTS[P.act].ch)P.chg++;
  if(P.regen&&Math.random()<0.4&&P.hp<P.mhp){P.hp++;popup('재생',P.x,P.y-12,'#ff9ac8');}
  if(cur.type==='boss'){
    const ip=mkPk('item',88,72,1);
    if(Math.random()<0.2){ip.id=pickAct();ip.act=true;}else ip.id=pickItem();
    cur.pk.push(ip);
    cur.pk.push(mkPk('trap',152,72,1));
    for(let i=0;i<4;i++)drop('coin',120,100,1);
    if(Math.random()<0.5)drop('heart',120,100,2);
  }else if(cur.type==='challenge'){
    const ip=mkPk('item',120,72,1);ip.id=pickItem();cur.pk.push(ip);
    for(let i=0;i<3;i++)drop('coin',120,100,1);
    drop('card',120,100,1);
  }else{
    if(earlyN<3){
      if(earlyN===0){for(let i=0;i<3;i++)drop('coin',120,72,1);drop('heart',120,72,1);}
      else if(earlyN===1){drop('bomb',120,72,1);drop('key',120,72,1);for(let i=0;i<2;i++)drop('coin',120,72,1);}
      else{drop('card',120,72,1);drop('soul',120,72,1);for(let i=0;i<2;i++)drop('coin',120,72,1);}
      earlyN++;popup('첫 3방 보너스',P.x,P.y-20,'#9ae8ff',80);
    }else rollDrop(120,72);
    if(cur.mut==='bounty')for(let i=0;i<3;i++)drop('coin',120,72,1);
  }
}
function changeRoom(dir){
  const nb=cur.nb[dir];
  if(!nb)return;
  cur=nb;clearPools();
  P.vx=0;P.vy=0;
  if(dir==='u'){P.x=120;P.y=RH-T-12;}
  else if(dir==='d'){P.x=120;P.y=T+12;}
  else if(dir==='l'){P.x=RW-T-12;P.y=72;}
  else{P.x=T+12;P.y=72;}
  setupRoom(cur);
}
function nextFloor(){
  floorN++;clearPools();floorS='B'+floorN+'F';
  P.hp=Math.min(P.mhp,P.hp+2);
  genFloorSeeded();
  cur=startRoom;P.x=120;P.y=72;P.vx=0;P.vy=0;
  setupRoom(cur);
  msg={t:170,a:floorS,b:FLOORS[floorN-1],c:'#ffe8a0'};
  saveRun();
}
function doorCheck(){
  if(!cur.open||tr)return;
  const c=Math.floor(P.x/T),r=Math.floor(P.y/T);
  if(c<0||r<0||c>=COLS||r>=ROWS||cur.tiles[r*COLS+c]!==3)return;
  sfx('door');startTr('room',doorDir(c,r));
}
function enterFloor(first){
  genFloorSeeded();
  cur=startRoom;P.x=120;P.y=72;
  setupRoom(cur);
  if(first&&floorN===1){const gp=mkPk('item',120,106,1);gp.id=pickItem();cur.pk.push(gp);popup('첫 판 선물입니다',120,92,'#ffe080',140);}
  tipT=0;tipClear=false;msg={t:first?200:170,a:'B'+floorN+'F '+FLOORS[floorN-1],b:first?pick(Q_START):FLOORS[floorN-1],c:'#ffe8a0'};
  setState('play');
  saveRun();
}
function hitArea(x,y,w,h,fn,a){const vis=!a||(y+h>a.vy&&y<a.vy+a.vh);hits.push({x:x,y:y,w:w,h:h,fn:fn,vis:vis,a:a});}
function areaAt(x,y){
  for(let i=areas.length-1;i>=0;i--){const a=areas[i];if(x>=a.vx&&x<=a.vx+a.vw&&y>=a.vy&&y<=a.vy+a.vh)return a;}
  return null;
}
function tile(x,y,w,h,label,sub,ic,fn,a,col,bd){
  btn(x,y,w,h,'',fn,{area:a,col:col,bd:bd});
  if(!(y+h>a.vy&&y<a.vy+a.vh))return;
  ico(ic,x+w/2,y+h*0.34,Math.min(h*0.34,UFS*2.1),'#ffe8a0');
  T2(label,x+w/2,y+h*(sub?0.66:0.72),UFS*0.98,'#fff','center');
  if(sub)T2(sub,x+w/2,y+h*0.86,UFS*0.72,'#eedace','center');
}
