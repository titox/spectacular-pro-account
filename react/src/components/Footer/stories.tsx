// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Footer } from './scaffold';
import { FooterDefaults } from './contract';
import { TextLinkList } from '../TextLinkList/scaffold';
import { TextLinkListItem } from '../TextLinkListItem/scaffold';

const meta = {
  title: 'Components/Footer/React',
  id: 'components-footer',
  component: Footer,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    slot: { control: false },
    title: { control: false },
  },
  args: {
    ...FooterDefaults,
    title: (
      <>
        {/* title: slotContentExamples/footer__title__default */}
        <div data-element="figma" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: 'fit-content', flexShrink: '0' }}>
          <div data-element="icon" style={{ width: '23.33px', height: '35px', flexShrink: '0' }} />
        </div>
        <div data-element="buttonList" style={{ display: 'flex', flexDirection: 'row', gap: 'var(--size-space-400)', alignItems: 'center', width: 'fit-content', flexShrink: '0' }}>
          <div data-element="xLogo" style={{ position: 'relative', width: '23.98px', height: '24px', flexShrink: '0' }}>
            <div data-element="icon2" style={{ position: 'absolute' }} />
          </div>
          <div data-element="logoInstagram" style={{ position: 'relative', width: '24px', height: '24px', flexShrink: '0', overflow: 'hidden' }}>
            <div data-element="icon3" style={{ position: 'absolute' }} />
          </div>
          <div data-element="logoYoutube" style={{ position: 'relative', width: '24px', height: '24px', flexShrink: '0', overflow: 'hidden' }}>
            <div data-element="icon4" style={{ position: 'absolute' }} />
          </div>
          <div data-element="linkedIn" style={{ position: 'relative', width: '24px', height: '24px', flexShrink: '0', overflow: 'hidden' }}>
            <div data-element="icon5" style={{ position: 'absolute' }} />
          </div>
        </div>
      </>
    ),
    slot: (
      <>
        {/* slot: slotContentExamples/footer__slot__default */}
        <TextLinkList hasTitle density="default" slot={<>
              {/* slot: slotContentExamples/textLinkList__slot__default__3 */}
              <TextLinkListItem text="Blog" />
              <TextLinkListItem text="Best practices" />
              <TextLinkListItem text="Colors" />
              <TextLinkListItem text="Color wheel" />
              <TextLinkListItem text="Support" />
              <TextLinkListItem text="Developers" />
              <TextLinkListItem text="Resource library" />
            </>} style={{ width: '262px', flexShrink: '0' }} />
        <TextLinkList hasTitle density="default" style={{ width: '262px', flexShrink: '0' }} />
        <TextLinkList hasTitle density="default" style={{ width: '262px', flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    slot: (
      <>
        {/* slot: slotContentExamples/footer__slot__mobile */}
        <TextLinkList hasTitle density="tight" slot={<>
              {/* slot: slotContentExamples/textLinkList__slot__default__3 */}
              <TextLinkListItem text="Blog" />
              <TextLinkListItem text="Best practices" />
              <TextLinkListItem text="Colors" />
              <TextLinkListItem text="Color wheel" />
              <TextLinkListItem text="Support" />
              <TextLinkListItem text="Developers" />
              <TextLinkListItem text="Resource library" />
            </>} style={{ flex: '1 0 0' }} />
        <TextLinkList hasTitle density="tight" style={{ flex: '1 0 0' }} />
        <TextLinkList hasTitle density="tight" style={{ flex: '1 0 0' }} />
      </>
    ),
  },
};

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
            <Footer {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <Footer {...args} {...{ platform: "mobile",
              slot: (
                <>
        {/* slot: slotContentExamples/footer__slot__mobile */}
        <TextLinkList hasTitle density="tight" slot={<>
              {/* slot: slotContentExamples/textLinkList__slot__default__3 */}
              <TextLinkListItem text="Blog" />
              <TextLinkListItem text="Best practices" />
              <TextLinkListItem text="Colors" />
              <TextLinkListItem text="Color wheel" />
              <TextLinkListItem text="Support" />
              <TextLinkListItem text="Developers" />
              <TextLinkListItem text="Resource library" />
            </>} style={{ flex: '1 0 0' }} />
        <TextLinkList hasTitle density="tight" style={{ flex: '1 0 0' }} />
        <TextLinkList hasTitle density="tight" style={{ flex: '1 0 0' }} />
                </>
              ),
            }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
