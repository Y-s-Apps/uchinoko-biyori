"""Touch emulation for campaign routes from checks/campaign.mjs. Requires Python Playwright and Chromium."""
import argparse, asyncio, json, mimetypes, os, shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright
root = Path(__file__).resolve().parents[1] / 'dist'
parser = argparse.ArgumentParser(description='Replay the routes from campaign.mjs with two Chromium touch contacts.')
parser.add_argument('routes', type=Path)
parser.add_argument('--screenshots', type=Path)
args = parser.parse_args()
routes = json.loads(args.routes.read_text())
assert set(routes) == {f'{w}-{c}' for w in range(1, 9) for c in range(1, 5)}
work = args.screenshots
if work:
    work.mkdir(parents=True, exist_ok=True)

async def test():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'), headless=True, args=['--no-sandbox'])
        ctx = await b.new_context(has_touch=True, is_mobile=True, viewport={'width': 844, 'height': 390})
        await ctx.add_init_script("(()=>{\n  const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);\n  let cb=null,id=0,clock=1000;\n  window.requestAnimationFrame=f=>{if(f.name!=='loop'&&f.name!=='walk')return raf(f);cb=f;return --id};\n  window.cancelAnimationFrame=n=>{if(n===id)cb=null;else if(n>0)caf(n)};\n  window.elapse=(ticks)=>{for(let i=0;i<ticks;i+=6){const f=cb;cb=null;clock+=50.00000003;if(f)f(clock)}};\n  })()")
        page = await ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))

        async def route(r):
            name = urlparse(r.request.url).path.lstrip('/') or 'index.html'
            f = root / name
            if not f.is_file():
                return await r.abort()
            data = f.read_bytes()
            if name == 'game.js':
                data += b'\nwindow.state=()=>({mode,id:run?.course.id,x:run?.x,vx:run?.vx,skidding:run?.skidding,y:run?.y,t:run?.time,returns:run?.returns,recovery:run?.recovery,picked:run?.picked.size,hp:run?.keeper?.hp,bossName:run?.course.arena?.name,duel:run?.keeper?.active,direction:input.direction,jump:input.jump,wind:run?.wind,grounded:run?.grounded,foot:run?.surfaces[run.support]?.kind});'
            await r.fulfill(body=data, content_type=mimetypes.guess_type(str(f))[0])
        await ctx.route('https://pome.test/**', route)
        await page.goto('https://pome.test/')
        await wait_until(page,'typeof state==="function"')
        cdp = await ctx.new_cdp_session(page)
        held = {}

        async def touch(pid, sel):
            if sel:
                box = await page.locator(sel).bounding_box()
                assert box, sel
                held[pid] = {'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2, 'id': pid}
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': list(held.values())})
            else:
                finger = held.pop(pid)
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [finger]})

        async def tap(sel):
            await touch(3, sel)
            await touch(3, None)
        # Reach both surfaces through the real movement pad, then release at full speed.
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['6-1']))")
        for ticks, minimum, maximum in [(84,12,14),(174,80,83)]:
            await page.reload()
            await tap('#choose')
            await page.get_by_role('button',name='ワールド 5〜8 へ').tap()
            await tap('[data-world="6"]')
            await tap('[data-course="6-1"]')
            await page.evaluate('elapse(6)')
            await touch(1,'#right')
            await page.evaluate('ticks=>elapse(ticks)',ticks)
            start=await page.evaluate('state()')
            assert start['vx']==177, start
            await touch(1,None)
            await page.evaluate('elapse(6)')
            assert (await page.evaluate('state().skidding')) == (minimum>14)
            await page.evaluate('elapse(120)')
            stop=await page.evaluate('state()')
            assert stop['vx']==0 and minimum<stop['x']-start['x']<maximum, (start,stop)
        print('PASS 6-1 touch release on snow and ice',flush=True)
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['2-2']))")
        await page.reload()
        await tap('#choose')
        await tap('[data-world="2"]')
        assert await page.locator('[data-course="2-1"]').is_disabled()
        await tap('[data-course="2-2"]')
        await touch(1, '#right')
        await page.evaluate('elapse(174)')
        assert await page.evaluate('state().wind')
        await touch(1, None)
        await touch(2, '#jump')
        await page.evaluate('elapse(120)')
        high = await page.evaluate('state().y')
        await touch(2, None)
        await page.evaluate('elapse(144)')
        low = await page.evaluate('state().y')
        await touch(2, '#jump')
        await page.evaluate('elapse(48)')
        risen = await page.evaluate('state().y')
        assert low > high and risen < low, (high, low, risen)
        await touch(1, '#right')
        await page.set_viewport_size({'width': 390, 'height': 844})
        await wait_until(page,"state().mode==='pause' && state().direction===0 && !state().jump")
        for pid in list(held):
            await touch(pid, None)
        await page.set_viewport_size({'width': 844, 'height': 390})
        await page.get_by_role('button', name='つづける').tap()
        await touch(1, '#right')
        await touch(2, '#jump')
        await page.evaluate("window.dispatchEvent(new Event('pagehide'))")
        assert await page.evaluate("state().mode==='pause' && !state().jump && state().direction===0")
        for pid in list(held):
            await touch(pid, None)
        await page.get_by_role('button', name='つづける').tap()
        await page.reload()
        await tap('#begin')
        assert await page.evaluate("state().id==='1-1'")
        await page.evaluate('localStorage.clear()')
        await page.reload()
        await tap('#begin')
        print('PASS legacy save, locked menu, wind release and repress, rotation and pagehide', flush=True)
        # Replay the two reported paths before testing the normal complete campaign.
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['2-1']))")
        await page.reload()
        await tap('#choose')
        await tap('[data-world="2"]')
        await tap('[data-course="2-1"]')
        await page.evaluate('elapse(6)')
        await touch(1, '#right')
        await page.evaluate('elapse(408)')
        assert await page.evaluate("state().x>645 && state().grounded && state().returns===0")
        await page.evaluate('elapse(54)')
        await touch(2, '#jump')
        await page.evaluate('elapse(66)')
        await touch(2, None)
        await touch(1, None)
        await page.evaluate('elapse(48)')
        assert await page.evaluate("state().foot==='flower'")
        await touch(1, '#left')
        await page.evaluate('elapse(174)')
        assert await page.evaluate("state().x<645 && state().foot==='ground' && state().returns===0")
        await touch(1, None)
        print('PASS 2-1 crest with no jump and first flower reverse drop without penalty', flush=True)
        async def open_cleared(course):
            world = course.split('-')[0]
            await page.evaluate("id=>localStorage.setItem('pome.courses',JSON.stringify([id]))",course)
            await page.reload()
            await tap('#choose')
            if int(world)>4:
                await page.get_by_role('button',name='ワールド 5〜8 へ').tap()
            await tap(f'[data-world="{world}"]')
            await tap(f'[data-course="{course}"]')
            await page.evaluate('elapse(6)')

        await open_cleared('1-2')
        previous = (0,0)
        for movement, jump in routes['1-2']['actions']:
            if movement != previous[0]:
                await touch(1,'#right' if movement else None)
            if jump != previous[1]:
                await touch(2,'#jump' if jump else None)
            previous = movement,jump
            await page.evaluate('n=>elapse(n)',routes['1-2']['frames'])
            if await page.evaluate("state().foot==='crumble'"):
                break
        assert await page.evaluate("state().foot==='crumble'")
        for pid in list(held):
            await touch(pid,None)
        await page.evaluate('elapse(48)')
        assert await page.evaluate("state().foot==='crumble'")
        if work:
            await page.screenshot(path=str(work/'cracking-board.png'))
        await page.evaluate('elapse(48)')
        assert await page.evaluate("!state().grounded && state().returns===0")
        await page.evaluate('elapse(180)')
        assert await page.evaluate("state().foot==='ground' && state().returns===1")
        print('PASS 1-2 board warning, collapse and safe recovery',flush=True)
        await open_cleared('5-3')
        await touch(1,'#right')
        await page.evaluate('elapse(168)')
        await touch(2,'#jump')
        await page.evaluate('elapse(66)')
        await touch(2,None)
        await touch(1,None)
        await page.evaluate('elapse(48)')
        on_lift = await page.evaluate('state()')
        assert on_lift['foot']=='lift'
        for _ in range(8):
            await page.evaluate('elapse(48)')
            assert await page.evaluate("state().foot==='lift' && state().returns===0")
        for button in ['#left','#right']:
            await touch(1,button)
            await page.evaluate('elapse(24)')
            await touch(1,None)
            assert await page.evaluate("state().foot==='lift'")
        await touch(2,'#jump')
        await page.evaluate('elapse(12)')
        assert await page.evaluate('!state().grounded')
        await touch(2,None)
        await open_cleared('8-1')
        await touch(1,'#right')
        await page.evaluate('elapse(246)')
        await touch(2,'#jump')
        await page.evaluate('elapse(30)')
        await touch(2,None)
        await page.evaluate('elapse(30)')
        await touch(1,None)
        await page.evaluate('elapse(72)')
        await touch(1,'#right')
        await page.evaluate('elapse(24)')
        await touch(1,None)
        assert await page.evaluate("state().grounded && state().x===521 && state().recovery>0")
        await page.evaluate('elapse(72)')
        for _ in range(30):
            await page.evaluate('elapse(36)')
            assert await page.evaluate("state().recovery===0 && state().x===521 && state().returns===0")
        print('PASS 5-3 board, ride, turn and jump; 8-1 safe hands-off recovery',flush=True)
        await page.evaluate('localStorage.clear()')
        await page.reload()
        await tap('#begin')
        for id in sorted(routes):
            r = routes[id]
            s = await page.evaluate('state()')
            assert s['id'] == id, (id, s, errors)
            await page.evaluate('elapse(6)')
            last = (0, 0)
            n = 0
            actions = r['actions']
            saw_duel = False
            for i, action in enumerate(actions):
                d, j = action
                if d != last[0]:
                    if last[0]:
                        await touch(1,None)
                    if d:
                        await touch(1,'#right' if d>0 else '#left')
                if j != last[1]:
                    await touch(2, '#jump' if j else None)
                last = (d, j)
                n += r['frames']
                if id.endswith('-4') or i + 1 == len(actions) or actions[i + 1] != action or i == len(actions) // 2:
                    await page.evaluate('n=>elapse(n)', n)
                    n = 0
                if work and i == len(actions) // 2 and (id in ['1-2', '3-3', '4-4', '5-3', '6-2', '7-2', '7-3', '8-4']):
                    await page.screenshot(path=str(work / ('campaign-' + id + '.png')))
                if id.endswith('-4') and (n == 0) and not saw_duel:
                    battle = await page.evaluate('state()')
                    if battle.get('duel') and battle.get('hp',0)>0:
                        saw_duel = True
                        for width,height in [(320,180),(568,320),(844,390)]:
                            await page.set_viewport_size({'width':width,'height':height})
                            assert await page.evaluate("""name => {
                              const el=id=>document.querySelector(id), box=id=>el(id).getBoundingClientRect();
                              const canvas=box('#worldcanvas'), frame=box('#game'), intro=box('#duel');
                              const range=document.createRange();
                              range.selectNodeContents(el('#keeper-name'));
                              const text=range.getBoundingClientRect();
                              return canvas.top===frame.top && canvas.height===frame.height && canvas.width===frame.width
                                && !el('#duel').hidden && el('#keeper-name').textContent===name
                                && text.width>0 && text.left>=intro.left && text.right<=intro.right
                                && box('#keeper-tip').bottom<=intro.bottom && intro.right<=box('#pause').left
                                && !el('#hint').textContent;
                            }""",battle['bossName']), (id,width,height,'full-size canvas and unabridged introduction')
                        if work:
                            await page.screenshot(path=str(work/('boss-'+id+'.png')))
            for finger in list(held):
                await touch(finger, None)
            s = await page.evaluate('state()')
            assert s['mode'] in ('clear', 'homeward') and s['returns'] == 0, (id, s, errors)
            if id.endswith('-4'):
                assert saw_duel and s['hp']==0, (id,s)
            print('TOUCH PASS', id, s['t'], s['picked'], flush=True)
            if id != '8-4':
                await tap('#actions button:first-child')
            else:
                await page.evaluate('elapse(300)')
                assert await page.locator('#ending').is_visible()
                if work:
                    await page.screenshot(path=str(work / 'campaign-ending.png'))
                await tap('#endcourses')
                assert await page.locator('[data-world="8"]').is_visible()
                await tap('[data-world="8"]')
                await tap('[data-course="8-4"]')
                assert await page.evaluate("state().id==='8-4' && state().mode==='play'")
        saved = await page.evaluate("JSON.parse(localStorage.getItem('pome.courses'))")
        assert len(saved) == 32 and len(set(saved)) == 32 and (not errors), (len(saved), errors)
        print('PASS ending, all 32 saved, W8 replay. Page errors:', errors, flush=True)
        await b.close()
asyncio.run(test())
