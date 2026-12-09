// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tooltip } from './component';
import { TooltipDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Tooltip>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Tooltip> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["title"] === '' ? { title: null } : {}),
    ...(rest["body"] === '' ? { body: null } : {}),
  };
};

const meta = {
  title: 'Components/Tooltip/React',
  id: 'components-tooltip',
  component: Tooltip,
  argTypes: {
    placement: { control: 'select', options: ["top","left","right","bottom"], table: { defaultValue: { summary: "top" } } },
    title: { control: 'text' },
    body: { control: 'text' },
    hasBody: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...TooltipDefaults,
    title: "Title",
    body: "Body text",
    slot: (
      <>
        {/* slot: slotContentExamples/tooltip__slot__default */}
        Title
        Body text
      </>
    ),
  },
  render: (args) => <Tooltip {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlacementLeft: Story = { args: { placement: "left" } };
export const PlacementRight: Story = { args: { placement: "right" } };
export const PlacementBottom: Story = { args: { placement: "bottom" } };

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
            <Tooltip {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>placement</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>left</span>
            <Tooltip {...assembleArgs({ ...args, placement: "left" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>right</span>
            <Tooltip {...assembleArgs({ ...args, placement: "right" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>bottom</span>
            <Tooltip {...assembleArgs({ ...args, placement: "bottom" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
