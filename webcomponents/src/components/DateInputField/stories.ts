// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { DateInputFieldDefaults, type DateInputFieldProps } from './contract';

type Args = DateInputFieldProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["label"] === '' ? { label: null } : {}),
  ...(a["error"] === '' ? { error: null } : {}),
  ...(a["description"] === '' ? { description: null } : {}),
  ...(a["day"] === '' ? { day: null } : {}),
  ...(a["month"] === '' ? { month: null } : {}),
  ...(a["year"] === '' ? { year: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <date-input-field state=${a.state ?? nothing} value-type=${a.valueType ?? nothing} label=${a.label ?? nothing} error=${a.error ?? nothing} description=${a.description ?? nothing} day=${a.day ?? nothing} month=${a.month ?? nothing} year=${a.year ?? nothing}>
  </date-input-field>
`;

const meta = {
  title: 'Components/Date Input Field/Web component',
  id: 'web-components-date-input-field',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["default","error","disabled","hover","focus"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["default","placeholder"], table: { defaultValue: { summary: "default" } } },
    label: { control: 'text' },
    error: { control: 'text' },
    description: { control: 'text' },
    day: { control: 'text' },
    month: { control: 'text' },
    year: { control: 'text' },
  },
  args: {
    ...DateInputFieldDefaults,
    label: "Label",
    error: "Error",
    day: "DD",
    month: "MM",
    year: "YYYY",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const ValueTypePlaceholder: Story = { args: { valueType: "placeholder" } };
export const StateError: Story = { args: { state: "error" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const WithDescription: Story = { args: { description: "Description" } };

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
            <span style=${sheetLabel}>placeholder</span>
            ${renderComponent(assembleArgs({ ...args, valueType: "placeholder" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>state</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>error</span>
            ${renderComponent(assembleArgs({ ...args, state: "error" }))}
          </div>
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
    </div>
  ` }),
};
