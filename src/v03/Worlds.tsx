import React from 'react';
import {Palm,Face} from './SimpleOpening';
import {Person,Walker,RELATIVE_COUNT} from './People';
export const ink='#111820';
export const House:React.FC<{x:number;y:number;s?:number;open?:boolean}>=({x,y,s=1,open=true})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke="#253237" strokeWidth="3"><path d="M0 0 V-215 H190 V0Z" fill="#535b57"/><path d="M-10-215 V-230 H200 V-215Z" fill="#7f8067"/>{[45,85,125,165].map(n=><path key={n} d={`M0 ${-n} H190`} stroke="#77806b" opacity=".15" strokeWidth="2"/>)}<path d="M63 0 V-130 H133 V0Z" fill={open?'#14222b':'#354c50'}/>{!open&&<path d="M99-129 V0"/>}<rect x="21" y="-174" width="27" height="37" fill="#a18f55"/><rect x="145" y="-174" width="27" height="37" fill="#303e43"/></g>;
export const Farm:React.FC<{night?:boolean;f:number;near?:boolean}>=({night=false,f,near=false})=><>
 <defs><linearGradient id="farmSky" x2="0" y2="1"><stop stopColor={night?'#11182b':'#283a42'}/><stop offset="1" stopColor={night?'#293940':'#697269'}/></linearGradient><radialGradient id="lampglow"><stop stopColor="#e5d28a" stopOpacity=".23"/><stop offset="1" stopColor="#e5d28a" stopOpacity="0"/></radialGradient></defs>
 <rect width="720" height="1280" fill="url(#farmSky)"/>
 {night?<><circle cx="590" cy="340" r="23" fill="#b9c9b8" opacity=".6"/>{Array.from({length:20},(_,i)=><circle key={i} cx={(i*137)%720} cy={210+(i*53)%260} r="1" fill="#d5ded2" opacity=".2"/>)}</>:<circle cx="560" cy="395" r="52" fill="#b5a876" opacity=".4"/>}
 <path d="M0 630 Q190 560 365 620 T720 580 V1280 H0Z" fill={night?'#303b3c':'#5b6358'}/>
 <g opacity={night?.65:.85}><House x={30} y={690} s={.75}/><House x={510} y={685} s={.9}/><Palm x={310} y={670} s={.8}/><Palm x={650} y={710} s={1.1}/></g>
 {near&&<House x={440} y={810} s={1.35}/>}
 <Palm x={65} y={860} s={1.2}/><Palm x={697} y={850} s={1.3}/>
 <path d="M0 860 H720 V1280 H0Z" fill={night?'#3b4039':'#6d6c55'} opacity=".7"/>
 {Array.from({length:28},(_,i)=><ellipse key={i} cx={(i*137+31)%720} cy={885+(i*53)%350} rx={3+i%4} ry="1" fill="#ad9b6b" opacity=".15"/>)}
 {night&&<ellipse cx={420+Math.sin(f*.035)*70} cy="840" rx="210" ry="65" fill="url(#lampglow)"/>}
</>;
export const Lid:React.FC<{open?:number;x?:number;y?:number;w?:number}>=({open=0,x=530,y=850,w=210})=><g stroke={ink} strokeWidth="3"><path d={`M${x-w} ${y} H${x}`} stroke="#090f16" strokeWidth="11"/><g transform={`translate(${x} ${y}) rotate(${open*82})`}><rect x={-w} y="-10" width={w} height="10" fill="#8c7953"/>{[-.85,-.6,-.35,-.1].map(n=><path key={n} d={`M${w*n}-10 V0`} stroke="#494d3f"/>)}<ellipse cx={-w*.7} cy="-8" rx="10" ry="5" fill="none" stroke="#b4a16d"/></g></g>;
export const Cave:React.FC<{f:number;air?:boolean;exit?:boolean;walker?:boolean;cash?:boolean;gun?:boolean}>=({f,air=false,exit=false,walker=false,cash=false,gun=false})=><>
 <defs><linearGradient id="caveSky" x2="0" y2="1"><stop stopColor="#121a2b"/><stop offset="1" stopColor="#2c3d42"/></linearGradient><linearGradient id="caveSoil" x2="0" y2="1"><stop stopColor="#615944"/><stop offset="1" stopColor="#202c34"/></linearGradient><linearGradient id="shaftlight" x2="0" y2="1"><stop stopColor="#e2d38c" stopOpacity=".2"/><stop offset="1" stopColor="#e2d38c" stopOpacity="0"/></linearGradient></defs>
 <rect width="720" height="1280" fill="url(#caveSky)"/><House x={45} y={500} s={.6}/><Palm x={650} y={565} s={.9}/><Palm x={120} y={555} s={.8}/>
 <path d="M0 560 H720 V1280 H0Z" fill="url(#caveSoil)"/><path d="M0 560 H720" stroke="#a08c5b" strokeWidth="5"/>
 <path d="M430 560 H510 V660 H600 V900 H120 V660 H430Z" fill="#13232e" stroke="#857253" strokeWidth="5"/>
 <path d="M447 560 H495 L540 890 H340Z" fill="url(#shaftlight)"/>
 <path d="M135 881 H585" stroke="#a89763" strokeWidth="4"/>
 <ellipse cx="360" cy="878" rx="220" ry="8" fill="#080f17" opacity=".3"/>
 <g stroke={ink} strokeWidth="3" strokeLinecap="round"><path d="M242 843 L400 844 L407 873 H242Z" fill="#33404b"/><path d="M398 857 L528 870 M400 870 L535 875" stroke="#26323b" strokeWidth="10"/><ellipse cx="540" cy="876" rx="10" ry="3" fill="#a3a89d"/><path d="M255 854 L285 868 L328 857" fill="none" stroke="#202d36" strokeWidth="7"/><circle cx="330" cy="856" r="6" fill="#dedfd6"/><g transform="translate(202 834) rotate(-90)"><Face kind="fugitive" x={0} y={0} r={42} f={f}/></g></g>
 {cash&&<g transform="translate(430 839)" stroke="#23392f" strokeWidth="2">{[10,5,0].map(y=><g key={y}><path d={`M0 ${y} l58 -9 l17 15 l-59 9Z`} fill="#8b9b75"/><path d={`M16 ${y+15} l59 -9 v10 l-59 9Z`} fill="#687f68"/><path d={`M22 ${y-4} l15 -2 l17 15 l-15 3Z`} fill="#c6b987"/></g>)}</g>}
 {gun&&<path d="M528 857 H582 V865 H555 L549 878 H536 L543 864 H528Z" fill="#65777a" stroke="#152731" strokeWidth="3"/>}
 <path d="M622 830 V524 Q622 507 604 507 H586" fill="none" stroke="#202d31" strokeWidth="17"/><path d="M622 830 V524 Q622 507 604 507 H586" fill="none" stroke="#6e8b81" strokeWidth="10"/>
 {air&&[0,1,2,3].map(i=>{const y=820-((f*4+i*72)%290);return <path key={i} d={`M613 ${y+10} l9 -10 l9 10`} stroke="#b8d7c6" strokeWidth="2" fill="none"/>;})}
 {exit&&<><path d="M470 740 V575" stroke="#d7bf6b" strokeWidth="4" strokeDasharray="8 9" strokeDashoffset={f}/><path d="M459 588 L470 575 L481 588" stroke="#e1cb81" strokeWidth="4" fill="none"/></>}
 <Lid open={exit?1:0} x={510} y={560} w={80}/>
 {walker&&<Walker role="soldier" x={270} floor={560} s={.67} f={f} speed={1.2}/>}
 {Array.from({length:35},(_,i)=><ellipse key={i} cx={(i*103+17)%720} cy={600+(i*67)%600} rx="3" ry="1" fill="#b7a375" opacity=".11"/>)}
</>;
export const MapArt:React.FC<{f:number;ending?:boolean}>=({f,ending=false})=><>
 <rect width="720" height="1280" fill="#626b5b"/><path d="M570 290 Q340 480 414 677 T285 1090 T300 1300" fill="none" stroke="#385e69" strokeWidth="110"/><path d="M570 290 Q340 480 414 677 T285 1090 T300 1300" fill="none" stroke="#6c8c89" strokeWidth="3" strokeDasharray="16 25" strokeDashoffset={-f*.4} opacity=".4"/>
 {Array.from({length:25},(_,i)=><g key={i} transform={`translate(${(i*137+45)%720} ${340+(i*103)%780})`} opacity=".4"><path d="M-15 6 l16 -17 l13 15 l-13 -6Z" fill="#1f4542"/><rect x="-2" y="-4" width="4" height="20" fill="#7c7751"/></g>)}
 {[{x:170,y:650},{x:535,y:850}].map(({x,y},i)=><g key={i} stroke="#283934" strokeWidth="3"><rect x={x-85} y={y-80} width="170" height="160" fill="#8b8966"/><rect x={x-41} y={y-34} width="78" height="61" fill="#4c5f58"/><path d={`M${x-50} ${y-34} L${x} ${y-69} L${x+48} ${y-34}Z`} fill="#736c51"/><rect x={x-10} y={y-4} width="20" height="30" fill="#253b40"/><circle cx={x} cy={y} r={42+Math.sin(f*.07+i)*3} stroke="#d2b666" strokeWidth="3" strokeDasharray="7 8" fill="none"/><text x={x} y={y+121} fill="#ede8cf" stroke="none" textAnchor="middle" style={{fontFamily:'IranSansXProHeadline',fontSize:27}}>{i===0?'ولورین یک':'ولورین دو'}</text></g>)}
 <path d="M210 680 Q360 670 490 825" stroke="#d2b36b" strokeWidth="3" strokeDasharray="6 9" strokeDashoffset={-f*.5} fill="none"/>
 <text x="470" y="500" textAnchor="middle" fill="#b1c6b4" style={{fontFamily:'IranSansXProHeadline',fontSize:25}}>رود دجله</text>
 {ending&&<><circle cx="350" cy="890" r="18" fill="#bd714e" stroke="#dfc77b" strokeWidth="3"/><path d="M300 875 L350 890 L402 872" stroke="#ddc983" strokeWidth="3" strokeDasharray="5 5" fill="none"/></>}
</>;
export const Relatives:React.FC<{f:number}>=({f})=>{
 const t=Math.max(0,Math.min(1,(f-25)/45)),p=t*t*(3-2*t),zoom=1+2.7*p,target=360+180*p;
 return <><Farm f={f}/><g transform={`translate(360 770) scale(${zoom}) translate(${-target} -770)`} data-count="40">{Array.from({length:RELATIVE_COUNT},(_,i)=><Person key={i} role={i%4===1?'female':'male'} x={24+i*17.2} floor={770} s={.2} f={f} variation={i}/>)}</g></>;
};
