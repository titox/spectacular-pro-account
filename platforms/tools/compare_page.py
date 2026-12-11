#!/usr/bin/env python3
"""Build platforms/compare/index.html: Figma, iOS and Android Button renders side by side.

Usage: compare_page.py <compare-dir> <java>
<compare-dir> holds figma/, ios/ and android/ (one PNG per Figma node id) and optionally
ios-gallery.png, android-gallery-light.png, android-gallery-dark.png. <java> is a JDK 17+ java binary.
"""
import os
import re
import subprocess
import sys

NAMES = {
    "4185-3779": "Primary · Default · Medium", "4185-3787": "Primary · Disabled · Medium",
    "4185-3791": "Neutral · Default · Medium", "4185-3799": "Neutral · Disabled · Medium",
    "4185-3803": "Subtle · Default · Medium", "4185-3811": "Subtle · Disabled · Medium",
    "4185-3815": "Primary · Default · Small", "4185-3823": "Primary · Disabled · Small",
    "4185-3827": "Neutral · Default · Small", "4185-3835": "Neutral · Disabled · Small",
    "4185-3839": "Subtle · Default · Small", "4185-3847": "Subtle · Disabled · Small",
    "3065-15695": "Primary · Loading · Medium", "3065-15702": "Neutral · Loading · Medium",
    "3065-15709": "Subtle · Loading · Medium", "3065-15716": "Primary · Loading · Small",
    "3065-15723": "Neutral · Loading · Small", "3065-15730": "Subtle · Loading · Small",
}


def diffs(java, tool, figma, renders):
    out = subprocess.run([java, tool, figma, renders], capture_output=True, text=True, check=True).stdout
    d = {}
    for line in out.splitlines():
        m = re.match(r'(\S+)\s+native (\S+)\s+figma (\S+)\s+diff ([\d.]+)%', line)
        if m:
            d[m[1]] = (m[2], m[3], float(m[4]))
    return d


def main():
    cdir, java = sys.argv[1], sys.argv[2]
    tool = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'FidelityDiff.java')
    p = lambda *a: os.path.join(cdir, *a)
    ios = diffs(java, tool, p('figma'), p('ios'))
    an = diffs(java, tool, p('figma'), p('android'))

    def cell(folder, d, k):
        if k not in d:
            return '<td>no render</td>'
        sz, fs, pct = d[k]
        size = 'same size' if sz == fs else f'{sz} px vs {fs} px'
        return f'<td><img src="{folder}/{k}.png"><div class="m">{pct:.1f}% · {size}</div></td>'

    rows = ''.join(f'<tr><th>{n}</th><td><img src="figma/{k}.png"></td>{cell("ios", ios, k)}{cell("android", an, k)}</tr>'
                   for k, n in NAMES.items())
    figs = ''.join(f'<figure><img src="{f}"><figcaption>{c}</figcaption></figure>'
                   for f, c in [('ios-gallery.png', 'iOS simulator, iPhone 18 Pro'),
                                ('android-gallery-light.png', 'Android, light (Pixel 5 size)'),
                                ('android-gallery-dark.png', 'Android, dark'),
                                ('android-emulator.png', 'Android emulator, Pixel 8, live demo app')] if os.path.exists(p(f)))
    html = f'''<!doctype html><meta charset="utf-8"><title>Button: Figma, iOS, Android</title>
<style>
body{{font:14px/1.4 -apple-system,system-ui,sans-serif;margin:24px;color:#1e1e1e;max-width:1100px}}
h1{{font-size:22px;margin:0 0 4px}} p{{margin:0 0 16px;color:#555}}
table{{border-collapse:collapse;width:100%}} th,td{{padding:8px 10px;border-bottom:1px solid #e3e3e3;text-align:left;vertical-align:middle}}
thead th{{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#757575;position:sticky;top:0;background:#fff}}
tbody th{{font-weight:500;width:220px}} img{{zoom:.5;display:block}} .m{{font-size:12px;color:#757575;margin-top:4px}}
.g{{display:flex;gap:16px;flex-wrap:wrap;margin-top:16px}} .g figure{{margin:0}} .g img{{zoom:1;width:300px;border:1px solid #e3e3e3}}
figcaption{{font-size:12px;color:#757575;margin-top:4px}}
</style>
<h1>Button: Figma, iOS (SwiftUI), Android (Compose)</h1>
<p>All built from the same spec (specs/components/button). Images at 1:1 points. The number is the share of pixels
that differ from Figma; under about 8% here is font smoothing.</p>
<table><thead><tr><th>Configuration</th><th>Figma</th><th>iOS</th><th>Android</th></tr></thead><tbody>{rows}</tbody></table>
<h2 style="font-size:18px;margin-top:32px">Galleries (every state, including Hover and Focus, which Figma has no images for)</h2>
<div class="g">{figs}</div>
'''
    open(p('index.html'), 'w').write(html)
    print(p('index.html'))


if __name__ == '__main__':
    main()
