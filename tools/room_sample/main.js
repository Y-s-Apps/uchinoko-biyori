{
/* ななめの おへや（箱庭ふう）の 見本 6（2026-12-03 に 作りなおし：へや ぜんたい・ズーム・小さめの うちのこ・Lv で ひろがる）。
   ゆかは N×N マス。場所は マスの 数 (u,v)（u は 右の かべに そって 手前へ、v は 左の かべに そって 手前へ。奥の かどが 0,0）。
   .cam＝ゆかの ひし形の わく（はば D＝N×cw・高さ D/2）。中の ものは % で おく：左 50+50(u−v)/N %、上 100(u+v)/(2N) %。
   ズームは cw（1マスの はば px）を かえて わくの 大きさと 場所を かえる（拡大の transform は つかわない＝ぼやけない） */
const $ = (s, r = document) => r.querySelector(s);
const WALL = 205, SLAB = 14, PET = 1.35;      /* かべの 高さ・ゆかの あつみ（1マス＝100 の 単位）、うちのこの わくの はば（マス） */
const LOOK = { species:'dog', breedId:'pomeranian', ear:'small', coat:'fluffy', muzzle:'short', tail:'plume', face:'lower', colors:{ main:'#F3DDB3', face:'#FBF1DD', chest:'#FBF1DD' } };
const WEAR = { neck:'scarf_tri' };
const st = { tod:'day', wall:'mint_dots', floor:'wood_light', n:5, edit:false, sel:null, z:0 };
const stage = $('#stage'), cam = $('#cam');
const byId = (k, id) => DECOR[k].find(d => d.id === id);
const N = () => st.n;
const P = (u, v) => [N() * 50 + 50 * (u - v), 25 * (u + v)];
const pos = (u, v) => [50 + 50 * (u - v) / N(), 100 * (u + v) / (2 * N())];

function wallPat(id, w){
  const p = w.pat, c = w.pc;
  if (p === 'stripe') return `<pattern id="${id}" width=".5" height="1" patternUnits="userSpaceOnUse"><rect x=".15" width=".2" height="1" fill="${c}"/></pattern>`;
  if (p === 'check') return `<pattern id="${id}" width="1" height="1" patternUnits="userSpaceOnUse"><rect width=".5" height="1" fill="${c}"/><rect width="1" height=".5" fill="${c}"/></pattern>`;
  if (p === 'wood') return `<pattern id="${id}" width=".7" height="1" patternUnits="userSpaceOnUse"><rect width=".035" height="1" fill="${c}"/></pattern>`;
  if (p === 'star') return `<pattern id="${id}" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx=".25" cy=".25" r=".045" fill="${c}"/><circle cx=".75" cy=".7" r=".03" fill="${c}"/></pattern>`;
  if (p === 'heart') return `<pattern id="${id}" width=".8" height=".8" patternUnits="userSpaceOnUse"><path d="M.4 .26C.25 .36 .21 .45 .28 .5c.05 .035 .1 0 .12-.04 .02 .04 .07 .075 .12 .04 .07-.05 .03-.14-.12-.24z" fill="${c}"/></pattern>`;
  return `<pattern id="${id}" width=".5" height=".5" patternUnits="userSpaceOnUse"><circle cx=".25" cy=".25" r=".06" fill="${c}"/></pattern>`;
}
function floorPat(f){
  const l = 'rgba(120,80,40,.16)';
  if (f.pat === 'tile') return `<pattern id="pf" width="1" height="1" patternUnits="userSpaceOnUse"><rect width=".5" height=".5" fill="${f.c2}"/><rect x=".5" y=".5" width=".5" height=".5" fill="${f.c2}"/></pattern>`;
  if (f.pat === 'tatami') return `<pattern id="pf" width="2" height="1" patternUnits="userSpaceOnUse"><path d="M0 0H2M0 1H2M0 0V1" stroke="rgba(90,110,50,.4)" stroke-width=".045" fill="none"/><path d="M0 .25H2M0 .5H2M0 .75H2" stroke="rgba(90,110,50,.12)" stroke-width=".02"/></pattern>`;
  if (f.pat === 'plain') return `<pattern id="pf" width=".5" height=".5" patternUnits="userSpaceOnUse"><circle cx=".25" cy=".25" r=".025" fill="rgba(255,255,255,.4)"/></pattern>`;
  return `<pattern id="pf" width="3" height="1" patternUnits="userSpaceOnUse"><path d="M0 0H3M0 .5H3" stroke="${l}" stroke-width=".035"/><path d="M1 0V.5M2.5 .5V1" stroke="${l}" stroke-width=".035"/></pattern>`;
}
/* へやの 絵（SVG）。viewBox は ゆかの ひし形の わく（0,0〜100N,50N）＝.cam と ぴったり 同じ。かべは 上へ はみだして かく（overflow:visible） */
function bg(){
  const n = N(), w = byId('wall', st.wall), f = byId('floor', st.floor), cx = n * 50, lx = 0, ly = n * 25, rx = n * 100, by = n * 50, K = 61.2;
  const sky = { day:['#A9D8F2','#DDF1FA'], evening:['#F3906A','#F9D29C'], night:['#141A3A','#323A74'] }[st.tod];
  const WL = `matrix(-50 25 0 ${-K} ${cx} 0)`, WR = `matrix(50 25 0 ${-K} ${cx} 0)`, FL = `matrix(50 25 -50 25 ${cx} 0)`;
  const lw = `${cx},0 ${lx},${ly} ${lx},${ly - WALL} ${cx},${-WALL}`, rw = `${cx},0 ${rx},${ly} ${rx},${ly - WALL} ${cx},${-WALL}`, fl = `${cx},0 ${rx},${ly} ${cx},${by} ${lx},${ly}`;
  let cells = '';
  for (let i = 1; i < n; i++){ const [a, b] = P(i, 0), [c, d] = P(i, n), [e, g] = P(0, i), [h, k] = P(n, i); cells += `M${a} ${b}L${c} ${d}M${e} ${g}L${h} ${k}`; }
  return `<svg class="bg" viewBox="0 0 ${n * 100} ${n * 50}" style="left:0;top:0;width:100%;height:100%" aria-hidden="true">
  <defs>${wallPat('pwl', w).replace('<pattern ', `<pattern patternTransform="${WL}" `)}${wallPat('pwr', w).replace('<pattern ', `<pattern patternTransform="${WR}" `)}${floorPat(f).replace('<pattern ', `<pattern patternTransform="${FL}" `)}
  <linearGradient id="sky" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient></defs>
  <polygon points="${lx + 6},${ly + SLAB + 10} ${cx},${by + SLAB + 13} ${rx - 6},${ly + SLAB + 10} ${cx},${ly + 30}" fill="rgba(58,40,60,.10)"/>
  <polygon points="${lx},${ly} ${cx},${by} ${rx},${ly} ${rx},${ly + SLAB} ${cx},${by + SLAB} ${lx},${ly + SLAB}" fill="#B9A58E"/>
  <polygon points="${cx},${by} ${rx},${ly} ${rx},${ly + SLAB} ${cx},${by + SLAB}" fill="rgba(58,40,60,.14)"/>
  <polygon points="${lw}" fill="${w.base}"/><polygon points="${lw}" fill="url(#pwl)"/><polygon points="${lw}" fill="rgba(40,30,60,.07)"/>
  <polygon points="${rw}" fill="${w.base}"/><polygon points="${rw}" fill="url(#pwr)"/>
  <polygon points="${fl}" fill="${f.c1}"/><polygon points="${fl}" fill="url(#pf)"/>
  <path d="M${lx} ${ly - 5}L${cx} -5L${rx} ${ly - 5}" stroke="#FFFFFF" stroke-width="10" fill="none" opacity=".92"/>
  <path d="M${cx} 0V${-WALL}" stroke="rgba(40,30,60,.14)" stroke-width="2"/>
  <path d="M${lx - 4} ${ly - WALL - 2}L${cx} ${-WALL - 4}L${rx + 4} ${ly - WALL - 2}" stroke="#FFFFFF" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  <path d="M${lx - 4} ${ly - WALL}V${ly + SLAB - 2}M${rx + 4} ${ly - WALL}V${ly + SLAB - 2}" stroke="#F3EDE4" stroke-width="9" stroke-linecap="round"/>
  <g transform="${WL}"><rect x="1.2" y="1.05" width="2" height="1.75" rx=".12" fill="#FFFFFF"/><rect x="1.34" y="1.2" width="1.72" height="1.45" rx=".05" fill="url(#sky)"/>
    ${st.tod === 'night' ? '<circle cx="2.6" cy="2.25" r=".16" fill="#F6F0C8"/><circle cx="1.7" cy="2.3" r=".03" fill="#fff"/><circle cx="2.05" cy="1.8" r=".03" fill="#fff"/>' : '<ellipse cx="1.9" cy="2.2" rx=".34" ry=".13" fill="#fff" opacity=".85"/><ellipse cx="2.55" cy="1.7" rx=".24" ry=".1" fill="#fff" opacity=".7"/>'}
    <rect x="2.16" y="1.2" width=".08" height="1.45" fill="#FFFFFF"/><rect x="1.34" y="1.88" width="1.72" height=".08" fill="#FFFFFF"/><rect x="1.1" y=".93" width="2.2" height=".16" rx=".06" fill="#F3EDE4"/></g>
  <g transform="${WR}"><circle cx="1.45" cy="2.35" r=".4" fill="#FFFFFF" stroke="#F2B8C6" stroke-width=".09"/><path d="M1.45 2.35V2.6M1.45 2.35H1.62" stroke="#3A3147" stroke-width=".06" stroke-linecap="round"/>
    <rect x="2.75" y="1.55" width=".95" height=".95" rx=".08" fill="#FFFFFF" stroke="#EADFD3" stroke-width=".04"/><rect x="2.87" y="1.67" width=".71" height=".71" fill="#FBEBC0"/><circle cx="3.22" cy="2.08" r=".17" fill="#F3DDB3"/><ellipse cx="3.22" cy="1.8" rx=".25" ry=".14" fill="#F3DDB3"/></g>
  <path class="cells" d="${cells}" stroke="rgba(255,255,255,.8)" stroke-width="1.6" fill="none"/></svg>`;
}
const RUG = byId('rug', 'blue'), BED = byId('bed', 'pink');
/* w＝はば（マス）、dy＝足もとを 下へ ずらす（マス） */
const ART = {
  rug:{ w:2.6, flat:true, svg:`<svg viewBox="0 0 200 100"><ellipse cx="100" cy="50" rx="98" ry="48" fill="${RUG.rings[0]}"/><ellipse cx="100" cy="50" rx="76" ry="37" fill="${RUG.rings[1]}"/><ellipse cx="100" cy="50" rx="54" ry="26" fill="${RUG.rings[2]}"/></svg>` },
  bed:{ w:1.3, dy:.2, svg:`<svg viewBox="0 0 200 110"><ellipse cx="100" cy="66" rx="96" ry="42" fill="rgba(58,40,60,.14)"/><ellipse cx="100" cy="56" rx="95" ry="42" fill="${BED.c}" stroke="${BED.l}" stroke-width="4"/><ellipse cx="100" cy="50" rx="68" ry="26" fill="${BED.i}"/></svg>` },
  bowl:{ w:.62, dy:.1, svg:`<svg viewBox="0 0 100 60"><ellipse cx="50" cy="52" rx="42" ry="7" fill="rgba(58,40,60,.16)"/><path d="M8 22h84l-9 26a8 8 0 0 1-8 6H25a8 8 0 0 1-8-6z" fill="#6FC3AE" stroke="#3C8C7A" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="22" rx="44" ry="11" fill="#A6E0D2" stroke="#3C8C7A" stroke-width="3"/><ellipse cx="50" cy="23" rx="32" ry="6.5" fill="#C98A48"/></svg>` },
  plant:{ w:.52, dy:.06, svg:`<svg viewBox="0 0 60 100"><ellipse cx="30" cy="96" rx="22" ry="5" fill="rgba(58,40,60,.16)"/><path d="M30 62C18 52 8 40 10 24c10 6 16 18 20 38zM30 62c4-22 12-38 24-44 2 18-8 34-24 44zM30 62c-2-20 0-36 4-50 8 14 6 32-4 50z" fill="#7CC28F" stroke="#3F8A57" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 60h32l-4 34a5 5 0 0 1-5 4H23a5 5 0 0 1-5-4z" fill="#F1A889" stroke="#B46B50" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 60h36" stroke="#B46B50" stroke-width="5" stroke-linecap="round"/></svg>` },
  lamp:{ w:.42, dy:.05, svg:`<svg viewBox="0 0 50 120"><ellipse cx="25" cy="115" rx="16" ry="4" fill="rgba(58,40,60,.16)"/><circle class="glow" cx="25" cy="30" r="34" fill="#FFE2A0" opacity=".55"/><path d="M25 40v72M14 113h22" stroke="#8C7A86" stroke-width="4" stroke-linecap="round"/><path d="M12 40L18 14h14l6 26z" fill="#FFF3D6" stroke="#C9A97A" stroke-width="2.4" stroke-linejoin="round"/></svg>` },
};
/* 家具の 場所（マス。奥の かどから 数える＝へやが ひろがっても そのまま） */
const items = { rug:{ u:2.5, v:2.5 }, bed:{ u:3.5, v:.5 }, bowl:{ u:.5, v:3.5 }, plant:{ u:.5, v:4.5 }, lamp:{ u:4.5, v:.5 } };
function place(id){
  const it = items[id], a = ART[id], [x, y] = pos(it.u, it.v + 0);
  let e = $('.it-' + id, cam);
  if (!e){ e = document.createElement('div'); e.className = 'it it-' + id + (a.flat ? ' flat' : ''); e.dataset.id = id; e.innerHTML = a.svg; cam.appendChild(e); }
  e.style.width = (a.w / N() * 100) + '%'; e.style.left = x + '%'; e.style.top = (y + (a.dy || 0) * 100 / N()) + '%';
  e.style.zIndex = a.flat ? 1 : String(10 + Math.round((it.u + it.v) * 10));
}
/* うちのこ */
const pet = { u:2.5, v:2.5, el:null, t:null };
function mountPet(){
  const e = pet.el = document.createElement('div'); e.className = 'pet';
  e.innerHTML = `<div class="sh"></div><div class="art"><div class="pet-turn"><div class="view-f">${renderPet(LOOK, { wear:WEAR })}</div><div class="view-s">${renderPetSide(LOOK, { wear:WEAR })}</div></div></div>`;
  cam.appendChild(e);
  e.addEventListener('click', () => { e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); });
}
function setPet(sec){
  const [x, y] = pos(pet.u, pet.v);
  pet.el.style.width = (PET / N() * 100) + '%';
  pet.el.style.setProperty('--pt', sec + 's'); pet.el.style.left = x + '%'; pet.el.style.top = y + '%'; pet.el.style.zIndex = String(11 + Math.round((pet.u + pet.v) * 10));
}
/* カメラ：z＝0 は へや ぜんたい、1 は ちかく（うちのこの わくが 画面の はばの 44%）。ちかくでは うちのこを おいかける */
function metrics(){
  const W = stage.clientWidth, H = stage.clientHeight, n = N();
  const fit = Math.min((W - 20) / n, (H - 24) / ((WALL + SLAB + 12) / 100 + n / 2)), close = Math.max(fit, .44 * W / PET);
  return { W, H, fit, close };
}
function camera(sec, ease){
  const { W, H, fit, close } = metrics(), n = N(), cw = fit + (close - fit) * st.z, D = n * cw;
  const top = -(WALL + 8) / 100 * cw, bottom = D / 2 + (SLAB + 6) / 100 * cw, rh = bottom - top;
  const px = D / 2 + cw / 2 * (pet.u - pet.v), py = cw / 4 * (pet.u + pet.v) - .35 * cw;
  const m = 10;
  let x = D + 2 * m <= W ? (W - D) / 2 : Math.min(m, Math.max(W - D - m, W / 2 - px));
  let y = rh + 2 * m <= H ? (H - rh) / 2 - top : Math.min(m - top, Math.max(H - bottom - m, H * .55 - py));
  cam.style.setProperty('--t', (sec || 0) + 's'); cam.style.setProperty('--e', ease || 'linear');
  cam.style.width = D + 'px'; cam.style.left = x + 'px'; cam.style.top = y + 'px';
  $('#zoom').setAttribute('aria-pressed', String(st.z > .5)); $('#zoom').setAttribute('aria-label', st.z > .5 ? 'ぜんたいを 見る' : 'ちかくで 見る');
}
function walk(){
  clearTimeout(pet.t);
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, n = N();
  const u = .7 + Math.random() * (n - 1.4), v = .7 + Math.random() * (n - 1.4);
  const [x0, y0] = P(pet.u, pet.v), [x1, y1] = P(u, v), d = Math.hypot(x1 - x0, (y1 - y0) * 1.6), sec = calm ? 0 : d / 95;
  pet.u = u; pet.v = v;
  if (!calm){ pet.el.classList.add('view-side', 'pose-walk'); pet.el.classList.toggle('dir-l', x1 < x0); }
  setPet(sec); camera(sec);
  pet.t = setTimeout(() => { pet.el.classList.remove('view-side', 'pose-walk'); pet.t = setTimeout(walk, 2500 + Math.random() * 3500); }, sec * 1000 + 50);
}
function draw(){
  const old = $('svg.bg', cam); if (old) old.remove();
  cam.insertAdjacentHTML('afterbegin', bg()); stage.dataset.tod = st.tod;
  for (const id in items) place(id);
  if (pet.el){ pet.u = Math.min(pet.u, N() - .7); pet.v = Math.min(pet.v, N() - .7); setPet(0); }
}
function opts(box, list, key, after){
  for (const [id, ja] of list){
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = ja; b.setAttribute('aria-pressed', String(st[key] === id));
    b.addEventListener('click', () => { st[key] = id; box.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); if (after) after(); });
    box.appendChild(b);
  }
}
opts($('#oSize'), [[5,'Lv1〜 5×5'],[6,'Lv12〜 6×6'],[7,'Lv30〜 7×7'],[8,'Lv55〜 8×8']], 'n', () => camera(.35, 'ease'));
opts($('#oTod'), [['day','ひる'],['evening','ゆうがた'],['night','よる']], 'tod');
opts($('#oWall'), DECOR.wall.map(w => [w.id, w.ja]), 'wall');
opts($('#oFloor'), DECOR.floor.map(f => [f.id, f.ja]), 'floor');
$('#bEdit').addEventListener('click', e => {
  st.edit = !st.edit; st.sel = null; e.currentTarget.setAttribute('aria-pressed', String(st.edit)); stage.classList.toggle('edit', st.edit);
  cam.querySelectorAll('.it.sel').forEach(x => x.classList.remove('sel'));
});
$('#zoom').addEventListener('click', e => { e.stopPropagation(); st.z = st.z > .5 ? 0 : 1; camera(.35, 'ease'); });
stage.addEventListener('click', e => {
  if (!st.edit) return;
  const it = e.target.closest('.it');
  if (it){ st.sel = it.dataset.id; cam.querySelectorAll('.it').forEach(x => x.classList.toggle('sel', x === it)); return; }
  if (!st.sel) return;
  const r = cam.getBoundingClientRect(), cw = r.width / N(), a = (e.clientX - r.left - r.width / 2) / (cw / 2), b = (e.clientY - r.top) / (cw / 4);
  const snap = t => Math.min(N() - 1, Math.max(0, Math.floor(t))) + .5;
  items[st.sel].u = snap((a + b) / 2); items[st.sel].v = snap((b - a) / 2); place(st.sel);
});
/* 2本の 指で ひろげる・つまむ（パソコンは Ctrl＋ホイール） */
const pts = new Map(); let pinch = null;
stage.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = { d:Math.hypot(a[0] - b[0], a[1] - b[1]), z:st.z }; } });
stage.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pinch && pts.size === 2){ const [a, b] = [...pts.values()], { fit, close } = metrics(), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const cw = (fit + (close - fit) * pinch.z) * d / Math.max(1, pinch.d); st.z = close > fit ? Math.min(1.25, Math.max(0, (cw - fit) / (close - fit))) : 0; camera(0); }
});
const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; };
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); st.z = Math.min(1.25, Math.max(0, st.z - e.deltaY * .01)); camera(0); }, { passive:false });
addEventListener('resize', () => camera(0));
draw(); mountPet(); setPet(0); camera(0); pet.t = setTimeout(walk, 1500);
}
