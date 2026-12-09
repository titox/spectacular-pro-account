// Override of the generated scaffold (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { CheckboxGroupDefaults, type CheckboxGroupProps } from './contract';
import '../CheckboxField/scaffold';

const TAG = 'checkbox-group';

export class CheckboxGroup extends LitElement {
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
    orientation: { type: String, reflect: true },
  };

  declare orientation: CheckboxGroupProps['orientation'];

  constructor() {
    super();
    Object.assign(this, CheckboxGroupDefaults);
  }

  render() {
    return html`
        <checkbox-field class="checkbox-group__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
        <checkbox-field class="checkbox-group__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
        <checkbox-field class="checkbox-group__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
        <checkbox-field class="checkbox-group__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
        <checkbox-field class="checkbox-group__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"Label"} .description=${"Description"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CheckboxGroup);
