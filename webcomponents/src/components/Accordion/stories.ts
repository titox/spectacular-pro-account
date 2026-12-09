// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { type AccordionProps } from './contract';
import '../AccordionItem/scaffold';

type Args = AccordionProps & {
  items?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <accordion-el>
    ${a.items != null ? html`<div slot="items" style="display: contents">${a.items}</div>` : nothing}
  </accordion-el>
`;

const meta = {
  title: 'Components/Accordion/Web component',
  id: 'web-components-accordion',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    items: { control: false },
  },
  args: {
    items: html`
      <!-- items: slotContentExamples/accordion__items__default -->
      <accordion-item content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" data-element="accordionItem" style="width: 100%; flex-shrink: 0"></accordion-item>
      <accordion-item content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" data-element="accordionItem2" style="width: 100%; flex-shrink: 0"></accordion-item>
      <accordion-item content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" data-element="accordionItem3" style="width: 100%; flex-shrink: 0"></accordion-item>
      <accordion-item content="Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list." title="Title" state="closed" data-element="accordionItem4" style="width: 100%; flex-shrink: 0"></accordion-item>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};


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
    </div>
  ` }),
};
