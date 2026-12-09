// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { TextLinkListDefaults, type TextLinkListProps } from './contract';
import '../TextLinkListItem/scaffold';

type Args = TextLinkListProps & {
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <text-link-list density=${a.density ?? nothing} .hasTitle=${a.hasTitle ?? false}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </text-link-list>
`;

const meta = {
  title: 'Components/Text Link List/Web component',
  id: 'web-components-text-link-list',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    density: { control: 'select', options: ["default","tight"], table: { defaultValue: { summary: "default" } } },
    hasTitle: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...TextLinkListDefaults,
    slot: html`
      <!-- slot: slotContentExamples/textLinkList__slot__default -->
      <text-link-list-item text="List item" data-element="textLinkListItem" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem2" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem3" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem4" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem5" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem6" style="flex-shrink: 0"></text-link-list-item>
      <text-link-list-item text="List item" data-element="textLinkListItem7" style="flex-shrink: 0"></text-link-list-item>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const DensityTight: Story = { args: { density: "tight" } };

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
        <span style=${sheetRowTitle}>density</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>tight</span>
            ${renderComponent({ ...args, density: "tight" })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
