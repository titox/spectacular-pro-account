// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { TooltipDefaults, type TooltipProps } from './contract';

type Args = TooltipProps & {
  slot?: unknown;
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["title"] === '' ? { title: null } : {}),
  ...(a["body"] === '' ? { body: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <tooltip-el placement=${a.placement ?? nothing} title=${a.title ?? nothing} body=${a.body ?? nothing} .hasBody=${a.hasBody ?? false}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </tooltip-el>
`;

const meta = {
  title: 'Components/Tooltip/Web component',
  id: 'web-components-tooltip',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    placement: { control: 'select', options: ["top","left","right","bottom"], table: { defaultValue: { summary: "top" } } },
    title: { control: 'text' },
    body: { control: 'text' },
    hasBody: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...TooltipDefaults,
    title: "Title",
    body: "Body text",
    slot: html`
      <!-- slot: slotContentExamples/tooltip__slot__default -->
      Title
      Body text
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlacementLeft: Story = { args: { placement: "left" } };
export const PlacementRight: Story = { args: { placement: "right" } };
export const PlacementBottom: Story = { args: { placement: "bottom" } };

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
        <span style=${sheetRowTitle}>placement</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>left</span>
            ${renderComponent(assembleArgs({ ...args, placement: "left" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>right</span>
            ${renderComponent(assembleArgs({ ...args, placement: "right" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>bottom</span>
            ${renderComponent(assembleArgs({ ...args, placement: "bottom" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
