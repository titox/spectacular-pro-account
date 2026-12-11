# ``SDS``

Native SwiftUI components of the design system, written from the component specs.

## Overview

This trial covers one component, the button, with its colour, spacing and type tokens.
The tokens are generated from the same CSS variables the web components use, so a change
in Figma reaches iOS through the same token file.

All 18 Figma variants of the button render at the exact Figma size. The pixel difference
against the Figma images is 1.5 to 5.3 %, mostly font smoothing.

The button needs Inter 3.19. Inter 4 draws text slightly narrower and makes buttons 2 pt narrower.

## Topics

### Components

- ``SDSButton``

### Tokens

- ``SDSColor``
- ``SDSSize``
