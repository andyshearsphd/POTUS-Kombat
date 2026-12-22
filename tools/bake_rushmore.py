#!/usr/bin/env python3
"""Makes img/rushmore-scene.jpg, the Mount Rushmore arena's finished sky, granite and carving.

Run it after changing rushmoreRelief or img/rushmore.png, then raise the ?v= on rushmore-scene.jpg in js/stages.js:
  python3 -m http.server 8000        (in this repo, in another window)
  python3 tools/bake_rushmore.py 8000
Needs Playwright (Chromium) and Pillow.
"""
import asyncio, base64, io, sys
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

JS = """async () => { const p = new Image(); p.src = 'img/rushmore.png'; await p.decode(); return STAGES.bakeRushmore(p).toDataURL('image/png'); }"""

async def main(port):
    async with async_playwright() as pw:
        br = await pw.chromium.launch(); pg = await br.new_page()
        await pg.goto(f'http://localhost:{port}/'); await pg.wait_for_function("window.STAGES || typeof STAGES !== 'undefined'")
        png = base64.b64decode((await pg.evaluate(JS)).split(',')[1]); await br.close()
    out = Path(__file__).resolve().parent.parent / 'img' / 'rushmore-scene.jpg'
    Image.open(io.BytesIO(png)).convert('RGB').save(out, quality=92, subsampling=0, optimize=True)
    print(out, out.stat().st_size // 1024, 'KB')

asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else '8000'))
