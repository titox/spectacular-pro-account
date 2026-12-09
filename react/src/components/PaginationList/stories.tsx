// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PaginationList } from './scaffold';
import { PaginationPage } from '../PaginationPage/component';
import { PaginationGap } from '../PaginationGap/scaffold';

const meta = {
  title: 'Components/Pagination List/React',
  id: 'components-pagination-list',
  component: PaginationList,
  argTypes: {
    slot: { control: false },
  },
  args: {
  },
  render: (args) => (
    <PaginationList {...args}>
        {/* slot: slotContentExamples/paginationList__slot__default */}
        <PaginationPage number="1" state="current" style={{ flexShrink: '0' }} />
        <PaginationPage number="2" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="3" state="default" style={{ flexShrink: '0' }} />
        <PaginationGap style={{ flexShrink: '0' }} />
        <PaginationPage number="67" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="68" state="default" style={{ flexShrink: '0' }} />
    </PaginationList>
  ),
} satisfies Meta<typeof PaginationList>;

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
            <PaginationList {...args}>
        {/* slot: slotContentExamples/paginationList__slot__default */}
        <PaginationPage number="1" state="current" style={{ flexShrink: '0' }} />
        <PaginationPage number="2" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="3" state="default" style={{ flexShrink: '0' }} />
        <PaginationGap style={{ flexShrink: '0' }} />
        <PaginationPage number="67" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="68" state="default" style={{ flexShrink: '0' }} />
            </PaginationList>
          </div>
        </div>
      </div>
    </div>
  ),
};
