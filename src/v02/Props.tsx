import React from 'react';
import {Img,interpolate,random,staticFile} from 'remotion';
import {FONT_NUM} from '../fonts';
export const Label:React.FC<{children:React.ReactNode;left?:number;top?:number;size?:number;align?:'left'|'right'|'center';color?:string}>=({children,left=80,top=170,size=36,align='right',color='#fae1ac'})=><div style={{position:'absolute',left,top,direction:'rtl',textAlign:align,fontFamily:FONT_NUM,fontSize:size,lineHeight:1.35,color,textShadow:'0 3px 14px #081c24'}}>{children}</div>;
export const Flashlight:React.FC<{x:number;y:number;frame:number;angle?:number}>=({x,y,frame,angle=0})=><div style={{position:'absolute',left:x-220,top:y,width:440,height:880,transformOrigin:'50% 0',transform:`rotate(${angle+Math.sin(frame*.035)*18}deg)`,background:'linear-gradient(180deg,rgba(247,227,168,.14),rgba(226,230,202,.13) 50%,transparent)',clipPath:'polygon(48% 0,52% 0,100% 100%,0 100%)',mixBlendMode:'screen',filter:'blur(3px)'}}/>;
export const Money:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=><Img src={staticFile('v02/cash.png')} style={{position:'absolute',left:x,top:y,width:220*scale,height:145*scale,objectFit:'contain',filter:'drop-shadow(0 7px 5px rgba(0,8,12,.55))'}}/>;
export const Pistol:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=><Img src={staticFile('v02/pistol.svg')} style={{position:'absolute',left:x,top:y,width:170*scale,height:110*scale,objectFit:'contain',filter:'drop-shadow(0 6px 5px rgba(0,8,12,.55))'}}/>;
/** A hinged trapdoor with wood slats and iron fittings; angle is animated in real perspective. */
export const AnimatedHatch:React.FC<{x:number;y:number;width?:number;open:number;dirt?:number;frame:number}>=({x,y,width=480,open,dirt=0,frame})=>{
 const h=width*.43;
 return <div style={{position:'absolute',left:x-width/2,top:y,width,height:h,perspective:1000,transform:'rotate(-7deg)',transformStyle:'preserve-3d'}}>
  <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 40% 35%,#263d3d,#07191e 70%)',border:'11px solid #6b5b43',boxShadow:'0 8px 12px rgba(0,0,0,.6)'}}/>
  <div style={{position:'absolute',inset:0,transformOrigin:'50% 0',transform:`rotateX(${open*103}deg)`,transformStyle:'preserve-3d'}}><Img src={staticFile('v02/hatch-lid.png')} style={{position:'absolute',left:'-5%',top:'-5%',width:'110%',height:'110%',objectFit:'fill'}}/></div>
  {dirt>0&&<svg viewBox="0 0 480 210" width="100%" height="100%" style={{position:'absolute',inset:0,opacity:dirt}}>{Array.from({length:34},(_,i)=><ellipse key={i} cx={(random(`hx${i}`)*480+frame*.1)%480} cy={random(`hy${i}`)*210} rx={8+random(`hr${i}`)*16} ry={3+random(`hh${i}`)*7} fill={i%2?'#8f805e':'#ac9871'} />)}</svg>}
 </div>;
};
export const DirtSpray:React.FC<{frame:number;active:boolean;x:number;y:number}>=({frame,active,x,y})=> active?<svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>{Array.from({length:20},(_,i)=>{
 const t=(frame*.06+i*.13)%1;return <ellipse key={i} cx={x+t*(80+random(`sandX${i}`)*140)} cy={y-Math.sin(t*Math.PI)*(25+random(`sandY${i}`)*80)} rx={2+random(`sandR${i}`)*5} ry="2" fill="#c4a26c" opacity={interpolate(t,[0,.8,1],[.8,.5,0])}/>;
 })}</svg>:null;
