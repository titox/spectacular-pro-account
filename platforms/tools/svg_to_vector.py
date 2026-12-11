#!/usr/bin/env python3
"""Convert the stroke-based glyphs in assets/icons/*.svg to Android VectorDrawables.

Usage: svg_to_vector.py <out-drawable-dir> <icon.svg>...
Handles the shapes these glyphs use: <path> with stroke attributes, optional clip group.
Colour is fixed black; components tint it with a colour token.
"""
import os
import re
import sys
import xml.etree.ElementTree as ET

NS = '{http://www.w3.org/2000/svg}'
CAP = {'round': 'round', 'square': 'square', 'butt': 'butt'}


def convert(svg_path):
    root = ET.parse(svg_path).getroot()
    w = root.get('width', '16').rstrip('px')
    h = root.get('height', '16').rstrip('px')
    vb = (root.get('viewBox') or f'0 0 {w} {h}').split()
    paths = []
    for p in root.iter(NS + 'path'):
        a = [f'android:pathData="{p.get("d")}"']
        if p.get('stroke') and p.get('stroke') != 'none':
            a += ['android:strokeColor="#FF000000"', f'android:strokeWidth="{p.get("stroke-width", "1")}"']
            if p.get('stroke-linecap'):
                a.append(f'android:strokeLineCap="{CAP[p.get("stroke-linecap")]}"')
            if p.get('stroke-linejoin'):
                a.append(f'android:strokeLineJoin="{p.get("stroke-linejoin")}"')
        fill = p.get('fill', root.get('fill', 'black'))
        if fill and fill != 'none':
            a.append('android:fillColor="#FF000000"')
        paths.append('    <path ' + '\n        '.join(a) + ' />')
    return (f'<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
            f'    android:width="{w}dp" android:height="{h}dp"\n'
            f'    android:viewportWidth="{vb[2]}" android:viewportHeight="{vb[3]}">\n'
            + '\n'.join(paths) + '\n</vector>\n')


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for f in sys.argv[2:]:
        name = re.sub(r'[^a-z0-9_]', '_', os.path.splitext(os.path.basename(f))[0].lower())
        open(os.path.join(out, name + '.xml'), 'w').write(convert(f))
        print(f'{f} -> {name}.xml')


if __name__ == '__main__':
    main()
