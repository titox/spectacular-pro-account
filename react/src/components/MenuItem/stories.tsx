// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { MenuItem } from './scaffold';
import { MenuItemDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof MenuItem>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof MenuItem> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["icon"] === '' ? { icon: null } : {}),
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["description"] === '' ? { description: null } : {}),
  };
};

const meta = {
  title: 'Components/Menu Item/React',
  id: 'components-menu-item',
  component: MenuItem,
  argTypes: {
    state: { control: 'select', options: ["default","hover","disabled"], table: { defaultValue: { summary: "default" } } },
    icon: { control: 'text' },
    hasShortcut: { table: { defaultValue: { summary: "true" } } },
    label: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    ...MenuItemDefaults,
    icon: "star",
    label: "Menu Label",
    description: "Menu description.",
  },
  render: (args) => <MenuItem {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateHover: Story = { args: { state: "hover" } };
export const StateDisabled: Story = { args: { state: "disabled" } };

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
            <MenuItem {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <MenuItem {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <MenuItem {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
