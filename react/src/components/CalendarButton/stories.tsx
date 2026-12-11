// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { CalendarButton } from './component';
import { CalendarButtonDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof CalendarButton>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof CalendarButton> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["number"] === '' ? { number: null } : {}),
  };
};

const meta = {
  title: 'Components/Calendar Button/React',
  id: 'components-calendar-button',
  component: CalendarButton,
  argTypes: {
    state: { control: 'select', options: ["default","hover","active","disabled","range","range disabled","hidden"], table: { defaultValue: { summary: "default" } } },
    number: { control: 'text' },
  },
  args: {
    ...CalendarButtonDefaults,
    number: "1",
  },
  render: (args) => <CalendarButton {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateHover: Story = { args: { state: "hover" } };
export const StateActive: Story = { args: { state: "active" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateRange: Story = { args: { state: "range" } };
export const StateRangeDisabled: Story = { args: { state: "range disabled" } };
export const StateHidden: Story = { args: { state: "hidden" } };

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
            <CalendarButton {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <CalendarButton {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>active</span>
            <CalendarButton {...assembleArgs({ ...args, state: "active" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <CalendarButton {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>range</span>
            <CalendarButton {...assembleArgs({ ...args, state: "range" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>range disabled</span>
            <CalendarButton {...assembleArgs({ ...args, state: "range disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hidden</span>
            <CalendarButton {...assembleArgs({ ...args, state: "hidden" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
