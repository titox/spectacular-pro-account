// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { CheckboxFieldDefaults, type CheckboxFieldProps } from './contract';

type Args = CheckboxFieldProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["description"] === '' ? { description: null } : {}),
  ...(a["label"] === '' ? { label: null } : {}),
  ...(a["error"] === '' ? { error: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <checkbox-field state=${a.state ?? nothing} value-type=${a.valueType ?? nothing} .hasDescription=${a.hasDescription ?? false} description=${a.description ?? nothing} label=${a.label ?? nothing} .hasError=${a.hasError ?? false} error=${a.error ?? nothing} .required=${a.required ?? false}>
  </checkbox-field>
`;

const meta = {
  title: 'Components/Checkbox Field/Web component',
  id: 'web-components-checkbox-field',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["default","disabled","hover","focus","error","pressed"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["unchecked","checked","indeterminate"], table: { defaultValue: { summary: "checked" } } },
    hasDescription: { table: { defaultValue: { summary: "true" } } },
    description: { control: 'text' },
    label: { control: 'text' },
    hasError: { table: { defaultValue: { summary: "false" } } },
    error: { control: 'text' },
    required: { table: { defaultValue: { summary: "true" } } },
  },
  args: {
    ...CheckboxFieldDefaults,
    description: "Description",
    label: "Label",
    error: "Error",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const ValueTypeUnchecked: Story = { args: { valueType: "unchecked" } };
export const ValueTypeIndeterminate: Story = { args: { valueType: "indeterminate" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateError: Story = { args: { state: "error" } };
export const StatePressed: Story = { args: { state: "pressed" } };
export const StateDisabledValueTypeIndeterminate: Story = { args: { state: "disabled", valueType: "indeterminate" } };
export const StateHoverValueTypeUnchecked: Story = { args: { state: "hover", valueType: "unchecked" } };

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
            <span style=${sheetLabel}>unchecked</span>
            ${renderComponent(assembleArgs({ ...args, valueType: "unchecked" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>indeterminate</span>
            ${renderComponent(assembleArgs({ ...args, valueType: "indeterminate" }))}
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
          <div style=${sheetCell}>
            <span style=${sheetLabel}>error</span>
            ${renderComponent(assembleArgs({ ...args, state: "error" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>pressed</span>
            ${renderComponent(assembleArgs({ ...args, state: "pressed" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>state: disabled · valueType: indeterminate</span>
            ${renderComponent(assembleArgs({ ...args, state: "disabled", valueType: "indeterminate" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>state: hover · valueType: unchecked</span>
            ${renderComponent(assembleArgs({ ...args, state: "hover", valueType: "unchecked" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
