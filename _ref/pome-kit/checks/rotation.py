"""Repeat a portrait interruption with live touch input and intermediate toolbar heights."""
import argparse
import asyncio
import mimetypes
import shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright

async def serve_game(context, root):
    async def serve(route):
        name = urlparse(route.request.url).path.lstrip('/') or 'index.html'
        target = root / name
        if not target.is_file():
            return await route.abort()
        body = target.read_bytes()
        if name == 'render.js':
            body = body.replace(b'const lo=Math.round(cam)', b'window.leftEdge=Math.round(cam);const lo=Math.round(cam)')
        if name == 'game.js':
            body += b"""
            window.rotationState=()=>({mode,time:run?.time,x:run?.x,y:run?.y,cam:window.leftEdge,
              direction:input.direction,jump:input.jump,hp:run?.keeper?.hp,duelTime:run?.keeper?.time});
            window.setupBattle=()=>{start(courses.findIndex(c=>c.id==='4-4'));run.x=run.course.arena.entry+5;screen.reset();screen.draw(run)};
            """
        await route.fulfill(body=body, content_type=mimetypes.guess_type(name)[0])
    await context.route('https://pome.test/**',serve)

async def check(browser, root):
    context = await browser.new_context(has_touch=True, is_mobile=True, viewport={'width':844,'height':390})
    page = await context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    await serve_game(context,root)
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    cdp = await context.new_cdp_session(page)
    async def hold(selectors):
        points=[]
        for finger,selector in enumerate(selectors,1):
            box=await page.locator(selector).bounding_box()
            points.append({'id':finger,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2})
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':points})
    async def resize(w,h):
        await page.set_viewport_size({'width':w,'height':h})
        await page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    failures=[]
    for scene in ['grass','boss']:
        if scene=='boss':
            await page.evaluate('setupBattle()')
        await hold(['#right','#jump'])
        await wait_until(page,'rotationState().x>290 && rotationState().direction===1 && rotationState().jump')
        await resize(390,844)
        await page.locator('#rotate').wait_for()
        paused=await page.evaluate('rotationState()')
        assert paused['mode']=='pause' and not paused['direction'] and not paused['jump'],paused
        if scene=='boss':
            assert paused['duelTime']>0
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        for _ in range(2):
            await resize(931,225)
            await resize(844,390)
            await resize(390,844)
        await resize(844,390)
        after=await page.evaluate('rotationState()')
        if abs(after['cam']-paused['cam'])>1:
            failures.append(f"{scene} camera moved {paused['cam']} -> {after['cam']}")
        for key in ['time','x','y','hp','duelTime','mode','jump','direction']:
            assert after[key]==paused[key],(key,after,paused)
        await page.evaluate("window.resumeNode=[...document.querySelectorAll('#actions button')][0]")
        await resize(844,358)
        if not await page.evaluate('resumeNode===document.querySelector("#actions button")'):
            failures.append(scene+' resume button replaced during toolbar resize')
        await resize(844,390)
        await page.get_by_role('button',name='つづける').tap()
        await wait_until(page,"rotationState().mode==='play'")
        assert not await page.evaluate('rotationState().jump || rotationState().direction')
    await context.close()
    assert not errors and not failures,(errors,failures)
    print('PASS repeat portrait rotations, frozen encounter, camera framing, stable resume and independent inputs')

async def check_lock(browser,root,scenario):
    # Exercise the site's policy paths with controlled OS lock responses.
    # Fullscreen requests and exits still use the browser's real gesture-gated API.
    context=await browser.new_context(has_touch=True,is_mobile=True,viewport={'width':844,'height':390})
    await serve_game(context,root)
    await context.add_init_script("""
    window.requests=[];window.releases=0;
    const scenario='SCENARIO';
    Object.defineProperties(screen.orientation,{
      lock:{value:scenario==='absent'?undefined:async direction=>{
        requests.push(direction);
        if(scenario==='inline'||(scenario==='fullscreen'&&document.fullscreenElement))return;
        throw new DOMException('Policy test','SecurityError');
      }},
      unlock:{value:()=>{releases++}}
    });
    """.replace('SCENARIO',scenario))
    page=await context.new_page()
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    await page.locator('#pause').tap()
    assert not await page.evaluate('!!document.fullscreenElement')
    await page.get_by_role('button',name='つづける').wait_for()
    option=page.get_by_role('button',name='全画面で横向きに固定')
    if scenario in ('inline','absent'):
        assert not await option.is_visible()
        assert await page.evaluate('requests')==(['landscape'] if scenario=='inline' else [])
    else:
        await option.tap()
        if scenario=='fullscreen':
            await wait_until(page,"document.fullscreenElement && requests.length===2")
            await page.get_by_role('button',name='つづける').tap(timeout=4000)
            await page.evaluate('document.exitFullscreen()')
            await wait_until(page,"rotationState().mode==='pause'")
        else:
            await wait_until(page,"!document.fullscreenElement && requests.length===2")
            assert await page.locator('#lock-note').is_visible()
    await page.get_by_role('button',name='タイトルへ').tap()
    if scenario=='inline':
        assert await page.evaluate('releases===1')
    await context.close()
    print('PASS landscape lock path',scenario)

async def main(root):
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        await check(browser,root)
        for scenario in ["absent","inline","fullscreen","denied"]:
            await check_lock(browser,root,scenario)
        await browser.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('root',type=Path,nargs='?',default=Path(__file__).resolve().parents[1]/'dist')
    asyncio.run(main(parser.parse_args().root))
