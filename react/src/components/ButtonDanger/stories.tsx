// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ButtonDanger } from './scaffold';
import { ButtonDangerDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof ButtonDanger>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof ButtonDanger> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["iconEnd"] === '' ? { iconEnd: null } : {}),
    ...(rest["iconStart"] === '' ? { iconStart: null } : {}),
  };
};

const meta = {
  title: 'Components/Button Danger/React',
  id: 'components-button-danger',
  component: ButtonDanger,
  argTypes: {
    variant: { control: 'select', options: ["primary","subtle"], table: { defaultValue: { summary: "primary" } } },
    state: { control: 'select', options: ["default","hover","disabled","focus"], table: { defaultValue: { summary: "default" } } },
    size: { control: 'select', options: ["medium","small"], table: { defaultValue: { summary: "medium" } } },
    label: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStart: { control: 'text' },
  },
  args: {
    ...ButtonDangerDefaults,
    label: "Button",
  },
  render: (args) => <ButtonDanger {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizeSmall: Story = { args: { size: "small" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const VariantSubtle: Story = { args: { variant: "subtle" } };
export const VariantSubtleStateHover: Story = { args: { variant: "subtle", state: "hover" } };
export const VariantSubtleStateDisabled: Story = { args: { variant: "subtle", state: "disabled" } };
export const VariantSubtleStateFocus: Story = { args: { variant: "subtle", state: "focus" } };
export const WithIconEnd: Story = { args: { iconEnd: "x" } };
export const WithIconStart: Story = { args: { iconStart: "star" } };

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
            <ButtonDanger {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>size</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>small</span>
            <ButtonDanger {...assembleArgs({ ...args, size: "small" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <ButtonDanger {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <ButtonDanger {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <ButtonDanger {...assembleArgs({ ...args, state: "focus" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>subtle</span>
            <ButtonDanger {...assembleArgs({ ...args, variant: "subtle" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: hover</span>
            <ButtonDanger {...assembleArgs({ ...args, variant: "subtle", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: disabled</span>
            <ButtonDanger {...assembleArgs({ ...args, variant: "subtle", state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: focus</span>
            <ButtonDanger {...assembleArgs({ ...args, variant: "subtle", state: "focus" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
