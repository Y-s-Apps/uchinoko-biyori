# 第3部　ゲーム実行ソース全文

UTF-8、LF。各見出しがZIPルートからの配置先。ファイル末尾の改行を含む。オリジナル画像のバイト列は第4部にある。

## dist/art/paw.svg

235 bytes · SHA-256 `017f0ea0a6fc33b46bfafc59f542194588ec6972f1a219b9ed938d5ee669d02e`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#20363e"/><path fill="#ffd780" d="M5 8h4v5H5zm6-4h4v7h-4zm6 1h4v7h-4zm6 5h4v6h-4zM11 15h8v3h3v3h2v5h-7v-2h-6v2H6v-6h3v-3h2z"/></svg>
````

## dist/campaign.js

21,426 bytes · SHA-256 `5a4b39236c1a7522bbb64bc4de30b0eeca84832a94dea9b9af1bcb2a42a16deb`

````javascript
import {floorHeight} from './terrain.js';
import {arena} from './guardians.js';
// Each terrain row is [length, entry height, gap before it, optional exit height].
// Platforms and machinery are positioned in the same world coordinates as the original courses.
const platform=(x,w,y,kind='ledge')=>({x,end:x+w,y,kind});
const lift=(x,w,y,dx,dy,period,phase=0,kind='lift')=>({...platform(x,w,y,kind),motion:{dx,dy,period,phase}});
const bridge=(x,w,y,amplitude=0,phase=0)=>lift(x,w,y,0,amplitude,3.4,phase,'bridge');
const branch=(x,w,bottom)=>({x,end:x+w,bottom});
const trap=(x,y,kind,radius,travel,period,phase=0)=>({x,y,kind,radius,travel,period,phase});
const drop=(x,kind,radius,period,phase=0)=>({x,kind,radius,period,phase});
const patrol=(left,right,y,speed,retryX,kind)=>({left,right,y,speed,retryX,kind});
export const worlds=[
 {id:1,name:'草原',art:'meadow'}, {id:2,name:'風の谷',art:'valley'},
 {id:3,name:'月夜の街',art:'village'}, {id:4,name:'木の実の森',art:'woodland'},
 {id:5,name:'乾いた高原',art:'highland'}, {id:6,name:'雪の丘',art:'snow'},
 {id:7,name:'木枯らしの谷',art:'gust'}, {id:8,name:'夕焼けの家路',art:'dusk'}
];
// The numbered gaps and objects below are relative to the end of the original bank.
// Each approach uses the mechanics introduced in that particular world.
const approaches={
 '2-1':{banks:[[104,159,85],[93,185,88],[285,170,96]],decks:[platform(212,54,147,'flower')],
   foes:[patrol(530,616,170,44,493,'nut')],hint:'花を越えたら、次の丘まで連続ジャンプ'},
 '3-3':{banks:[[98,151,135],[112,128,128],[255,158,143]],decks:[platform(46,48,142,'roof'),platform(516,48,137,'roof')],hint:'低い屋根に着いたら、次は高く跳ぼう'},
 '4-1':{banks:[[118,169,108],[187,192,82],[79,162,87],[340,177,117]],decks:[platform(582,53,149,'bough')],
   foes:[patrol(361,440,192,76,327,'nut'),patrol(866,974,177,83,820,'nut')],hint:'木の実をかわして、短い岸で踏み切ろう'},
 '4-2':{banks:[[102,175,156],[100,198,97],[280,181,153]],decks:[platform(43,61,163,'timber'),platform(481,53,153,'crumble')],
   traps:[drop(386,'rock',10,2.45,.8)],hint:'割れた板の先は落石。着地点を見て跳ぼう'},
 '4-3':{banks:[[78,154,175],[76,138,166],[99,160,121],[280,142,155]],decks:[platform(64,52,139,'bough'),platform(311,50,125,'crumble'),platform(761,48,131,'bough')],hint:'細い枝では走りすぎず、すぐ次へ'},
 '4-4':{banks:[[83,156,183],[106,179,108],[300,160,149]],decks:[lift(56,57,151,13,13,2.6),platform(517,58,156,'crumble')],
   traps:[trap(422,144,'gear',11,34,2.75,.6)],hint:'荷台、歯車、崩れる板を越えて番人の間へ'},
 '5-1':{banks:[[78,164,123],[71,151,109],[95,178,119],[82,157,126],[300,177,103]],decks:[platform(628,49,137,'stone')],
   foes:[patrol(974,1090,177,77,930,'nut')],hint:'岩棚は小さいよ。着地点で次の助走を決めよう'},
 '5-2':{banks:[[127,171,108],[102,154,116],[96,180,122],[330,167,149]],decks:[platform(690,48,149,'stone')],
   traps:[drop(184,'rock',12,2.8),drop(407,'rock',11,2.5,1.7),drop(598,'rock',12,2.65,.8)],hint:'三連落石。次の影を見て、砕けた場所へ'},
 '5-3':{banks:[[83,152,194],[76,133,201],[84,155,164],[280,142,168]],decks:[lift(63,55,156,20,18,2.62),lift(342,53,133,21,20,2.85,2),platform(601,48,136,'crumble'),lift(850,54,137,17,19,2.55,.7)],hint:'短い荷台を乗り継ぎ、割れる板から最後の台へ'},
 '5-4':{banks:[[90,169,164],[91,152,124],[300,168,180]],decks:[lift(53,57,162,13,18,2.55),platform(533,51,143,'crumble')],
   traps:[trap(415,117,'gear',12,39,2.6,1.2),drop(752,'rock',11,2.55)],hint:'歯車が下りる前に、板から石切場へ'},
 '6-1':{banks:[[85,177,118],[103,155,107],[128,179,133],[290,161,121]],decks:[platform(476,49,146,'snowbough')],ice:[[2,92],[121,196],[319,402],[568,654]],foes:[patrol(872,978,161,53,826,'hopper')],hint:'氷の短い岸では、踏み切る少し前に指を離そう'},
 '6-2':{banks:[[158,169,125],[83,149,113],[295,172,165]],decks:[platform(537,52,142,'crumble')],ice:[[139,265],[408,467]],traps:[drop(201,'icicle',11,2.4),drop(439,'icicle',11,2.55,1.4)],hint:'氷柱を引きつけて、氷の縁からひと跳び'},
 '6-3':{banks:[[78,148,180],[90,134,176],[273,158,189]],decks:[lift(60,56,148,15,11,2.8,0,'snowbough'),platform(327,53,135,'crumble'),lift(591,60,135,16,18,2.6)],hint:'揺れる枝、崩れる板、もう一度揺れる枝へ'},
 '6-4':{banks:[[114,167,172],[85,148,119],[295,171,174]],decks:[lift(56,62,158,10,13,2.8),platform(552,54,156,'crumble')],ice:[[177,273],[414,480]],traps:[drop(244,'icicle',11,2.7)],hint:'氷の制動と氷柱の周期に注意'},
 '7-1':{banks:[[100,154,146],[78,165,142],[107,144,137],[285,168,125]],decks:[platform(297,55,137,'bough')],gusts:[[8,141,33],[244,365,-38],[583,782,41]],hint:'追い風は早めに、向かい風は端で踏み切ろう'},
 '7-2':{banks:[[95,142,172],[85,123,168],[290,149,172]],decks:[platform(64,52,141,'flower'),platform(574,53,118,'flower')],winds:[[0,489],[509,691]],gusts:[[9,252,-37],[286,459,29],[514,659,-40]],ceiling:[branch(298,83,86)],hint:'向かい風で浮き、枝の下へ降りてまた上がろう'},
 '7-3':{banks:[[82,166,253],[282,151,334]],decks:[bridge(43,61,173,9),bridge(144,64,159,11,2),bridge(391,65,149,10,1),platform(509,51,139,'crumble'),bridge(590,54,151,8,2)],gusts:[[38,205,31],[363,541,-29]],hint:'橋の揺れに合わせ、風上から次の板へ'},
 '7-4':{banks:[[109,150,176],[89,134,145],[315,161,163]],decks:[lift(66,58,145,9,15,2.8),platform(560,54,136,'crumble')],gusts:[[36,145,-26],[332,409,30]],hint:'横風が切れるところで、次の足場へ'},
 '8-1':{banks:[[134,179,117,152],[91,153,129],[175,181,137,154],[280,166,140]],decks:[platform(528,55,140,'stone')],foes:[patrol(656,735,173,78,627,'nut')],hint:'夕日色の坂を駆け上がり、転がる木の実を越えよう'},
 '8-2':{banks:[[110,182,128,153],[75,164,133,143],[94,163,126,136],[270,159,140]],decks:[],hint:'坂の頂上を見て着地。次の踏み切りまで走ろう'},
 '8-3':{banks:[[100,153,179],[82,135,153],[311,159,180]],decks:[platform(58,52,150,'roof'),platform(338,48,139,'crumble'),platform(568,56,133,'roof')],traps:[trap(751,124,'pendulum',12,37,2.6)],hint:'崩れる屋根を抜け、最後の振り子を見て着地しよう'},
 '8-4':{banks:[[104,151,196],[86,139,151],[93,161,173],[330,154,158]],decks:[lift(65,57,149,16,18,2.7),platform(351,54,135,'crumble'),lift(601,55,143,14,16,2.5),platform(852,49,142,'crumble')],traps:[trap(250,115,'gear',12,33,2.6),trap(761,127,'pendulum',11,35,2.55)],hint:'最後の連続足場。番人の金色の背を狙おう'}
};

function stage(id,title,art,terrain,setup={}){
 const world=Number(id.split('-')[0]),surfaces=[];
 let end=0;
 for(const [length,y,gap=0,to=y] of terrain){
   const x=end+gap;end=x+length;
   surfaces.push({x,end,y,to,kind:'ground'});
 }
 const room=approaches[id];
 if(room){
   const base=end;
   for(const [length,y,gap,to=y] of room.banks){
     const x=end+gap;end=x+length;surfaces.push({x,end,y,to,kind:'ground'});
   }
   const shelves=room.decks.map(s=>({...s,x:s.x+base,end:s.end+base}));
   const foes=(room.foes||[]).map(e=>({...e,left:e.left+base,right:e.right+base,retryX:e.retryX+base}));
   const traps=(room.traps||[]).map(h=>({...h,x:h.x+base}));
   setup={...setup,platforms:[...(setup.platforms||[]),...shelves],enemies:[...(setup.enemies||[]),...foes],
     hazards:[...(setup.hazards||[]),...traps],hints:[...(setup.hints||[]),[base-155,base+95,room.hint]],
     branches:[...(setup.branches||[]),...(room.ceiling||[]).map(b=>({...b,x:b.x+base,end:b.end+base}))],
     winds:[...(setup.winds||[]),...(room.winds||[]).map(([x,y])=>[x+base,y+base])],
     ice:[...(setup.ice||[]),...(room.ice||[]).map(([x,y])=>[x+base,y+base])],
     gusts:[...(setup.gusts||[]),...(room.gusts||[]).map(([x,y,v])=>[x+base,y+base,v])]};
 }
 const keeper=id.endsWith('-4')?arena(world,end+16,surfaces.at(-1).to):null;
 if(keeper)end=keeper.gate+155;
 const goal=end-90;
 const first=surfaces[0],last=surfaces.at(-1);
 // First and final banks are flat so extending their edges preserves the authored slopes.
 first.x=-400;last.end=end+360;
 const shelves=setup.platforms||[];
 const hazards=(setup.hazards||[]).map(h=>{
   if(h.kind!=='rock'&&h.kind!=='icicle')return h;
   const bank=surfaces.find(s=>s.x<=h.x&&s.end>h.x);
   return {...h,impactY:bank?floorHeight(bank,h.x):null};
 });
 const biscuits=[];
 for(const s of surfaces){
   const left=Math.max(120,s.x);
   if(s.end-left<70)continue;
   for(let x=left+44;x<Math.min(goal-20,s.end-16);x+=170){
     const y=s.y+(s.to-s.y)*(x-s.x)/(s.end-s.x);
     biscuits.push([x,Math.round(y)-25]);
   }
 }
 for(const s of shelves)biscuits.push([Math.round((s.x+s.end)/2),s.y-28]);
 return {id,title,world,art,arena:keeper,theme:setup.theme||worlds[world-1].art,end,goal,
   surfaces:surfaces.concat(shelves),biscuits:biscuits.concat(setup.treats||[]),
   branches:setup.branches||[],winds:setup.winds||[],gusts:setup.gusts||[],enemies:setup.enemies||[],
   hazards,ice:setup.ice||[],hints:setup.hints||[]};
}
export const additionalCourses=[
 stage('1-2','丘の地下道','cavern',[[350,194],[220,181],[265,205,245],[205,180],[255,192,46],[390,194]],{
   branches:[branch(330,155,104),branch(1150,134,109)],platforms:[platform(658,67,175,'crumble'),platform(895,84,160,'stone')],
   enemies:[patrol(1400,1500,192,31,1359,'hopper')],hazards:[drop(1686,'rock',10,3.3,.8)],
   hints:[[210,475,'低い天井の下では、短くジャンプ'],[482,630,'ひび割れた板は、止まると崩れるよ'],[1540,1640,'影が濃くなったら待とう。岩が砕けたら進もう']] }),
 stage('1-3','並木の足場','meadow',[[350,194],[250,184,100],[240,199,126],[230,179,136],[380,194,116]],{
   platforms:[platform(357,68,165,'spring'),platform(470,67,110,'bough'),platform(719,66,154,'crumble'),platform(1080,70,161,'bough'),platform(1445,75,151,'bough')],
   enemies:[patrol(554,635,184,34,502,'hopper')],
   hints:[[185,396,'つぼみの上で長く跳ぶと、高い枝に届くよ']] }),
 stage('1-4','丸太の砦','fortress',[[440,194],[260,181,42],[240,194],[215,177,50],[440,194]],{
   theme:'timber',hazards:[trap(665,162,'log',10,34,3.8),trap(1305,172,'log',11,39,3.1,1.4)],
   platforms:[platform(850,86,158,'timber')],enemies:[patrol(820,900,194,35,775)],
   hints:[[425,616,'丸太が上がったら、下を通ろう']] }),
 stage('2-1','花畑の坂道','valley',[[265,194],[205,194,0,151],[175,151],[255,151,0,201],[295,201,36],[160,201,0,160],[180,160],[325,184,39]],{
   platforms:[platform(795,80,159,'flower'),platform(1010,92,131,'flower')],enemies:[patrol(1080,1157,201,36,1040),patrol(1680,1785,184,43,1642,'nut')],
   hints:[[250,435,'坂を登ったら、てっぺんからひと跳び']] }),
 stage('2-3','谷の吊り橋','valley',[[350,194],[215,185,235],[180,176,294],[390,194,263]],{
   platforms:[lift(430,81,183,57,3,3.9,-1.57,'ferry'),bridge(806,112,179,3),bridge(947,132,168,4,1),bridge(1280,105,170,4,2),bridge(1410,113,177,5)],
   enemies:[patrol(698,756,185,37,635)],
   hints:[[230,445,'渡し板が岸に寄ったら、乗って向こう岸へ']] }),
 stage('2-4','風車の砦','fortress',[[430,194],[258,150,56],[248,189],[185,146,60],[420,160,38]],{
   theme:'mill',winds:[[310,510],[874,1148]],hazards:[trap(696,125,'fan',11,30,3.6),trap(1330,136,'fan',11,38,3.3)],
   enemies:[patrol(828,913,189,39,780,'hopper')],
   hints:[[270,470,'風に乗って、風車の上の道へ']] }),
 stage('3-1','月夜の住宅街','village',[[360,194],[236,179],[200,196,44],[166,164],[268,184,45],[290,171],[270,194]],{
   platforms:[platform(420,110,143,'roof'),platform(637,88,128,'roof'),platform(807,80,145,'roof'),lift(922,70,130,36,10,4.2,0,'lantern'),platform(1066,86,113,'roof')],
   enemies:[patrol(1410,1518,171,39,1360),patrol(1117,1217,184,34,1072,'hopper')],hints:[[295,495,'屋根を渡ると、灯りのゴンドラに乗れるよ']] }),
 stage('3-2','夜の小道','village',[[420,194],[254,198,39],[166,181],[232,195,55],[192,178,45],[316,194]],{
   branches:[branch(465,140,126),branch(1070,115,117)],enemies:[patrol(984,1050,195,34,950)],
   platforms:[platform(1210,100,141,'roof')],hints:[[345,580,'軒下をくぐり、明かりを目印に進もう']] }),
 stage('3-3','屋根から屋根へ','village',[[320,194],[210,167,105],[162,139,98],[194,155,83],[150,129,117],[380,165,119]],{
   theme:'roof',platforms:[platform(327,66,177,'roof'),platform(644,60,153,'roof'),platform(912,51,146,'crumble'),platform(1179,72,141,'roof'),platform(1454,76,145,'roof')],
   enemies:[patrol(1044,1125,155,41,1008,'hopper')],
   hints:[[200,405,'屋根の先から、次の屋根へ']] }),
 stage('3-4','時計塔の砦','fortress',[[360,194],[215,162,116],[260,191,48],[185,144,126],[370,164,49]],{
   theme:'clock',platforms:[lift(367,83,173,0,14,3),lift(1019,91,164,0,18,3.3,2)],
   hazards:[trap(802,164,'pendulum',11,40,3.4),trap(1370,134,'pendulum',12,42,3.1,1)],
   enemies:[patrol(544,626,162,44,510)],
   hints:[[270,466,'上下する台に乗って時計塔を登ろう']] }),
 stage('4-1','木の実が転がる丘','woodland',[[335,194],[205,194,0,165],[320,165],[235,165,0,199],[278,199],[185,173,43],[330,194]],{
   enemies:[patrol(570,780,165,53,550,'nut'),patrol(1142,1290,199,64,1108,'nut')],
   hints:[[390,665,'転がる木の実は、引きつけてジャンプ']] }),
 stage('4-2','分かれ道の鉱道','cavern',[[480,194],[280,208],[260,208,43],[210,192],[260,204,47],[310,194]],{
   platforms:[platform(342,110,164,'timber'),platform(497,144,138,'timber'),platform(704,91,119,'crumble'),platform(871,150,135,'timber'),platform(1080,100,157,'timber')],
   branches:[branch(1160,89,103)],enemies:[patrol(602,703,208,25,552)],hints:[[240,460,'上は木組みの近道、下は坑道']] }),
 stage('4-3','巨木のてっぺん','woodland',[[330,194],[148,163,146],[128,130,173],[158,152,145],[146,117,142],[350,161,150]],{
   platforms:[platform(342,91,173,'spring'),platform(482,62,109,'bough'),platform(639,103,145,'bough'),platform(947,69,135,'crumble'),platform(1238,86,137,'bough'),platform(1533,105,138,'bough')],
   enemies:[patrol(1116,1190,152,42,1086)],
   hints:[[210,405,'つぼみで高く跳んで、梢のビスケットへ']] }),
 stage('4-4','からくりの砦','fortress',[[365,194],[226,168,122],[230,190,45],[172,149,125],[430,174,40]],{
   theme:'clock',platforms:[lift(382,83,177,16,7,3.5),lift(1013,89,165,10,16,3.6,1)],
   hazards:[trap(615,145,'gear',11,39,3.3),trap(1425,148,'pendulum',12,40,3.1,.7)],
   enemies:[patrol(844,925,190,44,797,'hopper')],
   hints:[[270,468,'からくり台が近づいたら乗ろう']] }),
 stage('5-1','乾いた高原','highland',[[320,194],[230,194,0,164],[190,164],[210,182,65],[180,155,55],[235,177,57],[365,194,38]],{
   enemies:[patrol(858,975,182,33,834)],platforms:[platform(1070,80,125,'stone')],hints:[[527,750,'高原の切れ目は、助走をつけて']] }),
 stage('5-2','やまびこの採石場','cavern',[[360,194],[170,167],[185,140],[196,165,61],[156,190,62],[270,167],[355,194,50]],{
   theme:'highland',hazards:[drop(823,'rock',11,3.3),drop(1290,'rock',11,3.6,1)],
   enemies:[patrol(568,666,140,46,538,'nut')],
   hints:[[565,785,'落ちてくる石の影を見て進もう']] }),
 stage('5-3','上下する荷台','highland',[[330,194],[186,152,158],[182,179,192],[170,137,165],[390,163,184]],{
   platforms:[lift(356,108,174,0,19,3.1),lift(716,85,160,41,18,3.8,1,'ferry'),lift(1070,110,155,0,21,3.4,2),lift(1402,109,151,16,18,3.1,.8)],
   enemies:[patrol(933,1015,179,43,895)],
   hints:[[225,424,'荷台が降りたら乗り、高いところで跳ぼう']] }),
 stage('5-4','石切場の砦','fortress',[[383,194],[194,169,55],[221,187,61],[165,147,145],[204,170,51],[345,189,59]],{
   theme:'highland',platforms:[lift(943,100,166,0,15,3.1)],hazards:[drop(530,'rock',12,3.2),trap(1282,140,'gear',13,40,3.4,.7)],
   hints:[[340,550,'石切り機が上がるのを待とう']] }),
 stage('6-1','雪原の足あと','snow',[[350,194],[275,194,0,176],[225,176],[205,192,41],[215,180,46],[200,180,0,197],[330,197]],{
   ice:[[214,416],[630,819],[1130,1295]],enemies:[patrol(944,1038,192,39,910),patrol(1613,1733,197,47,1574,'hopper')],
   hints:[[120,419,'青い氷は指を離してもすべるよ'],[505,745,'早く止まりたいときは逆向きを押そう']] }),
 stage('6-2','氷柱の洞窟','cavern',[[390,194],[222,180,42],[222,196],[156,176,62],[250,192,60],[320,177,47]],{
   theme:'snow',ice:[[431,607],[1175,1365]],hazards:[drop(540,'icicle',10,3.7),drop(989,'icicle',10,3.4,1.5),drop(1288,'icicle',10,3.2)],
   hints:[[324,483,'氷柱が震えたら、砕けるまで待とう']] }),
 stage('6-3','雪をかぶった枝渡り','snow',[[325,194],[155,173,139],[174,148,151],[170,165,152],[170,139,135],[350,175,144]],{
   platforms:[platform(337,92,178,'snowbough'),platform(650,74,158,'crumble'),lift(978,84,151,29,6,3.5,0,'snowbough'),platform(1275,88,150,'snowbough'),lift(1583,88,153,0,7,3.3,2,'snowbough')],
   ice:[[345,612],[1300,1510]],enemies:[patrol(837,910,148,46,797,'hopper')],
   hints:[[240,468,'雪の枝は足元を見て、短く踏み切ろう']] }),
 stage('6-4','歯車の砦','fortress',[[400,194],[216,175,48],[213,191,58],[182,151,152],[184,170,48],[350,188,56]],{
   theme:'clock',ice:[[450,640],[1400,1490]],platforms:[lift(960,103,169,0,18,3.8)],hazards:[trap(550,147,'gear',12,41,3.7),trap(840,165,'gear',12,41,3.2,1.1),trap(1460,142,'gear',12,44,3.3)],
   hints:[[330,529,'氷を抜けたら、歯車のすき間へ']] }),
 stage('7-1','突風の丘','gust',[[370,194],[235,194,0,163],[195,163],[230,185,70],[180,161,47],[260,177,62],[335,194,51]],{
   platforms:[platform(605,64,142,'spring'),platform(759,70,90,'bough')],gusts:[[410,825,32],[1040,1405,-34]],enemies:[patrol(1450,1540,177,30,1420)],
   hints:[[325,572,'追い風のつぼみで、高い枝までひと跳び']] }),
 stage('7-2','木枯らしの風の谷','gust',[[475,194],[400,212],[420,204],[324,118],[430,164]],{
   winds:[[262,710],[774,1380]],gusts:[[262,710,24],[774,1380,-42]],branches:[branch(963,121,98)],
   platforms:[platform(529,102,129,'bough'),platform(1187,82,128,'flower')],
   enemies:[patrol(1470,1556,118,49,1421,'hopper')],
   hints:[[230,495,'綿毛の上昇気流にも横風が吹くよ'],[786,971,'風上に寄り、ボタンを離して枝の下へ'],[1087,1245,'枝を抜けたら押し直して花の上へ']] }),
 stage('7-3','揺れる長い吊り橋','gust',[[335,194],[150,174,410],[170,163,448],[400,184,390]],{
   platforms:[bridge(343,112,188,6),bridge(494,100,178,9,1),bridge(633,104,169,7,2),bridge(898,119,171,7,1),bridge(1056,109,156,10,2),bridge(1205,117,160,8),bridge(1526,98,166,8,1),bridge(1660,105,176,9,2),bridge(1797,98,178,6)],
   gusts:[[465,770,-24],[990,1355,26]],enemies:[patrol(1412,1485,163,46,1373)],
   hints:[[240,456,'板の揺れと風を見て、次の板へ']] }),
 stage('7-4','大風車の砦','fortress',[[380,194],[190,143,95],[244,174,51],[185,128,120],[210,157,65],[310,179,57]],{
   theme:'mill',winds:[[286,505],[890,1148]],gusts:[[286,505,-27],[890,1148,27]],hazards:[trap(600,116,'fan',13,36,3.5),trap(1390,129,'fan',13,43,3.2)],
   hints:[[235,447,'風車の風で、上の通路へ上がろう']] }),
 stage('8-1','夕焼けの長い道','dusk',[[450,194],[240,178,46],[250,199,65],[185,169],[225,169,0,196],[214,184,68],[182,160,48],[460,190,57]],{
   enemies:[patrol(548,665,178,35,521,'nut'),patrol(1311,1377,181,40,1290,'nut'),patrol(2090,2180,190,34,2056)],
   platforms:[platform(835,104,154,'stone')],hints:[[300,500,'夕日を追いかけて、丘の向こうへ']] }),
 stage('8-2','坂道の連続ジャンプ','dusk',[[260,194],[232,194,0,158],[118,158],[148,175,58,144],[149,156,61,184],[133,167,52,139],[182,158,66,192],[204,184,54,141],[105,141],[370,166,67]],{
   platforms:[platform(520,62,137,'spring'),platform(659,58,89,'stone')],enemies:[patrol(1966,2087,166,57,1923,'nut')],
   hints:[[392,640,'坂の先で踏み切り、着いたらまたジャンプ']],treats:[[626,117],[839,111],[1043,108],[1240,99],[1492,117]] }),
 stage('8-3','灯りのともる街道','dusk',[[365,194],[224,172,76],[230,190,64],[177,159,104],[268,172,60],[190,145,71],[380,176,81]],{
   theme:'village',platforms:[platform(370,42,177,'roof'),platform(976,58,165,'crumble'),platform(1420,85,140,'roof'),lift(1570,65,115,39,9,3.7,0,'lantern'),platform(1709,66,93,'roof')],
   branches:[branch(735,84,107)],enemies:[patrol(1333,1454,172,34,1300),patrol(2040,2110,176,42,2010,'nut')],
   hints:[[215,456,'窓の灯りをつないで帰ろう']] }),
 stage('8-4','家路を見渡す最後の砦','fortress',[[400,194],[186,169,65],[204,184,67],[182,141,156],[198,160,62],[184,125,97],[220,152,71],[460,178,70]],{
   theme:'home',platforms:[lift(943,102,159,8,14,3.4),platform(1810,51,136,'crumble')],
   winds:[[1350,1614]],gusts:[[1350,1614,-27]],branches:[branch(1370,66,73)],
   hazards:[trap(555,140,'gear',11,42,3.5),trap(1135,113,'pendulum',11,37,3.1,1),trap(1960,124,'fan',12,42,3.3),trap(2482,145,'gear',10,33,2.7,1.8)],
   enemies:[patrol(2270,2384,178,61,2215,'nut')],
   hints:[[260,461,'最後の砦。歯車の動きを見よう'],[1325,1490,'風に乗り、最後の高台へ'],[2040,2400,'青い屋根の向こうに、おうちが見える！']] })
];
````

## dist/courses.js

2,780 bytes · SHA-256 `9be643d96db62e9101359b0420dc27abd77a9076471e91064637e1401010381b`

````javascript
import {additionalCourses} from './campaign.js';
export {worlds} from './campaign.js';
// All coordinates and tuning use game pixels and seconds, independent of screen density.
export const tuning = Object.freeze({
  step: 1 / 120, startSpeed: 51, runSpeed: 177, acceleration: 260, turnAcceleration: 1110, brake: 1160,
  iceStartSpeed: 24, iceAcceleration: 150, iceTurnAcceleration: 400, iceBrake: 190,
  jumpSpeed: 289, springJumpSpeed: 367, risingGravity: 580, gravity: 890, cutSpeed: 102, maxHold: .235,
  floatRise: 101, floatFall: 58, floatResponse: 460, jumpBuffer: .115, coyoteTime: .09,
  halfWidth: 13, bodyHeight: 34, ceiling: 43
});
const ground = (x,end,y) => ({x,end,y,kind:'ground'});
const shelf = (x,end,y,kind='ledge') => ({x,end,y,kind});
const originalCourses = [
  {id:'1-1',world:1, title:'朝の芝生広場', art:'meadow', end:2400, goal:2280,
   surfaces:[ground(-400,545,194),ground(545,745,177),ground(745,900,194),
     ground(900,1030,219),ground(1030,1100,205),ground(1100,2800,194),
     shelf(1300,1388,161),shelf(1440,1532,132,'crumble'),shelf(1594,1712,103),
     shelf(1775,1874,116),shelf(1930,2030,145)],
   enemies:[{left:782,right:865,y:194,speed:27,retryX:720},{left:1192,right:1270,y:194,speed:31,retryX:1148},{left:2120,right:2176,y:194,speed:33,retryX:2045}],
   winds:[],branches:[],biscuits:[[499,157],[530,130],[566,119],[602,126],[638,145],[868,159],[913,147],[962,148],[1009,161],[1338,132],[1480,103],[1650,74],[1822,87],[1980,115],[2130,169]],
   hints:[[-10,300,'→ を長押しして走ろう'],[405,610,'ジャンプの長押しで高く跳べるよ'],[670,795,'木の実コロリが来たらジャンプ'],[1280,1450,'上の道の板は、乗ると崩れるよ'],[2010,2185,'木の実コロリは、跳び越すか上から踏もう']]},
  {id:'2-2',world:2,title:'たんぽぽの風の谷',art:'valley',end:2230,goal:2110,
   surfaces:[ground(-400,1080,194),ground(1080,1600,215),ground(1600,1940,109),ground(1940,1985,168),ground(2043,2600,168),
     shelf(560,675,116,'flower'),shelf(1467,1560,111,'flower')],
   enemies:[{left:870,right:930,y:194,speed:21,retryX:820},
     {left:1750,right:1830,y:109,speed:26,retryX:1685}],
   hazards:[],winds:[[280,815],[996,1665]],branches:[{x:1230,end:1340,bottom:92}],
   biscuits:[[320,154],[370,122],[427,93],[603,85],[795,147],[1030,154],[1120,111],[1190,130],[1270,146],[1330,146],[1395,116],[1504,84],[1700,85],[1880,85],[2040,140]],
   hints:[[-10,220,'綿毛の舞う風に入ってみよう'],[276,630,'風の中では、押すと上昇・離すと下降'],[1040,1270,'ジャンプを離して、枝の下へ'],[1340,1510,'もう一度押して、花の足場へ']]},
];

export const courses=[...originalCourses,...additionalCourses].sort((a,b)=>a.id.localeCompare(b.id));
````

## dist/dog.js

10,995 bytes · SHA-256 `a47d5daaa09873197cdea9441d728afd44ce509b2c6dc005a25b8996aa03332d`

````javascript
// Each painted part is a pixel tile. Articulating the tiles keeps the outline crisp at every speed.
const ink = '#533d3b', dark = '#94613f', ochre = '#cb8f56', gold = '#e8af6f';
const tan = '#f4c88b', cream = '#ffe0aa', light = '#ffedc5', white = '#fff4d8';
const blueInk = '#233e78', blue = '#205dc3', sky = '#428ff5', ice = '#86c9ff';

function tile(layers) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 52;
  const brush = canvas.getContext('2d');
  for (const [color, shape] of layers) {
    brush.fillStyle = color;
    const points = shape.trim().split(/\s+/).map(pair => pair.split(',').map(Number));
    const top = Math.min(...points.map(p => p[1]));
    const bottom = Math.max(...points.map(p => p[1]));
    for (let y = top; y < bottom; y++) {
      const crossings = [];
      const mid = y + 0.5;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const a = points[i], b = points[j];
        if ((a[1] > mid) !== (b[1] > mid)) {
          crossings.push(a[0] + (mid - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
        }
      }
      crossings.sort((a,b) => a-b);
      for (let i=1; i<crossings.length; i+=2) {
        const x = Math.ceil(crossings[i-1] - 0.5);
        brush.fillRect(x,y,Math.ceil(crossings[i] - 0.5)-x,1);
      }
    }
  }
  return canvas;
}

const tail = tile([
  [ink, '9,32 5,31 5,29 2,30 3,26 1,27 1,21 3,16 2,15 6,11 6,9 11,8 14,6 18,7 19,6 23,9 24,13 22,18 19,20 14,21 16,24 15,28 11,31'],
  [ochre,'9,31 2,26 3,19 6,14 8,10 14,8 18,8 22,11 23,14 20,18 14,20 13,22 15,25 12,29'],
  [tan, '3,25 3,20 7,14 7,11 13,9 18,8 22,11 22,15 19,18 14,18 10,21 9,26 7,24 7,28'],
  [light,'3,23 4,18 8,13 8,11 14,8 18,9 21,11 22,14 19,16 16,16 18,14 17,12 13,12 10,15 7,17 8,14'],
  [white,'8,12 13,8 17,8 20,10 16,10 12,11 9,14'],
  [cream,'5,20 8,17 12,14 16,13 17,14 13,16 10,19 9,23 7,25 8,20'],
  [gold,'11,27 9,24 11,20 14,17 17,17 13,21 13,24']
]);
const body = tile([
  [ink,'6,30 8,25 13,23 16,20 23,18 30,19 35,17 40,18 44,23 45,29 42,34 42,36 38,36 37,39 33,38 31,40 29,38 27,39 24,37 19,38 15,36 12,37 8,34 7,35'],
  [ochre,'7,30 10,26 16,22 23,20 32,20 37,18 41,20 43,25 43,30 40,35 37,35 34,37 31,37 30,38 26,36 25,37 20,36 16,36 14,34 11,35 9,32 8,33'],
  [tan,'8,29 14,23 20,21 25,19 32,21 37,19 42,23 43,29 41,33 38,33 35,36 33,35 30,36 27,35 26,36 23,33 21,35 17,33 13,34 13,32 9,32'],
  [cream,'10,27 15,23 21,20 26,20 29,21 34,21 39,20 41,24 37,29 34,29 32,31 31,29 28,31 26,29 22,31 20,29 16,31 17,28 13,29 14,26'],
  [light,'13,25 17,22 22,20 27,21 30,22 34,21 32,24 28,24 25,26 25,24 20,25 18,27 19,24'],
  [gold,'10,31 14,29 13,32 16,31 17,30 16,33 13,34 10,33'],
  [light,'27,33 29,31 32,31 35,28 34,32 31,34 31,33 28,35']
]);
const face = tile([
  [ink,'31,8 30,3 32,2 36,4 39,8 42,7 45,3 48,1 50,1 51,6 51,12 53,15 54,19 58,21 59,23 56,26 54,26 52,29 48,30 47,32 44,32 41,35 39,34 35,36 36,33 32,33 33,30 30,30 31,27 28,27 30,23 27,23 29,19 27,19 30,15 29,14 31,12'],
  [gold,'32,11 31,4 33,3 37,6 39,9 43,8 47,3 49,2 50,7 50,12 52,16 53,20 57,21 58,23 55,25 52,26 51,29 47,29 44,32 42,31 40,34 39,33 36,34 37,31 33,32 34,29 31,29 32,25 30,26 32,22 29,22 31,18 29,18 32,14'],
  [tan,'32,12 32,5 36,7 38,11 44,9 48,4 49,4 49,13 52,17 53,21 56,22 55,24 51,26 50,28 47,28 45,30 42,31 42,30 39,32 37,32 38,29 34,30 36,27 32,28 34,23 31,24 33,20 30,21 33,16 31,17'],
  ['#d99178','33,5 36,7 38,11 34,12 33,10'],
  [dark,'34,7 37,10 35,11 34,10'],
  ['#dd9980','45,10 47,6 49,4 49,12 47,13'],
  [dark,'47,10 49,7 49,11 48,12'],
  [cream,'31,17 36,12 40,10 43,11 46,9 47,11 49,12 51,15 52,19 51,21 48,22 47,26 43,29 43,27 39,31 40,28 36,29 37,26 34,26 37,22 33,23 35,19 32,21 34,17'],
  [light,'36,14 39,12 42,12 45,11 46,12 44,14 42,14 39,16 39,15 35,18'],
  [light,'35,21 38,19 40,18 39,21 37,24 37,22 34,24'],
  [light,'40,25 43,21 46,21 44,24 44,26 41,28 42,25'],
  [ochre,'44,17 45,15 48,14 50,16 49,18 46,19'],
  [light,'44,16 46,14 49,14 50,15 47,15 45,17'],
  ['#392e30','45,17 47,16 49,16 50,18 49,20 47,21 45,20'],
  ['#211e25','46,17 49,17 49,19 47,20 46,19'],
  ['#fff7de','46,17 48,17 48,18 46,18'],
  [cream,'47,22 49,20 52,19 55,20 57,22 55,24 52,24 50,26 47,26 45,24'],
  [white,'48,22 50,21 52,20 55,21 55,23 51,23 49,24 47,24'],
  [ink,'48,25 51,25 53,24 55,24 53,26 51,27 48,26'],
  ['#e39388','50,26 52,26 51,27 50,27'],
  ['#322e32','54,20 57,20 59,21 59,23 56,24 54,22'],
  ['#807473','55,20 57,20 57,21 55,21']
]);
const kerchief = tile([
  [blueInk,'30,23 33,24 36,27 41,29 47,29 44,33 42,38 39,36 36,32 32,30 29,27'],
  [blue,'30,24 33,25 36,28 41,30 45,30 43,33 42,36 40,35 37,31 33,29 30,27'],
  [sky,'31,24 35,27 39,29 44,30 42,31 38,30 34,29 31,27'],
  [ice,'32,25 34,26 37,28 34,27'],
  ['#204a9e','40,32 44,31 42,34 42,36']
]);
const scarves = [
  tile([[blueInk,'32,25 28,24 24,25 21,28 26,27 23,30 27,30 32,27'],[blue,'31,25 27,25 23,27 27,26 25,29 28,28 31,27'],[sky,'27,25 30,25 28,26 25,27']]),
  tile([[blueInk,'32,24 27,23 23,24 18,23 20,26 25,27 22,29 27,28 32,27'],[blue,'31,25 27,24 23,25 19,24 22,26 27,26 24,28 28,27 31,26'],[sky,'21,24 24,25 27,24 28,25 24,26']]),
  tile([[blueInk,'32,24 28,23 25,20 19,20 17,18 17,21 20,24 24,25 21,26 25,28 32,27'],[blue,'31,25 27,24 25,21 20,21 18,20 20,23 26,25 23,26 26,27 31,26'],[sky,'19,21 22,22 25,21 26,23 22,23']])
];

const tau = 2 * Math.PI;
const clamp = v => Math.min(1,Math.max(0,v));
const mix = (a,b,t) => a+(b-a)*t;
function smooth(t) {
  t=clamp(t);
  return t*t*(3-2*t);
}

// Phase is advanced by actual ground displacement divided by this distance.
export function strideLength(speed) {
  return 22+32*smooth((Math.abs(speed)-35)/142);
}

const legs = [
  {front:false, far:true,  root:17, rest:17, walk:.50, run:.10},
  {front:true,  far:true,  root:38, rest:40, walk:.75, run:.59},
  {front:false, far:false, root:13, rest:12, walk:.00, run:.00},
  {front:true,  far:false, root:35, rest:35, walk:.25, run:.48}
];

function pawPosition(leg, s) {
  const {front,far,rest} = leg;
  const ground=46-(far ? 1 : 0);
  if (!s.grounded) {
    if (s.wind) {
      const sway=Math.sin(s.time*3+(front?1.3:0)+(far?.8:0));
      return {x:rest+(front?2:-2)+sway, y:ground-2+sway, curl:.24};
    }
    const rise=clamp(-s.verticalVelocity/230), fall=clamp(s.verticalVelocity/175);
    const offset=front ? -2-3*rise+9*fall : 4-13*rise-4*fall;
    const lift=front ? 8+rise-7*fall : 7-4*rise-3*fall;
    return {x:rest+offset+(far?1:0),y:ground-lift+(far?1:0),curl:.68-.60*fall};
  }
  if (s.skidding) return {x:rest+(front?4:-3),y:ground,curl:.12};
  if (s.speed<2) return {x:rest,y:ground,curl:0};

  const g=s.gallop;
  const p=(1+s.phase-mix(leg.walk,leg.run,g))%1;
  const contact=mix(.64,.27,g);
  const span=s.stride*contact;
  // During support the sole travels exactly opposite the body over the ground.
  const bias=front ? 1+2*g : -1-1.5*g;
  if (p<contact) return {x:rest+bias+span/2-s.stride*p,y:ground,curl:0};
  // Match the rearward velocity at toe-off and at the next touch-down.
  const t=(p-contact)/(1-contact);
  const pass=Math.sin(Math.PI*t)**2;
  const travel=span*(smooth(t)-.5)-s.stride*(1-contact)*t*(1-t)*(1-2*t);
  return {x:rest+bias+travel,y:ground-pass*mix(front?4:5,front?8:9,g),curl:pass};
}

// Paint one tapered pixel silhouette around the bones. Combining the spans first
// avoids seams between joints and keeps the paws connected at every phase.
function paintChain(ctx,color,nodes) {
  const left=new Int8Array(56).fill(100), right=new Int8Array(56).fill(-100);
  let top=55,bottom=0;
  for (let i=1;i<nodes.length;i++) {
    const a=nodes[i-1],b=nodes[i];
    const steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));
    for(let j=0;j<=steps;j++){
      const f=j/steps, x=mix(a[0],b[0],f), y=mix(a[1],b[1],f), r=mix(a[2],b[2],f);
      const first=Math.max(0,Math.ceil(y-r-.5)), last=Math.min(55,Math.floor(y+r-.5));
      top=Math.min(top,first);bottom=Math.max(bottom,last);
      for(let row=first;row<=last;row++){
        const dy=row+.5-y, half=Math.sqrt(Math.max(0,r*r-dy*dy));
        left[row]=Math.min(left[row],Math.ceil(x-half-.5));
        right[row]=Math.max(right[row],Math.floor(x+half-.5));
      }
    }
  }
  ctx.fillStyle=color;
  for(let row=top;row<=bottom;row++) if(right[row]>=left[row]) ctx.fillRect(left[row],row,right[row]-left[row]+1,1);
}

function drawLeg(ctx,leg,paw,bodyY,crouch) {
  const {front,far,root}=leg;
  const sole=Math.round(paw.y), toes=paw.x;
  const rootY=(front?28:27)+bodyY+(front?crouch:0);
  // Forearms fold rearward at the elbow. The rear stifle folds forward while
  // the hock sits behind the paw; its short metatarsal points back to the toes.
  const jointX=toes-(front?1.4:3.3)-paw.curl*(front?-1:2.7);
  const jointY=sole-(front?3.3:6.0)-paw.curl*(front?1.5:0);
  const dx=jointX-root, dy=jointY-rootY, d=Math.max(1,Math.hypot(dx,dy));
  const length=front?8.4:8.0;
  const fold=Math.sqrt(Math.max(1,length*length-d*d/4))*(front?-1:1);
  const kneeX=root+dx/2+dy/d*fold, kneeY=rootY+dy/2-dx/d*fold;
  const joints=[
    [root,rootY,front?3.9:5],
    [kneeX,kneeY,front?2.6:3.4],
    [jointX,jointY,front?1.7:1.9],
    [toes-0.5,sole-2,2],
    [toes+2.5,sole-1.65,1.65]
  ];
  paintChain(ctx,far?dark:ink,joints);
  const inner=joints.map(([x,y,r])=>[x,y-.15,r-.75]);
  paintChain(ctx,far?ochre:gold,inner);
  paintChain(ctx,far?tan:cream,[[root-.5,rootY,2.5],[kneeX-.5,kneeY-.6,1.35]]);
  ctx.fillStyle=far?tan:light;
  ctx.fillRect(Math.round(toes),sole-3,3,1);
}

export function drawDog(ctx,x,y,{time=0,phase,velocity=0,verticalVelocity=0,grounded=true,wind=false,skidding=false,land=0,facing=1}={}) {
  const speed=Math.abs(velocity), gallop=smooth((speed-86)/68), stride=strideLength(speed);
  const cycle=phase ?? time*speed/stride;
  const p=cycle-Math.floor(cycle);
  const s={time,phase:p,speed,verticalVelocity,grounded,wind,skidding,gallop,stride};
  const moving=grounded && !skidding && speed>=2;
  const crouch=grounded ? Math.max(skidding?2:0,Math.round(3*clamp(land))) : 0;
  const walkBob=.7*Math.cos(2*tau*(p-.1));
  const runBob=2.1*Math.cos(2*tau*(p-.11))-.5*Math.cos(tau*(p-.42));
  const bodyY=Math.round(crouch*.55+(moving ? mix(walkBob,runBob,gallop) : 0));
  const extension=moving ? gallop*Math.cos(tau*(p-.42)) : 0;
  const headX=Math.round(1.6*extension);
  const headY=bodyY+crouch+(moving?Math.round(gallop*Math.cos(tau*(p-.55))):0);
  const tailY=bodyY+Math.round(moving ? Math.cos(tau*p)*(1+gallop) : Math.sin(time*3));
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  ctx.scale(facing<0?-1:1,1);
  ctx.translate(-29,-46);
  ctx.imageSmoothingEnabled=false;
  for (const leg of legs) drawLeg(ctx,leg,pawPosition(leg,s),bodyY,crouch);
  ctx.drawImage(tail,-Math.round(extension),tailY);
  ctx.drawImage(body,0,bodyY);
  ctx.drawImage(face,headX,headY);
  const scarf=wind?2:(speed>100 ? (Math.sin(tau*p)>.5 ? 2 : 1) : 0);
  ctx.drawImage(scarves[scarf],headX,headY);
  ctx.drawImage(kerchief,headX,headY);
  ctx.restore();
}
````

## dist/enemies.js

3,509 bytes · SHA-256 `478df37e3ef8e0753bff51f1cdbe9ef8add96b82586251eef7133d6387494a1d`

````javascript
import {floorHeight} from './terrain.js';
// Patrols are specified per course. Each run owns its enemies and their defeat state.
export function spawnEnemies(course){
 return course.enemies.map(spec=>({...spec,x:spec.right,floorY:spec.y,facing:-1,defeated:false}));
}
const radius=9,height=14;
export function encounter(p,oldY,dt,events){
 for(const e of p.enemies){
   if(e.defeated)continue;
   const previousTop=e.y-height;
   e.x+=e.facing*e.speed*dt;
   if(e.x<=e.left){e.x=e.left;e.facing=1}
   if(e.x>=e.right){e.x=e.right;e.facing=-1}
   if(e.kind==='nut'){
     const ground=p.surfaces.find(s=>s.kind==='ground'&&s.x<=e.x&&s.end>=e.x);
     if(ground)e.y=floorHeight(ground,e.x);
   }
   if(e.kind==='hopper'){
     const air=Math.max(0,(p.time%2.1-1.38)/.72);
     e.y=e.floorY-96*air*(1-air);
   }
   const top=e.y-height;
   if(p.recovery>0||Math.abs(p.x-e.x)>=radius+10||p.y<top||p.y-30>=e.y)continue;
   if(oldY<=previousTop+1&&p.y>=oldY){
     e.defeated=true;p.y=top;p.vy=-198;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
     events.push('stomp');
   }else{
     p.x=e.retryX;
     const bank=p.surfaces.find(s=>s.kind==='ground'&&s.x<=e.retryX&&s.end>=e.retryX);
     p.y=bank?floorHeight(bank,e.retryX):e.y;p.support=p.surfaces.indexOf(bank);p.vx=0;p.vy=0;p.land=1;p.grounded=true;
     p.buffer=0;p.coyote=0;p.recovery=.55;p.wind=false;
     events.push('bump');
   }
 }
}
const sprite=[
 '          ll        ',
 '       llggl        ',
 '      lgggl         ',
 '        ss          ',
 '     ssssssss       ',
 '   ssooaaaoooss     ',
 '  sooaaoooaaooos    ',
 ' sooooaaooaaaooos   ',
 ' sssbbbbbbbbbbsss   ',
 '  sbbrhrrrrrbbss    ',
 '  sbrhhrrrrrsbbs    ',
 '  sbrrhrrrrrwsss    ',
 '   sbrrrrrrrssss    ',
 '    sbbrrrbbss      ',
 '     ssssssss       '
];
const palette={l:'#3a613f',g:'#a6bd53',s:'#513a35',o:'#995b3a',a:'#d1a060',b:'#985438',r:'#c97945',h:'#efad6b',w:'#fff2c7'};
let tile;
function beetleTile(){
 if(tile)return tile;
 tile=document.createElement('canvas');tile.width=20;tile.height=sprite.length;
 const brush=tile.getContext('2d');
 sprite.forEach((row,y)=>[...row].forEach((c,x)=>{if(palette[c]){brush.fillStyle=palette[c];brush.fillRect(x,y,1,1)}}));
 return tile;
}
export function drawEnemy(g,e,t){
 if(e.defeated)return;
 if(e.kind==='hopper'){
   const phase=t%2.1,crouch=phase>1.15&&phase<1.38?2:0;
   g.fillStyle='#51473960';g.fillRect(Math.round(e.x)-8,e.floorY-1,16,2);
   g.save();g.translate(Math.round(e.x),Math.round(e.y));g.scale(e.facing,1);
   const r=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
   r('#55483a',-9,-12+crouch,18,9-crouch);r('#cb9361',-7,-13+crouch,14,9-crouch);
   r('#847a43',-4,-18+crouch,3,6);r('#b1b44f',-8,-18+crouch,5,3);
   r('#f4cf83',2,-10+crouch,5,4);r('#302e29',5,-10+crouch,2,2);
   r('#66503d',-8,-4,5,4);r('#66503d',3,-4,5,4);g.restore();return;
 }
 if(e.kind==='nut'){
   g.save();g.translate(Math.round(e.x),Math.round(e.y-8));g.rotate(t*e.facing*e.speed/8);
   g.fillStyle='#583d35';g.fillRect(-7,-6,14,12);g.fillRect(-5,-8,10,16);
   g.fillStyle='#cf9455';g.fillRect(-5,-6,10,12);g.fillStyle='#f6c67e';g.fillRect(-2,-5,2,8);
   g.fillStyle='#87603c';g.fillRect(-7,-5,14,4);g.restore();return;
 }
 const step=Math.sin(t*9+e.left)>0?1:-1;
 g.save();g.translate(Math.round(e.x),e.y);g.scale(e.facing,1);
 g.fillStyle='#413d3b66';g.fillRect(-9,0,18,2);
 g.fillStyle='#543e32';g.fillRect(-6+step,-3,3,3);g.fillRect(2-step,-3,3,3);
 g.drawImage(beetleTile(),-10,-17+(step>0?1:0));g.restore();
}
````

## dist/game.js

12,202 bytes · SHA-256 `53fb10f96c0dab1b14775f34610437ba4f843aeed3dbbca5f8c06541c880a8ed`

````javascript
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
 '<p>木の葉を追って、丘の上のおうちへ。青い屋根の道しるべをくぐるとクリア！</p><p><b>← →</b>　押し続けると走るよ。指を滑らせて方向転換。</p><p><b>ジャンプ</b>　短く押すと低く、長押しで高く。</p><p><b>綿毛の風</b>　押すと上昇、離すとゆっくり下降。</p>',[['ホーム画面に追加',()=>{mode='install';show()}],['タイトルへ',home]]);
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
````

## dist/guardians.js

11,960 bytes · SHA-256 `d89e0671ed9aed225c7581128b8f551d25276f37739adbc12f111a484518c05f`

````javascript
// Each keeper defends a stretch of its own fortress. Distances are in game pixels.
// Each keyframe gives cycle fraction, horizontal displacement and height above the floor.
// The final resting interval is a readable opportunity to land on the keeper.
const keepers=[
 {name:'年輪イノシシ',shape:'boar',color:'#ad7849',trim:'#e7c384',hits:2,period:3.1,hint:'突進を越えて背中へ',
  path:[[0,0,0],[.22,7,0],[.39,-53,0],[.53,-53,0],[.82,0,0]]},
 {name:'風車ガ',shape:'moth',color:'#78a385',trim:'#f2da8a',hits:2,period:3.4,hint:'舞い降りたら背中へ',
  path:[[0,0,0],[.25,0,35],[.37,-13,40],[.55,-33,8],[.62,-36,0],[.81,0,0]]},
 {name:'振り子フクロウ',shape:'owl',color:'#817498',trim:'#efbd65',hits:3,period:3.2,hint:'振り子の折り返しを狙おう',
  path:[[0,0,0],[.22,0,0],[.37,13,28],[.52,-15,4],[.66,-43,22],[.79,-33,4],[.94,0,0]]},
 {name:'ゼンマイ大カブト',shape:'beetle',color:'#637d70',trim:'#ebbc69',hits:3,period:2.9,opening:.54,pulses:1,hint:'衝撃波を跳んで金色の背へ',
  path:[[0,0,0],[.24,0,0],[.36,-15,26],[.43,-20,0],[.69,-20,0],[.88,0,0]]},
 {name:'岩甲アルマジロ',shape:'shell',color:'#94816b',trim:'#e9ae76',hits:3,period:3.4,opening:.57,hint:'落石を甲羅に誘って離れよう',
  path:[[0,0,0],[.19,6,0],[.38,-61,0],[.53,-4,0],[.63,0,0]]},
 {name:'氷晶ノウサギ',shape:'hare',color:'#83aec2',trim:'#dff2e9',hits:3,period:3,opening:.61,hint:'二度着地したら金色の背へ',
  path:[[0,0,0],[.15,0,0],[.26,-16,21],[.36,-29,0],[.51,-44,49],[.64,-56,0],[.78,-56,0],[.95,0,0]]},
 {name:'木枯らしトビ',shape:'kite',color:'#a08062',trim:'#e4bc78',hits:4,period:3.3,opening:.58,hint:'羽の下を走り、金色の背へ',
  path:[[0,0,0],[.23,9,55],[.4,0,51],[.56,-64,5],[.72,-56,0],[.94,0,0]]},
 {name:'夕星の大ジカ',shape:'stag',color:'#9a675a',trim:'#ffcf76',hits:4,period:3.1,opening:.59,pulses:2,hint:'角が光ったら波を跳んで背中へ',
  path:[[0,0,0],[.23,9,0],[.36,-20,26],[.43,-44,0],[.66,-44,0],[.91,0,0]],
  finalPath:[[0,0,0],[.17,4,0],[.29,-35,19],[.36,-53,0],[.47,-28,34],[.58,0,0],[.87,0,0]]}
];
export function arena(world,entry,floor){
 const spec=keepers[world-1];
 return {opening:0,...spec,entry,floor,gate:entry+225+(spec.hits-1)*94};
}
export function newKeeper(a){
 return a?{active:false,startedAt:0,hp:a.hits,time:0,x:a.entry+134,y:a.floor,retreat:0,origin:0,defeatedAt:0,rockCycle:-1,rockX:null}:null;
}
export function keeperIntroVisible(p){
 const k=p.keeper;
 return !!k&&k.active&&k.hp>0&&p.time-k.startedAt<3;
}
function anchor(a,hp){return a.entry+134+(a.hits-hp)*94}
function placeKeeper(a,k,phase,home){
 const path=k.hp<=2&&a.finalPath?a.finalPath:a.path;
 let prev=path[0];
 for(let i=1;i<path.length;i++){
   const next=path[i];
   if(phase<=next[0]){
     const t=(phase-prev[0])/(next[0]-prev[0]),ease=t*t*(3-2*t);
     k.x=home+prev[1]+(next[1]-prev[1])*ease;
     k.y=a.floor-prev[2]-(next[2]-prev[2])*ease;
     return;
   }
   prev=next;
 }
 k.x=home+prev[1];k.y=a.floor-prev[2];
}
// Collision and painting sample the same attack, including its harmless warning.
export function keeperAttack(a,k,index=0){
 const t=k.time%a.period,home=anchor(a,k.hp);
 if(a.shape==='shell'){
   const age=t-a.period*.38,x=k.rockX??home-77;
   if(age<-.65||age>.48)return null;
   return {kind:'rock',x,y:a.floor-108+Math.max(0,age)**2*450,r:8,warning:age<0};
 }
 if(a.shape==='kite'){
   const age=t-a.period*.34;
   if(age<0||age>1.05)return null;
   return {kind:'feather',x:home-12-age*136,y:a.floor-49+3*Math.sin(age*5),r:5};
 }
 if(!a.pulses||index>=a.pulses||(index===1&&k.hp>2))return null;
 const late=a.finalPath&&k.hp<=2;
 const emission=late?(index===1?.58:.36):.43;
 const age=t-a.period*emission;
 if(age<0||age>1.1)return null;
 return {kind:'wave',x:home-(late?(index?0:53):a.shape==='beetle'?20:44)-age*112,y:a.floor-4,r:5};
}
function hitKeeper(p,events){
 const k=p.keeper;
 k.hp--;k.origin=k.x;k.retreat=.58;k.time=0;k.rockCycle=-1;k.rockX=null;
 if(!k.hp)k.defeatedAt=p.time;
 events.push(k.hp?'keeperHit':'keeperClear');
}
export function keeperStep(p,oldY,events,dt){
 const a=p.course.arena,k=p.keeper;
 if(!k||!k.hp||p.x<a.entry-2)return false;
 if(!k.active){
   k.active=true;k.startedAt=p.time;
   p.checkpoint={x:a.entry,y:a.floor,support:p.course.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=a.entry&&s.end>a.entry)};
 }
 p.x=Math.min(p.x,a.gate-15);
 const previousY=k.y,home=anchor(a,k.hp);
 if(k.retreat>0){
   k.retreat=Math.max(0,k.retreat-dt);
   const t=1-k.retreat/.58;
   k.x=k.origin+(home-k.origin)*t;k.y=a.floor-17*Math.sin(t*Math.PI);
   return false;
 }
 k.time+=dt;
 const phase=(k.time%a.period)/a.period;
 placeKeeper(a,k,phase,home);
 if(a.shape==='shell'){
   const cycle=Math.floor(k.time/a.period);
   if(k.rockCycle!==cycle&&phase>=.38-.65/a.period){
     k.rockCycle=cycle;
     k.rockX=p.x>a.entry+36?Math.min(p.x,a.gate-20):home-77;
   }
   const stone=keeperAttack(a,k);
   if(stone&&!stone.warning&&Math.abs(stone.x-k.x)<26&&stone.y+stone.r>=k.y-32){
     hitKeeper(p,events);return false;
   }
 }
 if(p.recovery>0)return false;
 const top=k.y-35;
 if(Math.abs(p.x-k.x)<31&&p.y>=top&&p.y-28<k.y){
   if(oldY<=previousY-35+1&&p.y>=oldY){
     if(phase<a.opening){
       p.y=top;p.vy=-184;p.vx=p.x<k.x?-95:95;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
       events.push('armor');return false;
     }
     hitKeeper(p,events);
     p.y=top;p.vy=-221;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
     return false;
   }
   return true;
 }
 for(let i=0;i<(a.pulses||1);i++){
   const shot=keeperAttack(a,k,i);
   if(!shot||shot.warning||shot.x<a.entry+24||p.x<a.entry+32)continue;
   if(Math.abs(p.x-shot.x)<shot.r+7&&p.y>=shot.y-shot.r&&p.y-29<=shot.y+shot.r)return true;
 }
 return false;
}

// Pixel silhouettes, two sprite rows per band from the crown to the feet.
const bodyRows={
 boar:[11,15,18,20,21,22,22,21,20,17,14,9],
 moth:[4,6,6,8,8,7,7,6,5,4,3,2],
 owl:[11,15,15,14,13,13,14,13,12,10,8,5],
 beetle:[8,13,17,20,22,23,23,22,19,16,11,8],
 shell:[8,13,17,20,22,23,23,21,19,15,11,8],
 hare:[5,8,10,11,13,15,17,18,18,16,14,10],
 kite:[6,8,10,11,12,13,12,11,9,7,5,3],
 stag:[8,13,16,17,18,18,17,15,9,6,4,3]
};
export function drawKeeper(g,p){
 const a=p.course.arena,k=p.keeper;
 if(!k)return;
 // Raise the barred arch after the last hit. The blue-roofed sign stands beyond it.
 const y=a.floor,x=a.gate;
 const opened=k.hp?0:Math.min(1,(p.time-k.defeatedAt)/.48);
 g.fillStyle='#504337';g.fillRect(x-14,y-69,7,69);g.fillRect(x+22,y-69,7,69);
 g.fillStyle='#b68c58';g.fillRect(x-13,y-67,2,66);g.fillRect(x+23,y-67,2,66);
 g.fillStyle='#513f34';g.fillRect(x-18,y-74,50,9);
 g.fillStyle='#dfb977';g.fillRect(x-17,y-73,48,3);
 const bars=Math.round(62*(1-opened))+3;
 for(let i=0;i<5;i++){
   g.fillStyle='#635c50';g.fillRect(x-7+i*6,y-65,4,bars);
   g.fillStyle='#b1a181';g.fillRect(x-7+i*6,y-65,1,bars);
 }
 g.fillStyle='#92714a';g.fillRect(x-8,y-68+bars,33,3);
 if(!k.hp){
   const t=p.time-k.defeatedAt;
   if(t<.7)for(let i=0;i<9;i++){
     const angle=i*2.4;
     g.fillStyle=i%2?'#edbc60':'#fff2b8';
     g.fillRect(Math.round(k.x+Math.cos(angle)*(6+t*43)),Math.round(k.y-19+Math.sin(angle)*(6+t*39)-t*19),3,3);
   }
   return;
 }
 const phase=k.time%a.period/a.period,warn=k.active&&!k.retreat&&phase<.29;
 const cx=Math.round(k.x),base=Math.round(k.y);
 g.fillStyle='#383b385c';g.fillRect(cx-21,a.floor-2,43,3);
 // Offset the meter from the stomp target and draw the dog over it on a crossing.
 if(k.active&&!keeperIntroVisible(p)){
   const left=cx+13,top=base-59;
   g.fillStyle='#26353a';g.fillRect(left,top,8*a.hits+2,6);
   for(let i=0;i<a.hits;i++){
     g.fillStyle=i<k.hp?'#efb958':'#65625c';g.fillRect(left+2+8*i,top+1,6,4);
     if(i<k.hp){g.fillStyle='#ffebaa';g.fillRect(left+2+8*i,top+1,6,1)}
   }
 }
 const r=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(cx+Math.round(x*1.2),base+Math.round(y*1.2),Math.ceil(w*1.2),Math.ceil(h*1.2))};
 const ink='#393940',light=a.trim,coat=a.color;
 // Broken-up silhouettes distinguish ears, antlers, wings, shell and clockwork horn.
 const leg=Math.round(Math.sin(k.time*13)*2);
 const winged=['moth','kite','owl'].includes(a.shape);
 const stance=winged?5:a.shape==='hare'?11:15;
 r(ink,-stance,-8,5,6+leg);r(ink,stance-4,-8,5,6-leg);
 r('#c8ac88',-stance-2,-3+leg,6,2);r('#c8ac88',stance-5,-3-leg,6,2);
 const rows=bodyRows[a.shape];
 for(let i=0;i<rows.length;i++){
   const w=rows[i],y=-28+2*i;
   r(ink,-w,y,w*2,2);r(coat,-w+2,y,w*2-5,2);
   if(i<6)r(light,-w+4,y,Math.max(2,11-i),1);
   if(i>6&&w>=7)r('#574e46',w-8,y,5,2);
 }
 r(ink,-22,-18,winged?20:13,12);r(coat,-22,-17,winged?19:12,9);
 r(light,-20,-10,10,2);r(ink,-24,-16,4,3);
 switch(a.shape){
   case 'boar':
     r('#967044',4,-24,3,14);r('#84613e',10,-23,2,10);r(coat,-24,-17,11,10);r('#eadbb4',-24,-18,3,6);r(ink,13,-26,4,7);r(light,17,-27,4,3);break;
   case 'kite':
     for(let i=0;i<6;i++){
       const flap=Math.round(Math.sin(k.time*6)*i);
       r(i%2?light:coat,3+i*5,-23-i*2+flap,9,5);r(coat,-7-i*4,-22-i+flap,7,4);
     }
     r('#e4b165',-27,-19,7,4);r('#fff0c6',-21,-24,7,3);break;
   case 'moth':
     for(const dir of [-1,1])for(let i=0;i<4;i++){const wingY=-20-i*2+Math.round(Math.sin(k.time*8)*3);r(i%2?light:coat,dir*(7+5*i)-4,wingY,10,15-i*2)}
     r(light,-23,-17,6,4);r(ink,3,-19,5,6);r(light,4,-18,2,2);break;
   case 'owl':
     r(coat,-18,-30,5,9);r(coat,10,-30,5,9);r(light,-18,-22,11,9);r(light,-4,-22,10,8);r('#a56c3e',-9,-16,6,5);break;
   case 'beetle':
     r(ink,-25,-28,5,16);r('#bd9c65',-24,-28,3,12);r(ink,-30,-31,5,8);r(light,-29,-31,2,6);r(light,-24,-17,8,3);
     r('#42605b',-1,-25,15,4);r('#91a89b',3,-24,9,2);
     r('#7d694a',-1,-17,6,9);r(light,-1,-17,2,6);
     r('#c39155',7,-21,10,13);r(light,5,-18,14,7);r(light,10,-22,4,15);r(ink,9,-17,6,5);r('#ae956c',11,-16,2,2);break;
   case 'shell':
     for(let i=0;i<3;i++){r(ink,-1+5*i,-24,2,15);r(light,1+5*i,-23,2,11)}
     r(coat,18,-14,8,5);r(light,24,-12,5,3);r(ink,-16,-11,3,2);break;
   case 'hare':
     r(coat,1,-42,5,18);r(coat,10,-39,6,14);r(light,2,-39,2,10);r(light,19,-19,7,6);break;
   case 'stag':
     r(coat,-21,-26,7,17);r(coat,-14,-8,4,9);r(coat,11,-9,4,10);
     for(const dir of [-1,1]){r(light,dir*8,-39,3,15);r(light,dir*13,-40,3,9);r(light,Math.min(dir*8,dir*13),-33,7,3)}
     break;
 }
 r('#4b4145',-18,-22,9,6);r('#fff1d2',-17,-21,5,3);r(ink,-17,-21,2,3);
 const exposed=phase>=a.opening&&!k.retreat;
 r(exposed?'#f5bc46':'#74818a',-12,-29,24,4);r(exposed?'#fff4a9':'#b5c2c5',-7,-30,14,2);
 if(exposed&&a.opening){r('#ffe59c',-9,-36,2,3);r('#fff5bd',6,-35,2,3)}
 if(a.shape==='shell'&&phase>.19&&phase<.54&&!k.retreat){
   for(let i=0;i<5;i++){
     const angle=k.time*13+i*Math.PI*.4;
     r(light,Math.round(12*Math.cos(angle)),-15+Math.round(10*Math.sin(angle)),4,3);
   }
 }
 if(a.shape==='stag'&&k.hp<=2){
   r('#ffe398',-16,-41,4,3);r('#ffe398',11,-41,4,3);
 }
 if(warn){
   r('#f2c487',-2,-48,3,8);r('#ffdfa3',-2,-38,3,3);
 }
 if(k.active&&!k.retreat)for(let i=0;i<(a.pulses||1);i++){
   const shot=keeperAttack(a,k,i);
   if(!shot||shot.x<a.entry+24)continue;
   const sx=Math.round(shot.x),sy=Math.round(shot.y);
   if(shot.kind==='rock'){
     g.fillStyle='#684c3c';g.fillRect(sx-11,y-2,22,2);
     g.fillStyle='#f4ce99';g.fillRect(sx-8,y-3,3,2);g.fillRect(sx+6,y-3,3,2);
     const shake=shot.warning?Math.round(Math.sin(k.time*44)*2):0;
     g.fillStyle='#544941';g.fillRect(sx-7+shake,sy-6,14,12);g.fillRect(sx-4+shake,sy-9,9,17);
     g.fillStyle='#aa8a6b';g.fillRect(sx-5+shake,sy-6,9,5);
     if(shot.warning){g.fillRect(sx+2,sy+13,2,2);g.fillRect(sx-4,sy+18,2,2)}
   }else if(shot.kind==='feather'){
     for(let j=0;j<5;j++){
       g.fillStyle=j%2?'#e4bd79':'#ffebaa';g.fillRect(sx-8+j*3,sy+2-j,5,j===4?2:4);
     }
   }else{
     g.fillStyle='#eab475';g.fillRect(sx-6,sy+1,12,3);g.fillRect(sx-3,sy-3,5,4);
     g.fillStyle='#fff1c4';g.fillRect(sx-2,sy-4,2,4);
   }
 }
}
````

## dist/index.html

4,406 bytes · SHA-256 `6ae9945dad40c559adcfed86b108bb251e8002a53f521b22df494f6687ccfa07`

````html
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; manifest-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#192e38"><title>ポメと風の帰り道</title>
<meta name="description" content="青いバンダナのポメラニアンと、丘の上のおうちへ。スマホ横持ちで遊ぶドット絵アクション。">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" sizes="180x180" href="art/icons/pome-180.png?v=sunset-portrait">
<meta name="apple-mobile-web-app-title" content="ポメと風の帰り道">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="icon" type="image/png" sizes="192x192" href="art/icons/pome-192.png?v=sunset-portrait"><link rel="preload" href="art/title.webp" as="image"><link rel="stylesheet" href="style.css">
</head><body>
<svg class="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
<symbol id="flag" viewBox="0 0 24 24"><path d="M3 2h2v2h6V3h8v2h3v10h-5v-2h-6v2H5v7H3z"/></symbol>
<symbol id="book" viewBox="0 0 24 24"><path d="M1 5h8v1h2v1h2V6h2V5h8v14h-8v1h-2v1h-2v-1H9v-1H1zm3 3v8h5v1h2V9H9V8zm11 0v1h-2v8h2v-1h5V8z"/></symbol>
<symbol id="play" viewBox="0 0 16 16"><path d="M4 2h2v1h2v2h2v1h2v1h2v2h-2v1h-2v1H8v2H6v1H4z"/></symbol>
<symbol id="bone" viewBox="0 0 24 24"><path d="M3 5h4v2h2v2h6V7h2V5h4v2h2v4h-2v2h2v4h-2v2h-4v-2h-2v-2H9v2H7v2H3v-2H1v-4h2v-2H1V7h2z"/></symbol>
<symbol id="leaf" viewBox="0 0 24 24"><path d="M20 2h3v7h-2v4h-3v3h-4v2H8v-2H6v-3h2V9h3V6h4V4h5zM6 16h3v3H6v2H3v2H1v-3h3v-2h2z"/></symbol>
<symbol id="phone" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M2 5h20v2h2v10h-2v2H2v-2H0V7h2zm1 3v8h16V8zm18 3v2h1v-2z"/></symbol>
</defs></svg>
<main id="home">
 <div class="scene" aria-hidden="true"></div><div class="motes" aria-hidden="true"></div>
 <div class="titlemenu">
  <section class="logo"><h1><img src="art/logo.png" alt="ポメと風の帰り道"></h1><div class="english"><i></i><span>POME'S WAY HOME</span><i></i></div></section>
  <nav class="startmenu" aria-label="タイトルメニュー">
   <button id="begin"><svg><use href="#play"/></svg><span>はじめから</span></button>
   <button id="choose"><svg><use href="#flag"/></svg>コース選択</button>
  </nav>
  <button id="help" class="smallbtn"><svg><use href="#book"/></svg>あそびかた</button>
 </div>
</main>
<section id="game" hidden aria-label="ゲーム画面"><canvas id="worldcanvas" role="img"></canvas>
<div class="hud"><div class="hudtitle"><b id="hudnum"></b><span id="hudname"></span></div><div id="duel" hidden><b id="keeper-name"></b><span id="keeper-health" aria-hidden="true"></span><span id="keeper-tip"></span></div><div class="bisc"><svg><use href="#bone"/></svg><b id="biscount">0</b></div><button class="pausebtn" id="pause" aria-label="一時停止">Ⅱ</button></div>
<div class="controls"><div id="pad"><button id="left" aria-label="左へ移動">←</button><button id="right" aria-label="右へ移動">→</button></div><button id="jump"><span>▲</span>ジャンプ</button></div><div id="hint"></div></section>
<section id="ending" hidden aria-label="エンディング">
 <div class="endingpanel"><div class="tiny">THE END</div><h1>ただいま。</h1>
 <p>風と木の葉を追いかけた長い一日。<br>ポメは自分のベッドで、まあるくなりました。</p>
 <div><button id="endhome" class="action">タイトルへ</button><button id="endcourses" class="action">コース選択へ</button></div></div>
</section>
<dialog id="dialog" aria-labelledby="dialogtitle"><div class="dialoginner"><div id="dialogtag" class="tiny"></div><h2 id="dialogtitle"></h2><div id="dialogbody"></div><div id="actions"></div></div></dialog>
<div id="rotate"><div class="rotbox"><svg><use href="#phone"/></svg><h2>スマホを横向きにしてね</h2><p id="rotate-note" hidden>一時停止中です。横に戻して「つづける」をタップしてね。</p></div></div>
<script type="module" src="game.js"></script></body></html>
````

## dist/input.js

1,673 bytes · SHA-256 `46c1da007370c85387753fe011ebd669776664247fc11075f25c2a1833f92f21`

````javascript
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
````

## dist/manifest.webmanifest

779 bytes · SHA-256 `f1fde0a71f7a65d73f356d63892d5e9b1fa94a2f169ecd7e0427227cffded77b`

````json
{
  "id": "./",
  "lang": "ja",
  "name": "ポメと風の帰り道",
  "short_name": "ポメと風の帰り道",
  "description": "青いバンダナのポメラニアンと、丘の上のおうちへ帰る横スクロールアクション。",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "landscape",
  "background_color": "#192e38",
  "theme_color": "#192e38",
  "icons": [
    { "src": "art/icons/pome-192.png?v=sunset-portrait", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "art/icons/pome-512.png?v=sunset-portrait", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "art/icons/pome-512.png?v=sunset-portrait", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
````

## dist/orientation.js

2,186 bytes · SHA-256 `edfdfd118b8b8a0e3df6a3dfaee3deff8fa80c3c537d7a716812d1e9833a1f20`

````javascript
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
````

## dist/physics.js

6,571 bytes · SHA-256 `0639812d033011a5c3c8450e3daad84f12aab6222a240ee9558a39b07944519b`

````javascript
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
````

## dist/render.js

12,444 bytes · SHA-256 `f902928b9859fa0c2847f30bea1fec02f3d07ee5e60c0b3da05fe9eb2f55172a`

````javascript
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
function branch(g,b,art){
 if(art==='cavern'){
   const width=b.end-b.x;
   g.fillStyle='#51584c';g.fillRect(b.x,0,width,b.bottom-3);
   for(let k=0;k<width;k+=8){
     const w=Math.min(8,width-k),foot=b.bottom-Math.round(3*Math.abs(Math.cos(k*.12)));
     g.fillStyle=k%3?'#616956':'#6a715d';g.fillRect(b.x+k,0,w,foot-3);
     for(let j=0;j<foot-12;j+=6){
       const layer=Math.floor((j+Math.sin(k*.055)*5)/11);
       g.fillStyle=['#5b6454','#626b58','#707660','#777d64'][((layer%4)+4)%4];
       g.fillRect(b.x+k,j,w,6);
       if((j+k)%5===0){g.fillStyle='#8b9077';g.fillRect(b.x+k+1,j+1,Math.max(1,w-3),1)}
     }
     g.fillStyle='#514e43';g.fillRect(b.x+k,foot-4,w,3);
     g.fillStyle='#a49777';g.fillRect(b.x+k+1,foot-9,Math.max(1,w-2),2);
   }
   return;
 }
 const y=b.bottom;g.fillStyle='#453f37';g.fillRect(b.x,0,b.end-b.x,y-3);g.fillRect(b.x+4,y-3,b.end-b.x-7,3);
 g.fillStyle='#795637';g.fillRect(b.x,0,b.end-b.x,y-8);
 for(let i=0;i<60;i++){const x=b.x+hash(i+47)*(b.end-b.x-9)|0,py=hash(i+129)*(y-8)|0;g.fillStyle=i%3?'#986641':'#624b36';g.fillRect(x,py,5+(i%5),2)}
 for(let i=-5;i<b.end-b.x;i+=7){const drop=hash(i+78)*31|0;g.fillStyle='#335d4c';g.fillRect(b.x+i,0,11,drop+31);g.fillStyle='#50805a';g.fillRect(b.x+i,0,9,drop+24);g.fillStyle='#749961';g.fillRect(b.x+i,drop+12,8,3)}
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
 for(const [i,s] of p.surfaces.entries()){
   if(s.end<lo-30||s.x>hi+30)continue;
   if(s.kind==='ground'){
     if(c.theme)bank(g,c,s,lo,hi,h);else ground(g,s,lo,hi,h,c.winds,p.time);
   }else if(s.kind==='crumble')crumblingPlanks(g,s,p.collapseAt[i],p.time);
   else if(s.kind==='ledge'||s.kind==='flower')shelf(g,s);
   else deck(g,s);
 }
 for(const hazard of c.hazards||[])if(hazard.x>lo-80&&hazard.x<hi+80)machine(g,hazard,p.time);
 for(const b of c.branches)if(b.end>lo&&b.x<hi)branch(g,b,c.art);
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
````

## dist/scenery.js

14,312 bytes · SHA-256 `25d7952851eac425767a3ca1e6e18a659a6152fa6a675d3fd7a159d85dc01dc7`

````javascript
import {isIceAt,floorHeight,trapPose} from './terrain.js';
const styles={
 meadow:['#655137','#96784d','#b49462','#658840','#b8cc59'],
 valley:['#6b5845','#947951','#ad9160','#729342','#d1cc6b'],
 woodland:['#574734','#866348','#a88453','#557837','#b5bf5e'],
 highland:['#795343','#ac7853','#d9a974','#ba884b','#efd18d'],
 snow:['#44576b','#63798a','#8ba1af','#a7d7e1','#f2f2d9'],
 gust:['#5e5241','#88765b','#ae9467','#758548','#c2bf72'],
 dusk:['#674d46','#946b53','#bd9061','#8b8c47','#dfba67'],
 village:['#424557','#646679','#85848c','#827366','#d8be80'],
 roof:['#3b414f','#57647b','#758da2','#57778a','#b4c1b4'],
 timber:['#503c36','#856247','#a48356','#8c7548','#d6b777'],
 clock:['#3b454b','#5c655f','#85877a','#837a58','#d7b97d'],
 mill:['#434e50','#63746e','#92a299','#8f8861','#dfc788'],
 home:['#4e474b','#706863','#9a8c75','#ac956a','#f3d28b']
};
const textures=new Map();
function material(c){
 const key=c.theme,colors=c.art==='cavern'
   ?(key==='snow'?['#344c58','#496470','#75919a','#8ebac1','#d4e7df']:['#3b403b','#565c50','#757866','#87906a','#bdbe8d'])
   :styles[key]||styles.meadow;
 const masonry=c.art==='fortress'||c.art==='cavern'||key==='roof'||key==='village';
 const id=key+c.art;
 if(!textures.has(id)){
   const tile=document.createElement('canvas');tile.width=64;tile.height=40;
   const g=tile.getContext('2d');g.fillStyle=colors[0];g.fillRect(0,0,64,40);
   if(c.art==='cavern'){
     g.fillStyle=colors[1];g.fillRect(0,0,64,40);
     for(let row=0;row<4;row++)for(let j=-1;j<4;j++){
       const x=j*23+(row%2)*9,y=row*11;
       g.fillStyle=colors[0];g.fillRect(x,y,17,1);g.fillRect(x+16,y+1,4,1);g.fillRect(x+19,y+2,2,4);
       g.fillStyle=colors[2];g.fillRect(x+3,y+2,10,1);g.fillRect(x+2,y+3,4,1);
     }
   }else if(masonry){
     for(let row=0;row<4;row++)for(let i=-1;i<3;i++){
       const x=i*32+(row%2)*16,y=row*10;
       g.fillStyle=colors[1];g.fillRect(x+1,y+1,30,8);
       g.fillStyle=colors[2];g.fillRect(x+2,y+1,24,1);g.fillRect(x+2,y+2,1,4);
     }
   }else{
     g.fillStyle=colors[1];g.fillRect(0,0,64,40);
     for(let i=0;i<85;i++){
       const x=(i*17+i*i*7)%64,y=(i*31+Math.floor(i/4)*7)%40;
       g.fillStyle=colors[i%3];g.fillRect(x,y,i%5+2,i%2+1);
     }
   }
   textures.set(id,{tile,colors});
 }
 return textures.get(id);
}
export function bank(g,c,s,lo,hi,h){
 const a=Math.max(lo,s.x),b=Math.min(hi,s.end);if(a>=b)return;
 const l=Math.round(floorHeight(s,a)),r=Math.round(floorHeight(s,b));
 const {tile,colors}=material(c);
 g.fillStyle=g.createPattern(tile,'repeat');
 g.beginPath();g.moveTo(a,l);g.lineTo(b,r);g.lineTo(b,h);g.lineTo(a,h);g.closePath();g.fill();
 for(let x=Math.floor(a/4)*4;x<b;x+=4){
   const y=Math.round(floorHeight(s,x)),left=Math.max(a,x),w=Math.min(b,x+4)-left;
   g.fillStyle=colors[3];g.fillRect(left,y,w,6+(x%3===0?2:0));
   g.fillStyle=colors[4];g.fillRect(left,y,w,2);
 }
 // Clip each blue glaze to the same strip limits used by ground traction.
 for(const [start,end] of c.ice||[]){
   const from=Math.max(a,start),to=Math.min(b,end);
   for(let left=from;left<to;){
     const column=Math.floor(left/4),right=Math.min(to,(column+1)*4);
     const y=Math.round(floorHeight(s,left)),w=right-left;
     g.fillStyle='#37729c';g.fillRect(left,y,w,12);
     g.fillStyle='#65c7df';g.fillRect(left,y,w,9);
     g.fillStyle='#d9ffff';g.fillRect(left,y,w,2);
     const facet=column%8;
     if(facet<4){g.fillStyle='#b0edf5';g.fillRect(left,y+7-facet,w,2)}
     left=right;
   }
 }
 if(c.art==='fortress'||c.art==='cavern'||c.art==='village'||c.art==='dusk'){
   for(let x=Math.ceil((a+12)/185)*185;x<b-8;x+=185){
     const y=Math.round(floorHeight(s,x));
     g.fillStyle='#433e37';g.fillRect(x,y-22,3,22);g.fillRect(x-3,y-28,9,9);
     g.fillStyle='#b38455';g.fillRect(x-4,y-29,11,2);
     g.fillStyle='#f4cf87';g.fillRect(x-1,y-26,5,6);g.fillStyle='#fff0af';g.fillRect(x,y-25,2,4);
   }
 }else{
   for(let x=Math.ceil(a/18)*18;x<b-4;x+=18){
     if(isIceAt(c,s,x))continue;
     const y=Math.round(floorHeight(s,x));
     g.fillStyle=colors[3];g.fillRect(x,y-4,2,4);g.fillRect(x+2,y-6,2,3);
     if(c.world===2||c.world===4){g.fillStyle=x%4?'#f8d889':'#fff0bb';g.fillRect(x+1,y-7,4,2)}
   }
 }
}
export function deck(g,s){
 const x=Math.round(s.x),y=Math.round(s.y),w=Math.round(s.end-s.x);
 const rect=(color,a,b,c,d)=>{g.fillStyle=color;g.fillRect(x+a,y+b,c,d)};
 if(s.kind==='spring'){
   const mid=Math.floor(w/2);
   rect('#49643f',mid-3,5,6,9);
   for(const side of [-1,1]){
     for(let i=0;i<4;i++)rect(i%2?'#9fbc67':'#729253',mid+side*(7+i*3)-2,9-i,5,3);
   }
   rect('#75526b',2,0,w-4,7);rect('#c28191',5,1,w-10,5);
   for(let i=0;i<w-3;i+=8){rect('#f4b6aa',i,0,6,4);rect('#fbe0b3',i+1,-1,4,2)}
   rect('#f1bd57',mid-6,0,12,3);rect('#fff1ad',mid-3,-2,6,3);
 }else if(s.kind==='ferry'||s.kind==='lantern'){
   rect('#493d38',0,0,w,7);rect('#e8bd79',1,0,w-2,2);
   rect('#896446',4,4,w-8,5);rect('#725039',9,8,w-18,3);
   for(let i=4;i<w-4;i+=11)rect('#ae8156',i,2,7,2);
   for(const tip of [3,w-6]){
     rect('#765a41',tip,-9,3,10);
     if(s.kind==='lantern'){
       rect('#50483d',tip-2,-18,7,9);rect('#f6cb74',tip-1,-17,5,6);rect('#fff1ab',tip,-16,2,4);
     }
   }
 }else if(s.kind==='bridge'){
   rect('#514238',0,1,w,6);
   for(let i=0;i<w;i+=7){rect(i%3?'#ac895b':'#c8a371',i,0,Math.min(6,w-i),3)}
   for(const i of [2,w-5])rect('#73583e',i,-13,3,21);
   for(let i=0;i<w;i+=4){const sag=Math.sin(Math.PI*i/w)*5|0;rect('#cfb27a',i,-12+sag,4,2)}
 }else if(s.kind==='lift'){
   rect('#433b36',0,0,w,9);rect('#d9b66d',1,0,w-2,3);rect('#84684c',3,4,w-6,4);
   for(const i of [6,w-9]){rect('#827453',i,-230,1,230);rect('#d0ba83',i,3,2,2)}
   rect('#564a39',w/2-7,8,14,4);
 }else if(s.kind==='roof'){
   rect('#3e4b59',0,0,w,9);rect('#aac5bc',0,0,w,2);
   for(let i=0;i<w-3;i+=9)rect('#7295a1',i+1,2,7,5);
   rect('#8b7361',5,9,w-10,3);
 }else if(s.kind==='bough'||s.kind==='snowbough'){
   rect('#574735',0,1,w,7);rect('#94724c',4,3,w-9,5);rect('#6f563a',12,8,w-32,3);
   rect(s.kind==='snowbough'?'#f3f4da':'#b5ba63',0,0,w,3);
   for(let i=8;i<w-8;i+=18)rect(s.kind==='snowbough'?'#bfdbde':'#819546',i,2,6,3);
 }else if(s.kind==='stone'){
   rect('#414b45',3,2,w-6,8);rect('#5e685c',1,1,w-2,6);rect('#a9ae92',0,0,w,2);
   for(let i=3;i<w-4;i+=11){rect('#87917c',i,2,7,2);rect('#4e584d',i+5,5,2,3)}
   rect('#717a65',6,7,w-15,3);rect('#51594d',13,10,w-31,2);
 }else{
   rect('#554c41',0,0,w,10);rect(s.kind==='stone'?'#b7b9ad':'#d0aa71',0,0,w,3);
   rect(s.kind==='stone'?'#82867d':'#95744d',3,4,w-6,5);
 }
}
// The lip is part of the ceiling. The falling body and ground cue use the same
// pose as the collision check so the clear window starts precisely on impact.
function fallingDebris(g,h,q){
 const ice=h.kind==='icicle',r=h.radius,x=h.x;
 const rect=(color,px,py,w,height)=>{g.fillStyle=color;g.fillRect(Math.round(px),Math.round(py),w,height)};
 const dark=ice?'#557d8a':'#534f43',mid=ice?'#96cbd3':'#928774',light=ice?'#ecffff':'#c4b396';
 // An irregular notch shows where the next piece breaks free.
 rect(dark,x-r-9,0,2*r+18,8);rect(mid,x-r-5,6,2*r+10,5);
 rect(dark,x-r-4,10,7,6);rect(dark,x+r-4,8,7,7);
 rect(ice?'#7fa8ae':'#736c5c',x-r+2,10,r*2-4,4);
 rect(light,x-r-5,7,8,2);rect(light,x+r-3,6,7,2);
 if(q.stage==='rest')return;
 if(q.stage==='impact'){
   const t=q.progress;
   for(let i=0;i<7;i++){
     const side=i%2?1:-1,travel=(10+i*3)*t;
     const rise=(9+(i%3)*4)*4*t*(1-t);
     rect(i%3===0?light:i%3===1?mid:dark,x+side*travel,h.impactY-rise-2,Math.max(1,4-Math.floor(3*t)),ice?3:2);
   }
   return;
 }
 const warning=q.stage==='warning',strength=warning?q.progress:1;
 if(h.impactY!==null){
   const w=Math.round(r*(.55+.67*strength));
   g.save();g.globalAlpha=.35+.5*strength;
   rect('#3e3934',x-w,h.impactY-2,w*2,2);rect('#594d43',x-w+4,h.impactY-3,w*2-8,1);
   rect(ice?'#c3ebf0':'#e5bf88',x-w-3,h.impactY-2,2,1);
   rect(ice?'#c3ebf0':'#e5bf88',x+w+1,h.impactY-2,2,1);g.restore();
 }
 const shake=warning?Math.round(Math.sin(q.progress*34)*strength*2):0;
 const cx=x+shake,top=Math.round(q.y)-r;
 const size=warning?Math.min(1,.25+q.progress*3.5):1;
 if(ice){
   for(let row=0;row<r*2;row+=2){
     const width=Math.max(1,r-row/2);
     rect(mid,cx-width,top+row*size,width*2,2);
     rect(dark,cx+width-2,top+row*size,2,2);rect(light,cx-width+1,top+row*size,Math.min(width,3),2);
   }
 }else{
   const cy=top+r*size;
   for(let row=-r;row<r;row+=2){
     const width=Math.max(2,Math.round(Math.sqrt(Math.max(0,r*r-(row+1)**2))));
     rect(dark,cx-width,cy+row*size,2*width,2);
     if(width>3)rect(mid,cx-width+2,cy+row*size,2*width-5,2);
   }
   rect(light,cx-r+4,cy-3,5,2);rect(light,cx-r+7,cy-5,4,2);
   rect(dark,cx+1,cy,4,2);rect(dark,cx+4,cy+2,2,3);
 }
 if(warning){
   for(let i=0;i<3;i++){
     const drift=(q.progress*1.6+i/3)%1;
     rect(i===0?light:mid,x+(i-1)*(r+2),top+r*2+drift*drift*24,2,2);
   }
 }
}
export function machine(g,h,time){
 const q=trapPose(h,time),x=Math.round(q.x),y=Math.round(q.y),r=h.radius;
 if(q.stage){fallingDebris(g,h,q);return}
 g.fillStyle='#534b41';g.fillRect(h.x-4,0,8,5);
 if(h.kind==='pendulum'){
   g.strokeStyle='#c1a974';g.lineWidth=2;g.beginPath();g.moveTo(h.x,h.y-h.travel);g.lineTo(x,y);g.stroke();
 }else{g.fillStyle='#776d5c';g.fillRect(x-1,0,2,Math.max(0,y-r))}
 g.save();g.translate(x,y);
 if(h.kind==='gear'||h.kind==='fan'){
   g.rotate(time*(h.kind==='fan'?2.4:1.15));const n=h.kind==='fan'?4:8;
   for(let i=0;i<n;i++){g.fillStyle=h.kind==='fan'?'#cbab77':'#a79974';g.fillRect(-3,-r-2,6,r);g.fillStyle='#e4c68a';g.fillRect(-2,-r-2,3,r-4);g.rotate(Math.PI*2/n)}
   g.fillStyle='#584d40';g.fillRect(-4,-4,8,8);g.fillStyle='#f0d29a';g.fillRect(-2,-2,4,4);
 }else{
   g.fillStyle='#50463c';g.fillRect(-r,-r+3,2*r,2*r-6);g.fillRect(-r+3,-r,2*r-6,2*r);
   g.fillStyle=h.kind==='log'?'#a37a49':'#9f9884';g.fillRect(-r+2,-r+3,2*r-4,2*r-7);
   g.fillStyle=h.kind==='log'?'#d3ab6c':'#c4bca3';g.fillRect(-r+3,-r+4,r,3);g.fillRect(-r+4,-4,2,7);
 }
 g.restore();
}
export function blowingLeaves(g,a,b,speed,t){
 for(let i=0;i<(b-a)/19;i++){
   const length=b-a,progress=((i*93.4+t*speed*1.7)%length+length)%length;
   const x=Math.round(a+progress),y=Math.round(52+(i*43)%128+Math.sin(t*2+i)*8);
   g.fillStyle=i%2?'#ecbc73':'#bf8750';g.fillRect(x,y,5,2);g.fillRect(x+3,y-1,3,1);
 }
}
export function house(g,x,y){
 const r=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 r('#5e4737',-38,-49,76,49);r('#e0bb8a',-35,-49,70,47);
 r('#7f513c',18,-77,9,22);
 for(let i=0;i<13;i++){r('#304d65',-46+i*3,-50-i*2.5,92-i*6,4);r(i%2?'#5288a3':'#6593aa',-45+i*3,-51-i*2.5,90-i*6,2)}
 r('#77573e',-9,-35,21,35);r('#f8cf88',-6,-31,15,30);
 for(const a of [-29,18]){r('#6f5b49',a,-33,13,16);r('#ffde92',a+2,-31,9,12);r('#907456',a+6,-31,1,12)}
 r('#b69f83',-12,-2,28,3);
}

// These rear supports are scenery. Only the lit top of each platform is walkable.
export function stageSupport(g,s,surfaces,h){
 if(['lift','bridge','ferry','lantern'].includes(s.kind))return;
 const mid=Math.round((s.x+s.end)/2),y=Math.round(s.y),ground=surfaces.find(b=>b.kind==='ground'&&mid>=b.x&&mid<b.end);
 if(s.kind==='spring'){
   const bank=ground||surfaces.find(b=>b.kind==='ground'&&b.end<=mid&&mid-b.end<100);
   if(!bank)return;
   const root=Math.min(mid,bank.end-3),base=Math.round(floorHeight(bank,root))+1;
   for(let i=0;i<=16;i++){
     const t=i/16,x=Math.round(root+(mid-root)*t),yy=Math.round(base+(y+5-base)*t-7*Math.sin(t*Math.PI));
     g.fillStyle='#496743';g.fillRect(x-2,yy,6,5);g.fillStyle='#86a35e';g.fillRect(x-2,yy,4,2);
     if(i===5||i===10){g.fillStyle='#799d59';g.fillRect(x-8,yy-3,8,4)}
   }
   return;
 }
 if(!ground){
   if(s.kind!=='crumble')return;
   const left=surfaces.find(b=>b.kind==='ground'&&b.end<=s.x&&b.end>=s.x-145);
   const right=surfaces.find(b=>b.kind==='ground'&&b.x>=s.end&&b.x<=s.end+145);
   for(const [b,edge,tip] of [[left,left?.end,s.x+3],[right,right?.x,s.end-3]]){
     if(!b)continue;
     const anchor=floorHeight(b,edge)-5;
     g.strokeStyle='#786546';g.lineWidth=2;g.beginPath();g.moveTo(edge,anchor);
     g.quadraticCurveTo((edge+tip)/2,Math.max(y,anchor)+9,tip,y+4);g.stroke();
     g.fillStyle='#695443';g.fillRect(tip-2,y+2,4,4);
   }
   return;
 }
 const base=Math.min(h,Math.ceil(floorHeight(ground,mid))),length=base-y;
 if(length<9)return;
 if(s.kind==='flower'){
   g.fillStyle='#426c49';g.fillRect(mid-3,y+3,6,length);
   g.fillStyle='#8bac69';g.fillRect(mid-2,y+4,2,length-3);
   for(const side of [-1,1]){
     const root=y+length*(side<0?.66:.82);
     for(let i=0;i<12;i++){
       g.fillStyle=side<0?'#518353':'#72975a';
       g.fillRect(mid+side*i*2,Math.round(root-i),3,Math.max(1,7-Math.abs(i-5)));
     }
   }
 }else if(s.kind==='stone'||s.kind==='ledge'||s.kind==='bough'||s.kind==='snowbough'){
   const stone=s.kind==='stone',half=(s.end-s.x)/2;
   for(let z=3;z<=length+3;z+=3){
     const neck=Math.max(4,Math.round(half*.55*Math.max(0,1-z/14)+5));
     const lean=Math.round(Math.sin(z*.09)*2),width=neck*2+(z>length-7?5:0);
     g.fillStyle=stone?'#51594e':'#63513c';g.fillRect(mid-neck+lean,y+z,width,3);
     g.fillStyle=stone?'#828a76':'#89714f';g.fillRect(mid-neck+lean+2,y+z,Math.max(2,neck-1),3);
     if(z%4===0){g.fillStyle=stone?'#a0a68c':'#a28a61';g.fillRect(mid-neck+lean+2,y+z,4,1)}
   }
 }else{
   const spread=Math.min(23,Math.floor((s.end-s.x)/4));
   const color='#695b48',light='#9b8462';
   for(const dx of [-spread,spread]){
     const x=mid+dx;
     g.fillStyle=color;g.fillRect(x-2,y+5,5,length+3);
     g.fillStyle=light;g.fillRect(x-1,y+7,1,length);
     for(let i=0;i<8&&i<length-5;i++){g.fillStyle=color;g.fillRect(x+Math.sign(dx)*i,y+13-i,3,3)}
   }
 }
}
export function crumblingPlanks(g,s,deadline,time){
 const fallen=deadline?time-deadline:-1;
 if(fallen>.30)return;
 const age=Math.max(0,fallen);
 const shake=deadline&&fallen<0?Math.round(Math.sin(time*44)*(fallen>-.28?2:1)):0;
 const w=s.end-s.x;
 for(let i=0;i<w;i+=8){
   const width=Math.min(w-i,7),x=Math.round(s.x+i);
   const y=Math.round(s.y+shake+(age?age*age*450+age*(i%5)*12:0));
   g.fillStyle='#513e37';g.fillRect(x,y+1,width,7);
   g.fillStyle=i%3?'#b67954':'#c88c5c';g.fillRect(x,y,width,4);
   g.fillStyle='#f1c382';g.fillRect(x+1,y,Math.max(1,width-2),1);
   if(i%3===0){g.fillStyle='#67473a';g.fillRect(x+2,y+2,2,2);g.fillRect(x+3,y+4,2,2)}
 }
}
````

## dist/sound.js

2,615 bytes · SHA-256 `bafe9c4d81f9eb14272bee0dbe46794fd3c96472f756da35dce8f11a143f6f49`

````javascript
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
````

## dist/style.css

13,114 bytes · SHA-256 `10832c64300565154368e686a2e6e8843d289deafcb64f9a8e4f9cad2692e61f`

````css
:root{color-scheme:dark;--navy:#20343e;--ink:#152832;--cream:#fff3d4;--gold:#efc47a;--dim:#aebec1;--ui:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",sans-serif;--mono:"Courier New",monospace}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none;background:var(--ink);color:var(--cream);font-family:var(--ui);touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
body{position:fixed;inset:0}button{border:0;font:inherit;color:inherit;cursor:pointer;touch-action:none}button:focus-visible{outline:3px solid white;outline-offset:3px}button:active{filter:brightness(1.16)}[hidden],.symbols{display:none!important}
svg{display:inline-block;width:1.2em;height:1.2em;fill:currentColor;flex-shrink:0}#home,#game{position:absolute;inset:0;overflow:hidden;isolation:isolate}
.scene{position:absolute;inset:0;background:url(art/title.webp) 34% 58%/cover no-repeat;z-index:-2}.scene:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#101d3144,transparent 15%)}

.smallbtn{display:flex;align-items:center;justify-content:center;gap:10px;color:var(--cream);background:#21353ceF;border:2px solid #27333a;box-shadow:inset 0 0 0 1px #718078,0 3px 0 #332e2b;clip-path:polygon(0 4px,4px 4px,4px 0,calc(100% - 4px) 0,calc(100% - 4px) 3px,100% 3px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 3px),0 calc(100% - 3px))}
.smallbtn{padding:10px 15px;font-size:clamp(12px,1.1vw,15px);font-weight:700;letter-spacing:1px;min-height:42px}.smallbtn svg{color:var(--gold)}
/* The open valley between the dog and the sun frames the title menu. */
.scene{background-position:left 65%}
.titlemenu{position:absolute;left:50%;width:min(29vw,445px);top:50%;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:clamp(10px,2.7vh,24px)}
.logo{width:min(100%,71vh,535px);text-align:left}.logo h1{margin:0}.logo img{display:block;width:100%;height:auto;image-rendering:pixelated}
.english{margin:8px 0 0 3px;display:flex;align-items:center;justify-content:center;gap:10px;color:#51362a;text-shadow:0 1px #ffe8ae;font:900 clamp(9px,1vw,15px)/1.2 var(--mono);letter-spacing:.24em}
.english i{background:currentColor;width:20px;height:2px}
.startmenu{width:min(100%,300px);display:grid;gap:7px;padding:8px;background:#20343ef7;border:2px solid #c4a16a;box-shadow:0 0 0 3px #28353b,4px 7px 0 #222c2e88}
.startmenu button{display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;background:#334b55;border:1px solid #a2b0a4;color:var(--cream);font-size:clamp(15px,1.4vw,20px);font-weight:900;letter-spacing:.08em}
.startmenu button:first-child{background:#f0c880;border-color:#fff0c8;color:#303c3e;box-shadow:inset 0 -2px #c49a61}
.startmenu svg{width:1em;height:1em}.titlemenu #help{min-height:36px;padding:6px 14px}
.worldgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px}
.worldcard{position:relative;min-width:0;padding:0;border:2px solid #8da398;background:#2a4149;text-align:left;color:var(--cream)}
.worldcard img{display:block;width:100%;height:clamp(38px,15vh,114px);object-fit:cover;image-rendering:pixelated}
.world{position:absolute;top:4px;left:4px;padding:1px 5px;background:#24443e;color:#ffedba;border:1px solid #a9ae80;font:700 11px/1.5 var(--mono)}
.cardlabel{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:5px 7px}.cardlabel strong{font-size:16px}.cardlabel small,.courseentry small{font-size:12px;color:#dddfcc}
.courseentry{display:flex;align-items:center;gap:10px;min-height:48px;width:100%;margin:8px 0;padding:8px 12px;text-align:left;border:1px solid #9eaf9e;background:#35544f;color:#fff2ce;font-weight:bold}
.courseentry b{font-family:var(--mono);color:var(--gold)}.courseentry small{margin-left:auto;white-space:nowrap}.courseentry:disabled{cursor:default;background:#32414a;color:#c2cccc;border-color:#697b7d}
.tiny{font:bold 10px var(--mono);letter-spacing:1.7px;color:var(--gold)}
.motes{position:absolute;inset:0;pointer-events:none;overflow:hidden}.motes i{position:absolute;width:9px;height:5px;background:#d8a44f;clip-path:polygon(0 60%,33% 60%,33% 24%,75% 24%,75% 0,100% 0,100% 50%,65% 85%,0 100%);animation:drift 11s ease-in-out infinite;opacity:.8}@keyframes drift{0%,100%{transform:translate(0,0) rotate(-20deg)}50%{transform:translate(35px,15px) rotate(30deg)}}
#game{background:#63a6b2}#worldcanvas{display:block;width:100%;height:100%;image-rendering:pixelated}.hud{position:absolute;top:max(12px,env(safe-area-inset-top));left:max(16px,env(safe-area-inset-left));right:max(16px,env(safe-area-inset-right));display:flex;align-items:center;gap:10px;pointer-events:none}.hudtitle,.bisc,.pausebtn,#hint{background:#1c343eed;color:var(--cream);border:2px solid #afaa88;box-shadow:0 2px #24313a;padding:6px 10px;font-size:14px}.hudtitle,.bisc{display:flex;align-items:center;gap:10px}.hudtitle b,.bisc b{font-family:var(--mono);color:#ebd194}.bisc svg{color:#f2c47c}.pausebtn{margin-left:auto;width:44px;height:44px;pointer-events:auto;font-weight:900;font-size:18px}
.controls{position:absolute;left:max(3.5vw,env(safe-area-inset-left));right:max(3.5vw,env(safe-area-inset-right));bottom:max(12px,calc(env(safe-area-inset-bottom) + 5px));display:flex;align-items:end;justify-content:space-between;pointer-events:none}.controls button{color:#fff2d1;background:#233d48eF;border:2px solid #dcc59b;box-shadow:inset 0 0 0 2px #4d6463,0 4px 0 #112c34;border-radius:9px;line-height:1;text-shadow:1px 2px #142b32}.controls button.held{background:#557367;transform:translateY(2px);box-shadow:inset 0 1px 3px #132c34}.controls #pad{display:flex;gap:5px;pointer-events:auto;touch-action:none}.controls #pad button{width:clamp(56px,9vw,92px);height:clamp(44px,13vh,68px);font:bold 28px var(--mono);pointer-events:auto}.controls #jump{pointer-events:auto;width:clamp(82px,13vw,132px);height:clamp(48px,15vh,80px);background:#b98442;border-color:#ffe2a6;box-shadow:inset 0 0 0 2px #d9a251,0 4px #6c4d34;color:#fff5d6;font-size:14px;font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.controls #jump.held{background:#936b38}.controls #jump span{font-size:16px}#hint{position:absolute;top:max(66px,13vh);left:50%;transform:translateX(-50%);font-size:clamp(12px,1.2vw,17px);font-weight:bold;white-space:nowrap;padding:7px 14px;pointer-events:none}#hint:empty{display:none}
dialog{
 --inset-top:max(8px,env(safe-area-inset-top));
 --inset-bottom:max(8px,env(safe-area-inset-bottom));
 position:fixed;inset:var(--inset-top) max(10px,env(safe-area-inset-right)) auto max(10px,env(safe-area-inset-left));
 width:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:var(--cream);
 height:calc(100% - var(--inset-top) - var(--inset-bottom));
 height:calc(100dvh - var(--inset-top) - var(--inset-bottom));
 overflow:clip;overscroll-behavior:none;
}
dialog[open]{display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center}
dialog::backdrop{background:#0f232fb5}
.dialoginner{width:min(100%,450px);padding:20px 22px;background:#20343e;border:2px solid #dbc28a;
 box-shadow:0 0 0 3px #273840,4px 6px 0 #1420268f;transform:scale(var(--panel-scale,1))}
.dialoginner h2{margin:4px 0 8px;letter-spacing:.05em;font-size:24px;line-height:1.25}
.dialoginner .tiny{font-size:10px;line-height:1.3}
#dialogbody{font-size:14px;line-height:1.55;color:#dfdfcc}
#dialogbody p{margin:4px 0}#dialogbody b{color:#f4d397}
#actions{display:grid;gap:7px;margin-top:12px}
dialog[data-panel=pause] #actions,dialog[data-panel=clear] #actions{grid-template-columns:repeat(2,minmax(0,1fr))}
.action{min-height:44px;padding:5px;border:1px solid #889b98;background:#334b55;font-size:14px;font-weight:bold;line-height:1.25}
.action:first-child{border-color:#ffe0a1;background:#eec680;color:#303b3c}
#rotate{display:none}
@media (max-height:550px) and (orientation:landscape){.smallbtn{min-height:36px;padding:6px 10px}.titlemenu{gap:clamp(6px,2.6vh,14px)}.logo{width:min(100%,66vh)}.english{font-size:9px;margin-top:4px}.startmenu{width:min(100%,240px);padding:5px;gap:5px}.startmenu button{min-height:38px}.titlemenu #help{min-height:33px}.dialoginner{padding:14px 18px}.dialoginner h2{font-size:21px}#actions{margin-top:8px;gap:6px}}
@media (orientation:portrait){#rotate{display:grid;place-items:center;position:fixed;inset:0;z-index:20;background:linear-gradient(#182e3799,#162d38bd),url(art/title.webp) 17% center/auto 100%}.rotbox{text-align:center;background:#20343ef5;border:2px solid var(--gold);box-shadow:0 0 0 4px #263d45;padding:26px 20px}.rotbox svg{width:44px;height:44px;color:var(--gold)}.rotbox h2{font-size:20px}.rotbox span{font:900 10px var(--mono);letter-spacing:2px;color:var(--gold)}body:has(dialog[open]) #rotate{z-index:20}}
@media(prefers-reduced-motion:reduce){.motes i{animation:none}}

@media (orientation:landscape) and (max-height:280px){
 .dialoginner{width:min(100%,610px);padding:10px 14px}
 dialog[data-panel=pause] .dialoginner,dialog[data-panel=clear] .dialoginner{
   display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-rows:auto auto auto;
   align-content:center;align-items:center;column-gap:12px}
 dialog[data-panel=pause] #actions,dialog[data-panel=clear] #actions{grid-column:2;grid-row:1/4;margin:0}
 .dialoginner h2{margin:2px 0 4px;font-size:19px}
 #dialogbody{font-size:13px;line-height:1.4}
 #dialogbody p{margin:3px 0}
}

@media (orientation:landscape) and (max-height:240px){
 .titlemenu{top:50%;row-gap:5px}
 .logo{width:min(100%,51vh)}.english{display:none}
 .startmenu{padding:3px;gap:3px}.startmenu button{min-height:30px;font-size:13px}
 .titlemenu #help{min-height:26px;padding:2px 9px}
}
@media (orientation:landscape) and (max-height:280px){
 .dialoginner:has(.worldgrid){width:min(100%,480px)}
 .worldcard img{height:36px}
}
dialog[data-panel=pause] .action:first-child,dialog[data-panel=clear] .action:first-child:nth-last-child(3){grid-column:1/-1}
@media (orientation:landscape) and (max-aspect-ratio:6/5){
 .titlemenu{top:43%}
}

@media (orientation:landscape) and (max-aspect-ratio:16/9){
 .scene{
  background-color:#f78377;
  background-image:linear-gradient(to bottom,#f78377,transparent 14%),url(art/title.webp);
  background-size:100% 56.28vw,100% auto;
  background-position:center bottom;
 }
}
@media (max-width:510px) and (orientation:landscape){
 .startmenu button{gap:4px;letter-spacing:0;padding-inline:2px}
 .titlemenu #help{gap:4px;letter-spacing:0}
}
@media (max-width:400px) and (orientation:landscape){
 .titlemenu button{white-space:nowrap}
 .titlemenu button svg{display:none}
}
@media (max-width:600px) and (orientation:landscape){
 .english{gap:4px;letter-spacing:.12em;white-space:nowrap}
 .english i{width:10px}
}

#ending{position:absolute;inset:0;background:#3d393b url(art/homecoming.webp) center 59%/cover no-repeat;display:flex;justify-content:flex-end;align-items:center;padding: max(12px,env(safe-area-inset-top)) max(5vw,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom))}
.endingpanel{width:min(38vw,385px);padding:clamp(10px,2vw,24px);border:2px solid var(--gold);background:#20343ef2;box-shadow:0 0 0 3px #35454a}
.endingpanel h1{margin:5px 0;color:var(--cream);font-size:clamp(21px,3vw,42px)}
.endingpanel p{font-size:clamp(12px,1.25vw,16px);line-height:1.6;margin:6px 0 12px}.endingpanel>div:last-child{display:flex;gap:5px}
.endingpanel button{flex:1;font-size:clamp(11px,1.25vw,15px)}
dialog[data-panel=worlds] .dialoginner,dialog[data-panel=courses] .dialoginner{width:min(100%,640px)}
dialog[data-panel=worlds] #actions{grid-template-columns:1fr 1fr}
dialog[data-panel=worlds] .worldcard img{height:clamp(26px,9vh,74px)}
dialog[data-panel=courses] #dialogbody{display:grid;grid-template-columns:1fr 1fr;gap:5px}
dialog[data-panel=courses] .courseentry{margin:0;flex-wrap:wrap;column-gap:6px;row-gap:2px}
dialog[data-panel=courses] .courseentry span{flex:1 1 65%;line-height:1.3}
dialog[data-panel=courses] .courseentry small{flex-basis:100%;text-align:right}
@media(max-height:280px){.endingpanel{width:44vw}.endingpanel p{font-size:11px;line-height:1.3}.endingpanel button{min-height:30px}}

@supports (height:100dvh){body{height:100dvh}}
#rotate-note{max-width:17em;margin:12px auto 0;font-size:14px;line-height:1.6;color:var(--cream)}
#lock-option{margin-top:6px;padding:6px 10px;background:#334b55;border:1px solid #889b98;font-size:13px}

/* The introduction floats in the HUD. Every course uses the entire canvas. */
.in-duel .hudtitle,.in-duel .bisc{display:none}
#duel{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 10px;
 margin-left:auto;padding:4px 10px;max-width:calc(100% - 58px);min-width:0;
 background:#1c343eed;color:var(--cream);border:1px solid #afaa88;
 font-size:clamp(12px,2vw,16px);line-height:1.25}
#keeper-name,#keeper-health{white-space:nowrap}
#keeper-health{color:#f7c760;letter-spacing:1px}
#keeper-tip{font-size:.9em;color:#e4dfc8}
````

## dist/terrain.js

2,140 bytes · SHA-256 `ed5f9560659929966b028c60d07e6fdc0b022dae5b4db331fb8e6055ddc3c07b`

````javascript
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
````
