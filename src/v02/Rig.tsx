import React from 'react';
import {Img,interpolate,staticFile} from 'remotion';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
export const art=(name:string)=>staticFile(`v02/${name}.png`);
export type ActorKind='soldier'|'fugitive'|'relative-man'|'relative-woman'|'aide';
interface ActorProps {kind:ActorKind;x:number;floor:number;height:number;frame:number;walk?:boolean;phase?:number;raise?:number;gesture?:number;flip?:boolean;lean?:number;opacity?:number}
interface PartProps {src:string;clip:string;pivot:string;angle?:number;children?:React.ReactNode}
const Part:React.FC<PartProps>=({src,clip,pivot,angle=0,children})=><div style={{position:'absolute',inset:0,transformOrigin:pivot,transform:`rotate(${angle}deg)`}}><Img src={src} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:clip}}/>{children}</div>;
const rect=(t:number,r:number,b:number,l:number)=>`inset(${t}% ${r}% ${b}% ${l}%)`;
/** Illustrated cutout rig: independent head, shoulders, forearms, hips and knees. */
export const Actor:React.FC<ActorProps>=({kind,x,floor,height,frame,walk=false,phase=0,raise=0,gesture=0,flip=false,lean=0,opacity=1})=>{
 const soldier=kind==='soldier',fugitive=kind==='fugitive';
 const src=art(kind),t=frame*.17+phase,step=walk?Math.sin(t):0;
 const bob=walk?-Math.abs(Math.cos(t))*height*.006:Math.sin(frame*.06+phase)*height*.0015;
 const w=height*2/3;
 const head=soldier?21:fugitive?38:29;
 const headAngle=Math.sin(frame*.043+phase)*(walk?1.3:.7)-lean*.45;
 const shoulders=soldier?23:fugitive?39:31;
 const hip=soldier?53:fugitive?67:66;
 const knee=soldier?72:83;
 const rigged=soldier||fugitive;
 return <div style={{position:'absolute',left:x,top:floor-height+bob,width:w,height,opacity,transform:`scaleX(${flip?-1:1}) rotate(${lean+step*.5}deg)`,transformOrigin:'50% 94%'}}>
  <div style={{position:'absolute',left:'15%',top:'96%',width:'70%',height:'5%',background:'radial-gradient(ellipse,rgba(0,8,12,.48),transparent 68%)',transform:`scaleX(${1-Math.abs(step)*.15})`}}/>
  {rigged?<>
   {[-1,1].map(side=>{
    const left=side===-1,pivotX=left?38:62;
    const legAngle=step*side*11;
    const kneeAngle=walk?Math.max(0,Math.sin(t+side*.8))*side*18:0;
    const l=left?23:50,r=left?50:23;
    const thighL=left?(fugitive?33:29):50,thighR=left?50:(fugitive?35:31);
    return <div key={`leg${side}`} style={{position:'absolute',inset:0,transformOrigin:`${pivotX}% ${hip}%`,transform:`rotate(${legAngle}deg)`}}>
      <Part src={src} clip={rect(hip,thighR,100-knee,thighL)} pivot={`${pivotX}% ${hip}%`}/>
      <Part src={src} clip={rect(knee-1,r,0,l)} pivot={`${pivotX}% ${knee}%`} angle={kneeAngle}/>
    </div>;
   })}
   <Part src={src} clip={fugitive?`polygon(34% ${head-2}%,66% ${head-2}%,67% 55%,64.5% 61%,64.5% ${hip+2}%,33% ${hip+2}%)`:`polygon(33% ${head-2}%,67% ${head-2}%,70% ${hip+2}%,29% ${hip+2}%)`} pivot={`50% ${hip}%`}/>
   {[-1,1].map(side=>{
    const left=side===-1,elbow=soldier?39:55;
    const upper=raise*(-side*54)+step*(-side*13)+gesture*(-side*12);
    const lower=raise*(-side*77)+(walk?Math.sin(t+side)*5:gesture*side*10);
    const sx=left?35:67,ex=left?24:76;
    const clip=left?`polygon(15% ${shoulders}%,36% ${shoulders-1}%,34% 76%,12% 76%)`:`polygon(66% ${shoulders-1}%,84% ${shoulders}%,87% 76%,67% 76%)`;
    return <div key={`arm${side}`} style={{position:'absolute',inset:0,transformOrigin:`${sx}% ${shoulders}%`,transform:`rotate(${upper}deg)`,clipPath:undefined}}>
      <div style={{position:'absolute',inset:0,clipPath:clip}}><Part src={src} clip={rect(shoulders,0,100-elbow,0)} pivot={`${sx}% ${shoulders}%`}/></div>
      <div style={{position:'absolute',inset:0,transformOrigin:`${ex}% ${elbow}%`,transform:`rotate(${lower}deg)`}}><Img src={src} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:fugitive?(left?'polygon(18% 54%,34% 54%,33% 74%,19% 74%)':'polygon(66% 54%,80% 54%,80% 74%,67% 74%)'):(left?'polygon(16% 38%,30% 38%,29% 53%,29% 63%,16% 63%)':'polygon(69% 38%,83% 38%,83% 64%,70% 64%)')}}/></div>
    </div>;
   })}
   <Part src={src} clip={rect(0,16,100-head,15)} pivot={`50% ${head-1}%`} angle={headAngle}/>
  </>:<>
   <Part src={src} clip={rect(head-2,0,0,0)} pivot="50% 78%" angle={gesture*Math.sin(frame*.09)*.8}/>
   <Part src={src} clip={rect(0,0,100-head,0)} pivot={`50% ${head-1}%`} angle={headAngle+gesture*2}/>
  </>}
 </div>;
};
export const KneelingActor:React.FC<{x:number;top:number;width:number;frame:number;sweep:number}>=({x,top,width,frame,sweep})=>{
 const swing=Math.sin(sweep*Math.PI*4)*7;
 return <div style={{position:'absolute',left:x,top,width,height:width*.66,transform:`rotate(${Math.sin(frame*.06)*.6}deg)`,transformOrigin:'40% 85%',filter:'drop-shadow(0 10px 9px rgba(0,0,0,.3))'}}>
  <Img src={art('kneeling')} style={{width:'100%',height:'100%',objectFit:'contain',clipPath:'inset(0 27% 0 0)'}}/>
  <Img src={art('kneeling')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:'inset(0 0 0 70%)',transform:`rotate(${swing}deg) translateX(${Math.sin(sweep*Math.PI*4)*9}px)`,transformOrigin:'70% 66%'}}/>
 </div>;
};
export const Swimmer:React.FC<{x:number;y:number;width:number;frame:number}>=({x,y,width,frame})=>{
 const a=Math.sin(frame*.18)*16,b=-Math.sin(frame*.18)*14;
 return <div style={{position:'absolute',left:x,top:y,width,height:width*819/1920,transform:`translateY(${Math.sin(frame*.18)*5}px) rotate(${Math.sin(frame*.09)*1.8}deg)`}}>
  <Img src={art('young-swimmer')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:'polygon(40% 0,77% 0,77% 45%,70% 45%,70% 100%,14% 100%,14% 80%,34% 64%)'}}/>
  <Img src={art('young-swimmer')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:'polygon(69% 46%,100% 46%,100% 82%,69% 82%)',transform:`rotate(${a}deg)`,transformOrigin:'70% 54%'}}/>
  <Img src={art('young-swimmer')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',clipPath:'polygon(0 20%,44% 20%,36% 63%,26% 84%,0 88%)',transform:`rotate(${b}deg)`,transformOrigin:'41% 32%'}}/>
 </div>;
};
export const progress=(f:number,start:number,end:number)=>interpolate(f,[start,end],[0,1],clamp);
