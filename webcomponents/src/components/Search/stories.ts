// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { SearchDefaults, type SearchProps } from './contract';

type Args = SearchProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["value"] === '' ? { value: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <search-el state=${a.state ?? nothing} value-type=${a.valueType ?? nothing} value=${a.value ?? nothing}>
  </search-el>
`;

const meta = {
  title: 'Components/Search/Web component',
  id: 'web-components-search',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["default","disabled","hover","focus"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["filled","placeholder"], table: { defaultValue: { summary: "placeholder" } } },
    value: { control: 'text' },
  },
  args: {
    ...SearchDefaults,
    value: "Value",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const ValueTypeFilled: Story = { args: { valueType: "filled" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateDisabledValueTypeFilled: Story = { args: { state: "disabled", valueType: "filled" } };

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
        <span style=${sheetRowTitle}>valueType</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>filled</span>
            ${renderComponent(assembleArgs({ ...args, valueType: "filled" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>state</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>disabled</span>
            ${renderComponent(assembleArgs({ ...args, state: "disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>hover</span>
            ${renderComponent(assembleArgs({ ...args, state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>focus</span>
            ${renderComponent(assembleArgs({ ...args, state: "focus" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>state: disabled · valueType: filled</span>
            ${renderComponent(assembleArgs({ ...args, state: "disabled", valueType: "filled" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
