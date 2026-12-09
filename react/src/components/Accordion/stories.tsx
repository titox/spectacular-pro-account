// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Accordion } from './scaffold';
import { AccordionItem } from '../AccordionItem/scaffold';

const meta = {
  title: 'Components/Accordion/React',
  id: 'components-accordion',
  component: Accordion,
  argTypes: {
    items: { control: false },
  },
  args: {
    items: (
      <>
        {/* items: slotContentExamples/accordion__items__default */}
        <AccordionItem content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" style={{ width: '100%', flexShrink: '0' }} />
        <AccordionItem content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" style={{ width: '100%', flexShrink: '0' }} />
        <AccordionItem content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" style={{ width: '100%', flexShrink: '0' }} />
        <AccordionItem content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof Accordion>;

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
            <Accordion {...args} />
          </div>
        </div>
      </div>
    </div>
  ),
};
