// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Card } from './scaffold';
import { CardDefaults } from './contract';
import { ButtonGroup } from '../ButtonGroup/component';

type StoryArgs = React.ComponentProps<typeof Card>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Card> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["heading"] === '' ? { heading: null } : {}),
    ...(rest["body"] === '' ? { body: null } : {}),
    ...(rest["icon"] === '' ? { icon: null } : {}),
  };
};

const meta = {
  title: 'Components/Card/React',
  id: 'components-card',
  component: Card,
  argTypes: {
    assetType: { control: 'select', options: ["icon","image"], table: { defaultValue: { summary: "icon" } } },
    variant: { control: 'select', options: ["stroke","default"], table: { defaultValue: { summary: "stroke" } } },
    direction: { control: 'select', options: ["horizontal","vertical"], table: { defaultValue: { summary: "horizontal" } } },
    button: { table: { defaultValue: { summary: "true" } } },
    heading: { control: 'text' },
    body: { control: 'text' },
    icon: { control: 'text' },
    body2: { control: false },
  },
  args: {
    ...CardDefaults,
    heading: "Title",
    body: "Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. ",
    icon: "info",
    body2: (
      <>
        {/* body2: slotContentExamples/card__body2__default */}
        <div data-element="text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-200)', flexShrink: '0' }}>
          <span data-element="title" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--heading)' }}>Title</span>
          <span data-element="bodyTextForWhateverYouDLikeToSayAddMainTakeawayPointsQuotesAnecdotesOrEvenAVeryVeryShortStory" style={{ flexShrink: '0', color: 'var(--color-text-default-secondary)', font: 'var(--body-base)' }}>Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. </span>
        </div>
        <ButtonGroup buttonEnd buttonStart={false} align="start" style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
  render: (args) => <Card {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DirectionVertical: Story = { args: { direction: "vertical" } };
export const VariantDefault: Story = { args: { variant: "default" } };
export const AssetTypeImage: Story = { args: { assetType: "image" } };
export const VariantDefaultDirectionVertical: Story = { args: { variant: "default", direction: "vertical" } };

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
            <Card {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>direction</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>vertical</span>
            <Card {...assembleArgs({ ...args, direction: "vertical" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>default</span>
            <Card {...assembleArgs({ ...args, variant: "default" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>assetType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>image</span>
            <Card {...assembleArgs({ ...args, assetType: "image" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>variant: default · direction: vertical</span>
            <Card {...assembleArgs({ ...args, variant: "default", direction: "vertical" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
