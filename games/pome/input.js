// Pointer capture belongs to each thumb independently. Releasing outside either control is safe.
export function controls(pad,jump,enabled){
 const left=pad.querySelector('#left'),right=pad.querySelector('#right');
 let motion=null,button=null;
 const input={direction:0,jump:false,pressed:false};
 function directionAt(e){
   const r=pad.getBoundingClientRect();
   input.direction=e.clientX<r.left-20||e.clientX>r.right+20||e.clientY<r.top-25||e.clientY>r.bottom+25?0:e.clientX<r.left+r.width/2?-1:1;
   left.classList.toggle('held',input.direction<0);right.classList.toggle('held',input.direction>0);
 }
 const paint=()=>{left.classList.toggle('held',input.direction<0);right.classList.toggle('held',input.direction>0)};
 // Keyboard (added 2026-12-01 so the game can be played on a computer): ← → or A D run, Space / ↑ / W / Z jump.
 // The keys share the thumbs' input state; a thumb that is down wins, and the newest direction key wins over an older one.
 const DIR={arrowleft:-1,a:-1,arrowright:1,d:1},UP=[' ','spacebar','arrowup','w','z'],keys=new Set();
 const keyDirection=()=>{let d=0;for(const k of keys)if(k in DIR)d=DIR[k];return d};
 const keyJump=()=>UP.some(k=>keys.has(k));
 document.addEventListener('keydown',e=>{
   const k=(e.key||'').toLowerCase();
   if(!(k in DIR)&&!UP.includes(k))return;
   if(!enabled()||e.ctrlKey||e.metaKey||e.altKey)return;
   e.preventDefault();
   if(e.repeat)return;
   keys.delete(k);keys.add(k);
   if(k in DIR){if(motion===null){input.direction=keyDirection();paint()}}
   else if(button===null){input.jump=true;input.pressed=true;jump.classList.add('held')}
 });
 document.addEventListener('keyup',e=>{
   if(!keys.delete((e.key||'').toLowerCase()))return;
   e.preventDefault();
   if(motion===null){input.direction=keyDirection();paint()}
   if(button===null&&!keyJump()){input.jump=false;jump.classList.remove('held')}
 });
 pad.onpointerdown=e=>{if(!enabled()||motion!==null)return;e.preventDefault();motion=e.pointerId;pad.setPointerCapture(motion);directionAt(e)};
 pad.onpointermove=e=>{if(e.pointerId===motion)directionAt(e)};
 jump.onpointerdown=e=>{if(!enabled()||button!==null)return;e.preventDefault();button=e.pointerId;jump.setPointerCapture(button);input.jump=true;input.pressed=true;jump.classList.add('held')};
 function end(e){
   if(e.pointerId===motion){motion=null;input.direction=keyDirection();paint()}
   if(e.pointerId===button){button=null;input.jump=keyJump();jump.classList.toggle('held',input.jump)}
 }
 for(const el of [pad,jump])for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,end);
 function reset(){
   for(const [el,id] of [[pad,motion],[jump,button]])if(id!==null&&el.hasPointerCapture(id))el.releasePointerCapture(id);
   motion=button=null;keys.clear();input.direction=0;input.jump=input.pressed=false;
   for(const el of [left,right,jump])el.classList.remove('held');
 }
 return {input,reset};
}
