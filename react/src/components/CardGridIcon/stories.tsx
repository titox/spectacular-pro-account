// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { CardGridIcon } from './scaffold';
import { CardGridIconDefaults } from './contract';
import { Card } from '../Card/scaffold';

const meta = {
  title: 'Components/Card Grid Icon/React',
  id: 'components-card-grid-icon',
  component: CardGridIcon,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    cards: { control: false },
  },
  args: {
    ...CardGridIconDefaults,
    cards: (
      <>
        {/* cards: slotContentExamples/cardGridIcon__cards__default */}
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" body2={<>
              {/* body2: slotContentExamples/card__body2__default */}
              <div data-element="text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-200)', width: '100%', height: 'fit-content' }}>
                <span data-element="title" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--heading)' }}>Title</span>
                <span data-element="bodyTextForWhateverYouDLikeToSayAddMainTakeawayPointsQuotesAnecdotesOrEvenAVeryVeryShortStory" style={{ flexShrink: '0', color: 'var(--color-text-default-secondary)', font: 'var(--body-base)' }}>Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. </span>
              </div>
            </>} style={{ width: '301.33px', flexShrink: '0' }} />
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" style={{ flex: '1 0 0' }} />
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" style={{ flex: '1 0 0' }} />
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" style={{ flex: '1 0 0' }} />
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" style={{ flex: '1 0 0' }} />
        <Card icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" button={false} assetType="icon" variant="default" direction="horizontal" style={{ flex: '1 0 0' }} />
      </>
    ),
  },
} satisfies Meta<typeof CardGridIcon>;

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
            <CardGridIcon {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <CardGridIcon {...args} {...{ platform: "mobile" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
