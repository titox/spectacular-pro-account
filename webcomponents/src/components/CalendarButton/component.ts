// Override of the generated scaffold: the emit dropped the Active, Range, Range Disabled and Hidden state styles; data-state carries them to overrides.css.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { CalendarButtonDefaults, type CalendarButtonProps } from './contract';

const TAG = 'calendar-button';

export class CalendarButton extends LitElement {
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

  static properties = {
    state: { type: String },
    number: { type: String },
  };

  declare state: CalendarButtonProps['state'];
  declare number: CalendarButtonProps['number'];

  constructor() {
    super();
    Object.assign(this, CalendarButtonDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    if (this.state) this.setAttribute('data-state', this.state); else this.removeAttribute('data-state');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        <span class="calendar-button__day-picker" part="dayPicker" data-element="dayPicker">${this.state === "hidden" ? "1" : (this.number)}</span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CalendarButton);
