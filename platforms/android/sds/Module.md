# Module sds

Native Jetpack Compose components of the design system, written from the component specs.

This trial covers one component, the button, with its colour, spacing and type tokens. The tokens
are generated from the same CSS variables the web components use.

All 18 Figma variants of the button render at the exact Figma size. The pixel difference against
the Figma images is 2.2 to 8.5 %, mostly font smoothing. The text box needs a fixed 16 dp height:
without it Compose makes it 19.5 dp.
