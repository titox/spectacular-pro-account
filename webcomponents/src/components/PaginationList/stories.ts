// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { type PaginationListProps } from './contract';
import '../PaginationPage/component';
import '../PaginationGap/scaffold';

type Args = PaginationListProps & {
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <pagination-list>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </pagination-list>
`;

const meta = {
  title: 'Components/Pagination List/Web component',
  id: 'web-components-pagination-list',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    slot: { control: false },
  },
  args: {
    slot: html`
      <!-- slot: slotContentExamples/paginationList__slot__default -->
      <pagination-page number="1" state="current" data-element="paginationPage" style="flex-shrink: 0"></pagination-page>
      <pagination-page number="2" state="default" data-element="paginationPage2" style="flex-shrink: 0"></pagination-page>
      <pagination-page number="3" state="default" data-element="paginationPage3" style="flex-shrink: 0"></pagination-page>
      <pagination-gap data-element="paginationGap" style="flex-shrink: 0"></pagination-gap>
      <pagination-page number="67" state="default" data-element="paginationPage4" style="flex-shrink: 0"></pagination-page>
      <pagination-page number="68" state="default" data-element="paginationPage5" style="flex-shrink: 0"></pagination-page>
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
