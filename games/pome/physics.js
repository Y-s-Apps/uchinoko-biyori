import {newKeeper,keeperStep} from './guardians.js';
import {tuning as k} from './courses.js';
import {encounter,spawnEnemies} from './enemies.js';
import {isIceAt,floorHeight,movingPose,trapPose,trapTouches,crosswind} from './terrain.js';
export const moveToward=(a,b,n)=>a<b?Math.min(a+n,b):Math.max(a-n,b);
// Matching ground edges share a single walkable top. Only exposed edges have side walls.
function groundJoins(surfaces){
  return surfaces.map(s=>{
    if(s.kind!=='ground')return null;
    const left=surfaces.findIndex(a=>a.kind==='ground'&&a.end===s.x&&(a.to??a.y)===s.y);
    const right=surfaces.findIndex(b=>b.kind==='ground'&&b.x===s.end&&b.y===(s.to??s.y));
    return {left,right};
  });
}
export function newRun(course){
  return {course,keeper:newKeeper(course.arena),collapseAt:[],joins:groundJoins(course.surfaces),surfaces:course.surfaces.map(s=>s.motion?movingPose(s,0):s),support:0,
    skidding:false,checkpoint:{x:80,y:194,support:0},returns:0,enemies:spawnEnemies(course),recovery:0,x:80,y:194,vx:0,vy:0,grounded:true,wind:false,facing:1,
    land:0,hold:0,buffer:0,coyote:k.coyoteTime,time:0,picked:new Set(),finished:false};
}
export function advance(p,input,dt){
  const c=p.course, events=[];
  if(p.finished)return events;
  p.time+=dt; p.land=Math.max(0,p.land-6*dt);
  p.recovery=Math.max(0,p.recovery-dt);
  const oldFoot=p.support,prevX=p.x;
  for(let i=0;i<c.surfaces.length;i++){
    const s=c.surfaces[i];
    if(!s.motion)continue;
    const next=movingPose(s,p.time),previous=p.surfaces[i];
    if(p.grounded&&oldFoot===i){p.x+=next.x-previous.x;p.y+=next.y-previous.y}
    p.surfaces[i]=next;
  }
  const icy=p.grounded&&isIceAt(c,p.surfaces[oldFoot],p.x);
  const dir=p.recovery>.35?0:input.direction;
  if(dir){
    if(!p.vx)p.vx=dir*(icy?k.iceStartSpeed:k.startSpeed);
    const turning=dir*p.vx<0;
    const rate=turning?(icy?k.iceTurnAcceleration:k.turnAcceleration):(icy?k.iceAcceleration:k.acceleration);
    p.vx=moveToward(p.vx,dir*k.runSpeed,dt*rate);p.facing=dir;
  }else p.vx=moveToward(p.vx,0,(icy?k.iceBrake:k.brake)*dt);
  p.x=Math.max(k.halfWidth,Math.min(c.end,p.x+(p.vx+crosswind(c,p.x))*dt));
  // Ground has solid sides. Elevated paths are one-way so both grassy routes remain accessible.
  const side=(s,top,bottom,join)=>{
    if(p.y<=top+.01||p.y-k.bodyHeight>=bottom)return;
    if((!join||join.left<0)&&prevX+k.halfWidth<=s.x+.01&&p.x+k.halfWidth>s.x){p.x=s.x-k.halfWidth;p.vx=0}
    if((!join||join.right<0)&&prevX-k.halfWidth>=s.end-.01&&p.x-k.halfWidth<s.end){p.x=s.end+k.halfWidth;p.vx=0}
  };
  for(let i=0;i<p.surfaces.length;i++){
    const s=p.surfaces[i];
    if(s.kind==='ground')side(s,p.x>=prevX?s.y:(s.to??s.y),400,p.joins[i]);
  }
  for(const b of c.branches)side(b,-100,b.bottom);
  p.wind=c.winds.some(([a,b])=>p.x>=a&&p.x<=b);
  if(input.pressed)p.buffer=k.jumpBuffer;else p.buffer=Math.max(0,p.buffer-dt);
  p.coyote=p.grounded?k.coyoteTime:Math.max(0,p.coyote-dt);
  const wasGround=p.grounded, oldY=p.y;
  if(p.wind){
    p.vy=moveToward(p.vy,input.jump?-k.floatRise:k.floatFall,k.floatResponse*dt);
    if(input.jump&&wasGround)events.push('float');
    p.buffer=0;
  }else{
    if(p.buffer>0&&p.coyote>0){
      const spring=wasGround&&p.surfaces[oldFoot]?.kind==='spring';
      p.vy=spring?-k.springJumpSpeed:-k.jumpSpeed;p.hold=0;p.buffer=0;p.coyote=0;events.push('jump');
    }
    if(!input.jump&&p.vy < -k.cutSpeed)p.vy=-k.cutSpeed;
    p.hold+=dt;p.vy+=((input.jump&&p.vy<0&&p.hold<k.maxHold)?k.risingGravity:k.gravity)*dt;
  }
  p.y+=p.vy*dt;p.grounded=false;p.support=-1;
  if(p.y<k.ceiling){p.y=k.ceiling;p.vy=Math.max(0,p.vy)}
  const overlaps=s=>p.x+k.halfWidth>s.x+.01&&p.x-k.halfWidth<s.end-.01;
  if(p.vy<0)for(const b of c.branches){
    if(overlaps(b)&&oldY-k.bodyHeight>=b.bottom-.01&&p.y-k.bodyHeight<b.bottom){
      p.y=b.bottom+k.bodyHeight;p.vy=0;
    }
  }
  let floor=Infinity;
  for(let i=0;i<p.surfaces.length;i++){
    const s=p.surfaces[i],join=p.joins[i];
    if(s.kind==='crumble'&&p.collapseAt[i]&&p.time>=p.collapseAt[i]){
      const inside=overlaps(s)&&p.y>s.y-1&&p.y-k.bodyHeight<s.y+8;
      if(p.time<p.collapseAt[i]+1.8||inside)continue;
      p.collapseAt[i]=0;
    }
    if(!overlaps(s))continue;
    // Use the centre of the paws across a seamless join and their full width at a ledge.
    if(join&&((p.x<s.x&&join.left>=0)||(p.x>=s.end&&join.right>=0)))continue;
    const height=floorHeight(s,p.x);
    const follows=wasGround&&p.vy>=0&&(i===oldFoot||(join&&oldFoot>=0&&(join.left===oldFoot||join.right===oldFoot)));
    let previous=s;
    if(join&&prevX<s.x&&join.left>=0)previous=p.surfaces[join.left];
    else if(join&&prevX>s.end&&join.right>=0)previous=p.surfaces[join.right];
    else if(c.surfaces[i].motion&&oldFoot!==i)previous=movingPose(c.surfaces[i],p.time-dt);
    // A falling dog can cross a rising slope between ticks, even before reaching
    // the height sampled under its paws on the preceding tick.
    const crossed=oldY<=floorHeight(previous,prevX)+.015&&p.y>=height-.001;
    if((follows||crossed)&&height<floor){floor=height;p.support=i}
  }
  if(floor!==Infinity){
    p.y=floor;if(!wasGround&&p.vy>38){p.land=1;events.push('land')}p.vy=0;p.grounded=true;
    const s=p.surfaces[p.support];
    if(s.kind==='crumble'&&!p.collapseAt[p.support])p.collapseAt[p.support]=p.time+.65;
    if((!c.arena||p.x<c.arena.entry)&&c.hazards&&s.kind==='ground'&&p.x>=s.x+35&&p.x<s.end-35&&p.x>p.checkpoint.x+260){
      const safe=crosswind(c,p.x)===0&&!c.hazards.some(h=>Math.abs(h.x-p.x)<(h.travel??h.radius)+72)&&!p.enemies.some(e=>p.x>e.left-65&&p.x<e.right+65);
      if(safe)p.checkpoint={x:p.x,y:p.y,support:p.support};
    }
  }
  let hit=false;
  if(!p.recovery)for(const h of c.hazards||[]){
    if(trapTouches(h,trapPose(h,p.time),p)){hit=true;break}
  }
  const lostDuel=keeperStep(p,oldY,events,dt);
  if(p.y>280||hit||lostDuel){
    if(p.keeper?.active&&p.keeper.hp)p.keeper=newKeeper(c.arena);
    p.x=p.checkpoint.x;p.y=p.checkpoint.y;p.vx=p.vy=p.hold=p.buffer=0;
    p.support=p.checkpoint.support;p.grounded=true;p.wind=false;p.coyote=0;p.land=0;
    p.skidding=false;p.recovery=.65;p.returns++;events.push('return');return events;
  }
  encounter(p,oldY,dt,events);
  p.skidding=p.grounded&&Math.abs(p.vx)>24&&dir*p.vx<=0&&isIceAt(c,p.surfaces[p.support],p.x);
  c.biscuits.forEach(([x,y],i)=>{if(!p.picked.has(i)&&Math.abs(x-p.x)<23&&Math.abs(y-(p.y-20))<25){p.picked.add(i);events.push('biscuit')}});
  if(!p.keeper?.hp&&p.x>=c.goal&&p.grounded){p.finished=true;events.push('goal')}
  return events;
}
