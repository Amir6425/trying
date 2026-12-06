import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FONT_NUM} from '../fonts';
import cues from '../v03/karaoke.json';
import {Actor,Head,elbow,ink,smooth,clamp} from './Actor';
import {Defs,Field,Beam,Torch,Room,Truck,Palace,MapPaper,Label,House} from './World';
import {Hatch,Underground,Evidence,Capture} from './Discovery';
export const shots=[
 {id:'field',a:0,b:1.75,place:'العوجة · عراق',clock:'۲۰۰۳',status:'جست‌وجو'},
 {id:'hooklid',a:1.75,b:3.72,place:'یک مزرعه',clock:'۲۰۰۳',status:'کشف دریچه'},
 {id:'hookface',a:3.72,b:5.42,place:'زیرِ زمین',clock:'۲۰۰۳',status:'یک نفر اینجاست'},
 {id:'palace',a:5.42,b:8.42,place:'بغداد',clock:'۲۴ سال',status:'حکومت'},
 {id:'statue',a:8.42,b:9.36,place:'بغداد',clock:'۲۴ سال',status:'مجسمه‌ها'},
 {id:'portraits',a:9.36,b:11.1,place:'بغداد',clock:'۲۴ سال',status:'عکس‌ها روی دیوار'},
 {id:'invasion',a:11.1,b:12.92,place:'عراق',clock:'۲۰۰۳',status:'ناپدید شد'},
 {id:'door',a:12.92,b:15.15,place:'مزرعه‌ها',clock:'۸ ماه',status:'خانه به خانه'},
 {id:'emptyroom',a:15.15,b:16.84,place:'داخل خانه',clock:'۸ ماه',status:'هیچ خبری نیست'},
 {id:'family',a:16.84,b:19.64,place:'بستگان صدام',clock:'۴۰ نفر',status:'پرس‌وجو'},
 {id:'interview',a:19.64,b:22.1,place:'بازجویی',clock:'یک سرنخ',status:'دستیار نزدیک'},
 {id:'pointmap',a:22.1,b:24.12,place:'روی نقشه',clock:'دو مزرعه',status:'سرنخ مشخص شد'},
 {id:'map',a:24.12,b:26.26,place:'کنار دجله',clock:'دو هدف',status:'ولورین یک و دو'},
 {id:'operation',a:26.26,b:28.7,place:'نام عملیات',clock:'طلوع سرخ',status:'برگرفته از نام فیلم'},
 {id:'convoy',a:28.7,b:30.98,place:'بعد از تاریکی',clock:'۶۰۰ سرباز',status:'حرکت به سمت مزرعه‌ها'},
 {id:'farm1',a:30.98,b:32.1,place:'ولورین یک',clock:'خالی',status:'جست‌وجو تمام شد'},
 {id:'farm2',a:32.1,b:33.72,place:'ولورین دو',clock:'خالی',status:'صدام اینجا نیست'},
 {id:'brush',a:33.72,b:36.1,place:'بین دو مزرعه',clock:'یک دریچه',status:'کنار زدن خاک'},
 {id:'lift',a:36.1,b:37.58,place:'زیر خاک',clock:'راه مخفی',status:'باز کردن دریچه'},
 {id:'inside',a:37.58,b:38.68,place:'داخل مخفیگاه',clock:'یک مرد',status:'با ریش بلند'},
 {id:'pistol',a:38.68,b:39.5,place:'داخل مخفیگاه',clock:'یک کلت',status:'کنار مرد'},
 {id:'cash',a:39.5,b:42.08,place:'داخل مخفیگاه',clock:'پول نقد',status:'۷۵۰ هزار دلار'},
 {id:'capture',a:42.08,b:45.16,place:'بالای دریچه',clock:'تسلیم',status:'آمادهٔ مذاکره'},
 {id:'air',a:45.16,b:47.08,place:'ساختار مخفیگاه',clock:'تهویه',status:'لولهٔ هوای تازه'},
 {id:'exit',a:47.08,b:49.28,place:'ساختار مخفیگاه',clock:'یک خروجی',status:'فقط همان دریچه'},
 {id:'hiding',a:49.28,b:53.58,place:'زیر پای جست‌وجوگرها',clock:'پنهان شدن',status:'جایی که قبلاً گشته‌اند'},
 {id:'searched',a:53.58,b:55.9,place:'همان محدوده',clock:'قبلاً گشته‌اند',status:'سربازها از اینجا رد شده بودند'},
 {id:'news',a:55.9,b:59.86,place:'خبر جهانی',clock:'گرفتیمش',status:'پایان هشت ماه جست‌وجو'},
 {id:'river',a:59.86,b:64.64,place:'رود دجله',clock:'۱۹۵۹',status:'فرار پس از سوءقصد ناموفق'},
 {id:'lastcapture',a:64.64,b:67.08,place:'۴۴ سال بعد',clock:'همان نزدیکی',status:'این بار دستگیر شد'},
 {id:'lastmap',a:67.08,b:70,place:'کنار همان رود',clock:'چندصد متر',status:'فاصلهٔ فرار و دستگیری'},
] as const;
export const RELATIVES=40;
type Id=typeof shots[number]['id'];
const Camera:React.FC<{x:number;y:number;z:number;children:React.ReactNode}>=({x,y,z,children})=><g transform={`translate(360 690) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
const Family:React.FC<{f:number}>=({f})=>{
 const z=1+smooth((f-24)/42)*2.3,target=360+smooth((f-24)/42)*130;
 return <><Field f={f}/><g transform={`translate(360 835) scale(${z}) translate(${-target} -835)`}>{Array.from({length:RELATIVES},(_,i)=><Actor key={i} x={24+i*17.2} y={835} s={.22} f={f+i*8} kind="civilian" front variant={i}/>)}</g><Label x={360} y={558} size={34} color="#dfd6b0">۴۰ نفر از بستگان</Label><path d="M20 858 H700" stroke="#b0a378" opacity=".45"/></>;
};
const Interview:React.FC<{f:number}>=({f})=><><Room f={f}/><Actor x={230} y={892} s={1.4} f={f} right={{x:54,y:-101}} rightBend={1} seated/><Actor x={537} y={892} s={1.4} facing={-1} kind="civilian" f={f} headTilt={-smooth(f/50)*6} left={{x:-12,y:-67}} right={{x:34+smooth((f-18)/25)*28,y:-82+smooth((f-18)/25)*6}} rightBend={1} seated/><path d="M140 788 H605 L645 815 H106Z" fill="#a18a62" stroke={ink} strokeWidth="4"/><path d="M106 815 H645 V844 H106Z" fill="#665d43" stroke={ink} strokeWidth="3"/><path d="M140 844 V1005 M604 844 V1005" stroke="#293532" strokeWidth="18"/><path d="M347 781 L489 777 L524 803 L370 808Z" fill="#cfc39c" stroke="#4a5a4d" strokeWidth="2"/><path d="M402 781 L426 804" stroke="#6e969b" strokeWidth="7"/><ellipse cx="285" cy="787" rx="17" ry="6" fill="#20323a"/><path d="M268 787 V766 H302 V787" fill="#778d8d" stroke={ink} strokeWidth="2"/></>;
const PointMap:React.FC<{f:number}>=({f})=><><MapPaper f={f+20}/><g transform={`translate(${550-smooth(f/22)*60} ${830-smooth(f/22)*160}) rotate(-23)`}><path d="M0 0 L-8-124 L8-124 L16 0Z" fill="#63705d" stroke={ink} strokeWidth="3"/><path d="M-1-124 L-2-148 Q-1-157 5-153 L12-131 Q24-132 22-120 L13-109Z" fill="#dedfcf" stroke={ink} strokeWidth="2"/></g></>;
const Convoy:React.FC<{f:number;day?:boolean}>=({f,day=false})=><><Field f={f} day={day}/><g opacity=".65"><Truck x={20+f*2.7} y={726} s={.55} f={f}/><Truck x={-190+f*2.7} y={726} s={.55} f={f}/></g><Beam x={270+f*4} y={826} angle={7} length={600}/><Truck x={170+f*4} y={844} s={1.07} f={f}/><Truck x={-220+f*4} y={852} s={1.07} f={f}/>{Array.from({length:10},(_,i)=><ellipse key={i} cx={100+f*4-i*37} cy={860+i%3*7} rx={15+i*3} ry={5+i%3*3} fill="#b4a57a" opacity={.13-i*.009}/>)}{day&&<g opacity={1-smooth(f/22)}><Actor x={520} y={798} s={.85} f={f} kind="saddam"/></g>}</>;
const EmptyRoom:React.FC<{f:number;second?:boolean}>=({f,second=false})=><><Room f={f}/><path d="M360 810 H650 V848 H360Z" fill="#666f62" stroke={ink} strokeWidth="4"/><path d="M378 848 V911 M632 848 V911" stroke="#283b3c" strokeWidth="13"/><path d="M374 810 V744 H634 V810Z" fill="#b2ab82" stroke="#45584f" strokeWidth="3"/><path d="M385 767 H470 V807 H385Z" fill="#d5cbaa"/><Beam x={283} y={759.4} angle={Math.sin(f*.05)*9} length={390}/><Actor x={205} y={889} s={1.2} f={f} right={{x:65,y:-108}} rightBend={1} headTilt={-4}/><Torch x={283} y={759.4} angle={Math.sin(f*.05)*9}/><Label x={501} y={571} size={30} color="#c6b887">{second?'این یکی هم خالی است':'تخت خالی'}</Label></>;
const News:React.FC<{f:number}>=({f})=><><rect width="720" height="1280" fill="#1a3348"/><path d="M80 200 H640 V860 H80Z" fill="#244359"/>{[185,360,535].map(x=><g key={x} opacity=".18"><path d={`M${x} 250 v480`} stroke="#a1b7b0" strokeWidth="2"/><path d={`M${x-50} 400 H${x+50} M${x-50} 600 H${x+50}`} stroke="#a1b7b0" strokeWidth="2"/></g>)}<text x="360" y="363" textAnchor="middle" fill="#b9cbc6" fontSize="32" direction="rtl" unicodeBidi="plaintext" style={{fontFamily:FONT_NUM}}>۱۴ دسامبر ۲۰۰۳</text><Actor x={360} y={918} s={1.65} f={f} front/><g opacity=".6"><Actor x={143} y={910} s={1.2} f={f+16} front/><Actor x={580} y={910} s={1.2} f={f+30} front/></g><path d="M230 793 H490 L516 930 H204Z" fill="#6b634e" stroke={ink} strokeWidth="4"/><path d="M212 784 H508 V805 H212Z" fill="#a0926c" stroke={ink} strokeWidth="3"/><path d="M340 785 L335 739 M384 785 L396 737" stroke="#142630" strokeWidth="5"/><ellipse cx="334" cy="737" rx="15" ry="8" fill="#80959b"/><ellipse cx="398" cy="735" rx="15" ry="8" fill="#80959b"/><g opacity={smooth((f-42)/12)}><rect x="80" y="430" width="560" height="82" fill="#b54c3e"/><Label x={360} y={485} size={36}>«خانم‌ها و آقایان، گرفتیمش»</Label></g></>;
const River:React.FC<{f:number}>=({f})=>{
 const x=260+f*.9,y=785,t=(f%48)/48;
 const hand={x:x-10+Math.cos(t*Math.PI*2)*77,y:y+8-Math.max(0,Math.sin(t*Math.PI*2))*51},shoulder={x:x-35,y:y+16},e=elbow(shoulder,hand,1,65);
 return <><rect width="720" height="1280" fill="url(#day4)"/><circle cx="555" cy="295" r="43" fill="#d6c082"/><g opacity=".55"><House x={-10} y={553} s={.7}/><House x={520} y={563} s={.7}/></g><path d="M0 548 Q200 525 400 548 T720 546 V1280 H0Z" fill="#305565"/>{Array.from({length:30},(_,i)=><path key={i} d={`M${((i*137-f*.8)%850+850)%850-70} ${580+i*31%620} q24 ${Math.sin(f*.04+i)*3} 55 0`} stroke="#b2c4b5" opacity=".15" strokeWidth="2"/>)}<path d={`M${x-180} ${y+27} Q${x-130} ${y+17} ${x-30} ${y+11} L${x-26} ${y+44} H${x-180}Z`} fill="#aaa082" stroke={ink} strokeWidth="3"/><path d={`M${shoulder.x} ${shoulder.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} stroke={ink} strokeWidth="15" fill="none"/><path d={`M${shoulder.x} ${shoulder.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} stroke="#c6b89a" strokeWidth="10" fill="none"/><circle cx={hand.x} cy={hand.y} r="6" fill="#d8d7c6" stroke={ink} strokeWidth="2"/><g transform={`translate(${x} ${y-22+Math.sin(f*.13)*2}) rotate(-10)`}><Head kind="saddam" f={f}/></g><path d={`M0 ${y+31} Q180 ${y+18} ${x} ${y+30} T720 ${y+28} V1280 H0Z`} fill="#214557" opacity=".82"/>{[0,1,2].map(i=><ellipse key={i} cx={x-65} cy={y+36+i*8} rx={94+i*23+Math.sin(f*.1+i)*7} ry={7+i*4} fill="none" stroke="#c1cdb8" opacity={.45-i*.1} strokeWidth="2"/>)}<path d={`M${hand.x-8} ${y+27} q-7 -16 -12 -10 m15 8 l4 -16`} stroke="#c1d5ca" fill="none" opacity={clamp(Math.sin(t*Math.PI*2)*-1)}/></>;
};
const Art:React.FC<{id:Id;f:number;t:number}>=({id,f,t})=>{
 switch(id){
  case'field':return <><Field f={f}/><Beam x={301.5} y={784.2} angle={14+smooth(f/50)*12} length={390}/><Actor x={230} y={903} s={1.1} f={f} right={{x:65,y:-108}} rightBend={1}/><Torch x={301.5} y={784.2} angle={14+smooth(f/50)*12}/><path d="M415 878 H603" stroke="#9a8b61" strokeWidth="9"/><path d="M435 874 H585" stroke="#383f37" strokeWidth="4"/></>;
  case'hooklid':return <Hatch f={f} opening={smooth(f/55)} reveal/>;
  case'hookface':return <Underground f={f} close evidence={false}/>;
  case'palace':return <Camera x={360} y={626} z={1.04+smooth(f/90)*.1}><Palace f={f}/></Camera>;
  case'statue':return <Camera x={360} y={645} z={1.23}><Palace f={f} mode="statue"/></Camera>;
  case'portraits':return <Camera x={350+smooth(f/53)*20} y={612} z={1.12}><Palace f={f} mode="photos"/></Camera>;
  case'invasion':return <Convoy f={f} day/>;
  case'door':return <><Field f={f} door={smooth((f-18)/25)}/><Actor x={272} y={875} s={1.15} facing={-1} f={f} right={{x:29+48*smooth(f/15)*(1-smooth((f-20)/12)),y:-68-44*smooth(f/15)*(1-smooth((f-20)/12))}} headTilt={-smooth((f-28)/15)*6}/></>;
  case'emptyroom':return <EmptyRoom f={f}/>;
  case'family':return <Family f={f}/>;
  case'interview':return <Interview f={f}/>;
  case'pointmap':return <PointMap f={f}/>;
  case'map':return <MapPaper f={f}/>;
  case'operation':return <><MapPaper f={f+65}/><g opacity={smooth(f/10)} transform={`translate(360 617) rotate(-8) scale(${1.12-smooth(f/10)*.12}) translate(-360 -617)`}><rect x="132" y="543" width="456" height="138" rx="4" fill="#b9ae87" stroke="#854a3d" strokeWidth="5"/><Label x={360} y={599} size={23} color="#854a3d">نام رمز عملیات</Label><Label x={360} y={651} size={44} color="#854a3d">طلوع سرخ</Label></g></>;
  case'convoy':return <Convoy f={f}/>;
  case'farm1':return <EmptyRoom f={f+22}/>;
  case'farm2':return <Camera x={360} y={710} z={1.08}><EmptyRoom f={f+60} second/></Camera>;
  case'brush':return <Hatch f={f} opening={0} brushing={clamp((t-35.3)/.8)}/>;
  case'lift':return <Hatch f={f} opening={smooth(f/42)} reveal/>;
  case'inside':return <Underground f={f}/>;
  case'pistol':return <Evidence f={f} money={false}/>;
  case'cash':return <Evidence f={f} money/>;
  case'capture':return <Capture f={f}/>;
  case'air':return <Underground f={f} mode="air"/>;
  case'exit':return <Underground f={f} mode="exit"/>;
  case'hiding':return <Underground f={f} mode="hiding"/>;
  case'searched':return <><Field f={f}/><path d="M329 875 H537" stroke="#9e8d60" strokeWidth="12"/><Actor x={240+f*1.1} y={897} s={1.12} f={f} walk={1.1/1.12} right={{x:65,y:-108}} rightBend={1}/><Actor x={90+f*1.1} y={875} s={.9} f={f+15} walk={1.1/.9}/><Beam x={312.8+f*1.1} y={776.04} angle={22} length={280}/><Torch x={312.8+f*1.1} y={776.04} angle={22}/></>;
  case'news':return <News f={f}/>;
  case'river':return <River f={f}/>;
  case'lastcapture':return <Capture f={f} staticPose/>;
  case'lastmap':return <MapPaper f={f} ending/>;
 }
};
const Captions=()=>{
 const f=useCurrentFrame(),cue=cues.find(c=>f>=c.startFrame&&f<c.displayEndFrame);
 if(!cue)return null;
 return <div dir="rtl" style={{position:'absolute',top:1395,left:80,right:80,textAlign:'center',fontFamily:FONT_NUM,fontSize:45,lineHeight:1.5,color:'#f0eee3',textShadow:'0 3px 4px #07111b'}}>{cue.words.map((w,i)=><React.Fragment key={i}><span style={{color:f>=w.startFrame&&f<w.endFrame?'#ffd43b':'#f0eee3'}}>{w.text}</span>{i<cue.words.length-1?' ':''}</React.Fragment>)}</div>;
};
const Shot:React.FC<{shot:typeof shots[number]}>=({shot})=>{
 const f=useCurrentFrame(),t=(Math.round(shot.a*30)+f)/30;
 return <AbsoluteFill><svg viewBox="0 0 720 1280" width="100%" height="100%"><Defs/><g transform="translate(0 -40)"><Art id={shot.id} f={f} t={t}/></g><rect width="720" height="1280" fill="url(#vignette4)"/><path d="M0 1050 H720 V1280 H0Z" fill="#07111b" opacity=".16"/></svg><div dir="rtl" style={{position:'absolute',left:65,right:65,top:72,fontFamily:FONT_NUM,color:'#e9e9dc'}}><div style={{fontSize:47,lineHeight:1.3}}>{shot.clock}</div><div style={{fontSize:18,color:'#b3c1b6',marginTop:8}}>{shot.place}</div><div style={{display:'inline-block',border:'1px solid #6c837b',background:'rgba(12,26,34,.72)',padding:'6px 12px',fontSize:17,marginTop:16,color:'#c6d1bc'}}><span style={{color:'#d8ba6e'}}>● </span>{shot.status}</div></div></AbsoluteFill>;
};
export const RebuiltFilm:React.FC=()=> <AbsoluteFill style={{background:'#101e2b'}}><Audio src={staticFile('audio/saddam-reference.m4a')}/>{shots.map(shot=><Sequence key={shot.id} from={Math.round(shot.a*30)} durationInFrames={Math.round(shot.b*30)-Math.round(shot.a*30)}><Shot shot={shot}/></Sequence>)}<Captions/></AbsoluteFill>;
