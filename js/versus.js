const baseDripStep=step,baseDripDie=die,baseDripWin=winGame,baseDripPause=pauseGame;
step=()=>{if(!Match.frozen)baseDripStep()};
die=()=>{
  if(!Match.playing){baseDripDie();return}
  P.hp=P.mhp;P.inv=150;shake=12;hurtFl=30;burst(P.x,P.y,30,'#5cc8ff',3,40);
  dripDeaths++;MP.toast('추출될 뻔했습니다. -50점');
};
winGame=()=>{if(Match.playing)MP.match.finish();else baseDripWin()};
pauseGame=()=>{if(Match.playing)Match.askQuit();else baseDripPause()};
let dripDeaths=0;
const MP=Match.setup({
  game:'Mini_DropletDepths',title:'누가 먼저 추출되나',desc:'같은 커피머신 안에서 120초 동안 버팁니다. 원두를 많이 쓰러뜨린 쪽이 이깁니다. 100점마다 상대에게 원두를 보냅니다.',
  rule:'score',time:120,aiScore:[130,280,480],aiStep:10,attackEvery:100,attackText:'상대가 원두를 갈아 넣었습니다',
  theme:{accent:'#2196c8',accentInk:'#fff',bg:'#fff3e2',ink:'#331f14',line:'#331f14',font:'"Noto Sans KR",system-ui,sans-serif'},hudTop:58,hudLand:'top:48px'
},{
  prepare(m){
    dripDeaths=0;
    DPMulti.withSeed(m.seed,()=>startRun('normal',0,1));
  },
  score:()=>Math.max(0,kills*10+bossKills*150+(floorN-1)*150-dripDeaths*50),
  attacked(n){
    if(tr||intro>0)return;
    for(let i=0;i<Math.min(n*2,5);i++)enemies.push(mkEnemy('fly',P.x<120?200:40,30+i*18));
  }
});
