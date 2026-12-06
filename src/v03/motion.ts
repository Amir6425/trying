export type Point={x:number;y:number};
export const shoulder:Point={x:390,y:720};
export const hinge:Point={x:530,y:850};
export const ease=(t:number)=>{const a=Math.max(0,Math.min(1,t));return a*a*(3-2*a);};
export const lidAngle=(frame:number)=>ease((frame-24)/54)*82*Math.PI/180;
export const ring=(frame:number):Point=>{
 const a=lidAngle(frame);return {x:hinge.x-150*Math.cos(a)+8*Math.sin(a),y:hinge.y-150*Math.sin(a)-8*Math.cos(a)};
};
/** Closed-form two-link IK: the hand follows the physical ring, never a separate animation. */
export const arm=(frame:number)=>{
 const hand=ring(frame),dx=hand.x-shoulder.x,dy=hand.y-shoulder.y;
 const length=82,d=Math.hypot(dx,dy);
 const a=Math.atan2(dy,dx)-Math.acos(Math.max(-1,Math.min(1,d/(length*2))));
 return {shoulder,elbow:{x:shoulder.x+Math.cos(a)*length,y:shoulder.y+Math.sin(a)*length},hand,length};
};
