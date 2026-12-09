// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NavigationButton } from './component';
import { NavigationButtonDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof NavigationButton>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof NavigationButton> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["icon"] === '' ? { icon: null } : {}),
  };
};

const meta = {
  title: 'Components/Navigation Button/React',
  id: 'components-navigation-button',
  component: NavigationButton,
  argTypes: {
    state: { control: 'select', options: ["default","hover","active"], table: { defaultValue: { summary: "default" } } },
    direction: { control: 'select', options: ["column","row"], table: { defaultValue: { summary: "column" } } },
    type: { control: 'select', options: ["small","medium"], table: { defaultValue: { summary: "small" } } },
    label: { control: 'text' },
    icon: { control: 'text' },
  },
  args: {
    ...NavigationButtonDefaults,
    label: "Label",
    icon: "star",
  },
  render: (args) => <NavigationButton {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TypeMedium: Story = { args: { type: "medium" } };
export const DirectionRow: Story = { args: { direction: "row" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateActive: Story = { args: { state: "active" } };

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
            <NavigationButton {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>type</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>medium</span>
            <NavigationButton {...assembleArgs({ ...args, type: "medium" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>direction</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>row</span>
            <NavigationButton {...assembleArgs({ ...args, direction: "row" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <NavigationButton {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>active</span>
            <NavigationButton {...assembleArgs({ ...args, state: "active" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
