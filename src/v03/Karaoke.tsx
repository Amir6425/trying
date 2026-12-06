import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT_NUM} from '../fonts';
import cues from './karaoke.json';
export const Karaoke:React.FC=()=>{
 const frame=useCurrentFrame();
 const cue=cues.find(c=>frame>=c.startFrame&&frame<c.displayEndFrame);
 if(!cue)return null;
 const active=cue.words.findIndex(w=>frame>=w.startFrame&&frame<w.endFrame);
 return <div dir="rtl" style={{position:'absolute',top:1380,left:82,right:82,fontFamily:FONT_NUM,fontSize:48,lineHeight:1.55,textAlign:'center',color:'#f4f1de',textShadow:'0 3px 4px #070d18',whiteSpace:'normal'}}>
  {cue.words.map((word,i)=><React.Fragment key={i}><span data-active={active===i} style={{color:active===i?'#ffd43b':'#f4f1de'}}>{word.text}</span>{i<cue.words.length-1?' ':null}</React.Fragment>)}
 </div>;
};
