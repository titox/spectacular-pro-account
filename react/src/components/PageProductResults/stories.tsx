// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PageProductResults } from './component';
import { PageProductResultsDefaults } from './contract';
import { Text } from '../Text/scaffold';
import { Tag } from '../Tag/scaffold';
import { CheckboxGroup } from '../CheckboxGroup/component';
import { SliderField } from '../SliderField/component';
import { ProductInfoCard } from '../ProductInfoCard/component';
import { TextStrong } from '../TextStrong/component';
import { CheckboxField } from '../CheckboxField/scaffold';

const meta = {
  title: 'Components/Page Product Results/React',
  id: 'components-page-product-results',
  component: PageProductResults,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    slot: { control: false },
    cardGrid: { control: false },
  },
  args: {
    ...PageProductResultsDefaults,
    slot: (
      <>
        {/* slot: slotContentExamples/pageProductResults__slot__default */}
        <div data-element="section" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Keywords" style={{ flexShrink: '0' }} />
          <div data-element="keywordList" style={{ display: 'flex', flexDirection: 'row', gap: 'var(--size-space-100)', flexShrink: '0', borderRadius: 'var(--size-radius-100)' }}>
            <Tag label="Spring" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Smart" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Modern" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <div data-element="section2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <CheckboxGroup orientation="horizontal" style={{ flexShrink: '0' }} />
        </div>
        <SliderField label="Label" hasLabel state="default" style={{ width: '100%', flexShrink: '0' }} />
        <div data-element="section3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Color" style={{ flexShrink: '0' }} />
          <CheckboxGroup orientation="horizontal" style={{ height: '202px', flexShrink: '0' }} />
        </div>
        <div data-element="section4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Size" style={{ flexShrink: '0' }} />
          <CheckboxGroup orientation="horizontal" style={{ height: '202px', flexShrink: '0' }} />
        </div>
      </>
    ),
    cardGrid: (
      <>
        {/* cardGrid: slotContentExamples/pageProductResults__cardGrid__default */}
        <ProductInfoCard showDescription={false} body={<>
              {/* body: slotContentExamples/productInfoCard__body__default */}
              <Text text="Text" style={{ width: '100%' }} />
              <TextStrong text="$0" />
            </>} style={{ flex: '1 0 0' }} />
        <ProductInfoCard showDescription={false} style={{ flex: '1 0 0' }} />
        <ProductInfoCard showDescription={false} style={{ flex: '1 0 0' }} />
        <ProductInfoCard showDescription={false} style={{ flex: '1 0 0' }} />
        <ProductInfoCard showDescription={false} style={{ flex: '1 0 0' }} />
        <ProductInfoCard showDescription={false} style={{ flex: '1 0 0' }} />
      </>
    ),
  },
} satisfies Meta<typeof PageProductResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    slot: (
      <>
        {/* slot: slotContentExamples/pageProductResults__slot__mobile */}
        <div data-element="section" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Keywords" style={{ flexShrink: '0' }} />
          <div data-element="keywordList" style={{ display: 'flex', flexDirection: 'row', gap: '4px var(--size-space-100)', flexShrink: '0', background: 'var(--color-background-default-secondary)', borderRadius: 'var(--size-radius-100)' }}>
            <Tag label="Spring" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Smart" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Modern" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <div data-element="section2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <div data-element="fieldset" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <SliderField label="Label" hasLabel state="default" style={{ width: '100%', flexShrink: '0' }} />
        <div data-element="section3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Color" style={{ flexShrink: '0' }} />
          <div data-element="fieldset2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <div data-element="section4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Size" style={{ flexShrink: '0' }} />
          <div data-element="fieldset3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ width: '100%', flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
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
            <PageProductResults {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <PageProductResults {...args} {...{ platform: "mobile",
              slot: (
                <>
        {/* slot: slotContentExamples/pageProductResults__slot__mobile */}
        <div data-element="section" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Keywords" style={{ flexShrink: '0' }} />
          <div data-element="keywordList" style={{ display: 'flex', flexDirection: 'row', gap: '4px var(--size-space-100)', flexShrink: '0', background: 'var(--color-background-default-secondary)', borderRadius: 'var(--size-radius-100)' }}>
            <Tag label="Spring" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Smart" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
            <Tag label="Modern" removable scheme="neutral" state="default" variant="secondary" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <div data-element="section2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flexShrink: '0' }}>
          <div data-element="fieldset" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <SliderField label="Label" hasLabel state="default" style={{ width: '100%', flexShrink: '0' }} />
        <div data-element="section3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Color" style={{ flexShrink: '0' }} />
          <div data-element="fieldset2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
        <div data-element="section4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <Text text="Size" style={{ flexShrink: '0' }} />
          <div data-element="fieldset3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ width: '100%', flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
            <CheckboxField required error="Error" hasError={false} label="Label" description="Description" hasDescription={false} state="default" valueType="checked" style={{ flexShrink: '0' }} />
          </div>
        </div>
                </>
              ),
            }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
