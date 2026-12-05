import React from 'react';

export type Cast = 'ruler' | 'fugitive' | 'young' | 'soldier' | 'soldier2' | 'relative' | 'woman' | 'aide';
export const castNames: Record<Cast,string> = {ruler:'صدام در قدرت',fugitive:'صدام در مخفیگاه',young:'صدام جوان',soldier:'سرباز اول',soldier2:'سرباز دوم',relative:'مرد خانواده',woman:'زن خانواده',aide:'دستیار'};
const outline='#302a28';
/** Original SVG cutout rig. Body, head, eyes, arms and legs stay independently animatable. */
export const Character:React.FC<{kind:Cast;x?:number;y?:number;scale?:number;frame?:number;walk?:boolean;handsUp?:boolean;talk?:boolean;flip?:boolean}> = ({kind,x=0,y=0,scale=1,frame=0,walk=false,handsUp=false,talk=false,flip=false}) => {
 const soldier=kind==='soldier'||kind==='soldier2';
 const woman=kind==='woman',relative=kind==='relative',old=kind==='fugitive',young=kind==='young',ruler=kind==='ruler';
 const skin=kind==='soldier2'?'#ad7951':'#edbc87';
 const cloth=soldier?'#c3ab7c':ruler?'#657052':old?'#44413b':young?'#dfd0af':relative?'#e7d8b8':woman?'#343747':'#354356';
 const phase=frame*.14, stride=walk?Math.sin(phase)*17:0;
 const bounce=walk?Math.abs(Math.sin(phase))*3:Math.sin(frame*.045)*1;
 const blink=frame%113>108;
 return <g transform={`translate(${x} ${y+bounce}) scale(${scale*(flip?-1:1)} ${scale})`} stroke={outline} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
  <ellipse cx="0" cy="3" rx="41" ry="8" fill="#302a28" opacity=".14" stroke="none"/>
  <g transform={`rotate(${stride} -13 -50)`}><path d="M-24-65 L-26-8 L-7-8 L-5-65" fill={soldier?'#a89771':'#363a3c'}/><path d="M-27-12 Q-42-5-36 0 H-6 V-12Z" fill="#383733"/></g>
  <g transform={`rotate(${-stride} 13 -50)`}><path d="M4-65 L7-8 L26-8 L24-65" fill={soldier?'#a89771':'#363a3c'}/><path d="M6-12 V0 H36 Q42-6 26-12Z" fill="#383733"/></g>
  <path d={woman||relative?'M-28-137 Q-37-107-38-30 Q0-20 38-30 L28-137Z':'M-29-137 Q-38-104-30-63 Q0-52 30-63 L29-137Z'} fill={cloth}/>
  {!woman&&!relative&&<><path d="M-28-72 H29 V-63 H-29Z" fill="#68553e"/><rect x="-6" y="-73" width="12" height="12" rx="1" fill="#cfb570"/></>}
  {(soldier||ruler)&&<><rect x="-24" y="-115" width="19" height="22" rx="2" fill={soldier?'#ad976b':'#75825c'}/><rect x="5" y="-115" width="19" height="22" rx="2" fill={soldier?'#ad976b':'#75825c'}/><path d="M-25-109 H-6 M6-109 H24" fill="none"/></>}
  {soldier&&<><path d="M-30-137 L-17-144 L-5-118 L-11-91 M30-137 L17-144 L5-118 L11-91" fill="none" stroke="#89754f" strokeWidth="7"/>{[-20,1,20].map(z=><rect key={z} x={z-9} y="-98" width="17" height="23" rx="3" fill="#a18c61"/>)}</>}
  {ruler&&<><path d="M-32-140 L-15-146 L-11-136 L-29-130Z M32-140 L15-146 L11-136 L29-130Z" fill="#a54032"/><path d="M-26-139 L-20-140 M20-140 L26-139" stroke="#e5c46e" strokeWidth="3"/></>}
  {kind==='aide'&&<><path d="M-12-142 L0-105 L12-142" fill="#ece2ca"/><path d="M0-139 L6-132 L3-105 L-3-105 L-6-132Z" fill="#a84839"/><path d="M-17-140 L-23-119 L-13-115 L-19-108 L0-88 L19-108 L13-115 L23-119 L17-140" fill="none" stroke="#232d3b" strokeWidth="2"/></>}
  {!soldier&&!woman&&!relative&&kind!=='aide'&&<path d="M-12-143 L0-129 L12-143 M0-129 V-80" fill="none" stroke="#292a29" strokeWidth="2"/>}
  {[-1,1].map(side=><g key={side} transform={`translate(${side*28} -132) rotate(${handsUp?-side*135:walk?side*stride*.7:side*-6})`}><path d={`M0 0 Q${side*9} 20 ${side*6} 51 L${side*6+13} 52 Q${side*15} 20 9 2Z`} fill={cloth}/><circle cx={side*6+6} cy="58" r="9" fill={skin}/></g>)}
  <path d="M-10-157 V-137 Q0-129 10-137 V-157" fill={skin}/>
  {relative&&<path d="M-46-219 Q0-259 46-219 L50-123 L20-144 L-20-144 L-50-123Z" fill="#f1e2ca"/>}
  {woman&&<path d="M-48-207 Q-46-260 0-262 Q46-260 48-207 L45-132 Q0-116-45-132Z" fill="#303442"/>}
  <ellipse cx="-40" cy="-191" rx="10" ry="13" fill={skin}/><ellipse cx="40" cy="-191" rx="10" ry="13" fill={skin}/>
  <path d="M-43-211 Q-43-247 0-248 Q43-247 43-211 L40-181 Q34-150 0-148 Q-34-150-40-181Z" fill={skin}/>
  {!soldier&&!relative&&!woman&&<path d={old?'M-43-191 L-51-217 L-44-219 L-54-231 L-39-232 L-39-246 L-24-242 L-20-257 L-7-249 L8-261 L17-250 L36-250 L35-239 L50-233 L43-218 L47-196 L36-203 L30-224 Q12-218-3-229 Q-25-223-34-220 L-35-198Z':'M-44-193 Q-59-220-38-236 Q-29-253-7-249 Q13-260 35-244 Q53-233 43-198 L33-195 L30-223 Q5-216-10-231 Q-24-218-34-220 L-35-195Z'} fill={old?'#48433c':'#2f2927'}/>}
  {soldier&&<><path d="M-52-207 Q-49-259 0-262 Q49-259 52-207 L46-197 Q0-213-46-197Z" fill="#c7b38a"/>{[-30,0,29].map((z,i)=><path key={z} d={`M${z-8} ${-230-i%2*13} l15-6 l8 10 l-10 5 l-1 8 l-13-2Z`} fill="#9c8b69" stroke="none"/>)}<path d="M-49-208 Q0-225 49-208" fill="none"/><rect x="-12" y="-250" width="24" height="29" rx="3" fill="#4c4841"/><circle cy="-238" r="8" fill="#fff1c8" strokeWidth="2"/><path d="M-43-198 L-33-158 M43-198 L33-158" stroke="#897750"/></>}
  {relative&&<><path d="M-45-215 Q-39-249 0-250 Q39-249 45-215 L32-218 Q0-238-32-218Z" fill="#f0e2d0"/>{[-30,-12,6,24].map(z=><path key={z} d={`M${z}-239 l8 6 l-4 5 l-8-6Z`} fill="#aa4d42" stroke="none"/>)}<path d="M-42-225 Q0-242 42-225 M-43-218 Q0-235 43-218" fill="none" stroke="#302a28" strokeWidth="6"/></>}
  {woman&&<path d="M-42-198 Q-25-213 0-239 Q25-214 42-198 L44-220 Q0-277-44-220Z" fill="#303442"/>}
  <path d={old?'M-28-208 Q-18-205-8-207 M8-207 Q18-205 28-208':kind==='aide'||woman?'M-28-207 L-9-214 M9-214 L28-207':'M-28-213 L-9-208 M9-208 L28-213'} fill="none" strokeWidth="5"/>
  {blink?<path d="M-23-195 H-14 M14-195 H23"/>:<><ellipse cx="-18" cy="-195" rx="3" ry={old?4:6} fill={outline} stroke="none"/><ellipse cx="18" cy="-195" rx="3" ry={old?4:6} fill={outline} stroke="none"/></>}
  <path d="M2-195 L6-184 L1-182" fill="none" stroke="#b6845f" strokeWidth="2"/>
  {old&&<><path d="M-37-183 Q-26-174-12-177 L0-171 L12-177 Q26-174 37-183 L33-157 L21-146 L12-141 L0-138 L-12-141 L-21-146 L-33-157Z" fill="#89877d"/>{[-22,-11,0,11,22].map(z=><path key={z} d={`M${z}-162 l2 12`} stroke="#b1aca1" strokeWidth="2"/>)}</>}
  {['ruler','fugitive','young','relative','aide'].includes(kind)&&<path d={young?'M-15-177 Q-7-183 0-179 Q7-183 15-177 L12-172 Q0-176-12-172Z':'M-23-175 Q-17-189-2-179 Q0-184 2-179 Q17-189 23-175 L21-170 Q8-172 0-175 Q-8-172-21-170Z'} fill={old?'#403b33':'#302a28'} strokeWidth="1"/>}
  {talk?<ellipse cy={old?-166:-164} rx="5" ry={3+Math.abs(Math.sin(frame*.3))*3} fill={outline}/>:<path d={woman||kind==='aide'?'M-9-161 Q0-167 9-161':'M-8-163 H8'} fill="none" strokeWidth="2"/>}
 </g>;
};
