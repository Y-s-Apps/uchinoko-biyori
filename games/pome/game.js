import {keeperIntroVisible} from './guardians.js';
import {landscapeLock} from './orientation.js';
import {courses,worlds,tuning} from './courses.js';
import {advance,newRun} from './physics.js';
import {renderer,prepareBackground} from './render.js';
import {controls} from './input.js';
import {unlock,sound,music,restartMusic} from './sound.js';

const $=s=>document.querySelector(s);
const screen=renderer($('#worldcanvas')),modal=$('#dialog'),portrait=matchMedia('(orientation: portrait)');
let rotated=false,layoutFrame=0;
const lock=landscapeLock(updateLockOption,()=>pause());
let mode='home',selectedWorld=1,worldPage=0,level=0,run=null,last=0,carry=0,frame=0;
function read(key,fallback){try{return JSON.parse(localStorage.getItem('pome.'+key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem('pome.'+key,JSON.stringify(value))}catch{}}
const clear=new Set();
function loadClears(){
 const saved=read('courses',[]);
 for(const c of courses){
   if((Array.isArray(saved)&&saved.includes(c.id))||read('clear.'+c.id,false)===true)clear.add(c.id);
 }
}
function firstUncleared(){return courses.findIndex(c=>!clear.has(c.id))}
function updateStart(){
 const i=firstUncleared();
 $('#begin span').textContent=i>0?'つづきから':'はじめから';
 $('#begin').setAttribute('aria-label',i>0?'つづきから '+courses[i].id:'はじめから');
}
loadClears();updateStart();
const allowLookahead=()=>!navigator.connection?.saveData;
addEventListener('load',()=>{
 if(mode==='home'&&allowLookahead())prepareBackground(courses[Math.max(0,firstUncleared())].art,true);
},{once:true});
addEventListener('storage',e=>{if(e.key==='pome.courses'||e.key?.startsWith('pome.clear.')){loadClears();updateStart();if(mode==='worlds'||mode==='courses')show()}});
const {input,reset}=controls($('#pad'),$('#jump'),()=>mode==='play'&&!portrait.matches);
const drift=$('.motes');
for(const [x,y,delay] of [[31,55,-3],[42,49,-8],[53,36,-2],[22,75,-5],[9,44,-7],[46,67,-1]]){const e=document.createElement('i');e.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:'+delay+'s';drift.append(e)}
function stop(){cancelAnimationFrame(frame);frame=0;last=0;carry=0;reset()}
function home(){stop();lock.leave();rotated=false;updateStart();$('#ending').hidden=true;mode='home';modal.close();$('#game').hidden=true;$('#home').hidden=false;run=null}
function start(i){
 if(portrait.matches)return;
 stop();unlock();modal.close();$('#ending').hidden=true;level=i;run=newRun(courses[i]);restartMusic();
 $('#home').hidden=true;$('#game').hidden=false;$('#hudnum').textContent=run.course.id;$('#hudname').textContent=run.course.title;
 const started=run,next=courses[i+1];
 prepareBackground(started.course.art).then(ready=>{
   if(ready&&run===started&&next&&next.art!==started.course.art&&allowLookahead())prepareBackground(next.art,true);
 });
 updateGuidance();
 $('#biscount').textContent='0';screen.reset();screen.draw(run);resume();
}
function resume(){
 if(portrait.matches||document.hidden)return;
 stop();rotated=false;lock.enter();unlock();mode='play';modal.close();frame=requestAnimationFrame(loop);
}
function loop(t){
 if(mode!=='play')return;
 if(portrait.matches||document.hidden){pause();return}
 const dt=last?Math.max(0,Math.min((t-last)/1000,.06)):0;last=t;carry+=dt;
 while(carry>=tuning.step){
 const events=advance(run,input,tuning.step);input.pressed=false;carry-=tuning.step;
 for(const ev of events){sound(ev);if(ev==='biscuit')$('#biscount').textContent=run.picked.size}
 if(run.finished){
   screen.draw(run);
   // Independent completion records survive simultaneous clears in different tabs.
   write('clear.'+run.course.id,true);loadClears();clear.add(run.course.id);write('courses',[...clear]);stop();
   if(run.course.id==='8-4'){approachHome();return}
   mode='clear';show();return;
 }
 }
 music(run.time,run.course);screen.draw(run);
 updateGuidance();
 frame=requestAnimationFrame(loop);
}
function updateGuidance(){
 const a=run.course.arena,k=run.keeper,duel=$('#duel');
 const inDuel=!!k&&k.active&&k.hp>0;
 const intro=keeperIntroVisible(run);
 $('#game').classList.toggle('in-duel',inDuel);
 if(duel.hidden===intro)duel.hidden=!intro;
 if(intro){
   const name=$('#keeper-name'),health=$('#keeper-health'),tip=$('#keeper-tip');
   if(name.textContent!==a.name)name.textContent=a.name;
   const hearts='◆'.repeat(k.hp)+'◇'.repeat(a.hits-k.hp);
   if(health.textContent!==hearts)health.textContent=hearts;
   if(tip.textContent!==a.hint)tip.textContent=a.hint;
 }
 const canvas=$('#worldcanvas');
 const label=inDuel?a.name+'　残り体力 '+k.hp+'／'+a.hits:run.course.title;
 if(canvas.getAttribute('aria-label')!==label)canvas.setAttribute('aria-label',label);
 const hint=inDuel?'':run.recovery>0?'もう一度、足元を見て進もう':run.course.hints.find(([a,b])=>run.x>=a&&run.x<=b)?.[2]||'';
 if($('#hint').textContent!==hint)$('#hint').textContent=hint;
}
function approachHome(){
 if(portrait.matches||document.hidden)return;
 rotated=false;stop();modal.close();mode='homeward';$('#hint').textContent='おうちが見えた！';
 const walk=t=>{
   if(mode!=='homeward')return;
   if(portrait.matches||document.hidden){pause();return}
   const dt=last?Math.min((t-last)/1000,.05):0;last=t;
   run.time+=dt;run.x=Math.min(run.course.goal+90,run.x+dt*62);
   run.vx=62;run.facing=1;run.grounded=true;screen.draw(run);
   if(run.x>=run.course.goal+90){
     stop();lock.leave();mode='ending';$('#game').hidden=true;$('#ending').hidden=false;sound('home');return;
   }
   frame=requestAnimationFrame(walk);
 };
 frame=requestAnimationFrame(walk);
}
function pause(){
 if(portrait.matches&&run){
   if(['play','pause','homeward','homewardPause'].includes(mode))rotated=true;
   $('#rotate-note').hidden=!rotated;
 }
 if(mode==='play'||mode==='homeward'){
   const walking=mode==='homeward';
   stop();run.buffer=0;
   mode=walking?'homewardPause':'pause';show();
 }
}
const dialogInner=modal.querySelector('.dialoginner');
function fitPanel(){
 if(!modal.open)return;
 const scale=Math.min(1,modal.clientHeight/dialogInner.offsetHeight);
 dialogInner.style.setProperty('--panel-scale',String(scale));
}
new ResizeObserver(fitPanel).observe(dialogInner);
new ResizeObserver(fitPanel).observe(modal);
function panel(tag,title,copy,actions){
 modal.dataset.panel=mode;
 $('#dialogtag').textContent=tag;$('#dialogtitle').textContent=title;$('#dialogbody').innerHTML=copy;
 const row=$('#actions');row.replaceChildren();
 for(const [label,fn] of actions){const b=document.createElement('button');b.className='action';b.textContent=label;b.onclick=fn;row.append(b)}
 if(!portrait.matches&&!modal.open)modal.showModal();
 fitPanel();
}
function updateLockOption(){
 const button=$('#lock-option'),note=$('#lock-note');
 if(!button||!note)return;
 button.hidden=lock.state!=='offer';
 note.hidden=lock.state!=='fallback';
 button.onclick=()=>lock.expand();
}
function chooseWorld(){
 home();worldPage=Math.floor((selectedWorld-1)/4);mode='worlds';show();
}
function worldMenu(){
 const cards=worlds.slice(worldPage*4,worldPage*4+4).map(w=>{
   const levels=courses.filter(c=>c.world===w.id);
   const count=levels.filter(c=>clear.has(c.id)).length;
   return `<button class="worldcard" data-world="${w.id}" aria-label="ワールド ${w.id}　${w.name}">
     <img src="art/cards/${w.art}.webp" alt=""><span class="world">WORLD ${w.id}</span>
     <span class="cardlabel"><strong>${w.name}</strong><small>${count} / ${levels.length} クリア</small></span></button>`;
 });
 const switchPage=()=>{worldPage=1-worldPage;show()};
 panel('WORLD SELECT','ワールド選択','<div class="worldgrid">'+cards.join('')+'</div>',
   [[worldPage===0?'ワールド 5〜8 へ':'ワールド 1〜4 へ',switchPage],['タイトルへ',home]]);

}
function courseMenu(){
 const w=worlds.find(w=>w.id===selectedWorld);
 const cards=courses.filter(c=>c.world===w.id).map(c=>{
   const done=clear.has(c.id);
   return `<button class="courseentry" data-course="${c.id}" ${done?'':'disabled'}>
     <b>${c.id}</b><span>${c.title}</span><small>${done?'▶ 遊ぶ':'未クリア'}</small></button>`;
 });
 panel('WORLD '+w.id,'ワールド '+w.id+'　'+w.name,cards.join(''),[['ワールド選択へ',chooseWorld]]);
}
$('#dialogbody').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(mode==='worlds'&&b.dataset.world){
   selectedWorld=Number(b.dataset.world);mode='courses';show();
 }else if(mode==='courses'&&clear.has(b.dataset.course)){
   const i=courses.findIndex(c=>c.id===b.dataset.course&&c.world===selectedWorld);
   if(i>=0)start(i);
 }
};
function show(){
 if(portrait.matches){modal.close();return}
 if(mode==='worlds')worldMenu();
 if(mode==='courses')courseMenu();
 if(mode==='help')panel('HOW TO PLAY','あそびかた',
 '<p>木の葉を追って、丘の上のおうちへ。青い屋根の道しるべをくぐるとクリア！</p><p><b>← →</b>　押し続けると走るよ。指を滑らせて方向転換。</p><p><b>ジャンプ</b>　短く押すと低く、長押しで高く。</p><p><b>綿毛の風</b>　押すと上昇、離すとゆっくり下降。</p>'+
 (navigator.maxTouchPoints>0?'':'<p><b>キーボード</b>　← → で走る、スペースでジャンプ。</p>'),[['ホーム画面に追加',()=>{mode='install';show()}],['タイトルへ',home]]);
 if(mode==='install')panel('HOME SCREEN','ホーム画面に追加',
   '<p><b>iPhone・Safari</b><br>共有メニューから「ホーム画面に追加」→「追加」。「Webアプリとして開く」があればオンにします。</p>'+
   '<p><b>Android・Chrome</b><br>右上の ⋮ から「ホーム画面に追加」または「アプリをインストール」を選び、画面の案内に従います。</p>',
   [['あそびかたへ',()=>{mode='help';show()}],['タイトルへ',home]]);
 if(mode==='homewardPause')panel('PAUSE','ひとやすみ','<p>丘の上のおうちまで、あと少し。</p>',[['つづける',approachHome]]);
 if(mode==='pause'){
   panel('PAUSE',rotated?'一時停止中':'ひとやすみ','<p>'+run.course.id+'　'+run.course.title+'</p>'+
     '<button type="button" id="lock-option" hidden>全画面で横向きに固定</button>'+
     '<p id="lock-note" role="status" hidden>この環境では縦向きにすると一時停止します。</p>',
 [['つづける',resume],['このコースをやり直す',()=>start(level)],['タイトルへ',home]]);
   updateLockOption();
 }
 if(mode==='clear'){
   const actions=[['もう一度遊ぶ',()=>start(level)],['コース選択へ',chooseWorld]];
   if(level+1<courses.length)actions.unshift(['次のコースへ',()=>start(level+1)]);
   panel('COURSE CLEAR!','コースクリア！','<p>'+run.course.id+'　'+run.course.title+'</p><p>骨形ビスケット　<b>'+run.picked.size+' / '+run.course.biscuits.length+'</b></p>',actions);
 }
}
$('#help').onclick=()=>{unlock();mode='help';show()};
$('#pause').onclick=pause;
$('#begin').onclick=()=>start(Math.max(0,firstUncleared()));
$('#endhome').onclick=home;
$('#endcourses').onclick=()=>{selectedWorld=8;chooseWorld()};
$('#choose').onclick=chooseWorld;
modal.addEventListener('cancel',e=>e.preventDefault());
function layout(){
 if(portrait.matches){
   pause();modal.close();
   $('#rotate-note').hidden=!rotated;
   return;
 }
 if(run&&!$('#game').hidden&&screen.size())screen.draw(run);
 if(!modal.open)show();else fitPanel();
}
function viewportChanged(){
 if(portrait.matches)layout(); // Release both thumbs before the next simulation tick.
 if(!layoutFrame)layoutFrame=requestAnimationFrame(()=>{
   layoutFrame=0;layout();
 });
}
addEventListener('resize',viewportChanged);
window.visualViewport?.addEventListener('resize',viewportChanged);
new ResizeObserver(viewportChanged).observe($('#game'));
if(portrait.addEventListener)portrait.addEventListener('change',viewportChanged);else portrait.addListener(viewportChanged);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else viewportChanged()});
addEventListener('blur',pause);
addEventListener('pagehide',()=>{pause();lock.leave()});
addEventListener('pageshow',viewportChanged);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
