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
 pad.onpointerdown=e=>{if(!enabled()||motion!==null)return;e.preventDefault();motion=e.pointerId;pad.setPointerCapture(motion);directionAt(e)};
 pad.onpointermove=e=>{if(e.pointerId===motion)directionAt(e)};
 jump.onpointerdown=e=>{if(!enabled()||button!==null)return;e.preventDefault();button=e.pointerId;jump.setPointerCapture(button);input.jump=true;input.pressed=true;jump.classList.add('held')};
 function end(e){
   if(e.pointerId===motion){motion=null;input.direction=0;left.classList.remove('held');right.classList.remove('held')}
   if(e.pointerId===button){button=null;input.jump=false;jump.classList.remove('held')}
 }
 for(const el of [pad,jump])for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,end);
 function reset(){
   for(const [el,id] of [[pad,motion],[jump,button]])if(id!==null&&el.hasPointerCapture(id))el.releasePointerCapture(id);
   motion=button=null;input.direction=0;input.jump=input.pressed=false;
   for(const el of [left,right,jump])el.classList.remove('held');
 }
 return {input,reset};
}
