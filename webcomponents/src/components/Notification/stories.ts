// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { NotificationDefaults, type NotificationProps } from './contract';
import '../Button/component';
import '../IconButton/scaffold';
import '../ButtonDanger/scaffold';
import { glyphUrl } from '../../_runtime';

type Args = NotificationProps & {
  title2?: unknown;
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["icon"] === '' ? { icon: null } : {}),
  ...(a["title"] === '' ? { title: null } : {}),
  ...(a["body"] === '' ? { body: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <notification-el variant=${a.variant ?? nothing} .dismissible=${a.dismissible ?? false} icon=${a.icon ?? nothing} .hasIcon=${a.hasIcon ?? false} .hasButton=${a.hasButton ?? false} title=${a.title ?? nothing} body=${a.body ?? nothing}>
    ${a.title2 != null ? html`<div slot="title2" style="display: contents">${a.title2}</div>` : nothing}
  </notification-el>
`;

const meta = {
  title: 'Components/Notification/Web component',
  id: 'web-components-notification',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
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
    title2: html`
      <!-- title2: slotContentExamples/notification__title2__default -->
      <span data-element="info" data-content="glyph" aria-hidden="true" style="display: inline-block; -webkit-mask: ${glyphUrl("info")} no-repeat center / contain; mask: ${glyphUrl("info")} no-repeat center / contain"></span>
      <div data-element="stack" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex: 1 0 0; height: fit-content">
        <div data-element="content" style="display: flex; flex-direction: column; gap: var(--size-space-100); flex-shrink: 0">
          <span data-element="title" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-strong)">Title</span>
          <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-base)">Body text.</span>
        </div>
        <button-el label="Button" variant="primary" state="default" size="small" data-element="button" style="flex-shrink: 0"></button-el>
      </div>
      <icon-button icon="x" variant="subtle" state="default" size="small" data-element="iconButton" style="position: absolute; inset-block-start: -8px; inset-inline-end: -8px; flex-shrink: 0"></icon-button>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const VariantAlert: Story = {
  args: {
    variant: "alert",
    title2: html`
      <!-- title2: slotContentExamples/notification__title2__alert -->
      <span data-element="info" data-content="glyph" aria-hidden="true" style="display: inline-block; -webkit-mask: ${glyphUrl("info")} no-repeat center / contain; mask: ${glyphUrl("info")} no-repeat center / contain"></span>
      <div data-element="stack" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex: 1 0 0; height: fit-content">
        <div data-element="content" style="display: flex; flex-direction: column; gap: var(--size-space-100); flex-shrink: 0">
          <span data-element="title" style="flex-shrink: 0; color: var(--color-text-danger-on-danger-tertiary); font: var(--body-strong)">Title</span>
          <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-danger-on-danger-tertiary); font: var(--body-base)">Body text.</span>
        </div>
        <button-danger label="Button" variant="primary" state="default" size="small" data-element="button" style="flex-shrink: 0"></button-danger>
      </div>
      <!-- instance: iconButtonDanger — no generated component found -->
    `,
  },
};

const sheetCell = 'display: flex; flex-direction: column; align-items: flex-start; gap: 8px';
const sheetLabel = 'font: 11px system-ui; color: #666';
const sheetRow = 'display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: flex-start';
const sheetRowTitle = 'font: 600 12px system-ui; color: #111; text-transform: capitalize';
const sheetSection = 'display: flex; flex-direction: column; gap: 12px';

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => React.createElement(LitHost, { template: html`
    <div style="display: flex; flex-direction: column; gap: 40px">
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Default</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>Default</span>
            ${renderComponent(assembleArgs(args))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>variant</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>alert</span>
            ${renderComponent(assembleArgs({ ...args, variant: "alert",
              title2: html`
      <!-- title2: slotContentExamples/notification__title2__alert -->
      <span data-element="info" data-content="glyph" aria-hidden="true" style="display: inline-block; -webkit-mask: ${glyphUrl("info")} no-repeat center / contain; mask: ${glyphUrl("info")} no-repeat center / contain"></span>
      <div data-element="stack" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex: 1 0 0; height: fit-content">
        <div data-element="content" style="display: flex; flex-direction: column; gap: var(--size-space-100); flex-shrink: 0">
          <span data-element="title" style="flex-shrink: 0; color: var(--color-text-danger-on-danger-tertiary); font: var(--body-strong)">Title</span>
          <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-danger-on-danger-tertiary); font: var(--body-base)">Body text.</span>
        </div>
        <button-danger label="Button" variant="primary" state="default" size="small" data-element="button" style="flex-shrink: 0"></button-danger>
      </div>
      <!-- instance: iconButtonDanger — no generated component found -->
            `,
            }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
