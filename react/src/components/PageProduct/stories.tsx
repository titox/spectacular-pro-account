// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PageProduct } from './scaffold';
import { PageProductDefaults } from './contract';
import { TextHeading } from '../TextHeading/scaffold';
import { Tag } from '../Tag/scaffold';
import { TextPrice } from '../TextPrice/scaffold';
import { Text } from '../Text/scaffold';
import { SelectField } from '../SelectField/scaffold';
import { Button } from '../Button/component';
import { Accordion } from '../Accordion/scaffold';

const meta = {
  title: 'Components/Page Product/React',
  id: 'components-page-product',
  component: PageProduct,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    column: { control: false },
  },
  args: {
    ...PageProductDefaults,
    column: (
      <>
        {/* column: slotContentExamples/pageProduct__column__default */}
        <div data-element="body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <div data-element="title" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
            <TextHeading text="Text Heading" style={{ width: '100%', flexShrink: '0' }} />
            <div data-element="price" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', justifyContent: 'center', flexShrink: '0' }}>
              <Tag label="Tag" removable={false} scheme="positive" state="default" variant="secondary" style={{ flexShrink: '0' }} />
              <TextPrice price="50" currency="$" size="large" style={{ flexShrink: '0' }} />
            </div>
          </div>
          <Text text="Text" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <div data-element="fields" style={{ display: 'flex', flexDirection: 'row', gap: 'var(--size-space-600)', alignItems: 'center', flexShrink: '0' }}>
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ flex: '1 0 0' }} />
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ flex: '1 0 0' }} />
        </div>
        <Button label="Button" variant="primary" state="default" size="medium" style={{ width: '100%', flexShrink: '0' }} />
        <Accordion items={<>
              {/* items: slotContentExamples/accordion__items__default */}
            </>} style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof PageProduct>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    column: (
      <>
        {/* column: slotContentExamples/pageProduct__column__mobile */}
        <div data-element="body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <div data-element="title" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
            <TextHeading text="Text Heading" style={{ width: '100%', flexShrink: '0' }} />
            <div data-element="price" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', justifyContent: 'center', flexShrink: '0' }}>
              <Tag label="Tag" removable={false} scheme="positive" state="default" variant="secondary" style={{ flexShrink: '0' }} />
              <TextPrice price="50" currency="$" size="large" style={{ flexShrink: '0' }} />
            </div>
          </div>
          <Text text="Text" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <div data-element="fields" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', justifyContent: 'center', flexShrink: '0' }}>
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ width: '100%', flexShrink: '0' }} />
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <Button label="Button" variant="primary" state="default" size="medium" style={{ width: '100%', flexShrink: '0' }} />
        <Accordion items={<>
              {/* items: slotContentExamples/accordion__items__default */}
            </>} style={{ width: '100%', flexShrink: '0' }} />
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
            <PageProduct {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <PageProduct {...args} {...{ platform: "mobile",
              column: (
                <>
        {/* column: slotContentExamples/pageProduct__column__mobile */}
        <div data-element="body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <div data-element="title" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
            <TextHeading text="Text Heading" style={{ width: '100%', flexShrink: '0' }} />
            <div data-element="price" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', justifyContent: 'center', flexShrink: '0' }}>
              <Tag label="Tag" removable={false} scheme="positive" state="default" variant="secondary" style={{ flexShrink: '0' }} />
              <TextPrice price="50" currency="$" size="large" style={{ flexShrink: '0' }} />
            </div>
          </div>
          <Text text="Text" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <div data-element="fields" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', justifyContent: 'center', flexShrink: '0' }}>
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ width: '100%', flexShrink: '0' }} />
          <SelectField error="Error" value="Value" open={false} label="Label" state="default" valueType="default" style={{ width: '100%', flexShrink: '0' }} />
        </div>
        <Button label="Button" variant="primary" state="default" size="medium" style={{ width: '100%', flexShrink: '0' }} />
        <Accordion items={<>
              {/* items: slotContentExamples/accordion__items__default */}
            </>} style={{ width: '100%', flexShrink: '0' }} />
                </>
              ),
            }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
