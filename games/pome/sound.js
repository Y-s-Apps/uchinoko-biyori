let ctx,master,next=0,beat=0;
export function unlock(){try{
 if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.12;master.connect(ctx.destination)}
 if(ctx.state!=='running')ctx.resume().catch(()=>{});
}catch{}}
function tone(freq,delay,len,amp,type='sine',end=freq){
 if(!ctx||ctx.state!=='running')return;
 const osc=ctx.createOscillator(),env=ctx.createGain(),t=ctx.currentTime+delay;
 osc.type=type;osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(end,t+len);
 env.gain.setValueAtTime(.001,t);env.gain.exponentialRampToValueAtTime(amp,t+.012);env.gain.exponentialRampToValueAtTime(.001,t+len);
 osc.connect(env);env.connect(master);osc.start(t);osc.stop(t+len+.01);
}
export function sound(key){
 if(key==='jump'||key==='float')tone(305,0,.15,.35,'triangle',610);
 if(key==='biscuit'){tone(784,0,.1,.36);tone(1047,.08,.13,.32)}
 if(key==='land')tone(118,0,.055,.16,'triangle',58);
 if(key==='stomp')tone(330,0,.12,.32,'triangle',710);
 if(key==='return'||key==='bump')tone(210,0,.18,.27,'triangle',100);
 if(key==='armor')tone(160,0,.08,.28,'triangle',125);
 if(key==='keeperHit'){tone(190,0,.12,.4,'triangle',380);tone(540,.10,.16,.3)}
 if(key==='keeperClear')[392,523,659,784].forEach((n,i)=>tone(n,i*.10,.22,.34,'triangle'));
 if(key==='home')[523,659,784,659,523].forEach((n,i)=>tone(n,i*.22,.65,.31));
 if(key==='goal')[523,659,784,988,1047].forEach((n,i)=>tone(n,i*.1,.32,.42,'triangle'));
}
const songs=[[64,67,71,0,69,67,64,62,60,64,67,0,62,65,64,0],[69,0,72,76,74,0,72,67,65,0,69,72,67,0,64,0]];
const themes={
 meadow:[songs[0],.34,0],valley:[songs[1],.34,0],
 cavern:[[55,0,62,63,0,58,62,0,53,0,60,62,0,58,55,0],.38,0],
 fortress:[[57,64,60,64,0,62,65,62,55,62,59,62,0,60,64,0],.27,0],
 village:[[67,0,71,74,0,69,67,0,64,0,67,71,69,0,66,0],.37,0],
 woodland:[[64,67,72,67,69,0,67,64,62,65,69,65,67,0,64,0],.29,0],
 highland:[[62,69,0,67,65,62,0,60,57,64,0,65,62,0,60,0],.32,0],
 snow:[[72,0,79,0,76,74,0,71,69,0,76,0,74,72,0,67],.4,0],
 gust:[[69,72,74,0,72,67,69,0,65,69,72,0,67,65,64,0],.28,0],
 dusk:[[67,71,74,0,72,71,67,64,65,69,72,0,71,67,64,0],.36,0]
};
export function music(time,course){
 if(!ctx||time<next)return;
 const [notes,pace]=themes[course.art];
 const shift=course.art==='fortress'?(course.world-1)%5:0;
 next=time+pace;const n=notes[beat%notes.length];
 if(n)tone(440*Math.pow(2,(n+shift-69)/12),0,pace*.85,.12,course.art==='snow'?'sine':'triangle');
 if(beat%4===0)tone(440*Math.pow(2,(notes[0]+shift-24-69)/12),0,pace*1.65,.12);
 beat++;
}
export function restartMusic(){next=0;beat=0}
