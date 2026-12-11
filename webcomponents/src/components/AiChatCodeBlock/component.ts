// Override of the generated scaffold: The emit collapsed the line numbers and the code onto one line, and the emit lost Figma's syntax colours. Line numbers are a string; Figma's sample code (recognised by its text) renders as coloured runs from figmaSample.ts.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { SAMPLE_TEXT, SAMPLE_RUNS, normaliseCode } from './figmaSample';
import { type AiChatCodeBlockProps } from './contract';

const TAG = 'ai-chat-code-block';

export class AiChatCodeBlock extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    unsafeCSS(overrides),
  ];

  static properties = { _sample: { state: true } };
  declare _sample: boolean;

  firstUpdated() {
    this.renderRoot.querySelectorAll('slot').forEach((s) => this._collapseSlot(s));
  }

  _syncSlot(e: Event) {
    this._collapseSlot(e.target as HTMLSlotElement);
  }

  _collapseSlot(slot: HTMLSlotElement) {
    const filled = slot.assignedNodes({ flatten: true })
      .some((n) => n.nodeType !== Node.TEXT_NODE || (n.textContent ?? '').trim() !== '');
    slot.parentElement?.toggleAttribute('data-empty', !filled);
    if (slot.name === 'code') {
      const text = slot.assignedNodes({ flatten: true }).map((n) => n.textContent ?? '').join('');
      this._sample = normaliseCode(text) === normaliseCode(SAMPLE_TEXT);
    }
  }

  render() {
    return html`
        <div class="ai-chat-code-block__line-number" part="lineNumber" data-element="lineNumber">
          <span class="ai-chat-code-block__12345678910111213141516171819202122232425262728293031" part="12345678910111213141516171819202122232425262728293031" data-element="12345678910111213141516171819202122232425262728293031">1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31</span>
        </div>
        <div class="ai-chat-code-block__code" part="code" data-element="code">${this._sample ? html`<span class="ai-chat-code-block__sample">${SAMPLE_RUNS.map(([text, colour]) => html`<span class="ai-chat-code-block__run" style="color: var(--color-primitives-${colour})">${text}</span>`)}</span>` : nothing}<slot name="code" ?hidden=${this._sample} @slotchange=${this._syncSlot}></slot></div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AiChatCodeBlock);
