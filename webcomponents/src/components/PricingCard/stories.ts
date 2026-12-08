// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { PricingCardDefaults, type PricingCardProps } from './contract';

type Args = PricingCardProps & {
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <pricing-card device=${a.device ?? nothing} variant=${a.variant ?? nothing}>
  </pricing-card>
`;

const meta = {
  title: 'Components/Pricing Card/Web component',
  id: 'web-components-pricing-card',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    device: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    variant: { control: 'select', options: ["stroke","brand"], table: { defaultValue: { summary: "stroke" } } },
  },
  args: {
    ...PricingCardDefaults,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const VariantBrand: Story = { args: { variant: "brand" } };
export const DeviceMobile: Story = { args: { device: "mobile" } };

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
        <span style=${sheetRowTitle}>variant</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>brand</span>
            ${renderComponent({ ...args, variant: "brand" })}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>device</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>mobile</span>
            ${renderComponent({ ...args, device: "mobile" })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
