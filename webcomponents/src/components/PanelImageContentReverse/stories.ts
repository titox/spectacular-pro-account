// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { PanelImageContentReverseDefaults, type PanelImageContentReverseProps } from './contract';
import '../TextContentHeading/component';
import '../Text/scaffold';

type Args = PanelImageContentReverseProps & {
  textContentFlow?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <panel-image-content-reverse platform=${a.platform ?? nothing}>
    ${a.textContentFlow != null ? html`<div slot="text-content-flow" style="display: contents">${a.textContentFlow}</div>` : nothing}
  </panel-image-content-reverse>
`;

const meta = {
  title: 'Components/Panel Image Content Reverse/Web component',
  id: 'web-components-panel-image-content-reverse',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    textContentFlow: { control: false },
  },
  args: {
    ...PanelImageContentReverseDefaults,
    textContentFlow: html`
      <!-- textContentFlow: slotContentExamples/panelImageContentReverse__textContentFlow__default -->
      <text-content-heading subheading="Subheading" heading="Heading" align="start" data-element="textContentHeading" style="width: 100%; flex-shrink: 0"></text-content-heading>
      <text-el text="Body text for your whole article or post. We’ll put in some lorem ipsum to show how a filled-out page might look:" data-element="text" style="width: 100%; flex-shrink: 0"></text-el>
      <text-el text="Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui  international first-class nulla ut. Punctual adipisicing, essential lovely queen tempor eiusmod irure. Exclusive izakaya charming Scandinavian impeccable aute quality of life soft power pariatur Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter destination Toto remarkable officia Helsinki excepteur Basset hound. Zürich sleepy perfect consectetur." data-element="text2" style="width: 100%; flex-shrink: 0"></text-el>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlatformMobile: Story = { args: { platform: "mobile" } };

const sheetCell = 'display: flex; flex-direction: column; align-items: flex-start; gap: 8px';
const sheetLabel = 'font: 11px system-ui; color: #666';
const sheetRow = 'display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: flex-start';
const sheetRowTitle = 'font: 600 12px system-ui; color: #111; text-transform: capitalize';
const sheetSection = 'display: flex; flex-direction: column; gap: 12px';

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => React.createElement(LitHost, { template: html`
    <div style="display: flex; flex-direction: column; gap: 40px">
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Default</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>Default</span>
            ${renderComponent(args)}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>platform</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>mobile</span>
            ${renderComponent({ ...args, platform: "mobile" })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
