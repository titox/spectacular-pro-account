// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { type TagToggleGroupProps } from './contract';
import '../TagToggle/component';

type Args = TagToggleGroupProps & {
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <tag-toggle-group>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </tag-toggle-group>
`;

const meta = {
  title: 'Components/Tag Toggle Group/Web component',
  id: 'web-components-tag-toggle-group',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    slot: { control: false },
  },
  args: {
    slot: html`
      <!-- slot: slotContentExamples/tagToggleGroup__slot__default -->
      <tag-toggle icon="check" label="Label" state="on" data-element="tagToggle" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle2" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle3" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle4" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle5" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle6" style="flex-shrink: 0"></tag-toggle>
      <tag-toggle icon="check" label="Label" state="off" data-element="tagToggle7" style="flex-shrink: 0"></tag-toggle>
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
