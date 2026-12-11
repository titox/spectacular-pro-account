// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PanelImageContent } from './scaffold';
import { PanelImageContentDefaults } from './contract';
import { TextContentHeading } from '../TextContentHeading/component';
import { Text } from '../Text/scaffold';

const meta = {
  title: 'Components/Panel Image Content/React',
  id: 'components-panel-image-content',
  component: PanelImageContent,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    textContentFlow: { control: false },
  },
  args: {
    ...PanelImageContentDefaults,
    textContentFlow: (
      <>
        {/* textContentFlow: slotContentExamples/panelImageContent__textContentFlow__default */}
        <TextContentHeading subheading="Subheading" heading="Heading" align="start" style={{ width: '100%', flexShrink: '0' }} />
        <Text text="Body text for your whole article or post. We’ll put in some lorem ipsum to show how a filled-out page might look:" style={{ width: '100%', flexShrink: '0' }} />
        <Text text="Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui  international first-class nulla ut. Punctual adipisicing, essential lovely queen tempor eiusmod irure. Exclusive izakaya charming Scandinavian impeccable aute quality of life soft power pariatur Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter destination Toto remarkable officia Helsinki excepteur Basset hound. Zürich sleepy perfect consectetur." style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof PanelImageContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = { args: { platform: "mobile" } };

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
            <PanelImageContent {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <PanelImageContent {...args} {...{ platform: "mobile" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
