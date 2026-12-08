# Web Components: fidelity to Figma

Generated 2026-12-08T16:14:24.349Z · platform: Web Components · baseline: Figma exports · scale 2 · default threshold 0.12 · default passPct 1%

## Components

| spec | depth | pass | fail | fail % | diffed | ignored | mean % | max % | pass at | Δ mean vs prev |
|---|---|---|---|---|---|---|---|---|---|---|
| button | 0 | 18 | 0 | 0% | 18 |  | 0.57 | 1.12 | 1.5% | 0.00 |
| Group | 1 | 2 | 3 | 60% | 5 |  | 10.03 | 45.33 | 1% | 0.00 |
| Slot | 0 | 0 | 1 | 100% | 1 |  | 1.74 | 1.74 | 1% | — |
| Field | 0 | 9 | 0 | 0% | 9 |  | 0.55 | 1.98 | 2.5% | 0.00 |
| InputField | 0 | 6 | 0 | 0% | 6 |  | 3.12 | 3.77 | 4.5% | 0.00 |
| PickerField | 0 | 6 | 0 | 0% | 6 |  | 3.69 | 4.4 | 5% | 0.00 |
| dialog | 2 | 1 | 0 | 0% | 1 |  | 0.79 | 0.79 | 1% | 0.00 |
| Body | 1 | 0 | 2 | 100% | 2 |  | 7.96 | 9.19 | 1% | 0.00 |
| Contact | 2 | 0 | 1 | 100% | 1 |  | 8.54 | 8.54 | 1% | 0.00 |
| Form | 3 | 0 | 2 | 100% | 2 |  | 5.08 | 8.85 | 1% | 0.00 |
| Button | 0 | 11 | 1 | 4% | 12 |  | 0.11 | 1.11 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 2.41 | 2.87 | 3.5% | 0.00 |
| ProductResults | 1 | 0 | 2 | 100% | 2 |  | 7.07 | 8.04 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 1.25 | 2.17 | 2.5% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 8.42 | 8.42 | 1% | — |
| search | 0 | 4 | 0 | 0% | 4 |  | 4.35 | 5.1 | 5.5% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 5.05 | 5.05 | 1% | — |
| Field | 0 | 3 | 1 | 13% | 4 |  | 0.3 | 1.14 | 1% | 0.00 |
| tag | 0 | 10 | 0 | 0% | 10 |  | 0.15 | 0.33 | 1% | 0.00 |
| Toggle | 0 | 2 | 0 | 0% | 2 |  | 0.06 | 0.06 | 1% | 0.00 |
| ToggleGroup | 0 | 1 | 0 | 0% | 1 |  | 5.2 | 5.2 | 6% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 6.62 | 6.62 | 1% | — |
| text | 0 | 1 | 0 | 0% | 1 |  | 0.1 | 0.1 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 1.89 | 2.54 | 3% | 0.00 |
| ContentTitle | 0 | 2 | 0 | 0% | 2 |  | 0.1 | 0.11 | 1% | 0.00 |
| Strong | 0 | 1 | 0 | 0% | 1 |  | 0.04 | 0.04 | 1% | 0.00 |

## Compositions (informational)

These results don't fail a run. A page is built from components, so when a component is off, every page using it looks off too — fix the components first.

| spec | depth | pass | fail | fail % | diffed | ignored | mean % | max % | pass at | Δ mean vs prev |
|---|---|---|---|---|---|---|---|---|---|---|
| CookiesDesktop | 2 | 0 | 1 | 100% | 1 |  | 6.82 | 6.82 | 1% | 0.00 |
| CookiesMobileDark | 2 | 0 | 1 | 100% | 1 |  | 44.98 | 44.98 | 1% | 0.00 |
| CookiesMobileLight | 2 | 0 | 1 | 100% | 1 |  | 3.32 | 3.32 | 1% | 0.00 |
| UpgradeDesktopDark | 2 | 0 | 1 | 100% | 1 |  | 35.21 | 35.21 | 1% | 0.00 |
| UpgradeDesktopLight | 2 | 0 | 1 | 100% | 1 |  | 3.9 | 3.9 | 1% | 0.00 |
| UpgradeMobileDark | 4 | 0 | 1 | 100% | 1 |  | 9.97 | 9.97 | 1% | 0.00 |
| UpgradeMobileOverride | 4 | 0 | 1 | 100% | 1 |  | 9.76 | 9.76 | 1% | 0.00 |

## Nodes whose content overflows their frame

Exported larger than the component; the baseline is cropped to the node box before scoring.

- Field — 3 variants, up to 1×0px beyond the node
- InputField — 6 variants, up to 1×1px beyond the node
- PickerField — 6 variants, up to 1×1px beyond the node
- Body — 2 variants, up to 56×56px beyond the node
- Field — 6 variants, up to 1×1px beyond the node
- search — 4 variants, up to 1×1px beyond the node
- Field — 6 variants, up to 1×1px beyond the node

## Group — worst failures

- 45.33% (dw 0, dh 0) — {"Align":"Start"}
  - diff/webcomponents/components/buttonGroup/108-12663.triptych.png
- 2.28% (dw 0, dh 0) — {"Align":"End"}
  - diff/webcomponents/components/buttonGroup/2072-9433.triptych.png
- 2.12% (dw 0, dh 0) — {"Align":"Center"}
  - diff/webcomponents/components/buttonGroup/2072-9446.triptych.png

## Slot — worst failures

- 1.74% (dw 0, dh -240) — {}
  - diff/webcomponents/components/cardSlot/6062-16211.triptych.png

## Body — worst failures

- 9.19% (dw 0, dh -194) — {"Type":"Sheet"}
  - diff/webcomponents/components/dialogBody/228-12297.triptych.png
- 6.73% (dw 0, dh 0) — {"Type":"Card"}
  - diff/webcomponents/components/dialogBody/9762-697.triptych.png

## Contact — worst failures

- 8.54% (dw 0, dh 26) — {}
  - diff/webcomponents/components/formContact/197-19741.triptych.png

## Form — worst failures

- 8.85% (dw 0, dh 84) — {"Platform":"Mobile"}
  - diff/webcomponents/components/heroForm/348-15934.triptych.png
- 1.32% (dw 0, dh 28) — {"Platform":"Desktop"}
  - diff/webcomponents/components/heroForm/2143-13799.triptych.png

## Button — worst failures

- 1.11% (dw 0, dh 0) — {"Variant":"Primary","State":"Disabled","Size":"Medium"}
  - diff/webcomponents/components/iconButton/11-11541.triptych.png

## ProductResults — worst failures

- 8.04% (dw 0, dh -4652) — {"Platform":"Mobile"}
  - diff/webcomponents/components/pageProductResults/348-13518.triptych.png
- 6.1% (dw 0, dh -1340) — {"Platform":"Desktop"}
  - diff/webcomponents/components/pageProductResults/2261-25363.triptych.png

## Card — worst failures

- 8.42% (dw 0, dh -194) — {}
  - diff/webcomponents/components/reviewCard/2236-16106.triptych.png

## Card — worst failures

- 5.05% (dw 0, dh -102) — {}
  - diff/webcomponents/components/statsCard/2236-15082.triptych.png

## Field — worst failures

- 1.14% (dw 0, dh 0) — {"State":"Default","Value Type":"Checked"}
  - diff/webcomponents/components/switchField/9762-1903.triptych.png

## Card — worst failures

- 6.62% (dw 0, dh -150) — {}
  - diff/webcomponents/components/testimonialCard/7717-3946.triptych.png

## CookiesDesktop — worst failures

- 6.82% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogCookiesDesktop/321-9427.triptych.png

## CookiesMobileDark — worst failures

- 44.98% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogCookiesMobileDark/321-9970.triptych.png

## CookiesMobileLight — worst failures

- 3.32% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogCookiesMobileLight/321-9718.triptych.png

## UpgradeDesktopDark — worst failures

- 35.21% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogUpgradeDesktopDark/321-9974.triptych.png

## UpgradeDesktopLight — worst failures

- 3.9% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogUpgradeDesktopLight/227-18235.triptych.png

## UpgradeMobileDark — worst failures

- 9.97% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogUpgradeMobileDark/321-9967.triptych.png

## UpgradeMobileOverride — worst failures

- 9.76% (dw 0, dh 0) — {}
  - diff/webcomponents/compositions/dialogUpgradeMobileOverride/315-30280.triptych.png

