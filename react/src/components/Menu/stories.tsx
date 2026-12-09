// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Menu } from './scaffold';
import { MenuSeparator } from '../MenuSeparator/scaffold';
import { MenuItem } from '../MenuItem/scaffold';

const meta = {
  title: 'Components/Menu/React',
  id: 'components-menu',
  component: Menu,
  argTypes: {
    slot: { control: false },
  },
  args: {
    slot: (
      <>
        {/* slot: slotContentExamples/menu__slot__default */}
        <div data-element="menuHeader" style={{ display: 'flex', flexDirection: 'column', padding: 'var(--size-space-200) var(--size-space-400) var(--size-space-100) var(--size-space-400)', height: 'fit-content', flexShrink: '0', overflow: 'hidden' }}>
          <span data-element="heading" style={{ flexShrink: '0', color: 'var(--color-text-default-secondary)', font: 'var(--body-small)' }}>Heading</span>
          <span data-element="heading2" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-strong)' }}>Heading</span>
        </div>
        <MenuSeparator style={{ width: '100%', flexShrink: '0' }} />
        <div data-element="menuSection" style={{ display: 'flex', flexDirection: 'column', height: 'fit-content', flexShrink: '0', borderRadius: '8px', overflow: 'hidden' }}>
          <MenuItem icon="star" description="Menu description." label="Menu Label" hasShortcut state="default" style={{ width: '285px', flexShrink: '0' }} />
          <MenuItem icon="star" description="Menu description." label="Menu Label" hasShortcut state="default" style={{ width: '100%', flexShrink: '0' }} />
          <MenuItem icon="star" description="Menu description." label="Menu Label" hasShortcut state="default" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <MenuSeparator style={{ width: '100%', flexShrink: '0' }} />
        <div data-element="menuSection2" style={{ display: 'flex', flexDirection: 'column', flexShrink: '0' }}>
          <MenuItem icon="star" description="Menu description." label="Menu Label" hasShortcut state="default" style={{ width: '100%', flexShrink: '0' }} />
          <MenuItem icon="star" description="Menu description." label="Menu Label" hasShortcut state="default" style={{ width: '285px', flexShrink: '0' }} />
        </div>
      </>
    ),
  },
} satisfies Meta<typeof Menu>;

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
            <Menu {...args} />
          </div>
        </div>
      </div>
    </div>
  ),
};
