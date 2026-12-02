{
/* ななめの おへや（箱庭ふう）の 見本。ゆかの 上の 場所は (u,v)＝0〜1（u は 右の かべに そって 手前へ、v は 左の かべに そって 手前へ）。
   画面の 点は P(u,v) = (200 + 240(u−v), 152 + 120(u+v))（400×420 の わく）。奥ゆきは 画面の y の じゅん（z-index） */
const $ = (s, r = document) => r.querySelector(s);
const W = 400, H = 420, TX = 200, TY = 152, HW = 240, HH = 120, WALL = 170, N = 6;
const P = (u, v) => [TX + HW * (u - v), TY + HH * (u + v)];
const pct = (u, v) => { const [x, y] = P(u, v); return [x / W * 100, y / H * 100]; };
const LOOK = { species:'dog', breedId:'pomeranian', ear:'small', coat:'fluffy', muzzle:'short', tail:'plume', face:'lower', colors:{ main:'#F3DDB3', face:'#FBF1DD', chest:'#FBF1DD' } };
const WEAR = { neck:'scarf_tri' };
const st = { tod:'day', wall:'mint_dots', floor:'wood_light', edit:false, sel:null };
const stage = $('#stage');
const byId = (k, id) => DECOR[k].find(d => d.id === id);

function wallPat(id, w){
  const p = w.pat, c = w.pc;
  if (p === 'stripe') return `<pattern id="${id}" width="1" height="1" patternUnits="userSpaceOnUse"><rect x=".3" width=".4" height="1" fill="${c}"/></pattern>`;
  if (p === 'check') return `<pattern id="${id}" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="1" height="2" fill="${c}"/><rect width="2" height="1" fill="${c}"/></pattern>`;
  if (p === 'wood') return `<pattern id="${id}" width="1.4" height="1" patternUnits="userSpaceOnUse"><rect width=".06" height="1" fill="${c}"/></pattern>`;
  if (p === 'star') return `<pattern id="${id}" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".09" fill="${c}"/><circle cx="1.5" cy="1.4" r=".06" fill="${c}"/></pattern>`;
  if (p === 'heart') return `<pattern id="${id}" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><path d="M.8 .98C.5 .78 .42 .6 .56 .5c.1-.07.2 0 .24.08.04-.08.14-.15.24-.08.14.1.06.28-.24.48z" fill="${c}" transform="rotate(180 .8 .74)"/></pattern>`;
  return `<pattern id="${id}" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".12" fill="${c}"/></pattern>`;
}
function floorPat(f){
  const l = 'rgba(120,80,40,.16)';
  if (f.pat === 'tile') return `<pattern id="pf" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="${f.c2}"/><rect x="1" y="1" width="1" height="1" fill="${f.c2}"/></pattern>`;
  if (f.pat === 'tatami') return `<pattern id="pf" width="4" height="2" patternUnits="userSpaceOnUse"><path d="M0 0H4M0 2H4M0 0V2" stroke="rgba(90,110,50,.4)" stroke-width=".09" fill="none"/><path d="M0 .5H4M0 1H4M0 1.5H4" stroke="rgba(90,110,50,.12)" stroke-width=".04"/></pattern>`;
  if (f.pat === 'plain') return `<pattern id="pf" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".05" fill="rgba(255,255,255,.4)"/></pattern>`;
  return `<pattern id="pf" width="6" height="2" patternUnits="userSpaceOnUse"><path d="M0 0H6M0 1H6" stroke="${l}" stroke-width=".07"/><path d="M2 0V1M5 1V2" stroke="${l}" stroke-width=".07"/></pattern>`;
}
function bg(){
  const w = byId('wall', st.wall), f = byId('floor', st.floor);
  const sky = { day:['#A9D8F2','#DDF1FA'], evening:['#F3906A','#F9D29C'], night:['#141A3A','#323A74'] }[st.tod];
  const wu = WALL / 6, L = `matrix(${-HW / 8} ${HH / 8} 0 ${-wu} ${TX} ${TY})`, R = `matrix(${HW / 8} ${HH / 8} 0 ${-wu} ${TX} ${TY})`;
  const FL = `matrix(${HW / 12} ${HH / 12} ${-HW / 12} ${HH / 12} ${TX} ${TY})`;
  const WL = `matrix(${-HW} ${HH} 0 ${-WALL} ${TX} ${TY})`, WR = `matrix(${HW} ${HH} 0 ${-WALL} ${TX} ${TY})`;
  const [lx, ly] = P(0, 1), [rx, ry] = P(1, 0), [bx, by] = P(1, 1);
  let cells = '';
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++){
    const q = [P(i / N, j / N), P((i + 1) / N, j / N), P((i + 1) / N, (j + 1) / N), P(i / N, (j + 1) / N)].map(p => p.join(',')).join(' ');
    cells += `<polygon points="${q}" data-u="${(i + .5) / N}" data-v="${(j + .5) / N}" fill="rgba(255,255,255,.01)" stroke="rgba(255,255,255,.75)" stroke-width="1.5"/>`;
  }
  return `<svg class="bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>${wallPat('pwl', w).replace('<pattern ', `<pattern patternTransform="${L}" `)}${wallPat('pwr', w).replace('<pattern ', `<pattern patternTransform="${R}" `)}${floorPat(f).replace('<pattern ', `<pattern patternTransform="${FL}" `)}
  <linearGradient id="sky" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient>
  <linearGradient id="flg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.c1}"/><stop offset="1" stop-color="${f.c2}"/></linearGradient></defs>
  <polygon points="${lx},${ly} ${bx},${by} ${rx},${ry} ${rx},${ry + 16} ${bx},${by + 16} ${lx},${ly + 16}" fill="rgba(58,40,60,.22)"/>
  <polygon points="${TX},${TY} ${lx},${ly} ${lx},${ly - WALL} ${TX},${TY - WALL}" fill="${w.base}"/><polygon points="${TX},${TY} ${lx},${ly} ${lx},${ly - WALL} ${TX},${TY - WALL}" fill="url(#pwl)"/>
  <polygon points="${TX},${TY} ${lx},${ly} ${lx},${ly - WALL} ${TX},${TY - WALL}" fill="rgba(40,30,60,.07)"/>
  <polygon points="${TX},${TY} ${rx},${ry} ${rx},${ry - WALL} ${TX},${TY - WALL}" fill="${w.base}"/><polygon points="${TX},${TY} ${rx},${ry} ${rx},${ry - WALL} ${TX},${TY - WALL}" fill="url(#pwr)"/>
  <polygon points="${TX},${TY} ${rx},${ry} ${bx},${by} ${lx},${ly}" fill="url(#flg)"/><polygon points="${TX},${TY} ${rx},${ry} ${bx},${by} ${lx},${ly}" fill="url(#pf)"/>
  <path d="M${lx} ${ly - 5}L${TX} ${TY - 5}L${rx} ${ry - 5}" stroke="#FFFFFF" stroke-width="10" fill="none" opacity=".9"/>
  <path d="M${TX} ${TY}V${TY - WALL}" stroke="rgba(40,30,60,.14)" stroke-width="2"/>
  <g transform="${WL}"><rect x=".27" y=".36" width=".42" height=".52" rx=".03" fill="#FFFFFF"/><rect x=".3" y=".4" width=".36" height=".44" rx=".015" fill="url(#sky)"/>
    ${st.tod === 'night' ? '<circle cx=".56" cy=".72" r=".035" fill="#F6F0C8"/><circle cx=".38" cy=".76" r=".008" fill="#fff"/><circle cx=".45" cy=".62" r=".008" fill="#fff"/>' : '<ellipse cx=".42" cy=".7" rx=".07" ry=".035" fill="#fff" opacity=".85"/><ellipse cx=".55" cy=".56" rx=".05" ry=".025" fill="#fff" opacity=".7"/>'}
    <rect x=".472" y=".4" width=".016" height=".44" fill="#FFFFFF"/><rect x=".3" y=".61" width=".36" height=".02" fill="#FFFFFF"/><rect x=".25" y=".33" width=".46" height=".04" rx=".015" fill="#F3EDE4"/></g>
  <g transform="${WR}"><ellipse cx=".3" cy=".68" rx=".085" ry=".127" fill="#FFFFFF" stroke="#C9A97A" stroke-width=".018"/><path d="M.3 .68V.76M.3 .68H.345" stroke="#6E657E" stroke-width=".014" stroke-linecap="round"/>
    <rect x=".56" y=".5" width=".2" height=".3" rx=".02" fill="#F7CF6B"/><rect x=".59" y=".54" width=".14" height=".22" fill="#FFF8E8"/><circle cx=".66" cy=".63" r=".035" fill="#F3DDB3"/><ellipse cx=".66" cy=".7" rx=".05" ry=".04" fill="#F3DDB3"/></g>
  <g class="cells">${cells}</g></svg>`;
}
const RUG = byId('rug', 'blue'), BED = byId('bed', 'pink');
const ART = {
  rug:{ w:46, dy:25, svg:`<svg viewBox="0 0 200 100"><ellipse cx="100" cy="50" rx="98" ry="48" fill="${RUG.rings[0]}"/><ellipse cx="100" cy="50" rx="76" ry="37" fill="${RUG.rings[1]}"/><ellipse cx="100" cy="50" rx="54" ry="26" fill="${RUG.rings[2]}"/></svg>`, flat:true },
  bed:{ w:34, dy:14, svg:`<svg viewBox="0 0 200 110"><ellipse cx="100" cy="66" rx="96" ry="42" fill="rgba(58,40,60,.14)"/><ellipse cx="100" cy="56" rx="95" ry="42" fill="${BED.c}" stroke="${BED.l}" stroke-width="4"/><ellipse cx="100" cy="50" rx="68" ry="26" fill="${BED.i}"/></svg>` },
  bowl:{ w:15, dy:3, svg:`<svg viewBox="0 0 100 60"><ellipse cx="50" cy="52" rx="42" ry="7" fill="rgba(58,40,60,.16)"/><path d="M8 22h84l-9 26a8 8 0 0 1-8 6H25a8 8 0 0 1-8-6z" fill="#6FC3AE" stroke="#3C8C7A" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="22" rx="44" ry="11" fill="#A6E0D2" stroke="#3C8C7A" stroke-width="3"/><ellipse cx="50" cy="23" rx="32" ry="6.5" fill="#C98A48"/></svg>` },
  plant:{ w:15, dy:2, svg:`<svg viewBox="0 0 60 100"><ellipse cx="30" cy="96" rx="22" ry="5" fill="rgba(58,40,60,.16)"/><path d="M30 62C18 52 8 40 10 24c10 6 16 18 20 38zM30 62c4-22 12-38 24-44 2 18-8 34-24 44zM30 62c-2-20 0-36 4-50 8 14 6 32-4 50z" fill="#7CC28F" stroke="#3F8A57" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 60h32l-4 34a5 5 0 0 1-5 4H23a5 5 0 0 1-5-4z" fill="#F1A889" stroke="#B46B50" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 60h36" stroke="#B46B50" stroke-width="5" stroke-linecap="round"/></svg>` },
  lamp:{ w:12, dy:2, svg:`<svg viewBox="0 0 50 120"><ellipse cx="25" cy="115" rx="16" ry="4" fill="rgba(58,40,60,.16)"/><circle class="glow" cx="25" cy="30" r="30" fill="#FFE2A0" opacity=".55"/><path d="M25 40v72M14 113h22" stroke="#8C7A86" stroke-width="4" stroke-linecap="round"/><path d="M12 40L18 14h14l6 26z" fill="#FFF3D6" stroke="#C9A97A" stroke-width="2.4" stroke-linejoin="round"/></svg>` },
};
const items = { rug:{ u:.55, v:.55 }, bed:{ u:.75, v:.25 }, bowl:{ u:.25, v:.75 }, plant:{ u:.08, v:.92 }, lamp:{ u:.58, v:.08 } };
function place(id){
  const it = items[id], a = ART[id], [x, y] = pct(it.u, it.v), [, py] = P(it.u, it.v);
  let e = $('.it-' + id, stage);
  if (!e){ e = document.createElement('div'); e.className = 'it it-' + id; e.dataset.id = id; e.innerHTML = a.svg; e.style.width = a.w + '%'; stage.appendChild(e); }
  e.style.left = x + '%'; e.style.top = (y + a.dy / H * 100) + '%'; e.style.zIndex = a.flat ? 1 : String(Math.round(py));
}
/* うちのこ */
const pet = { u:.55, v:.55, el:null, t:null };
function mountPet(){
  const e = pet.el = document.createElement('div'); e.className = 'pet';
  e.innerHTML = `<div class="sh"></div><div class="art"><div class="pet-turn"><div class="view-f">${renderPet(LOOK, { wear:WEAR })}</div><div class="view-s">${renderPetSide(LOOK, { wear:WEAR })}</div></div></div>`;
  stage.appendChild(e); setPet(0);
  e.addEventListener('click', () => { e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); });
}
function setPet(sec){
  const [x, y] = pct(pet.u, pet.v), [, py] = P(pet.u, pet.v);
  pet.el.style.setProperty('--t', sec + 's'); pet.el.style.left = x + '%'; pet.el.style.top = y + '%'; pet.el.style.zIndex = String(Math.round(py) + 1);
}
function walk(){
  clearTimeout(pet.t);
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const u = .2 + Math.random() * .65, v = .2 + Math.random() * .65;
  const [x0, y0] = P(pet.u, pet.v), [x1, y1] = P(u, v), d = Math.hypot(x1 - x0, (y1 - y0) * 1.6), sec = calm ? 0 : d / 60;
  pet.u = u; pet.v = v;
  if (!calm){ pet.el.classList.add('view-side', 'pose-walk'); pet.el.classList.toggle('dir-l', x1 < x0); }
  setPet(sec);
  pet.t = setTimeout(() => { pet.el.classList.remove('view-side', 'pose-walk'); pet.t = setTimeout(walk, 2500 + Math.random() * 3500); }, sec * 1000 + 50);
}
function draw(){
  const old = $('svg.bg', stage); if (old) old.remove();
  stage.insertAdjacentHTML('afterbegin', bg()); stage.dataset.tod = st.tod;
  for (const id in items) place(id);
}
function opts(box, list, key){
  for (const [id, ja] of list){
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = ja; b.setAttribute('aria-pressed', String(st[key] === id));
    b.addEventListener('click', () => { st[key] = id; box.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); });
    box.appendChild(b);
  }
}
opts($('#oTod'), [['day','ひる'],['evening','ゆうがた'],['night','よる']], 'tod');
opts($('#oWall'), DECOR.wall.map(w => [w.id, w.ja]), 'wall');
opts($('#oFloor'), DECOR.floor.map(f => [f.id, f.ja]), 'floor');
$('#bEdit').addEventListener('click', e => {
  st.edit = !st.edit; st.sel = null; e.currentTarget.setAttribute('aria-pressed', String(st.edit)); stage.classList.toggle('edit', st.edit);
  stage.querySelectorAll('.it.sel').forEach(x => x.classList.remove('sel'));
});
stage.addEventListener('click', e => {
  if (!st.edit) return;
  const it = e.target.closest('.it');
  if (it){ st.sel = it.dataset.id; stage.querySelectorAll('.it').forEach(x => x.classList.toggle('sel', x === it)); return; }
  if (!st.sel) return;
  const r = stage.getBoundingClientRect(), a = ((e.clientX - r.left) / r.width * W - TX) / HW, b = ((e.clientY - r.top) / r.height * H - TY) / HH;
  const snap = t => (Math.min(N - 1, Math.max(0, Math.floor(t * N))) + .5) / N;
  items[st.sel].u = snap((a + b) / 2); items[st.sel].v = snap((b - a) / 2); place(st.sel);
});
draw(); mountPet(); pet.t = setTimeout(walk, 1500);
}
