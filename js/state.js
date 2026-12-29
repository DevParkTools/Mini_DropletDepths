const cv=document.getElementById('c');
const ctx=cv.getContext('2d');
const g=ctx;
const isTouch=(('ontouchstart' in window)||navigator.maxTouchPoints>0)&&!(window.matchMedia&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(pointer:coarse)').matches);
let W=1,H=1,DPR=1,S=1,OX=0,OY=0,portrait=false,ctrlH=0,F1='',F2='',F3='',touchSeen=false,touchUI=false,UFS=14,SR=46,FAM=FAMS.noto;
const SA={t:0,r:0,b:0,l:0},saEl=document.getElementById('sa');
let DB={slots:[null,null,null],cur:-1,set:defSet()};
let SET=DB.set;
let SAVE=mkSlot();
loadSave();
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',()=>{setTimeout(resize,150);});
if(window.visualViewport)window.visualViewport.addEventListener('resize',resize);
let seed=1;
const rnd=(a,b)=>a+Math.floor(rng()*(b-a+1));
const rf=(a,b)=>a+rng()*(b-a);
const vr=(a,b)=>a+Math.random()*(b-a);
class Pix{
  constructor(w,h,m){this.m=m===undefined?1:m;this.W=(w+this.m*2)*R;this.H=(h+this.m*2)*R;this.d=new Array(this.W*this.H).fill(null);}
  sp(x,y,c){if(x>=0&&y>=0&&x<this.W&&y<this.H)this.d[y*this.W+x]=c;}
  px(x,y,c){const sx=(Math.floor(x)+this.m)*R,sy=(Math.floor(y)+this.m)*R;for(let j=0;j<R;j++)for(let i=0;i<R;i++)this.sp(sx+i,sy+j,c);}
  rect(x,y,w,h,c){const sx=(Math.floor(x)+this.m)*R,sy=(Math.floor(y)+this.m)*R,sw=Math.round(w)*R,sh=Math.round(h)*R;for(let j=0;j<sh;j++)for(let i=0;i<sw;i++)this.sp(sx+i,sy+j,c);}
  ell(cx,cy,rx,ry,c){
    const m=this.m,x0=Math.floor((cx-rx+m)*R),x1=Math.ceil((cx+rx+m)*R),y0=Math.floor((cy-ry+m)*R),y1=Math.ceil((cy+ry+m)*R);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=((x+0.5)/R-m-cx)/rx,dy=((y+0.5)/R-m-cy)/ry;if(dx*dx+dy*dy<=1)this.sp(x,y,c);}
  }
  line(x0,y0,x1,y1,c){
    const h=R>>1;
    let ax=(Math.floor(x0)+this.m)*R+h,ay=(Math.floor(y0)+this.m)*R+h;
    const bx=(Math.floor(x1)+this.m)*R+h,by=(Math.floor(y1)+this.m)*R+h;
    const dx=Math.abs(bx-ax),dy=-Math.abs(by-ay),sx=ax<bx?1:-1,sy=ay<by?1:-1;let er=dx+dy;
    for(;;){
      for(let j=0;j<R;j++)for(let i=0;i<R;i++)this.sp(ax-h+i,ay-h+j,c);
      if(ax===bx&&ay===by)break;
      const e2=2*er;if(e2>=dy){er+=dy;ax+=sx;}if(e2<=dx){er+=dx;ay+=sy;}
    }
  }
  outline(c){
    const w=this.W,h=this.H;
    for(let n=0;n<R/2;n++){
      const o=this.d.slice();
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        if(this.d[y*w+x]!==null)continue;
        if((x>0&&this.d[y*w+x-1]!==null)||(x<w-1&&this.d[y*w+x+1]!==null)||(y>0&&this.d[(y-1)*w+x]!==null)||(y<h-1&&this.d[(y+1)*w+x]!==null))o[y*w+x]=c;
      }
      this.d=o;
    }
  }
  build(){
    const c=mkc(this.W,this.H),x=c.getContext('2d'),im=x.createImageData(this.W,this.H),dd=im.data;
    for(let i=0;i<this.d.length;i++){const v=this.d[i];if(v!==null){const q=rgbaOf(v);dd[i*4]=q[0];dd[i*4+1]=q[1];dd[i*4+2]=q[2];dd[i*4+3]=255;}}
    x.putImageData(im,0,0);
    return c;
  }
}
SP.p0=strSpr(PR0,PK);
SP.p1=strSpr(PR1,PK);
SP.fly=mkSpr(12,10,p=>{p.ell(3,3,3,2.5,'#d8ecff');p.ell(9,3,3,2.5,'#d8ecff');p.ell(6,6,3,3,'#5a2f46');p.px(5,5,'#ff5050');p.px(7,5,'#ff5050');});
SP.zombie=mkSpr(12,14,p=>{p.ell(6,10,4.5,3.5,'#476a9a');p.ell(6,5,5.5,5,'#7ab864');p.rect(3,4,2,2,'#fff');p.rect(7,4,2,2,'#fff');p.px(4,5,'#1e1612');p.px(8,5,'#1e1612');p.rect(4,8,4,1,'#5a1a1a');});
SP.shooter=mkSpr(12,12,p=>{p.ell(6,6,5.5,5.5,'#9a6648');p.ell(6,6,3.5,3.5,'#fff');p.rect(5,5,2,2,'#c01030');p.px(2,1,'#5e3924');p.px(9,1,'#5e3924');});
SP.triple=mkSpr(14,12,p=>{p.ell(7,6,6.5,5.5,'#d98a2a');p.ell(3.5,5,1.5,1.5,'#fff');p.ell(7,4,1.5,1.5,'#fff');p.ell(10.5,5,1.5,1.5,'#fff');p.px(3,5,'#300');p.px(7,4,'#300');p.px(10,5,'#300');p.rect(5,8,4,1,'#5a2a0a');});
SP.charger=mkSpr(16,12,p=>{p.ell(8,7,7.5,4.5,'#b83a3a');p.rect(2,1,2,3,'#f4ecd0');p.rect(12,1,2,3,'#f4ecd0');p.px(4,5,'#fff');p.px(11,5,'#fff');p.rect(6,8,4,2,'#e87a7a');p.px(7,9,'#401010');p.px(9,9,'#401010');});
SP.bouncer=mkSpr(12,12,p=>{p.ell(6,6.5,5.5,5,'#48c8c0');p.rect(3,3,2,1,'#c8fff8');p.rect(3,6,2,2,'#103040');p.rect(7,6,2,2,'#103040');});
SP.spider=mkSpr(14,10,p=>{p.ell(7,5,3.5,3,'#46372e');for(let i=0;i<3;i++){p.line(4,4+i,1,1+i*4,'#46372e');p.line(9,4+i,12,1+i*4,'#46372e');}p.px(6,4,'#ff4040');p.px(8,4,'#ff4040');});
SP.ghost=mkSpr(12,14,p=>{p.ell(6,5,5.5,5,'#e8f0ff');p.rect(0,5,12,7,'#e8f0ff');for(let x=0;x<12;x++){if(x%4<2)p.px(x,12,'#e8f0ff');if(x%4===0)p.px(x,13,'#e8f0ff');}p.rect(3,4,2,3,'#3c2d24');p.rect(7,4,2,3,'#3c2d24');});
SP.splitter=mkSpr(14,12,p=>{p.ell(7,7,6.5,4.5,'#8fd83a');p.ell(4,4,2.5,2.5,'#8fd83a');p.ell(10,4,2.5,2.5,'#8fd83a');p.rect(4,6,2,2,'#203000');p.rect(8,6,2,2,'#203000');});
SP.mini=mkSpr(8,8,p=>{p.ell(4,4,3.5,3.5,'#8fd83a');p.px(2,3,'#203000');p.px(5,3,'#203000');});
SP.turret=mkSpr(14,14,p=>{p.rect(0,0,14,14,'#7a7a8a');p.rect(1,1,12,12,'#aea6a2');p.rect(4,4,6,6,'#3e3632');p.rect(5,5,4,4,'#ff4a4a');p.px(1,1,'#50505a');p.px(12,1,'#50505a');p.px(1,12,'#50505a');p.px(12,12,'#50505a');});
SP.leaper=mkSpr(12,10,p=>{p.ell(6,5,5.5,4,'#e8a030');p.ell(3,2,2,2,'#fff');p.ell(9,2,2,2,'#fff');p.px(3,2,'#201000');p.px(9,2,'#201000');p.rect(1,8,3,2,'#b87820');p.rect(8,8,3,2,'#b87820');});
SP.bomber=mkSpr(12,12,p=>{p.ell(6,7,5,4.5,'#3e3835');p.rect(6,0,1,3,'#a08040');p.px(7,0,'#ff8a20');p.px(4,6,'#ff4040');p.px(8,6,'#ff4040');p.rect(4,9,4,1,'#ff4040');p.px(3,4,'#6a6a7a');});
SP.hostC=mkSpr(12,12,p=>{p.ell(6,7,5.5,4.5,'#8a8a9a');p.rect(2,5,8,2,'#6a6a7a');p.rect(3,3,6,2,'#b2aaa6');});
SP.hostO=mkSpr(12,12,p=>{p.ell(6,7,5.5,4.5,'#d05a6a');p.ell(6,6,3,3,'#fff');p.rect(5,5,2,2,'#c01030');p.rect(2,3,2,2,'#8a8a9a');p.rect(8,3,2,2,'#8a8a9a');});
SP.nest=mkSpr(14,12,p=>{p.ell(7,7,6.5,4.5,'#8a6a3a');p.ell(7,5,4,2.5,'#2a1a10');p.px(4,8,'#2a1a10');p.px(10,8,'#2a1a10');p.px(6,3,'#e8d0a0');p.px(8,4,'#e8d0a0');});
SP.b1=mkSpr(36,28,p=>{
  p.ell(18,18,17.5,9.5,'#52c04a');p.ell(18,13,13,9,'#62d05a');
  p.rect(10,2,16,3,'#f0c020');p.rect(10,0,2,2,'#f0c020');p.rect(17,0,2,2,'#f0c020');p.rect(24,0,2,2,'#f0c020');
  p.ell(12,12,3,3.5,'#fff');p.ell(24,12,3,3.5,'#fff');p.rect(12,12,2,3,'#101010');p.rect(24,12,2,3,'#101010');
  p.rect(11,20,14,2,'#2a5a22');p.rect(8,9,3,2,'#c0ffb0');
});
SP.b2=mkSpr(34,34,p=>{
  for(let i=0;i<5;i++)p.line(6+i*5,26,4+i*6,33,'#7a2048');
  p.ell(17,15,15.5,14.5,'#9a2a58');p.ell(17,15,10,10,'#f4e8e8');p.ell(17,15,6,6,'#d02030');
  p.line(4,10,9,12,'#c04060');p.line(30,10,25,12,'#c04060');p.line(5,22,10,19,'#c04060');p.line(29,22,24,19,'#c04060');
});
SP.b3=mkSpr(36,36,p=>{
  p.rect(6,6,24,26,'#8e847e');p.rect(8,8,20,22,'#ada39d');p.rect(11,0,14,10,'#bbb1ab');
  p.rect(13,3,3,3,'#ff6a20');p.rect(20,3,3,3,'#ff6a20');p.rect(0,14,6,10,'#9d938d');p.rect(30,14,6,10,'#9d938d');
  p.rect(9,32,7,4,'#7d736d');p.rect(20,32,7,4,'#7d736d');p.line(16,12,20,22,'#655a53');p.rect(15,16,6,6,'#ff6a20');
});
SP.b4=mkSpr(34,30,p=>{
  p.ell(8,8,7,5,'#d8f0ff');p.ell(25,8,7,5,'#d8f0ff');p.ell(17,16,9,9,'#a16949');
  p.rect(8,15,18,2,'#e8c030');p.rect(8,19,18,2,'#e8c030');p.ell(17,10,6,5,'#b87c5a');
  p.rect(13,8,3,3,'#fff');p.rect(19,8,3,3,'#fff');p.px(14,9,'#400');p.px(20,9,'#400');
  p.rect(12,2,10,2,'#f0c020');p.rect(12,0,2,2,'#f0c020');p.rect(16,0,2,2,'#f0c020');p.rect(20,0,2,2,'#f0c020');p.rect(16,25,2,4,'#e8c030');
});
SP.b5=mkSpr(38,30,p=>{
  p.ell(19,16,17,11,'#3a7a2e');p.ell(19,15,12,7,'#5aa84a');
  for(let i=0;i<5;i++)p.rect(6+i*6,2,2,5,'#f0f0e0');
  p.ell(19,26,5,3,'#8ac86a');p.px(17,25,'#101010');p.px(21,25,'#101010');
  p.line(10,14,16,18,'#3a7a2e');p.line(28,14,22,18,'#3a7a2e');
});
SP.b6=mkSpr(24,22,p=>{
  p.ell(12,13,11,8.5,'#4a8ae0');p.ell(12,12,8,6,'#6aa8f0');
  p.rect(7,10,3,4,'#fff');p.rect(14,10,3,4,'#fff');p.rect(8,12,1,2,'#003060');p.rect(15,12,1,2,'#003060');
  p.ell(12,2,2,2,'#9ad0ff');
});
SP.b7=mkSpr(40,42,p=>{
  p.ell(20,29,17,12,'#543d30');p.rect(8,34,24,6,'#442d20');p.ell(20,14,11,11,'#eee6e2');
  p.rect(10,0,20,4,'#f0c020');p.rect(10,0,3,2,'#ff6a6a');p.rect(18,0,3,2,'#6aa8ff');p.rect(27,0,3,2,'#6aff8a');
  p.ell(15,14,3,3.5,'#1e1612');p.ell(25,14,3,3.5,'#1e1612');p.rect(14,18,2,9,'#5cc8ff');p.rect(24,18,2,9,'#5cc8ff');
  p.rect(16,21,8,1,'#1e1612');p.rect(4,26,5,10,'#725442');p.rect(31,26,5,10,'#725442');
});
SP.rock=mkSpr(14,12,p=>{p.ell(7,6.5,6.5,5.5,'#8a8a9a');p.ell(6,5,4.5,3.5,'#b2aaa6');p.rect(4,3,3,1,'#ded6d2');p.line(9,8,12,9,'#6a6a7a');},'#322a26');
SP.poop=mkSpr(12,10,p=>{p.ell(6,8,5.5,2.5,'#6a4a2a');p.ell(6,5,4,2.5,'#7a5a34');p.ell(6,2,2,1.5,'#8a6a40');p.px(4,5,'#fff');p.px(7,5,'#fff');},'#2a1a0c');
SP.bub=mkSpr(18,18,p=>{p.ell(9,9,8,8,'#7ad8ff');p.ell(9,9,6.5,6.5,null);},false);
SP.orb=mkSpr(6,6,p=>{p.ell(3,3,3,3,'#b8f0ff');p.px(2,2,'#fff');},'#2060a0');
SP.coin=mkSpr(5,5,p=>{p.ell(2.5,2.5,2.5,2.5,'#ffd23a');p.px(1,1,'#fff8c0');p.px(3,3,'#c8901a');},'#6a4208');
SP.bombP=mkSpr(7,7,p=>{p.ell(3.5,4,3,3,'#46403c');p.px(2,3,'#8a8a9a');p.rect(3,0,1,2,'#a08040');p.px(4,0,'#ff8a20');},'#191411');
SP.keyP=mkSpr(8,6,p=>{p.ell(2.5,2.5,2,2,'#ffd23a');p.px(2,2,null);p.rect(4,2,4,1,'#ffd23a');p.px(6,3,'#ffd23a');p.px(7,3,'#ffd23a');},'#6a4208');
SP.bombW=mkSpr(8,8,p=>{p.ell(4,4.5,3.5,3.5,'#342f2c');p.px(2,3,'#7a7a8a');p.rect(4,0,1,2,'#a08040');p.px(5,0,'#ff8a20');},'#0f0b09');
const HF=mkHeart('full'),HH=mkHeart('half'),HE=mkHeart('empty'),SF=mkHeart('sf'),SH=mkHeart('sh');
const TS=[mkTear('#6fd0ff','#1f5aa8','#ffffff'),mkTear('#ff9a3a','#a02a10','#fff0a0'),mkTear('#7ae06a','#1f6a28','#e0ffd0'),mkTear('#c8f4ff','#3a80b0','#ffffff'),mkTear('#ffd23a','#8a5a10','#fff8c0')];
const EBS=mkSpr(5,5,p=>{p.ell(2.5,2.5,2.5,2.5,'#ff5a7a');p.px(1,1,'#ffd0d8');},'#5a1030');
const ICON={
  orb:(p,a,b)=>{p.ell(5.5,5.5,5,5,a);p.rect(3,2,2,2,b);},
  heart:(p,a,b)=>{p.ell(3.5,3.5,2.8,2.8,a);p.ell(8.5,3.5,2.8,2.8,a);for(let y=4;y<11;y++){const hw=Math.max(0.5,5.5-(y-4)*0.85);p.rect(Math.floor(5.5-hw),y,Math.ceil(hw*2),1,a);}p.px(2,2,b);},
  arrow:(p,a,b)=>{p.line(1,10,9,2,a);p.line(2,10,10,2,a);p.rect(6,0,5,2,b);p.rect(9,0,2,5,b);},
  bolt:(p,a,b)=>{p.line(8,0,3,6,a);p.line(9,0,4,6,a);p.line(3,6,9,6,a);p.line(9,6,4,11,a);p.line(8,6,3,11,b);},
  star:(p,a,b)=>{p.rect(5,0,2,12,a);p.rect(0,5,12,2,a);p.rect(3,3,6,6,a);p.rect(5,5,2,2,b);},
  eye:(p,a,b)=>{p.ell(5.5,5.5,5.5,3.5,'#fff');p.ell(5.5,5.5,2.5,2.5,a);p.rect(5,5,2,2,b);},
  boot:(p,a,b)=>{p.rect(2,1,4,7,a);p.rect(2,7,8,3,a);p.rect(2,9,8,1,b);p.rect(2,1,4,1,b);},
  drop:(p,a,b)=>{p.ell(5.5,7,3.8,3.8,a);p.rect(5,1,2,3,a);p.rect(4,3,4,2,a);p.px(4,7,b);p.px(4,8,b);},
  ring:(p,a,b)=>{p.ell(5.5,5.5,5,5,a);p.ell(5.5,5.5,3,3,null);p.px(2,2,b);},
  shield:(p,a,b)=>{p.rect(1,1,10,6,a);p.ell(5.5,7,4.5,3.5,a);p.rect(5,2,2,7,b);},
  flame:(p,a,b)=>{p.ell(5.5,8,4,3.5,a);p.ell(5.5,5,2.5,4,a);p.ell(5.5,8,2,2,b);},
  skull:(p,a,b)=>{p.ell(5.5,5,4.5,4,a);p.rect(3,8,6,3,a);p.rect(3,4,2,2,b);p.rect(7,4,2,2,b);},
  snow:(p,a,b)=>{p.rect(5,0,2,12,a);p.rect(0,5,12,2,a);p.line(1,1,10,10,b);p.line(10,1,1,10,b);},
  bomb:(p,a,b)=>{p.ell(5.5,6.5,4.5,4.5,a);p.rect(5,0,2,3,b);p.px(3,4,b);},
  cross:(p,a,b)=>{p.rect(4,1,4,10,a);p.rect(1,4,10,4,a);p.rect(5,2,2,8,b);},
  key:(p,a,b)=>{p.ell(4,3.5,3,3,a);p.ell(4,3.5,1.2,1.2,null);p.rect(4,6,2,6,a);p.rect(6,9,3,1,a);p.rect(6,11,2,1,b);}
};
let AC=null;
let mvx=0,mvy=0,aimx=0,aimy=0;
for(let i=0;i<3;i++){const pal=Object.assign({},PK,{c:CHARS[i].col});CHSP.push([strSpr(PR0,pal),strSpr(PR1,pal)]);}
const pick=a=>a[(Math.random()*a.length)|0];
const ITEMS=[
  {n:'온도 감지기',d:'수온을 읽어 사거리 증가',ic:'eye',c:['#59c8ff','#103050'],f:p=>{p.rng+=22;}},
  {n:'카페인 접촉',d:'손이 떨려서 연사 증가',ic:'drop',c:['#ffd34a','#fff3b0'],f:p=>{p.delay=Math.max(4,p.delay*0.78);}},
  {n:'끓는점 돌파',d:'100도의 데미지 증가',ic:'star',c:['#ff5a4a','#ffd0c0'],f:p=>{p.dmg+=1.5;}},
  {n:'미끄러운 컵',d:'이동 속도 증가',ic:'boot',c:['#7ad86a','#d8ffd0'],f:p=>{p.spd=Math.min(2.6,p.spd+0.22);}},
  {n:'정수기 직통 호스',d:'물방울이 빨리 도착',ic:'arrow',c:['#60e0e0','#e0ffff'],f:p=>{p.ss+=0.8;}},
  {n:'2리터 생수',d:'최대 체력 증가 · 전부 회복',ic:'heart',c:['#ff4a6a','#ffc0d0'],f:p=>{p.mhp=Math.min(24,p.mhp+2);p.hp=p.mhp;}},
  {n:'1+1 생수',d:'물방울이 1개 더',ic:'orb',c:['#9a7aff','#e0d0ff'],f:p=>{p.multi=Math.min(5,p.multi+1);}},
  {n:'2+1 생수',d:'물방울이 2개 더',ic:'cross',c:['#ff7ac8','#ffe0f0'],f:p=>{p.multi=Math.min(5,p.multi+2);}},
  {n:'고압 추출',d:'방어막도 뚫는 수압 (관통)',ic:'arrow',c:['#e0e0f0','#ff6a6a'],f:p=>{p.pierce=true;}},
  {n:'컵 벽 튕기기',d:'벽에 맞고 튕김',ic:'ring',c:['#7ae0a0','#e0ffe8'],f:p=>{p.bounce+=2;}},
  {n:'빨대 추적자',d:'끝까지 따라간다',ic:'orb',c:['#ffb05a','#fff0d0'],f:p=>{p.home=Math.min(0.3,p.home+0.1);}},
  {n:'대용량 텀블러',d:'물방울이 거대해짐',ic:'drop',c:['#4a9aff','#d0e8ff'],f:p=>{p.size=Math.min(2.2,p.size*1.4);p.dmg+=1;}},
  {n:'상한 우유',d:'독 부여',ic:'skull',c:['#7ae06a','#103010'],f:p=>{p.pois=true;}},
  {n:'뜨거운 물 버튼',d:'화상 부여',ic:'flame',c:['#ff7a2a','#ffe060'],f:p=>{p.burn=true;}},
  {n:'각얼음',d:'적이 얼어붙어 둔화',ic:'snow',c:['#a0e8ff','#4a90d0'],f:p=>{p.frz=true;}},
  {n:'리필 무료',d:'처치 시 체력 회복 확률',ic:'heart',c:['#b01838','#ffb0c0'],f:p=>{p.lifest+=0.12;}},
  {n:'샤워기 헤드',d:'맞으면 작은 물방울로 분열',ic:'orb',c:['#c07aff','#f0e0ff'],f:p=>{p.split=true;}},
  {n:'마지막 한 모금',d:'체력 낮을수록 강해짐',ic:'eye',c:['#ff3a3a','#300000'],f:p=>{p.berserk=true;}},
  {n:'방수 코팅',d:'방마다 첫 피해 무효',ic:'shield',c:['#6ab0ff','#e0f0ff'],f:p=>{p.shield=true;p.shieldOn=true;}},
  {n:'탄산 폭발',d:'맞으면 펑!',ic:'bomb',c:['#ff8a3a','#ffe080'],f:p=>{p.expl=true;}},
  {n:'뒤로 새는 컵',d:'뒤로도 발사',ic:'arrow',c:['#ff9ad0','#ffe8f4'],f:p=>{p.back=true;}},
  {n:'스탬프 10개',d:'치명타 확률 증가',ic:'star',c:['#ffe040','#fff8c0'],f:p=>{p.crit=Math.min(0.8,p.crit+0.2);}},
  {n:'맴도는 티백',d:'주변을 도는 방어 구슬',ic:'ring',c:['#9ae8ff','#ffffff'],f:p=>{p.orb=Math.min(4,p.orb+1);}},
  {n:'묵직한 얼음',d:'데미지 대폭 증가 · 연사 감소',ic:'bomb',c:['#8a7a9a','#e0d0f0'],f:p=>{p.dm*=1.5;p.delay=Math.min(40,p.delay*1.3);}},
  {n:'만능 텀블러',d:'사거리·연사·데미지 소폭 증가',ic:'eye',c:['#b07aff','#f0e0ff'],f:p=>{p.rng+=10;p.delay=Math.max(4,p.delay*0.92);p.dmg+=0.7;p.spd=Math.min(2.6,p.spd+0.1);}},
  {n:'샷 추가',d:'연사·이동 속도 증가',ic:'bolt',c:['#ffe84a','#ff9a20'],f:p=>{p.delay=Math.max(4,p.delay*0.85);p.spd=Math.min(2.6,p.spd+0.12);}},
  {n:'수분 흡수',d:'주변 아이템이 끌려옴',ic:'ring',c:['#e04040','#c0c0d0'],f:p=>{p.magnet=true;}},
  {n:'맑은 물',d:'영혼 하트 +2칸',ic:'heart',c:['#6ab4ff','#e0f0ff'],f:p=>{p.soul=Math.min(12,p.soul+4);}},
  {n:'탄산 캡슐 묶음',d:'폭탄 +5',ic:'bomb',c:['#555568','#ff8a20'],f:p=>{p.bombs=Math.min(99,p.bombs+5);}},
  {n:'탕비실 열쇠 꾸러미',d:'열쇠 +3',ic:'key',c:['#ffd23a','#fff0a0'],f:p=>{p.keys=Math.min(99,p.keys+3);}},
  {n:'빈 병 보증금',d:'적중 시 가끔 코인',ic:'drop',c:['#ffd23a','#fff8c0'],f:p=>{p.coinT=true;}},
  {n:'수증기',d:'바위와 찌꺼기를 통과',ic:'skull',c:['#c8d8ff','#202040'],f:p=>{p.spec=true;}},
  {n:'구름이 된 물',d:'비행 · 구덩이와 가시 무시',ic:'orb',c:['#fff0a0','#ffffff'],f:p=>{p.flyer=true;}},
  {n:'샷 6개 추가',d:'최대 체력 -1칸 · 데미지 대폭 증가',ic:'eye',c:['#a020c0','#ffe0ff'],f:p=>{p.mhp=Math.max(2,p.mhp-2);p.hp=Math.min(p.hp,p.mhp);p.dmg+=2.5;}},
  {n:'멀티탭 누수',d:'적중 시 주변 적에게 전격',ic:'bolt',c:['#8ac8ff','#ffffff'],f:p=>{p.chain=true;}},
  {n:'이상한 배합',d:'원소 반응 위력 2배',ic:'ring',c:['#c070ff','#ffffff'],f:p=>{p.react=true;}},
  {n:'정수기 필터 교체',d:'방 클리어 시 체력 회복 확률',ic:'ring',c:['#ff9ac8','#ffffff'],f:p=>{p.regen=true;}},
  {n:'탕비실 배치도',d:'층 전체 지도 공개',ic:'star',c:['#d8c090','#ffffff'],f:p=>{p.mapper=true;revealAll();}},
  {n:'컵 홀더 당첨',d:'드롭 확률 증가',ic:'cross',c:['#5adc6a','#e8ffe0'],f:p=>{p.lucky=true;}}
];
const ACTS=[
  {n:'이온 음료',d:'체력 2칸 회복',ch:3,ic:'drop',c:['#ff6a8a','#ffe0e8'],f:()=>{P.hp=Math.min(P.mhp,P.hp+4);burst(P.x,P.y,14,'#ff6a8a',2,25);}},
  {n:'탄산 분출',d:'사방으로 물방울 발사',ch:2,ic:'star',c:['#7ad0ff','#ffffff'],f:()=>{for(let i=0;i<20;i++){const t=fireTear(i*0.314,0);if(t)t.dmg*=1.5;}}},
  {n:'추출 일시 정지',d:'3초간 적이 멈춤',ch:4,ic:'ring',c:['#ffd23a','#ffffff'],f:()=>{timeStop=180;}},
  {n:'배수구 순간이동',d:'무작위 위치로 이동',ch:2,ic:'orb',c:['#b07aff','#ffffff'],f:()=>{teleport();}},
  {n:'컵 뚜껑',d:'방어막 생성',ch:3,ic:'shield',c:['#6ab0ff','#ffffff'],f:()=>{P.shieldOn=true;P.inv=Math.max(P.inv,30);}},
  {n:'수도관 파열',d:'방 전체 적에게 큰 피해',ch:6,ic:'bomb',c:['#ff6a3a','#ffe080'],f:()=>{for(let i=0;i<enemies.length;i++)dmgEnemy(enemies[i],25);for(let i=0;i<ebs.length;i++)ebs[i].a=false;shake=14;sfx('boom');}}
];
for(let i=0;i<ITEMS.length;i++)ITEMS[i].ico=mkIcon(ITEMS[i]);
for(let i=0;i<ACTS.length;i++)ACTS[i].ico=mkIcon(ACTS[i]);
const CARDS=[
  {n:'단체 주문',d:'방 전체 적에게 피해',ic:'bolt',c:['#ffe84a','#ff9a20'],card:1,f:()=>{for(let i=0;i<enemies.length;i++)dmgEnemy(enemies[i],18);shake=10;sfx('boom');}},
  {n:'교환권',d:'체력 2칸 회복',ic:'heart',c:['#ff4a6a','#ffc0d0'],card:1,f:()=>{P.hp=Math.min(P.mhp,P.hp+4);burst(P.x,P.y,14,'#ff6a8a',2,25);}},
  {n:'탄산 쿠폰',d:'폭탄 +3',ic:'bomb',c:['#555568','#ff8a20'],card:1,f:()=>{P.bombs=Math.min(99,P.bombs+3);}},
  {n:'다른 정수기로',d:'무작위 이동 + 잠시 무적',ic:'orb',c:['#b07aff','#ffffff'],card:1,f:()=>{teleport();P.inv=Math.max(P.inv,90);}},
  {n:'미네랄 충전',d:'물방울 파동 즉시 충전',ic:'snow',c:['#a0e8ff','#4a90d0'],card:1,f:()=>{P.nova=100;}},
  {n:'상품권',d:'코인 +12',ic:'star',c:['#ffd23a','#fff8c0'],card:1,f:()=>{P.coins=Math.min(99,P.coins+12);sfx('coin');}},
  {n:'증류',d:'방어막 생성',ic:'shield',c:['#6ab0ff','#e0f0ff'],card:1,f:()=>{P.shieldOn=true;P.inv=Math.max(P.inv,30);}}
];
for(let i=0;i<CARDS.length;i++)CARDS[i].ico=mkIcon(CARDS[i]);
const IL=ITEMS.length,AL=ACTS.length;
const DEXN=IL+AL+CARDS.length;
let state='title',P=null,floorN=1,rooms=[],startRoom=null,cur=null,enemies=[],tr=null,shake=0,msg=null,kills=0,bossKills=0,gtime=0,frame=0,bossMax=1,orbA=0,hitX=false,hitY=false,acc=0,last=0,overT=0,bag=[],intro=0,introName='',introSpr='',timeStop=0,runSeed=1,runMode='normal',gain=0,floorS='B1F';
let earlyN=3,hitStop=0,itemFl=0,aax=0,aay=0,hurtFl=0,stamp=0,stampS='',tipT=0,tipClear=false,ovStats=[],ovTitle='',ovLines=[],runDiff=1,curCh=0,ptMark=0;
let hc=-1,hb=-1,hk=-1,hcS='0',hbS='0',hkS='0';
for(let i=0;i<260;i++)tears.push({a:false,x:0,y:0,vx:0,vy:0,life:0,ml:1,dmg:0,sz:1,pierce:false,bounce:0,home:0,k:0,lh:null,split:false,expl:false,crit:false,pois:false,burn:false,frz:false,spec:false});
for(let i=0;i<260;i++)ebs.push({a:false,x:0,y:0,vx:0,vy:0,life:0,dmg:1,sz:1});
for(let i=0;i<500;i++)parts.push({a:false,x:0,y:0,vx:0,vy:0,l:0,ml:1,c:'#fff',s:1});
for(let i=0;i<36;i++)pops.push({a:false,x:0,y:0,l:0,s:'',c:'#fff'});
for(let i=0;i<6;i++)bombs.push({a:false,x:0,y:0,t:0});
let tc=0,ec=0,pc=0;
const DI={u:7,d:(ROWS-1)*COLS+7,l:4*COLS,r:4*COLS+COLS-1};
const AI={
  fly:(e,sf)=>{
    const a=Math.atan2(e.dy,e.dx)+Math.sin(e.tm*0.12)*0.9;
    e.vx+=(Math.cos(a)*e.spd*sf-e.vx)*0.1;e.vy+=(Math.sin(a)*e.spd*sf-e.vy)*0.1;
    moveE(e,e.vx,e.vy,3,true);
  },
  zombie:(e,sf)=>{moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,4,false);},
  shooter:(e,sf)=>{if(e.tm%110===60)ebShoot(e.x,e.y,Math.atan2(e.dy,e.dx),1.5,1);},
  triple:(e,sf)=>{
    moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,4,false);
    if(e.tm%120===70)fan(e.x,e.y,Math.atan2(e.dy,e.dx),3,0.32,1.5,1);
  },
  charger:(e,sf)=>{
    if(e.st===0){
      const ax=Math.abs(P.x-e.x),ay=Math.abs(P.y-e.y);
      if(ax<10&&e.tm>40){e.st=1;e.cx=0;e.cy=Math.sign(P.y-e.y);e.tm=0;}
      else if(ay<10&&e.tm>40){e.st=1;e.cx=Math.sign(P.x-e.x);e.cy=0;e.tm=0;}
      else if(ax<ay)moveE(e,Math.sign(P.x-e.x)*0.5*sf,0,5,false);
      else moveE(e,0,Math.sign(P.y-e.y)*0.5*sf,5,false);
    }else if(e.st===1){
      moveE(e,e.cx*3.2*sf,e.cy*3.2*sf,5,false);
      if(hitX||hitY){e.st=2;e.tm=0;shake=3;}
    }else if(e.tm>45){e.st=0;e.tm=0;}
  },
  bouncer:(e,sf)=>{
    if(e.vx===0&&e.vy===0){e.vx=(Math.random()<0.5?-1:1)*e.spd;e.vy=(Math.random()<0.5?-1:1)*e.spd;}
    moveE(e,e.vx*sf,e.vy*sf,5,false);
    if(hitX)e.vx=-e.vx;
    if(hitY)e.vy=-e.vy;
  },
  spider:(e,sf)=>{
    if(e.st===0){
      if(e.tm>45){e.st=1;e.tm=0;const a=Math.atan2(e.dy,e.dx)+vr(-0.5,0.5);e.cx=Math.cos(a);e.cy=Math.sin(a);}
    }else{
      moveE(e,e.cx*2.3*sf,e.cy*2.3*sf,3.5,false);
      if(e.tm>16||hitX||hitY){e.st=0;e.tm=Math.floor(Math.random()*15);}
    }
  },
  leaper:(e,sf)=>{
    if(e.st===0){
      if(e.tm>70){e.st=1;e.tm=0;e.tx=P.x;e.ty=P.y;e.sx=e.x;e.sy=e.y;}
    }else{
      const k=Math.min(1,e.tm/28);
      e.x=e.sx+(e.tx-e.sx)*k;e.y=e.sy+(e.ty-e.sy)*k;e.z=Math.sin(k*3.1416)*14;
      e.x=Math.min(RW-T-5,Math.max(T+5,e.x));e.y=Math.min(RH-T-5,Math.max(T+5,e.y));
      if(e.tm>=28){if(!boxFree(e.x,e.y,5)){e.x=e.sx;e.y=e.sy;}e.z=0;e.st=0;e.tm=Math.floor(Math.random()*20);ring(e.x,e.y,6,1.2,1,0);}
    }
  },
  ghost:(e,sf)=>{moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,4,true);},
  splitter:(e,sf)=>{moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,5,false);},
  mini:(e,sf)=>{moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,3,false);},
  bomber:(e,sf)=>{
    if(e.st===0){
      moveE(e,e.dx*e.spd*sf,e.dy*e.spd*sf,4,false);
      if(e.dd<16){e.st=1;e.tm=0;}
    }else if(e.tm>30)killEnemy(e);
  },
  host:(e,sf)=>{
    if(e.st===0){
      e.am=0;
      if(e.tm>110){e.st=1;e.tm=0;e.am=1;e.sp='hostO';}
    }else{
      if(e.tm===15||e.tm===30||e.tm===45)fan(e.x,e.y,Math.atan2(e.dy,e.dx),3,0.3,1.7,1);
      if(e.tm>80){e.st=0;e.tm=0;e.sp='hostC';}
    }
  },
  nest:(e,sf)=>{
    if(e.tm%200===150&&enemies.length<10){const f=mkEnemy('fly',e.x,e.y+8);f.sp0=15;enemies.push(f);}
  },
  turret:(e,sf)=>{
    if(e.tm%110===80){const o=(Math.floor(e.tm/110)%2)*0.7854;for(let i=0;i<4;i++)ebShoot(e.x,e.y,o+i*1.5708,1.4,1);}
  },
  b1:(e,sf)=>{
    if(!e.p2&&e.hp<e.mhp*0.5){e.p2=true;for(let i=0;i<3;i++){const m=mkEnemy('mini',Math.min(RW-T-6,Math.max(T+6,e.x+vr(-20,20))),Math.min(RH-T-6,Math.max(T+6,e.y+vr(-8,8))));enemies.push(m);}}
    if(e.st===0){
      e.x+=e.dx*0.55*sf;e.y+=e.dy*0.55*sf;clampBoss(e);
      if(++e.tm>90){e.st=1;e.tm=0;}
    }else if(e.st===1){
      if(++e.tm>25){e.st=2;e.tm=0;e.tx=P.x;e.ty=P.y;e.sx=e.x;e.sy=e.y;}
    }else if(e.st===2){
      e.tm++;
      const k=e.tm/30;
      e.x=e.sx+(e.tx-e.sx)*k;e.y=e.sy+(e.ty-e.sy)*k;e.z=Math.sin(k*3.1416)*22;clampBoss(e);
      if(e.tm>=30){
        e.z=0;e.st=3;e.tm=0;e.w+=0.3;
        ring(e.x,e.y,e.p2?18:12,1.3,1,e.w,1.2);shake=10;sfx('boss');
      }
    }else if(++e.tm>35){e.st=0;e.tm=0;}
  },
  b2:(e,sf)=>{
    if(!e.p2&&e.hp<e.mhp*0.5)e.p2=true;
    e.w+=(e.p2?0.022:0.015)*sf;
    e.x+=(120+Math.cos(e.w)*62-e.x)*0.04;e.y+=(58+Math.sin(e.w*1.3)*26-e.y)*0.04;
    e.tm++;
    const sp=e.p2?1.9:1.5;
    if(e.st===0){
      if(e.tm%5===0){e.ang+=0.45;ebShoot(e.x,e.y,e.ang,sp,1,1.1);}
      if(e.p2&&e.tm%5===2)ebShoot(e.x,e.y,e.ang+3.1416,sp,1,1.1);
      if(e.tm>150){e.st=1;e.tm=0;}
    }else if(e.st===1){
      if(e.tm>40){e.st=2;e.tm=0;}
    }else if(e.st===2){
      if(e.tm%40===1)fan(e.x,e.y,Math.atan2(e.dy,e.dx),e.p2?7:5,0.26,sp+0.3,1,1.1);
      if(e.tm>125){e.st=3;e.tm=0;}
    }else{
      if(e.tm===1&&enemies.length<7){enemies.push(mkEnemy('fly',e.x-14,e.y+10));enemies.push(mkEnemy('fly',e.x+14,e.y+10));}
      if(e.tm>70){e.st=0;e.tm=0;}
    }
  },
  b3:(e,sf)=>{
    if(!e.p2&&e.hp<e.mhp*0.5){e.p2=true;enemies.push(mkEnemy('turret',40,40));enemies.push(mkEnemy('turret',200,104));}
    const sp=e.p2?3.6:3;
    e.tm++;
    if(e.st===0){
      e.x+=e.dx*0.45*sf;e.y+=e.dy*0.45*sf;clampBoss(e);
      if(e.tm>70){e.st=1;e.tm=0;}
    }else if(e.st===1){
      if(e.tm>28){e.st=2;e.tm=0;e.cx=e.dx;e.cy=e.dy;}
    }else if(e.st===2){
      e.x+=e.cx*sp*sf;e.y+=e.cy*sp*sf;
      const px=e.x,py=e.y;clampBoss(e);
      if(px!==e.x||py!==e.y){
        ring(e.x,e.y,e.p2?16:10,1.4,1,0,1.2);shake=10;sfx('boss');
        e.st=3;e.tm=0;
      }
    }else if(e.st===3){
      if(e.tm>50){e.cyc++;e.tm=0;e.st=(e.cyc%2===0)?4:0;}
    }else{
      if(e.tm===35){
        ring(e.x,e.y,20,1.3,1,0.1,1.2);fan(e.x,e.y,Math.atan2(e.dy,e.dx),5,0.3,1.8,1,1.2);shake=12;sfx('boss');
      }
      if(e.tm>60){e.st=0;e.tm=0;}
    }
  },
  b4:(e,sf)=>{
    if(!e.p2&&e.hp<e.mhp*0.5)e.p2=true;
    e.tm++;
    if(e.st===0){
      e.w+=0.03*sf;e.x+=(120+Math.cos(e.w)*70-e.x)*0.05;e.y+=(60+Math.sin(e.w*1.7)*30-e.y)*0.05;
      if(e.tm%45===0)ebShoot(e.x,e.y,Math.atan2(e.dy,e.dx),1.6,1,1.1);
      if(e.tm>150){e.st=1;e.tm=0;}
    }else if(e.st===1){
      if(e.tm===10){
        const n=e.p2?4:3;
        if(enemies.length<8)for(let i=0;i<n;i++)enemies.push(mkEnemy('fly',e.x+vr(-16,16),e.y+vr(0,12)));
        ring(e.x,e.y,8,1.2,1,0,1);
      }
      if(e.tm>50){e.st=2;e.tm=0;}
    }else{
      if(e.tm===1){e.tx=P.x;e.ty=P.y;}
      if(e.tm>26){
        const a=Math.atan2(e.ty-e.y,e.tx-e.x);
        e.x+=Math.cos(a)*3.4*sf;e.y+=Math.sin(a)*3.4*sf;clampBoss(e);
        if(Math.hypot(e.tx-e.x,e.ty-e.y)<6||e.tm>70){
          e.tm=0;e.cyc++;
          if(!(e.p2&&e.cyc%2===1))e.st=0;
        }
      }
    }
  },
  b5:(e,sf)=>{
    if(!e.p2&&e.hp<e.mhp*0.5)e.p2=true;
    e.tm++;
    if(e.st===0){
      e.am=1;e.x+=e.dx*0.4*sf;e.y+=e.dy*0.4*sf;clampBoss(e);
      if(e.tm%80===40)fan(e.x,e.y,Math.atan2(e.dy,e.dx),3,0.35,1.6,1,1.1);
      if(e.tm>200){e.st=1;e.tm=0;}
    }else if(e.st===1){
      e.am=0.25;
      if(e.tm>30){e.st=2;e.tm=0;const sp=e.p2?3.2:2.6;e.vx=e.dx*sp;e.vy=e.dy*sp;}
    }else if(e.st===2){
      let nx=e.x+e.vx*sf,ny=e.y+e.vy*sf,w=false;
      const lo=T+e.r,hx=RW-T-e.r,hy=RH-T-e.r;
      if(nx<lo||nx>hx){e.vx=-e.vx;nx=Math.min(hx,Math.max(lo,nx));w=true;}
      if(ny<lo||ny>hy){e.vy=-e.vy;ny=Math.min(hy,Math.max(lo,ny));w=true;}
      e.x=nx;e.y=ny;
      if(w){ring(e.x,e.y,e.p2?10:6,1.3,1,vr(0,6),1.1);shake=5;}
      if(e.tm>170){e.st=3;e.tm=0;}
    }else{
      e.am=1;
      if(e.tm>70){e.st=0;e.tm=0;}
    }
  },
  b6:(e,sf)=>{
    let alone=true;
    for(let i=0;i<enemies.length;i++){const o=enemies[i];if(o!==e&&o.t==='b6'&&!o.dead)alone=false;}
    const sp=(alone?1.5:1)*sf;
    e.tm++;
    if(e.st===0){
      const a=Math.atan2(e.dy,e.dx)+Math.sin(e.tm*0.04+e.w)*1.1;
      e.x+=Math.cos(a)*0.55*sp;e.y+=Math.sin(a)*0.55*sp;clampBoss(e);
      if(e.tm%(alone?45:75)===0)fan(e.x,e.y,Math.atan2(e.dy,e.dx),3,0.3,1.7,1,1.1);
      if(e.tm>190){e.st=1;e.tm=0;}
    }else{
      if(e.tm===1){e.cx=e.dx;e.cy=e.dy;}
      if(e.tm>20){e.x+=e.cx*3*sp;e.y+=e.cy*3*sp;clampBoss(e);}
      if(e.tm>50){e.st=0;e.tm=0;}
    }
  },
  b7:(e,sf)=>{
    const ph=e.hp>e.mhp*0.66?0:(e.hp>e.mhp*0.33?1:2);
    if(ph!==e.ph){e.ph=ph;e.st=0;e.tm=0;shake=14;ring(e.x,e.y,20,1.2,1,0,1.2);sfx('boss');}
    e.tm++;
    if(ph!==1){
      e.w+=(ph?0.024:0.016)*sf;
      e.x+=(120+Math.cos(e.w)*66-e.x)*0.04;e.y+=(54+Math.sin(e.w*1.3)*24-e.y)*0.04;
      if(ph===0){
        if(e.tm%6===0){e.ang+=0.42;ebShoot(e.x,e.y,e.ang,1.6,1,1.1);}
        if(e.tm%130===0)fan(e.x,e.y,Math.atan2(e.dy,e.dx),5,0.28,1.9,1,1.1);
      }else{
        if(e.tm%16===0)ebShoot(vr(24,216),22,1.5708,1.7,1,1.1);
        if(e.tm%150===0){
          fan(e.x,e.y,Math.atan2(e.dy,e.dx),9,0.22,1.8,1,1.1);
          if(enemies.length<6){enemies.push(mkEnemy('bomber',e.x-14,e.y+10));enemies.push(mkEnemy('bomber',e.x+14,e.y+10));}
        }
      }
    }else if(e.st===0){
      e.x+=e.dx*0.5*sf;e.y+=e.dy*0.5*sf;clampBoss(e);
      if(e.tm>60){e.st=1;e.tm=0;}
    }else if(e.st===1){
      if(e.tm>25){e.st=2;e.tm=0;e.cx=e.dx;e.cy=e.dy;}
    }else if(e.st===2){
      e.x+=e.cx*3.6*sf;e.y+=e.cy*3.6*sf;
      const px=e.x,py=e.y;clampBoss(e);
      if(px!==e.x||py!==e.y||e.tm>90){ring(e.x,e.y,14,1.4,1,0,1.2);shake=9;e.st=3;e.tm=0;}
    }else if(e.tm>40){e.st=0;e.tm=0;}
  }
};
let wlk=null;
const mask=mkc(RW*K,RH*K),mg=mask.getContext('2d');
mg.scale(K,K);
let glowG=null;
let bn=0;
let focusI=0,focusReq=false,kbFocus=false,uiBack=null,toast='',toastT=0,confirmDel=-1,confirmT=0,selChar=0,selDiff=1,pendMode='normal',setFrom='title',dexSel=0,ptr=null,helpLines=null;
let focusInit=false,bkI=-1;
let skyC=null,skyK='',skyM={x:0,y:0,r:10};
