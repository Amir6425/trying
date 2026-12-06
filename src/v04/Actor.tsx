import React from 'react';
export const ink='#111820';
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const smooth=(n:number)=>{const a=clamp(n);return a*a*(3-2*a);};
export type Pt={x:number;y:number};
export function elbow(a:Pt,b:Pt,bend=1,length=43):Pt{
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)+bend*Math.acos(Math.min(1,d/(length*2)));
 return{x:a.x+Math.cos(angle)*length,y:a.y+Math.sin(angle)*length};
}
export const Head:React.FC<{kind?:'soldier'|'saddam'|'hidden'|'civilian';f:number;front?:boolean;look?:number;variant?:number}>=({kind='soldier',f,front=false,look=0,variant=0})=>{
 const blink=f%137>=132,hidden=kind==='hidden',soldier=kind==='soldier';
 return <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
  <path d="M-34-24 Q-29-47 4-43 Q38-42 38-9 V12 Q33 41 2 43 Q-31 39-35 11Z" fill="#e6e5d9"/>
  {!soldier&&<path d="M-34-6 L-36-28 Q-22-52 4-44 Q29-50 38-26 V-6 L28-15 L22-32 Q-3-19-26-23 L-27-4Z" fill={hidden?'#8f9590':'#17232a'}/>}
  {soldier&&<><path d="M-43-20 Q-39-55-1-56 Q34-54 41-20Z" fill="#a49b52"/><path d="M-48-20 H46 V-14 H-48Z" fill="#c4b96c"/><path d="M-2-53 V-27" stroke="#7c7b43"/><rect x="-9" y="-42" width="13" height="12" rx="2" fill="#d9cf89"/></>}
  {front?<><path d="M-23-1 L-9-5 M9-5 L23-1" fill="none"/>{[-15,15].map(x=><path key={x} d={blink?`M${x-3+look} 8 h6`:`M${x+look} 4 v9`} strokeWidth="4"/>)}<path d="M0 10 l-3 10 h7" fill="none" stroke="#9b9f94"/>{kind!=='soldier'&&<path d="M-19 25 Q-9 13 0 23 Q10 13 21 25 L16 29 Q0 25-16 29Z" fill={hidden?'#a1a39a':'#20292b'}/>}</>:<><path d="M15-1 L28-2"/><path d={blink?'M21 7 h6':'M25 5 v9'} strokeWidth="4"/><path d="M35 8 l8 10 l-9 3" fill="#e6e5d9"/>{kind!=='soldier'&&<path d="M12 26 Q21 15 34 25 L37 30 H12Z" fill={hidden?'#a1a39a':'#20292b'}/>}</>}
  {hidden&&<path d="M-31 11 L-24 34 L-7 48 L15 46 L33 33 L35 23 L24 29 L16 27 L6 36 L-8 29 L-20 27Z" fill="#9a9e96" strokeWidth="1.5"/>}
  {kind==='civilian'&&variant%3===1&&<><path d="M-42-21 Q-34-59 0-51 Q34-53 42-21 L49 45 L34 40 L29-28 Q0-38-29-28 L-32 43 L-47 46Z" fill="#c5bf9e"/><path d="M-37-30 Q0-43 37-30" strokeWidth="6"/></>}
 </g>;
};
/** Solid silhouettes with concealed upper arms; hands are targets, not independent loops. */
export const Actor:React.FC<{x:number;y:number;s?:number;f:number;kind?:'soldier'|'saddam'|'hidden'|'civilian';facing?:number;front?:boolean;walk?:number;left?:Pt;right?:Pt;headTilt?:number;variant?:number;seated?:boolean;armBend?:number;rightBend?:number}>=({x,y,s=1,f,kind='soldier',facing=1,front=false,walk=0,left,right,headTilt=0,variant=0,seated=false,armBend=-1,rightBend})=>{
 const soldier=kind==='soldier',coat=soldier?'#455448':kind==='hidden'?'#293b49':kind==='saddam'?'#526149':['#575751','#48586a','#70614e','#676c59'][variant%4];
 const phase=f/32,step=(side:number)=>{
  const t=((phase+(side===1?.5:0))%1+1)%1,stance=.62,a=walk*32*stance/2;
  return t<stance?{x:side*11+a-walk*32*t,y:-4}:{x:side*11-a+2*a*smooth((t-stance)/(1-stance)),y:-4-Math.sin((t-stance)/(1-stance)*Math.PI)*10};
 };
 return <g transform={`translate(${x} ${y}) scale(${s*facing} ${s})`} stroke={ink} strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="0" cy="3" rx="35" ry="6" fill="#000" opacity=".23" stroke="none"/>
  {[-1,1].map(side=>{const foot=seated?{x:25+side*7,y:-4}:step(side),hip={x:side*9,y:-51},k=walk||seated?elbow(hip,foot,-side,28):{x:side*11,y:-28};return <g key={side}><path d={`M${hip.x} ${hip.y} L${k.x} ${k.y} L${foot.x} ${foot.y}`} fill="none" stroke="#222d32" strokeWidth="10"/><path d={`M${foot.x-5} ${foot.y} h18`} stroke="#bdbba8" strokeWidth="5"/></g>;})}
  <path d={seated?'M-24-135 H24 L32-51 H-25Z':'M-24-135 Q0-145 24-135 L30-51 H-30Z'} fill={coat} strokeWidth="2.5"/>
  {soldier&&<><path d="M-22-124 H22 M-26-63 H26" stroke="#2b3833" strokeWidth="7"/><rect x="-17" y="-112" width="13" height="17" fill="#70785c" strokeWidth="1.5"/><rect x="5" y="-112" width="13" height="17" fill="#70785c" strokeWidth="1.5"/><rect x="-5" y="-67" width="10" height="8" fill="#b2a46a" strokeWidth="1"/></>}
  {[-1,1].map(side=>{const sh={x:side*19,y:-124},hand=(side===1?right:left)||{x:side*29+Math.sin(f*Math.PI/16)*walk*side*6,y:-68},e=elbow(sh,hand,side*(side===1?(rightBend??armBend):armBend),43);return <g key={side} opacity={side===-1&&!front?.68:1}><path d={`M${sh.x} ${sh.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} fill="none" stroke={ink} strokeWidth="13"/><path d={`M${sh.x} ${sh.y} L${e.x} ${e.y} L${hand.x} ${hand.y}`} fill="none" stroke={coat} strokeWidth="9"/><circle cx={hand.x} cy={hand.y} r="5.5" fill="#e5e3d5" strokeWidth="2"/></g>;})}
  <path d="M-7-137 V-149 H9 V-136" fill="#d9dace" strokeWidth="2"/>
  <g transform={`translate(0 -178) rotate(${headTilt})`}><Head kind={kind} f={f} front={front} variant={variant}/></g>
 </g>;
};
