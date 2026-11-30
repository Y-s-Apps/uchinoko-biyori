"""Exercise anonymous play and the documented iframe integration with the real static files."""
import argparse
import asyncio
import os
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1] / 'dist'


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        if path.startswith('/games/pome/'):
            path=path[len('/games/pome'):]
        return super().translate_path(path)

    def log_message(self, *args):
        pass


@contextmanager
def serve():
    http = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT)))
    thread = Thread(target=http.serve_forever, daemon=True)
    thread.start()
    try:
        yield f'http://127.0.0.1:{http.server_port}/'
    finally:
        http.shutdown()
        http.server_close()
        thread.join()


async def journey(browser, url, embedded=False, denied=False):
    context = await browser.new_context(is_mobile=True, has_touch=True, viewport={'width':844,'height':390})
    assert not await context.cookies()
    await context.add_init_script("""window.policyErrors=[];document.addEventListener('securitypolicyviolation',
        e=>window.policyErrors.push(e.effectiveDirective));""")
    if denied:
        await context.add_init_script("""Object.defineProperty(window,'localStorage',{get(){
            throw new DOMException('unavailable','SecurityError')}})""")
    page=await context.new_page()
    errors, requests=[],[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('request',lambda req:requests.append((req.method,urlsplit(req.url).netloc)))
    if embedded:
        await page.route(url+'host.html',lambda r:r.fulfill(content_type='text/html',
            body=f'<meta name="viewport" content="width=device-width,initial-scale=1"><style>*{{margin:0}}iframe{{width:100vw;height:100dvh;border:0}}</style><iframe src="{url}" title="ポメと風の帰り道" allow="fullscreen" allowfullscreen></iframe>'))
        await page.goto(url+'host.html')
        frame=page.frames[1]
    else:
        await page.goto(url)
        frame=page.main_frame
    await frame.locator('#help').tap()
    await frame.get_by_role('button',name='タイトルへ').tap()
    await frame.locator('#choose').tap()
    await frame.locator('[data-world="1"]').tap()
    assert await frame.locator('[data-course="1-1"]').is_disabled()
    await frame.get_by_role('button',name='ワールド選択へ').tap()
    await frame.get_by_role('button',name='タイトルへ').tap()
    await frame.locator('#begin').tap()
    if not embedded:
        cdp=await context.new_cdp_session(page)
        async def point(selector,pointer):
            box=await frame.locator(selector).bounding_box()
            return {'id':pointer,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2}
        left=await point('#left',1)
        right=await point('#right',1)
        jump=await point('#jump',2)
        async def contacts(kind,points):
            await cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
        await contacts('touchStart',[right])
        await contacts('touchStart',[right,jump])
        await contacts('touchMove',[left,jump])
        await frame.locator('#left.held').wait_for()
        await frame.locator('#jump.held').wait_for()
        await contacts('touchMove',[{**left,'y':left['y']-120},jump])
        await frame.locator('#pad .held').wait_for(state='hidden',timeout=3000)
        assert await frame.locator('#jump.held').count()
        await contacts('touchCancel',[])
        await frame.locator('.controls .held').wait_for(state='hidden',timeout=3000)
    await frame.locator('#jump').tap()
    await frame.locator('#pause').tap()
    await frame.get_by_role('button',name='つづける').tap()
    assert await frame.evaluate("document.querySelector('#hudnum').textContent==='1-1' && !document.querySelector('#dialog').open")
    assert not await frame.evaluate('window.policyErrors'),await frame.evaluate('window.policyErrors')
    assert not errors,errors
    assert all(m=='GET' and origin==urlsplit(url).netloc for m,origin in requests),requests
    print('PASS',url,'embedded' if embedded else 'direct','storage denied' if denied else 'fresh profile',len(requests),'requests',flush=True)
    await context.close()


async def storage_contract(browser,url):
    context=await browser.new_context(has_touch=True,viewport={'width':844,'height':390})
    page=await context.new_page()
    await page.goto(url)
    await page.evaluate("localStorage.setItem('pome.courses','broken')")
    await page.reload()
    assert await page.locator('#begin').inner_text()=='はじめから'
    # Last aggregate writer wins, but both course-specific completion records survive.
    await page.evaluate("""() => {
        localStorage.setItem('pome.clear.1-1','true');
        localStorage.setItem('pome.clear.1-2','true');
        localStorage.setItem('pome.courses',JSON.stringify(['1-2','unrecognised',123]));
    }""")
    await page.reload()
    assert await page.locator('#begin').get_attribute('aria-label')=='つづきから 1-3'
    await page.locator('#choose').tap()
    await page.locator('[data-world="1"]').tap()
    assert await page.locator('[data-course="1-1"]').is_enabled()
    assert await page.locator('[data-course="1-2"]').is_enabled()
    assert await page.locator('[data-course="1-3"]').is_disabled()
    await context.close()
    print('PASS damaged aggregate, independent completions, IDs outside campaign ignored',flush=True)


async def main(url):
    async with async_playwright() as pw:
        proxy_key=os.environ.get('POME_TEST_PROXY_SPKI')
        flags=['--ignore-certificate-errors-spki-list='+proxy_key] if proxy_key else []
        browser=await pw.chromium.launch(executable_path=shutil.which('chromium'),args=flags)
        with serve() as local:
            await journey(browser,local)
            await journey(browser,local,denied=True)
            await journey(browser,local+'games/pome/',embedded=True)
            await storage_contract(browser,local)
        if url:
            await journey(browser,url)
        await browser.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--public-url')
    asyncio.run(main(parser.parse_args().public_url))
