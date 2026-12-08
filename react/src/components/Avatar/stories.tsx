// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Avatar } from './component';
import { AvatarDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Avatar>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Avatar> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["initials"] === '' ? { initials: null } : {}),
  };
};

const meta = {
  title: 'Components/Avatar/React',
  id: 'components-avatar',
  component: Avatar,
  argTypes: {
    type: { control: 'select', options: ["initial","image"], table: { defaultValue: { summary: "image" } } },
    size: { control: 'select', options: ["large","small","medium"], table: { defaultValue: { summary: "large" } } },
    shape: { control: 'select', options: ["circle","square"], table: { defaultValue: { summary: "circle" } } },
    initials: { control: 'text' },
  },
  args: {
    ...AvatarDefaults,
    initials: "F",
  },
  render: (args) => <Avatar {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ShapeSquare: Story = { args: { shape: "square" } };
export const SizeSmall: Story = { args: { size: "small" } };
export const SizeMedium: Story = { args: { size: "medium" } };
export const TypeInitial: Story = { args: { type: "initial" } };
export const SizeSmallShapeSquare: Story = { args: { size: "small", shape: "square" } };
export const SizeMediumShapeSquare: Story = { args: { size: "medium", shape: "square" } };
export const TypeInitialSizeSmall: Story = { args: { type: "initial", size: "small" } };
export const TypeInitialSizeMedium: Story = { args: { type: "initial", size: "medium" } };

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
            <Avatar {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>shape</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>square</span>
            <Avatar {...assembleArgs({ ...args, shape: "square" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>size</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>small</span>
            <Avatar {...assembleArgs({ ...args, size: "small" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>medium</span>
            <Avatar {...assembleArgs({ ...args, size: "medium" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>type</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>initial</span>
            <Avatar {...assembleArgs({ ...args, type: "initial" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>size: small · shape: square</span>
            <Avatar {...assembleArgs({ ...args, size: "small", shape: "square" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>size: medium · shape: square</span>
            <Avatar {...assembleArgs({ ...args, size: "medium", shape: "square" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>type: initial · size: small</span>
            <Avatar {...assembleArgs({ ...args, type: "initial", size: "small" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>type: initial · size: medium</span>
            <Avatar {...assembleArgs({ ...args, type: "initial", size: "medium" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
