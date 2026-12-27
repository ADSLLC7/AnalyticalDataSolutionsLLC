"""Exercise authenticated CMS entry points against a local synthetic store."""
import os
import secrets
import subprocess
from playwright.sync_api import sync_playwright

password = secrets.token_hex()
base = 'http://127.0.0.1:3455'
server = subprocess.Popen(
    ['node', 'node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3455'],
    env=dict(PATH=os.environ['PATH'], NEXT_TELEMETRY_DISABLED='1',
             ADMIN_USER='test', ADMIN_PASS=password, ADS_FIXTURES='1'),
)
try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv('CHROME_PATH', '/usr/bin/chromium'))
        page = browser.new_page(http_credentials={
            'username': 'test', 'password': password, 'origin': base,
        })
        page.set_default_timeout(25000)
        assert server.poll() is None
        page.goto(base + '/dashboard/jobs')
        page.get_by_text('Data engineer (synthetic)', exact=True).first.wait_for()
        page.get_by_text('New posting', exact=True).click()
        page.locator('#job-title').fill('Synthetic test')
        page.get_by_label('Close editor').click()
        page.locator('nav a[href="/dashboard/applicants"]').click()
        page.locator('a[download]').first.wait_for()
        with page.expect_download() as item:
            page.locator('a[download]').first.click()
        assert item.value.path().read_bytes() in [b'Synthetic sample', b'Synthetic file']
        page.locator('nav a[href="/dashboard/posts"]').click()
        page.get_by_text('When a daily report misses a file', exact=True).first.wait_for()
        print('PASS authenticated CMS jobs, editor, applicant list, download, blog')
        browser.close()
finally:
    server.terminate()
    server.wait()
