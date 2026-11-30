"""Check fortress backdrop coverage while moving, turning, and fighting at phone widths."""
import asyncio
import mimetypes
import os
import shutil
from pathlib import Path
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

root = Path(__file__).resolve().parents[1] / 'dist'


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        page = await browser.new_page(has_touch=True, viewport={'width': 932, 'height': 430})

        async def serve(route):
            name = urlsplit(route.request.url).path.lstrip('/')
            if not name:
                return await route.fulfill(content_type='text/html', body='<body style="margin:0"><canvas></canvas>')
            file = root / name
            await route.fulfill(content_type=mimetypes.guess_type(name)[0], body=file.read_bytes())

        await page.route('https://pome.test/**', serve)
        await page.goto('https://pome.test/')
        results = await page.evaluate("""async () => {
          const {courses} = await import('./courses.js');
          const {newRun} = await import('./physics.js');
          const {renderer, prepareBackground} = await import('./render.js');
          const canvas = document.querySelector('canvas');
          const view = renderer(canvas), ctx = canvas.getContext('2d');
          if (!await prepareBackground('fortress')) throw Error('missing fortress art');
          const drawImage = ctx.drawImage.bind(ctx);
          let images = [];
          ctx.drawImage = (img, ...args) => {
            if (img.src?.endsWith('/fortress.webp')) {
              const [x,y,w,h] = args.slice(4);
              const transform = ctx.getTransform();
              const left = transform.transformPoint({x,y});
              const right = transform.transformPoint({x:x+w,y:y+h});
              images.push([Math.min(left.x,right.x),left.y,Math.max(left.x,right.x),right.y]);
            }
            drawImage(img, ...args);
          };
          const results = [];
          const forts = courses.filter(c => c.art === 'fortress');
          if (forts.length !== 8) throw Error('expected eight fortresses');
          for (const [width,height] of [[667,375],[844,390],[915,412]]) {
            canvas.style.width = width+'px';
            canvas.style.height = height+'px';
            let frames = 0, errors = 0, splitAt = null;
            for (const course of forts) {
              const run = newRun(course);
              view.reset();
              const paint = x => {
                images = [];
                run.x=x; run.time+=1/60; run.keeper.time+=1/60;
                view.draw(run);
                frames++;
                const [l,t,r,b] = images[0] || [];
                if (images.length !== 1 || !images[0]?.every(Number.isInteger)
                    || l>0 || t>0 || r<canvas.width || b<canvas.height) errors++;
                if (course.id==='6-4' && images.length>1 && r>0 && r<canvas.width && !Number.isInteger(r)) splitAt ??= r;
                return images[0];
              };
              for (const x of [0,course.arena.entry-80,course.arena.gate,course.end]) {
                view.reset(); paint(x);
              }
              if (course.id !== '6-4') continue;
              run.keeper.active=true; run.y=course.arena.floor;
              view.reset();
              for (let x=course.arena.entry-80;x<=course.arena.gate;x++) paint(x);
              for (let x=course.arena.gate;x>=course.arena.entry;x--) paint(x);
              const atRest=JSON.stringify(paint(course.arena.entry));
              for (let i=0;i<60;i++) {
                if (JSON.stringify(paint(course.arena.entry))!==atRest) throw Error('wall moved at rest');
              }
            }
            results.push({width,height,frames,errors,splitAt});
          }
          return results;
        }""")
        await browser.close()
        print(results, flush=True)
        assert all(row['errors'] == 0 for row in results), 'Backdrop must cover every frame with one integer-aligned image'


asyncio.run(main())
