// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { type MenuProps } from './contract';
import '../MenuSeparator/scaffold';
import '../MenuItem/scaffold';

type Args = MenuProps & {
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <menu-el>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </menu-el>
`;

const meta = {
  title: 'Components/Menu/Web component',
  id: 'web-components-menu',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    slot: { control: false },
  },
  args: {
    slot: html`
      <!-- slot: slotContentExamples/menu__slot__default -->
      <div data-element="menuHeader" style="display: flex; flex-direction: column; padding: var(--size-space-200) var(--size-space-400) var(--size-space-100) var(--size-space-400); height: fit-content; flex-shrink: 0; overflow: hidden">
        <span data-element="heading" style="flex-shrink: 0; color: var(--color-text-default-secondary); font: var(--body-small)">Heading</span>
        <span data-element="heading2" style="flex-shrink: 0; color: var(--color-text-default-default); font: var(--body-strong)">Heading</span>
      </div>
      <menu-separator data-element="menuSeparator" style="width: 100%; flex-shrink: 0"></menu-separator>
      <div data-element="menuSection" style="display: flex; flex-direction: column; height: fit-content; flex-shrink: 0; border-radius: 8px; overflow: hidden">
        <menu-item icon="star" description="Menu description." label="Menu Label" .hasShortcut=${true} state="default" data-element="menuItem" style="width: 285px; flex-shrink: 0"></menu-item>
        <menu-item icon="star" description="Menu description." label="Menu Label" .hasShortcut=${true} state="default" data-element="menuItem2" style="width: 100%; flex-shrink: 0"></menu-item>
        <menu-item icon="star" description="Menu description." label="Menu Label" .hasShortcut=${true} state="default" data-element="menuItem3" style="width: 100%; flex-shrink: 0"></menu-item>
      </div>
      <menu-separator data-element="menuSeparator2" style="width: 100%; flex-shrink: 0"></menu-separator>
      <div data-element="menuSection2" style="display: flex; flex-direction: column; flex-shrink: 0">
        <menu-item icon="star" description="Menu description." label="Menu Label" .hasShortcut=${true} state="default" data-element="menuItem4" style="width: 100%; flex-shrink: 0"></menu-item>
        <menu-item icon="star" description="Menu description." label="Menu Label" .hasShortcut=${true} state="default" data-element="menuItem5" style="width: 285px; flex-shrink: 0"></menu-item>
      </div>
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
