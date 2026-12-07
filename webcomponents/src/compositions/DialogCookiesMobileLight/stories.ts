// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { type DialogCookiesMobileLightProps } from './contract';

type Args = DialogCookiesMobileLightProps & {
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <dialog-cookies-mobile-light>
  </dialog-cookies-mobile-light>
`;

const meta = {
  title: 'Compositions/Dialog Cookies Mobile Light/Web component',
  id: 'web-components-compositions-dialog-cookies-mobile-light',
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
    docs: { source: { language: 'ts', code: `
<page-product-results class="dialog-cookies-mobile-light__page-product-results" part="pageProductResults" data-element="pageProductResults" .platform=\${"desktop"}></page-product-results>
<dialog-el class="dialog-cookies-mobile-light__dialog" part="dialog" data-element="dialog" .bodyType=\${"sheet"}>
  <div slot="layer" class="dialog-text">
    <div class="dialog-text__group">
      <p class="dialog-text__heading">🍪 We use cookies!</p>
      <p class="dialog-text__body">We have a friendly cookie policy on our website. This means that we use cookies to enhance your browsing experience and provide personalized content.</p>
      <p class="dialog-text__body">Rest assured, your privacy is important to us, and we only use cookies for necessary purposes. Feel free to adjust your cookie settings to suit your preferences.</p>
    </div>
    <button-group align="stack" start-variant="neutral" .buttonStart=\${true} .buttonEnd=\${true} start-label="Reject cookie policy" end-label="Accept cookie policy"></button-group>
  </div>
</dialog-el>
` } },
  },
  decorators: [(Story: React.ComponentType) => React.createElement('div', { style: { height: 812, overflow: 'hidden' } }, React.createElement(Story))],
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  args: {
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};


// A composition has no variant axes — no sticker sheet.