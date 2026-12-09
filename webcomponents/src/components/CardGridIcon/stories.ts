// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { CardGridIconDefaults, type CardGridIconProps } from './contract';
import '../Card/scaffold';

type Args = CardGridIconProps & {
  cards?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <card-grid-icon platform=${a.platform ?? nothing}>
    ${a.cards != null ? html`<div slot="cards" style="display: contents">${a.cards}</div>` : nothing}
  </card-grid-icon>
`;

const meta = {
  title: 'Components/Card Grid Icon/Web component',
  id: 'web-components-card-grid-icon',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    cards: { control: false },
  },
  args: {
    ...CardGridIconDefaults,
    cards: html`
      <!-- cards: slotContentExamples/cardGridIcon__cards__default -->
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card" style="width: 301.33px; flex-shrink: 0">
          <div slot="body2" style="display: contents">
            <!-- body2: slotContentExamples/card__body2__default -->
            <div data-element="text" style="display: flex; flex-direction: column; gap: var(--size-space-200); width: 100%; height: fit-content">
              <span data-element="title" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--heading)">Title</span>
              <span data-element="bodyTextForWhateverYouDLikeToSayAddMainTakeawayPointsQuotesAnecdotesOrEvenAVeryVeryShortStory" style="flex-shrink: 0; color: var(--color-text-default-secondary); font: var(--body-base)">Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. </span>
            </div>
          </div>
      </card-el>
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card2" style="flex: 1 0 0"></card-el>
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card3" style="flex: 1 0 0"></card-el>
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card4" style="flex: 1 0 0"></card-el>
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card5" style="flex: 1 0 0"></card-el>
      <card-el icon="info" body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story. " heading="Title" .button=${false} asset-type="icon" variant="default" direction="horizontal" data-element="card6" style="flex: 1 0 0"></card-el>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlatformMobile: Story = { args: { platform: "mobile" } };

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
            ${renderComponent(args)}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>platform</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>mobile</span>
            ${renderComponent({ ...args, platform: "mobile" })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
