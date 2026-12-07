// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { type DialogUpgradeDesktopLightProps } from './contract';

type Args = DialogUpgradeDesktopLightProps & {
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <dialog-upgrade-desktop-light>
  </dialog-upgrade-desktop-light>
`;

const meta = {
  title: 'Compositions/Dialog Upgrade Desktop Light/Web component',
  id: 'web-components-compositions-dialog-upgrade-desktop-light',
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
    docs: { source: { language: 'ts', code: `
<page-product-results class="dialog-upgrade-desktop-light__page-product-results" part="pageProductResults" data-element="pageProductResults" .platform=\${"desktop"}></page-product-results>
<dialog-el class="dialog-upgrade-desktop-light__dialog" part="dialog" data-element="dialog" .bodyType=\${"card"}>
  <div slot="slot" class="dialog-text">
    <div class="dialog-text__group">
      <p class="dialog-text__heading">Would you like to upgrade?</p>
      <p class="dialog-text__body">We just released version 3.0 of the Simple Design System, would you like to update?</p>
      <p class="dialog-text__body">If you’d prefer to wait, automatic updates are scheduled for 23:00 on the last Wednesday of every month.</p>
    </div>
    <button-group align="end" start-variant="neutral" .buttonStart=\${true} .buttonEnd=\${true} start-label="View planned updates" end-label="Update to version 3.0"></button-group>
  </div>
</dialog-el>
` } },
  },
  decorators: [(Story: React.ComponentType) => React.createElement('div', { style: { height: 480, overflow: 'hidden' } }, React.createElement(Story))],
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  args: {
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};


// A composition has no variant axes — no sticker sheet.