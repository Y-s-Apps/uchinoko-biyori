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
