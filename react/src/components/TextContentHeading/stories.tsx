// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextContentHeading } from './component';
import { TextContentHeadingDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof TextContentHeading>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof TextContentHeading> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["heading"] === '' ? { heading: null } : {}),
    ...(rest["subheading"] === '' ? { subheading: null } : {}),
  };
};

const meta = {
  title: 'Components/Text Content Heading/React',
  id: 'components-text-content-heading',
  component: TextContentHeading,
  argTypes: {
    align: { control: 'select', options: ["start","center"], table: { defaultValue: { summary: "start" } } },
    heading: { control: 'text' },
    subheading: { control: 'text' },
  },
  args: {
    ...TextContentHeadingDefaults,
    heading: "Heading",
    subheading: "Subheading",
  },
  render: (args) => <TextContentHeading {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AlignCenter: Story = { args: { align: "center" } };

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
            <TextContentHeading {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>align</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>center</span>
            <TextContentHeading {...assembleArgs({ ...args, align: "center" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
