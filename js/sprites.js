function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function flashOf(c){const f=mkc(c.width,c.height),x=f.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return f;}
function wrapSpr(c){return {c:c,f:flashOf(c),w:c.width/R,h:c.height/R};}
function mkSpr(w,h,fn,ol){const p=new Pix(w,h);fn(p);if(ol!==false)p.outline(ol||'#1e1611');return wrapSpr(p.build());}
function gridSpr(grid,w,h){
  const a=epx(epx(grid,w,h),w*2,h*2),p=new Pix(w,h,0);
  for(let y=0;y<h*4;y++)for(let x=0;x<w*4;x++)p.sp(x,y,a[y][x]);
  return wrapSpr(p.build());
}
function strSpr(rows,pal){
  const grid=[];
  for(let y=0;y<rows.length;y++){const r=[];for(let x=0;x<rows[y].length;x++){const ch=rows[y][x];r.push(ch==='.'?null:pal[ch]);}grid.push(r);}
  return gridSpr(grid,rows[0].length,rows.length);
}
function mkHeart(st){
  const rows=["..kk.kk..",".krrkrrk.",".krrrrrk.","..krrrk..","...krk...","....k...."];
  const base=(st==='sf'||st==='sh')?'#6ab4ff':'#ff4a5a';
  const full=(st==='full'||st==='sf'),half=(st==='half'||st==='sh');
  const grid=[];
  for(let y=0;y<6;y++){const r=[];for(let x=0;x<9;x++){
    const ch=rows[y][x];
    if(ch==='.')r.push(null);
    else if(ch==='k')r.push('#2d221b');
    else r.push(full?base:(half&&x<4?base:'#3d332d'));
  }grid.push(r);}
  const o=gridSpr(grid,9,6);o.f=o.c;return o;
}
function mkTear(a,b,h){return mkSpr(5,5,p=>{p.ell(2.5,2.5,2.5,2.5,a);p.px(1,1,h);},b);}
function mkIcon(it){const p=new Pix(12,12);if(it.card){p.rect(1,0,10,12,'#f4ecd8');p.rect(2,1,8,10,'#3b291f');}ICON[it.ic](p,it.c[0],it.c[1]);p.outline('#1e1611');return p.build();}
function part(x,y,vx,vy,life,col,sz){
  for(let i=0;i<parts.length;i++){pc=(pc+1)%parts.length;const p=parts[pc];if(!p.a){p.a=true;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.l=life;p.ml=life;p.c=col;p.s=sz;return;}}
}
function mkPk(k,x,y,v){return {k:k,x:x,y:y,v:v||1,id:0,act:false,pr:0,prS:'',cd:0};}
function mkTiles(rm){
  const t=new Uint8Array(COLS*ROWS);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(r===0||r===ROWS-1||c===0||c===COLS-1)t[r*COLS+c]=2;
  for(let i=0;i<4;i++){const d=DIRS[i];if(rm.nb[d]&&!rm.hid[d])t[DI[d]]=3;}
  if(rm.type==='normal'){
    for(let tries=0;tries<24;tries++){
      const tt=new Uint8Array(t);
      const n=rnd(0,10);
      for(let i=0;i<n;i++){
        const c=rnd(1,COLS-2),r=rnd(1,ROWS-2),k=rng(),q=rng();
        let type=1;
        if(q<0.18)type=4;
        else if(q<(floorN>=2?0.3:0.24))type=5;
        else if(q<0.38)type=6;
        const cells=type===6?[[c,r],[c+1,r],[c+2,r]]:(k<0.5?[[c,r]]:(k<0.75?[[c,r],[c+1,r]]:[[c,r],[c,r+1]]));
        for(let m=0;m<cells.length;m++){
          const qc=cells[m][0],qr=cells[m][1];
          if(qc<1||qc>COLS-2||qr<1||qr>ROWS-2||isKeep(qc,qr))continue;
          tt[qr*COLS+qc]=type;
        }
      }
      if(connected(tt)){t.set(tt);break;}
    }
  }
  return t;
}
function updParts(){
  for(let i=0;i<parts.length;i++){
    const p=parts[i];if(!p.a)continue;
    p.x+=p.vx;p.y+=p.vy;p.vy+=0.02;p.vx*=0.97;
    if(--p.l<=0)p.a=false;
  }
}
function startTr(kind,dir){tr={k:kind,d:dir,t:0};}
function startRun(mode,ch,diff){wake();
  runMode=mode||'normal';
  curCh=ch!==undefined?ch:(SAVE.ch||0);
  SAVE.ch=curCh;
  runDiff=diff!==undefined?diff:(SET.diff|0);
  const d=new Date();
  runSeed=runMode==='daily'?d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate():Math.floor(Math.random()*999999)+1;
  newRun();
}
function dspr(s,x,y,fl,sx,sy,al){
  const w=s.w*(sx||1),h=s.h*(sy||1);
  if(al!==undefined)g.globalAlpha=al;
  g.drawImage(fl?s.f:s.c,Math.round((x-w/2)*4)/4,Math.round((y-h/2)*4)/4,w,h);
  if(al!==undefined)g.globalAlpha=1;
}
function mkGlow(){const gr=ctx.createRadialGradient(0,0,2,0,0,46);gr.addColorStop(0,'rgba(238,174,137,0.28)');gr.addColorStop(1,'rgba(238,174,137,0)');glowG=gr;}
function drawParts(){
  for(let i=0;i<parts.length;i++){
    const p=parts[i];if(!p.a)continue;
    g.globalAlpha=Math.min(1,p.l/(p.ml*0.5));
    g.fillStyle=p.c;g.fillRect(Math.round(p.x*K)/K,Math.round(p.y*K)/K,p.s,p.s);
  }
  g.globalAlpha=1;
}
function mkSky(){
  const k=W+'|'+H+'|'+DPR;if(skyK===k&&skyC)return;skyK=k;
  skyC=mkc(Math.max(1,Math.ceil(W*DPR)),Math.max(1,Math.ceil(H*DPR)));
  const c=skyC.getContext('2d');c.scale(DPR,DPR);
  if(artOK){
    const im=ART_IMG[W>H?'city_land':'city_port'],f=Math.max(W/im.width,H/im.height),iw=im.width*f,ih=im.height*f;
    c.imageSmoothingQuality='high';c.drawImage(im,(W-iw)/2,H-ih,iw,ih);
    const mr=Math.min(W,H)*(W>H?0.085:0.06),mx=W*(W>H?0.88:0.86),my=W>H?Math.max(H*0.16,SA.t+mr*1.6):SA.t+mr*1.5+8;
    skyM={x:mx,y:my,r:mr};
    const mg=c.createRadialGradient(mx,my,mr*0.6,mx,my,mr*3);mg.addColorStop(0,'rgba(255,230,160,0.35)');mg.addColorStop(1,'rgba(255,230,160,0)');
    c.fillStyle=mg;c.fillRect(mx-mr*3,my-mr*3,mr*6,mr*6);
    c.drawImage(SP.clock.c,mx-mr*1.15,my-mr*1.15,mr*2.3,mr*2.3);
    return;
  }
  let sd=11;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2d1b11');gr.addColorStop(0.5,'#573928');gr.addColorStop(0.82,'#775744');gr.addColorStop(1,'#3b271c');
  c.fillStyle=gr;c.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){c.fillStyle='rgba(255,255,255,'+(0.15+r()*0.5).toFixed(2)+')';const z=r()<0.1?2.2:1.3;c.fillRect(r()*W,r()*H*0.62,z,z);}
  const mr=Math.min(W,H)*(W>H?0.085:0.06),mx=W*(W>H?0.88:0.86),my=W>H?Math.max(H*0.16,SA.t+mr*1.6):SA.t+mr*1.5+8;
  skyM={x:mx,y:my,r:mr};
  const mg=c.createRadialGradient(mx,my,mr*0.6,mx,my,mr*3);mg.addColorStop(0,'rgba(255,230,160,0.35)');mg.addColorStop(1,'rgba(255,230,160,0)');
  c.fillStyle=mg;c.fillRect(mx-mr*3,my-mr*3,mr*6,mr*6);
  const layer=(col,hmin,hmax,wmin,wmax,wc,base)=>{
    let x=-10;
    while(x<W){
      const bw=wmin+r()*(wmax-wmin),bh=hmin+r()*(hmax-hmin);
      c.fillStyle=col;c.fillRect(x,base-bh,bw,bh+H);
      for(let wy=base-bh+9;wy<base-6;wy+=14)for(let wx=x+6;wx<x+bw-8;wx+=11){
        if(r()<wc){c.fillStyle=r()<0.15?'#fff0b8':'#ffcf6a';c.globalAlpha=0.3+r()*0.55;c.fillRect(wx,wy,5,7);c.globalAlpha=1;}
      }
      x+=bw+r()*5;
    }
  };
  layer('#4b3021',H*0.09,H*0.28,34,72,0.33,H*0.80);
  layer('#26170f',H*0.05,H*0.2,40,96,0.26,H*0.93);
  c.fillStyle='#fff3cf';c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fill();
  c.strokeStyle='#d9b568';c.lineWidth=mr*0.1;c.stroke();
  c.strokeStyle='#8a6a3a';c.lineWidth=mr*0.05;c.lineCap='round';
  for(let i=0;i<12;i++){const a=i*0.5236,r1=mr*(i%3===0?0.72:0.82);c.beginPath();c.moveTo(mx+Math.sin(a)*r1,my-Math.cos(a)*r1);c.lineTo(mx+Math.sin(a)*mr*0.9,my-Math.cos(a)*mr*0.9);c.stroke();}
  c.lineWidth=mr*0.09;c.beginPath();c.moveTo(mx,my);c.lineTo(mx,my-mr*0.72);c.stroke();
  c.beginPath();c.moveTo(mx,my);c.lineTo(mx,my+mr*0.5);c.stroke();
}
function ico(n,x,y,z,c){
  ctx.save();ctx.translate(x,y);ctx.scale(z/20,z/20);ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
  switch(n){
  case 'play':ctx.moveTo(-6,-9);ctx.lineTo(9,0);ctx.lineTo(-6,9);ctx.closePath();ctx.fill();break;
  case 'gear':for(let i=0;i<8;i++){const a=i*0.7854;ctx.moveTo(Math.cos(a)*6,Math.sin(a)*6);ctx.lineTo(Math.cos(a)*10,Math.sin(a)*10);}ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.arc(0,0,7,0,6.2832);ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.arc(0,0,2.5,0,6.2832);ctx.fill();break;
  case 'back':ctx.moveTo(5,-9);ctx.lineTo(-5,0);ctx.lineTo(5,9);ctx.lineWidth=3.4;ctx.stroke();break;
  case 'pause':ctx.rect(-7,-8,5,16);ctx.rect(2,-8,5,16);ctx.fill();break;
  case 'full':ctx.moveTo(-9,-3);ctx.lineTo(-9,-9);ctx.lineTo(-3,-9);ctx.moveTo(3,-9);ctx.lineTo(9,-9);ctx.lineTo(9,-3);ctx.moveTo(9,3);ctx.lineTo(9,9);ctx.lineTo(3,9);ctx.moveTo(-3,9);ctx.lineTo(-9,9);ctx.lineTo(-9,3);ctx.stroke();break;
  case 'crystal':ctx.moveTo(0,-10);ctx.bezierCurveTo(3,-4,8,0,8,4);ctx.bezierCurveTo(8,9,4,10,0,10);ctx.bezierCurveTo(-4,10,-8,9,-8,4);ctx.bezierCurveTo(-8,0,-3,-4,0,-10);ctx.fill();break;
  case 'trophy':ctx.moveTo(-6,-9);ctx.lineTo(6,-9);ctx.lineTo(5,0);ctx.quadraticCurveTo(0,5,-5,0);ctx.closePath();ctx.fill();ctx.moveTo(0,4);ctx.lineTo(0,8);ctx.moveTo(-5,9);ctx.lineTo(5,9);ctx.stroke();break;
  case 'clock':ctx.arc(0,0,9,0,6.2832);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(0,0);ctx.lineTo(4,3);ctx.stroke();break;
  case 'book':ctx.moveTo(-9,-7);ctx.lineTo(0,-5);ctx.lineTo(9,-7);ctx.lineTo(9,8);ctx.lineTo(0,6);ctx.lineTo(-9,8);ctx.closePath();ctx.stroke();ctx.moveTo(0,-5);ctx.lineTo(0,6);ctx.stroke();break;
  case 'sword':ctx.moveTo(-8,8);ctx.lineTo(7,-7);ctx.moveTo(2,-8);ctx.lineTo(8,-8);ctx.lineTo(8,-2);ctx.moveTo(-9,3);ctx.lineTo(-3,9);ctx.stroke();break;
  case 'cal':ctx.rect(-9,-7,18,16);ctx.stroke();ctx.beginPath();ctx.moveTo(-9,-2);ctx.lineTo(9,-2);ctx.moveTo(-4,-10);ctx.lineTo(-4,-5);ctx.moveTo(4,-10);ctx.lineTo(4,-5);ctx.stroke();break;
  case 'up':ctx.moveTo(0,-9);ctx.lineTo(8,0);ctx.lineTo(3,0);ctx.lineTo(3,9);ctx.lineTo(-3,9);ctx.lineTo(-3,0);ctx.lineTo(-8,0);ctx.closePath();ctx.fill();break;
  case 'help':ctx.arc(0,0,9,0,6.2832);ctx.stroke();ctx.beginPath();ctx.moveTo(-3,-3);ctx.quadraticCurveTo(-3,-6,0,-6);ctx.quadraticCurveTo(3,-6,3,-3);ctx.quadraticCurveTo(3,0,0,1);ctx.lineTo(0,3);ctx.stroke();ctx.beginPath();ctx.arc(0,6,1.2,0,6.2832);ctx.fill();break;
  case 'door':ctx.rect(-6,-9,12,18);ctx.stroke();ctx.beginPath();ctx.arc(3,1,1.5,0,6.2832);ctx.fill();break;
  case 'heart':ctx.moveTo(0,9);ctx.bezierCurveTo(-14,-1,-7,-11,0,-4);ctx.bezierCurveTo(7,-11,14,-1,0,9);ctx.fill();break;
  case 'coin':ctx.arc(0,0,8,0,6.2832);ctx.fill();break;
  case 'bomb':ctx.arc(-1,2,7,0,6.2832);ctx.fill();ctx.beginPath();ctx.moveTo(3,-3);ctx.lineTo(7,-8);ctx.stroke();break;
  case 'key':ctx.arc(-4,-4,5,0,6.2832);ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(9,9);ctx.moveTo(5,5);ctx.lineTo(8,2);ctx.stroke();break;
  case 'skull':ctx.arc(0,-1,8,0,6.2832);ctx.fill();ctx.fillRect(-4,5,8,5);ctx.fillStyle='#1a110c';ctx.beginPath();ctx.arc(-3,-1,2.2,0,6.2832);ctx.arc(3,-1,2.2,0,6.2832);ctx.fill();break;
  case 'sound':ctx.moveTo(-9,-3);ctx.lineTo(-4,-3);ctx.lineTo(1,-8);ctx.lineTo(1,8);ctx.lineTo(-4,3);ctx.lineTo(-9,3);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(2,0,6,-0.9,0.9);ctx.stroke();break;
  case 'pad':ctx.arc(0,0,9,0,6.2832);ctx.stroke();ctx.beginPath();ctx.arc(0,0,3.5,0,6.2832);ctx.fill();break;
  case 'eye':ctx.moveTo(-10,0);ctx.quadraticCurveTo(0,-10,10,0);ctx.quadraticCurveTo(0,10,-10,0);ctx.stroke();ctx.beginPath();ctx.arc(0,0,3,0,6.2832);ctx.fill();break;
  case 'wave':ctx.arc(0,0,4,0,6.2832);ctx.stroke();ctx.beginPath();ctx.arc(0,0,9,0,6.2832);ctx.stroke();break;
  case 'bolt':ctx.moveTo(3,-10);ctx.lineTo(-6,2);ctx.lineTo(-1,2);ctx.lineTo(-3,10);ctx.lineTo(7,-3);ctx.lineTo(1,-3);ctx.closePath();ctx.fill();break;
  case 'card':ctx.rect(-6,-9,12,18);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(3,0);ctx.lineTo(0,4);ctx.lineTo(-3,0);ctx.closePath();ctx.fill();break;
  case 'trash':ctx.moveTo(-7,-5);ctx.lineTo(7,-5);ctx.moveTo(-5,-5);ctx.lineTo(-4,9);ctx.lineTo(4,9);ctx.lineTo(5,-5);ctx.moveTo(-3,-8);ctx.lineTo(3,-8);ctx.stroke();break;
  case 'move':ctx.moveTo(0,-9);ctx.lineTo(0,9);ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.stroke();break;
  case 'aim':ctx.arc(0,0,7,0,6.2832);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(0,-4);ctx.moveTo(0,4);ctx.lineTo(0,10);ctx.moveTo(-10,0);ctx.lineTo(-4,0);ctx.moveTo(4,0);ctx.lineTo(10,0);ctx.stroke();break;
  case 'flag':ctx.moveTo(-6,10);ctx.lineTo(-6,-9);ctx.stroke();ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(8,-5);ctx.lineTo(-6,0);ctx.closePath();ctx.fill();break;
  case 'replay':ctx.arc(0,0,8,0.6,5.6);ctx.stroke();ctx.beginPath();ctx.moveTo(5,-9);ctx.lineTo(8,-3);ctx.lineTo(2,-3);ctx.closePath();ctx.fill();break;
  case 'save':ctx.rect(-8,-8,16,16);ctx.stroke();ctx.beginPath();ctx.rect(-4,-8,8,5);ctx.fill();break;
  }
  ctx.restore();
}
function mkHelp(){
  return [
    ['move','이동 / 발사',touchUI?'왼쪽 드래그 = 이동 · 오른쪽 드래그 = 발사 방향':(SET.kbm==='all'?'WASD·방향키 = 이동 · 마우스 클릭/IJKL = 발사':'WASD = 이동 · 방향키 = 발사')],
    ['bomb','버튼','E 폭탄 · Space 액티브 · Q 파동 · Z 카드 · P 일시정지'],
    ['flag','목표','방을 정리하고 보스를 쓰러뜨려 4층까지!'],
    ['door','방 색깔','금색 아이템 · 초록 상점 · 빨강 보스 · 분홍 도전'],
    ['bomb','폭탄','바위와 금 간 벽을 부숩니다. 숨은 방 발견!'],
    ['key','열쇠','2층부터 아이템방은 열쇠가 필요합니다.'],
    ['wave','물방울 파동','게이지가 차면 전방위 관통탄 + 적 탄 제거'],
    ['save','자동 저장','층 시작마다 저장됩니다.']
  ];
}
function artCut(n){const r=ART.r[n],c=mkc(r[2],r[3]);c.getContext('2d').drawImage(ART_IMG.atlas,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);return c;}
function artSet(o,n,w,h){const c=artCut(n);o.c=c;o.f=flashOf(c);o.w=w;o.h=h;return o;}
function applyArt(){
  const ENEMY=['fly','zombie','shooter','triple','charger','bouncer','spider','ghost','splitter','mini','turret','leaper','bomber','hostC','hostO','nest','b1','b2','b3','b4','b5','b6','b7','rock','poop','orb','coin','bombP','keyP','bombW'];
  for(let i=0;i<ENEMY.length;i++){const k=ENEMY[i],o=SP[k];artSet(o,k,o.w,o.h);}
  [[HF,'h_full'],[HH,'h_half'],[HE,'h_empty'],[SF,'h_sf'],[SH,'h_sh']].forEach(q=>{artSet(q[0],q[1],9,6);q[0].f=q[0].c;});
  for(let i=0;i<TS.length;i++)artSet(TS[i],'tear'+i,7,7);
  artSet(EBS,'ebs',7,7);
  const lists=[ITEMS,ACTS,CARDS];
  for(let j=0;j<3;j++)for(let i=0;i<lists[j].length;i++){const it=lists[j][i];it.ico=artCut('ic_'+it.ic+it.c[0].slice(1)+it.c[1].slice(1)+(it.card?'c':''));}
  SP.spike=artSet({},'spike',16,16);SP.pit=artSet({},'pit',16,16);SP.pedestal=artSet({},'pedestal',18,10);SP.trap=artSet({},'trap',20,16);SP.lock=artSet({},'lock',12,14);SP.clock=artSet({},'clock',42,42);
  const DK=['n','boss','item','shop','challenge','secret'];
  for(let i=0;i<DK.length;i++){SP['do_'+DK[i]]=artSet({},'door_'+DK[i]+'_open',16,16);SP['dc_'+DK[i]]=artSet({},'door_'+DK[i]+'_closed',16,16);}
  for(let c=0;c<3;c++){
    const set={n:[]};
    for(let i=0;i<5;i++)set.n.push(artSet({},'hero'+c+'_n'+i,104,120));
    set.blink=artSet({},'hero'+c+'_blink',104,120);set.hurt=artSet({},'hero'+c+'_hurt',104,120);
    HERO_IMG[c]=set;
  }
  artSet(ART_CASE,'case',14,14);artSet(ART_TIE,'tie',10,13);
  artOK=true;skyK='';
  if(cur&&cur.bg)cur.bg=buildBg(cur);
}
