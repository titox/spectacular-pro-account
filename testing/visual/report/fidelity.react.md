# React: fidelity to Figma

Generated 2026-12-08T16:14:13.357Z · platform: React · baseline: Figma exports · scale 2 · default threshold 0.12 · default passPct 1%

## Components

| spec | depth | pass | fail | fail % | diffed | ignored | mean % | max % | pass at | Δ mean vs prev |
|---|---|---|---|---|---|---|---|---|---|---|
| button | 0 | 18 | 0 | 0% | 18 |  | 0.47 | 0.65 | 1.5% | 0.00 |
| Group | 1 | 2 | 3 | 60% | 5 |  | 10.03 | 45.33 | 1% | 0.00 |
| Slot | 0 | 0 | 1 | 100% | 1 |  | 1.74 | 1.74 | 1% | — |
| Field | 0 | 9 | 0 | 0% | 9 |  | 0.55 | 1.98 | 2.5% | 0.00 |
| InputField | 0 | 6 | 0 | 0% | 6 |  | 3.12 | 3.77 | 4.5% | 0.00 |
| PickerField | 0 | 6 | 0 | 0% | 6 |  | 3.58 | 4.15 | 5% | 0.00 |
| dialog | 2 | 1 | 0 | 0% | 1 |  | 0.89 | 0.89 | 1% | 0.00 |
| Body | 1 | 0 | 2 | 100% | 2 |  | 4.02 | 4.94 | 1% | 0.00 |
| Contact | 2 | 0 | 1 | 100% | 1 |  | 3.73 | 3.73 | 1% | 0.00 |
| Form | 3 | 0 | 2 | 100% | 2 |  | 4.19 | 7.65 | 1% | 0.00 |
| Button | 0 | 11 | 1 | 4% | 12 |  | 0.11 | 1.12 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 2.25 | 2.72 | 3.5% | 0.00 |
| ProductResults | 1 | 0 | 2 | 100% | 2 |  | 7.14 | 8.04 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 1.12 | 2.17 | 2.5% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 8.42 | 8.42 | 1% | — |
| search | 0 | 4 | 0 | 0% | 4 |  | 2.99 | 3.07 | 5.5% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 5.05 | 5.05 | 1% | — |
| Field | 0 | 3 | 1 | 13% | 4 |  | 0.3 | 1.14 | 1% | 0.00 |
| tag | 0 | 10 | 0 | 0% | 10 |  | 0.15 | 0.37 | 1% | 0.00 |
| Toggle | 0 | 2 | 0 | 0% | 2 |  | 0.23 | 0.26 | 1% | 0.00 |
| ToggleGroup | 0 | 1 | 0 | 0% | 1 |  | 5.2 | 5.2 | 6% | 0.00 |
| Card | 0 | 0 | 1 | 100% | 1 |  | 6.62 | 6.62 | 1% | — |
| text | 0 | 1 | 0 | 0% | 1 |  | 0.1 | 0.1 | 1% | 0.00 |
| Field | 0 | 6 | 0 | 0% | 6 |  | 1.74 | 2.07 | 3% | 0.00 |
| ContentTitle | 0 | 2 | 0 | 0% | 2 |  | 0.16 | 0.24 | 1% | 0.00 |
| Strong | 0 | 1 | 0 | 0% | 1 |  | 0.04 | 0.04 | 1% | 0.00 |

## Compositions (informational)

These results don't fail a run. A page is built from components, so when a component is off, every page using it looks off too — fix the components first.

| spec | depth | pass | fail | fail % | diffed | ignored | mean % | max % | pass at | Δ mean vs prev |
|---|---|---|---|---|---|---|---|---|---|---|
| CookiesDesktop | 2 | 0 | 1 | 100% | 1 |  | 6.82 | 6.82 | 1% | 0.00 |
| CookiesMobileDark | 2 | 0 | 1 | 100% | 1 |  | 44.17 | 44.17 | 1% | 0.00 |
| CookiesMobileLight | 2 | 0 | 1 | 100% | 1 |  | 2.85 | 2.85 | 1% | 0.00 |
| UpgradeDesktopDark | 2 | 0 | 1 | 100% | 1 |  | 33.47 | 33.47 | 1% | 0.00 |
| UpgradeDesktopLight | 2 | 0 | 1 | 100% | 1 |  | 2.03 | 2.03 | 1% | 0.00 |
| UpgradeMobileDark | 4 | 0 | 1 | 100% | 1 |  | 8.69 | 8.69 | 1% | 0.00 |
| UpgradeMobileOverride | 4 | 0 | 1 | 100% | 1 |  | 8.53 | 8.53 | 1% | 0.00 |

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
  - diff/react/components/buttonGroup/108-12663.triptych.png
- 2.28% (dw 0, dh 0) — {"Align":"End"}
  - diff/react/components/buttonGroup/2072-9433.triptych.png
- 2.12% (dw 0, dh 0) — {"Align":"Center"}
  - diff/react/components/buttonGroup/2072-9446.triptych.png

## Slot — worst failures

- 1.74% (dw 0, dh -240) — {}
  - diff/react/components/cardSlot/6062-16211.triptych.png

## Body — worst failures

- 4.94% (dw 0, dh -128) — {"Type":"Card"}
  - diff/react/components/dialogBody/9762-697.triptych.png
- 3.1% (dw 0, dh -322) — {"Type":"Sheet"}
  - diff/react/components/dialogBody/228-12297.triptych.png

## Contact — worst failures

- 3.73% (dw 0, dh 2) — {}
  - diff/react/components/formContact/197-19741.triptych.png

## Form — worst failures

- 7.65% (dw 0, dh 60) — {"Platform":"Mobile"}
  - diff/react/components/heroForm/348-15934.triptych.png
- 0.72% (dw 0, dh 4) — {"Platform":"Desktop"}
  - diff/react/components/heroForm/2143-13799.triptych.png

## Button — worst failures

- 1.12% (dw 0, dh 0) — {"Variant":"Primary","State":"Disabled","Size":"Medium"}
  - diff/react/components/iconButton/11-11541.triptych.png

## ProductResults — worst failures

- 8.04% (dw 0, dh -4652) — {"Platform":"Mobile"}
  - diff/react/components/pageProductResults/348-13518.triptych.png
- 6.25% (dw 0, dh -1340) — {"Platform":"Desktop"}
  - diff/react/components/pageProductResults/2261-25363.triptych.png

## Card — worst failures

- 8.42% (dw 0, dh -194) — {}
  - diff/react/components/reviewCard/2236-16106.triptych.png

## Card — worst failures

- 5.05% (dw 0, dh -102) — {}
  - diff/react/components/statsCard/2236-15082.triptych.png

## Field — worst failures

- 1.14% (dw 0, dh 0) — {"State":"Default","Value Type":"Checked"}
  - diff/react/components/switchField/9762-1903.triptych.png

## Card — worst failures

- 6.62% (dw 0, dh -150) — {}
  - diff/react/components/testimonialCard/7717-3946.triptych.png

## CookiesDesktop — worst failures

- 6.82% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogCookiesDesktop/321-9427.triptych.png

## CookiesMobileDark — worst failures

- 44.17% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogCookiesMobileDark/321-9970.triptych.png

## CookiesMobileLight — worst failures

- 2.85% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogCookiesMobileLight/321-9718.triptych.png

## UpgradeDesktopDark — worst failures

- 33.47% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogUpgradeDesktopDark/321-9974.triptych.png

## UpgradeDesktopLight — worst failures

- 2.03% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogUpgradeDesktopLight/227-18235.triptych.png

## UpgradeMobileDark — worst failures

- 8.69% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogUpgradeMobileDark/321-9967.triptych.png

## UpgradeMobileOverride — worst failures

- 8.53% (dw 0, dh 0) — {}
  - diff/react/compositions/dialogUpgradeMobileOverride/315-30280.triptych.png

