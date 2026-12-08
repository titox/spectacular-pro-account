// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AvatarBlock } from './component';

type StoryArgs = React.ComponentProps<typeof AvatarBlock>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof AvatarBlock> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["title"] === '' ? { title: null } : {}),
    ...(rest["description"] === '' ? { description: null } : {}),
  };
};

const meta = {
  title: 'Components/Avatar Block/React',
  id: 'components-avatar-block',
  component: AvatarBlock,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    title: "Title",
    description: "Description",
  },
  render: (args) => <AvatarBlock {...assembleArgs(args)} />,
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
            <AvatarBlock {...assembleArgs(args)} />
          </div>
        </div>
      </div>
    </div>
  ),
};
