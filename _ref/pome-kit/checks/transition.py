"""Time a normal next-course tap after a 3.3s prefetch window. Delayed image responses model 2 Mbps + 80ms."""
import argparse, asyncio, mimetypes, statistics, shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright

async def sample(browser, root):
    ctx = await browser.new_context(has_touch=True,is_mobile=True,viewport={'width':844,'height':390})
    await ctx.add_init_script("""document.addEventListener('click',e=>{
      if(e.target.closest('#actions button')?.textContent==='次のコースへ')window.tTap=performance.now()
    },true);
    const draw=CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
      const result=draw.call(this,img,...args);
      if(window.tTap && !window.elapsed && img.src?.endsWith('/art/cavern.webp'))window.elapsed=performance.now()-tTap;
      return result;
    }""")
    async def serve(route):
        path=urlparse(route.request.url).path.lstrip('/') or 'index.html'
        f=root/path
        if not f.is_file():
            await route.abort()
            return
        data=f.read_bytes()
        if path.endswith('.webp'):
            await asyncio.sleep(.08+len(data)/250000)
        if path=='game.js':
            data+=b"\nwindow.nearGoal=()=>{const s=run.course.surfaces.find(s=>s.kind==='ground'&&s.x<=run.course.goal&&s.end>=run.course.goal);run.x=run.course.goal;run.y=s.y;run.support=run.course.surfaces.indexOf(s);run.grounded=true;run.vx=run.vy=0};"
        await route.fulfill(body=data,content_type=mimetypes.guess_type(path)[0])
    await ctx.route('https://pome.test/**',serve)
    page=await ctx.new_page()
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    await page.wait_for_timeout(3300)
    await page.evaluate('nearGoal()')
    await page.get_by_role('button',name='次のコースへ').tap()
    await wait_until(page,'window.elapsed>0')
    result=await page.evaluate('Math.round(elapsed)')
    await ctx.close()
    return result

async def main():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        for root in args.roots:
            times=[await sample(browser,root) for i in range(3)]
            print(root,times,'median',statistics.median(times),flush=True)
        await browser.close()
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('roots',type=Path,nargs='*',default=[Path(__file__).resolve().parents[1]/'dist'])
args=parser.parse_args()
asyncio.run(main())
