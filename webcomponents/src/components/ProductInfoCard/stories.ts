// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { ProductInfoCardDefaults, type ProductInfoCardProps } from './contract';
import '../Text/scaffold';
import '../TextStrong/component';
import '../TextSmall/scaffold';

type Args = ProductInfoCardProps & {
  body?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <product-info-card .showDescription=${a.showDescription ?? false}>
    ${a.body != null ? html`<div slot="body" style="display: contents">${a.body}</div>` : nothing}
  </product-info-card>
`;

const meta = {
  title: 'Components/Product Info Card/Web component',
  id: 'web-components-product-info-card',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    showDescription: { table: { defaultValue: { summary: "true" } } },
    body: { control: false },
  },
  args: {
    ...ProductInfoCardDefaults,
    body: html`
      <!-- body: slotContentExamples/productInfoCard__body__default -->
      <text-el text="Text" data-element="text" style="width: 100%; flex-shrink: 0"></text-el>
      <text-strong text="$0" data-element="textStrong" style="flex-shrink: 0"></text-strong>
      <text-small text="Body text." data-element="textSmall" style="width: 100%; flex-shrink: 0"></text-small>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};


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
    </div>
  ` }),
};
