// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TagToggleGroup } from './component';
import { TagToggle } from '../TagToggle/component';

const meta = {
  title: 'Components/Tag Toggle Group/React',
  id: 'components-tag-toggle-group',
  component: TagToggleGroup,
  argTypes: {
    slot: { control: false },
  },
  args: {
  },
  render: (args) => (
    <TagToggleGroup {...args}>
        {/* slot: slotContentExamples/tagToggleGroup__slot__default */}
        <TagToggle icon="check" label="Label" state="on" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
    </TagToggleGroup>
  ),
} satisfies Meta<typeof TagToggleGroup>;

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
            <TagToggleGroup {...args}>
        {/* slot: slotContentExamples/tagToggleGroup__slot__default */}
        <TagToggle icon="check" label="Label" state="on" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
        <TagToggle icon="check" label="Label" state="off" style={{ flexShrink: '0' }} />
            </TagToggleGroup>
          </div>
        </div>
      </div>
    </div>
  ),
};
