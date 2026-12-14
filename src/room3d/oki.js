/* おきもの（2026-12-14 多頭飼い だんかい 4。docs/TATOU_DESIGN.md 8章）の 3D の 形。
 * 2D の 絵（src/js_features.js の OKI_ART＝見本 7）の 色と 形を そのまま 立体に。データ（id・ゆかの 大きさ）は src/js_data3.js の OKI。
 * 1マス＝1。足もと（ゆか）が y=0・まんなかが (0, 0)・前（へやの 中を むく がわ）が +z。むきは room.js の place が きめる（かべを せに）。
 * 描く だけ（セーブ・通信・DOM に さわらない）。おきものを 足したら ここにも 形を 足す（ない id は 出さない＝tools/room3d/oki_test.mjs が 見る） */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { std, mesh, box } from './util.js';

const rbox = (g, mat, w, h, d, x, y, z, r = .04) => mesh(g, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)), mat, x, y, z);
const ball = (g, mat, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 18) => { const m = mesh(g, new T.SphereGeometry(r, seg, Math.max(8, seg * .7 | 0)), mat, x, y, z); m.scale.set(sx, sy, sz); return m; };
const cyl = (g, mat, rt, rb, h, x, y, z, seg = 24) => mesh(g, new T.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);

const SHAPES = {
  /* くまの ぬいぐるみ：すわった くま・おなかと 口もとは クリーム・むねに ピンクの リボン */
  bear(g){
    const fur = std('#C98A5C', .95), cream = std('#F0D2B0', .95), ink = std('#3A2F3A', .5), pink = std('#F0728E', .7);
    ball(g, fur, .2, 0, .225, 0, 1, 1.05, .9);
    ball(g, cream, .12, 0, .21, .12, 1, 1, .5);
    for (const s of [-1, 1]){
      ball(g, fur, .085, s * .11, .07, .1, 1, .8, 1.3);
      ball(g, fur, .07, s * .19, .25, .03, .9, 1.35, .9);
      ball(g, fur, .062, s * .12, .62, -.01, 1, 1, .7);
      ball(g, cream, .035, s * .12, .62, .03, 1, 1, .5, 12);
      ball(g, ink, .02, s * .06, .51, .145, 1, 1, 1, 10);
      ball(g, pink, .045, s * .055, .355, .16, 1.2, .8, .6, 12);
    }
    ball(g, fur, .16, 0, .48, 0);
    ball(g, cream, .07, 0, .45, .13, 1.1, .85, .7);
    ball(g, ink, .026, 0, .475, .19, 1.2, .9, 1, 10);
    ball(g, pink, .025, 0, .355, .175, 1, 1, 1, 10);
  },
  /* おもちゃばこ：きいろの はこ（ふたの 帯・前に あしあと）から ボールと ほねが のぞく */
  toybox(g){
    const body = std('#F5C562', .85), lid = std('#F8D584', .85), paw = std('#E0A63C', .85), blue = std('#6FABE3', .6), white = std('#FFFFFF', .7), bone = std('#FFF6E6', .8);
    rbox(g, body, .76, .44, .54, 0, .22, 0, .05);
    rbox(g, lid, .8, .09, .58, 0, .45, 0, .035);
    const pw = new T.Group(); pw.position.set(0, .2, .272); g.add(pw);
    const pad = (r, x, y) => { const m = mesh(pw, new T.CylinderGeometry(r, r, .012, 20), paw, x, y, 0, false); m.rotation.x = Math.PI / 2; m.scale.z = .86; };
    pad(.07, 0, -.02); for (const [x, y] of [[-.08, .07], [-.03, .1], [.03, .1], [.08, .07]]) pad(.028, x, y);
    ball(g, blue, .13, -.16, .55, -.06);
    for (const s of [-1, 1]){ const t = mesh(g, new T.TorusGeometry(.13, .012, 8, 32), white, -.16, .55, -.06, false); t.rotation.y = s * .45; }
    const b = new T.Group(); b.position.set(.15, .58, .04); b.rotation.set(.2, .3, -.65); g.add(b);
    const shaft = mesh(b, new T.CylinderGeometry(.04, .04, .26, 14), bone, 0, 0, 0); shaft.rotation.z = Math.PI / 2;
    for (const x of [-.14, .14]) for (const z of [-.035, .035]) ball(b, bone, .045, x, 0, z, 1, 1, 1, 12);
  },
  /* まるい テーブル：まるい いた・1本あし・カップと 花の びん */
  table(g){
    const top = std('#F0C997', .75), edge = std('#E0B07A', .8), leg = std('#8A5A3B', .8), cup = std('#FFFFFF', .5), vase = std('#A6E0D2', .45), stem = std('#3F8A57', .8), flower = std('#F0728E', .7);
    cyl(g, leg, .19, .21, .035, 0, .018, 0, 28);
    cyl(g, leg, .045, .045, .46, 0, .26, 0, 14);
    cyl(g, edge, .4, .4, .04, 0, .49, 0, 40);
    cyl(g, top, .41, .41, .035, 0, .528, 0, 40);
    cyl(g, cup, .065, .055, .11, -.16, .6, .02, 20);
    const h = mesh(g, new T.TorusGeometry(.035, .012, 8, 16, Math.PI), cup, -.225, .6, .02, false); h.rotation.z = Math.PI / 2;
    cyl(g, vase, .055, .065, .15, .14, .62, -.06, 20);
    cyl(g, stem, .008, .008, .16, .14, .76, -.06, 6);
    ball(g, flower, .05, .14, .85, -.06, 1, 1, 1, 14);
  },
  /* ほんだな：木の わく・2だん（上は 本と うえきばち、下は はこと ピンクの ボール） */
  shelf(g){
    const wood = std('#E0B07A', .8), back = std('#B98552', .9), H = 1.15, W = 1, D = .42;
    box(g, back, W - .06, H - .06, .04, 0, H / 2, -D / 2 + .03);
    for (const s of [-1, 1]) rbox(g, wood, .06, H, D, s * (W / 2 - .03), H / 2, 0, .02);
    for (const y of [.03, H / 2, H - .03]) rbox(g, wood, W, .06, D, 0, y, 0, .02);
    const books = [['#F0728E', .09, .42], ['#6FABE3', .08, .48], ['#7CC28F', .1, .38], ['#F5C562', .07, .45]];
    let x = -.4;
    for (const [c, w, h] of books){ box(g, std(c, .8), w, h, .3, x + w / 2, H / 2 + .03 + h / 2, -.02); x += w + .01; }
    const lean = box(g, std('#B8A6EC', .8), .08, .4, .3, x + .1, H / 2 + .03 + .19, -.02); lean.rotation.z = -.32;
    cyl(g, std('#F1A889', .85), .07, .055, .1, .36, H / 2 + .08, 0, 16);
    for (const s of [-1, 1]){ const l = ball(g, std('#7CC28F', .85), .06, .36 + s * .03, H / 2 + .19, 0, .6, 1.4, .5, 12); l.rotation.z = -s * .4; }
    box(g, std('#F3D9A4', .85), .34, .26, .3, -.24, .06 + .13, 0);
    ball(g, std('#F0728E', .7), .1, .25, .06 + .1, .02);
  },
  /* キャットタワー：つめとぎの 柱 2本・むらさきの はこ（あな）・いちばん 上の だいと ゆれる ボール */
  tower(g){
    const sisal = std('#E9CFA0', 1), plush = std('#C9B3E8', .95), hole = std('#6E5A92', .9), pom = std('#F0728E', .8), cord = std('#8C7A86', .7);
    rbox(g, plush, .9, .1, .9, 0, .05, 0, .04);
    cyl(g, sisal, .07, .07, 1.36, -.22, .78, -.15, 16);
    cyl(g, sisal, .07, .07, .72, .2, .46, .15, 16);
    rbox(g, plush, .5, .42, .5, .2, 1.03, .15, .06);
    const h = mesh(g, new T.CircleGeometry(.12, 28), hole, .2, 1.01, .402, false); h.rotation.set(0, 0, 0);
    rbox(g, plush, .52, .08, .52, -.22, 1.5, -.15, .035);
    cyl(g, cord, .006, .006, .3, -.44, 1.33, .05, 6);
    ball(g, pom, .06, -.44, 1.17, .05, 1, 1, 1, 14);
  },
  /* ソファ：ピンクの 2人がけ（ひじかけ・せもたれ・ざぶとん 2まい）・木の あし・クリームの クッション */
  sofa(g){
    const body = std('#F2A7A0', .95), seat = std('#F6BDB6', .95), leg = std('#8A5A3B', .8), pillow = std('#FFF3D6', .95);
    for (const x of [-.66, .66]) for (const z of [-.26, .26]) cyl(g, leg, .035, .03, .17, x, .085, z, 12);
    rbox(g, body, 1.5, .24, .74, 0, .29, 0, .06);
    for (const s of [-1, 1]) rbox(g, seat, .66, .13, .6, s * .34, .47, .05, .06);
    rbox(g, body, 1.5, .6, .22, 0, .66, -.27, .09);
    for (const s of [-1, 1]) rbox(g, body, .22, .52, .78, s * .78, .43, 0, .09);
    const p = rbox(g, pillow, .3, .27, .09, -.38, .67, -.12, .05); p.rotation.set(-.25, 0, -.14);
  },
  /* ペットハウス：みずいろの まるい やね（アーチ）・こんの 入り口・ピンクの クッション・てっぺんに きいろの ボール */
  house(g){
    const body = std('#B8D9F2', .85), base = std('#9CC5E8', .85), door = std('#3F5C80', .9), cushion = std('#F3B9C6', .95), top = std('#F5C562', .6);
    rbox(g, base, 1.08, .08, .98, 0, .04, 0, .035);
    const arch = (w, h) => { const s = new T.Shape(), r = w / 2; s.moveTo(-r, 0); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); return s; };   /* 左の かべ（はじめの 線）→ アーチ → 右の かべ（同じ 点を 2回 書かない＝法線が つぶれる） */
    const shell = new T.ExtrudeGeometry(arch(1, .92), { depth:.86, bevelEnabled:true, bevelSize:.03, bevelThickness:.03, bevelSegments:3, curveSegments:28 });
    shell.translate(0, 0, -.43);
    mesh(g, shell, body, 0, .08, 0);
    const dm = mesh(g, new T.ShapeGeometry(arch(.42, .5), 20), door, 0, .085, .462, false); dm.position.z = .462;
    ball(g, cushion, .2, 0, .1, .36, 1, .22, .55);
    ball(g, top, .065, 0, 1.06, 0, 1, 1, 1, 14);
  },
  /* おおきな うえき：しろい はちに おおきな はっぱ 5まい */
  bigplant(g){
    const pot = std('#EDE3D6', .85), rim = std('#E2D5C4', .85), soil = std('#7A5A44', 1), lm = std('#5DAE74', .8), ld = std('#3F8A57', .8);
    cyl(g, pot, .24, .18, .46, 0, .23, 0, 28);
    cyl(g, rim, .27, .27, .07, 0, .46, 0, 28);
    mesh(g, new T.CylinderGeometry(.22, .22, .02, 24), soil, 0, .49, 0, false);
    [[0, .05, 1.1, .3], [1.3, .45, .9, .32], [2.6, .4, .95, .3], [3.9, .5, .85, .3], [5.1, .35, 1, .32]].forEach(([a, tilt, len, wd], i) => {
      const p = new T.Group(); p.position.y = .48; p.rotation.y = a; g.add(p);
      const q = new T.Group(); q.rotation.z = -tilt; p.add(q);
      const leaf = mesh(q, new T.SphereGeometry(.5, 16, 12), i % 2 ? ld : lm, 0, len / 2, 0); leaf.scale.set(wd, len, .1);
    });
  },
};

/* おきもの 1つ（知らない id は null）。かげを おとす・うける は ほかの 家具と 同じ */
export function makeOki(id){
  const f = Object.prototype.hasOwnProperty.call(SHAPES, id) ? SHAPES[id] : null;
  if (!f) return null;
  const g = new T.Group(); g.userData.id = id; f(g);
  return g;
}
export const OKI_SHAPES = Object.keys(SHAPES);
