// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { DialogBody } from './component';
import { DialogBodyDefaults } from './contract';
import { ButtonGroup } from '../ButtonGroup/component';

type StoryArgs = React.ComponentProps<typeof DialogBody>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof DialogBody> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["body"] === '' ? { body: null } : {}),
    ...(rest["heading"] === '' ? { heading: null } : {}),
  };
};

const meta = {
  title: 'Components/Dialog Body/React',
  id: 'components-dialog-body',
  component: DialogBody,
  argTypes: {
    type: { control: 'select', options: ["card","sheet"], table: { defaultValue: { summary: "card" } } },
    dismissible: { table: { defaultValue: { summary: "true" } } },
    body: { control: 'text' },
    heading: { control: 'text' },
    slot: { control: false },
    layer: { control: false },
  },
  args: {
    ...DialogBodyDefaults,
    body: "Body text",
    heading: "Text Heading",
    slot: (
      <>
        {/* slot: slotContentExamples/dialogBody__slot__default */}
        <div data-element="containerTextHeading" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <span data-element="textHeading" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--heading)' }}>Text Heading</span>
          <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-base)' }}>Body text</span>
        </div>
        <ButtonGroup buttonEnd buttonStart align="end" style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
  render: (args) => <DialogBody {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TypeSheet: Story = {
  args: {
    type: "sheet",
    layer: (
      <>
        {/* layer: slotContentExamples/dialogBody__layer__sheet */}
        <div data-element="containerTextHeading" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <span data-element="textHeading" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--heading)' }}>Text Heading</span>
          <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-base)' }}>Body text</span>
        </div>
        <ButtonGroup buttonEnd buttonStart align="end" style={{ width: '100%', flexShrink: '0' }} />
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
            <DialogBody {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>type</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>sheet</span>
            <DialogBody {...assembleArgs({ ...args, type: "sheet",
              layer: (
                <>
        {/* layer: slotContentExamples/dialogBody__layer__sheet */}
        <div data-element="containerTextHeading" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-300)', flexShrink: '0' }}>
          <span data-element="textHeading" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--heading)' }}>Text Heading</span>
          <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-base)' }}>Body text</span>
        </div>
        <ButtonGroup buttonEnd buttonStart align="end" style={{ width: '100%', flexShrink: '0' }} />
                </>
              ),
            })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
