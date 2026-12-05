import React from 'react';
import {AbsoluteFill,Audio,Img,Sequence,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {FONT_NUM,FONT_TEXT} from '../fonts';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const asset=(name:string)=>staticFile(`v02/${name}.png`);
const ease=(t:number)=>t*t*(3-2*t);

export const Grain:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{pointerEvents:'none',opacity:.1,mixBlendMode:'soft-light',backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=%270 0 180 180%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.85%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 opacity=%27.5%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")',backgroundPosition:`${f%4*7}px ${f%3*13}px`}}/>;
};
export const Dust:React.FC<{warm?:boolean;strong?:boolean}>=({warm=false,strong=false})=>{
 const f=useCurrentFrame();
 return <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}}>{Array.from({length:strong?65:32},(_,i)=>{
  const x=(random(`dx${i}`)*1250+f*(.3+random(`vx${i}`)*.7))%1250-80;
  const y=(random(`dy${i}`)*2000-f*(.2+random(`vy${i}`)*.45)+2000)%2000;
  return <circle key={i} cx={x} cy={y} r={1+random(`dr${i}`)*2.5} fill={warm?'#f6d69d':'#d0e7e5'} opacity={.12+random(`do${i}`)*.3}/>;
 })}</svg>;
};
export const Caption:React.FC<{children:React.ReactNode;accent?:boolean}>=({children,accent=false})=>{
 const f=useCurrentFrame();
 const enter=interpolate(f,[0,6],[0,1],clamp);
 return <div style={{position:'absolute',top:1390,left:86,right:86,textAlign:'center',direction:'rtl',fontFamily:FONT_TEXT,fontSize:51,lineHeight:1.55,color:accent?'#f3ca79':'#fff4dc',textShadow:'0 3px 4px #07151b,0 0 24px #07151b',opacity:enter,transform:`translateY(${(1-enter)*12}px)`}}>{children}</div>;
};
export const Grade:React.FC<{warm?:boolean}>=({warm=false})=><><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(6,18,26,.36),transparent 25%,transparent 62%,rgba(5,15,20,.62) 84%,rgba(5,15,20,.95))'}}/><AbsoluteFill style={{boxShadow:`inset 0 0 220px 65px ${warm?'rgba(42,25,11,.3)':'rgba(0,12,22,.55)'}`}}/></>;
export const Light:React.FC<{close?:boolean}>=({close=false})=>{
 const f=useCurrentFrame();
 const angle=interpolate(f,[0,close?48:60],[close?-9:-31,close?8:-6],clamp)+Math.sin(f*.07)*1.5;
 return <div style={{position:'absolute',width:1800,height:1900,left:-690,top:-530,transformOrigin:'50% 0',transform:`rotate(${angle}deg)`,background:'conic-gradient(from 157deg at 50% 0%, transparent 0deg,rgba(242,229,182,.00) 4deg,rgba(242,229,182,.15) 16deg,rgba(253,242,202,.29) 23deg,rgba(242,229,182,.09) 32deg,transparent 42deg)',mixBlendMode:'screen',filter:'blur(8px)'}}/>;
};
/** Head and torso are composited separately from the same alpha illustration. */
export const Puppet:React.FC<{kind:'ruler'|'fugitive';height:number;left:number;top:number;lying?:boolean;frame:number}>=({kind,height,left,top,lying=false,frame})=>{
 const h=height,w=height*2/3;
 const headEnd=kind==='ruler'?28:38;
 const nod=Math.sin(frame*.042)*1.35+(kind==='ruler'?interpolate(frame,[0,30,80],[2,-1,0],clamp):0);
 const breath=1+Math.sin(frame*.07)*.004;
 const shared:React.CSSProperties={position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'};
 return <div style={{position:'absolute',left,top,width:w,height:h,transform:`rotate(${lying?-90:0}deg) scale(${breath})`,transformOrigin:'50% 50%',filter:'drop-shadow(0 10px 12px rgba(0,0,0,.25))'}}>
  <Img src={asset(kind)} style={{...shared,clipPath:`inset(${headEnd-2}% 0 0 0)`}}/>
  <Img src={asset(kind)} style={{...shared,clipPath:`inset(0 0 ${100-headEnd}% 0)`,transform:`rotate(${nod}deg)`,transformOrigin:`50% ${headEnd-1}%`}}/>
 </div>;
};
export const Night:React.FC<{close?:boolean}>=({close=false})=>{
 const f=useCurrentFrame();
 const p=ease(interpolate(f,[0,close?48:48],[0,1],clamp));
 const zoom=close?1.38+p*.17:1.02+p*.09;
 return <AbsoluteFill style={{background:'#071c25'}}>
  <Img src={asset('night')} style={{width:'100%',height:'100%',objectFit:'cover',transformOrigin:'52% 61%',transform:`scale(${zoom}) translate(${close?-p*13:12-p*20}px,${close?p*8:-p*10}px)`}}/>
  <Light close={close}/><Dust strong/><Grade/>
  {!close&&<div style={{position:'absolute',left:85,top:140,color:'#f4d18c',fontFamily:FONT_NUM,fontSize:30,display:'flex',gap:18,alignItems:'center'}}><span style={{width:38,height:2,background:'#d9af6c'}}/>عراق، ۲۰۰۳</div>}
  {close?<Caption>در گودالی پنهان شده بود...</Caption>:<Caption><span style={{color:'#f1ca7e'}}>تحت‌تعقیب‌ترین</span> مرد دنیا</Caption>}
 </AbsoluteFill>;
};
export const Underground:React.FC<{showCaption?:boolean}>=({showCaption=true})=>{
 const f=useCurrentFrame();
 const p=interpolate(f,[0,76],[0,1],clamp);
 const breathe=1+Math.sin(f*.09)*.006;
 const nod=Math.sin(f*.055)*.55;
 const shared:React.CSSProperties={position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'};
 return <AbsoluteFill style={{background:'#17282b'}}>
  <div style={{position:'absolute',inset:0,transformOrigin:'35% 61%',transform:`scale(${1.01+p*.065}) translateY(${-p*6}px)`}}>
   <Img src={asset('cutaway')} style={{width:'100%',height:'100%',objectFit:'fill'}}/>
   <div style={{position:'absolute',left:98,top:1310,width:900,height:90,background:'radial-gradient(ellipse,rgba(0,12,16,.65),transparent 68%)'}}/>
   <div style={{position:'absolute',left:65,top:955,width:960,height:479,transform:`scaleY(${breathe})`,transformOrigin:'50% 86%',filter:'drop-shadow(0 10px 7px rgba(0,8,12,.5))'}}>
    <Img src={asset('fugitive-lying')} style={{...shared,clipPath:'inset(0 0 0 26%)'}}/>
    <Img src={asset('fugitive-lying')} style={{...shared,clipPath:'inset(0 72% 0 0)',transform:`rotate(${nod}deg)`,transformOrigin:'27% 62%'}}/>
   </div>
   <div style={{position:'absolute',left:390,top:655,width:280,height:700,background:'linear-gradient(180deg,rgba(255,195,102,.14),rgba(211,219,168,.03),transparent)',clipPath:'polygon(28% 0,65% 0,100% 100%,0 100%)',mixBlendMode:'screen'}}/>
  </div>
  <Dust strong/><Grade/>
  {showCaption&&<Caption>فقط به‌اندازهٔ دراز کشیدن جا داشت.</Caption>}
 </AbsoluteFill>;
};
export const Palace:React.FC=()=>{
 const f=useCurrentFrame();
 const p=interpolate(f,[0,151],[0,1],clamp);
 const enter=interpolate(f,[0,18],[0,1],clamp);
 return <AbsoluteFill style={{background:'#a88451'}}>
  <Img src={asset('palace')} style={{width:'100%',height:'100%',objectFit:'cover',transformOrigin:'50% 58%',transform:`scale(${1.13-p*.055}) translateX(${-12+p*24}px)`}}/>
  <div style={{position:'absolute',left:130,top:1253,width:820,height:95,background:'radial-gradient(ellipse,rgba(34,24,17,.6),transparent 68%)',transform:`scaleX(${.9+p*.06})`}}/>
  <div style={{position:'absolute',inset:0,transform:`translateY(${(1-enter)*20}px) scale(${1.02-p*.02})`,transformOrigin:'50% 69%'}}><Puppet kind="ruler" height={1300} left={107} top={136} frame={f}/></div>
  <div style={{position:'absolute',inset:0,background:'linear-gradient(120deg,rgba(255,215,146,.18),transparent 42%,rgba(31,59,61,.05))',mixBlendMode:'screen'}}/>
  <Dust warm/><Grade warm/>
  <div style={{position:'absolute',right:85,top:145,color:'#fff0c7',fontFamily:FONT_NUM,fontSize:34,direction:'rtl',textShadow:'0 2px 15px #523b28'}}>صدام حسین</div>
  <div style={{position:'absolute',left:90,top:250,color:'#fff2d5',fontFamily:FONT_NUM,textShadow:'0 4px 14px #5f4933',opacity:interpolate(f,[10,26],[0,1],clamp),transform:`translateY(${interpolate(f,[10,26],[15,0],clamp)}px)`}}><div style={{fontSize:143,lineHeight:1}}>۲۴</div><div style={{fontSize:32,marginTop:8}}>سال حکومت</div></div>
  <Sequence from={0} durationInFrames={90}><Caption>۲۴ سال بر عراق حکومت کرده بود.</Caption></Sequence>
  <Sequence from={90}><Caption>کاخ‌ها، مجسمه‌ها، تصویرش روی هر دیوار.</Caption></Sequence>
  <AbsoluteFill style={{background:'#e7cb99',opacity:interpolate(f,[0,4,10],[.8,.12,0],clamp),mixBlendMode:'screen'}}/>
 </AbsoluteFill>;
};
export const PremiumOpening:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'#0c232a'}}>
  <Audio src={staticFile('audio/saddam-reference.m4a')}/>
  <Sequence from={0} durationInFrames={48}><Night/></Sequence>
  <Sequence from={48} durationInFrames={48}><Night close/></Sequence>
  <Sequence from={96} durationInFrames={76}><Underground/></Sequence>
  <Sequence from={172} durationInFrames={151}><Palace/></Sequence>
  <Grain/>
  <AbsoluteFill style={{opacity:interpolate(f,[0,9],[1,0],clamp),background:'#06141a',pointerEvents:'none'}}/>
 </AbsoluteFill>;
};
