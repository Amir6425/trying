import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';
import {FONT_TEXT,FONT_NUM} from '../fonts';
import {Character,castNames,Cast} from './Characters';
import {Landscape,Palm,House,Hatch,Cash} from './World';
import {timeline,Scene} from './timeline';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const Text:React.FC<{x:number;y:number;children:React.ReactNode;size?:number;fill?:string;anchor?:'middle'|'start'|'end'}>=({x,y,children,size=26,fill='#f2e7cb',anchor='middle'})=><text x={x} y={y} fill={fill} textAnchor={anchor} stroke="none" fontFamily={FONT_NUM} fontSize={size} direction="rtl">{children}</text>;
const Beam:React.FC<{x:number;y:number;frame:number}>=({x,y,frame})=><g transform={`translate(${x} ${y}) rotate(${Math.sin(frame*.035)*12})`}><path d="M0 0 L-105 360 L115 360Z" fill="#f1d392" opacity=".1"/><path d="M0 0 L-65 330 L75 330Z" fill="#f6e2ab" opacity=".12"/></g>;
const Badge:React.FC<{x:number;y:number;text:string}>=({x,y,text})=><g transform={`translate(${x} ${y})`}><rect x="-89" y="-30" width="178" height="46" rx="8" fill="#263a43"/><Text x={0} y={2} size={23}>{text}</Text></g>;
const SceneArt:React.FC<{scene:Scene;f:number;duration:number}> = ({scene,f,duration})=>{
 const p=interpolate(f,[0,duration],[0,1],clamp);
 const night=['hook','army','empty','hatch','inside','surrender','vent','exit','news','ending'].includes(scene);
 const ch=(kind:Cast,x:number,y:number,scale=1,extra:Partial<React.ComponentProps<typeof Character>>={})=><Character kind={kind} x={x} y={y} scale={scale} frame={f} {...extra}/>;
 if(scene==='map')return <>
  <rect width="720" height="1280" fill="#d5c69f"/>
  <path d="M530-60 Q275 280 450 520 T355 1020 T400 1340" stroke="#8b9b8a" strokeWidth="115" fill="none"/>
  <path d="M530-60 Q275 280 450 520 T355 1020 T400 1340" stroke="#6e9aab" strokeWidth="82" fill="none"/>
  <g stroke="#ece0b9" strokeWidth="2" opacity=".3">{[250,490,730].map(y=><path key={y} d={`M360 ${y} q80 20 130 0`}/>)}</g>
  {[{x:105,y:590},{x:493,y:815}].map(({x,y},i)=><g key={x}><rect x={x-35} y={y-80} width="195" height="165" rx="7" fill="#acb17c" stroke="#71774e" strokeWidth="3"/><House x={x} y={y} s={.53}/><Palm x={x+130} y={y+40} s={.45}/><Badge x={x+60} y={y+120} text={i===0?'ولورین یک':'ولورین دو'}/><circle cx={x+55} cy={y-20} r={25+Math.sin(f*.08)*6} fill="none" stroke="#b45b43" strokeWidth="3"/></g>)}
  <path d="M234 633 Q375 630 520 788" fill="none" stroke="#a65e43" strokeWidth="4" strokeDasharray="8 10" strokeDashoffset={-f*.7}/><Text x={465} y={400} size={28} fill="#2c5265">رود دجله</Text>
 </>;
 if(['inside','vent','exit','hiding'].includes(scene))return <>
  <Landscape frame={f} night={night}/>
  <g transform="translate(0 -110)">
  <path d="M0 730 H720 V1280 H0Z" fill="#9c8159"/><path d="M0 730 H720" stroke="#d5c296" strokeWidth="12"/>
  {Array.from({length:50},(_,i)=><circle key={i} cx={(i*127+13)%720} cy={760+(i*61)%500} r={i%3+1} fill="#6e5b42" opacity=".3"/>)}
  <path d="M198 750 H518 V1055 H198Z" fill="#3b3d39" stroke="#67553c" strokeWidth="9"/>
  <path d="M245 750 V672 H356 V735" fill="none" stroke="#302f2b" strokeWidth="10"/><path d="M245 750 V672 H356 V735" fill="none" stroke="#b39e72" strokeWidth="5"/>
  <g transform="translate(363 911) rotate(-90)">{ch('fugitive',0,0,.65)}</g>
  <Cash x={222} y={968}/><path d="M440 1004 h39 v-10 h-24 v-10 h-15Z" fill="#2c2c2b"/>
  <Hatch x={358} y={731} open={scene==='exit'}/>
  {(scene==='inside'||scene==='hiding')&&<><Text x={359} y={574} size={45}>۷۵۰٬۰۰۰ دلار</Text><Text x={359} y={614} size={24}>پول نقد در مخفیگاه</Text></>}
  {scene==='vent'&&<><path d="M220 870 V617 Q220 592 250 592 H300" fill="none" stroke="#354d55" strokeWidth="32"/><path d="M220 870 V617 Q220 592 250 592 H300" fill="none" stroke="#88a3a0" strokeWidth="20"/>{[0,1,2].map(i=><path key={i} d={`M205 ${765-((f*1.6+i*75)%170)} l15-18 l15 18`} stroke="#cde7de" strokeWidth="3" fill="none"/>)}<Text x={383} y={509} size={29}>هوا می‌رسید...</Text></>}
  {scene==='exit'&&<><path d="M357 803 V646" stroke="#d5b65e" strokeWidth="5" strokeDasharray="9 9" strokeDashoffset={f}/><path d="M341 667 L357 645 L373 667" fill="none" stroke="#d5b65e" strokeWidth="5"/>{ch('soldier',570,734,.8)}<Text x={331} y={533} size={34}>اما خروج؟ فقط یکی.</Text></>}
  {scene==='hiding'&&<><path d="M178 688 H530" stroke="#e1ce86" strokeWidth="3" strokeDasharray="8 9"/>{ch('soldier',100+p*520,726,.65,{walk:true})}</>}
  </g>
 </>;
 if(scene==='river')return <>
  <rect width="720" height="1280" fill="#e2b084"/><circle cx="470" cy="314" r="105" fill="#f1d19a"/>
  <path d="M0 640 Q180 600 360 640 T720 615 V1280 H0Z" fill="#608899"/><path d="M0 600 Q140 580 280 600 L180 810 L0 980Z" fill="#b99c6b"/><path d="M720 585 Q600 570 530 620 L610 740 L720 780Z" fill="#b99c6b"/>
  {[60,170,560,680].map((x,i)=><Palm key={x} x={x} y={625+i%2*30} s={.62}/>)}
  {Array.from({length:16},(_,i)=><path key={i} d={`M${(i*137+f*.8)%820-70} ${760+(i*83)%450} q28 10 54 0`} fill="none" stroke="#c7d7cf" opacity=".35" strokeWidth="2"/>)}
  <g transform={`translate(${180+p*390} ${815-Math.sin(f*.1)*5})`}>
   <g clipPath="url(#swimClip)">{ch('young',0,115,.83,{handsUp:true})}</g><ellipse cy="3" rx="65" ry="8" fill="#608899"/><path d="M-55 2 Q-15 13 14 2 T65 2" fill="none" stroke="#d0dfd2" strokeWidth="3"/>
  </g><defs><clipPath id="swimClip"><rect x="-100" y="-160" width="200" height="160"/></clipPath></defs>
  <Text x={356} y={429} size={69}>۱۹۵۹</Text>
 </>;
 return <>
  <Landscape frame={f} night={night} palace={scene==='palace'}/>
  {scene==='hook'&&<><Hatch x={360} y={820} open/>{ch('soldier',125,864,.75)}<Beam x={125} y={864-180} frame={f}/><g clipPath="url(#holeClip)">{ch('fugitive',359,1000,1.05)}</g><defs><clipPath id="holeClip"><path d="M279 718 L409 700 L465 845 L296 871Z"/></clipPath></defs><Text x={361} y={402} size={72}>۲۰۰۳</Text></>}
  {scene==='palace'&&<><g opacity=".65">{ch('ruler',153,713,.39)}{ch('ruler',557,713,.39)}</g>{ch('ruler',360,909,1.35)}<g><rect x="285" y="490" width="150" height="51" rx="7" fill="#404c3b"/><Text x={360} y={526} size={29}>۲۴ سال</Text></g></>}
  {scene==='invasion'&&<><g opacity={interpolate(f,[0,30],[1,0],clamp)}>{ch('ruler',416,862,1.02)}</g>{[0,1,2].map(i=><React.Fragment key={i}>{ch(i%2?'soldier2':'soldier',-100+i*140+p*460,920-i%2*40,.94,{walk:true})}</React.Fragment>)}<g opacity={p*.14}><rect width="720" height="1280" fill="#372f27"/></g></>}
  {scene==='search'&&<>{ch('soldier',160+p*190,897,1.05,{walk:true})}{ch('soldier2',420+p*90,880,.97,{walk:true})}<g transform={`translate(510 505) rotate(${Math.sin(f*.05)*5})`}><circle r="52" fill="#e6d6ad" stroke="#514f40" strokeWidth="3"/><Text x={0} y={12} size={38} fill="#6f6652">؟</Text></g></>}
  {scene==='family'&&<>{ch('woman',154,884,1.03)}{ch('relative',350,886,1.07)}{ch('soldier',581,907,1.05,{talk:true})}<Text x={320} y={496} size={62}>۴۰</Text><Text x={320} y={537} size={26}>نفر از بستگان</Text></>}
  {scene==='aide'&&<>{ch('soldier',178,900,1.12)}{ch('aide',483,905,1.17,{talk:true})}<g transform={`translate(389 ${520-Math.sin(f*.05)*3})`}><path d="M-80-48 H80 Q96-48 96-32 V29 Q96 43 80 43 H-5 L-45 72 L-36 43 H-80 Q-96 43-96 29 V-32 Q-96-48-80-48Z" fill="#efe2bf" stroke="#514a3c" strokeWidth="3"/><Text x={0} y={6} size={28} fill="#594f3d">دو مزرعه...</Text></g></>}
  {scene==='army'&&<>{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><React.Fragment key={i}>{ch(i%2?'soldier':'soldier2',70+i%4*182+(p-.5)*35,700+Math.floor(i/4)*112,.55+Math.floor(i/4)*.16,{walk:true})}</React.Fragment>)}<Text x={360} y={365} size={76}>۶۰۰</Text><Text x={360} y={405} size={28}>سرباز در تاریکی</Text></>}
  {scene==='empty'&&<><House x={92} y={766} s={1.1}/><House x={430} y={766} s={1.1}/><Badge x={202} y={820} text="ولورین یک"/><Badge x={540} y={820} text="ولورین دو"/><Text x={202} y={599} size={61} fill="#e1bb7c">خالی</Text>{p>.45&&<Text x={540} y={599} size={61} fill="#e1bb7c">خالی</Text>}{ch('soldier',360,934,.9)}</>}
  {scene==='hatch'&&<><Hatch x={369} y={875} open={p>.6}/>{ch('soldier',153,904,1.06,{handsUp:p>.7})}{ch('soldier2',588,895,.96)}<Beam x={153} y={650} frame={f}/><g opacity={1-p}>{[0,1,2,3,4,5].map(i=><ellipse key={i} cx={280+i*29+p*100} cy={842+Math.sin(i)*10-p*25} rx="27" ry="10" fill="#a99876"/>)}</g></>}
  {scene==='surrender'&&<><Hatch x={360} y={883} open/>{ch('soldier',112,907,1.07)}{ch('soldier2',616,907,1.07)}{ch('fugitive',360,920,1.15,{handsUp:true,talk:true})}<Badge x={360} y={499} text="آمادهٔ مذاکره‌ام"/></>}
  {scene==='searched'&&<><Hatch x={361} y={866}/>{ch('soldier',105+p*175,918,1.02,{walk:true})}{ch('soldier2',381+p*170,898,.98,{walk:true})}<path d="M300 875 L326 905 L388 833" fill="none" stroke="#abbb8a" strokeWidth="7" opacity=".7"/></>}
  {scene==='news'&&<>{ch('soldier',360,922,1.32,{talk:true})}<g transform={`translate(361 ${468+spring({frame:f,fps:30,config:{damping:15}})*20})`}><rect x="-231" y="-70" width="462" height="111" rx="15" fill="#e4c078"/><Text x={0} y={6} fill="#293b43" size={65}>«گرفتیمش.»</Text></g></>}
  {scene==='ending'&&<><path d="M0 687 Q260 656 431 737 T720 698" fill="none" stroke="#6e9fa8" strokeWidth="49"/><Hatch x={414} y={869} open/>{ch('soldier',265,879,.75)}{ch('soldier2',565,872,.75)}{ch('fugitive',413,904,.8,{handsUp:true})}<path d="M150 694 Q190 795 393 828" fill="none" stroke="#e8cb89" strokeWidth="3" strokeDasharray="7 7"/><circle cx="150" cy="694" r="9" fill="#e8cb89"/><Text x={331} y={495} size={58}>۴۴ سال بعد</Text><Text x={331} y={543} size={27}>فقط چندصد متر فاصله</Text></>}
 </>;
};
const Shot:React.FC<{item:typeof timeline[number];index:number}>=({item,index})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const duration=Math.round((item.end-item.start)*fps);
 const zoom=interpolate(f,[0,duration],[1,1.035],clamp);
 const chunks:string[]=[];
 for(const word of item.caption.split(' ')){
  const last=chunks.length-1;
  if(last<0 || (chunks[last]+' '+word).length>65) chunks.push(word);
  else chunks[last]+=' '+word;
 }
 for(let i=0;i<chunks.length-1;i++){
  if(chunks[i].endsWith(' و')){chunks[i]=chunks[i].slice(0,-2);chunks[i+1]='و '+chunks[i+1];}
 }
 const caption=chunks[Math.min(chunks.length-1,Math.floor(f/duration*chunks.length))];
 const enter=interpolate(f,[0,7],[0,1],clamp);
 return <AbsoluteFill style={{background:'#253642'}}>
  <svg viewBox="0 0 720 1280" width="100%" height="100%" style={{fontFamily:FONT_TEXT}}>
   <g transform={`translate(360 640) scale(${zoom}) translate(-360 -640)`}><SceneArt scene={item.scene} f={f} duration={duration}/></g>
   <defs><linearGradient id={`shade${index}`} x2="0" y2="1"><stop offset="0" stopColor="#192d38" stopOpacity="0"/><stop offset=".5" stopColor="#192d38" stopOpacity=".88"/><stop offset="1" stopColor="#192d38" stopOpacity="1"/></linearGradient></defs>
   <rect y="890" width="720" height="390" fill={`url(#shade${index})`}/>
   <g opacity=".85"><path d="M55 114 H85" stroke="#e0ba75" strokeWidth="3"/><Text x={665} y={122} anchor="start" size={21}>{item.label}</Text></g>
   <rect x="56" y="1183" width="608" height="3" rx="2" fill="#d0c3a3" opacity=".15"/><rect x="56" y="1183" width={608*(item.start+f/fps)/70} height="3" rx="2" fill="#d0b77e" opacity=".75"/>
  </svg>
  <div style={{position:'absolute',top:'72%',left:'8%',right:'8%',direction:'rtl',textAlign:'center',fontFamily:FONT_TEXT,fontSize:40,lineHeight:1.65,color:'#fff6df',textShadow:'0 2px 6px #15212c',opacity:enter,transform:`translateY(${(1-enter)*10}px)`}}>{caption}</div>
 </AbsoluteFill>;
};
export const SaddamRecreation:React.FC=()=> <AbsoluteFill><Audio src={staticFile("audio/saddam-reference.m4a")} />{timeline.map((item,index)=><Sequence key={item.scene} from={Math.round(item.start*30)} durationInFrames={Math.round(item.end*30)-Math.round(item.start*30)}><Shot item={item} index={index}/></Sequence>)}</AbsoluteFill>;
export const CharacterSheet:React.FC=()=>{
 const cast=Object.keys(castNames) as Cast[];
 return <AbsoluteFill style={{background:'#f1e7d2'}}><svg viewBox="0 0 1440 1080" width="100%" height="100%"><Text x={720} y={72} size={40} fill="#354352">شخصیت‌های داستان</Text>{cast.map((kind,i)=><g key={kind}><Character kind={kind} x={180+i%4*360} y={465+Math.floor(i/4)*460} scale={1.25} frame={0}/><Text x={180+i%4*360} y={519+Math.floor(i/4)*460} size={25} fill="#354352">{castNames[kind]}</Text></g>)}</svg></AbsoluteFill>;
};
