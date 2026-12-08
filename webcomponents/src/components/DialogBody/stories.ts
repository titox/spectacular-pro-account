// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { DialogBodyDefaults, type DialogBodyProps } from './contract';
import '../ButtonGroup/component';

type Args = DialogBodyProps & {
  slot?: unknown;
  layer?: unknown;
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["body"] === '' ? { body: null } : {}),
  ...(a["heading"] === '' ? { heading: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <dialog-body type=${a.type ?? nothing} .dismissible=${a.dismissible ?? false} body=${a.body ?? nothing} heading=${a.heading ?? nothing}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
    ${a.layer != null ? html`<div slot="layer" style="display: contents">${a.layer}</div>` : nothing}
  </dialog-body>
`;

const meta = {
  title: 'Components/Dialog Body/Web component',
  id: 'web-components-dialog-body',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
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
    slot: html`
      <!-- slot: slotContentExamples/dialogBody__slot__default -->
      <div data-element="containerTextHeading" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <span data-element="textHeading" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--heading)">Text Heading</span>
        <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-base)">Body text</span>
      </div>
      <button-group .buttonEnd=${true} .buttonStart=${true} align="end" data-element="buttonGroup" style="width: 100%; flex-shrink: 0"></button-group>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const TypeSheet: Story = {
  args: {
    type: "sheet",
    layer: html`
      <!-- layer: slotContentExamples/dialogBody__layer__sheet -->
      <div data-element="containerTextHeading" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <span data-element="textHeading" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--heading)">Text Heading</span>
        <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-base)">Body text</span>
      </div>
      <button-group .buttonEnd=${true} .buttonStart=${true} align="end" data-element="buttonGroup" style="width: 100%; flex-shrink: 0"></button-group>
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
        <span style=${sheetRowTitle}>type</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>sheet</span>
            ${renderComponent(assembleArgs({ ...args, type: "sheet",
              layer: html`
      <!-- layer: slotContentExamples/dialogBody__layer__sheet -->
      <div data-element="containerTextHeading" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <span data-element="textHeading" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--heading)">Text Heading</span>
        <span data-element="bodyText" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-base)">Body text</span>
      </div>
      <button-group .buttonEnd=${true} .buttonStart=${true} align="end" data-element="buttonGroup" style="width: 100%; flex-shrink: 0"></button-group>
            `,
            }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
