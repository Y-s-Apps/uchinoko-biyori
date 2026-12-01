import {drawKeeper} from './guardians.js';
import {drawDog, strideLength} from './dog.js';
import {tuning} from './courses.js';
import {drawEnemy} from './enemies.js';
import {bank,deck,machine,blowingLeaves,house,stageSupport,crumblingPlanks} from './scenery.js';
const backgrounds=new Map();
export function prepareBackground(id,speculative=false){
 let entry=backgrounds.get(id);
 if(entry&&entry.image.complete&&!entry.image.naturalWidth)entry=null;
 if(!entry){
   const image=new Image();
   image.decoding='async';image.fetchPriority=speculative?'low':'high';
   const loaded=new Promise(resolve=>{
     image.onload=()=>resolve(true);image.onerror=()=>resolve(false);
   });
   image.src='art/'+id+'.webp';
   const ready=image.decode?image.decode().then(()=>true,()=>loaded):loaded;
   entry={image,ready};
 }else if(!speculative)entry.image.fetchPriority='high';
 backgrounds.delete(id);backgrounds.set(id,entry);
 if(backgrounds.size>3)backgrounds.delete(backgrounds.keys().next().value);
 return entry.ready;
}

const hash=n=>{const a=Math.sin(n*42.173+8.25)*31741.9;return a-Math.floor(a)};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function tile(w,h,paint){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;paint(canvas.getContext('2d'));return canvas;
}
const soil=tile(96,70,g=>{
 g.fillStyle='#876748';g.fillRect(0,0,96,70);
 for(let i=0;i<135;i++){const x=hash(i+91)*96|0,y=hash(i-24)*70|0,w=2+(hash(i+43)*7|0);
 g.fillStyle=['#957751','#745c45','#a48657','#665c47','#a18960'][i%5];g.fillRect(x,y,w,2);if(i%4===0)g.fillRect(x+2,y-1,w-2,1)}
});
const turf=tile(96,20,g=>{
 g.fillStyle='#48653e';g.fillRect(0,0,96,8);
 for(let i=0;i<96;i+=3){const h=3+(hash(i+14)*8|0);
 g.fillStyle='#4d663a';g.fillRect(i,2,3,h+4);g.fillStyle='#84a13f';g.fillRect(i,0,3,h);
 g.fillStyle=i%2?'#c1ce59':'#a5c24a';g.fillRect(i,0,3,2);
 if(i%3===0){g.fillStyle='#6d8836';g.fillRect(i+1,4,2,2)}}
});
function wildflower(g,x,y,n,wind,t){
 const seedHead=wind>.3&&n%4===0;
 const stem=(seedHead?12:4)+Math.floor(hash(n)*9);
 const d=Math.round(wind*(1.5+Math.sin(t*3+x*.12)*2.5));
 g.fillStyle='#427144';
 for(let row=0;row<=stem+2;row+=2){
   const bend=Math.round(d*(row/(stem+2))**2);
   g.fillRect(x+bend,y-row,2,2);
 }
 g.fillRect(x-2,y-4,2,1);
 if(seedHead){
   const cx=x+d,cy=y-stem-2;
   g.fillStyle='#d7d4ac';g.fillRect(cx-3,cy-2,6,5);
   g.fillStyle='#fff1c9';g.fillRect(cx-4,cy-1,8,2);g.fillRect(cx-2,cy-4,4,7);
   g.fillStyle='#cdbd80';g.fillRect(cx-1,cy,2,2);
 }else if(n%4){g.fillStyle=n%3?'#fff2c4':'#ffc975';g.fillRect(x+d-2,y-stem-1,5,1);g.fillRect(x+d,y-stem-3,1,5);g.fillStyle='#e5a240';g.fillRect(x+d,y-stem-1,1,1)}
 else {g.fillStyle='#81a250';g.fillRect(x-3,y-3,3,1);g.fillRect(x+1,y-5,2,2)}
}
function ground(g,s,lo,hi,h,winds,t){
 const x=Math.max(s.x,lo),end=Math.min(s.end,hi);if(end<=x)return;
 g.save();g.beginPath();g.rect(x,s.y,end-x,h-s.y);g.clip();
 g.fillStyle=g.createPattern(soil,'repeat');g.fillRect(x,s.y,end-x,h-s.y);
 g.fillStyle='#6c593f';g.fillRect(x,s.y+5,end-x,7);
 for(let a=Math.floor(x/96)*96;a<end;a+=96)g.drawImage(turf,a,s.y);
 g.restore();
 for(let i=Math.floor(x/11);i*11<end;i++){
 const a=Math.floor(i*11+hash(i)*8);if(a<x||a>=end)continue;
 const wind=winds.reduce((strength,[start,stop])=>Math.max(strength,clamp((Math.min(a-start,stop-a)+15)/32,0,1)),0);
 wildflower(g,a,s.y,i,wind,t);
 }
 if(s.x>=lo&&s.x<hi){g.fillStyle='#58653f';g.fillRect(s.x,s.y+4,2,h-s.y-4)}
}
function shelf(g,s){
 const w=s.end-s.x,y=s.y,x=s.x;
 if(s.kind==='flower'){
  for(let i=0;i<w;i+=6){const drop=Math.sin(i/w*Math.PI)*5|0;g.fillStyle='#aa7252';g.fillRect(x+i,y,Math.min(6,w-i),5+drop);g.fillStyle=i%12?'#ffe8a0':'#fff4bc';g.fillRect(x+i,y,Math.min(6,w-i),4);g.fillStyle='#f1be69';g.fillRect(x+i+2,y+4,Math.max(0,Math.min(4,w-i-2)),2+drop)}
 }else{
  g.fillStyle='#5b6740';g.fillRect(x+4,y+1,w-8,15);g.fillStyle='#987a51';g.fillRect(x+7,y+7,w-14,11);
  for(let i=0;i<w;i+=5){g.fillStyle=i%3?'#809741':'#9ab346';g.fillRect(x+i,y,Math.min(5,w-i),5+(i%7));g.fillStyle='#c7d365';g.fillRect(x+i,y,Math.min(5,w-i),2)}
  for(let i=4;i<w;i+=19)wildflower(g,x+i,y,i,false,0);
 }
}
function branch(g,b,art,roof=false){
 // うちのこ日和（2026-12-01）：W6 の 低い 天井を、雪の つもった もみの 枝（snow）・石の はり（fortress）で。当たりは キットと 同じ b.bottom
 // 2026-12-01（診断 W-3・P-10）：雪原の 天井は 四角を やめて もみの 木の 形に（下の 55＝頭が 当たる 高さは 当たりと 同じ はば、その 上は だんだん せまく）。
 // 雪の すじは 長さと 段を ふぞろいに（れんがの かべに 見えない ように）。roof＝W6 の 洞窟は 両はしを 階段に（見た目だけ）
 if(art==='snow'){
   const width=b.end-b.x,y=b.bottom,full=y-55;
   const inset=j=>j>=full?0:Math.min(width/2-22,Math.round((full-j)*.9));
   for(let j=y-4,row=0;j>0;j-=7,row++){
     const top=Math.max(0,j-7),l=inset(top)+(hash(row*3+b.x)*6|0),r=inset(top)+(hash(row*5+b.end)*6|0);
     g.fillStyle='#21393a';g.fillRect(b.x+l,top,width-l-r,j-top);
   }
   for(let i=0;i<width*(y/40);i+=1){
     const py=hash(i+57)*(y-8)|0,m=inset(py)+5,x=b.x+m+(hash(i+11)*(width-2*m-4)|0);
     g.fillStyle=i%3===0?'#3a6458':i%3===1?'#2c4f48':'#335b51';g.fillRect(x,py,3+(i%3),2);
   }
   for(let row=0,j=y-9;j>4;j-=11+(hash(row+b.x)*7|0),row++){
     const m=inset(j-6)+2;
     for(let k=m+(hash(row*7+3)*10|0);k<width-m-6;){
       const w=Math.min(8+(hash(k+row*13)*15|0),width-m-k),bump=Math.round(2*Math.sin((k+row*5)*.4));
       g.fillStyle='#a9c9d0';g.fillRect(b.x+k,j-3+bump,w,3);
       g.fillStyle='#eef7f7';g.fillRect(b.x+k,j-5+bump,w,3);
       g.fillStyle='#ffffff';g.fillRect(b.x+k+2,j-6+bump,Math.max(1,w-5),1);
       k+=w+4+(hash(k+row)*13|0);
     }
   }
   for(let k=0;k<width;k+=6){
     const x=b.x+k,w=Math.min(6,b.end-x),tip=2+(hash(k+3)*2|0);
     g.fillStyle='#21393a';g.fillRect(x,y-4,w,tip);g.fillStyle='#3a6458';g.fillRect(x+1,y-4,Math.max(1,w-3),tip-1);
   }
   g.fillStyle='#eef7f7';g.fillRect(b.x,y-8,width,3);g.fillStyle='#a9c9d0';g.fillRect(b.x,y-5,width,1);
   return;
 }
 if(art==='fortress'){
   const width=b.end-b.x,y=b.bottom;
   g.fillStyle='#3b3d46';g.fillRect(b.x,0,width,y-3);
   for(let row=0,j=y-12;j>-12;j-=9,row++){
     for(let k=(row%2)*9-9;k<width;k+=18){
       const x=Math.max(b.x,b.x+k),w=Math.min(b.x+k+16,b.end)-x;
       if(w<=0)continue;
       g.fillStyle=hash(k+row*7)>.5?'#5d6170':'#545866';g.fillRect(x,Math.max(0,j),w,Math.min(7,j+7));
       g.fillStyle='#757a89';g.fillRect(x+1,Math.max(0,j),Math.max(1,w-3),1);
     }
   }
   g.fillStyle='#8c919c';g.fillRect(b.x,y-6,width,3);g.fillStyle='#4c4f58';g.fillRect(b.x,y-3,width,3);
   for(let k=6;k<width-4;k+=16){g.fillStyle='#c6cad1';g.fillRect(b.x+k,y-6,2,2)}
   return;
 }
 if(art==='cavern'){
   // 岩の 板を 1まい（x から はば width、下の はし bottom）
   const slab=(x0,width,bottom)=>{
     g.fillStyle='#51584c';g.fillRect(x0,0,width,bottom-3);
     for(let k=0;k<width;k+=8){
       const w=Math.min(8,width-k),foot=bottom-Math.round(3*Math.abs(Math.cos(k*.12)));
       g.fillStyle=k%3?'#616956':'#6a715d';g.fillRect(x0+k,0,w,foot-3);
       for(let j=0;j<foot-12;j+=6){
         const layer=Math.floor((j+Math.sin(k*.055)*5)/11);
         g.fillStyle=['#5b6454','#626b58','#707660','#777d64'][((layer%4)+4)%4];
         g.fillRect(x0+k,j,w,6);
         if((j+k)%5===0){g.fillStyle='#8b9077';g.fillRect(x0+k+1,j+1,Math.max(1,w-3),1)}
       }
       g.fillStyle='#514e43';g.fillRect(x0+k,foot-4,w,3);
       g.fillStyle='#a49777';g.fillRect(x0+k+1,foot-9,Math.max(1,w-2),2);
     }
   };
   if(roof){
     // うちのこ日和（診断 W-3 a）：天井の 両はしを 3だんの 階段に（当たりなし。ジャンプで 頭が とどかない 高さ＝下の はしの 半分まで）＋ 小さな つらら
     const icicle=(x,y,n)=>{g.fillStyle='#bfe6ee';g.fillRect(x,y,3,n-2);g.fillRect(x+1,y+n-2,1,2);g.fillStyle='#f2fdff';g.fillRect(x,y,1,n-3)};
     for(let i=0;i<3;i++){
       const bottom=Math.round(b.bottom*(i+1)/6);
       slab(b.x-48+16*i,16,bottom);slab(b.end+32-16*i,16,bottom);
     }
     icicle(b.x-26,Math.round(b.bottom/3)-1,8);icicle(b.x-9,Math.round(b.bottom/2)-1,6);icicle(b.end+21,Math.round(b.bottom/3)-1,7);
   }
   slab(b.x,b.end-b.x,b.bottom);
   return;
 }
 const y=b.bottom;g.fillStyle='#453f37';g.fillRect(b.x,0,b.end-b.x,y-3);g.fillRect(b.x+4,y-3,b.end-b.x-7,3);
 g.fillStyle='#795637';g.fillRect(b.x,0,b.end-b.x,y-8);
 for(let i=0;i<60;i++){const x=b.x+hash(i+47)*(b.end-b.x-9)|0,py=hash(i+129)*(y-8)|0;g.fillStyle=i%3?'#986641':'#624b36';g.fillRect(x,py,5+(i%5),2)}
 for(let i=-5;i<b.end-b.x;i+=7){const drop=hash(i+78)*31|0;g.fillStyle='#335d4c';g.fillRect(b.x+i,0,11,drop+31);g.fillStyle='#50805a';g.fillRect(b.x+i,0,9,drop+24);g.fillStyle='#749961';g.fillRect(b.x+i,drop+12,8,3)}
}
// うちのこ日和（2026-12-01 診断 W-3 a）：W6 の 天井の 両はしに、ゆかまで とどく ささえ（当たりなし。岸・うちのこより 奥に かく）。
// 雪原＝もみの 木の 幹、砦＝石の 柱。岸の 上は 岸に かくれ、穴の 上は 画面の 下まで
function roofPosts(g,b,c,h){
 if(c.art!=='snow'&&c.art!=='fortress')return;
 const W=12,top=b.bottom-6;
 const post=x=>{
   if(c.art==='snow'){
     g.fillStyle='#3d2c23';g.fillRect(x,top,W,h-top);g.fillStyle='#6a4a36';g.fillRect(x+2,top,W-5,h-top);g.fillStyle='#86603f';g.fillRect(x+3,top,2,h-top);
     for(let j=top+7;j<h;j+=9+(hash(j+x)*6|0)){g.fillStyle='#3d2c23';g.fillRect(x+2+(hash(j)*5|0),j,3,1);if(hash(j+9)>.55){g.fillStyle='#eef7f7';g.fillRect(x,j+3,3,2)}}
   }else{
     g.fillStyle='#3b3d46';g.fillRect(x,top,W,h-top);
     for(let j=top,row=0;j<h;j+=9,row++){g.fillStyle=hash(row*7+x)>.5?'#5d6170':'#545866';g.fillRect(x+1,j+1,W-2,7);g.fillStyle='#757a89';g.fillRect(x+2,j+1,W-5,1)}
     g.fillStyle='#8c919c';g.fillRect(x-2,b.bottom,W+4,3);g.fillStyle='#4c4f58';g.fillRect(x-2,b.bottom+3,W+4,2);
   }
 };
 // 右の ささえは、向こう岸が すぐ そこから はじまる なら 岸の はしに そろえる（穴の 上に はみださない）
 const rightX=b.end-W-3,far=c.surfaces.find(s=>s.kind==='ground'&&s.x>rightX&&s.x<=b.end-W);
 post(b.x+3);post(far?far.x:rightX);
}
// うちのこ日和（2026-12-01 診断 W-3 c）：W6 の 天井の ま下の ゆか・氷・荷台に うすい かげ（「ここは 屋根の 下」）
function roofShade(g,b,surfaces){
 for(const s of surfaces){
   const x=Math.max(s.x,b.x),end=Math.min(s.end,b.end);
   if(end<=x||s.y<b.bottom)continue;
   const y=Math.round(s.y+((s.to??s.y)-s.y)*((x+end)/2-s.x)/(s.end-s.x));
   g.fillStyle='rgba(18,34,74,.28)';g.fillRect(Math.round(x),y,Math.round(end-x),3);
   g.fillStyle='rgba(18,34,74,.16)';g.fillRect(Math.round(x),y+3,Math.round(end-x),6);
 }
}
function fluff(g,x,y,size){
 g.fillStyle='#fff4d9';g.fillRect(x-size,y,2*size+1,1);g.fillRect(x-1,y-2,2,2);
 g.fillRect(x-size-1,y-1,1,1);g.fillRect(x+size,y-1,1,1);
 g.fillStyle='#dfcdae';g.fillRect(x,y+1,1,3);g.fillRect(x-1,y+4,1,1);
}
function windField(g,a,b,t,surfaces){
 // The seeds rise from the actual ground, sway across the edge, then fade into the sky.
 g.save();
 for(let i=0;i<(b-a)*.105;i++){
   const seed=i+Math.floor(a), origin=a+hash(seed+42)*(b-a);
   const floor=surfaces.find(s=>s.kind==='ground'&&origin>=s.x&&origin<s.end);
   if(!floor)continue;
   const span=floor.y+8,travel=(t*(18+hash(seed)*24)+hash(seed+1)*span)%span;
   const sway=Math.sin(travel*.035+i)*6+Math.sin(t*1.6+seed)*2;
   const x=origin+sway, edge=clamp((Math.min(x-a,b-x)+14)/39,0,1);
   const fade=Math.min(1,travel/15,(span-travel)/22);
   g.globalAlpha=fade*edge*(.45+hash(seed+25)*.5);
   fluff(g,Math.round(x),Math.round(floor.y-4-travel),1+i%3);
 }
 g.restore();
}
function gate(g,x,y){
 const block=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 block('#4d4c40',-28,-61,9,61);block('#af804e',-26,-60,5,59);block('#4d4c40',20,-61,9,61);block('#c79458',22,-60,5,59);
 block('#654e3e',-31,-65,64,8);block('#d9ab72',-29,-63,60,3);
 for(let i=0;i<7;i++){const w=76-i*8;block('#23495b',-w/2,-66-i*3,w,4);block(i%2?'#508da0':'#397e95',-w/2+1,-67-i*3,w-2,2)}
 block('#e1b77a',-12,-55,26,16);block('#684b3e',-10,-53,22,12);
 g.fillStyle='#ffdc87';g.fillRect(x-5,y-49,3,3);g.fillRect(x,y-51,3,3);g.fillRect(x+5,y-49,3,3);g.fillRect(x-2,y-46,8,3);
}
function biscuit(g,x,y){
 g.save();g.translate(Math.round(x),Math.round(y));g.rotate(-.27);
 g.fillStyle='#966138';g.fillRect(-5,-2,10,5);
 for(const d of [-7,4]){g.fillRect(d,-5,4,10);g.fillRect(d-1,-4,6,3);g.fillRect(d-1,2,6,3)}
 g.fillStyle='#ffda8a';g.fillRect(-5,-1,10,3);for(const d of [-7,4]){g.fillRect(d,-4,4,4);g.fillRect(d,1,4,3)}
 g.fillStyle='#fff0b4';g.fillRect(-7,-4,3,1);g.fillRect(4,-4,3,1);g.restore();
}
export function renderer(canvas){
 const g=canvas.getContext('2d',{alpha:false});let cam=0,previousWidth=0,previousTime=0;
 let phase=0,previousX=null,previousReturns=0,framing=.36;
 function size(){
   const r=canvas.getBoundingClientRect();
   if(!r.width||!r.height||r.width<=r.height)return false;
   const scale=Math.min(r.height/306,r.width/480);
   const width=Math.round(r.width/scale),height=Math.round(r.height/scale);
   if(canvas.width===width&&canvas.height===height)return false;
   canvas.width=width;canvas.height=height;g.imageSmoothingEnabled=false;
   return true;
 }
 function draw(p){
 const w=canvas.width,h=canvas.height,c=p.course;
 if(previousX===null||previousReturns!==p.returns){
   cam=p.x-w*.36;
 }else if(w!==previousWidth){
   // Keep the dog at the same screen fraction when the viewport resizes.
   cam=p.x-framing*w;
 }else{
   // Only actual travel out of the resting zone scrolls the world.
   const dx=p.x-previousX,screenX=p.x-cam;
   const beyond=dx>0?screenX-w*.39:w*.29-screenX;
   const follow=clamp(beyond/Math.min(36,w*.06),0,1);
   const limit=(tuning.runSpeed+(c.gusts?.length?48:0))*Math.max(0,p.time-previousTime);
   cam+=clamp(dx,-limit,limit)*follow;
 }
 cam=clamp(cam,0,Math.max(0,c.end-w+65));
 // Preserve the last gameplay framing across intermediate, clamped rotation sizes.
 if(previousX===null||previousReturns!==p.returns||p.x!==previousX)framing=(p.x-cam)/w;
 previousWidth=w;
 previousTime=p.time;previousReturns=p.returns;
 const lo=Math.round(cam),hi=lo+w;
 const img=backgrounds.get(c.art)?.image;g.fillStyle=c.art==='meadow'?'#91d7da':'#ffc18e';g.fillRect(0,0,w,h);
 if(img?.complete&&img.naturalWidth){
 // The cave and fort artwork contains a painted floor. Keep that band out of
 // the backdrop so real gaps and landing surfaces keep a distinct silhouette.
 const sourceHeight=Math.round(img.naturalHeight*(c.art==='cavern'?.56:c.art==='fortress'?.66:1));
 const ratio=img.naturalWidth/sourceHeight;
 if(c.art==='fortress'){
   // Pan across a single stone wall so no reflected edge can cross the arena.
   const wallWidth=Math.max(Math.ceil(h*ratio),w+Math.min(90,Math.round(w*.12)));
   const wallHeight=Math.ceil(wallWidth/ratio);
   const progress=clamp(lo/Math.max(1,c.end-w+65),0,1);
   const x=-Math.round((wallWidth-w)*progress),y=-Math.round((wallHeight-h)*.52);
   g.drawImage(img,0,0,img.naturalWidth,sourceHeight,x,y,wallWidth,wallHeight);
 }else{
   const bw=Math.max(w,500,c.theme?h*ratio:0),bh=Math.max(h,bw/ratio);const offset=(lo*.16)%bw;
   for(let i=0;i<2;i++){g.save();g.translate(i*bw-offset,0);if((Math.floor(lo*.16/bw)+i)%2){g.translate(bw,0);g.scale(-1,1)}g.drawImage(img,0,0,img.naturalWidth,sourceHeight,0,-(bh-h)*.52,bw,bh);g.restore()}
 }
 }
 if(c.theme){
   g.fillStyle=c.art==='cavern'?'rgba(31,54,57,.35)':'rgba(92,112,115,.14)';
   g.fillRect(0,0,w,h);
 }
 g.save();g.translate(-lo,0);
 for(const [a,b] of c.winds)if(b+10>lo&&a-10<hi)windField(g,a,b,p.time,c.surfaces);
 for(const [a,b,speed] of c.gusts||[])if(b>lo&&a<hi)blowingLeaves(g,a,b,speed,p.time);
 // Draw stems, braces and bridge anchors behind the banks so their bases disappear into the terrain.
 for(const s of p.surfaces){
   if(s.kind!=='ground'&&s.end>=lo-145&&s.x<=hi+145)stageSupport(g,s,c.surfaces,h);
 }
 const w6=c.world===6;
 if(w6)for(const b of c.branches)if(b.end>lo-20&&b.x<hi+20)roofPosts(g,b,c,h);
 for(const [i,s] of p.surfaces.entries()){
   if(s.end<lo-30||s.x>hi+30)continue;
   if(s.kind==='ground'){
     if(c.theme)bank(g,c,s,lo,hi,h);else ground(g,s,lo,hi,h,c.winds,p.time);
   }else if(s.kind==='crumble')crumblingPlanks(g,s,p.collapseAt[i],p.time);
   else if(s.kind==='ledge'||s.kind==='flower')shelf(g,s);
   else deck(g,s);
 }
 if(w6)for(const b of c.branches)if(b.end>lo&&b.x<hi)roofShade(g,b,p.surfaces);
 for(const hazard of c.hazards||[])if(hazard.x>lo-80&&hazard.x<hi+80)machine(g,hazard,p.time);
 for(const b of c.branches)if(b.end>lo-50&&b.x<hi+50)branch(g,b,c.art,w6);
 const last=c.surfaces.find(s=>s.kind==='ground'&&s.x<=c.goal&&s.end>=c.goal);
 if(c.id==='8-4'&&c.goal+90<hi+50)house(g,c.goal+90,last.y);
 if(c.goal>lo-45&&c.goal<hi+45)gate(g,c.goal,last.y);
 c.biscuits.forEach(([x,y],i)=>{if(x>=lo-10&&x<=hi+10&&!p.picked.has(i))biscuit(g,x,y+Math.sin(p.time*3+i)*1.5)});
 if(c.arena&&c.arena.entry<hi+45)drawKeeper(g,p);
 for(const enemy of p.enemies)if(enemy.x>lo-12&&enemy.x<hi+12)drawEnemy(g,enemy,p.time);
 if(p.grounded){g.fillStyle='#39493460';g.fillRect(Math.round(p.x-19),p.y,38,2)}
 if(p.skidding){
   const back=-Math.sign(p.vx),tick=Math.floor(p.time*15);
   g.fillStyle='#d9ffff';
   for(let i=0;i<3;i++){
     const trail=(tick+i*3)%10;
     g.fillRect(Math.round(p.x+back*(15+2*trail)),Math.round(p.y-1-(trail%4)),3,1);
   }
 }
 if(previousX!==null&&p.grounded&&!p.skidding){
   const distance=(p.x-previousX)*p.facing;
   phase=(phase+distance/strideLength(Math.abs(p.vx))+1)%1;
 }
 previousX=p.x;
 if(p.recovery>0&&Math.floor(p.recovery*12)%2)g.globalAlpha=.55;
 drawDog(g,p.x,p.y,{phase,time:p.time,velocity:p.vx,verticalVelocity:p.vy,grounded:p.grounded,skidding:p.skidding,wind:p.wind,land:p.land,facing:p.facing});g.restore();
 }
 return {size,draw,reset(){previousX=null;phase=0;size()}};
}
