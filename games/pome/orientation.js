// Browsers that require fullscreen may only enter it from a direct user gesture.
export function landscapeLock(changed,onFullscreenExit){
 const orientation=window.screen.orientation;
 const supported=navigator.maxTouchPoints>0&&typeof orientation?.lock==='function';
 const root=document.documentElement;
 let state='idle',generation=0,session=false,ownsFullscreen=false;
 const canExpand=()=>document.fullscreenEnabled&&typeof root.requestFullscreen==='function';
 function set(next){state=next;changed()}
 function unlock(){
   try{orientation?.unlock?.()}catch{}
 }
 async function attempt(expand){
   const token=++generation;
   set('pending');
   try{
     if(expand&&!document.fullscreenElement){
       await root.requestFullscreen();
       if(token!==generation){
         if(!session&&document.fullscreenElement===root)await document.exitFullscreen();
         return;
       }
       ownsFullscreen=true;
     }
     await orientation.lock('landscape');
     if(token===generation)set('locked');
     else if(!session)unlock();
   }catch(error){
     if(token!==generation)return;
     const fullscreenMayHelp=!expand&&canExpand()&&!document.fullscreenElement&&
       ['SecurityError','NotAllowedError','InvalidStateError'].includes(error.name);
     set(fullscreenMayHelp?'offer':expand?'fallback':'unavailable');
     if(expand&&ownsFullscreen){
       ownsFullscreen=false;
       if(document.fullscreenElement===root)await document.exitFullscreen().catch(()=>{});
     }
   }
 }
 document.addEventListener('fullscreenchange',()=>{
   if(ownsFullscreen&&document.fullscreenElement!==root){
     ownsFullscreen=false;++generation;unlock();set('offer');onFullscreenExit();
   }
 });
 return {
   get state(){return state},
   enter(){
     session=true;
     if(supported&&state==='idle')void attempt(false);
   },
   expand(){if(session&&state==='offer')void attempt(true)},
   leave(){
     if(!session)return;
     session=false;++generation;
     if(state==='locked'||state==='pending')unlock();
     if(ownsFullscreen&&document.fullscreenElement===root){
       ownsFullscreen=false;void document.exitFullscreen().catch(()=>{});
     }
     set('idle');
   }
 };
}
