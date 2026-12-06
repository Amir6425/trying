import React from 'react';
import {Actor,Head,elbow,ink,smooth} from './Actor';
import {Field,House,Palm,Label} from './World';
export const hatchRing=(a:number)=>({x:550-160*Math.cos(a)+10*Math.sin(a),y:850-160*Math.sin(a)-10*Math.cos(a)});
export const Hatch:React.FC<{f:number;opening:number;brushing?:number;reveal?:boolean}>=({f,opening,brushing=1,reveal=false})=>{
 const a=opening*82*Math.PI/180,ring=hatchRing(a),hand=brushing<1?{x:390+Math.sin(brushing*Math.PI*4)*27,y:839}:ring,shoulder={x:388,y:728},e=elbow(shoulder,hand,-1,90);
 return <><Field f={f}/><g transform="translate(420 790) scale(1.33) translate(-420 -790)">
  <path d="M340 850 H550 V928 H340Z" fill="#07151e" stroke="#857b56" strokeWidth="6" opacity={smooth(opening*4)}/>
  {reveal&&<g opacity={smooth((opening-.55)*3)}><ellipse cx="463" cy="875" rx="68" ry="70" fill="#d5c279" opacity=".1"/><g transform="translate(458 889) scale(.7)"><Head kind="hidden" f={f} front/></g></g>}
  <g transform={`translate(550 850) rotate(${opening*82})`} stroke={ink} strokeWidth="3"><path d="M-220-12 H0 V0 H-220Z" fill="#8b7b53"/>{[0,1,2,3].map(i=><path key={i} d={`M${-211+i*55}-12 V0`} stroke="#3b463c"/>)}<ellipse cx="-160" cy="-10" rx="11" ry="6" fill="none" stroke="#c6b983" strokeWidth="3"/></g>
  {brushing<1&&Array.from({length:14},(_,i)=><ellipse key={i} cx={350+i*14} cy={837-i%3*2} rx={8+i%4} ry="3" fill="#b1a078" opacity={1-brushing}/>)}
  {brushing>0&&brushing<1&&Array.from({length:9},(_,i)=><circle key={i} cx={380+i*10+brushing*30} cy={831-Math.sin(brushing*Math.PI)*((i%3)*8+6)} r="2" fill="#bba576" opacity={Math.sin(brushing*Math.PI)*.65}/>)}
  <ellipse cx="307" cy="854" rx="76" ry="10" fill="#07151b" opacity=".35"/>
  <path d="M322 778 L277 813 L240 845 H305 L354 813 L385 799" fill="#34453b" stroke={ink} strokeWidth="4"/><path d="M240 845 H292" stroke="#b6b69e" strokeWidth="6"/>
  <path d="M347 707 Q373 691 402 721 L412 786 L353 811 L315 785Z" fill="#495849" stroke={ink} strokeWidth="3"/>
  <path d="M351 751 L323 790 L353 817 L392 810" fill="none" stroke={ink} strokeWidth="14"/><path d="M351 751 L323 790 L353 817 L392 810" fill="none" stroke="#465547" strokeWidth="10"/>
  <path d={`M${shoulder.x} ${shoulder.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} stroke={ink} strokeWidth="15" fill="none"/><path d={`M${shoulder.x} ${shoulder.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} stroke="#53604c" strokeWidth="11" fill="none"/><circle cx={hand.x} cy={hand.y} r="6" fill="#e2e1d3" stroke={ink} strokeWidth="2"/>
  <g transform={`translate(383 668) rotate(${8-opening*5})`}><Head f={f}/></g>
  <path d="M348 751 L373 763 L385 737" fill="#6e7658" stroke="#263b34" strokeWidth="2"/>
 </g></>;
};
export const Cash:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2d453c" strokeWidth="2">{[12,6,0].map(y=><g key={y}><path d={`M0 ${y} l64 -12 l25 19 l-65 13Z`} fill="#8eaa7a"/><path d={`M24 ${y+20} l65 -13 v9 l-65 14Z`} fill="#527859"/><path d={`M25 ${y-4} l15 -3 l25 20 l-16 3Z`} fill="#d7cba0"/></g>)}</g>;
export const Pistol:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth="2"><path d="M0 0 H84 V12 H43 L34 40 H14 L25 13 H0Z" fill="#7b8b8b"/><path d="M38 13 H59 Q64 31 39 29" fill="none" strokeWidth="4"/><path d="M18 37 L25 16 H35 L29 37Z" fill="#37494b"/></g>;
export const Underground:React.FC<{f:number;mode?:'inside'|'air'|'exit'|'hiding';close?:boolean;evidence?:boolean}>=({f,mode='inside',close=false,evidence=true})=>{
 const shift=close?1.28:1;
 return <><rect width="720" height="1280" fill="url(#sky4)"/><House x={30} y={510} s={.67}/><Palm x={632} y={572} s={.8} f={f}/><path d="M0 573 H720 V1280 H0Z" fill="url(#soil4)"/><path d="M0 573 H720" stroke="#b29f6f" strokeWidth="5"/>
 <g transform={`translate(360 817) scale(${shift}) translate(-360 -817)`}>
  <path d="M430 573 H515 V668 H620 V930 H95 V668 H430Z" fill="#0c202c" stroke="#8d7e58" strokeWidth="5"/>
  <path d="M437 580 H508 L570 918 H320Z" fill="#d8c88a" opacity=".07"/><ellipse cx="400" cy="867" rx="225" ry="93" fill="url(#light4)" opacity=".35"/>
  <path d="M115 906 H602" stroke="#aa9565" strokeWidth="6"/><path d="M133 895 H545" stroke="#7c785b" strokeWidth="6"/>
  <g stroke={ink} strokeWidth="3"><path d="M238 842 Q312 832 393 850 L471 869 L476 889 H238Z" fill="#304451"/><path d="M368 871 L512 884 L513 896 H367Z" fill="#263942"/><path d="M506 883 H552 L559 894 H506Z" fill="#87938a"/><path d="M267 844 Q280 865 306 876 L360 862" fill="none" stroke="#1c303e" strokeWidth="17"/><circle cx="363" cy="861" r="7" fill="#d9dbcc"/><g transform="translate(198 850) rotate(-78)"><Head kind="hidden" f={f} front/></g></g>
  {mode==='inside'&&evidence&&<><Pistol x={512} y={861} s={.77}/><Cash x={405} y={835}/></>}
 </g>
 <path d="M660 850 V524 Q660 505 638 505 H621" fill="none" stroke="#142b30" strokeWidth="19"/><path d="M660 850 V524 Q660 505 638 505 H621" fill="none" stroke="#77968b" strokeWidth="11"/>
 {mode==='air'&&<>{Array.from({length:6},(_,i)=>{const y=838-((f*3+i*53)%315);return <path key={i} d={`M650 ${y+9} l10 -10 l10 10`} stroke="#b8dfc7" strokeWidth="3" fill="none"/>;})}<Label x={540} y={451} color="#b9d1b5">هوای تازه</Label></>}
 {mode==='exit'&&<><path d="M473 788 V593" stroke="#dfc574" strokeWidth="5" strokeDasharray="10 9" strokeDashoffset={f}/><path d="M461 606 L473 591 L485 606" stroke="#dfc574" strokeWidth="5" fill="none"/><Label x={350} y={454}>فقط همین راه</Label></>}
 {mode==='hiding'&&<><Actor x={230+f*.9} y={573} s={.7} f={f} walk={.9/.7}/><path d="M408 573 H535" stroke="#b5a16e" strokeWidth="12"/></>}
 {Array.from({length:35},(_,i)=><path key={i} d={`M${i*113%720} ${610+i*43%500} l5 -2 l3 2`} stroke="#b4a074" opacity=".12"/>)}
 </>;
};
export const Evidence:React.FC<{f:number;money:boolean}>=({f,money})=><><rect width="720" height="1280" fill="#152b37"/><path d="M0 700 L720 590 V1280 H0Z" fill="#655f47"/><ellipse cx="390" cy="720" rx="340" ry="350" fill="url(#light4)"/>{money?<g transform={`translate(360 750) scale(${1.8+smooth(f/70)*.1})`}><Cash x={-60} y={0}/><Cash x={-25} y={-45}/><Cash x={40} y={20}/></g>:<g transform="translate(250 700) rotate(-12)"><Pistol x={0} y={0} s={2.7}/></g>}<Label x={360} y={500} size={money?49:37} color="#dbc889">{money?'۷۵۰٬۰۰۰ دلار':'یک کلت'}</Label></>;
export const Capture:React.FC<{f:number;staticPose?:boolean}>=({f,staticPose=false})=>{
 const emerge=staticPose?1:smooth(f/20),raise=staticPose?1:smooth((f-9)/22);
 return <><Field f={f}/><path d="M290 866 H533 V961 H290Z" fill="#091b25" stroke="#96825a" strokeWidth="6"/><g transform="translate(533 866) rotate(82)"><rect x="-243" y="-12" width="243" height="12" fill="#8f7a51" stroke={ink} strokeWidth="3"/></g><Actor x={177} y={864} s={1.2} f={f}/><Actor x={641} y={864} s={1.2} facing={-1} f={f}/><defs><clipPath id="capture4"><rect x="270" y="350" width="300" height="515"/></clipPath></defs><g clipPath="url(#capture4)"><Actor x={412} y={1005+180*(1-emerge)} s={1.63} f={f} kind="hidden" front armBend={1} left={{x:-35-raise*24,y:-75-raise*111}} right={{x:35+raise*24,y:-75-raise*111}}/></g><path d="M294 867 H529" stroke="#ac9767" strokeWidth="5"/></>;
};
