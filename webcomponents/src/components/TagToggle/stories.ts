// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { TagToggleDefaults, type TagToggleProps } from './contract';

type Args = TagToggleProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["icon"] === '' ? { icon: null } : {}),
  ...(a["label"] === '' ? { label: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <tag-toggle state=${a.state ?? nothing} icon=${a.icon ?? nothing} label=${a.label ?? nothing}>
  </tag-toggle>
`;

const meta = {
  title: 'Components/Tag Toggle/Web component',
  id: 'web-components-tag-toggle',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["off","on"], table: { defaultValue: { summary: "on" } } },
    icon: { control: 'text' },
    label: { control: 'text' },
  },
  args: {
    ...TagToggleDefaults,
    icon: "check",
    label: "Label",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const StateOff: Story = { args: { state: "off" } };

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
            ${renderComponent(assembleArgs(args))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>state</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>off</span>
            ${renderComponent(assembleArgs({ ...args, state: "off" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
