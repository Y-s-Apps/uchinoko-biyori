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
 '6-2':{banks:[[158,169,125],[100,172,113],[280,172,200]],decks:[lift(567,60,172,69,0,4.4,3,'lift')],ice:[[139,265],[396,496]],traps:[drop(201,'icicle',11,2.4)],ceiling:[branch(440,236,124)],hint:'氷柱を引きつけて、氷の縁からひと跳び'},
 '6-3':{banks:[[78,148,180],[90,134,300],[273,158,189]],decks:[lift(60,56,148,15,11,2.8,0,'snowbough'),lift(333,60,134,70,0,3.8,0.0,'snowbough'),lift(715,60,135,16,18,2.6)],ice:[[180,258]],hint:'氷の端で止まり、枝が近づいたら跳びのろう'},
 '6-4':{banks:[[114,167,172],[85,148,119],[295,148,200]],decks:[lift(56,62,158,10,13,2.8),lift(563,56,148,71,0,4.4,2.25,'lift')],ice:[[177,273],[405,490]],traps:[drop(244,'icicle',11,2.7)],ceiling:[branch(440,240,100)],hint:'氷の制動と氷柱の周期に注意'},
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
 stage('6-1','雪原の足あと','snow',[[350,194],[275,194,0,176],[225,176],[56,176,190],[215,180,46],[200,180,0,197],[330,197]],{
   ice:[[214,416],[630,850],[1130,1295]],platforms:[lift(915,60,176,64,0,3.6,0,'lift')],branches:[branch(822,230,128)],enemies:[patrol(1613,1733,197,47,1574,'hopper')],
   hints:[[120,419,'青い氷は指を離してもすべるよ'],[440,605,'早く止まりたいときは逆向きを押そう'],[606,812,'荷台が来るまで、氷の端で止まって待とう']] }),
 stage('6-2','氷柱の洞窟','cavern',[[390,194],[222,180,42],[222,196],[156,176,62],[250,192,60],[320,177,190]],{
   theme:'snow',ice:[[431,607],[1175,1404]],platforms:[lift(1469,60,184.5,64,-7.5,3.8,0.0,'lift')],branches:[branch(1380,230,139)],hazards:[drop(540,'icicle',10,3.7),drop(989,'icicle',10,3.4,1.5),drop(1288,'icicle',10,3.2)],
   hints:[[324,483,'氷柱が震えたら、砕けるまで待とう'],[1150,1375,'氷柱をやりすごしたら、氷の端で荷台を待とう'],[2243,2433,'氷の島に着いたら、逆向きを押して止まろう'],[2434,2613,'荷台が来たら乗って、向こう岸へ']] }),
 stage('6-3','雪をかぶった枝渡り','snow',[[325,194],[155,173,139],[174,148,151],[170,165,152],[170,139,135],[294,139,200]],{
   platforms:[platform(337,92,178,'snowbough'),platform(650,74,158,'crumble'),lift(978,84,151,29,6,3.5,0,'snowbough'),platform(1275,88,150,'snowbough'),lift(1642,60,139,68,0,4.6,3,'snowbough')],
   branches:[branch(1500,285,91)],ice:[[345,612],[1300,1571]],enemies:[patrol(837,910,148,46,797,'hopper')],
   hints:[[240,468,'雪の枝は足元を見て、短く踏み切ろう'],[1262,1492,'揺れる枝が近づくまで、氷の端で待とう']] }),
 stage('6-4','歯車の砦','fortress',[[400,194],[216,175,48],[213,163,180],[182,151,152],[184,170,48],[350,158,190]],{
   theme:'clock',ice:[[450,664],[1522,1623]],platforms:[lift(726,56,169,61,-6,4.0,2.75,'lift'),lift(1082,103,169,0,18,3.8),lift(1690,56,164,66,-6,4.2,1.2,'lift')],branches:[branch(636,220,125),branch(1596,230,120)],hazards:[trap(550,147,'gear',12,41,3.7),trap(962,137,'gear',12,41,3.2,1.1),trap(1500,142,'gear',12,44,3.3)],
   hints:[[330,529,'歯車をくぐったら、氷の端で荷台を待とう']] }),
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
