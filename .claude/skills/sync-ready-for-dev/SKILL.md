---
name: sync-ready-for-dev
description: Bring a component newly marked Ready for dev (or changed) in Figma through this Spectacular workspace — fetch, scan, curate, generate, roles, overrides, visual baseline and fidelity, commit. Use when the designer says a component is ready for dev, changed in Figma, or asks to refresh the workspace from Figma.
---

# Sync a Ready-for-dev component

Run from the workspace root (`spectacular-pro-account`). Source alias `localSimpleDesignSystem`. Storybook is on port 6007 (6006 is another workspace). Never print `.env` or `~/.specs/bridge-token`, never stage `.env`.

## Steps

1. **Ask** which component, if the designer has not said. Note the Figma node.
2. **Fetch.** `specs fetch`. If variables fail with 403: ask the designer to open the Spectacular plugin in Figma, then `specs fetch --from-bridge --only variables,localSimpleDesignSystem`. After a Figma write, the REST payload can lag up to about 3 minutes.
3. **Scan.** `specs scan --source localSimpleDesignSystem`. Open `data/localSimpleDesignSystem.manifest.md` and confirm the component is ticked (`preserveManualSelections` is on, so tick it if not). Show the designer the diff.
4. **Roles.** If the component has no `role:<concept>` annotations, follow `specs-cli.roles.propose` then `specs-cli.roles.apply` (the designer approves before anything is written to Figma). Needs the Figma Desktop Bridge plugin in **Design mode**, not Dev Mode. Use `labelMarkdown` only.
5. **Generate.** `specs generate`. Then restart `specs run` if stories are empty: stop only this workspace's `specs run` and the listener on 6007 (check each pid's cwd; never `pkill` by name), then start `specs run` detached.
6. **Check Storybook** at `http://localhost:6007`: the new component's stories render (root has children, no 404s in the console).
7. **Overrides if needed.** Fixes live beside the emit, never in generated files: React `component.tsx` plus `overrides.css`; Web Components `component.ts` plus `overrides.css` (reach into the shadow DOM with `::part()` and host attributes). After adding a `component.tsx`/`component.ts`, touch the spec's `api.yaml` to force a re-emit. Storybook-only rules go in `storybook/.storybook/overrides.css`.
8. **Visual testing.** Scope everything to the new component.
   - `specs testing visual manifest --check` (no mapping problems), then `specs testing visual manifest`
   - `specs testing visual status`, then `specs testing visual baseline --components <key>` (spends Figma API quota: only what status names)
   - `specs testing visual shoot --target react`, `diff --target react`; repeat with `--target webcomponents`
   - Read the triptychs in `testing/visual/diff/<target>/components/<name>/` for failures.
9. **Tolerances.** Only for font and border-row noise, spread evenly across variants. Add `components.<key>.passPct` with a `note` saying why in `testing/visual/visual-ignore.yaml`. Never raise one to hide a real defect (wrong colour, missing element, size delta).
10. **Commit.** `git add -A`, confirm `git ls-files | grep "^.env"` is empty, commit with the Co-Authored-By line. Do not push unless the designer asks and gives the remote.
11. **Report** per component: fidelity pass count for both targets, what overrides were added, what is left.

## Known traps

- Stale baselines after a Figma restructure show up as large width deltas: recapture only the changed ones (`specs testing visual status`).
- Emitted `<input>` roles ignore container colour rules: restate placeholder and disabled colours in the override.
- A removed Figma annotation cannot be removed through `/annotate` (additive only): use figma-console.
- `role:textarea` crashed the emitter once: do not annotate it.
