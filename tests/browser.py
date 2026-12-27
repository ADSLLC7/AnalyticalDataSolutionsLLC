"""Run with Playwright, a local Chromium, and axe-core after regression.mjs."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:3410'
engine = os.getenv('ENGINE','chromium')
output = Path('../evidence') / engine
output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser = getattr(pw, engine).launch(timeout=30000) if engine in ('webkit','firefox') else pw.chromium.launch(executable_path=os.getenv("CHROME_PATH", "/usr/bin/chromium"))
    print(engine,browser.version,flush=True)
    page = browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(25000)
    page.on('pageerror',lambda err:print('JS ERROR',err))
    page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
    for width,height in [(1440,940),(1024,900),(820,1100),(768,1024),(390,844)]:
        page.set_viewport_size(dict(width=width,height=height))
        for path in ['', 'services','about','blog','blog/agentic-ai-enterprise-workflows','careers','careers/fixture-engineer','contact']:
            response=page.goto(base+'/'+path)
            assert response.status==200,(path,response.status)
            page.evaluate('document.fonts.ready')
            page.wait_for_timeout(200)
            assert page.locator('main h1').count()==1,path
            assert page.title() and page.locator('meta[name="description"]').count(),path
            overflow=page.evaluate('document.documentElement.scrollWidth-innerWidth')
            name=(path.replace('/','-') or 'home')+'-'+str(width)
            # Grid tracks can fit while unbreakable brand text intrudes into the next column.
            bounds = page.evaluate("""() => {
              const columns = Array.from(document.querySelector('.footer-grid').children);
              const rects = columns.map(col => {
                const range = document.createRange();
                range.selectNodeContents(col);
                return [...range.getClientRects()].filter(r => r.width && r.height);
              });
              const collisions = [];
              rects.forEach((group,i) => group.forEach(a => {
                if (a.left < -1 || a.right > innerWidth + 1) collisions.push(['edge',i]);
                rects.slice(i+1).forEach((other,j) => {
                  if (other.some(b => a.left < b.right && b.left < a.right &&
                      a.top < b.bottom && b.top < a.bottom)) collisions.push([i,i+1+j]);
                });
              }));
              const logo = columns[0].querySelector('span').getBoundingClientRect();
              const company = columns[1].getBoundingClientRect();
              return {collisions, gap:Math.round(Math.max(company.left-logo.right,company.top-logo.bottom))};
            }""")
            assert len(bounds['collisions'])==0 and bounds['gap']>0 and overflow==0,(name,bounds,overflow)
            print(name,'footer clearance',bounds['gap'],flush=True)
            page.screenshot(path=output/(name+'.png'),full_page=True)
            print(name,'overflow',overflow,flush=True)
            if width in (390,1440) and engine == 'chromium':
                page.add_script_tag(path=os.environ['AXE_PATH'])
                result=page.evaluate("""async()=> (await axe.run(document, { runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
                if result: print('AXE',result,flush=True)
    page.goto(base)
    page.wait_for_timeout(600)
    page.keyboard.press('Tab')
    assert page.locator('.skip').evaluate('e=>e===document.activeElement')
    page.keyboard.press('Enter')
    page.locator('.mk-nav-burger').click()
    page.keyboard.press('Escape')
    assert page.locator('.mk-nav-burger').evaluate('e=>e===document.activeElement')
    page.locator('.mk-nav-burger').click()
    page.locator('.mk-nav-mobile a[href="/careers"]').click()
    page.locator('a[href="/careers/fixture-engineer"]').click()
    for form in ['apply','contact']:
        if form=='contact':
            page.goto(base)
            page.locator('main a[href="/contact"]').first.click()
        page.fill('#'+form+'-name','Synthetic Test')
        page.fill('#'+form+'-email','test@example.invalid')
        if form=='apply':
            page.set_input_files('#apply-resume',dict(name='invalid.xyz',mimeType='text/plain',buffer=b'invalid'))
            page.click('button[type=submit]')
            page.locator('form [role=alert]').wait_for()
            page.set_input_files('#apply-resume',dict(name='synthetic.txt',mimeType='text/plain',buffer=b'Synthetic sample'))
        else:
            page.fill('#contact-message','Local synthetic test only')
        page.click('button[type=submit]')
        page.locator('main [role=status]').wait_for()
        print(form,'success',flush=True)
    browser.close()
