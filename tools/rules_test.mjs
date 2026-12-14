/* おせわのルール（src/js_rules.js。サーバー用の game.js に入っているもの）を、時計を動かして確かめる。
 *   node tools/rules_test.mjs   （python3 tools/line_e2e.py からも動く）
 * 日をまたぐもの：れんぞく記録、おたすけ（1日だけ空いたとき、7日に1回。ホーム画面版は1日おき）、2日あいたとき、季節のイベント、記念日、
 * おみやげの1日3回、げいのなかよしの1日10、なでなでのなかよしの回復、パズルの ほうびの1日3回。日付は日本時間。 */
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const g = await import(pathToFileURL(path.join(here, '..', 'supabase', 'functions', 'api', 'game.js')).href);
let { Rules, Clock, ensureState, newState } = g;   /* さいごに ホーム画面版のルールに入れかえて確かめる */

let T = Date.UTC(2026, 10, 2, 3, 0);   /* 2026-11-02 12:00 日本時間 */
let seed = 7;
Clock.now = () => T;
Clock.rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const H = 3600e3, D = 24 * H;
const jst = ms => new Date(ms + 9 * H).toISOString().slice(0, 10);

let fails = 0;
const ok = (c, label, info) => { if (c) console.log('  ok   ' + label); else { fails++; console.log('  FAIL ' + label, info === undefined ? '' : JSON.stringify(info).slice(0, 300)); } };

function child(love = 600){
  const st = ensureState(newState({ name:'ルール', species:'dog', breedId:'pomeranian', look:{ species:'dog', breedId:'pomeranian' }, photo:null, colorName:'', wear:{ head:null, face:null, neck:null } }, T - 40 * D));
  st.stats.love = love;
  st.tricks = { sit:{ p:3, ok:true } };
  return st;
}
const budget = { left:12, t:T };
const act = (st, type, p = {}) => Rules.act(st, type, p, { budget, away:0 });
/* きょうのおねがいを ぜんぶ（おたすけがあれば それも）かなえる */
function completeAll(st, withRescue = true){
  const ev = [];
  Rules.ensureDaily(st);
  const reqs = st.daily.list.concat(withRescue && st.daily.rescue ? [st.daily.rescue] : []);
  for (const r of reqs){
    let guard = 0;
    while (!r.done && guard++ < 40){
      st.stats.full = 50; st.last = T; st.recentTreats = [];
      let res;
      if (r.type === 'meal') res = act(st, 'feed');
      else if (r.type === 'treat') res = act(st, 'treat', { id:'bolo' });
      else if (r.type === 'treatId') res = act(st, 'treat', { id:r.id });
      else if (r.type === 'play') res = act(st, 'play');
      else if (r.type === 'pet') res = act(st, 'pet', { n:5 });
      else if (r.type === 'trick') res = act(st, 'trick', { id:'sit' });
      else if (r.type === 'dress') res = act(st, 'dress', { slot:'neck', id:st.pet.wear.neck === 'bandana_red' ? 'bell_blue' : 'bandana_red' });
      else if (r.type === 'room') res = act(st, 'room', { cat:'rug', id:st.room.rug === 'none' ? 'blue' : 'none' });
      ev.push(...(res.ev || []), ...(res.after || []));
    }
  }
  return ev;
}
const nextDay = (k = 1) => { T += k * D; };

console.log('れんぞく記録');
let st = child();
let ev = completeAll(st);
ok(st.daily.all && st.streak.n === 1 && st.stamps.includes(jst(T)) && ev.some(e => e.k === 'all'), '1日め：ぜんぶかなえるとスタンプ、れんぞく1', st.streak);
nextDay(); completeAll(st);
ok(st.streak.n === 2 && st.streak.best === 2, '2日め：れんぞく2', st.streak);

console.log('おたすけ（1日だけ空いたとき）');
nextDay(2);   /* 1日おやすみ */
ev = []; Rules.open(st, 0, ev);
ok(st.daily.rescue && ev.some(e => e.k === 'pinch' && e.n === 2), 'ピンチのお知らせと、おたすけのおねがい', ev);
ok(Rules.streakInfo(st).pinch, 'れんぞくは ピンチ表示');
ev = completeAll(st, false);
ok(st.streak.saved && st.streak.saved.n === 2 && ev.some(e => e.k === 'all' && e.waiting), 'いつもの3つだけ：記録をとっておいて、おたすけを まつ', st.streak);
ev = completeAll(st, true);
ok(st.streak.n === 3 && !st.streak.saved && st.rescued.includes(jst(T - D)) && ev.some(e => e.k === 'rescue' && e.bridged), 'おたすけもかなえると つながる（れんぞく3、空いた日に おたすけスタンプ）', { streak:st.streak, rescued:st.rescued });

console.log('おたすけは7日に1回');
nextDay(); completeAll(st);
nextDay(2);   /* また1日おやすみ（前のおたすけから3日） */
ev = []; Rules.open(st, 0, ev);
ok(!st.daily.rescue && ev.some(e => e.k === 'broke' && e.next), '7日たっていない：とぎれたお知らせ（つぎに使える日つき）', ev);
completeAll(st);
ok(st.streak.n === 1, 'れんぞくは1から', st.streak);
nextDay(); completeAll(st); nextDay(); completeAll(st); nextDay(); completeAll(st);
nextDay(2);
ev = []; Rules.open(st, 0, ev);
ok(st.daily.rescue && ev.some(e => e.k === 'pinch'), '前のおたすけから7日たつと、また使える', { last:Rules.lastRescueDay(st), today:jst(T) });

console.log('2日いじょう あいたとき');
st = child(); completeAll(st); nextDay(); completeAll(st);
nextDay(3);
ev = []; Rules.open(st, 0, ev);
ok(!st.daily.rescue && !ev.some(e => e.k === 'pinch' || e.k === 'broke') && Rules.streakInfo(st).n === 0, 'おたすけは出ない、れんぞくは0', Rules.streakInfo(st));

console.log('日付は日本時間');
st = child();
T = Date.UTC(2026, 10, 10, 14, 59);   /* 23:59 日本時間 */
Rules.ensureDaily(st);
const d1 = st.daily.day;
T = Date.UTC(2026, 10, 10, 15, 1);    /* 0:01 日本時間（UTC ではまだ同じ日） */
Rules.ensureDaily(st);
ok(d1 === '2026-11-10' && st.daily.day === '2026-11-11', '0時（日本時間）で つぎの日のおねがい', [d1, st.daily.day]);

console.log('おみやげ・げい・なでなで');
st = child();
let n = 0;
for (let i = 0; i < 5; i++){ ev = []; Rules.open(st, 4 * H, ev); n += ev.filter(e => e.k === 'souv').length; }
ok(n === 3 && st.souv.n === 3, 'おみやげは1日3回まで', st.souv);
nextDay(); ev = []; Rules.open(st, 13 * H, ev);
ok(ev.some(e => e.k === 'souv' && e.bonus === 4), 'つぎの日は また もらえる（12時間いじょうで♥+4）', ev);
st = child();
const love0 = st.stats.love;
for (let i = 0; i < 15; i++){ st.stats.full = 50; act(st, 'trick', { id:'sit' }); }
ok(st.trickDay.love === 10 && st.stats.love >= love0 + 10, 'げいのなかよしは1日10まで', st.trickDay);
nextDay(); st.stats.full = 50; st.last = T; act(st, 'trick', { id:'sit' });
ok(st.trickDay.love === 1 && st.trickDay.day === jst(T), 'つぎの日は また0から', st.trickDay);
st = child();
const b = { left:12, t:T };
const l0 = st.stats.love;
Rules.act(st, 'pet', { n:20 }, { budget:b });
const l1 = st.stats.love;
T += 9 * 60e3;
Rules.act(st, 'pet', { n:20 }, { budget:b });
ok(Math.abs((l1 - l0) - 7.2) < .01 || l1 - l0 > 7.2, 'なでなで：12回分まで', l1 - l0);
ok(st.stats.love - l1 >= 1.8 - 1e-9, '9分で3回分たまる', st.stats.love - l1);

console.log('季節のイベント・記念日');
st = child();
T = Date.UTC(2026, 11, 1, 3, 0);    /* 12/1 クリスマス */
ev = []; Rules.open(st, 0, ev);
ok(ev.some(e => e.k === 'event' && e.id === 'christmas' && !e.had) && st.events.got.includes('ev_santa'), 'クリスマスのプレゼント', ev);
ev = []; Rules.open(st, 0, ev);
ok(!ev.some(e => e.k === 'event'), '同じ年は1回だけ');
ok(Rules.act(st, 'dress', { slot:'head', id:'ev_santa' }).ok, 'もらったきせかえは つけられる');
ok(Rules.treatList(st)[0].id === 'ev_xmascake', '限定のおやつが先頭');
T = Date.UTC(2027, 11, 3, 3, 0);
ev = []; Rules.open(st, 0, ev);
ok(ev.some(e => e.k === 'event' && e.had), 'つぎの年も お知らせ（プレゼントは もっている）', ev);
T = Date.UTC(2028, 0, 10, 3, 0);    /* 1/10（12/26〜31 は としこし。2026-11-27 から） */
ok(!Rules.treatList(st).some(t => t.ev), 'イベントが おわると限定のおやつは出ない');
/* 2026-11-27 に 足した イベント：もみじがり・としこし・せつぶん・ひなまつり（プレゼント・限定の おやつ。期間の はしも） */
for (const [y, m, d, h, id, gift, treat] of [[2027, 10, 1, 3, 'momiji', 'ev_acorn', 'ev_momijicookie'], [2027, 11, 26, 3, 'toshikoshi', 'ev_mikanhat', 'ev_mikanjelly'],
                                             [2028, 1, 1, 3, 'setsubun', 'ev_oni', 'ev_mamebolo'], [2028, 2, 3, 3, 'hina', 'ev_hishiribbon', 'ev_arare']]){
  T = Date.UTC(y, m, d, h, 0);
  ev = []; Rules.open(st, 0, ev);
  ok(ev.some(e => e.k === 'event' && e.id === id && !e.had) && st.events.got.includes(gift) && Rules.treatList(st)[0].id === treat,
     `${id}：プレゼント・限定の おやつ（${jst(T)}）`, [ev, st.events.got.slice(-1), Rules.treatList(st)[0].id]);
}
T = Date.UTC(2027, 10, 30, 14, 59);   /* 11/30 23:59：まだ もみじがり */
ok(Rules.treatList(st)[0].id === 'ev_momijicookie', 'もみじがりは 11/30 まで');
T = Date.UTC(2027, 10, 30, 15, 0);    /* 12/1 0:00：クリスマス */
ok(Rules.treatList(st)[0].id === 'ev_xmascake', '12/1 から クリスマス');
T = Date.UTC(2027, 9, 31, 14, 59);    /* 10/31 23:59：まだ ハロウィン */
ok(Rules.treatList(st)[0].id === 'ev_pumpkincookie', '10/31 は ハロウィン（もみじがりと かさならない）');
st = child();
st.created = T - 365 * D;   /* 1年まえの きょう（日本時間） */
st.milestones = {};
ev = []; Rules.open(st, 0, ev);
ok(ev.some(e => e.k === 'anniv' && e.years === 1) && st.milestones.days300 && st.milestones.anniv1, 'うちのこ記念日と、日数のアルバム', ev);

console.log('こわれたセーブ（診断 2-1・1-7）');
{
  const bad = { v:1, pet:{ name:'', species:'xyz', breedId:'constructor', look:'?', photo:'javascript:x', colorName:7,
    wear:{ head:'constructor', face:['glasses_red'], neck:'__proto__' } }, stats:{}, counts:{}, events:{ got:['constructor', 'ev_santa', ['ev_santa']] },
    souv:{ have:{ constructor:3, __proto__:1 } }, last:T, created:T - 3 * D, updated:T };
  const fixed = ensureState(JSON.parse(JSON.stringify(bad)));
  ok(fixed.pet.species === 'dog' && fixed.pet.look.species === 'dog' && fixed.pet.breedId === 'mix_dog' && fixed.pet.name === 'うちのこ' && fixed.pet.photo === null && fixed.pet.colorName === '',
     '種類・品種・みため・名前を そろえる（犬・猫で ないと 犬に）', fixed.pet);
  ok(fixed.pet.wear.head === null && fixed.pet.wear.face === null && fixed.pet.wear.neck === null, 'きせかえは 知っている ID だけ（constructor・配列・__proto__ は はずす）', fixed.pet.wear);
  ok(JSON.stringify(fixed.events.got) === '["ev_santa"]', 'もらった きせかえも 知っている ID だけ', fixed.events.got);
  let threw = null;
  try { ev = []; Rules.act(fixed, 'open', {}, { away:0 }); Rules.act(fixed, 'feed', {}, {}); Rules.act(fixed, 'treat', { id:'bolo' }, {}); Rules.ensureDaily(fixed); } catch(e){ threw = String(e); }
  ok(!threw, 'こわれていた セーブでも ルールが 止まらない', threw);
  /* 2026-12-01 診断 D-5・D-6：数字や 名前の ところが {"toString":1}（文字にも 数にも できない 値）でも 例外を 出さない。
     ひとつずつ 入れかえて ensureState → ルール → JSON に できる ことを 見る */
  {
    const base = child(900);
    for (const [t, p] of [['open', {}], ['feed', {}], ['pet', { n:5 }], ['trick', { id:'sit' }]]) act(base, t, p);
    base.run = { games:1, clears:1, n:1, day:jst(T), best:{} };
    const paths = [];
    (function walk(o, p){ if (p.length) paths.push(p); if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k], p.concat(k)); })(base, []);
    const nasty = [{ toString:1 }, [{ toString:1 }], { valueOf:1, toString:1 }];
    const threw = [];
    for (const p of paths) for (const n of nasty){
      const c = JSON.parse(JSON.stringify(base));
      let o = c; for (let i = 0; i < p.length - 1; i++) o = o[p[i]];
      o[p[p.length - 1]] = JSON.parse(JSON.stringify(n));
      try { const f = ensureState(c); if (f && f.pet){ Rules.act(f, 'open', {}, { away:0, budget }); Rules.act(f, 'feed', {}, { away:0, budget }); Rules.reqLeft(f); } JSON.stringify(f); }
      catch(e){ threw.push(p.join('.') + ' ' + String(e).slice(0, 60)); }
    }
    ok(paths.length > 100 && !threw.length, `セーブの どこが {"toString":1} でも 止まらない（${paths.length} か所 × 3）`, threw.slice(0, 5));
    const odd = ensureState(Object.assign(JSON.parse(JSON.stringify(base)), { stats:{ full:{ toString:1 }, mood:null, love:'120' }, last:[{ toString:1 }] }));
    ok(odd.stats.full === 70 && odd.stats.mood === 0 && odd.stats.love === 120 && odd.last === T, '数に できない 値は 既定に（null は 0・文字の 数は 数＝いままでと 同じ）', odd.stats);
    const thrown = [];
    for (const type of ['open', 'feed', 'treat', 'pet', 'play', 'trick', 'dress', 'room', 'season', 'puzzle', 'run'])
      for (const k of ['id', 'n', 'slot', 'cat', 'on', 'seed', 'moves', 'course', 'ms', 'misses', 'rank'])
        for (const n of nasty){
          try { Rules.act(JSON.parse(JSON.stringify(base)), type, { id:'sit', course:'park', seed:5, moves:[], [k]:JSON.parse(JSON.stringify(n)) }, { away:0, budget }); }
          catch(e){ thrown.push(type + '.' + k + ' ' + String(e).slice(0, 50)); }
        }
    ok(!thrown.length, 'おせわの 入力が {"toString":1} でも ルールが 止まらない', thrown.slice(0, 5));
  }
  const cat = ensureState({ v:1, pet:{ name:'ねこ', species:'?', breedId:'?', look:{ species:'cat', breedId:'mix_cat' } }, stats:{}, counts:{} });
  ok(cat.pet.species === 'cat' && cat.pet.look.species === 'cat', '種類が こわれても みための 種類（ねこ）を つかう', cat.pet);
  const old = ensureState({ v:1, pet:{ name:'むかし', species:'dog', breedId:'shiba', acc:'bandana' }, stats:{}, counts:{} });
  ok(old.pet.look.breedId === 'shiba' && old.pet.wear.neck === 'bandana_red' && !('acc' in old.pet), 'look の ない 前の形の セーブも そろえる（前の アクセサリーも）', old.pet);
  const ren = ensureState({ v:1, pet:{ name:'り', species:'dog', breedId:'shiba', look:{ species:'dog', breedId:'shiba' }, wear:{ head:'bandana_red', face:null, neck:'scarf_stripe' } }, stats:{}, counts:{} });
  ok(ren.pet.wear.neck === 'scarf_brown' && ren.pet.wear.head === null, '名前の かわった きせかえは つなぐ・ちがう場所の きせかえは はずす', ren.pet.wear);
  const good = child();
  const before = JSON.stringify(good.pet);
  ensureState(good);
  ok(JSON.stringify(good.pet) === before, 'ふつうの セーブの ペットは かわらない', { before, after:good.pet });
  ok(!Rules.act(child(), 'dress', { slot:'head', id:'constructor' }).ok && !Rules.act(child(), 'dress', { slot:'head', id:['tiara'] }).ok, 'きせかえ：constructor や 配列の ID は ことわる');
}

console.log('時計が もどった日（診断 3-4）');
{
  T = Date.UTC(2026, 10, 20, 3, 0);
  st = child(); completeAll(st); nextDay(); completeAll(st); nextDay(); completeAll(st);
  const day3 = jst(T);
  ok(st.streak.n === 3 && st.streak.last === day3, 'れんぞく3', st.streak);
  T -= D;   /* 西への旅行・時計を手で 前の日に */
  ok(Rules.streakInfo(st).n === 3, 'もどった日も れんぞくの 表示は 3', Rules.streakInfo(st));
  completeAll(st);
  ok(st.streak.n === 3 && st.streak.last === day3, 'もどった日に ぜんぶ かなえても れんぞくは 3 のまま（前は 1 に もどった）', st.streak);
  T += D;   /* 時計が もとに もどる：同じ日を 2回 数えない */
  completeAll(st);
  ok(st.streak.n === 3, 'もとの日に もどって また かなえても 3（2回 数えない）', st.streak);
  nextDay(); completeAll(st);
  ok(st.streak.n === 4, 'つぎの日は 4', st.streak);
  st.streak.last = jst(T + 30 * D);   /* 前に 時計が ずっと先に なっていた */
  nextDay(); completeAll(st);
  ok(st.streak.n === 4 && st.streak.last === jst(T), 'ずっと先の 日付が のこっていても れんぞくは そのまま、きょうから つづける', st.streak);
  nextDay(); completeAll(st);
  ok(st.streak.n === 5, 'つぎの日は 5', st.streak);
}

console.log('2月29日に むかえた子の 記念日（診断 3-5）');
{
  const born = Date.UTC(2028, 1, 29, 3, 0);   /* 2028-02-29 12:00 日本時間（うるう年） */
  st = child(); st.created = born; st.milestones = {};
  T = Date.UTC(2029, 1, 27, 3, 0); ev = []; Rules.open(st, 0, ev);
  ok(!ev.some(e => e.k === 'anniv'), '2029-02-27 は まだ', ev.filter(e => e.k === 'anniv'));
  T = Date.UTC(2029, 1, 28, 3, 0); ev = []; Rules.open(st, 0, ev);
  ok(ev.some(e => e.k === 'anniv' && e.years === 1) && st.milestones.anniv1, 'うるう年でない年は 2/28 が 記念日（1年）', ev.filter(e => e.k === 'anniv'));
  T = Date.UTC(2032, 1, 28, 3, 0); ev = []; Rules.open(st, 0, ev);
  ok(!ev.some(e => e.k === 'anniv'), 'うるう年（2032）の 2/28 は まだ', ev.filter(e => e.k === 'anniv'));
  T = Date.UTC(2032, 1, 29, 3, 0); ev = []; Rules.open(st, 0, ev);
  ok(ev.some(e => e.k === 'anniv' && e.years === 4), 'うるう年は 2/29 が 記念日（4年）', ev.filter(e => e.k === 'anniv'));
  st = child(); st.created = Date.UTC(2027, 2, 1, 3, 0); st.milestones = {};
  T = Date.UTC(2028, 1, 29, 3, 0); ev = []; Rules.open(st, 0, ev);
  ok(!ev.some(e => e.k === 'anniv'), '3/1 に むかえた子は 2/29 では ない', ev.filter(e => e.k === 'anniv'));
}

console.log('ピンチの日の 引っこしコード（診断 3-6）');
{
  const pinchChild = () => {
    T = Date.UTC(2026, 10, 2, 3, 0);
    const s = child(); completeAll(s); nextDay(); completeAll(s); nextDay(); completeAll(s);
    nextDay(2);   /* 1日 おやすみ */
    const e = []; Rules.open(s, 0, e);
    completeAll(s, false);   /* いつもの3つだけ：れんぞく3 を まつ */
    return s;
  };
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  st = pinchChild();
  ok(st.streak.saved && st.streak.saved.n === 3, 'ピンチ：れんぞく3 を まっている', st.streak);
  let moved = g.readMoveCode(code(st)).st;
  ok(moved && moved.streak.saved && moved.streak.saved.n === 3 && moved.streak.saved.day === jst(T), 'まっている れんぞくも 運ぶ（前は 運ばれず 1 に）', moved && moved.streak);
  ev = completeAll(moved, true);
  ok(moved.streak.n === 4 && !moved.streak.saved && ev.some(e => (e.k === 'rescue' || e.k === 'all') && e.bridged), '運んだ先で おたすけを かなえると れんぞく4 に つながる', { streak:moved.streak, ev:ev.filter(e => e.k === 'all' || e.k === 'rescue') });
  /* おたすけを 先に かなえてから いつもの3つ */
  moved = g.readMoveCode(code(pinchChild())).st;
  Rules.ensureDaily(moved);
  const rq = moved.daily.rescue, list = moved.daily.list;
  moved.daily.list = [];   /* おたすけだけ 先に */
  completeAll(moved, true);
  moved.daily.list = list;
  ok(rq.done && !moved.daily.all && moved.streak.saved, 'おたすけを 先に かなえた（まだ つながらない）', moved.streak);
  ev = completeAll(moved, false);
  ok(moved.streak.n === 4 && !moved.streak.saved && ev.some(e => e.k === 'all' && e.bridged), 'あとから いつもの3つで れんぞく4 に つながる', { streak:moved.streak, ev:ev.filter(e => e.k === 'all') });
  /* つぎの日に 運ぶと、まっている れんぞくは もう ない（ensureState が きょうの分だけ のこす） */
  st = pinchChild(); const c2 = code(st); nextDay();
  moved = g.readMoveCode(c2).st;
  ok(moved && !moved.streak.saved, 'つぎの日に 読みこむと、まっている れんぞくは のこらない', moved && moved.streak);
}

console.log('パズル（2026-11-15）：ほうびは クリアしたかだけ・1日3回・日本時間の0時で もどる・さいこう点は のこる');
{
  const { Puzzle, PUZZLE } = g;
  /* 手が なくなるまで いちばん 多く けせる手を えらぶ（クリアしたい）／いちばん 少ない手（クリアしにくい） */
  const solve = (seed, most = true) => {
    const pz = Puzzle.start(seed), moves = [];
    while (!pz.end){
      let pickC = -1, pickN = most ? -1 : 99;
      for (let c = 0; c < 2 * PUZZLE.w * PUZZLE.w; c++){
        const pr = Puzzle.pair(c); if (!pr) continue;
        const n = Puzzle.lines(Puzzle.swapped(pz.b, pr[0], pr[1])).length;
        if (n && (most ? n > pickN : n < pickN)){ pickN = n; pickC = c; }
      }
      Puzzle.move(pz, pickC); moves.push(pickC);
    }
    return { moves, clear:pz.clear, score:pz.score };
  };
  /* つぎの 1回を クリアする（しない）手順。たねは セーブから */
  const game = (s, clear = true) => {
    const seed = Puzzle.seed(s);
    const r = solve(seed, clear);
    if (r.clear !== clear) return null;
    return { seed, moves:r.moves, score:r.score };
  };
  /* クリアできる・できない たねに なるまで 回数を すすめる（ためしの ため） */
  const findGame = (s, clear) => { for (let i = 0; i < 400; i++){ const x = game(s, clear); if (x) return x; s.puzzle.games++; } return null; };
  T = Date.UTC(2026, 10, 3, 3, 0);
  st = child(600);
  ok(st.puzzle && st.puzzle.games === 0 && st.puzzle.best === 0 && Rules.puzzleLeft(st) === 3, 'はじめは 0回・さいこう点 0・ほうび のこり3', st.puzzle);
  const love0 = st.stats.love;
  let got = [];
  for (let i = 0; i < 4; i++){
    const x = findGame(st, true);
    const games0 = st.puzzle.games;
    st.stats.mood = 50; st.stats.full = 80; st.last = T;   /* おなか・ごきげんの へりを とめて くらべる */
    const r = act(st, 'puzzle', x);
    got.push(r);
    ok(r.ok && r.clear && r.score === x.score && st.puzzle.games === games0 + 1, `${i + 1}回め：クリア（点数は ルールが 再生して 決める）`, r);
    ok(r.reward === (i < 3) && st.stats.mood === (i < 3 ? 55 : 50) && r.left === Math.max(0, 2 - i), i < 3 ? `${i + 1}回め：ほうび（ごきげん+5）` : '4回め：ほうびなし（あそべる）', { r, mood:st.stats.mood });
  }
  ok(Math.abs(st.stats.love - love0 - 3 * PUZZLE.love) < 1e-9 && st.puzzle.n === 3 && st.puzzle.clears === 4 && Rules.puzzleLeft(st) === 0, `なかよしは 3回分（+${3 * PUZZLE.love}）だけ`, { love:st.stats.love - love0, z:st.puzzle });
  const best = st.puzzle.best;
  ok(best === Math.max(...got.map(r => r.score)) && st.album.filter(a => a.k === 'puzzle').length === 1 && st.firsts.puzzle, 'さいこう点は いちばん高い点・アルバムの さいこう点は 1日1つ・はじめての パズル', { best, album:st.album.filter(a => a.k === 'puzzle' || a.ic === 'puzzle').map(a => a.ti) });
  /* クリアできなかった回：ほうびなし（回数は すすむ） */
  T += H;
  let x = findGame(st, false);
  ok(!!x, 'クリアできない 手順を 用意できた');
  if (x){
    const n0 = st.puzzle.n, love1 = st.stats.love, g0 = st.puzzle.games;
    const r = act(st, 'puzzle', x);
    ok(r.ok && !r.clear && !r.reward && st.puzzle.n === n0 && st.stats.love === love1 && st.puzzle.games === g0 + 1, 'クリアできなかった回は ほうびなし（ペットは かなしまない）', r);
  }
  /* 画面から 数字は うけとらない：古い たね・そろわない手・多すぎる手・点数を つけても かわらない */
  const g1 = st.puzzle.games;
  x = findGame(st, true);
  ok(act(st, 'puzzle', { seed:x.seed + 1, moves:x.moves }).why === 'stale', 'ちがう たねは ことわる（stale）');
  ok(act(st, 'puzzle', { seed:x.seed, moves:x.moves.concat([0]) }).why === 'bad', '手が 多すぎる・おわったあとの手は ことわる（bad）');
  ok(act(st, 'puzzle', { seed:x.seed, moves:x.moves.slice(0, 2) }).why === 'bad', 'とちゅうで おわった 手順は ことわる（bad）');
  ok(act(st, 'puzzle', { seed:x.seed, moves:[71].concat(x.moves) }).why === 'bad', 'そろわない手が まじると ことわる（bad）');
  ok(act(st, 'puzzle', { seed:x.seed, moves:'12' }).why === 'bad' && act(st, 'puzzle', { seed:x.seed, moves:[1.5] }).why === 'bad', '手順が 配列・整数で ないと ことわる');
  const r5 = act(st, 'puzzle', Object.assign({ score:999999, clear:true, reward:true, n:0 }, x));
  ok(r5.ok && r5.score === x.score && !r5.reward && st.puzzle.games === g1 + 1 && st.puzzle.best === Math.max(best, x.score), '点数・回数を つけて おくっても つかわない（4回め以降なので ほうびなし）', { r5, z:st.puzzle });
  /* 日本時間の 0時で ほうびの回数が もどる（23:59 → 0:00） */
  T = Date.UTC(2026, 10, 3, 14, 59);   /* 11-03 23:59 日本時間 */
  ok(Rules.puzzleLeft(st) === 0, '23:59：のこり 0');
  T = Date.UTC(2026, 10, 3, 15, 0);    /* 11-04 0:00 日本時間 */
  ok(Rules.puzzleLeft(st) === 3, '0:00：のこり 3 に もどる');
  x = findGame(st, true);
  const r6 = act(st, 'puzzle', x);
  ok(r6.reward && st.puzzle.day === jst(T) && st.puzzle.n === 1, 'つぎの日の 1回めは ほうびあり', { r6, z:st.puzzle });
  /* 引っこしコード・取りこみ（carryExtras）で さいこう点・回数・きょうの回数が のこる */
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  const moved = g.readMoveCode(code(st)).st;
  ok(moved && moved.puzzle.best === st.puzzle.best && moved.puzzle.games === st.puzzle.games && moved.puzzle.clears === st.puzzle.clears && moved.puzzle.n === 1 && moved.puzzle.day === jst(T) && moved.firsts.puzzle,
     '引っこしコードで さいこう点・回数・きょうの ほうびの回数が のこる', moved && moved.puzzle);
  const target = child(10);
  g.carryExtras(JSON.parse(JSON.stringify(st)), target);
  ok(target.puzzle.best === st.puzzle.best && target.puzzle.n === 1 && Puzzle.seed(target) !== 0, '取りこみ（carryExtras）でも のこる', target.puzzle);
  /* こわれた パズルの きろくは ensureState が なおす */
  const broken = ensureState(Object.assign(child(), { puzzle:{ games:-5, clears:'x', best:1e12, n:99, day:'きのう' } }));
  ok(broken.puzzle.games === 0 && broken.puzzle.clears === 0 && broken.puzzle.best === PUZZLE.bestMax && broken.puzzle.n === 3 && broken.puzzle.day === null, 'こわれた きろくは ensureState が なおす', broken.puzzle);
  const old = child(); delete old.puzzle; ensureState(old);
  ok(old.puzzle && old.puzzle.games === 0 && old.puzzle.n === 0, '前の セーブ（puzzle なし）にも 既定値を 足す', old.puzzle);
  /* 再生は いつも 同じ（サーバーと 画面で 同じ 盤） */
  const sd = Puzzle.seed(st), a = Puzzle.start(sd).b.join(''), b = Puzzle.start(sd).b.join('');
  ok(a === b && a.length === 36 && !Puzzle.lines(Puzzle.start(sd).b).length && Puzzle.hasMove(Puzzle.start(sd).b), '同じ たねは 同じ盤・はじめは そろっていない・うごかせる手が ある');
}

console.log('うちのこラン（2026-11-22 P3）：ほうびは ゴールしたかだけ・1日3回・パズルとは べつ・日本時間の0時で もどる・コースごとの さいこう記録・はやすぎる タイムは 切る');
{
  const { RUN, PUZZLE } = g;
  T = Date.UTC(2026, 10, 5, 3, 0);   /* 11-05 12:00 日本時間 */
  const st = child(300);
  ok(st.run && st.run.games === 0 && st.run.clears === 0 && JSON.stringify(st.run.best) === '{}' && Rules.runLeft(st) === 3, 'はじめは 0回・記録なし・ほうび のこり3', st.run);
  ok(Object.keys(RUN.courses).join() === 'park,beach,forest,first-field,zigzag,balance,hill-field' && RUN.perDay === 3 && RUN.love === 2 && RUN.mood === 5,
     'コースは レース（こうえん・うみべ・もり）と アジリティ（はじめての ひろば・ジグザグ・バランス・おかの ひろば）、ほうびは 1日3回・♥+2・ごきげん+5', RUN);
  const love0 = st.stats.love;
  st.stats.mood = 50; st.last = T;
  const r1 = act(st, 'run', { course:'park', ms:36580, misses:2, rank:3 });
  ok(r1.ok && r1.reward && r1.best && r1.prev === null && r1.ms === 36580 && r1.left === 2 && st.run.best.park === 36580 && st.run.games === 1 && st.run.clears === 0,
     '1回め：ほうび・はじめての 記録（ミスが あれば ノーミスに 数えない）', { r1, run:st.run });
  ok(Math.abs(st.stats.love - love0 - RUN.love) < 1e-9 && st.stats.mood === 55, `なかよし+${RUN.love}・ごきげん+${RUN.mood}`, st.stats);
  ok(st.firsts.run && st.album.some(a => a.k === 'first' && a.ti === 'はじめての ラン' && a.ic === 'run')
     && st.album.some(a => a.k === 'run:park' && a.ti === 'こうえんで さいこう きろく 36.58秒！' && a.su === 'ランで 3位で ゴールしたね'), 'アルバム：はじめての ラン・さいこう記録', st.album.slice(0, 3));
  /* 順位・タイムでは ほうびは かわらない（5位でも・おそくても） */
  const love1 = st.stats.love;
  const r2 = act(st, 'run', { course:'park', ms:61200, misses:0, rank:5 });
  ok(r2.ok && r2.reward && !r2.best && r2.prev === 36580 && st.run.best.park === 36580 && st.run.clears === 1 && Math.abs(st.stats.love - love1 - RUN.love) < 1e-9, '5位・おそい タイムでも ほうびは 同じ・記録は かわらない', { r2, run:st.run });
  /* べつの コースは べつの 記録・同じ日の 同じ コースの 記録は アルバムに 1つ */
  const r3 = act(st, 'run', { course:'beach', ms:40125, misses:0, rank:1 });
  ok(r3.ok && r3.reward && r3.best && r3.left === 0 && st.run.best.beach === 40125 && st.run.best.park === 36580, '3回め：うみべは べつの 記録', { r3, run:st.run });
  const love2 = st.stats.love;
  const r4 = act(st, 'run', { course:'park', ms:35010, misses:0, rank:1 });
  ok(r4.ok && !r4.reward && r4.best && r4.prev === 36580 && r4.left === 0 && st.run.best.park === 35010 && st.stats.love === love2 && st.run.n === 3 && st.run.games === 4,
     '4回めは ほうびなし（あそべる）・記録は のびる', { r4, run:st.run });
  ok(st.album.filter(a => a.k === 'run:park').length === 1 && st.album.find(a => a.k === 'run:park').ti === 'こうえんで さいこう きろく 35.01秒！' && st.album.find(a => a.k === 'run:park').su === 'ランで いちばんに ゴールしたね',
     '同じ日の さいこう記録は コースごとに 1つ（新しい ほう）', st.album.filter(a => (a.k || '').indexOf('run') === 0).map(a => a.ti));
  /* パズルとは べつに 数える */
  ok(Rules.puzzleLeft(st) === PUZZLE.perDay && st.puzzle.n === 0, 'パズルの ほうびは のこり3の まま（べつべつ）', st.puzzle);
  /* はやすぎる タイムは いちばん はやい タイムに 切る・こわれた 値は ことわる */
  const r5 = act(st, 'run', { course:'forest', ms:1200, misses:0, rank:1 });
  ok(r5.ok && r5.ms === RUN.courses.forest.min && st.run.best.forest === RUN.courses.forest.min, `はやすぎる タイム（1.2秒）は もりの いちばん はやい タイム（${RUN.courses.forest.min}ms）に 切る`, { r5, best:st.run.best });
  const r6 = act(st, 'run', { course:'beach', ms:9e9 });
  ok(r6.ok && r6.ms === RUN.maxMs && st.run.best.beach === 40125, 'とても おそい タイムは 1時間で 切る（記録は かわらない）', r6);
  const g0 = st.run.games, s0 = JSON.stringify(st.run);
  ok(act(st, 'run', { course:'moon', ms:40000 }).why === 'course' && act(st, 'run', { course:'constructor', ms:40000 }).why === 'course' && act(st, 'run', { ms:40000 }).why === 'course', '知らない コースは ことわる');
  ok(act(st, 'run', { course:'park', ms:'abc' }).why === 'bad' && act(st, 'run', { course:'park', ms:-5 }).why === 'bad' && act(st, 'run', { course:'park' }).why === 'bad', 'タイムが 数で ない・0 より 小さいと ことわる');
  ok(st.run.games === g0 && JSON.stringify(st.run) === s0, 'ことわった ときは なにも 書かない', st.run);
  const r7 = act(st, 'run', { course:'park', ms:50000, reward:true, n:0, love:999, left:3 });
  ok(r7.ok && !r7.reward && st.run.n === 3, '回数・ほうびを つけて おくっても つかわない', { r7, run:st.run });
  /* 日本時間の 0時で ほうびの回数が もどる */
  T = Date.UTC(2026, 10, 5, 14, 59);   /* 11-05 23:59 日本時間 */
  ok(Rules.runLeft(st) === 0, '23:59：のこり 0');
  T = Date.UTC(2026, 10, 5, 15, 0);    /* 11-06 0:00 日本時間 */
  ok(Rules.runLeft(st) === 3, '0:00：のこり 3 に もどる');
  const r8 = act(st, 'run', { course:'park', ms:36000, rank:2 });
  ok(r8.ok && r8.reward && st.run.day === jst(T) && st.run.n === 1, 'つぎの日の 1回めは ほうびあり', { r8, run:st.run });
  /* アルバムは コースごとに いちばん 新しい ベストだけ（日が かわっても ふえない。レビュー R1-1） */
  const r8b = act(st, 'run', { course:'park', ms:34000, rank:1 });
  const parks = st.album.filter(a => a.k === 'run:park');
  ok(r8b.best && parks.length === 1 && parks[0].ti === 'こうえんで さいこう きろく 34.00秒！' && parks[0].t === T, 'つぎの日の ベストも アルバムの こうえんは 1つ（新しい ほう）', parks);
  const fill = child();
  for (let d = 0; d < 400; d++){ T += D; for (const c of Object.keys(RUN.courses)) act(fill, 'run', { course:c, ms:RUN.courses[c].min + (400 - d) * 50 }); }
  ok(fill.album.filter(a => String(a.k).startsWith('run:')).length === 7 && fill.album.length < 300, '400日 まいにち 7コースの ベストを のばしても ランの アルバムは 7つ', { n:fill.album.length });
  T = Date.UTC(2026, 10, 5, 15, 0);
  const odd = child(); odd.run = { games:'a', clears:null, n:0, day:null, best:{} };
  const r9 = Rules.act(odd, 'run', { course:'park', ms:40000 }, { budget, away:0 });
  ok(r9.ok && odd.run.games === 1 && odd.run.clears === 1, 'ensureState を とおらない こわれた 回数でも NaN に しない（レビュー R1-3）', odd.run);
  /* 引っこしコード・取りこみ（carryExtras）で 回数・記録・きょうの回数が のこる */
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  const moved = g.readMoveCode(code(st)).st;
  ok(moved && JSON.stringify(moved.run) === JSON.stringify(st.run) && moved.firsts.run && moved.album.some(a => a.k === 'run:park'), '引っこしコードで 回数・コースごとの 記録・きょうの ほうびの回数が のこる', moved && moved.run);
  const target = child(10);
  g.carryExtras(JSON.parse(JSON.stringify(st)), target);
  ok(JSON.stringify(target.run) === JSON.stringify(st.run) && target.firsts.run, '取りこみ（carryExtras）でも のこる', target.run);
  /* こわれた きろく・前の セーブ */
  const broken = ensureState(Object.assign(child(), { run:{ games:-5, clears:'x', n:99, day:'きのう', best:{ park:5, beach:'40000', forest:-1, moon:30000, constructor:1, __proto__:{ park:1 } } } }));
  ok(broken.run.games === 0 && broken.run.clears === 0 && broken.run.n === 3 && broken.run.day === null && broken.run.best.park === RUN.courses.park.min && broken.run.best.beach === 40000
     && !('forest' in broken.run.best) && !('moon' in broken.run.best) && Object.keys(broken.run.best).length === 2, 'こわれた きろくは ensureState が なおす（知らない コースは すてる）', broken.run);
  const arr = ensureState(Object.assign(child(), { run:{ best:['park'] } }));
  ok(JSON.stringify(arr.run.best) === '{}', '記録が 配列なら 空に', arr.run);
  const old = child(); delete old.run; ensureState(old);
  ok(old.run && old.run.games === 0 && old.run.n === 0 && JSON.stringify(old.run.best) === '{}', '前の セーブ（run なし）にも 既定値を 足す', old.run);
}

console.log('うちのこラン：アジリティ（2026-11-22 P4）：タイムは 合計（走った タイム＋ミス×5秒）・ノーミスだけ clears・レースと あわせて 1日3回・コースごとの ベスト・いちばん はやい タイム');
{
  const { RUN } = g;
  T = Date.UTC(2026, 10, 7, 3, 0);   /* 11-07 12:00 日本時間 */
  const st = child(300);
  const agi = Object.keys(RUN.courses).filter(c => RUN.courses[c].mode === 'agility');
  ok(agi.join() === 'first-field,zigzag,balance,hill-field' && agi.map(c => RUN.courses[c].ja).join('・') === 'はじめての ひろば・ジグザグ・バランス・おかの ひろば'
     && agi.every(c => RUN.courses[c].min > 15000 && RUN.courses[c].min < 30000), 'アジリティ 4コース（ひらがなの 名前・いちばん はやい タイム）', agi.map(c => RUN.courses[c]));
  st.stats.mood = 50; st.last = T;
  const love0 = st.stats.love;
  /* 1回め：ミス 2回（走った 24.31秒 ＋ 10秒 ＝ 合計 34.31秒）→ ほうび・はじめての 記録・ノーミスに 数えない */
  const a1 = act(st, 'run', { course:'first-field', ms:34310, misses:2 });
  ok(a1.ok && a1.reward && a1.best && a1.prev === null && a1.ms === 34310 && a1.left === 2 && st.run.best['first-field'] === 34310 && st.run.games === 1 && st.run.clears === 0,
     '1回め（ミス 2回・合計 34.31秒）：ほうび・はじめての 記録・ノーミスに 数えない', { a1, run:st.run });
  ok(Math.abs(st.stats.love - love0 - RUN.love) < 1e-9 && st.stats.mood === 55, `なかよし+${RUN.love}・ごきげん+${RUN.mood}（レースと 同じ）`, st.stats);
  ok(st.album.some(a => a.k === 'run:first-field' && a.ti === 'はじめての ひろばで さいこう きろく 34.31秒！' && a.su === 'アジリティで ミス 2回、さいごまで はしったね' && a.ic === 'run')
     && st.album.some(a => a.ti === 'はじめての ラン' && a.su.indexOf('はじめての ひろばを はしったね') > 0), 'アルバム：アジリティの さいこう記録（ミスの 数）・はじめての ラン', st.album.slice(0, 3));
  /* 2回め：ノーミス・はやい → clears・ベスト こうしん（同じ日・同じ コースの アルバムは 1つ） */
  const a2 = act(st, 'run', { course:'first-field', ms:23450, misses:0 });
  ok(a2.ok && a2.reward && a2.best && a2.prev === 34310 && st.run.best['first-field'] === 23450 && st.run.clears === 1 && a2.left === 1, '2回め（ノーミス）：ベスト こうしん・clears', { a2, run:st.run });
  ok(st.album.filter(a => a.k === 'run:first-field').length === 1 && st.album.find(a => a.k === 'run:first-field').su === 'アジリティを ノーミスで ゴールしたね', 'アルバム：ノーミス（同じ日は 1つ）', st.album.filter(a => a.k === 'run:first-field'));
  /* 3回め：レース（こうえん）→ レースと あわせて 3回で おわり。べつの コースの ベストは べつ */
  const a3 = act(st, 'run', { course:'park', ms:36580, misses:0, rank:1 });
  ok(a3.ok && a3.reward && a3.left === 0 && st.run.best.park === 36580 && st.run.best['first-field'] === 23450, '3回め（レース）：レースと あわせて 1日3回・べつの コースの ベストは べつ', { a3, run:st.run });
  const love3 = st.stats.love;
  const a4 = act(st, 'run', { course:'balance', ms:40000, misses:1 });
  ok(a4.ok && !a4.reward && a4.best && st.run.best.balance === 40000 && st.stats.love === love3 && st.run.n === 3 && st.run.games === 4, '4回め（バランス）：ほうびなし・記録は のこる', { a4, run:st.run });
  /* はやすぎる 合計は その コースの いちばん はやい タイムに 切る（ジグザグ・おかの ひろば） */
  const a5 = act(st, 'run', { course:'zigzag', ms:5000, misses:0 });
  const a6 = act(st, 'run', { course:'hill-field', ms:17000 });
  ok(a5.ms === RUN.courses.zigzag.min && st.run.best.zigzag === RUN.courses.zigzag.min && a6.ms === RUN.courses['hill-field'].min && st.run.best['hill-field'] === RUN.courses['hill-field'].min,
     `はやすぎる 合計は ジグザグ ${RUN.courses.zigzag.min}ms・おかの ひろば ${RUN.courses['hill-field'].min}ms に 切る`, { a5, a6 });
  const a7 = act(st, 'run', { course:'hill-field', ms:RUN.courses['hill-field'].min + 5000, misses:1 });
  ok(a7.ok && !a7.best && a7.prev === RUN.courses['hill-field'].min && st.run.best['hill-field'] === RUN.courses['hill-field'].min, 'ミスで おそい 合計は ベストを かえない', a7);
  ok(act(st, 'run', { course:'first_field', ms:30000 }).why === 'course' && act(st, 'run', { course:'hill', ms:30000 }).why === 'course', '知らない コース（にた 名前）は ことわる');
  /* セーブの 移行・引っこしコード：アジリティの ベストも のこる。知らない コースだけ すてる */
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  const moved = g.readMoveCode(code(st)).st;
  const sorted = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
  ok(moved && sorted(moved.run.best) === sorted(st.run.best) && Object.keys(moved.run.best).length === 5, '引っこしコードで アジリティの ベストも のこる', moved && moved.run.best);
  const fixed = ensureState(Object.assign(child(), { run:{ best:{ 'first-field':100, zigzag:'25000', balance:-3, 'hill-field':1e12, 'moon-field':20000 } } }));
  ok(fixed.run.best['first-field'] === RUN.courses['first-field'].min && fixed.run.best.zigzag === 25000 && !('balance' in fixed.run.best) && fixed.run.best['hill-field'] === RUN.maxMs
     && !('moon-field' in fixed.run.best), 'こわれた アジリティの きろくは ensureState が なおす', fixed.run.best);
}

console.log('家具を マスに おく（2026-12-03 ななめの おへや だんかい 2）：場所は ルールが 確かめる・古い セーブは そのまま・引っこしコードで 運ぶ');
{
  const { ROOM_SIZES, ROOM_MAX, roomSize, FURN, furnDefault, furnPlace, levelInfo } = g;
  const loveFor = lv => { let l = 1, acc = 0; while (l < lv){ acc += 20 + (l - 1) * 5; l++; } return acc; };
  ok(ROOM_SIZES.every(([lv, n]) => roomSize(lv) === n && (lv === 1 || roomSize(lv - 1) === n - 1)) && roomSize(1) === 5 && roomSize(100) === 8
    && JSON.stringify(ROOM_SIZES) === JSON.stringify([[1, 5], [8, 6], [20, 7], [40, 8]]), 'おへやの ひろさ：Lv1 5・Lv8 6・Lv20 7・Lv40 8（2026-12-14 オーナー決定）', ROOM_SIZES);
  ok(ROOM_MAX === 9 && roomSize(1, 2) === 6 && roomSize(20, 2) === 8 && roomSize(39, 3) === 8 && roomSize(40, 2) === 9 && roomSize(100, 3) === 9 && roomSize(100, 1) === 8 && roomSize(7, 1) === 5,
    'おへやの ひろさ：2ひき いじょうで +1マス（3びきでも +1・さいだい 9×9）', [roomSize(1, 2), roomSize(20, 2), roomSize(40, 2), roomSize(100, 3)]);
  ok([5, 6, 7, 8, 9].every(n => { const p = furnPlace(furnDefault(n), n); return p && JSON.stringify(p) === JSON.stringify(furnDefault(n)); }), 'はじめの 置き方は どの ひろさでも そろっている（はんいの 中・かさならない）');
  let st = child(loveFor(8));   /* 6×6 */
  ok(Rules.roomN(child(loveFor(7))) === 5 && Rules.roomN(st) === 6 && Rules.roomN(child(loveFor(20))) === 7 && Rules.roomN(child(loveFor(40))) === 8, '1ぴきの セーブ：Lv7 5・Lv8 6・Lv20 7・Lv40 8');
  ok(Rules.roomN(st) === 6 && !('place' in st.room) && JSON.stringify(Rules.furn(st)) === JSON.stringify(furnDefault(6)), '古い セーブ（place なし）は はじめの 置き方', st.room);
  let r = act(st, 'place', { id:'bed', at:[1, 3] });
  ok(r.ok && r.ev.length === 0 && JSON.stringify(st.room.place) === JSON.stringify(Object.assign(furnDefault(6), { bed:[1, 3] })), 'ベッドを うごかす → 5つ ぜんぶの 場所が セーブに 入る（ほうび・記録は なし）', { r, place:st.room.place });
  const love0 = st.stats.love, album0 = (st.album || []).length;
  r = act(st, 'place', { id:'bed', at:[1, 3] });
  ok(!r.ok && r.why === 'same', '同じ 場所は なにも しない', r);
  r = act(st, 'place', { id:'lamp', at:[1.5, 3] });
  ok(!r.ok && r.why === 'clash' && r.hit === 'bed' && st.room.place.lamp[0] === 5.5, 'ほかの 家具と かさなる 場所は ことわる', r);
  r = act(st, 'place', { id:'rug', at:[2, 3] });
  ok(r.ok && st.room.place.rug[0] === 2, 'ラグは ほかの 家具の 下に しいて よい', r);
  const bads = [{ id:'bed', at:[0, 3] }, { id:'bed', at:[5.5, 3] }, { id:'bowl', at:[1.25, 3] }, { id:'bowl', at:[6, 6] }, { id:'bowl', at:['1', 5] }, { id:'bowl', at:[1] }, { id:'bowl', at:[1, 2, 3] },
    { id:'bowl', at:null }, { id:'bowl' }, { id:'bowl', at:'1,2' }, { id:'bowl', at:[NaN, 1] }, { id:'bowl', at:[Infinity, 1] }, { id:'bowl', at:[[1], 2] }, { id:'bowl', at:[{ toString:1 }, 2] },
    { id:'sofa', at:[2, 2] }, { id:'constructor', at:[2, 2] }, { id:'__proto__', at:[2, 2] }, { id:['bed'], at:[2, 2] }, { id:null, at:[2, 2] }, { at:[2, 2] }];
  const before = JSON.stringify(st.room.place);
  let threw = null;
  const whys = bads.map(p => { try { return act(st, 'place', p).why; } catch(e){ threw = String(e); return 'throw'; } });
  ok(!threw && whys.every(w => w === 'spot') && JSON.stringify(st.room.place) === before, 'おかしな 形・はんいの 外・知らない 家具は ことわる（例外に ならない・セーブは そのまま）', { whys, threw });
  ok(st.stats.love === love0 && (st.album || []).length === album0, 'なかよし・アルバムは かわらない');
  r = act(st, 'place', { id:'bowl', at:['2.5', '4'] });
  ok(!r.ok && r.why === 'spot' && st.room.place.bowl[0] === 1, '文字の 数（"2.5"）も ことわる（数だけ）', r);
  /* おへやが ひろく なっても 置いた 場所は うごかない。ひろく なった ぶんにも おける */
  st.stats.love = loveFor(20);
  ensureState(st);
  ok(Rules.roomN(st) === 7 && st.room.place.bed[0] === 1 && st.room.place.bed[1] === 3, 'Lv20 で 7×7 に なっても 置いた 場所は そのまま', st.room.place);
  r = act(st, 'place', { id:'plant', at:[6.5, 6.5] });
  ok(r.ok, 'ひろく なった ぶんにも おける', r);
  /* 引っこしコード：置き方を 運ぶ（おへやの ひろさは なかよしから）。Lv を 下げた コードでは はんいの 外に なるので はじめの 置き方に */
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  let moved = g.readMoveCode(code(st)).st;
  ok(moved && JSON.stringify(moved.room.place) === JSON.stringify(st.room.place), '引っこしコードで 置き方を 運ぶ', moved && moved.room);
  const low = JSON.parse(JSON.stringify(st)); low.stats.love = 0;
  moved = g.readMoveCode(code(low)).st;
  ok(moved && !('place' in moved.room) && Rules.roomN(moved) === 5, 'なかよしを 下げた コードは はんいの 外＝はじめの 置き方に', moved && moved.room);
  /* こわれた 置き方（たりない・かさなる・形が ちがう・よけいな 家具）は ensureState が 捨てる。よけいな キーは のこさない */
  const broken = [{ bed:[1, 3] }, Object.assign(furnDefault(7), { lamp:[1.5, 3], bed:[1, 3] }), Object.assign(furnDefault(7), { bowl:'x' }), [1, 2], 'x', 7, { rug:[3.5, 3.5], bed:[5.5, 1.5], bowl:[1, 5.5], plant:[.5, 6.5], lamp:[6.5, .5], sofa:[3, 3] }];
  const fixed = broken.map(p => { const s = JSON.parse(JSON.stringify(st)); s.room.place = p; try { ensureState(s); } catch(e){ return 'throw'; } return s.room.place; });
  ok(fixed.slice(0, 6).every(p => p === undefined) && fixed[6] && !('sofa' in fixed[6]) && Object.keys(fixed[6]).length === 5, 'こわれた 置き方は 捨てる・よけいな 家具は のこさない', fixed);
  /* もとに もどす */
  r = act(st, 'place', { id:'reset' });
  ok(r.ok && !('place' in st.room) && JSON.stringify(Rules.furn(st)) === JSON.stringify(furnDefault(7)), 'もとの ばしょに もどす＝place を けす（はじめの 置き方）', st.room);
  r = act(st, 'place', { id:'reset' });
  ok(!r.ok && r.why === 'same', 'もう もとの ばしょなら なにも しない', r);
}

console.log('おきもの（2026-12-14 多頭飼い だんかい 4）：おうちの Lv で ひらく・出す／しまう・場所は ルールが さがす・うごかす・かさならない・こわれた ものは 1こずつ はずす・引っこしコードで 運ぶ');
{
  const { OKI, OKI_BY_ID, FURN, furnDefault, furnPlace, okiPlace, roomOf, homeLv } = g;
  const loveFor = lv => { let l = 1, acc = 0; while (l < lv){ acc += 20 + (l - 1) * 5; l++; } return acc; };
  const clone = o => JSON.parse(JSON.stringify(o));
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  const grid = x => Number.isFinite(x) && (x * 2) % 1 === 0;
  ok(OKI.length === 8 && OKI.every(o => !FURN.some(f => f.id === o.id) && o.at.every(grid) && o.lv >= 1 && o.lv <= 100) && new Set(OKI.map(o => o.id)).size === 8
    && OKI.every((o, i) => !i || OKI[i - 1].lv < o.lv), 'おきもの 8こ：家具と かぶらない id・候補は 0.5 きざみ・Lv の じゅん', OKI.map(o => [o.id, o.lv]));
  /* ひらいて いる ものを ぜんぶ 出しても おける（どの Lv でも・1ぴき／2ひき）。かさならない・まんなかは あく・「もとの ばしょに」は かわらない */
  const bad = [];
  for (let lv = 1; lv <= 100; lv++) for (const two of [false, true]){
    if (two && lv < 20) continue;
    const s = child(loveFor(lv));
    if (two && !act(s, 'kid', { pet:{ name:'こむぎ', species:'dog', breedId:'shiba', look:{ species:'dog', breedId:'shiba' }, colorName:'' } }).ok){ bad.push([lv, 'kid']); continue; }
    const want = OKI.filter(o => o.lv <= homeLv(s));
    for (const o of want){ const r = act(s, 'oki', { id:o.id, on:true }); if (!r.ok) bad.push([lv, two, o.id, r.why]); }
    const W = Rules.where(s), ids = Object.keys(W), n = Rules.roomN(s);
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++){
      const a = FURN.find(f => f.id === ids[i]) || OKI_BY_ID[ids[i]], b = FURN.find(f => f.id === ids[j]) || OKI_BY_ID[ids[j]];
      if (!a.flat && !b.flat && Math.hypot(W[ids[i]][0] - W[ids[j]][0], W[ids[i]][1] - W[ids[j]][1]) < (a.d + b.d) / 2 - .01) bad.push([lv, two, 'clash', ids[i], ids[j]]);
    }
    if (Rules.okis(s).some(x => Math.hypot(x.at[0] - n / 2, x.at[1] - n / 2) < 1.5)) bad.push([lv, two, 'center']);
    if (want.length && (Rules.canReset(s) || JSON.stringify(s.room.place) !== JSON.stringify(furnDefault(n)))) bad.push([lv, two, 'reset']);
    if (want.length !== Rules.okis(s).length) bad.push([lv, two, 'count', want.length, Rules.okis(s).length]);
  }
  ok(!bad.length, 'どの Lv でも ひらいて いる おきものを ぜんぶ 出せる（かさならない・まんなかは あく・家具は はじめの 置き方の まま セーブに）', bad.slice(0, 6));
  /* 出す・しまう */
  let st = child(loveFor(2));
  let r = act(st, 'oki', { id:'bear', on:true });
  ok(!r.ok && r.why === 'locked' && !('oki' in st.room), 'Lv が たりない ものは 出せない', r);
  st = child(loveFor(20));
  const daily0 = JSON.stringify(st.room);
  r = act(st, 'oki', { id:'bear', on:true });
  ok(r.ok && st.room.oki.length === 1 && st.room.oki[0].id === 'bear' && JSON.stringify(st.room.oki[0].at) === JSON.stringify(r.at) && JSON.stringify(st.room.place) === JSON.stringify(furnDefault(7)),
    'くまを 出す：場所は ルールが きめる・家具の 置き方も セーブに', st.room);
  ok(st.firsts.room === true && st.album.some(a => a.ti === 'はじめてのもようがえ' && a.su === 'くまの ぬいぐるみを おいたよ'), '出すのは もようがえ（はじめての 記録）', st.album.slice(0, 2));
  r = act(st, 'oki', { id:'bear', on:true });
  ok(!r.ok && r.why === 'same', '出して いる ものを また 出しても なにも しない', r);
  const whys = [{ id:'sofa' }, { id:'__proto__', on:true }, { id:'constructor', on:true }, { id:['bear'], on:true }, { id:null, on:true }, { on:true }, { id:'bed', on:true }, { id:{ toString:1 }, on:true }]
    .map(p => { try { return act(st, 'oki', p).why; } catch(e){ return 'throw'; } });
  ok(JSON.stringify(whys) === JSON.stringify(['same', 'bad', 'bad', 'bad', 'bad', 'bad', 'bad', 'bad']), 'おかしな id は ことわる（例外に ならない）・出して いない ものを しまっても なにも しない', whys);
  ok(st.room.oki.length === 1, 'セーブは そのまま');
  /* うごかす：かさなる ところは ことわる（家具 ⇔ おきもの どちらも）。出して いない おきものは うごかせない */
  const bear = st.room.oki[0].at, bed = Rules.furn(st).bed;
  r = act(st, 'place', { id:'bear', at:[bed[0], bed[1] + .5] });
  ok(!r.ok && r.why === 'clash' && r.hit === 'bed', 'おきものを 家具に かさねられない', r);
  r = act(st, 'place', { id:'lamp', at:bear.slice() });
  ok(!r.ok && r.why === 'clash' && r.hit === 'bear', '家具を おきものに かさねられない', r);
  r = act(st, 'place', { id:'toybox', at:[3, 3] });
  ok(!r.ok && r.why === 'spot', '出して いない おきものは うごかせない', r);
  r = act(st, 'place', { id:'bear', at:[3.5, 3.5] });
  ok(r.ok && JSON.stringify(st.room.oki[0].at) === '[3.5,3.5]', 'おきものを うごかす（まんなかへも 手で なら おける）', st.room.oki);
  r = act(st, 'place', { id:'bear', at:[.25, 3] });
  ok(!r.ok && r.why === 'spot', 'はんいの 外・0.5 きざみで ない ところは ことわる', r);
  ok(Rules.canReset(st), '「もとの ばしょに」が つかえる');
  r = act(st, 'place', { id:'reset' });
  ok(r.ok && JSON.stringify(st.room.oki) === JSON.stringify(Rules.layout0(st).oki) && !Rules.canReset(st) && Rules.okis(st).length === 1, 'もとの ばしょに：おきものも はじめの 場所へ', st.room);
  r = act(st, 'place', { id:'reset' });
  ok(!r.ok && r.why === 'same', 'もう もとの ばしょなら なにも しない', r);
  /* おへやが ひろがっても おきもの・家具は うごかない */
  const before = clone(st.room);
  st.stats.love = loveFor(40); ensureState(st);
  ok(Rules.roomN(st) === 8 && JSON.stringify(st.room.oki) === JSON.stringify(before.oki) && JSON.stringify(st.room.place) === JSON.stringify(before.place), 'ひろがっても 場所は そのまま', st.room);
  r = act(st, 'oki', { id:'bear', on:false });
  ok(r.ok && !('oki' in st.room) && st.room.place, 'しまう（さいごの 1こなら oki を けす）', st.room);
  /* おく ところが ない（せまい ところに ものが いっぱい） */
  { const W = furnDefault(5), got = OKI.map(o => { const at = Rules.okiSpot(o, W, 5); if (at) W[o.id] = at; return at; });
    ok(got.every(Boolean) && okiPlace(OKI.map((o, i) => ({ id:o.id, at:got[i] })), furnDefault(5), 5).length === 8, '5×5 に 8こ ぜんぶ おいても かさならない', got);
    ok(Rules.okiSpot(OKI_BY_ID.bear, furnDefault(3), 3) === null, 'おく ところが なければ null'); }
  { const keep = Rules.okiSpot; Rules.okiSpot = () => null; const s = child(loveFor(20)); r = act(s, 'oki', { id:'bear', on:true }); Rules.okiSpot = keep;
    ok(!r.ok && r.why === 'space' && !('oki' in s.room) && !('place' in s.room), 'おく ところが ない ときは space（セーブは そのまま）', r); }
  /* ensureState：こわれた ものは 1こずつ はずす・のこりは そのまま・2回 とおしても かわらない */
  st = child(loveFor(60));
  for (const o of OKI) act(st, 'oki', { id:o.id, on:true });
  const good = clone(st.room.oki);
  const messy = clone(st);
  messy.room.oki = [good[0], { id:'bear', at:[2, 2] }, null, 'x', [1, 2], { id:'sofa' }, { id:'nope', at:[2, 2] }, { id:'__proto__', at:[2, 2] }, { id:'table', at:Rules.furn(st).bed },
    { id:'toybox', at:['1', 2] }, { id:'shelf', at:[99, 1] }, { id:{ toString:1 }, at:[1, 1] }].concat(good.slice(1));
  let threw = null; try { ensureState(messy); } catch(e){ threw = String(e); }
  const keep = good.filter(x => x.id !== 'table' && x.id !== 'toybox' && x.id !== 'shelf');
  ok(!threw && JSON.stringify(messy.room.oki.filter(x => keep.some(k => k.id === x.id))) === JSON.stringify(keep), 'こわれた おきもの・同じ id・知らない id は はずす（のこりは そのまま）', { threw, oki:messy.room.oki });
  ok(!threw && messy.room.oki.every(x => Object.keys(x).join() === 'id,at'), 'よけいな キーは のこさない');
  const huge = clone(st); huge.room.oki = Array.from({ length:200000 }, () => ({ id:'bear', at:[1, 1] }));
  threw = null; const t0 = Date.now(); try { ensureState(huge); } catch(e){ threw = String(e); }
  ok(!threw && Date.now() - t0 < 500 && huge.room.oki.length <= 1, 'とても 長い 配列でも すぐ おわる', { threw, ms:Date.now() - t0 });
  for (const v of [{}, 'x', 7, null, [], [null]]){ const s = clone(st); s.room.oki = v; ensureState(s); if ('oki' in s.room) bad.push(['shape', v]); }
  ok(!bad.length, 'おきものが ない・へんな 形は oki を けす（前と 同じ 形）', bad);
  const twice = clone(st); ensureState(twice); const tj = JSON.stringify(twice); ensureState(twice);
  ok(JSON.stringify(twice) === tj, 'ensureState を 2回 とおしても かわらない');
  /* 家具の 置き方が ない（こわれた）セーブ ＋ おきもの → 家具は はじめの 置き方で セーブに 書く */
  const noPlace = clone(st); delete noPlace.room.place; ensureState(noPlace);
  ok(noPlace.room.place && JSON.stringify(noPlace.room.place) === JSON.stringify(furnDefault(roomOf(noPlace))) && noPlace.room.oki.length === 8, '置き方が ない セーブでも おきものが あれば 家具の 置き方を 書く', noPlace.room);
  /* 引っこしコード：おきものを 運ぶ。Lv を 下げた コードでは はんいの 外の ものだけ はずれる */
  let moved = g.readMoveCode(code(st)).st;
  ok(moved && JSON.stringify(moved.room.oki) === JSON.stringify(st.room.oki), '引っこしコードで おきものを 運ぶ', moved && moved.room.oki);
  const low = clone(st); low.stats.love = 0;
  moved = g.readMoveCode(code(low)).st;
  ok(moved && Rules.roomN(moved) === 5 && (moved.room.oki || []).every(x => x.at[0] <= 4.5 && x.at[1] <= 4.5), 'なかよしを 下げた コード：5×5 に 入らない おきものは はずれる', moved && moved.room);
  /* 1ぴきだけの 古い セーブ（oki なし）は かわらない */
  const old = child(loveFor(30)), oj = JSON.stringify(old); ensureState(old);
  ok(JSON.stringify(old) === oj && !('oki' in old.room) && !('place' in old.room), 'おきものを 出して いない セーブは 前と 同じ 形');
}

console.log('ごはん皿（2026-12-15 多頭飼い）：その子ごとに えらぶ・おうちの Lv で ひらく・はじめの 皿に もどすと けす・こわれた ものは けす・引っこしコードで 運ぶ');
{
  const { BOWLS, BOWL_BY_ID, bowlDef } = g;
  const loveFor = lv => { let l = 1, acc = 0; while (l < lv){ acc += 20 + (l - 1) * 5; l++; } return acc; };
  const clone = o => JSON.parse(JSON.stringify(o));
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  const kidPet = name => ({ name, species:'dog', breedId:'shiba', look:{ species:'dog', breedId:'shiba' }, colorName:'' });
  ok(BOWLS.length === 11 && new Set(BOWLS.map(b => b.id)).size === 11 && BOWLS.every((b, i) => !i || BOWLS[i - 1].lv <= b.lv) && BOWLS.every(b => /^#[0-9A-F]{6}$/.test(b.c) && /^#[0-9A-F]{6}$/.test(b.l)),
    'おさら 11しゅるい：id は ひとつずつ・Lv の じゅん・色は #RRGGBB', BOWLS.map(b => [b.id, b.lv]));
  ok(bowlDef(1) === 'mint' && bowlDef(2) === 'pink' && bowlDef(3) === 'lemon' && ['mint', 'pink', 'lemon'].every(id => BOWL_BY_ID[id].lv === 1), 'はじめの 皿：1ぴきめ ミント・2ひきめ ピンク・3びきめ レモン（Lv1）');
  let st = child(loveFor(8));
  const one = JSON.stringify(st); ensureState(st);
  ok(JSON.stringify(st) === one && !('bowls' in st.room) && Rules.bowlOf(st, 1) === 'mint', 'かえて いない セーブは 前と 同じ 形（room.bowls なし）');
  let r = act(st, 'room', { cat:'bowl', id:'fish' });
  ok(!r.ok && r.why === 'locked' && !('bowls' in st.room), 'Lv が たりない 皿は えらべない', r);
  r = act(st, 'room', { cat:'bowl', id:'sky' });
  ok(r.ok && JSON.stringify(st.room.bowls) === '{"1":"sky"}' && Rules.bowlOf(st, 1) === 'sky', 'Lv5 いじょうで みずいろの おさら', st.room);
  r = act(st, 'room', { cat:'bowl', id:'sky' });
  ok(!r.ok && r.why === 'same', '同じ 皿は なにも しない', r);
  r = act(st, 'room', { cat:'bowl', id:'mint' });
  ok(r.ok && !('bowls' in st.room) && Rules.bowlOf(st, 1) === 'mint', 'はじめの 皿に もどすと room.bowls ごと けす', st.room);
  const bad = [];
  for (const id of [null, 7, {}, [], 'nope', '__proto__', 'toString', { toString:1 }]){ let w; try { w = act(st, 'room', { cat:'bowl', id }).why; } catch(e){ w = 'throw'; } if (w !== 'locked') bad.push([id, w]); }
  ok(!bad.length && !('bowls' in st.room), 'へんな id は ことわる（例外に ならない）', bad);
  /* 2ひきめ・3びきめ：その子の 皿だけ かわる（Act.run の who） */
  st = child(loveFor(60));
  act(st, 'kid', { pet:kidPet('こむぎ') }); act(st, 'kid', { pet:kidPet('あずき') });
  ok(Rules.bowlOf(st, 2) === 'pink' && Rules.bowlOf(st, 3) === 'lemon', '2ひきめは ピンク・3びきめは レモン（はじめ）');
  r = act(st, 'room', { cat:'bowl', id:'star', who:2 });
  ok(r.ok && r.who === 2 && JSON.stringify(st.room.bowls) === '{"2":"star"}' && Rules.bowlOf(st, 1) === 'mint' && Rules.bowlOf(st, 3) === 'lemon', 'who 2：2ひきめの 皿だけ', st.room);
  r = act(st, 'room', { cat:'bowl', id:'pink', who:3 });
  ok(r.ok && st.room.bowls[3] === 'pink' && Rules.bowlOf(st, 3) === 'pink', '3びきめも ピンクに できる（ほかの 子と 同じ 皿でも よい）', st.room);
  r = act(st, 'room', { cat:'bowl', id:'gold', who:9 });
  ok(!r.ok && r.why === 'who', 'いない 子は ことわる', r);
  r = act(st, 'room', { cat:'bowl', id:'pink', who:2 });
  ok(r.ok && JSON.stringify(st.room.bowls) === '{"3":"pink"}', '2ひきめを はじめの ピンクに もどすと その子の ぶんだけ けす', st.room);
  /* ensureState：いない 子・知らない 皿・はじめの 皿・へんな 形は けす */
  const messy = clone(st); messy.room.bowls = { 1:'gold', 2:'pink', 3:'nope', 4:'star', __proto__x:'star', x:{} };
  ensureState(messy);
  ok(JSON.stringify(messy.room.bowls) === '{"1":"gold"}', 'こわれた 皿の 記録は けす（のこりは そのまま）', messy.room.bowls);
  for (const v of [{}, 'x', 7, null, [], ['gold'], { 2:'pink' }]){ const s = clone(st); s.room.bowls = v; ensureState(s); if ('bowls' in s.room) bad.push(['shape', v]); }
  ok(!bad.length, 'のこる ものが ない・へんな 形は room.bowls を けす', bad);
  const twice = clone(st); ensureState(twice); const tj = JSON.stringify(twice); ensureState(twice);
  ok(JSON.stringify(twice) === tj, 'ensureState を 2回 とおしても かわらない');
  /* 引っこしコード：皿も 運ぶ（子の 番号も そのまま） */
  st.room.bowls = { 1:'wood', 3:'pink' };
  const moved = g.readMoveCode(code(st)).st;
  ok(moved && JSON.stringify(moved.room.bowls) === '{"1":"wood","3":"pink"}', '引っこしコードで 皿を 運ぶ', moved && moved.room.bowls);
  const solo = clone(st); delete solo.kids;
  const m2 = g.readMoveCode(code(solo)).st;
  ok(m2 && JSON.stringify(m2.room.bowls) === '{"1":"wood"}', '1ぴきだけの コード：いない 子の 皿は はずれる', m2 && m2.room.bowls);
}

console.log('多頭飼い（2026-12-14）：2ひきめは Lv20・3びきめは Lv50・おせわは who で その子へ・なかよしLv は 1ぴきずつ・きせかえ／もようがえ／おへやは いちばん なかよしの 子の Lv・引っこしコードで 運ぶ');
{
  const { homeLv, kidSlots, KID_MAX, levelInfo, furnDefault } = g;
  const loveFor = lv => { let l = 1, acc = 0; while (l < lv){ acc += 20 + (l - 1) * 5; l++; } return acc; };
  const kidPet = (name, sp = 'dog', breedId = 'shiba') => ({ name, species:sp, breedId, look:{ species:sp, breedId }, colorName:'' });
  const clone = o => JSON.parse(JSON.stringify(o));
  const code = s => { const b = Buffer.from(JSON.stringify(s)).toString('base64'); return 'UCHINOKO2:' + b.length + ':' + b; };
  /* 1ぴきだけの セーブは かわらない */
  let st = child(loveFor(19));
  const one = JSON.stringify(st);
  ensureState(st);
  ok(!('kids' in st) && JSON.stringify(st) === one, '1ぴきだけの セーブは kids を 持たない・ensureState で かわらない');
  const e0 = ensureState(Object.assign(clone(st), { kids:[] }));
  const e1 = ensureState(Object.assign(clone(st), { kids:'x' }));
  ok(!('kids' in e0) && !('kids' in e1), 'から・おかしな kids は けす');
  ok(kidSlots(1) === 1 && kidSlots(19) === 1 && kidSlots(20) === 2 && kidSlots(49) === 2 && kidSlots(50) === 3 && kidSlots(100) === 3 && KID_MAX === 3, 'むかえられる 数：Lv20 で 2ひき・Lv50 で 3びき（さいだい 3）');
  /* Lv19 では むかえられない */
  let r = Rules.act(st, 'kid', { pet:kidPet('こむぎ') }, {});
  ok(!r.ok && r.why === 'locked' && !('kids' in st), 'Lv19：2ひきめは まだ', r);
  /* Lv20 に なった とき 1回だけ 知らせる（firsts.k2） */
  st.stats.love = loveFor(20) - 1; st.stats.full = 50;
  r = act(st, 'feed');
  ok(r.ok && r.ev.some(e => e.k === 'lv' && e.lv === 20) && r.ev.some(e => e.k === 'kidOpen' && e.n === 2) && st.firsts.k2 === true, 'Lv20 に なると「2ひきめを むかえられる」を 知らせる', r.ev);
  const evOpen = []; Rules.open(st, 0, evOpen);
  ok(!evOpen.some(e => e.k === 'kidOpen'), '2回めは 知らせない', evOpen);
  /* 前から Lv20 いじょうの 子（はじめて この 版を ひらいた）は、ひらいた ときに 1回 */
  const old = child(loveFor(55)); const evo = []; Rules.open(old, 0, evo);
  ok(evo.filter(e => e.k === 'kidOpen').map(e => e.n).join() === '2,3' && old.firsts.k2 && old.firsts.k3, 'Lv55 の 子：ひらいた ときに 2ひきめ・3びきめを 知らせる（1回だけ）', evo);
  const evo2 = []; Rules.open(old, 0, evo2);
  ok(!evo2.some(e => e.k === 'kidOpen'), 'つぎに ひらいても 知らせない', evo2);
  /* むかえる */
  const album0 = st.album.length, rootPet = JSON.stringify(st.pet), rootStats = JSON.stringify(st.stats);
  r = Rules.act(st, 'kid', { pet:kidPet('こむぎ'), who:5 }, {});
  ok(r.ok && r.no === 2 && st.kids.length === 1 && st.kids[0].no === 2 && st.kids[0].pet.name === 'こむぎ' && st.kids[0].stats.love === 0 && st.kids[0].stats.full === 72 && st.kids[0].since === T,
    '2ひきめを むかえる（番号 2・なかよし 0・おなか 72）', { r, kids:st.kids });
  ok(st.album.length === album0 + 1 && st.album[0].ti === 'こむぎが うちのこになった日' && r.ev.some(e => e.k === 'kid' && e.no === 2), 'アルバムに「うちのこになった日」', st.album[0]);
  ok(JSON.stringify(st.pet) === rootPet && JSON.parse(rootStats).love === st.stats.love, '1ぴきめは そのまま');
  r = Rules.act(st, 'kid', { pet:kidPet('あずき') }, {});
  ok(!r.ok && r.why === 'locked' && st.kids.length === 1, 'Lv50 まえは 3びきめは まだ', r);
  /* おせわは who で その子へ */
  const l1 = st.stats.love, f1 = st.stats.full;
  st.kids[0].stats.full = 30;
  r = act(st, 'feed', { who:2 });
  ok(r.ok && st.kids[0].stats.full === 75 && st.kids[0].counts.meals === 1 && st.kids[0].stats.love === 3 + (r.ev.some(e => e.k === 'req') ? 4 : 0) && st.stats.love === l1 && r.who === 2, 'ごはん（who 2）：2ひきめの おなか・なかよし・回数だけ（おねがいが かなえば その なかよしも その子に）', { kid:st.kids[0], r });
  ok(!r.ev.length || r.ev.every(e => e.who === 2), 'できごとには その子の 番号', r.ev);
  ok(st.stats.full <= f1 && st.last === T && st.kids[0].last === T, '2ひき いじょう いる ときは おせわの たびに みんなの おなかを いままで へらす（last が いま）');
  r = act(st, 'feed', { who:9 });
  ok(!r.ok && r.why === 'who', 'いない 番号は ことわる', r);
  r = act(st, 'feed', { who:{ toString:1 } });
  ok(r.ok !== undefined && st.kids[0].counts.meals === 1, 'おかしな who は 1ぴきめ（例外に ならない）', r);
  /* おやつは その子の Lv（1ぴきめが Lv20 でも 2ひきめは Lv1） */
  st.kids[0].stats.full = 30; st.kids[0].recentTreats = [];
  r = act(st, 'treat', { id:'pumpkin', who:2 });
  ok(!r.ok && r.why === 'locked', 'おやつ「かぼちゃ」（Lv10）は 2ひきめには まだ', r);
  r = act(st, 'treat', { id:'jerky', who:2 });
  ok(r.ok && st.kids[0].recentTreats.length === 1 && st.recentTreats.length === 0 && st.kids[0].counts.treats === 1, 'おやつの 時刻・回数も その子ごと', st.kids[0]);
  /* きせかえは おうちで いちばん なかよしの 子の Lv（2ひきめ Lv1 でも Lv17 の マフラー） */
  r = act(st, 'dress', { slot:'neck', id:'scarf_tri', who:2 });
  ok(r.ok && st.kids[0].pet.wear.neck === 'scarf_tri' && st.pet.wear.neck === null, 'きせかえ：2ひきめ（Lv1）も Lv17 の マフラーを つけられる・その子だけ', { r, w:st.kids[0].pet.wear, root:st.pet.wear });
  ok(homeLv(st) === 20 && Rules.roomN(st) === 8, 'おへやの ひろさは いちばん なかよしの 子の Lv（Lv20 の 7×7）と 子の 数（2ひきで +1）', { lv:homeLv(st), n:Rules.roomN(st) });
  /* げいは その子ごと */
  r = act(st, 'trick', { id:'paw', who:2 });
  ok(!r.ok && r.why === 'locked', 'げい「お手」（Lv3）は 2ひきめには まだ', r);
  st.kids[0].stats.full = 50;
  r = act(st, 'trick', { id:'sit', who:2 });
  ok(r.ok && st.kids[0].tricks.sit && st.kids[0].tricks.sit.p >= 0 && st.tricks.sit.p === 3, 'げいの れんしゅうは その子の 記録', { kid:st.kids[0].tricks, root:st.tricks });
  /* おねがいは おうちで 1つ：2ひきめの おせわで かなう・なかよしは その子に */
  nextDay();
  Rules.open(st, 0, []);
  st.daily.list = [{ type:'meal', n:1, got:0, done:false }, { type:'play', n:1, got:0, done:false }, { type:'pet', n:99, got:0, done:false }];
  st.kids[0].stats.full = 30;
  const kl = st.kids[0].stats.love, rl = st.stats.love;
  r = act(st, 'feed', { who:2 });
  ok(r.ok && st.daily.list[0].done && r.ev.some(e => e.k === 'req' && e.who === 2) && st.kids[0].stats.love === kl + 3 + 4 && st.stats.love === rl, 'おねがいは だれの おせわでも かなう（なかよしは おせわした 子に）', { kid:st.kids[0].stats, ev:r.ev });
  /* パズル・ランの ほうびは その子に。回数は おうちで 1つ */
  const pz = clone(st.puzzle || {});
  r = act(st, 'pet', { n:3, who:2 }, {});
  ok(r.ok && st.kids[0].counts.pets === 1 && st.counts.pets === clone(JSON.parse(one)).counts.pets, 'なでる：回数は その子ごと', { kid:st.kids[0].counts, root:st.counts });
  /* 見かたの しるし（_root・_kid）は セーブに 入らない */
  ok(!/_root|_kid/.test(JSON.stringify(st)) && !Object.keys(st).some(k => k.startsWith('_')), '見かたの しるしは セーブに のこらない');
  /* Lv50 で 3びきめ。4ひきめは ない */
  st.stats.love = loveFor(50);
  ensureState(st);
  const e50 = []; Rules.open(st, 0, e50);
  ok(e50.some(e => e.k === 'kidOpen' && e.n === 3) && st.firsts.k3, 'Lv50：3びきめを 知らせる', e50);
  r = Rules.act(st, 'kid', { pet:kidPet('あずき', 'cat', 'american_sh') }, {});
  ok(r.ok && r.no === 3 && st.kids.length === 2 && st.kids[1].pet.species === 'cat', '3びきめ（ねこ）を むかえる', r);
  r = Rules.act(st, 'kid', { pet:kidPet('きなこ') }, {});
  ok(!r.ok && r.why === 'locked' && st.kids.length === 2, '4ひきめは いない', r);
  st.kids[1].stats.full = 40;
  r = act(st, 'treat', { id:'kibble', who:3 });
  ok(r.ok && st.kids[1].counts.treats === 1, 'ねこには ねこの おやつ', r);
  r = act(st, 'treat', { id:'bolo', who:3 });
  ok(!r.ok && r.why === 'locked', 'ねこに いぬの おやつは あげられない', r);
  /* ひらいた とき：2ひきめ・3びきめの「うちに きて ◯日」（アルバムの 見出しに 名前） */
  T += 7 * D;
  const e7 = []; Rules.open(st, 0, e7);
  ok(e7.some(e => e.k === 'days' && e.n === 7 && e.who === 2) && st.kids[0].milestones.days7 && st.album.some(a => a.ti === 'こむぎが うちにきて7日'), '2ひきめ：うちに きて 7日（その子の 番号・名前）', e7);
  ok(st.kids.every(k => k.last === T) && st.last === T, 'ひらいた ときは みんなの おなかを へらす');
  /* おみやげ：くじで みつけた 子に なかよし */
  T += 13 * H;
  const before = petsLove(st);
  function petsLove(s){ return [s.stats.love].concat(s.kids.map(k => k.stats.love)); }
  const es = []; st.souv.day = null; Rules.open(st, 13 * H, es);
  const sv = es.find(e => e.k === 'souv'), after = petsLove(st);
  const gotIdx = after.findIndex((l, i) => l !== before[i]);
  ok(sv && sv.bonus === 4 && gotIdx >= 0 && after.filter((l, i) => l !== before[i]).length === 1 && (gotIdx === 0 ? sv.who == null : sv.who === gotIdx + 1), 'おみやげの なかよしは みつけてきた 子に（その子の 番号）', { sv, before, after });
  /* ensureState：おかしな 子は けす・同じ 番号は 1つ・さいだい 2つ（いちばん上と あわせて 3びき） */
  const messy = clone(st);
  messy.kids = [messy.kids[0], { no:2, pet:{ name:'にせ' } }, { no:'7', pet:kidPet('もじ') }, { no:{ toString:1 }, pet:kidPet('x') }, { no:1, pet:kidPet('y') }, null, 'x', { no:8 }, { no:9, pet:kidPet('おおい') }];
  let threw = null; try { ensureState(messy); } catch(e){ threw = String(e); }
  ok(!threw && messy.kids.length === 2 && messy.kids[0].pet.name === 'こむぎ' && messy.kids[1].no === 7, 'おかしな 子・同じ 番号・1番は けす／文字の 番号は 数に／2つまで', { threw, kids:messy.kids && messy.kids.map(k => [k.no, k.pet.name]) });
  const bad = clone(st); bad.kids[0].stats = { full:{ toString:1 }, mood:'x', love:-5 }; bad.kids[0].pet.species = 'fish'; bad.kids[0].pet.wear = { neck:'constructor' };
  threw = null; try { ensureState(bad); } catch(e){ threw = String(e); }
  ok(!threw && bad.kids[0].stats.full === 70 && bad.kids[0].stats.love === 0 && bad.kids[0].pet.species === 'dog' && bad.kids[0].pet.wear.neck === null, 'こわれた 2ひきめも そろえる（例外に ならない）', { threw, k:bad.kids[0] });
  const twice = clone(st); ensureState(twice); const tj = JSON.stringify(twice); ensureState(twice);
  ok(JSON.stringify(twice) === tj, 'ensureState を 2回 とおしても かわらない');
  /* 家具の 置き方は いちばん なかよしの 子の Lv で 見る（1ぴきめの Lv が ひくくても 消えない） */
  const pl = clone(st); pl.room.place = furnDefault(9); pl.stats.love = 0; pl.kids[0].stats.love = loveFor(40);
  ensureState(pl);
  ok(pl.room.place && Rules.roomN(pl) === 9 && pl.room.place.lamp[0] === 8.5, '1ぴきめの Lv が ひくくても、2ひきめが Lv40 なら 9×9（3びき）の 置き方は のこる', pl.room);
  /* 引っこしコードで 運ぶ（写真の控えも。おやつの 時刻は 運ばない） */
  const withPhoto = clone(st); withPhoto.kids[0].pet.photo = 'data:image/jpeg;base64,AAAA'; withPhoto.kids[1].pet.photo = 'data:image/jpeg;base64,' + 'A'.repeat(400010);
  withPhoto.kids[0].tricks.fly = { p:1, ok:true }; withPhoto.kids[0].milestones['bad key!'] = true;
  const moved = g.readMoveCode(code(withPhoto)).st;
  ok(moved && moved.kids.length === 2 && moved.kids[0].pet.name === 'こむぎ' && moved.kids[0].stats.love === st.kids[0].stats.love && moved.kids[0].pet.wear.neck === 'scarf_tri' && moved.kids[1].pet.species === 'cat',
    '引っこしコードで 2ひきめ・3びきめを 運ぶ', moved && moved.kids);
  ok(moved.kids[0].pet.photo === 'data:image/jpeg;base64,AAAA' && moved.kids[1].pet.photo === null && moved.kids[0].recentTreats.length === 0 && moved.kids[0].last === T && !moved.kids[0].tricks.fly && !('bad key!' in moved.kids[0].milestones) && moved.kids[0].tricks.sit,
    '写真の控えは 400k まで・おやつの 時刻は 運ばない・知らない げい／しるしは 運ばない', moved.kids[0]);
  ok(moved.firsts.k2 && moved.firsts.k3, 'むかえられると 知らせた しるしも 運ぶ', moved.firsts);
  const single = g.readMoveCode(code(child(loveFor(19)))).st;
  ok(single && !('kids' in single) && !('k2' in single.firsts), '1ぴきだけの コードは 前と 同じ 形', single && single.firsts);
}

console.log('ホーム画面版：おたすけは1日おき（src/build.sh の HOME_RESCUE_EVERY で RESCUE_EVERY を置きかえる）');
{
  const fs = await import('node:fs');
  const every = Number((fs.readFileSync(path.join(here, '..', 'src', 'build.sh'), 'utf8').match(/^HOME_RESCUE_EVERY=(\d+)$/m) || [])[1]);
  const src = fs.readFileSync(path.join(here, '..', 'supabase', 'functions', 'api', 'game.js'), 'utf8');
  /* build.sh と同じく、RESCUE_EVERY を置きかえて、ホーム画面版だけの js_home.js（HomeRescue）を足す */
  const homeJs = fs.readFileSync(path.join(here, '..', 'src', 'js_home.js'), 'utf8');
  const homeSrc = src.replace(/^const RESCUE_EVERY = 7;$/m, `const RESCUE_EVERY = ${every};`).replace(/^export \{ /m, homeJs + '\nexport { HomeRescue, ');
  ok(every === 2 && /^const RESCUE_EVERY = 2;$/m.test(homeSrc), 'ホーム画面版は2日に1回（ほかの版とサーバーは7日に1回）', every);
  const h = await import('data:text/javascript;base64,' + Buffer.from(homeSrc).toString('base64'));
  ({ Rules, Clock, ensureState, newState } = h);
  Clock.now = () => T;
  Clock.rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  T = Date.UTC(2026, 10, 2, 3, 0);
  st = child(); completeAll(st); nextDay(); completeAll(st);
  for (let i = 0; i < 3; i++){
    nextDay(2);   /* 前のおたすけの つぎの日は おやすみ */
    ev = []; Rules.open(st, 0, ev);
    const pinch = !!st.daily.rescue && ev.some(e => e.k === 'pinch') && !ev.some(e => e.k === 'broke');
    completeAll(st, true);
    ok(pinch && st.streak.n === 3 + i && st.rescued.includes(jst(T - D)), `${i + 1}回め：1日おやすみ → つぎの日の おたすけで つながる（れんぞく${3 + i}）`, { pinch, streak:st.streak, rescued:st.rescued });
  }
  ok(Rules.nextRescueDay(st) === jst(T + 2 * D), 'つぎに使えるのは あさって', { next:Rules.nextRescueDay(st), today:jst(T) });

  console.log('ホーム画面版：前のルール（7日に1回）で れんぞくが1にもどった日に、おたすけを出しなおす（HomeRescue）');
  const n0 = st.streak.n;               /* いま れんぞく5（おととい まで） */
  nextDay(); completeAll(st);           /* れんぞく6 */
  nextDay(2);                           /* きのう おやすみ。前のおたすけから3日 */
  /* 前の版で ひらいて3つを かなえた あとの形：おたすけは出ず、れんぞくは1、とぎれたお知らせは出した */
  st.daily = Rules.genDaily(st, jst(T));
  st.daily.list.forEach(r => { r.got = r.n; r.done = true; });
  st.daily.all = true; st.daily.rescueNoticed = true;
  st.stamps.push(jst(T)); st.streak.n = 1; st.streak.last = jst(T);
  ev = []; Rules.open(st, 0, ev);
  ok(st.streak.saved && st.streak.saved.n === n0 + 1 && st.daily.rescue && ev.some(e => e.k === 'pinch' && e.n === n0 + 1) && Rules.reqLeft(st) === 1,
     `ひらくと ピンチのお知らせと おたすけ（れんぞく${n0 + 1}日の記録を まつ）`, { streak:st.streak, ev });
  ev = []; Rules.open(st, 0, ev);
  ok(!ev.some(e => e.k === 'pinch') && st.streak.saved.n === n0 + 1, 'もう一度 ひらいても かわらない', { streak:st.streak, ev });
  ev = completeAll(st, true);
  ok(st.streak.n === n0 + 2 && !st.streak.saved && st.rescued.includes(jst(T - D)) && ev.some(e => e.k === 'rescue' && e.bridged), `おたすけを かなえると れんぞく${n0 + 2}日に つながる`, { streak:st.streak });
  ok(!h.HomeRescue.fix(st), 'つないだあとは 当てはまらない');
  /* 2日 おやすみしたときは 出さない */
  nextDay(3);
  st.daily = Rules.genDaily(st, jst(T));
  st.daily.list.forEach(r => { r.got = r.n; r.done = true; });
  st.daily.all = true; st.stamps.push(jst(T)); st.streak.n = 1; st.streak.last = jst(T);
  ok(!h.HomeRescue.fix(st) && !st.streak.saved, '2日 おやすみしたときは 出さない', st.streak);
}

console.log(fails ? `\n${fails} FAILED` : '\nall passed');
process.exit(fails ? 1 : 0);
