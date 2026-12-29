const LW=240,LH=168,HUD=24,RW=240,RH=144,T=16,COLS=15,ROWS=9,GN=7,K=4,R=4;
const FAMS={noto:'"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic","NanumGothic","Noto Sans CJK KR",sans-serif',sys:'"Malgun Gothic","Apple SD Gothic Neo","Noto Sans CJK KR","Segoe UI",system-ui,sans-serif',round:'"Jua","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif'};
const QCAP={auto:3,high:4,low:1.5};
const STORE='dd_v3';
const colCache={};
const PK={k:'#2d221b',s:'#ffe0b8',w:'#ffffff',b:'#5cc8ff',m:'#8a3040',c:'#eda77e'};
const SP={};
const PR0=["...kkkkkk...","..kssssssk..",".kssssssssk.",".kssssssssk.",".kswksskwsk.",".ksbssssbsk.",".ksssmmsssk.","..kssssssk..","...kkkkkk...","...kcccck...","..kcccccck..","..kcccccck..","...kk..kk..."];
const PR1=["...kkkkkk...","..kssssssk..",".kssssssssk.",".kssssssssk.",".kswksskwsk.",".ksbssssbsk.",".ksssmmsssk.","..kssssssk..","...kkkkkk...","...kcccck...","..kcccccck..","..kcccccck..","..kk....kk.."];
const SND={shot:[560,280,0.07,'triangle',0.05],hit:[240,120,0.06,'square',0.04],kill:[320,60,0.18,'sawtooth',0.06],hurt:[200,60,0.3,'sawtooth',0.09],item:[440,900,0.3,'square',0.07],door:[130,80,0.2,'square',0.05],boss:[100,40,0.6,'sawtooth',0.1],pick:[600,900,0.12,'square',0.05],coin:[900,1300,0.08,'square',0.04],boom:[140,30,0.5,'sawtooth',0.12],nova:[300,900,0.4,'triangle',0.09]};
const sndLast={};
const keys={};
const sticks={l:{id:-1,on:false,ox:0,oy:0,x:0,y:0},r:{id:-1,on:false,ox:0,oy:0,x:0,y:0}};
const CHARS=[
  {n:'생수 방울이',d:'균형 잡힌 기본 물방울. 처음 시작하기에 좋습니다.',sub:'체력 6 · 피해 3.5 · 연사 보통',hp:6,dmg:3.5,dl:17,spd:1.55,rng:46,col:'#eda77e'},
  {n:'끓는물 포이',d:'뜨거운 물방울로 시작하는 공격형. 체력이 낮지만 빠르고 강합니다.',sub:'체력 4 · 피해 4.5 · 화상',hp:4,dmg:4.5,dl:15,spd:1.75,rng:42,col:'#ff6a3a',perk:'burn'},
  {n:'얼음물 찬이',d:'차가운 물방울과 영혼 하트로 시작하는 수비형. 사거리가 깁니다.',sub:'체력 8 · 사거리+ · 둔화 · 영혼 하트',hp:8,dmg:3.2,dl:19,spd:1.45,rng:58,col:'#5ac8ff',perk:'frz'}
];
const CHSP=[];
const DIFFS=[
  {n:'쉬움',d:'적 체력 -25%',t:'적이 약해지고 무적 시간이 길어집니다. 결정 보상 80%.',hp:0.75,gain:0.8,ex:0,inv:100},
  {n:'보통',d:'기본',t:'기본 난이도입니다.',hp:1,gain:1,ex:0,inv:75},
  {n:'어려움',d:'적 체력 +35%',t:'적이 단단해지고 더 많이 나옵니다. 결정 보상 160%.',hp:1.35,gain:1.6,ex:1,inv:60}
];
const ET={
  fly:{hp:5,r:4,spd:0.9,spr:'fly',cost:1,dmg:1,fl:1,minF:1},
  zombie:{hp:14,r:5,spd:0.5,spr:'zombie',cost:2,dmg:1,minF:1},
  shooter:{hp:12,r:5,spd:0,spr:'shooter',cost:2,dmg:1,minF:1},
  bouncer:{hp:12,r:5,spd:1,spr:'bouncer',cost:2,dmg:1,minF:1},
  spider:{hp:10,r:4,spd:0,spr:'spider',cost:2,dmg:1,minF:1},
  charger:{hp:18,r:6,spd:0,spr:'charger',cost:3,dmg:2,minF:1},
  leaper:{hp:12,r:5,spd:0,spr:'leaper',cost:2,dmg:1,minF:1},
  triple:{hp:14,r:6,spd:0.3,spr:'triple',cost:3,dmg:1,minF:2},
  ghost:{hp:12,r:5,spd:0.5,spr:'ghost',cost:2,dmg:1,fl:1,minF:2},
  splitter:{hp:16,r:6,spd:0.45,spr:'splitter',cost:3,dmg:1,minF:2},
  bomber:{hp:8,r:5,spd:0.7,spr:'bomber',cost:2,dmg:1,minF:2},
  host:{hp:22,r:5,spd:0,spr:'hostC',cost:3,dmg:1,minF:2},
  turret:{hp:30,r:7,spd:0,spr:'turret',cost:3,dmg:1,minF:3},
  nest:{hp:20,r:6,spd:0,spr:'nest',cost:3,dmg:1,minF:3},
  mini:{hp:5,r:3.5,spd:0.9,spr:'mini',cost:0,dmg:1,minF:99},
  b1:{hp:220,r:14,spd:0,spr:'b1',cost:0,dmg:2,boss:1,name:'에스프레소 과장',minF:99},
  b2:{hp:320,r:13,spd:0,spr:'b2',cost:0,dmg:2,boss:1,name:'감시하는 온도계',minF:99},
  b3:{hp:460,r:15,spd:0,spr:'b3',cost:0,dmg:2,boss:1,name:'거대 각설탕',minF:99},
  b4:{hp:260,r:12,spd:0,spr:'b4',cost:0,dmg:2,boss:1,name:'우유 거품 여왕',minF:99},
  b5:{hp:340,r:14,spd:0,spr:'b5',cost:0,dmg:2,boss:1,name:'가시 원두 부장',minF:99},
  b6:{hp:150,r:10,spd:0,spr:'b6',cost:0,dmg:2,boss:1,name:'믹스커피 쌍둥이',minF:99},
  b7:{hp:760,r:16,spd:0,spr:'b7',cost:0,dmg:2,boss:1,name:'바리스타 대표',minF:99}
};
const BLOOD={fly:'#3a2030',zombie:'#4a7a3a',shooter:'#7c5036',splitter:'#6aa82a',mini:'#6aa82a',bouncer:'#2a8a88',ghost:'#aab8d8',turret:'#6a6a7a',host:'#a03a4a',nest:'#6a4a2a',bomber:'#332e2b'};
const SPAWNS=['fly','zombie','shooter','bouncer','spider','charger','leaper','triple','ghost','splitter','bomber','host','turret','nest'];
const BOSSF=[['b1','b4'],['b2','b5'],['b3','b6'],['b7']];
const FLOORS=['급수통','그라인더실','거품기 노래방','추출실'];
const BQ={'에스프레소 과장':'“샷 추가할게요”','감시하는 온도계':'“현재 93도입니다”','거대 각설탕':'“한 개만 넣을게요”','우유 거품 여왕':'“라떼는 거품이죠”','가시 원두 부장':'“산미 있는 편입니다”','믹스커피 쌍둥이':'“둘 둘 하나예요”','바리스타 대표':'“아메리카노 한 잔”'};
const Q_START=['추출 시작 3초 전','원두가 갈리는 소리가 난다','오늘도 탕비실은 바쁘다','출구는 배수구 쪽이다'],Q_CLEAR=['한 칸 통과. 아직 투명하다','여기는 산미가 강하다','다음 방에서 볶는 냄새가 난다','거름종이를 빠져나왔다','색이 조금 진해졌다'],Q_HURT=['앗 뜨거','2도 올랐다','향이 배기 시작했다','카페인이 스며든다','연해졌다'],Q_KILL=['디카페인 완료','찌꺼기 처리','물 탔습니다','농도 0%','헹굼 완료'],Q_LOW=['갈색이 되기 직전이다','거의 아메리카노다','증발 주의'],Q_ITEM=['미네랄이 늘었다','생수의 자존심','맑아지는 느낌이다','순도가 올랐다'],CAUSE=['물 온도 관리 실패','원두 가루가 묻었음','설탕이 녹아 버림','거름종이를 못 봄','한 층 만에 추출 완료','종이컵이 너무 가까웠음'],TAGS=['손님이 아이스를 주문함','오늘도 생수로 살아남는다','탕비실 정수기 출신이다','커피머신 문이 열렸다','맹물의 의지를 보여 준다'];
const TH=[
  {wl:'#655348',wd:'#483930',fl:'#332a25',f2:'#3c312b',sp:'#4e3f36'},
  {wl:'#44627f',wd:'#2f4660',fl:'#1f2d3f',f2:'#243649',sp:'#33506a'},
  {wl:'#7a3238',wd:'#52202a',fl:'#35181d',f2:'#3d1c22',sp:'#5a2a30'},
  {wl:'#5c4d44',wd:'#3c2d24',fl:'#2a211c',f2:'#332822',sp:'#695041'}
];
const MUT={ice:{n:'얼음 바닥',d:'미끄러지니 조심하세요',c:'#a0e8ff'},dark:{n:'어둠',d:'시야가 좁아집니다',c:'#cab3a6'},haste:{n:'광폭',d:'적들이 빨라집니다',c:'#ff8a8a'},storm:{n:'탄막 폭풍',d:'위에서 탄환이 쏟아집니다',c:'#f3c6ac'},bounty:{n:'황금방',d:'코인이 많이 떨어집니다',c:'#ffe060'}};
const MUTK=['ice','dark','haste','storm','bounty'];
const MUTT={ice:'rgba(150,220,255,0.12)',haste:'rgba(255,60,60,0.10)',storm:'rgba(150,112,90,0.14)',bounty:'rgba(255,210,60,0.10)'};
const META=[
  {k:'hp',n:'두꺼운 물막',d:'시작 체력 +1칸',max:3,cost:[40,80,140]},
  {k:'dm',n:'단단한 물방울',d:'시작 데미지 +0.5',max:4,cost:[30,60,90,130]},
  {k:'fr',n:'빠른 물방울',d:'시작 연사 속도 +8%',max:3,cost:[40,80,130]},
  {k:'bo',n:'폭탄 보급',d:'시작 폭탄 +1',max:3,cost:[25,50,90]},
  {k:'ke',n:'열쇠 보급',d:'시작 열쇠 +1',max:2,cost:[35,80]},
  {k:'co',n:'동전통',d:'시작 코인 +5',max:3,cost:[20,45,80]},
  {k:'so',n:'수호 영혼',d:'시작 영혼 하트 +1칸',max:2,cost:[50,110]},
  {k:'nv',n:'파동 증폭',d:'물방울 파동 충전 속도 +25%',max:3,cost:[40,80,130]},
  {k:'c1',n:'캐릭터 해금: 끓는물 포이',d:'화상 물방울의 공격형 캐릭터',max:1,cost:[60]},
  {k:'c2',n:'캐릭터 해금: 얼음물 찬이',d:'둔화 물방울의 수비형 캐릭터',max:1,cost:[120]}
];
const orbX=[0,0,0,0],orbY=[0,0,0,0];
const tears=[],ebs=[],parts=[],pops=[],bombs=[];
const OPP={u:'d',d:'u',l:'r',r:'l'};
const DIRS=['u','d','l','r'];
const DC={u:[120,8],d:[120,136],l:[8,72],r:[232,72]};
const mouse={x:0,y:0,d:false};
const DOORS=[['u',7,0],['d',7,8],['l',0,4],['r',14,4]];
const CT={br:30,lx:0,ly:0,rx:0,by:0};
const bl=[0,0,0,0];
const CBL=['폭탄','액티브','파동','카드'];
const hits=[],areas=[];
const sc={slots:{y:0},hub:{y:0},char:{y:0},meta:{y:0},dex:{y:0},set:{y:0},help:{y:0},ov:{y:0}};
const mcache={};
const ART_IMG={};
const HERO_IMG=[],ART_CASE={},ART_TIE={};
