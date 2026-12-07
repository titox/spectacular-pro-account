// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Shared by every generated scaffold in this workspace.

import { nothing } from 'lit';

/**
 * Base URL for glyph assets, written by `specs fetch` and served statically.
 *
 * Overridable so an app served from somewhere other than the site root, or
 * serving assets from a CDN, does not silently render empty icons.
 */
export let glyphBase = '/assets/icons';

/** Point the glyph helpers at a different asset root. */
export function setGlyphBase(base: string): void {
  glyphBase = base.replace(/\/$/, '');
}

/** A CSS `url()` for a glyph, from a slug the generator already resolved. */
export function glyphUrl(slug: string | null | undefined): string | undefined {
  if (slug == null) return undefined;
  return `url('${glyphBase}/${slug}.svg')`;
}

/**
 * A CSS `url()` for a glyph whose name arrives at runtime.
 *
 * Only for an icon name bound to a prop, where the value is genuinely unknown
 * until render. Where the spec names the glyph, the generator resolves the slug
 * and emits `glyphUrl` instead. The transformation matches how `specs fetch`
 * writes the asset files.
 */
export function glyphUrlFor(name: unknown): string | undefined {
  if (name == null) return undefined;
  return glyphUrl(slugify(String(name)));
}

/** Asset-file naming used by `specs fetch`. */
export function slugify(name: string): string {
  return name.trim().replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/-(?=\d)/g, '').toLowerCase();
}

/**
 * The `--glyph` custom property carrying a resolved icon URL, for a `style`
 * binding. `nothing` where there is no URL, so the attribute is omitted rather
 * than written empty.
 */
export function glyphStyle(url: string | undefined): string | typeof nothing {
  return url ? `--glyph: ${url}` : nothing;
}
