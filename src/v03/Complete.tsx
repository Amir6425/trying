import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FONT_NUM,FONT_TEXT} from '../fonts';
import {NightScene,PalaceScene,Face} from './SimpleOpening';
import {Person,Walker} from './People';
import {Farm,Cave,House,Lid,MapArt,Relatives,ink} from './Worlds';
import {scenes,SimpleScene} from './scenes';
import {Karaoke} from './Karaoke';
import {ease,joint} from './motion';
const p=(f:number,a:number,b:number)=>ease((f-a)/(b-a));
const Hud:React.FC<{title:string;sub:string;id:SimpleScene;t:number}>=({title,sub,id,t})=>{
 const chips=id==='palace'?['کاخ‌ها','مجسمه‌ها','عکس روی دیوار']:id==='family'?['بستگان','۴۰ نفر','پرس‌وجو']:id==='map'?['دجله','ولورین یک','ولورین دو']:id==='hook'||id==='hatch'?['مخفیگاه',t>(id==='hook'?1.83:36.3)?'دریچه: باز':'دریچه: بسته','تحت تعقیب']:['عراق','۲۰۰۳','سرگذشت صدام'];
 const active=id==='palace'?(t<8.42?0:t<9.36?1:2):-1;
 return <div dir="rtl" style={{position:'absolute',top:78,left:75,right:75,fontFamily:FONT_TEXT,color:'#e8e8dd'}}><div style={{fontSize:20,color:'#c49f76',marginBottom:12}}>● {sub}</div><div style={{fontFamily:FONT_NUM,fontSize:61,lineHeight:1.2}}>{title}</div><div style={{display:'flex',gap:12,marginTop:20,fontSize:17}}>{chips.map((s,i)=><span key={s} style={{padding:'4px 11px',border:`1px solid ${active===i?'#d4b14e':'#647469'}`,borderRadius:3,color:active===i?'#ffd43b':'#b8c5b7',background:'rgba(8,15,24,.5)'}}>{s}</span>)}</div></div>;
};
const Beam:React.FC<{x:number;y:number;f:number}>=({x,y,f})=><path d={`M${x} ${y} L${x+170+Math.sin(f*.04)*100} 920 L${x-120+Math.sin(f*.04)*100} 920Z`} fill="#dfd6a2" opacity=".1"/>;
const River:React.FC<{f:number}>=({f})=>{
 const x=220+f*1.1,y=850;
 const strokes=[0,20].map(offset=>{const a=((f+offset)%40)/40;return {x:x+75-150*a,y:y-12+Math.sin(a*Math.PI)*29};});
 return <>
  <defs><linearGradient id="riverSky" x2="0" y2="1"><stop stopColor="#555957"/><stop offset="1" stopColor="#a18a62"/></linearGradient><linearGradient id="riverWater" x2="0" y2="1"><stop stopColor="#345865"/><stop offset="1" stopColor="#142d42"/></linearGradient></defs><rect width="720" height="1280" fill="url(#riverSky)"/><circle cx="560" cy="470" r="47" fill="#d3b46d" opacity=".65"/>
  <g opacity=".65"><House x={0} y={620} s={.75}/><House x={465} y={610} s={.7}/></g><path d="M0 620 Q150 590 300 620 T720 610 V1280 H0Z" fill="url(#riverWater)"/>
  <path d={`M${x-165} ${y+12} Q${x-80} ${y-7} ${x-30} ${y+3} L${x-20} ${y+28} H${x-165}Z`} fill="#8c876a" stroke={ink} strokeWidth="3"/>
  {strokes.map((hand,i)=>{const sh={x:x-30,y:y+3},el=joint(sh,hand,73,73,i===0?1:-1);return <g key={i} opacity={i===0?1:.5}><path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${hand.x} ${hand.y}`} stroke="#aaa184" strokeWidth="10" fill="none"/><path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${hand.x} ${hand.y}`} stroke={ink} strokeWidth="3" fill="none"/><circle cx={hand.x} cy={hand.y} r="6" fill="#e2e2da" stroke={ink} strokeWidth="2"/></g>;})}
  <Face kind="ruler" x={x} y={y-42+Math.sin(f*.15)*1.5} r={34} f={f}/>
  <path d={`M0 ${y+14} Q180 ${y+10} ${x} ${y+19} T720 ${y+10} V1280 H0Z`} fill="#17394c" opacity=".67"/>
  {[0,1,2].map(i=><ellipse key={i} cx={x-40} cy={y+23+i*6} rx={76+i*19+Math.sin(f*.12+i)*6} ry={5+i*4} fill="none" stroke="#91acaa" opacity={.55-i*.12} strokeWidth="2"/>)}
  {Array.from({length:18},(_,i)=><path key={i} d={`M${((i*137-f*.4)%800+800)%800-40} ${680+(i*61)%540} q22 ${Math.sin(f*.07+i)*3} 45 0`} stroke="#839b96" opacity=".2" strokeWidth="1.5" fill="none"/>)}
 </>;
};
const StoryArt:React.FC<{id:SimpleScene;f:number;t:number;duration:number}>=({id,f,t,duration})=>{
 if(id==='family')return <Relatives f={f}/>;
 if(id==='map')return <><MapArt f={f}/><text x="360" y="380" fill="#d0c493" textAnchor="middle" style={{fontFamily:FONT_NUM,fontSize:23}}>نام‌ها از فیلم «طلوع سرخ»</text></>;
 if(['inside','vent','exit','hiding'].includes(id))return <><Cave f={f} cash={id==='inside'&&t>=39.5} gun={id==='inside'&&t>=38.68} air={id==='vent'} exit={id==='exit'} walker={id==='hiding'}/>{id==='inside'&&t>=39.5&&<text x="480" y="740" textAnchor="middle" fill="#d7c17f" fontSize="28" style={{fontFamily:FONT_NUM}}>۷۵۰٬۰۰۰ دلار</text>}</>;
 if(id==='river')return <River f={f}/>;
 if(id==='ending'&&f>duration*.53)return <MapArt f={f} ending/>;
 const night=['army','empty','surrender','news','ending'].includes(id);
 return <><Farm night={night} f={f} near={id==='search'||id==='empty'}/>
  {id==='invasion'&&<><g opacity={1-p(f,0,23)}><Person role="ruler" x={510} floor={850} s={1.3} f={f}/></g><Walker role="soldier" x={165} floor={860} s={1.3} f={f}/><Walker role="soldier" x={35} floor={850} s={1.1} f={f} phase={14}/></>}
  {id==='search'&&<><Walker role="soldier" x={200} floor={860} s={1.3} f={f}/><Walker role="soldier" x={450} floor={840} s={1.1} f={f} phase={15}/><Beam x={260+f*1.625} y={580} f={f}/></>}
  {id==='aide'&&<><Person role="soldier" x={210} floor={860} s={1.35} f={f}/><Person role="aide" x={490} floor={860} s={1.35} f={f} gesture={p(f,8,35)}/><g opacity={p(f,66,85)}><path d="M365 480 H545 V535 H485 L475 554 L460 535 H365Z" fill="#cfc7a7" stroke={ink} strokeWidth="3"/><text x="455" y="516" textAnchor="middle" fill="#223542" fontSize="25" style={{fontFamily:FONT_NUM}}>دو مزرعه...</text></g></>}
  {id==='army'&&<>{Array.from({length:18},(_,i)=><Person key={i} role="soldier" x={35+i%6*130} floor={650+Math.floor(i/6)*65} s={.33+Math.floor(i/6)*.07} f={f+i*7} walk speed={0}/>)}<Walker role="soldier" x={200} floor={870} s={1.25} f={f} speed={.8}/><Walker role="soldier" x={470} floor={870} s={1.25} f={f} speed={.8} phase={14}/><Beam x={270+f} y={590} f={f}/><Beam x={550+f} y={590} f={f+25}/></>}
  {id==='empty'&&<><Person role="soldier" x={340} floor={850} s={1.4} f={f}/><Beam x={340} y={540} f={f}/><text x="350" y="480" textAnchor="middle" fill="#d4ba71" fontSize="34" style={{fontFamily:FONT_NUM}}>{t<32.1?'ولورین یک: خالی':'ولورین دو: خالی'}</text></>}
  {id==='surrender'&&<><Lid open={1}/><path d="M315 852 H532 V950 H315Z" fill="#11232c" stroke="#827355" strokeWidth="5"/><Person role="soldier" x={200} floor={850} s={1.1} f={f}/><Person role="soldier" x={625} floor={850} s={1.1} f={f}/><defs><clipPath id="emerge"><rect x="250" y="200" width="300" height="652"/></clipPath></defs><g clipPath="url(#emerge)"><Person role="fugitive" x={415} floor={930+260*(1-p(f,0,18))} s={1.35} f={f} raise={p(f,4,23)}/></g></>}
  {id==='searched'&&<><Lid/><Walker role="soldier" x={180} floor={850} s={1.3} f={f}/><Walker role="soldier" x={40} floor={830} s={1.1} f={f} phase={15}/></>}
  {id==='news'&&<><g transform={`translate(360 800) scale(${1.35+p(f,0,80)*.08}) translate(-360 -800)`}><Person role="soldier" x={360} floor={940} s={1.7} f={f}/></g><g opacity={p(f,70,88)}><rect x="170" y="470" width="380" height="105" rx="8" fill="#cbbb7b"/><text x="360" y="541" textAnchor="middle" fill="#20343e" fontSize="55" style={{fontFamily:FONT_NUM}}>«گرفتیمش»</text></g></>}
  {id==='ending'&&<><Lid open={1}/><path d="M315 852 H532 V945 H315Z" fill="#11232c" stroke="#827355" strokeWidth="5"/><Person role="soldier" x={205} floor={850} s={1.1} f={f}/><Person role="soldier" x={615} floor={850} s={1.1} f={f}/><defs><clipPath id="finalcapture"><rect x="270" y="200" width="300" height="652"/></clipPath></defs><g clipPath="url(#finalcapture)"><Person role="fugitive" x={415} floor={930} s={1.35} f={f} raise={1}/></g></>}
 </>;
};
const Shot:React.FC<{item:typeof scenes[number]}>=({item})=>{
 const f=useCurrentFrame(),t=(Math.round(item.start*30)+f)/30,duration=Math.round(item.end*30)-Math.round(item.start*30);
 let body:React.ReactNode;
 if(item.id==='hook')body=<NightScene showCaption={false} showHud={false}/>;
 else if(item.id==='hatch'){
  const brush=Math.max(0,Math.min(1,(t-35.3)/.8));
  const lift=t<36.1?0:24+(t-36.1)*54/1.3;
  body=<NightScene showCaption={false} showHud={false} frameOverride={Math.min(90,lift)} soil={1-brush} dust={brush} handOverride={t<36.1?{x:380+20*Math.sin(brush*Math.PI*4),y:842+2*Math.sin(brush*Math.PI*4)}:undefined}/>;
 }
 else if(item.id==='palace')body=<PalaceScene showCaption={false} showHud={false} variant={t<8.42?'wide':t<9.36?'statue':'portraits'}/>;
 else body=<svg viewBox="0 0 720 1280" width="100%" height="100%"><StoryArt id={item.id} f={f} t={t} duration={duration}/><rect y="1000" width="720" height="280" fill="#0c1421" opacity=".32"/></svg>;
 return <AbsoluteFill style={{background:'#101727'}}>{body}<Hud title={item.title} sub={item.sub} id={item.id} t={t}/></AbsoluteFill>;
};
export const SimpleComplete:React.FC=()=> <AbsoluteFill style={{background:'#101727'}}><Audio src={staticFile('audio/saddam-reference.m4a')}/>{scenes.map(item=><Sequence key={item.id} from={Math.round(item.start*30)} durationInFrames={Math.round(item.end*30)-Math.round(item.start*30)}><Shot item={item}/></Sequence>)}<AbsoluteFill style={{pointerEvents:'none',background:'linear-gradient(180deg,transparent 65%,rgba(5,12,20,.1) 76%,rgba(5,12,20,.45))',boxShadow:'inset 0 0 150px 20px rgba(0,0,0,.2)'}}/><Karaoke/></AbsoluteFill>;
