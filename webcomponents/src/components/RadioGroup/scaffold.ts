// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { RadioGroupDefaults, type RadioGroupProps } from './contract';
import '../RadioField/scaffold';

const TAG = 'radio-group';

export class RadioGroup extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
  ];

  static properties = {
    orientation: { type: String, reflect: true },
    groupLabel: { type: String, attribute: 'group-label' },
  };

  declare orientation: RadioGroupProps['orientation'];
  declare groupLabel: RadioGroupProps['groupLabel'];

  constructor() {
    super();
    Object.assign(this, RadioGroupDefaults);
  }

  render() {
    return html`
        <radio-field class="radio-group__radio-field" part="radioField" data-element="radioField" .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"unchecked"}></radio-field>
        <radio-field class="radio-group__radio-field" part="radioField" data-element="radioField" .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"unchecked"}></radio-field>
        <radio-field class="radio-group__radio-field" part="radioField" data-element="radioField" .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"unchecked"}></radio-field>
        <radio-field class="radio-group__radio-field" part="radioField" data-element="radioField" .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"unchecked"}></radio-field>
        <radio-field class="radio-group__radio-field" part="radioField" data-element="radioField" .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"unchecked"}></radio-field>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, RadioGroup);
