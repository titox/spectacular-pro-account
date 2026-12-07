// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { DateInputField } from './scaffold';
import { DateInputFieldDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof DateInputField>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof DateInputField> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["error"] === '' ? { error: null } : {}),
    ...(rest["description"] === '' ? { description: null } : {}),
    ...(rest["day"] === '' ? { day: null } : {}),
    ...(rest["month"] === '' ? { month: null } : {}),
    ...(rest["year"] === '' ? { year: null } : {}),
  };
};

const meta = {
  title: 'Components/Date Input Field/React',
  id: 'components-date-input-field',
  component: DateInputField,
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
  render: (args) => <DateInputField {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValueTypePlaceholder: Story = { args: { valueType: "placeholder" } };
export const StateError: Story = { args: { state: "error" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const WithDescription: Story = { args: { description: "Description" } };

const sheetCell: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 };
const sheetLabel: React.CSSProperties = { font: "11px system-ui", color: "#666" };
const sheetRow: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "24px 32px", alignItems: "flex-start" };
const sheetRowTitle: React.CSSProperties = { font: "600 12px system-ui", color: "#111", textTransform: "capitalize" };
const sheetSection: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 12 };

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Default</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>Default</span>
            <DateInputField {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>valueType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>placeholder</span>
            <DateInputField {...assembleArgs({ ...args, valueType: "placeholder" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>error</span>
            <DateInputField {...assembleArgs({ ...args, state: "error" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <DateInputField {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <DateInputField {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <DateInputField {...assembleArgs({ ...args, state: "focus" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
