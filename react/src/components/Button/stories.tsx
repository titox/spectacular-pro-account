// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button } from './component';
import { ButtonDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Button>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Button> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["iconEnd"] === '' ? { iconEnd: null } : {}),
    ...(rest["iconStart"] === '' ? { iconStart: null } : {}),
  };
};

const meta = {
  title: 'Components/Button/React',
  id: 'components-button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ["primary","neutral","subtle"], table: { defaultValue: { summary: "primary" } } },
    state: { control: 'select', options: ["default","hover","disabled","focus","loading"], table: { defaultValue: { summary: "default" } } },
    size: { control: 'select', options: ["medium","small"], table: { defaultValue: { summary: "medium" } } },
    label: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStart: { control: 'text' },
  },
  args: {
    ...ButtonDefaults,
    label: "Button",
  },
  render: (args) => <Button {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizeSmall: Story = { args: { size: "small" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateLoading: Story = { args: { state: "loading" } };
export const VariantNeutral: Story = { args: { variant: "neutral" } };
export const VariantSubtle: Story = { args: { variant: "subtle" } };
export const VariantNeutralStateHover: Story = { args: { variant: "neutral", state: "hover" } };
export const VariantNeutralStateDisabled: Story = { args: { variant: "neutral", state: "disabled" } };
export const VariantNeutralStateFocus: Story = { args: { variant: "neutral", state: "focus" } };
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
            <Button {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>size</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>small</span>
            <Button {...assembleArgs({ ...args, size: "small" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <Button {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <Button {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <Button {...assembleArgs({ ...args, state: "focus" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>loading</span>
            <Button {...assembleArgs({ ...args, state: "loading" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>neutral</span>
            <Button {...assembleArgs({ ...args, variant: "neutral" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>subtle</span>
            <Button {...assembleArgs({ ...args, variant: "subtle" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: neutral · state: hover</span>
            <Button {...assembleArgs({ ...args, variant: "neutral", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: neutral · state: disabled</span>
            <Button {...assembleArgs({ ...args, variant: "neutral", state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: neutral · state: focus</span>
            <Button {...assembleArgs({ ...args, variant: "neutral", state: "focus" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: hover</span>
            <Button {...assembleArgs({ ...args, variant: "subtle", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: disabled</span>
            <Button {...assembleArgs({ ...args, variant: "subtle", state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: subtle · state: focus</span>
            <Button {...assembleArgs({ ...args, variant: "subtle", state: "focus" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
