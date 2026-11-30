// An ice strip coats only the ground. At a ledge the paws can still overlap
// that ground even when the dog's center is just beyond its visible end.
export function isIceAt(course,surface,x){
 if(surface?.kind!=='ground'||!course.ice?.length)return false;
 const foot=Math.max(surface.x,Math.min(surface.end-.000001,x));
 return course.ice.some(([a,b])=>foot>=a&&foot<b&&a<surface.end&&b>surface.x);
}
export function floorHeight(s,x){
 const t=Math.max(0,Math.min(1,(x-s.x)/(s.end-s.x)));
 return s.y+((s.to??s.y)-s.y)*t;
}
export function movingPose(s,time){
 const m=s.motion;
 const wave=Math.sin(time*Math.PI*2/m.period+m.phase);
 return {x:s.x+m.dx*wave,end:s.end+m.dx*wave,y:s.y+m.dy*wave,kind:s.kind};
}
export function trapPose(h,time){
 if(h.kind==='rock'||h.kind==='icicle'){
   const clock=(time+h.phase*h.period/(2*Math.PI))%h.period;
   const start=15+h.radius, end=(h.impactY??320)-h.radius;
   const warn=.68, gravity=795;
   const duration=Math.sqrt(2*(end-start)/gravity);
   if(clock<warn)return {x:h.x,y:start,stage:'warning',progress:clock/warn};
   const elapsed=clock-warn;
   if(elapsed<duration)return {x:h.x,y:start+.5*gravity*elapsed*elapsed,stage:'fall',progress:elapsed/duration};
   const age=elapsed-duration;
   return {x:h.x,y:end,stage:age<.32&&h.impactY!==null?'impact':'rest',progress:Math.min(1,age/.32)};
 }
 const a=time*Math.PI*2/h.period+h.phase;
 if(h.kind==='pendulum'){
   const angle=Math.sin(a)*.83;
   return {x:h.x+Math.sin(angle)*h.travel,y:h.y-h.travel+Math.cos(angle)*h.travel};
 }
 return {x:h.x,y:h.y+Math.sin(a)*h.travel};
}
export function crosswind(course,x){
 for(const [a,b,speed] of course.gusts||[]){
   if(x>=a&&x<=b)return speed*Math.min(1,(x-a)/22,(b-x)/22);
 }
 return 0;
}

export function trapTouches(h,q,p){
 if(q.stage&&q.stage!=='fall')return false;
 const dx=Math.max(0,Math.abs(p.x-q.x)-8);
 if(h.kind==='icicle'){
   const top=q.y-h.radius,tip=q.y+h.radius;
   const overlapTop=Math.max(top,p.y-29);
   if(overlapTop>=tip||p.y<=top)return false;
   return dx<(tip-overlapTop)*.5;
 }
 const dy=Math.max(0,p.y-29-q.y,q.y-p.y);
 return dx*dx+dy*dy<h.radius*h.radius;
}
