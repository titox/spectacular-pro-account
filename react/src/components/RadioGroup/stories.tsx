// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { RadioGroup } from './scaffold';
import { RadioGroupDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof RadioGroup>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof RadioGroup> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["groupLabel"] === '' ? { groupLabel: null } : {}),
  };
};

const meta = {
  title: 'Components/Radio Group/React',
  id: 'components-radio-group',
  component: RadioGroup,
  argTypes: {
    orientation: { control: 'select', options: ["horizontal","vertical"], table: { defaultValue: { summary: "horizontal" } } },
    groupLabel: { control: 'text' },
  },
  args: {
    ...RadioGroupDefaults,
    groupLabel: "Delivery speed",
  },
  render: (args) => <RadioGroup {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OrientationVertical: Story = { args: { orientation: "vertical" } };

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
            <RadioGroup {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>orientation</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>vertical</span>
            <RadioGroup {...assembleArgs({ ...args, orientation: "vertical" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
