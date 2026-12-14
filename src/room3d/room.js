/* 3D の おへや：ゆか・かべ 4まい・かべの もの・家具・光（docs/ROOM3D_DESIGN.md 6章）。
 * 座標：1マス＝1。x＝u、z＝v（奥の かどが 0,0）、y が 上。
 * かべ：A＝u=0（まど）・B＝v=0（とけい・写真立て）・C＝u=N（ドア）・D＝v=N（たな）＝2D の #wallL・#wallR・#wallC・#wallD と 同じ ならび。
 * 大きさは 2D の おへや（head.html）から：かべの 高さ 2.2cw → 3.35、うちのこの 高さ 1.6。 */
import * as T from 'three';
import { canvasTex, svgImage, std, mesh, box, disposeTree, clamp, lerp, ease } from './util.js';
import { makeSeason } from './decor.js';
import { makeOki } from './oki.js';

export const WALL = 3.35, SLAB = .14, TH = .16;

/* 時刻（あさ・ひる・ゆうがた・よる）：光で かえる。sun の 3つめは 光の 来る むき */
export const TOD = {
  morning: { hemi:['#fff3e8', '#f1e2d2', 2.15], sun:['#ffd9b4', 1.9, [.9, .62, .5]], fill:.45, lamp:0, glow:0 },
  day:     { hemi:['#ffffff', '#f3ebdf', 2.3], sun:['#fff6e6', 1.9, [.5, .9, .75]], fill:.5, lamp:0, glow:0 },
  evening: { hemi:['#ffd9bd', '#d9a384', 1.55], sun:['#ff9d5e', 2.3, [-.95, .5, .5]], fill:.35, lamp:2.5, glow:.35 },
  night:   { hemi:['#98a4ea', '#3a4078', 1.4], sun:['#9db2ff', .7, [-.6, .9, .45]], fill:.15, lamp:13, glow:1 },
};
/* まどの 空の 色（head.html の --sky1・--sky2 と 同じ） */
const SKY = { morning:['#FFC4A3', '#CFE9FF'], day:['#9ED2F4', '#DDF2FF'], evening:['#F3906A', '#F9D29C'], night:['#141A3A', '#323A74'] };

/* かべがみ（もようがえの 8つ。もようの 大きさは 2D の px を マスに なおした もの：かべの よこ 1マス＝cw/2） */
function wallTex(w, aniso){
  const c = w.pc, mk = (wu, hu, f) => canvasTex(wu, hu, g => { g.fillStyle = w.base; g.fillRect(0, 0, wu, hu); g.fillStyle = c; f(g); }, aniso);
  switch (w.pat){
    case 'stripe': return mk(.5, .5, g => g.fillRect(.15, 0, .2, .5));
    case 'check': return mk(1, 1, g => { g.fillRect(0, 0, .5, 1); g.fillRect(0, 0, 1, .5); });
    case 'wood': return mk(.7, .5, g => g.fillRect(0, 0, .035, .5));
    case 'star': return mk(1, 1, g => { for (const [x, y, r] of [[.25, .25, .05], [.75, .7, .034]]){ g.beginPath(); for (let i = 0; i < 10; i++){ const a = i * Math.PI / 5 - Math.PI / 2, k = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.fill(); } for (const [x, y] of [[.6, .2], [.2, .78]]){ g.beginPath(); g.arc(x, y, .018, 0, 7); g.fill(); } });
    case 'heart': return mk(.8, .8, g => { for (const [ox, oy] of [[.22, .22], [.62, .62]]){ g.save(); g.translate(ox, oy); g.scale(.62, .62); g.beginPath(); g.moveTo(0, .1); g.bezierCurveTo(-.15, 0, -.19, -.09, -.12, -.14); g.bezierCurveTo(-.07, -.175, -.02, -.14, 0, -.1); g.bezierCurveTo(.02, -.14, .07, -.175, .12, -.14); g.bezierCurveTo(.19, -.09, .15, 0, 0, .1); g.fill(); g.restore(); } });
  }
  return mk(.5, .5, g => { g.beginPath(); g.arc(.25, .25, .06, 0, 7); g.fill(); });
}
function floorTex(f, aniso){
  const l = 'rgba(120,80,40,.16)';
  if (f.pat === 'tile') return canvasTex(1, 1, g => { g.fillStyle = f.c1; g.fillRect(0, 0, 1, 1); g.fillStyle = f.c2; g.fillRect(0, 0, .5, .5); g.fillRect(.5, .5, .5, .5); }, aniso);
  if (f.pat === 'tatami') return canvasTex(2, 1, g => { g.fillStyle = f.c1; g.fillRect(0, 0, 2, 1); g.fillStyle = 'rgba(90,110,50,.12)'; for (const y of [.25, .5, .75]) g.fillRect(0, y - .01, 2, .02); g.fillStyle = 'rgba(90,110,50,.4)'; g.fillRect(0, 0, 2, .023); g.fillRect(0, .977, 2, .023); g.fillRect(0, 0, .023, 1); g.fillRect(1.977, 0, .023, 1); }, aniso);
  if (f.pat === 'plain') return canvasTex(.5, .5, g => { g.fillStyle = f.c1; g.fillRect(0, 0, .5, .5); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(.25, .25, .028, 0, 7); g.fill(); }, aniso);
  return canvasTex(3, 1, g => { g.fillStyle = f.c1; g.fillRect(0, 0, 3, 1); g.fillStyle = f.c2; g.globalAlpha = .28; g.fillRect(0, .5, 1, .5); g.fillRect(1, 0, 2, .5); g.globalAlpha = 1; g.fillStyle = l; g.fillRect(0, 0, 3, .018); g.fillRect(0, .982, 3, .018); g.fillRect(0, .482, 3, .036); g.fillRect(.982, 0, .036, .5); g.fillRect(2.482, .5, .036, .5); }, aniso);
}
/* ラグ：2D の rugBg と 同じ わ（まんなかから の わりあい）。しましまは よこの 帯 */
function rugTex(G, aniso){
  return canvasTex(2, 2, g => {
    if (G.stripe){
      g.fillStyle = G.stripe[1]; g.fillRect(0, 0, 2, 2); g.fillStyle = G.stripe[0];
      for (let x = 0; x < 2; x += .25) g.fillRect(x, 0, .15, 2);
      return;
    }
    const bands = G.id === 'tricolore' ? [[1, '#1F4FA3'], [.86, '#D9272E'], [.76, '#FFFFFF'], [.68, '#1F4FA3']]
      : [[1, G.rings[2]], [.63, G.rings[1]], [.58, G.rings[0]]];
    for (const [r, c] of bands){ g.fillStyle = c; g.beginPath(); g.arc(1, 1, r, 0, 7); g.fill(); }
  }, aniso);
}

export function makeRoom(scene, aniso){
  const hemi = new T.HemisphereLight('#ffffff', '#e9dccb', 2);
  const sun = new T.DirectionalLight('#fff6e6', 2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  const fill = new T.DirectionalLight('#ffffff', .6);
  const lampLight = new T.PointLight('#ffd08a', 0, 11, 1.6);
  scene.add(hemi, sun, sun.target, fill, fill.target, lampLight);

  /* まどの 中：空（時刻）＋ けしき（もようがえ）＋ 天気。base に 空と けしきを かいて おき、天気の つぶは こまごとに 上から */
  const SW = 256, SH = 292;
  const skyCanvas = document.createElement('canvas'); skyCanvas.width = SW; skyCanvas.height = SH;
  const skyBase = document.createElement('canvas'); skyBase.width = SW; skyBase.height = SH;
  const skyTmp = document.createElement('canvas'); skyTmp.width = SW; skyTmp.height = SH;
  const skyTex = new T.CanvasTexture(skyCanvas); skyTex.colorSpace = T.SRGBColorSpace;
  const keep = new Set([skyTex]);

  const R = {
    n:5, tod:'day', room:null, shell:null, items:null, oki:null, okiIt:{}, walls:[], posts:[], clock:null, lampShade:null, foods:{}, fill:{}, viewImg:null, weather:null, wAcc:0,
    frame:null, spots:{}, obstacles:[], bed:{ u:3.5, v:1.1, r:.9 }, season:null, dirty:true, keys:{}, lights:{ hemi, sun, fill, lampLight },
  };
  const season = R.season = makeSeason(scene, aniso, () => { R.dirty = true; });

  function drawSkyBase(){
    const g = skyBase.getContext('2d'), s = SKY[R.tod] || SKY.day, gr = g.createLinearGradient(0, 0, 0, SH), night = R.tod === 'night';
    gr.addColorStop(0, s[0]); gr.addColorStop(1, s[1]); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, SW, SH);
    const dot = (x, y, r, c, a) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; };
    if (night){
      for (let i = 0; i < 26; i++) dot((i * 97 + 31) % SW, (i * 61 + 17) % (SH * .8), i % 3 ? 1.6 : 2.3, '#FFFFFF', .8);
      // みかづき（.orb の よる）
      dot(198, 62, 30, '#F6F0C8', 1); g.fillStyle = s[0]; g.beginPath(); g.arc(184, 55, 28, 0, 7); g.fill();
    } else {
      dot(198, 62, 44, '#FFE6A1', .35); dot(198, 62, 34, '#FFE6A1', 1);
    }
    // くも
    g.globalAlpha = night ? .15 : .9; g.fillStyle = '#FFFFFF';
    g.beginPath(); g.ellipse(84, 190, 50, 19, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(80, 176, 26, 22, 0, 0, 7); g.fill();
    g.globalAlpha = 1;
    // けしき（viewBox 0 0 100 128 を、はばに 合わせて 下に そろえる＝xMidYMax slice）
    if (R.viewImg){
      const k = Math.max(SW / 100, SH / 128), w = 100 * k, h = 128 * k;
      if (night){
        // よるは けしきを くらく（2D の filter:brightness(.5) と 同じ ねらい。canvas の filter は Safari に ないので、絵の ある ところだけ 黒を かさねる）
        const tg = skyTmp.getContext('2d'); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, SW, SH);
        tg.drawImage(R.viewImg, (SW - w) / 2, SH - h, w, h);
        tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = 'rgba(8,10,30,.5)'; tg.fillRect(0, 0, SW, SH);
        g.drawImage(skyTmp, 0, 0);
      } else g.drawImage(R.viewImg, (SW - w) / 2, SH - h, w, h);
    }
    paintSky(0, 0);
  }
  /* 天気の つぶ（雪・花びら・おちば・雨）。t は 秒 */
  function paintSky(t){
    const g = skyCanvas.getContext('2d'); g.globalAlpha = 1; g.drawImage(skyBase, 0, 0);
    const w = R.weather; if (!w){ skyTex.needsUpdate = true; return; }
    if (w === 'rain'){
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath();
      for (let i = 0; i < 26; i++){ const x = (i * 53) % (SW + 60) - 30, y = ((i * 89 + t * 520) % (SH + 60)) - 30; g.moveTo(x, y); g.lineTo(x - 7, y + 26); }
      g.stroke();
    } else {
      const col = w === 'snow' ? ['#FFFFFF', '#FFFFFF'] : w === 'petals' ? ['#F9C6D3', '#F4B4C6'] : ['#E8705A', '#F0A04B'];
      const sp = w === 'snow' ? 26 : w === 'petals' ? 16 : 20;
      for (let i = 0; i < 22; i++){
        const x = (i * 71 + 23) % SW + Math.sin(t * .9 + i) * (w === 'snow' ? 5 : 9), y = ((i * 131) % SH + t * sp * (1 + (i % 3) * .25)) % (SH + 16) - 8;
        g.fillStyle = col[i % 2]; g.beginPath();
        if (w === 'snow') g.arc(x, y, i % 2 ? 3 : 4, 0, 7); else g.ellipse(x, y, 6.5, 4.2, t * .8 + i, 0, 7);
        g.fill();
      }
    }
    skyTex.needsUpdate = true;
  }

  function buildShell(room){
    disposeTree(R.shell, keep);
    const g0 = R.shell = new T.Group(); scene.add(g0);
    const n = R.n, trim = std('#FFFFFF', .8), cream = std('#F3EDE4', .9);
    // ゆか
    const ft = floorTex(room.floor, aniso); ft.repeat.set(n / ft.userData.size[0], n / ft.userData.size[1]);
    const floor = mesh(g0, new T.PlaneGeometry(n, n), std('#ffffff', .92, { map:ft }), n / 2, 0, n / 2, false);
    floor.rotation.x = -Math.PI / 2;
    const slab = new T.Color(room.floor.c2).lerp(new T.Color('#6A4A34'), .28);
    box(g0, std(slab, .95), n + TH * 2, SLAB, n + TH * 2, n / 2, -SLAB / 2 - .002, n / 2, false);
    // かべ：入れものの 中は x＝かべに そって、y＝上、z＝へやの 内がわ。at(d)＝その かべに そった マスの 数 → 入れものの x
    const wt = wallTex(room.wall, aniso); wt.repeat.set(n / wt.userData.size[0], WALL / wt.userData.size[1]);
    const inner = std('#ffffff', .95, { map:wt });
    const defs = [
      { id:'A', pos:[0, 0, n], ry:Math.PI / 2, at:v => n - v },
      { id:'B', pos:[0, 0, 0], ry:0, at:u => u },
      { id:'C', pos:[n, 0, 0], ry:-Math.PI / 2, at:v => v },
      { id:'D', pos:[n, 0, n], ry:Math.PI, at:u => n - u },
    ];
    const old = R.walls;
    R.walls = defs.map((d, i) => {
      const g = new T.Group(); g.position.set(...d.pos); g.rotation.y = d.ry; g0.add(g);
      mesh(g, new T.BoxGeometry(n, WALL, TH), [cream, cream, cream, cream, inner, cream], n / 2, WALL / 2, -TH / 2, false);
      box(g, trim, n, .1, TH + .06, n / 2, WALL + .05, -TH / 2, false);
      box(g, trim, n, .17, .035, n / 2, .085, .018, false);
      return { id:d.id, g, at:d.at, k:old[i] ? old[i].k : 1, show:true };
    });
    const [A, B, C, Dw] = R.walls;
    { // まど（A。まんなか。2D：下 .52cw・高さ 1.16cw・はば 1.02cw）
      const g = new T.Group(); g.position.set(A.at(n / 2), 1.7, 0); A.g.add(g);
      box(g, trim, 2.04, 1.78, .07, 0, 0, .035);
      mesh(g, new T.PlaneGeometry(1.78, 1.52), new T.MeshBasicMaterial({ map:skyTex, toneMapped:false }), 0, 0, .074, false);
      box(g, trim, .07, 1.52, .03, 0, 0, .08, false); box(g, trim, 1.78, .07, .03, 0, 0, .08, false);
      box(g, cream, 2.24, .1, .22, 0, -.94, .11);
    }
    { // とけい（B。2D：左から 26%・下 1.2cw）。はりは いまの 時刻
      const g = new T.Group(); g.position.set(B.at(n * .26), 2.2, .03); B.g.add(g);
      const face = mesh(g, new T.CylinderGeometry(.36, .36, .05, 40), std('#FFFFFF', .7), 0, 0, 0); face.rotation.x = Math.PI / 2;
      mesh(g, new T.TorusGeometry(.36, .042, 10, 48), std('#F2B8C6', .7), 0, 0, .01);
      const ink = std('#3A3147', .6), hour = new T.Group(), min = new T.Group(); hour.position.z = min.position.z = .034; g.add(hour, min);
      box(hour, ink, .046, .18, .016, 0, .08, 0, false); box(min, ink, .032, .27, .016, 0, .125, .006, false);
      mesh(g, new T.SphereGeometry(.03, 12, 8), std('#EC6C8A', .6), 0, 0, .04, false);
      R.clock = { hour, min };
    }
    { // 写真立て（B。2D：左から 58%・下 .8cw・少し かたむく）。写真が ない ときは 出さない
      const g = new T.Group(); g.position.set(B.at(n * .58), 1.72, 0); g.rotation.z = -.07; B.g.add(g);
      box(g, trim, .95, .95, .06, 0, 0, .03);
      const pm = std('#ffffff', .9); mesh(g, new T.PlaneGeometry(.78, .78), pm, 0, 0, .064, false);
      box(g, std('#B9A79A', .8), .02, .2, .02, 0, .57, .02, false);
      R.frame = { g, mat:pm, src:null }; g.visible = false;
    }
    { // ドア（C。2D：左から 60%）
      const g = new T.Group(); g.position.set(C.at(clamp(n * .6, 1, n - 1)), 0, 0); C.g.add(g);
      box(g, trim, 1.28, 2.5, .05, 0, 1.25, .025);
      box(g, std('#E7C49A', .85), 1.1, 2.36, .05, 0, 1.18, .045);
      const pn = std('#F2DBB9', .85); box(g, pn, .7, .74, .02, 0, 1.78, .075, false); box(g, pn, .7, .8, .02, 0, .72, .075, false);
      mesh(g, new T.SphereGeometry(.06, 14, 10), std('#F2B544', .35, { metalness:.5 }), .4, 1.22, .1);
    }
    { // たな（D。2D：左から 42%・下 .95cw）
      const g = new T.Group(); g.position.set(Dw.at(clamp(n * .58, 1.2, n - 1.2)), 1.55, 0); Dw.g.add(g);
      box(g, std('#FFFFFF', .85), 1.6, .07, .36, 0, 0, .18);
      [['#EC6C8A', .36], ['#6FABE3', .43], ['#EFB443', .31]].forEach(([c, h], i) => box(g, std(c, .8), .12, h, .25, -.6 + i * .14, .035 + h / 2, .17));
      mesh(g, new T.CylinderGeometry(.11, .085, .18, 16), std('#E08D6D', .85), .42, .125, .18);
      const lf = std('#7CC28F', .85);
      for (const s of [-1, 1]){ const leaf = mesh(g, new T.SphereGeometry(.12, 14, 10), lf, .42 + s * .07, .33, .18); leaf.scale.set(.7, 1.25, .5); leaf.rotation.z = -s * .45; }
    }
    // かべの かざりは かげを おとさない（まどが ひかりを ふさがない）
    for (const w of R.walls) w.g.traverse(o => { o.castShadow = false; });
    // かどの 柱
    R.posts = [[0, 0, 0, 1], [n, 0, 1, 2], [n, n, 2, 3], [0, n, 3, 0]].map(([x, z, a, b]) => {
      const m = box(g0, cream, TH + .03, WALL + .1, TH + .03, x + (x ? TH / 2 : -TH / 2), 0, z + (z ? TH / 2 : -TH / 2), false);
      m.geometry.translate(0, (WALL + .1) / 2, 0);
      return { m, a:R.walls[a], b:R.walls[b] };
    });
    const half = n * .75 + 1.6;
    Object.assign(sun.shadow.camera, { left:-half, right:half, top:half, bottom:-half, near:1, far:60 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.target.position.set(n / 2, 0, n / 2); fill.target.position.set(n / 2, 1, n / 2);
    R.keys.frame = null; R.keys.season = null;
  }

  function buildItems(room){
    disposeTree(R.items, keep);
    const g0 = R.items = new T.Group(); scene.add(g0);
    const mk = id => { const g = new T.Group(); g.userData.id = id; g0.add(g); return g; };
    const it = R.it = {};
    if (!room.rug.none){ // ラグ（2D：はば 2.7cw → 半径 1.9）
      const g = it.rug = mk('rug'), t = rugTex(room.rug, aniso); t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
      const m = mesh(g, new T.CircleGeometry(1.9, 64), std('#ffffff', 1, { map:t }), 0, .014, 0, false); m.rotation.x = -Math.PI / 2;
      mesh(g, new T.CylinderGeometry(1.9, 1.9, .012, 64, 1, true), std(room.rug.stripe ? room.rug.stripe[0] : room.rug.id === 'tricolore' ? '#1F4FA3' : room.rug.rings[2], 1), 0, .008, 0, false);
    }
    { // ベッド（クッション）
      const g = it.bed = mk('bed'), B = room.bed;
      const rim = mesh(g, new T.TorusGeometry(.62, .25, 18, 44), std(B.c, .95), 0, .2, 0); rim.rotation.x = Math.PI / 2; rim.scale.z = .8;
      const pad = mesh(g, new T.SphereGeometry(.64, 32, 16), std(B.i, 1), 0, .14, 0, false); pad.scale.y = .26;
    }
    { // ごはんの うつわ（中身は ごはんの ときだけ）。多頭飼い（2026-12-15）：子の 数だけ・その子の 色（room.bowls＝[{ no, c, band }]。
      // ない ときは 1まい・前と 同じ 色。2まい いじょうは 2D と 同じく 小さく。おびは 2D の 絵と 同じ じゅん〈上から〉）
      const hex = c => typeof c === 'string' && /^#[0-9A-Fa-f]{6}$/.test(c) ? c : null;
      const list = Array.isArray(room.bowls) && room.bowls.length ? room.bowls : [{ no:1, c:'#6FC3AE' }];
      const prof = [[0, 0], [.27, 0], [.31, .04], [.37, .26], [.39, .29], [.36, .3], [.33, .27], [.3, .2], [0, .2]].map(p => new T.Vector2(p[0], p[1]));
      it.bowls = []; R.foods = {};
      list.forEach((b, i) => {
        const g = mk('bowl'); if (!i) it.bowl = g;
        it.bowls.push(g);
        mesh(g, new T.LatheGeometry(prof, 36), std(hex(b.c) || '#6FC3AE', .55));
        const band = Array.isArray(b.band) ? b.band.map(hex) : [];
        if (band[0]) mesh(g, new T.CylinderGeometry(.3576, .344, .05, 36, 1, true), std(band[0], .55), 0, .175, 0, false);
        if (band[1]) mesh(g, new T.CylinderGeometry(.344, .3304, .05, 36, 1, true), std(band[1], .55), 0, .125, 0, false);
        const food = new T.Group(); g.add(food);
        [[-.13, .02, '#C98A48'], [-.04, -.1, '#B57638'], [.09, -.08, '#C98A48'], [.15, .05, '#B57638'], [.02, .08, '#D39A5A'], [-.06, .14, '#B57638']].forEach(([x, z, c]) => {
          const k = mesh(food, new T.SphereGeometry(.085, 14, 10), std(c, 1), x, .215, z, false); k.scale.y = .7;
        });
        const no = Number.isInteger(b.no) ? b.no : i + 1;
        R.foods[no] = food; food.visible = !!R.fill[no];
        if (list.length > 1) g.scale.setScalar(.82);
      });
    }
    { // うえき
      const g = it.plant = mk('plant');
      mesh(g, new T.CylinderGeometry(.2, .14, .42, 24), std('#F1A889', .85), 0, .21, 0);
      mesh(g, new T.CylinderGeometry(.225, .225, .07, 24), std('#E08F70', .85), 0, .42, 0);
      mesh(g, new T.CylinderGeometry(.18, .18, .02, 20), std('#7A5A44', 1), 0, .45, 0, false);
      const lm = std('#7CC28F', .8), ld = std('#5FAE78', .8);
      [[0, .08, 1.02, .34], [1.2, .5, .78, .3], [2.5, .42, .86, .3], [3.8, .55, .7, .28], [5, .3, .92, .3]].forEach(([a, tilt, len, wd], i) => {
        const p = new T.Group(); p.position.y = .44; p.rotation.y = a; g.add(p);
        const q = new T.Group(); q.rotation.z = -tilt; p.add(q);
        const leaf = mesh(q, new T.SphereGeometry(.5, 14, 12), i % 2 ? ld : lm, 0, len / 2, 0); leaf.scale.set(wd, len, .12);
      });
    }
    { // ランプ（よるは ほんとうに てらす）
      const g = it.lamp = mk('lamp'), metal = std('#8C7A86', .6);
      mesh(g, new T.CylinderGeometry(.2, .22, .05, 24), metal, 0, .025, 0);
      mesh(g, new T.CylinderGeometry(.025, .025, 1.2, 10), metal, 0, .62, 0);
      R.lampShade = std('#FFF3D6', .9, { emissive:'#FFD890', emissiveIntensity:0, side:T.DoubleSide });
      mesh(g, new T.CylinderGeometry(.11, .25, .44, 28, 1, true), R.lampShade, 0, 1.42, 0);
    }
  }
  /* おきもの（2026-12-14 多頭飼い だんかい 4。oki.js）：出して いる ものの 形（id の ならびが かわった ときだけ 作りなおす） */
  function buildOki(ids){
    disposeTree(R.oki, keep);
    const g0 = R.oki = new T.Group(); scene.add(g0);
    R.okiIt = {};
    for (const id of ids){ const g = makeOki(id); if (g){ g0.add(g); R.okiIt[id] = g; } }
  }
  /* 家具の 場所（マス。2D の 家具の left・top から＝アプリが わたす）。うちのこが めりこまない まる（obstacles）も ここで。
     おきもの（oki＝[{ id, u, v, r }]）は その マスに、かべを せに して（いちばん ちかい かべから 1.6マスより はなれて いたら 手前の かどの ほうを むく） */
  function place(spots, oki, bowls){
    const n = R.n, it = R.it, d = { rug:[n / 2, n / 2], bed:[n - 1.5, 1.1], bowl:[1, n - 1.5], plant:[.5, n - .5], lamp:[n - .5, .5], deco:[n * .4, .55] }, at = {};
    for (const k in d){ const p = spots && spots[k]; at[k] = p && isFinite(p.u) && isFinite(p.v) ? [clamp(p.u, 0, n), clamp(p.v, 0, n)] : d[k]; }
    R.spots = at;
    for (const k of ['rug', 'bed', 'bowl', 'plant', 'lamp']) if (it[k]){ it[k].position.x = at[k][0]; it[k].position.z = at[k][1]; }
    lampLight.position.set(at.lamp[0], 1.42, at.lamp[1]);
    R.bed = { u:at.bed[0], v:at.bed[1], r:.9 };
    /* ごはん皿（多頭飼い）：ならべた 皿は その マスに。えらんで いる 子の 皿（sel）を obstacles の 1つめに（director.js が たべる むきに つかう）・ほかの 皿は 小さめに よける */
    let bo = [{ id:'bowl', u:at.bowl[0], v:at.bowl[1], r:.42 }];
    const bl = Array.isArray(bowls) ? bowls.filter(b => b && isFinite(b.u) && isFinite(b.v)) : [];
    if (bl.length && it.bowls && it.bowls.length === bl.length){
      const sc = bl.length > 1 ? .82 : 1;
      bo = bl.map((b, i) => { const u = clamp(b.u, 0, n), v = clamp(b.v, 0, n); it.bowls[i].position.x = u; it.bowls[i].position.z = v; return { id:b.sel ? 'bowl' : 'bowlx', u, v, r:(b.sel ? .42 : .26) * sc }; });
      bo.sort((a, b) => (a.id === 'bowl' ? 0 : 1) - (b.id === 'bowl' ? 0 : 1));
      if (bo[0].id !== 'bowl'){ bo[0].id = 'bowl'; bo[0].r = .42 * sc; }
    }
    R.obstacles = bo.concat([{ id:'plant', u:at.plant[0], v:at.plant[1], r:.3 }, { id:'lamp', u:at.lamp[0], v:at.lamp[1], r:.26 }]);
    season.place(at.deco[0], at.deco[1]);
    if (season.solid) R.obstacles.push({ id:'deco', u:at.deco[0], v:at.deco[1], r:season.solid });
    for (const o of oki || []){
      const g = R.okiIt[o.id]; if (!g || !isFinite(o.u) || !isFinite(o.v)) continue;
      const u = clamp(o.u, 0, n), v = clamp(o.v, 0, n), w = [[u, 1, 0], [v, 0, 1], [n - u, -1, 0], [n - v, 0, -1]].sort((a, b) => a[0] - b[0])[0];
      g.position.set(u, 0, v);
      g.rotation.y = w[0] < 1.6 ? Math.atan2(w[1], w[2]) : Math.atan2(1, 1);
      R.obstacles.push({ id:'oki', u, v, r:clamp(Number(o.r) || .4, .2, 1) });
    }
  }
  function applyTod(){
    const t = TOD[R.tod] || TOD.day, n = R.n;
    hemi.color.set(t.hemi[0]); hemi.groundColor.set(t.hemi[1]); hemi.intensity = t.hemi[2];
    sun.color.set(t.sun[0]); sun.intensity = t.sun[1];
    const d = new T.Vector3(...t.sun[2]).normalize();
    sun.position.set(n / 2, 0, n / 2).addScaledVector(d, 24);
    fill.position.set(n / 2, 1, n / 2).add(new T.Vector3(-d.x, .5, -d.z).multiplyScalar(10)); fill.intensity = t.fill;
    lampLight.intensity = t.lamp;
    if (R.lampShade) R.lampShade.emissiveIntensity = t.glow;
    drawSkyBase();
  }
  /* その 場の あかるさ（うちのこの 線の 色を 合わせる）：ひると くらべた 色 */
  R.tint = () => {
    const f = t => { const sky = new T.Color(t.hemi[0]), gr = new T.Color(t.hemi[1]), sn = new T.Color(t.sun[0]); return c => (sky[c] + gr[c]) * .5 * t.hemi[2] + sn[c] * t.sun[1] * .3; };
    const a = f(TOD[R.tod] || TOD.day), b = f(TOD.day), k = c => Math.min(1, a(c) / b(c));
    return new T.Color(k('r'), k('g'), k('b'));
  };

  /* アプリから：おへやの ようす（かわった ところだけ 作りなおす） */
  R.set = room => {
    R.room = room;
    const n = clamp(Math.round(room.n) || 5, 3, 12), K = R.keys, j = JSON.stringify;
    const bowls = Array.isArray(room.bowls) ? room.bowls : null;
    const kShell = j([n, room.wall, room.floor]), kItems = j([room.rug, room.bed, bowls ? bowls.map(b => [b && b.no, b && b.c, b && b.band || 0]) : 0]), kView = j([room.view || '']), kSeason = j([n, room.season || null]);
    let tod = false;
    if (K.shell !== kShell){ R.n = n; buildShell(room); K.shell = kShell; tod = true; }
    if (K.items !== kItems || !R.items){ buildItems(room); K.items = kItems; tod = true; }
    if (K.view !== kView){
      K.view = kView; R.viewImg = null; tod = true;
      const want = kView;
      if (room.view) svgImage(room.view, img => { if (K.view !== want) return; R.viewImg = img; drawSkyBase(); R.dirty = true; });
    }
    if (K.season !== kSeason){ K.season = kSeason; season.set(room.season || null, R.walls, R.n, WALL); }
    R.weather = room.season && room.season.weather || null;
    const oki = Array.isArray(room.oki) ? room.oki.filter(o => o && typeof o.id === 'string') : [], kOki = j(oki.map(o => o.id));
    if (K.oki !== kOki){ buildOki(oki.map(o => o.id)); K.oki = kOki; }
    place(room.spots, oki, bowls);
    if (room.tod && room.tod !== R.tod){ R.tod = room.tod; tod = true; }
    if (tod) applyTod();
    R.setPhoto(room.photo || null);
    R.dirty = true;
  };
  R.setTod = tod => { if (tod && tod !== R.tod && TOD[tod]){ R.tod = tod; applyTod(); R.dirty = true; } };
  /* ごはんが 入って いるか（no＝子の 番号。なし＝ぜんぶの 皿） */
  R.setBowl = (on, no) => {
    if (no == null){ for (const k in R.foods) R.fill[k] = !!on; } else R.fill[no] = !!on;
    for (const k in R.foods) R.foods[k].visible = !!R.fill[k];
    R.dirty = true;
  };
  R.setPhoto = src => {
    const F = R.frame; if (!F) return;
    if (R.keys.frame === src) return;
    R.keys.frame = src;
    if (F.mat.map){ F.mat.map.dispose(); F.mat.map = null; F.mat.needsUpdate = true; }
    F.g.visible = false;
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      if (R.keys.frame !== src || R.frame !== F) return;
      // ましかくに 切りとって はる（object-fit:cover）
      const c = document.createElement('canvas'), s = Math.min(img.naturalWidth, img.naturalHeight) || 1; c.width = c.height = 256;
      try { c.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 256, 256); } catch (e){ return; }
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; F.mat.map = t; F.mat.needsUpdate = true; F.g.visible = true; R.dirty = true;
    };
    img.onerror = () => {};
    img.src = src;
  };
  /* こまごと：カメラの 手前に 来た かべを しずめる・とけい・天気・季節の かざり。なにか うごいたら true */
  let lastMin = -1;
  R.update = (dt, now, cam, calm, snap) => {
    const n = R.n, p = cam.position, e = .35; let moving = false;
    R.walls.forEach((w, i) => {
      w.show = i === 0 ? p.x > e : i === 1 ? p.z > e : i === 2 ? p.x < n - e : p.z < n - e;
      const to = w.show ? 1 : 0;
      if (Math.abs(w.k - to) > .002){ w.k = snap || calm ? to : lerp(w.k, to, ease(dt, 12)); moving = true; } else w.k = to;
      w.g.scale.y = Math.max(.001, w.k); w.g.visible = w.k > .01;
    });
    for (const q of R.posts){ const s = Math.max(q.a.k, q.b.k); q.m.scale.y = Math.max(.001, s); q.m.visible = s > .01; }
    const d = new Date(), mm = d.getMinutes();
    if (R.clock && mm !== lastMin){
      lastMin = mm; const hh = d.getHours() % 12 + mm / 60;
      R.clock.min.rotation.z = -mm / 60 * Math.PI * 2; R.clock.hour.rotation.z = -hh / 12 * Math.PI * 2; moving = true;
    }
    // 天気（まどの 中の 絵）は 1秒に 15回 かきなおす。「うごいた」とは 言わない（じっと して いても 2こまに 1回は 描く＝それで 見える。言うと 天気の 日だけ 描く 回数が ふえて でんちが へる）
    if (R.weather && !calm){ R.wAcc += dt; if (R.wAcc > .06){ R.wAcc = 0; paintSky(now); } }   // .06：2こまに 1回（32ms）の ときも 2回ぶんで かきなおす
    if (season.update(dt, now, cam, calm)) moving = true;
    if (R.dirty){ R.dirty = false; moving = true; }
    return moving;
  };
  /* おへやが 画面に 入る ように する ための 点（見えている かべの 上の ふちも） */
  R.framePts = () => {
    const n = R.n, pts = [], top = WALL + .12;
    for (const x of [-TH, n + TH]) for (const z of [-TH, n + TH]) pts.push(new T.Vector3(x, -SLAB, z));
    const [A, B, C, D] = R.walls;
    if (A && A.show) pts.push(new T.Vector3(-TH, top, -TH), new T.Vector3(-TH, top, n + TH));
    if (B && B.show) pts.push(new T.Vector3(-TH, top, -TH), new T.Vector3(n + TH, top, -TH));
    if (C && C.show) pts.push(new T.Vector3(n + TH, top, -TH), new T.Vector3(n + TH, top, n + TH));
    if (D && D.show) pts.push(new T.Vector3(-TH, top, n + TH), new T.Vector3(n + TH, top, n + TH));
    return pts;
  };
  R.dispose = () => {
    disposeTree(R.shell, keep); disposeTree(R.items, keep); disposeTree(R.oki, keep); season.dispose();
    if (R.frame && R.frame.mat.map) R.frame.mat.map.dispose();
    skyTex.dispose();
    scene.remove(hemi, sun, sun.target, fill, fill.target, lampLight);
    if (sun.shadow.map) sun.shadow.map.dispose();
  };
  return R;
}
