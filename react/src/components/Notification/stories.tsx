// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Notification } from './component';
import { NotificationDefaults } from './contract';
import { Button } from '../Button/component';
import { IconButton } from '../IconButton/scaffold';
import { ButtonDanger } from '../ButtonDanger/scaffold';

type StoryArgs = React.ComponentProps<typeof Notification>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Notification> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["icon"] === '' ? { icon: null } : {}),
    ...(rest["title"] === '' ? { title: null } : {}),
    ...(rest["body"] === '' ? { body: null } : {}),
  };
};

const meta = {
  title: 'Components/Notification/React',
  id: 'components-notification',
  component: Notification,
  argTypes: {
    variant: { control: 'select', options: ["message","alert"], table: { defaultValue: { summary: "message" } } },
    dismissible: { table: { defaultValue: { summary: "true" } } },
    icon: { control: 'text' },
    hasIcon: { table: { defaultValue: { summary: "true" } } },
    hasButton: { table: { defaultValue: { summary: "true" } } },
    title: { control: 'text' },
    body: { control: 'text' },
    title2: { control: false },
  },
  args: {
    ...NotificationDefaults,
    icon: "info",
    title: "Title",
    body: "Body text.",
    title2: (
      <>
        {/* title2: slotContentExamples/notification__title2__default */}
        <span data-element="info" data-content="glyph" aria-hidden="true" style={{ display: 'inline-block', WebkitMask: "url('/assets/icons/info.svg') no-repeat center / contain", mask: "url('/assets/icons/info.svg') no-repeat center / contain" }} />
        <div data-element="stack" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flex: '1 0 0', height: 'fit-content' }}>
          <div data-element="content" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', flexShrink: '0' }}>
            <span data-element="title" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-strong)' }}>Title</span>
            <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-default-default)', font: 'var(--body-base)' }}>Body text.</span>
          </div>
          <Button label="Button" variant="primary" state="default" size="small" style={{ flexShrink: '0' }} />
        </div>
        <IconButton icon="x" variant="subtle" state="default" size="small" style={{ position: 'absolute', insetBlockStart: '-8px', insetInlineEnd: '-8px', flexShrink: '0' }} />
      </>
    ),
  },
  render: (args) => <Notification {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VariantAlert: Story = {
  args: {
    variant: "alert",
    title2: (
      <>
        {/* title2: slotContentExamples/notification__title2__alert */}
        <span data-element="info" data-content="glyph" aria-hidden="true" style={{ display: 'inline-block', WebkitMask: "url('/assets/icons/info.svg') no-repeat center / contain", mask: "url('/assets/icons/info.svg') no-repeat center / contain" }} />
        <div data-element="stack" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flex: '1 0 0', height: 'fit-content' }}>
          <div data-element="content" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', flexShrink: '0' }}>
            <span data-element="title" style={{ flexShrink: '0', color: 'var(--color-text-danger-on-danger-tertiary)', font: 'var(--body-strong)' }}>Title</span>
            <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-danger-on-danger-tertiary)', font: 'var(--body-base)' }}>Body text.</span>
          </div>
          <ButtonDanger label="Button" variant="primary" state="default" size="small" style={{ flexShrink: '0' }} />
        </div>
        {/* instance: iconButtonDanger — no generated component found */}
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
            <Notification {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>alert</span>
            <Notification {...assembleArgs({ ...args, variant: "alert",
              title2: (
                <>
        {/* title2: slotContentExamples/notification__title2__alert */}
        <span data-element="info" data-content="glyph" aria-hidden="true" style={{ display: 'inline-block', WebkitMask: "url('/assets/icons/info.svg') no-repeat center / contain", mask: "url('/assets/icons/info.svg') no-repeat center / contain" }} />
        <div data-element="stack" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-400)', flex: '1 0 0', height: 'fit-content' }}>
          <div data-element="content" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--size-space-100)', flexShrink: '0' }}>
            <span data-element="title" style={{ flexShrink: '0', color: 'var(--color-text-danger-on-danger-tertiary)', font: 'var(--body-strong)' }}>Title</span>
            <span data-element="bodyText" style={{ flexShrink: '0', color: 'var(--color-text-danger-on-danger-tertiary)', font: 'var(--body-base)' }}>Body text.</span>
          </div>
          <ButtonDanger label="Button" variant="primary" state="default" size="small" style={{ flexShrink: '0' }} />
        </div>
        {/* instance: iconButtonDanger — no generated component found */}
                </>
              ),
            })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
