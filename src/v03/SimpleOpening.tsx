import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {FONT_NUM,FONT_TEXT} from '../fonts';
import {arm,hinge,lidAngle,ease,joint} from './motion';
const ink='#111820',skin='#e2e2da';
export const Palm:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke="#172526" strokeWidth="3"><path d="M-7 0 L-5-190 H6 L11 0Z" fill="#45493c"/>{[40,80,120,160].map(n=><path key={n} d={`M-5 ${-n} l13 5`} opacity=".4"/>)}<path d="M0-190 Q-85-270-115-196 Q-47-207-3-184 Q-91-217-76-155 Q-38-182 0-184 Q38-268 67-226 Q48-193 7-183 Q87-251 112-192 Q60-205 7-181 Q74-205 80-150 Q44-180 0-184Z" fill="#183a38"/></g>;
export const Face:React.FC<{kind:'soldier'|'ruler'|'fugitive';x:number;y:number;r:number;f:number}>=({kind,x,y,r,f})=>{
 const blink=f%127>122;
 return <g transform={`translate(${x} ${y}) scale(${r/40})`} stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
  <path d="M-36-16 Q-39-45 0-45 Q39-45 36-16 L33 14 Q28 37 0 39 Q-28 37-33 14Z" fill={skin}/>
  {kind==='soldier'?<><path d="M-44-13 Q-40-51 0-53 Q40-51 44-13Z" fill="#aaa45b"/><path d="M-48-13 H48 L44-6 H-44Z" fill="#c2b96b"/><rect x="-7" y="-46" width="14" height="15" rx="3" fill="#242c2e"/><circle cy="-39" r="4" fill="#efe5ad" strokeWidth="1"/></>:<path d={kind==='fugitive'?'M-36-5 L-43-25 L-34-24 L-37-38 L-23-33 L-13-48 L-1-40 L15-45 L24-33 L39-31 L34-16 L38 0 L29-8 L26-24 Q0-14-23-27 L-29-8Z':'M-36-6 Q-48-35-23-40 Q-8-50 13-40 Q43-39 36-8 L27-6 L25-25 Q5-20-10-30 L-28-18 L-28-4Z'} fill={kind==='fugitive'?'#565b58':'#192124'}/>}
  {kind==='fugitive'&&<path d="M-31 13 L-19 18 L-9 13 L0 20 L12 13 L22 18 L32 12 L28 31 L14 43 L0 46 L-17 42 L-29 31Z" fill="#959b94"/>}
  <path d="M-23-2 L-9-6 M9-6 L23-2" fill="none" strokeWidth="3"/>
  {blink?<path d="M-21 7 H-13 M13 7 H21"/>:<><ellipse cx="-17" cy="7" rx="3" ry="5" fill={ink}/><ellipse cx="17" cy="7" rx="3" ry="5" fill={ink}/></>}
  <path d="M1 7 L4 16 L0 17" fill="none" stroke="#797f7c" strokeWidth="2"/>
  {kind!=='soldier'&&<path d="M-18 20 Q-10 10 0 17 Q10 10 18 20 L14 25 Q0 20-14 25Z" fill="#252e30" strokeWidth="1"/>}
  <path d="M-6 28 H6" fill="none" strokeWidth="2"/>
 </g>;
};
export const Soldier:React.FC<{f:number;handOverride?:{x:number;y:number}}>=({f,handOverride})=>{
 const base=arm(f);const a=handOverride?{...base,hand:handOverride,elbow:joint(base.shoulder,handOverride,82,82,-1)}:base;
 return <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="360" cy="852" rx="50" ry="7" fill="#060d18" opacity=".35" stroke="none"/>
  <path d="M345 783 V843 M372 783 V843" stroke="#252e33" strokeWidth="10"/>
  <ellipse cx="341" cy="847" rx="15" ry="4" fill="#aaa99d" strokeWidth="2"/><ellipse cx="376" cy="847" rx="15" ry="4" fill="#aaa99d" strokeWidth="2"/>
  <path d="M335 699 L385 699 L390 787 L333 787Z" fill="#666f60"/>
  <path d="M340 707 L332 750 L332 789" fill="none" stroke="#39453e" strokeWidth="8"/>
  <circle cx="332" cy="789" r="8" fill={skin}/>
  <path d="M345 726 H369 V744 H345Z" fill="#8b8b68" strokeWidth="2"/>
  <Face kind="soldier" x={359} y={660} r={39} f={f}/>
  <path d={`M${a.shoulder.x} ${a.shoulder.y} L${a.elbow.x} ${a.elbow.y} L${a.hand.x} ${a.hand.y}`} fill="none" stroke="#222d32" strokeWidth="10"/>
  <path d={`M${a.shoulder.x} ${a.shoulder.y} L${a.elbow.x} ${a.elbow.y}`} fill="none" stroke="#596759" strokeWidth="7"/>
  <circle cx={a.hand.x} cy={a.hand.y} r="8" fill={skin} strokeWidth="3"/>
 </g>;
};
const Hud:React.FC<{palace?:boolean;open?:boolean}>=({palace=false,open=false})=><div style={{position:'absolute',top:85,left:75,right:75,direction:'rtl',fontFamily:FONT_TEXT,color:'#e8e8dd'}}><div style={{fontSize:20,color:palace?'#dfb768':'#d18a78',marginBottom:12}}>● {palace?'پیش از ناپدید شدن':'عراق · ۲۰۰۳'}</div><div style={{fontFamily:FONT_NUM,fontSize:63,lineHeight:1.2}}>{palace?'۲۴ سال':'صدام کجاست؟'}</div><div style={{fontSize:17,opacity:.6,marginTop:8}}>{palace?'حکومت بر عراق':'نزدیکی تکریت · مزرعه'}</div><div style={{display:'flex',gap:12,marginTop:19,fontSize:17}}>{(palace?['کاخ‌ها','مجسمه‌ها','تصویر روی دیوارها']:['تحت تعقیب',open?'دریچه: باز':'دریچه: بسته','مخفیگاه']).map((s,i)=><span key={s} style={{padding:'4px 11px',border:`1px solid ${i===1?'#8aaf91':'#925e58'}`,borderRadius:3,color:i===1?'#b8d5be':'#d9b4a1',background:'rgba(8,15,24,.5)'}}>{s}</span>)}</div></div>;
const Caption:React.FC<{children:React.ReactNode}>=({children})=><div style={{position:'absolute',left:85,right:85,top:1410,textAlign:'center',direction:'rtl',color:'#f4f1de',fontFamily:FONT_NUM,fontSize:45,lineHeight:1.6,textShadow:'0 3px 4px #070d18'}}>{children}</div>;
export const NightScene:React.FC<{showCaption?:boolean;showHud?:boolean;frameOverride?:number;handOverride?:{x:number;y:number};soil?:number;dust?:number}>=({showCaption=true,showHud=true,frameOverride,handOverride,soil=0,dust=0})=>{
 const frame=useCurrentFrame(),f=frameOverride??frame,a=lidAngle(f),reveal=ease((f-62)/24);
 const z=1+ease((f-80)/65)*.16;
 return <AbsoluteFill style={{background:'#101727'}}>
  <svg viewBox="0 0 720 1280" width="100%" height="100%">
   <defs><linearGradient id="ns" x2="0" y2="1"><stop stopColor="#10172b"/><stop offset="1" stopColor="#223139"/></linearGradient><radialGradient id="pool"><stop stopColor="#d6c777" stopOpacity=".23"/><stop offset="1" stopColor="#d6c777" stopOpacity="0"/></radialGradient><linearGradient id="soil" x2="0" y2="1"><stop stopColor="#5a5141"/><stop offset="1" stopColor="#202931"/></linearGradient></defs>
   <rect width="720" height="1280" fill="url(#ns)"/>
   <g transform={`translate(0 -120) translate(440 940) scale(${z}) translate(-440 -940)`}>
    <g opacity=".2" fill="#b5c5ce">{Array.from({length:25},(_,i)=><circle key={i} cx={(i*137)%720} cy={210+(i*79)%260} r={i%3===0?1.5:1}/>)}</g>
    <path d="M0 620 Q160 570 300 610 T720 580 V850 H0Z" fill="#263a3e"/>
    <g stroke="#172328" strokeWidth="3"><path d="M0 670 V492 H229 V670" fill="#394346"/><path d="M0 492 L111 427 L229 492Z" fill="#292f36"/><rect x="128" y="531" width="29" height="42" fill="#b59d56"/>{[530,567,604].map(y=><path key={y} d={`M0 ${y} H228`} stroke="#4b5250" strokeWidth="2" opacity=".4"/>)}</g>
    <Palm x={90} y={748} s={1.13}/><Palm x={650} y={748} s={1.24}/><Palm x={566} y={641} s={.75}/>
    <path d="M0 744 L720 732 V850 H0Z" fill="#45473e"/><path d="M0 850 H720 V1280 H0Z" fill="url(#soil)"/><path d="M0 850 H720" stroke="#a18c58" strokeWidth="5"/>
    <ellipse cx="447" cy="827" rx="210" ry="72" fill="url(#pool)"/>
    <g opacity={reveal}><path d="M322 866 H540 V1035 H322Z" fill="#12212b" stroke="#817054" strokeWidth="6"/><path d="M335 1024 H527" stroke="#9b8757" strokeWidth="3"/><g transform={`translate(368 996)`}><g transform="rotate(-90)"><path d="M-25 18 H2 V103 H-25Z" fill="#33404b" stroke={ink} strokeWidth="3"/><path d="M-20 104 V137 M-9 104 V137" stroke="#252e31" strokeWidth="8"/><Face kind="fugitive" x={0} y={0} r={29} f={f}/></g></g><path d="M535 955 V840" stroke="#7c8b7b" strokeWidth="8"/></g>
    <path d="M318 850 H542" stroke="#111a23" strokeWidth="10"/>
    <g transform={`translate(${hinge.x} ${hinge.y}) rotate(${a*180/Math.PI})`} stroke={ink} strokeWidth="3"><rect x="-214" y="-10" width="214" height="10" fill="#8c7953"/>{[-180,-130,-80,-30].map(x=><path key={x} d={`M${x}-10 V0`} stroke="#4d4a3c"/>)}<ellipse cx="-150" cy="-8" rx="11" ry="5" fill="none" stroke="#b2a06b" strokeWidth="3"/></g>
    {soil>0&&<g opacity={soil} fill="#78694e">{Array.from({length:20},(_,i)=><ellipse key={i} cx={325+i*10} cy={843+i%3*2} rx="10" ry="4"/>)}</g>}
    <Soldier f={f} handOverride={handOverride}/>
    {dust>0&&dust<1&&<g fill="#aa956b">{Array.from({length:9},(_,i)=>{const a=(dust*4+i*.13)%1;return <ellipse key={i} cx={390+a*90} cy={840-Math.sin(a*Math.PI)*(15+i%3*8)} rx="3" ry="1.5" opacity={1-a}/>;})}</g>}
    <g fill="#a08c64" opacity=".18">{Array.from({length:21},(_,i)=><ellipse key={i} cx={(i*111)%720} cy={768+(i*17)%70} rx="5" ry="1.5"/>)}</g>
   </g>
   <rect y="1050" width="720" height="230" fill="#0c1421" opacity=".25"/>
  </svg>
  {showHud&&<Hud open={f>55}/>}
  {showCaption&&<Caption>{f<48?<><span style={{color:'#e4c465'}}>تحت‌تعقیب‌ترین</span> مرد دنیا</>:f<100?'در گودالی پنهان شده بود...':'فقط به‌اندازهٔ دراز کشیدن جا داشت.'}</Caption>}
 </AbsoluteFill>;
};
export const Ruler:React.FC<{x:number;y:number;scale?:number;gray?:boolean;f:number}>=({x,y,scale=1,gray=false,f})=><g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M-14 75 V139 M14 75 V139" stroke={gray?'#596369':'#26302e'} strokeWidth="11"/><ellipse cx="-18" cy="143" rx="15" ry="4" fill="#b1b2a5"/><ellipse cx="18" cy="143" rx="15" ry="4" fill="#b1b2a5"/><path d="M-32-7 H32 L35 80 H-35Z" fill={gray?'#717b7b':'#646f50'}/><path d="M-30 0 L-46 58 M30 0 L46 58" stroke={gray?'#687477':'#505c45'} strokeWidth="9"/><circle cx="-46" cy="61" r="7" fill={gray?'#a3aaa5':skin}/><circle cx="46" cy="61" r="7" fill={gray?'#a3aaa5':skin}/><path d="M-24 13 H-6 V32 H-24Z M6 13 H24 V32 H6Z" fill={gray?'#8b9290':'#83885d'}/><path d="M-31 65 H31" stroke="#333d32" strokeWidth="9"/><rect x="-5" y="60" width="10" height="10" fill="#c1ad5f"/><Face kind="ruler" x={0} y={-49} r={44} f={f}/></g>;
export const PalaceScene:React.FC<{showCaption?:boolean;showHud?:boolean;variant?:'wide'|'statue'|'portraits'}>=({showCaption=true,showHud=true,variant='wide'})=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'#18242c'}}>
  <svg viewBox="0 0 720 1280" width="100%" height="100%"><defs><linearGradient id="ps" x2="0" y2="1"><stop stopColor="#182b36"/><stop offset="1" stopColor="#596158"/></linearGradient><radialGradient id="sunlit"><stop stopColor="#dcc479" stopOpacity=".3"/><stop offset="1" stopColor="#dcc479" stopOpacity="0"/></radialGradient></defs><rect width="720" height="1280" fill="url(#ps)"/>
   <g transform={`translate(360 780) scale(${1.06-ease(f/151)*.04}) translate(-360 -780)`}>
    <path d="M0 876 H720 V1280 H0Z" fill="#67604b"/><path d="M86 869 V494 H634 V869" fill="#8a876d" stroke="#303936" strokeWidth="4"/><path d="M228 492 Q360 261 492 492Z" fill="#3c6b6d" stroke="#243e42" strokeWidth="4"/><path d="M75 484 H645 V509 H75Z" fill="#b1a77b"/>
    {[112,225,475,588].map(x=><g key={x} stroke="#545c4b" strokeWidth="3"><rect x={x} y="515" width="25" height="350" fill="#b4ad86"/><rect x={x-8} y="508" width="41" height="15" fill="#8d8e6e"/><rect x={x-8} y="853" width="41" height="17" fill="#8d8e6e"/></g>)}<path d="M315 870 V623 Q360 561 405 623 V870Z" fill="#34464a"/><path d="M63 873 H657 L688 906 H32Z" fill="#8d8567"/>
    {[165,550].map(x=><g key={x}><rect x={x-31} y="568" width="62" height="83" fill="#233c41" stroke="#b5a371" strokeWidth="5"/><g clipPath={`url(#portrait${x})`}><Ruler x={x} y={635} scale={.65} f={0}/></g><defs><clipPath id={`portrait${x}`}><rect x={x-27} y="572" width="54" height="75"/></clipPath></defs></g>)}
    <Palm x={38} y={910} s={1.05}/><Palm x={686} y={910} s={1.08}/><ellipse cx="360" cy="890" rx="180" ry="100" fill="url(#sunlit)"/>
    {variant==='wide'&&<g transform={`translate(360 780) rotate(${Math.sin(f*.04)*.35}) translate(-360 -780)`}><Ruler x={360} y={735} scale={1.13} f={f}/></g>}
    {variant==='wide'&&<g opacity={ease((f-85)/14)}><rect x="490" y="799" width="85" height="56" fill="#616c66" stroke="#303e3e" strokeWidth="3"/><Ruler x={532} y={700} scale={.67} gray f={0}/></g>}
    {variant==='statue'&&<g><defs><filter id="stone"><feColorMatrix type="matrix" values=".12 .25 .08 0 .22 .12 .25 .08 0 .24 .12 .25 .08 0 .24 0 0 0 1 0"/></filter></defs><rect x="285" y="850" width="170" height="85" fill="#626f6b" stroke="#263335" strokeWidth="4"/><g filter="url(#stone)"><Ruler x={370} y={659} scale={1.3} gray f={0}/></g></g>}
    {variant==='portraits'&&[50,270,490].map(x=><g key={x}><rect x={x} y="515" width="180" height="250" fill="#293e42" stroke="#b6a36c" strokeWidth="9"/><defs><clipPath id={`largeportrait${x}`}><rect x={x+6} y="521" width="168" height="238"/></clipPath></defs><g clipPath={`url(#largeportrait${x})`}><Ruler x={x+90} y={670} scale={1.35} f={0}/></g></g>)}
   </g>
   <rect y="1020" width="720" height="260" fill="#0d1822" opacity=".55"/>
  </svg>{showHud&&<Hud palace/>}{showCaption&&<Caption>{f<90?'صدام حسین ۲۴ سال بر عراق حکومت کرده بود.':'کاخ‌ها، مجسمه‌ها، تصویرش روی هر دیوار.'}</Caption>}
 </AbsoluteFill>;
};
export const SimpleOpening:React.FC=()=>{
 const f=useCurrentFrame();return <AbsoluteFill><Audio src={staticFile('audio/saddam-reference.m4a')}/><Sequence durationInFrames={172}><NightScene/></Sequence><Sequence from={172}><PalaceScene/></Sequence><AbsoluteFill style={{pointerEvents:'none',boxShadow:'inset 0 0 150px 20px rgba(0,0,0,.26)'}}/><AbsoluteFill style={{background:'#0c1320',opacity:interpolate(f,[0,6],[1,0],{extrapolateRight:'clamp'}),pointerEvents:'none'}}/></AbsoluteFill>;
};
