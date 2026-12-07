// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tag } from './scaffold';
import { TagDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Tag>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Tag> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
  };
};

const meta = {
  title: 'Components/Tag/React',
  id: 'components-tag',
  component: Tag,
  argTypes: {
    scheme: { control: 'select', options: ["brand","neutral","positive","danger","warning"], table: { defaultValue: { summary: "brand" } } },
    state: { control: 'select', options: ["default","hover"], table: { defaultValue: { summary: "default" } } },
    variant: { control: 'select', options: ["primary","secondary"], table: { defaultValue: { summary: "primary" } } },
    removable: { table: { defaultValue: { summary: "true" } } },
    label: { control: 'text' },
  },
  args: {
    ...TagDefaults,
    label: "Tag",
  },
  render: (args) => <Tag {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VariantSecondary: Story = { args: { variant: "secondary" } };
export const StateHover: Story = { args: { state: "hover" } };
export const SchemeNeutral: Story = { args: { scheme: "neutral" } };
export const SchemePositive: Story = { args: { scheme: "positive" } };
export const SchemeDanger: Story = { args: { scheme: "danger" } };
export const SchemeWarning: Story = { args: { scheme: "warning" } };
export const StateHoverVariantSecondary: Story = { args: { state: "hover", variant: "secondary" } };
export const SchemeNeutralVariantSecondary: Story = { args: { scheme: "neutral", variant: "secondary" } };
export const SchemeNeutralStateHover: Story = { args: { scheme: "neutral", state: "hover" } };
export const SchemePositiveVariantSecondary: Story = { args: { scheme: "positive", variant: "secondary" } };
export const SchemePositiveStateHover: Story = { args: { scheme: "positive", state: "hover" } };
export const SchemeDangerVariantSecondary: Story = { args: { scheme: "danger", variant: "secondary" } };
export const SchemeDangerStateHover: Story = { args: { scheme: "danger", state: "hover" } };
export const SchemeWarningVariantSecondary: Story = { args: { scheme: "warning", variant: "secondary" } };
export const SchemeWarningStateHover: Story = { args: { scheme: "warning", state: "hover" } };
export const SchemeNeutralStateHoverVariantSecondary: Story = { args: { scheme: "neutral", state: "hover", variant: "secondary" } };
export const SchemePositiveStateHoverVariantSecondary: Story = { args: { scheme: "positive", state: "hover", variant: "secondary" } };
export const SchemeDangerStateHoverVariantSecondary: Story = { args: { scheme: "danger", state: "hover", variant: "secondary" } };
export const SchemeWarningStateHoverVariantSecondary: Story = { args: { scheme: "warning", state: "hover", variant: "secondary" } };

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
            <Tag {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>secondary</span>
            <Tag {...assembleArgs({ ...args, variant: "secondary" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <Tag {...assembleArgs({ ...args, state: "hover" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>scheme</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>neutral</span>
            <Tag {...assembleArgs({ ...args, scheme: "neutral" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>positive</span>
            <Tag {...assembleArgs({ ...args, scheme: "positive" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>danger</span>
            <Tag {...assembleArgs({ ...args, scheme: "danger" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>warning</span>
            <Tag {...assembleArgs({ ...args, scheme: "warning" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>state: hover · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, state: "hover", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: neutral · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "neutral", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: neutral · state: hover</span>
            <Tag {...assembleArgs({ ...args, scheme: "neutral", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: positive · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "positive", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: positive · state: hover</span>
            <Tag {...assembleArgs({ ...args, scheme: "positive", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: danger · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "danger", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: danger · state: hover</span>
            <Tag {...assembleArgs({ ...args, scheme: "danger", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: warning · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "warning", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: warning · state: hover</span>
            <Tag {...assembleArgs({ ...args, scheme: "warning", state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: neutral · state: hover · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "neutral", state: "hover", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: positive · state: hover · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "positive", state: "hover", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: danger · state: hover · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "danger", state: "hover", variant: "secondary" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>scheme: warning · state: hover · variant: secondary</span>
            <Tag {...assembleArgs({ ...args, scheme: "warning", state: "hover", variant: "secondary" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
