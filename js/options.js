const setSwitch=(tab,label,k,hint)=>({tab,type:'toggle',label,hint,key:k,get:()=>!!SET[k],set:v=>setOpt(k,v)});
const setChoice=(tab,label,k,options,hint)=>({tab,type:'choice',label,options,hint,key:k,get:()=>SET[k],set:v=>setOpt(k,v)});
DPQuality.seed(SET.quality==='low'?'low':SET.quality==='high'?'max':'auto');
DPQuality.onChange(resize);
DPSettings.setup({
theme:{bg:'#fff3e2',text:'#331f14',accent:'#2196c8',accentText:'#ffffff',line:'#331f14',off:'#cdb9a4'},
rows:[
{tab:'sound',type:'range',label:'효과음',min:0,max:10,step:1,format:v=>v*10+'%',get:()=>SET.vol,set:v=>{SET.vol=v;putSave()},done:()=>sfx('pick')},
DPFX.row,
setChoice('screen','글자 크기','fsize',[[.9,'작게'],[1,'보통'],[1.15,'크게'],[1.3,'최대']]),
setChoice('screen','글꼴','font',[['noto','고딕'],['sys','시스템'],['round','둥근체']]),
setSwitch('screen','화면 흔들림','shake'),
setSwitch('screen','데미지 숫자','dmgnum'),
setSwitch('screen','시작할 때 전체 화면','afs'),
setChoice('control','조이스틱과 버튼','ctrl',[['auto','자동'],['on','항상 표시'],['off','숨김']]),
setChoice('control','버튼 크기','csize',[[.8,'작게'],[1,'보통'],[1.25,'크게'],[1.5,'최대']]),
setChoice('control','조준 보조','aa',[['off','끔'],['low','약하게'],['high','강하게']]),
setSwitch('control','왼손 모드','swap','왼쪽으로 쏘고 오른쪽으로 움직입니다'),
setSwitch('control','진동','vib'),
setChoice('control','키보드','kbm',[['classic','WASD 이동, 방향키 발사'],['all','WASD와 방향키 이동, 마우스 발사']]),
setChoice('game','난이도','diff',[[0,'쉬움'],[1,'보통'],[2,'어려움']])
]
});
