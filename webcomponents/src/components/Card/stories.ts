// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { CardDefaults, type CardProps } from './contract';
import '../ButtonGroup/component';

type Args = CardProps & {
  body2?: unknown;
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["heading"] === '' ? { heading: null } : {}),
  ...(a["body"] === '' ? { body: null } : {}),
  ...(a["icon"] === '' ? { icon: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <card-el asset-type=${a.assetType ?? nothing} variant=${a.variant ?? nothing} direction=${a.direction ?? nothing} .button=${a.button ?? false} heading=${a.heading ?? nothing} body=${a.body ?? nothing} icon=${a.icon ?? nothing}>
    ${a.body2 != null ? html`<div slot="body2" style="display: contents">${a.body2}</div>` : nothing}
  </card-el>
`;

const meta = {
  title: 'Components/Card/Web component',
  id: 'web-components-card',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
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
    body2: html`
      <!-- body2: slotContentExamples/card__body2__default -->
      <div data-element="text" style="display: flex; flex-direction: column; gap: var(--size-space-200); flex-shrink: 0">
        <span data-element="title" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--heading)">Title</span>
        <span data-element="bodyTextForWhateverYouDLikeToSayAddMainTakeawayPointsQuotesAnecdotesOrEvenAVeryVeryShortStory" style="flex-shrink: 0; color: var(--color-text-default-secondary); font: var(--body-base)">Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. </span>
      </div>
      <button-group .buttonEnd=${true} .buttonStart=${false} align="start" data-element="buttonGroup" style="width: 100%; flex-shrink: 0"></button-group>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const DirectionVertical: Story = { args: { direction: "vertical" } };
export const VariantDefault: Story = { args: { variant: "default" } };
export const AssetTypeImage: Story = { args: { assetType: "image" } };
export const VariantDefaultDirectionVertical: Story = { args: { variant: "default", direction: "vertical" } };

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
        <span style=${sheetRowTitle}>direction</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>vertical</span>
            ${renderComponent(assembleArgs({ ...args, direction: "vertical" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>variant</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>default</span>
            ${renderComponent(assembleArgs({ ...args, variant: "default" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>assetType</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>image</span>
            ${renderComponent(assembleArgs({ ...args, assetType: "image" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: default · direction: vertical</span>
            ${renderComponent(assembleArgs({ ...args, variant: "default", direction: "vertical" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
