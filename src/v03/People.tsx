import React from 'react';
import {Face} from './SimpleOpening';
import {joint,foot} from './motion';
export const RELATIVE_COUNT=40;
export type Role='soldier'|'ruler'|'fugitive'|'male'|'female'|'aide'|'young';
export const Person:React.FC<{role:Role;x:number;floor:number;s?:number;f:number;walk?:boolean;speed?:number;raise?:number;gesture?:number;variation?:number}>=({role,x,floor,s=1,f,walk=false,speed=1.25,raise=0,gesture=0,variation=0})=>{
 const ink='#111820',skin=variation%3===0?'#d7d9d2':'#e2e2da';
 const colors=['#8c8568','#506268','#725c53','#4c5a50','#454a60','#7c736b'];
 const coat=role==='soldier'?'#666f60':role==='fugitive'?'#33404b':role==='female'?'#263345':role==='aide'?'#2a3b4e':role==='ruler'?'#646f50':role==='young'?'#aaa184':colors[variation%colors.length];
 const bob=walk?-Math.abs(Math.sin(f*Math.PI/16))*1.3:0;
 return <g transform={`translate(${x} ${floor}) scale(${s})`} stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" data-relative={role==='male'||role==='female'?variation+1:undefined}>
  <ellipse cy="1" rx="33" ry="5" fill="#07111a" stroke="none" opacity=".3"/>
  {[-1,1].map(side=>{
   const target=walk?foot(f,side,speed):{x:side*13,y:-4,stance:true};
   const hip={x:side*13,y:-55+bob},k=joint(hip,target,30,30,-side);
   return <g key={side}><path d={`M${hip.x} ${hip.y} L${k.x} ${k.y} L${target.x} ${target.y}`} stroke={role==='soldier'?'#3b4540':'#25313a'} strokeWidth="8" fill="none"/><ellipse cx={target.x+side*2} cy={target.y+2} rx="10" ry="2" fill="#b2b1a3" strokeWidth="1.5"/></g>;
  })}
  <g transform={`translate(0 ${bob})`}>
   <path d={role==='female'||role==='male'?'M-28-139 H28 L34-42 H-34Z':'M-28-139 H28 L31-58 H-31Z'} fill={coat}/>
   {['soldier','ruler'].includes(role)&&<><path d="M-21-115 H-4 V-96 H-21Z M4-115 H21 V-96 H4Z" fill="#86896b" strokeWidth="2"/><path d="M-28-68 H28" stroke="#394138" strokeWidth="8"/><rect x="-5" y="-73" width="10" height="10" fill="#b7a966" strokeWidth="1"/></>}
   {role==='aide'&&<><path d="M-12-139 L0-99 L12-139" fill="#d5d9d1"/><path d="M0-137 L5-129 L2-100 L-2-100 L-5-129Z" fill="#944e44" strokeWidth="1.5"/></>}
   {[-1,1].map(side=>{
    const sh={x:side*28,y:-128};
    const swing=walk?Math.sin(f*Math.PI/16)*side*9:0;
    const hand={x:side*(44+raise*21)+(side===1?gesture*24:0)+swing,y:-66-raise*119-(side===1?gesture*58:0)};
    const el=joint(sh,hand,38,38,side);
    return <g key={side}><path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${hand.x} ${hand.y}`} stroke={coat} strokeWidth="8" fill="none"/><path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${hand.x} ${hand.y}`} stroke={ink} strokeWidth="3" fill="none"/><circle cx={hand.x} cy={hand.y} r="6" fill={skin} strokeWidth="2.5"/></g>;
   })}
   {role==='female'?<g transform="translate(0 -180)"><path d="M-41 35 V-10 Q-39-55 0-55 Q39-55 41-10 V35Z" fill="#263345"/><ellipse cy="-2" rx="29" ry="36" fill={skin}/><path d="M-30-13 Q-12-18 0-37 Q15-17 30-10 L31-25 Q0-65-31-25Z" fill="#263345"/><path d="M-19-3 L-7-8 M7-8 L19-3" fill="none"/><circle cx="-13" cy="7" r="2" fill={ink}/><circle cx="13" cy="7" r="2" fill={ink}/><path d="M-5 25 H5"/></g>:<Face kind={role==='soldier'?'soldier':role==='fugitive'?'fugitive':'ruler'} x={0} y={-180} r={39} f={f+variation*9}/>}
   {role==='male'&&variation%3===1&&<g><path d="M-41-188 Q-38-240 0-241 Q38-240 41-188 L49-148 L34-152 L30-200 Q0-225-30-200 L-34-152 L-49-148Z" fill="#b9b29b"/><path d="M-36-215 Q0-232 36-215" stroke="#252d30" strokeWidth="6"/></g>}
  </g>
 </g>;
};
export const Walker:React.FC<{role:Role;x:number;floor:number;s?:number;f:number;speed?:number;phase?:number}>=({role,x,floor,s=1,f,speed=1.25,phase=0})=><Person role={role} x={x+speed*s*f} floor={floor} s={s} f={f+phase} walk speed={speed}/>;
