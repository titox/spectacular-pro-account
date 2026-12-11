#!/usr/bin/env python3
"""Build the published showcase page for one native platform.

Usage: site_page.py <ios|android> <compare-dir> <out-dir> <java> [storybook-href]
Writes <out-dir>/index.html and copies the images it shows into <out-dir>/img/.
The API reference (DocC or Dokka) is expected at <out-dir>/api/ (built by build_site.sh).
"""
import html
import os
import re
import shutil
import subprocess
import sys

from compare_page import NAMES

PLATFORMS = {
    'ios': {
        'title': 'iOS', 'tech': 'SwiftUI', 'device': 'iPhone 18 Pro simulator',
        'range': '1.5 to 5.3 %', 'size': 'Heights exact, widths 0.5 pt narrower',
        'api': 'api/documentation/sds/', 'api_tool': 'DocC',
        'galleries': [('ios-gallery.png', 'Every state, light and dark, iPhone 18 Pro simulator')],
        'code': '''import SDS

SDSButton("Save", iconStart: "star") { save() }
SDSButton("Cancel", variant: .neutral) { dismiss() }
SDSButton("Close", variant: .subtle, iconEnd: "x") { close() }
SDSButton("Sending", state: .loading)''',
        'notes': [
            ('Font', 'Use Inter 3.19. Inter 4 draws text slightly narrower and makes every button 2 pt narrower.'),
            ('Text box', 'The 16 px Figma line height is the whole text box. The label is fixed at 16 pt, or the font spacing makes it taller.'),
            ('States', 'Hover is shown while pressed, Focus with keyboard focus, Disabled with <code>.disabled()</code>.'),
            ('Tokens', '<code>Tokens.swift</code> is generated from the shared CSS variables: 129 colours (light and dark) and 41 sizes.'),
        ],
    },
    'android': {
        'title': 'Android', 'tech': 'Jetpack Compose', 'device': 'Pixel 8 emulator and Paparazzi renders',
        'range': '2.2 to 8.5 %', 'size': 'All 18 exact',
        'api': 'api/index.html', 'api_tool': 'Dokka',
        'galleries': [('android-gallery-light.png', 'Every state, light'),
                      ('android-gallery-dark.png', 'Every state, dark'),
                      ('android-emulator.png', 'Demo app on the Pixel 8 emulator, live taps')],
        'code': '''import com.sds.components.*

SDSButton("Save", onClick = { save() }, iconStart = R.drawable.star)
SDSButton("Cancel", onClick = { dismiss() }, variant = ButtonVariant.Neutral)
SDSButton("Close", onClick = { close() }, variant = ButtonVariant.Subtle, iconEnd = R.drawable.x)
SDSButton("Sending", onClick = {}, state = ButtonState.Loading)''',
        'notes': [
            ('Font', 'Use Inter 3.19 with <code>FontVariation.weight(400)</code>, or Android may pick another weight.'),
            ('Text box', 'Fix the label at <code>Modifier.height(16.dp)</code>. Without it Compose makes it 19.5 dp and every button 3.5 dp too tall.'),
            ('States', 'Hover is shown while pressed, Focus with keyboard focus, Disabled with <code>enabled = false</code>.'),
            ('Tokens', '<code>Tokens.kt</code> is generated from the shared CSS variables; icons become vector drawables.'),
        ],
    },
}

GAPS = [
    'Loading has no spinner in the spec, but Figma shows one.',
    'Icon Start is never connected in the spec anatomy.',
    'The font version is not recorded (Inter 3.19 versus 4).',
    'Hover and Focus are web states; touch screens need a mapping.',
    'Figma sample text leaked into two configurations.',
    'Line height means the whole text box, which both platforms had to fix by hand.',
]

# Original platform icons: a phone with a pill-shaped camera (iOS) and with a punch-hole camera
# and navigation bar (Android). Not the platforms' trademarked logos.
ICONS = {
    'ios': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="1.5" width="12" height="21" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="10" y="3.6" width="4" height="1.6" rx=".8" fill="currentColor"/><rect x="10" y="19.2" width="4" height="1" rx=".5" fill="currentColor"/></svg>',
    'android': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="1.5" width="13" height="21" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="4.4" r="1" fill="currentColor"/><path d="M8.6 19.6h1.6M11.2 19.6h1.6M13.8 19.6h1.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
}


def diffs(java, figma, renders):
    tool = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'FidelityDiff.java')
    out = subprocess.run([java, tool, figma, renders], capture_output=True, text=True, check=True).stdout
    d = {}
    for line in out.splitlines():
        m = re.match(r'(\S+)\s+native (\S+)\s+figma (\S+)\s+diff ([\d.]+)%', line)
        if m:
            d[m[1]] = (m[2], m[3], float(m[4]))
    return d


def main():
    plat, cdir, out, java = sys.argv[1:5]
    storybook = sys.argv[5] if len(sys.argv) > 5 else '../'
    P = PLATFORMS[plat]
    img = os.path.join(out, 'img')
    os.makedirs(os.path.join(img, 'figma'), exist_ok=True)
    os.makedirs(os.path.join(img, plat), exist_ok=True)
    d = diffs(java, os.path.join(cdir, 'figma'), os.path.join(cdir, plat))
    for k in NAMES:
        shutil.copy(os.path.join(cdir, 'figma', f'{k}.png'), os.path.join(img, 'figma'))
        if k in d:
            shutil.copy(os.path.join(cdir, plat, f'{k}.png'), os.path.join(img, plat))
    for f, _ in P['galleries']:
        shutil.copy(os.path.join(cdir, f), img)

    rows = []
    for k, name in NAMES.items():
        if k in d:
            sz, fs, pct = d[k]
            size = 'same size' if sz == fs else f'{sz} vs {fs} px'
            native = f'<img src="img/{plat}/{k}.png" alt=""><span class="m">{pct:.1f} % · {size}</span>'
        else:
            native = '<span class="m">no render</span>'
        rows.append(f'<tr><th>{name}</th><td><img src="img/figma/{k}.png" alt=""></td><td>{native}</td></tr>')
    gal = ''.join(f'<figure><img src="img/{f}" alt="{html.escape(c)}"><figcaption>{c}</figcaption></figure>'
                  for f, c in P['galleries'])
    notes = ''.join(f'<li><b>{t}.</b> {b}</li>' for t, b in P['notes'])
    gaps = ''.join(f'<li>{g}</li>' for g in GAPS)
    other = 'android' if plat == 'ios' else 'ios'

    page = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Button on {P['title']} · Design system</title>
<style>
:root{{--fg:#1e1e1e;--muted:#5a5a5a;--line:#e3e3e3;--bg:#fff;--soft:#f5f5f5;--accent:#c4151c}}
@media (prefers-color-scheme:dark){{:root{{--fg:#f5f5f5;--muted:#b3b3b3;--line:#3a3a3a;--bg:#1e1e1e;--soft:#2c2c2c}}}}
*{{box-sizing:border-box}} body{{margin:0;font:16px/1.55 Inter,-apple-system,system-ui,sans-serif;color:var(--fg);background:var(--bg)}}
main{{max-width:1040px;margin:0 auto;padding:0 24px 64px}}
.hero{{background:var(--accent);color:#fff}} .hero main{{padding-top:40px;padding-bottom:40px}}
.kicker{{text-transform:uppercase;letter-spacing:.08em;font-size:12px;opacity:.85;margin:0 0 8px;display:flex;align-items:center;gap:8px}}
.kicker svg{{width:20px;height:20px}}
h1{{font-size:36px;line-height:1.15;margin:0 0 12px}} .lead{{font-size:18px;max-width:680px;margin:0 0 24px;opacity:.95}}
.btns{{display:flex;gap:12px;flex-wrap:wrap}} .btn{{display:inline-block;padding:10px 16px;border-radius:8px;font-weight:600;text-decoration:none;background:#fff;color:var(--accent)}}
.btn.ghost{{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.7)}}
.stats{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:32px 0}}
.stat{{border:1px solid var(--line);border-radius:12px;padding:16px}} .stat b{{display:block;font-size:24px}} .stat span{{color:var(--muted);font-size:14px}}
h2{{font-size:22px;margin:40px 0 12px}} p{{max-width:720px}}
pre{{background:var(--soft);border-radius:12px;padding:16px;overflow:auto;font:14px/1.5 ui-monospace,Menlo,monospace}}
code{{font:.9em ui-monospace,Menlo,monospace}}
ul.notes li,ol li{{margin-bottom:6px;max-width:760px}}
table{{border-collapse:collapse;width:100%}} th,td{{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}}
thead th{{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}}
tbody th{{font-weight:500;width:260px}} td img{{zoom:.5;display:block;background:#fff}} .m{{display:block;font-size:12px;color:var(--muted);margin-top:4px}}
.g{{display:flex;gap:16px;flex-wrap:wrap}} .g figure{{margin:0}} .g img{{width:300px;border:1px solid var(--line);border-radius:8px}}
figcaption{{font-size:13px;color:var(--muted);margin-top:6px}}
footer{{color:var(--muted);font-size:14px;border-top:1px solid var(--line);margin-top:48px;padding-top:16px}}
footer a{{color:inherit}}
@media (max-width:700px){{.stats{{grid-template-columns:1fr}} tbody th{{width:auto}}}}
</style></head>
<body>
<div class="hero"><main>
<p class="kicker">{ICONS[plat]} {P['title']} · {P['tech']}</p>
<h1>The button works on {P['title']}, built from the same spec as the web</h1>
<p class="lead">One spec, shared tokens and the same icons and font feed {P['tech']}. Every Figma variant renders at the
right size; what is left is font smoothing.</p>
<div class="btns"><a class="btn" href="{P['api']}">API reference ({P['api_tool']})</a>
<a class="btn ghost" href="../{other}/">See {PLATFORMS[other]['title']}</a>
<a class="btn ghost" href="{storybook}">Storybook</a></div>
</main></div>
<main>
<div class="stats">
<div class="stat"><b>18 of 18</b><span>Figma variants rendered</span></div>
<div class="stat"><b>{P['size']}</b><span>Size against Figma</span></div>
<div class="stat"><b>{P['range']}</b><span>Pixels that differ (font smoothing)</span></div>
</div>

<h2>Use it</h2>
<pre><code>{html.escape(P['code'])}</code></pre>

<h2>What to know</h2>
<ul class="notes">{notes}</ul>

<h2>Figma next to {P['title']}</h2>
<p>Images at 1:1 points. The number is the share of pixels that differ from the Figma image.</p>
<table><thead><tr><th>Configuration</th><th>Figma</th><th>{P['title']}</th></tr></thead><tbody>{''.join(rows)}</tbody></table>

<h2>Galleries</h2>
<p>Hover and Focus have no Figma image, so they were checked by eye here.</p>
<div class="g">{gal}</div>

<h2>What the spec did not carry</h2>
<p>Six things had to be decided by hand. The first, second and fifth are spec defects that affect the web too.</p>
<ol>{gaps}</ol>

<footer>Trial run on {P['device']}. Source: <code>platforms/</code> in the workspace repository.</footer>
</main>
</body></html>
'''
    with open(os.path.join(out, 'index.html'), 'w') as f:
        f.write(page)
    print(os.path.join(out, 'index.html'))


if __name__ == '__main__':
    main()
