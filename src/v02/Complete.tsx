import React from 'react';
import {AbsoluteFill,Audio,Img,Sequence,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {FONT_NUM,FONT_TEXT} from '../fonts';
import {timeline,Scene} from '../v01/timeline';
import {Night,Underground,Palace,Dust,Grade,Caption} from './Opening';
import {Actor,KneelingActor,Swimmer,art,progress} from './Rig';
import {AnimatedHatch,DirtSpray,Flashlight,Label,Money,Pistol} from './Props';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const smooth=(t:number)=>t*t*(3-2*t);
const nf=(n:number)=>new Intl.NumberFormat('fa-IR').format(n);
const Plate:React.FC<{name:string;frame:number;duration:number;night?:boolean;zoom?:number;pan?:number;fill?:boolean}>=({name,frame,duration,night=false,zoom=1,pan=0,fill=false})=>{
 const p=progress(frame,0,duration);
 return <Img src={art(name)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:fill?'fill':'cover',filter:night&&name==='farm-day'?'brightness(.43) saturate(.7) hue-rotate(7deg)':undefined,transformOrigin:'50% 60%',transform:`scale(${zoom+p*.035}) translateX(${pan*(p-.5)}px)`}}/>;
};
const CaptionTrack:React.FC<{text:string;frame:number;duration:number}>=({text,frame,duration})=>{
 const chunks:string[]=[];
 for(const word of text.split(' ')){
  const i=chunks.length-1;
  if(i<0||(chunks[i]+' '+word).length>62)chunks.push(word);else chunks[i]+=' '+word;
 }
 for(let i=0;i<chunks.length-1;i++)if(chunks[i].endsWith(' و')){chunks[i]=chunks[i].slice(0,-2);chunks[i+1]='و '+chunks[i+1];}
 const index=Math.min(chunks.length-1,Math.floor(frame/duration*chunks.length));
 return <Sequence key={index} from={Math.floor(index*duration/chunks.length)}><Caption>{chunks[index]}</Caption></Sequence>;
};
const Wealth:React.FC=()=>{
 const f=useCurrentFrame(),portrait=f>=31;
 return <AbsoluteFill>
  <Plate name="palace" frame={f} duration={61} zoom={1.18} pan={-45}/>
  {portrait?<div style={{position:'absolute',left:-80,top:330,width:1240,height:940,display:'flex',gap:55,alignItems:'center',transform:`translateX(${-progress(f,31,61)*90}px)`}}>{[0,1,2].map((i)=><div key={i} style={{width:360,height:580,flexShrink:0,border:'18px ridge #b69a57',outline:'5px solid #493c2a',background:'linear-gradient(130deg,#6e7770,#283e3c)',boxShadow:'0 18px 30px #15211e',position:'relative',overflow:'hidden'}}><Img src={art('ruler')} style={{position:'absolute',height:1040,width:693,maxWidth:'none',left:-169,top:-10}}/></div>)}</div>:<>
   <div style={{position:'absolute',left:340,top:1150,width:410,height:190,background:'linear-gradient(110deg,#897a5d,#3d4941)',border:'5px solid #b09c6a',boxShadow:'0 14px 30px #102221'}}/>
   <Img src={art('ruler')} style={{position:'absolute',left:165,top:115,width:750,height:1125,objectFit:'contain',filter:'sepia(1) saturate(.55) brightness(.66) contrast(1.25)',transform:`scale(${1+f*.0007})`,transformOrigin:'50% 94%'}}/>
  </>}
  <Grade warm/><Caption>کاخ‌ها، مجسمه‌ها، تصویرش روی هر دیوار.</Caption>
 </AbsoluteFill>;
};
const Intro:React.FC<{palace?:boolean}>=({palace=false})=>palace?<><Sequence durationInFrames={90}><Palace/></Sequence><Sequence from={90}><Wealth/></Sequence></>:<><Sequence durationInFrames={48}><Night/></Sequence><Sequence from={48} durationInFrames={48}><Night close/></Sequence><Sequence from={96}><Underground/></Sequence></>;

const MapShot:React.FC<{f:number;duration:number;ending?:boolean}>=({f,duration,ending=false})=>{
 const p=progress(f,0,duration),a=progress(f,8,45),b=progress(f,45,82);
 return <>
  <Plate name="map" frame={f} duration={duration} fill zoom={ending?1.12:1}/>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <path d="M257 790 Q500 792 744 1190" fill="none" stroke="#352e22" strokeWidth="6" strokeDasharray="8 14" strokeDashoffset={-f*.6} opacity=".8"/>
   {[{x:257,y:790,r:a},{x:744,y:1190,r:b}].map(({x,y,r},i)=><g key={i} opacity={r}><circle cx={x} cy={y} r={62+Math.sin(f*.08+i)*5} fill="#debb6b" fillOpacity=".12" stroke="#4c3b25" strokeWidth="5"/><circle cx={x} cy={y} r="12" fill="#9c4832"/></g>)}
   {ending&&<><circle cx="430" cy="1055" r={20+p*22} fill="#e6c575" fillOpacity=".25" stroke="#7b412d" strokeWidth="4"/><path d="M385 1010 L430 1055 L505 1040" fill="none" stroke="#ae4733" strokeWidth="5" strokeDasharray="8 8"/></>}
  </svg>
  <div style={{position:'absolute',left:114,top:522,background:'#253c3c',border:'2px solid #c8b07b',padding:'13px 22px',borderRadius:5,color:'#ffedbb',fontFamily:FONT_NUM,fontSize:35,opacity:a,direction:'rtl'}}>ولورین یک</div>
  <div style={{position:'absolute',left:600,top:970,background:'#253c3c',border:'2px solid #c8b07b',padding:'13px 22px',borderRadius:5,color:'#ffedbb',fontFamily:FONT_NUM,fontSize:35,opacity:b,direction:'rtl'}}>ولورین دو</div>
  <div style={{position:'absolute',left:570,top:280,color:'#21494e',fontFamily:FONT_NUM,fontSize:35,transform:'rotate(-24deg)',textShadow:'0 1px 5px #dccf97'}}>رود دجله</div>
  <Grade warm/>
  {ending?<Label left={95} top={170} size={68}>۴۴ سال بعد<div style={{fontSize:31,marginTop:10}}>فقط چندصد متر فاصله</div></Label>:<div style={{position:'absolute',left:80,right:80,top:155,textAlign:'center',direction:'rtl',fontFamily:FONT_TEXT,color:'#fff0c7',fontSize:27,textShadow:'0 2px 6px #453b2c'}}>نام‌ها از شورشیان نوجوانِ فیلم «طلوع سرخ»</div>}
 </>;
};
const Field:React.FC<{scene:Scene;f:number;duration:number}>=({scene,f,duration})=>{
 const p=progress(f,0,duration),night=['army','empty','hatch','surrender','news','ending'].includes(scene);
 const floor=1350;
 let content:React.ReactNode=null;
 if(scene==='invasion')content=<>
  <div style={{position:'absolute',inset:0,opacity:1-progress(f,0,23)}}><Actor kind="fugitive" x={400} floor={1330} height={970} frame={f}/></div>
  <Actor kind="soldier" x={-460+p*920} floor={floor} height={1060} frame={f} walk/>
  <Actor kind="soldier" x={-800+p*920} floor={1300} height={920} frame={f} walk phase={1.4}/>
  <Label left={90} top={170}>حمله به عراق</Label>
 </>;
 if(scene==='search')content=<>
  <Actor kind="soldier" x={-230+p*650} floor={floor} height={1060} frame={f} walk/>
  <Actor kind="soldier" x={430+p*400} floor={1280} height={900} frame={f} walk phase={2.2}/>
  <Flashlight x={700+p*220} y={470} frame={f}/>
  <Label left={90} top={190} size={100}>{nf(Math.min(8,1+Math.floor(p*8)))}<span style={{fontSize:34,display:'block'}}>ماه جست‌وجو</span></Label>
 </>;
 if(scene==='family')content=<>
  <Actor kind="relative-woman" x={-28} floor={1325} height={970} frame={f} gesture={Math.sin(f*.08)*.4}/>
  <Actor kind="relative-man" x={285} floor={1330} height={1030} frame={f} gesture={.5}/>
  <Actor kind="soldier" x={705} floor={1380} height={1070} frame={f} lean={-3} gesture={Math.sin(f*.07)*.3} flip/>
  <Label left={90} top={170} size={92}>۴۰<span style={{display:'block',fontSize:30}}>نفر از بستگان</span></Label>
 </>;
 if(scene==='aide')content=<>
  <Actor kind="soldier" x={-125} floor={floor} height={1130} frame={f} lean={1}/>
  <Actor kind="aide" x={470} floor={floor} height={1110} frame={f} lean={-progress(f,0,40)*3} gesture={1}/>
  <div style={{position:'absolute',left:435,top:440,background:'#e9d8b1',color:'#263d3d',borderRadius:'18px 18px 18px 0',padding:'18px 30px',fontFamily:FONT_NUM,fontSize:38,opacity:progress(f,22,42),transform:`translateY(${(1-progress(f,22,42))*18}px)`}}>دو مزرعه...</div>
 </>;
 if(scene==='army')content=<>
  {Array.from({length:10},(_,i)=><Img key={i} src={art('soldier')} style={{position:'absolute',width:200+Math.floor(i/5)*65,height:300+Math.floor(i/5)*97,left:(i%5)*205-60+p*40,top:650+Math.floor(i/5)*140-Math.abs(Math.sin(f*.17+i))*4,objectFit:'contain',filter:'brightness(.62)'}}/>)}
  <Actor kind="soldier" x={62+p*75} floor={1370} height={1030} frame={f} walk/>
  <Actor kind="soldier" x={580+p*75} floor={1370} height={1030} frame={f} walk phase={2}/>
  <Label left={75} top={200} size={125}>۶۰۰<span style={{display:'block',fontSize:36}}>سرباز پس از تاریکی</span></Label>
  <Flashlight x={400} y={420} frame={f}/><Flashlight x={915} y={420} frame={f+20}/>
 </>;
 if(scene==='empty')content=<>
  <Actor kind="soldier" x={220+p*170} floor={floor} height={1050} frame={f} walk={p<.65} lean={p>.65?-2:0}/>
  <Flashlight x={490+p*170} y={400} frame={f} angle={-20}/>
  <Label left={85} top={175} size={42}>{p<.5?'ولورین یک':'ولورین دو'}</Label>
  <div style={{position:'absolute',left:80,right:80,top:610,textAlign:'center',fontFamily:FONT_NUM,fontSize:116,color:'#efcd82',textShadow:'0 4px 22px #05131a',opacity:Math.sin(p*Math.PI*2)**2}}>خالی</div>
 </>;
 if(scene==='hatch'){
  const sweep=progress(f,7,duration*.65),open=smooth(progress(f,duration*.6,duration*.94));
  content=<>
   <AnimatedHatch x={630} y={1110} width={600} open={open} dirt={1-sweep} frame={f}/>
   <KneelingActor x={-80} top={690} width={770} frame={f} sweep={sweep}/>
   <Actor kind="soldier" x={695} floor={1280} height={920} frame={f} lean={-2}/>
   <DirtSpray frame={f} active={f>8&&sweep<1} x={610} y={1160}/>
   <Flashlight x={920} y={420} frame={f} angle={30}/>
   <Label left={85} top={180}>بین دو مزرعه</Label>
  </>;
 }
 if(scene==='surrender')content=<>
  <AnimatedHatch x={540} y={1190} width={530} open={1} frame={f}/>
  <Actor kind="soldier" x={-145} floor={1330} height={1000} frame={f} lean={1}/>
  <Actor kind="soldier" x={620} floor={1330} height={1000} frame={f} lean={-1} flip/>
  <div style={{position:'absolute',inset:0,clipPath:'inset(0 0 33% 0)'}}><Actor kind="fugitive" x={205} floor={1310+750*(1-smooth(progress(f,0,24)))} height={1000} frame={f} raise={smooth(progress(f,20,61))}/></div>
  <div style={{position:'absolute',left:360,top:215,fontFamily:FONT_NUM,fontSize:38,color:'#fff2d1',opacity:progress(f,49,66),direction:'rtl',textShadow:'0 2px 10px #0b1c22'}}>آمادهٔ مذاکره‌ام</div>
 </>;
 if(scene==='searched')content=<>
  <div style={{position:'absolute',left:85,right:85,top:172,color:'#fae1ac',fontFamily:FONT_NUM,fontSize:35,textAlign:'right',direction:'rtl'}}>پیش‌تر، در همین محدوده...</div>
  <AnimatedHatch x={540} y={1130} width={490} open={0} dirt={.6} frame={f}/>
  <Actor kind="soldier" x={-400+p*1250} floor={floor} height={1060} frame={f} walk/>
  <Actor kind="soldier" x={-850+p*1250} floor={1280} height={920} frame={f+9} walk phase={2}/>
 </>;
 if(scene==='news')content=<>
  <Actor kind="soldier" x={-72} floor={1920} height={1800} frame={f} lean={-.5}/>
  <div style={{position:'absolute',left:70,right:70,top:985,fontFamily:FONT_NUM,color:'#f9d38c',textAlign:'center',fontSize:100,textShadow:'0 4px 22px #071b24',transform:`scale(${.92+.08*smooth(progress(f,6,26))})`,opacity:progress(f,3,14)}}>«گرفتیمش.»</div>
  <Label left={85} top={165} size={32}>خبر در سراسر جهان پیچید</Label>
 </>;
 if(scene==='ending')content=<>
  <AnimatedHatch x={550} y={1150} width={470} open={1} frame={f}/>
  <Actor kind="soldier" x={45} floor={1260} height={760} frame={f}/>
  <Actor kind="soldier" x={650} floor={1260} height={760} frame={f} flip/>
  <Actor kind="fugitive" x={302} floor={1295} height={795} frame={f} raise={1}/>
  <Label left={90} top={185} size={88}>۴۴ سال بعد<span style={{display:'block',fontSize:34}}>چندصد متر دورتر از همان نقطه</span></Label>
 </>;
 return <>
  <Plate name={night?'night':'farm-day'} frame={f} duration={duration} night={night} zoom={scene==='news'?1.28:1.04} pan={scene==='search'?-65:scene==='empty'?80:20}/>
  {scene==='searched'&&<AbsoluteFill style={{background:'rgba(126,91,36,.12)',mixBlendMode:'color'}}/>}
  {content}
  <Dust warm={!night}/><Grade warm={!night}/>
 </>;
};
const Pit:React.FC<{scene:Scene;f:number;duration:number}>=({scene,f,duration})=>{
 const p=progress(f,0,duration);
 return <>
  <AbsoluteFill style={{background:'#050f14'}}/>
  <div style={{position:'absolute',inset:0,transformOrigin:'50% 62%',transform:scene==='inside'?`translateY(-170px) scale(${1.01+p*.02})`:`scale(${1.02+p*.04})`}}><Underground showCaption={false}/>
   <Money x={570} y={1310} scale={1.05}/><Pistol x={805} y={1340} scale={1.05}/>
   {scene==='exit'&&<div style={{position:'absolute',left:490,top:730,width:80,height:300,borderLeft:'5px dashed #e6c071',transform:`translateY(${-f*.4}px)`,opacity:.8}}><div style={{position:'absolute',top:-5,left:-18,color:'#e6c071',fontSize:40}}>↑</div></div>}
  </div>
  <AbsoluteFill style={{background:'linear-gradient(180deg,transparent 70%,#050f14 88%)',pointerEvents:'none'}}/>
  {scene==='inside'&&<Label left={80} top={180} size={76}>۷۵۰٬۰۰۰ دلار<span style={{fontSize:33,display:'block'}}>پول نقد، یک کلت و مردی ریش‌دار</span></Label>}
  {scene==='vent'&&<>
   <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>{[0,1,2,3].map(i=>{const y=1080-((f*6+i*110)%540);return <path key={i} d={`M921 ${y+18} L941 ${y} L961 ${y+18}`} fill="none" stroke="#e1e9c0" strokeWidth="5" opacity=".75"/>;})}<path d="M960 1010 V645 Q960 620 925 620" fill="none" stroke="#bed9c4" strokeWidth="5" strokeDasharray="12 12" strokeDashoffset={f*3} opacity=".65"/></svg>
   <Label left={80} top={180} size={42}>دریچهٔ تهویه</Label>
  </>}
  {scene==='exit'&&<Label left={80} top={180} size={55}>فقط یک راه خروج</Label>}
  {scene==='hiding'&&<>
   <div style={{position:'absolute',inset:0,clipPath:'inset(0 0 63% 0)'}}><Actor kind="soldier" x={-300+p*1250} floor={650} height={630} frame={f} walk/></div>
   <Label left={80} top={185} size={42}>قدیمی‌ترین قانون قایم‌باشک</Label>
  </>}
 </>;
};
const River:React.FC<{f:number;duration:number}>=({f,duration})=>{
 const p=progress(f,0,duration),x=-110+p*580,y=860;
 return <>
  <Plate name="river" frame={f} duration={duration} zoom={1.04} pan={-26}/>
  <div style={{position:'absolute',inset:0,clipPath:'inset(0 0 41% 0)'}}><Swimmer x={x} y={y} width={690} frame={f}/></div>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   {Array.from({length:18},(_,i)=>{const xx=(random(`waterx${i}`)*1200-f*(.3+i%3*.2)+1200)%1200-60;const yy=1000+random(`watery${i}`)*700;return <path key={i} d={`M${xx} ${yy} q25 ${Math.sin(f*.07+i)*7} 55 0 t55 0`} fill="none" stroke="#c5c6a0" strokeWidth="2" opacity=".22"/>;})}
   {[0,1,2].map(i=><ellipse key={i} cx={x+335} cy={1110+i*10} rx={135+i*28+Math.sin(f*.18+i)*10} ry={10+i*8} fill="none" stroke="#c9d4bf" strokeWidth="2.5" opacity={.55-i*.12}/>)}
   {Array.from({length:10},(_,i)=>{const t=(f*.04+i*.11)%1;return <circle key={i} cx={x+485+t*80} cy={1105-Math.sin(t*Math.PI)*(18+random(`splash${i}`)*38)} r={2+random(`splr${i}`)*3} fill="#d5ded1" opacity={1-t}/>;})}
  </svg>
  <Grade warm/><Dust warm/>
  <Label left={85} top={175} size={110}>۱۹۵۹<span style={{display:'block',fontSize:35}}>فرار از عرض دجله</span></Label>
  <AbsoluteFill style={{background:'#ffdba2',opacity:interpolate(f,[0,3,9],[.45,.12,0],clamp),mixBlendMode:'screen'}}/>
 </>;
};
const Shot:React.FC<{item:typeof timeline[number]}>=({item})=>{
 const f=useCurrentFrame(),duration=Math.round(item.end*30)-Math.round(item.start*30);
 let visual:React.ReactNode;
 if(item.scene==='hook')visual=<Intro/>;
 else if(item.scene==='palace')visual=<Intro palace/>;
 else if(item.scene==='map')visual=<MapShot f={f} duration={duration}/>;
 else if(['inside','vent','exit','hiding'].includes(item.scene))visual=<Pit scene={item.scene} f={f} duration={duration}/>;
 else if(item.scene==='river')visual=<River f={f} duration={duration}/>;
 else if(item.scene==='ending'&&f>duration*.53)visual=<MapShot f={f} duration={duration} ending/>;
 else visual=<Field scene={item.scene} f={f} duration={duration}/>;
 return <AbsoluteFill style={{background:'#0a2029'}}>{visual}{!['hook','palace'].includes(item.scene)&&<CaptionTrack text={item.caption} frame={f} duration={duration}/>}</AbsoluteFill>;
};
export const PremiumComplete:React.FC=()=> <AbsoluteFill style={{background:'#0a2029'}}>
 <Audio src={staticFile('audio/saddam-reference.m4a')}/>
 {timeline.map(item=><Sequence key={item.scene} from={Math.round(item.start*30)} durationInFrames={Math.round(item.end*30)-Math.round(item.start*30)}><Shot item={item}/></Sequence>)}
</AbsoluteFill>;
