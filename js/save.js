function mkSlot(){return {sh:45,lv:{},best:0,runs:0,wins:0,dex:[],pt:0,run:null,ch:0,made:Date.now()};}
function loadSave(){
  try{
    const raw=window.localStorage.getItem(STORE);
    if(raw){
      const o=JSON.parse(raw);
      if(o&&o.slots){
        for(let i=0;i<3;i++){const q=o.slots[i];if(q){const m=mkSlot();for(const k in m)if(q[k]!==undefined)m[k]=q[k];DB.slots[i]=m;}}
        const d=defSet();for(const k in d)if(o.set&&o.set[k]!==undefined)d[k]=o.set[k];
        DB.set=d;SET=d;
      }
    }else{
      const old=window.localStorage.getItem('dd_save_v2');
      if(old){const o=JSON.parse(old),m=mkSlot();m.sh=o.sh||0;m.lv=o.lv||{};m.best=o.best||0;m.runs=o.runs||0;m.wins=o.wins||0;m.dex=o.dex||[];DB.slots[0]=m;}
    }
  }catch(e){}
}
function putSave(){try{window.localStorage.setItem(STORE,JSON.stringify(DB));}catch(e){}}
function selectSlot(i){DB.cur=i;if(!DB.slots[i])DB.slots[i]=mkSlot();SAVE=DB.slots[i];putSave();}
function loadFonts(){
  if(!(document.fonts&&document.fonts.load))return;
  try{document.fonts.load('bold 16px "Noto Sans KR"');document.fonts.load('900 16px "Noto Sans KR"');if(SET.font==='round')document.fonts.load('16px "Jua"');}catch(e){}
}
function saveRun(){
  if(!P)return;
  const o={};
  for(const k in P){if(k==='hold'||k==='holdT')continue;o[k]=P[k];}
  o.items=P.items.slice();
  SAVE.run={seed:runSeed,mode:runMode,diff:runDiff,fl:floorN,P:o,k:kills,bk:bossKills,t:gtime,bag:bag.slice()};
  SAVE.pt+=gtime-ptMark;ptMark=gtime;
  putSave();
}
function slotDelete(i){
  if(confirmDel===i){DB.slots[i]=null;if(DB.cur===i)DB.cur=-1;confirmDel=-1;putSave();showToast('슬롯 '+(i+1)+' 삭제됨');}
  else{confirmDel=i;confirmT=180;}
}
function pickSlot(i){selectSlot(i);selChar=SAVE.ch||0;setState('hub');}
function scrSlots(){
  uiBg();
  const hh=header('컵 선택',()=>setState('title'));
  const cb=colBox(),cx=cb[0],cw=Math.min(cb[1],560),px=(W-cw)/2,a=sc.slots,top=hh+6;
  sbegin(a,px-4,top,cw+8,H-top-4);
  const chh=Math.max(UFS*7.4,112),gap=UFS*0.9;
  for(let i=0;i<3;i++){
    const y=top-a.y+gap*0.5+i*(chh+gap),sl=DB.slots[i];
    if(!(y+chh>a.vy&&y<a.vy+a.vh))continue;
    hitArea(px,y,cw,chh,()=>pickSlot(i),a);
    panel(px,y,cw,chh,sl?'rgba(59,39,27,0.96)':'rgba(31,20,13,0.72)',sl?'#d3a387':'#624b3d');
    if(!sl){ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(221,188,169,0.35)';rr(px+6,y+6,cw-12,chh-12,10);ctx.stroke();ctx.restore();}
    const pw=chh*0.74,pxx=px+UFS*0.8,pyy=y+(chh-pw*1.12)/2,ph=pw*1.12;
    const pg=ctx.createLinearGradient(0,pyy,0,pyy+ph);pg.addColorStop(0,sl?'#bfe6ff':'#523e31');pg.addColorStop(1,sl?'#7fb4f0':'#38281e');
    rr(pxx,pyy,pw,ph,10);ctx.fillStyle=pg;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=sl?'#fff':'#796051';ctx.stroke();
    ctx.fillStyle='rgba(36,22,14,0.7)';rr(px+cw/2-UFS*1.2,y-3,UFS*2.4,UFS*0.9,UFS*0.4);ctx.fill();
    const tx0=pxx+pw+UFS*1.1;
    if(sl){
      drawHero(pxx+pw/2,pyy+ph*0.52,pw*0.78,sl.ch||0,frame+i*30,false,{acc:true});
      T2('컵 No.'+(i+1),tx0,y+chh*0.2,UFS*1.15,'#ffe27a','left','900');
      const r1=y+chh*0.5,r2=y+chh*0.78,u=UFS*0.9,c2=tx0+(cw-(tx0-px))*0.5;
      ico('crystal',tx0+UFS*0.5,r1,u*1.2,'#9ae8ff');T2(''+sl.sh,tx0+UFS*1.4,r1,u,'#9ae8ff','left');
      ico('trophy',c2,r1,u*1.2,'#ffe080');T2('B'+Math.max(1,sl.best)+'F',c2+UFS*0.9,r1,u,'#fcf0e9','left');
      ico('book',tx0+UFS*0.5,r2,u*1.2,'#ebd8cd');T2(sl.dex.length+'/'+DEXN,tx0+UFS*1.4,r2,u,'#fcf0e9','left');
      ico('clock',c2,r2,u*1.2,'#bfaca1');T2(fmtPT(sl.pt),c2+UFS*0.9,r2,u*0.85,'#dccac0','left');
      if(sl.run){rr(pxx+pw*0.06,pyy+ph-UFS*1.9,pw*0.88,UFS*1.5,UFS*0.75);ctx.fillStyle='#2f9a5e';ctx.fill();T2('추출 중 B'+sl.run.fl+'F',pxx+pw/2,pyy+ph-UFS*1.15,UFS*0.72,'#fff','center');}
      const dw=UFS*3.2,dh=UFS*2.6;
      btn(px+cw-dw-UFS*0.7,y+chh*0.1,dw,dh,confirmDel===i?'정말?':'',()=>slotDelete(i),{ic:confirmDel===i?null:'trash',ict:'#e0a0b0',area:a,fs:UFS*0.8,col:confirmDel===i?'#8a2a3a':'#46372e'});
    }else{
      ico('play',pxx+pw/2,pyy+ph/2,pw*0.4,'#8a7264');
      T2('새 컵 꺼내기',tx0,y+chh*0.42,UFS*1.15,'#dccac0','left','900');
      T2('빈 컵입니다',tx0,y+chh*0.68,UFS*0.82,'#a38f83','left');
    }
  }
  send(a,gap*0.5+3*(chh+gap));
}
function loadArt(){
  const keys=Object.keys(ART.i);let left=keys.length;
  keys.forEach(k=>{const im=new Image();im.onload=()=>{if(--left===0)applyArt();};im.src=ART.i[k];ART_IMG[k]=im;});
}
