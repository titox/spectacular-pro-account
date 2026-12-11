// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { CalendarButtonDefaults, type CalendarButtonProps } from './contract';

type Args = CalendarButtonProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["number"] === '' ? { number: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <calendar-button state=${a.state ?? nothing} number=${a.number ?? nothing}>
  </calendar-button>
`;

const meta = {
  title: 'Components/Calendar Button/Web component',
  id: 'web-components-calendar-button',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["default","hover","active","disabled","range","range disabled","hidden"], table: { defaultValue: { summary: "default" } } },
    number: { control: 'text' },
  },
  args: {
    ...CalendarButtonDefaults,
    number: "1",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const StateHover: Story = { args: { state: "hover" } };
export const StateActive: Story = { args: { state: "active" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateRange: Story = { args: { state: "range" } };
export const StateRangeDisabled: Story = { args: { state: "range disabled" } };
export const StateHidden: Story = { args: { state: "hidden" } };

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
            <span style=${sheetLabel}>hover</span>
            ${renderComponent(assembleArgs({ ...args, state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>active</span>
            ${renderComponent(assembleArgs({ ...args, state: "active" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>disabled</span>
            ${renderComponent(assembleArgs({ ...args, state: "disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>range</span>
            ${renderComponent(assembleArgs({ ...args, state: "range" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>range disabled</span>
            ${renderComponent(assembleArgs({ ...args, state: "range disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>hidden</span>
            ${renderComponent(assembleArgs({ ...args, state: "hidden" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
