// ためしの わくの スクリプト（ES モジュール。script-src 'self'）。けっかを 親の ページへ 知らせる（親が 中を 読めない ときの ため）
import { answer } from './mod.js';
const mark = document.getElementById('mark'), pic = document.getElementById('pic');
const who = document.URL.endsWith('/') ? 'dir' : 'file';
let store = 'だめ';
try { localStorage.setItem('uchinoko-probe:frame', String(Date.now())); store = localStorage.getItem('uchinoko-probe:frame') ? 'できる' : 'だめ'; } catch (e) { store = 'だめ（' + e.name + '）'; }
let keys = 0, taps = 0;
function report(){
  const css = getComputedStyle(mark).color === 'rgb(240, 198, 116)';
  mark.textContent = 'わくの 中：スクリプト ○（' + answer + '）';
  try { parent.postMessage({ probe: who, module: answer === 32, css, img: pic.complete && pic.naturalWidth === 64, store, keys, taps,
    size: innerWidth + '×' + innerHeight, origin: String(self.origin) }, '*'); } catch (e) {}
}
pic.addEventListener('load', report); pic.addEventListener('error', report);
document.addEventListener('keydown', () => { keys++; report(); });
document.getElementById('tap').addEventListener('click', () => { taps++; report(); });
report(); setTimeout(report, 800);
