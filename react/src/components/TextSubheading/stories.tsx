// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextSubheading } from './scaffold';

type StoryArgs = React.ComponentProps<typeof TextSubheading>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof TextSubheading> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["text"] === '' ? { text: null } : {}),
  };
};

const meta = {
  title: 'Components/Text Subheading/React',
  id: 'components-text-subheading',
  component: TextSubheading,
  argTypes: {
    text: { control: 'text' },
  },
  args: {
    text: "Text Subheading",
  },
  render: (args) => <TextSubheading {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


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
            <TextSubheading {...assembleArgs(args)} />
          </div>
        </div>
      </div>
    </div>
  ),
};
