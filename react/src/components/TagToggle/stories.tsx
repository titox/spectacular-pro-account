// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TagToggle } from './component';
import { TagToggleDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof TagToggle>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof TagToggle> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["icon"] === '' ? { icon: null } : {}),
    ...(rest["label"] === '' ? { label: null } : {}),
  };
};

const meta = {
  title: 'Components/Tag Toggle/React',
  id: 'components-tag-toggle',
  component: TagToggle,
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
  render: (args) => <TagToggle {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateOff: Story = { args: { state: "off" } };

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
            <TagToggle {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>off</span>
            <TagToggle {...assembleArgs({ ...args, state: "off" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
