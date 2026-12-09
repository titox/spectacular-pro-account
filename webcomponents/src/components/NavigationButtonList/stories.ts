// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { NavigationButtonListDefaults, type NavigationButtonListProps } from './contract';
import '../NavigationButton/component';

type Args = NavigationButtonListProps & {
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <navigation-button-list direction=${a.direction ?? nothing} .link2=${a.link2 ?? false} .link5=${a.link5 ?? false} .link4=${a.link4 ?? false} .link3=${a.link3 ?? false} .link1=${a.link1 ?? false}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </navigation-button-list>
`;

const meta = {
  title: 'Components/Navigation Button List/Web component',
  id: 'web-components-navigation-button-list',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    direction: { control: 'select', options: ["row","column"], table: { defaultValue: { summary: "row" } } },
    link2: { table: { defaultValue: { summary: "true" } } },
    link5: { table: { defaultValue: { summary: "true" } } },
    link4: { table: { defaultValue: { summary: "true" } } },
    link3: { table: { defaultValue: { summary: "true" } } },
    link1: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...NavigationButtonListDefaults,
    slot: html`
      <!-- slot: slotContentExamples/navigationButtonList__slot__default -->
      <navigation-button icon="star" label="Label" state="default" direction="column" type="small" data-element="navigationButton" style="height: 100%; flex-shrink: 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="active" direction="column" type="small" data-element="navigationButton2" style="height: 100%; flex-shrink: 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="column" type="small" data-element="navigationButton3" style="height: 100%; flex-shrink: 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="column" type="small" data-element="navigationButton4" style="height: 100%; flex-shrink: 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="column" type="small" data-element="navigationButton5" style="height: 100%; flex-shrink: 0"></navigation-button>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const DirectionColumn: Story = {
  args: {
    direction: "column",
    slot: html`
      <!-- slot: slotContentExamples/navigationButtonList__slot__column -->
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="active" direction="row" type="small" data-element="navigationButton2" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton3" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton4" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton5" style="flex: 1 0 0"></navigation-button>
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
            ${renderComponent(args)}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>direction</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>column</span>
            ${renderComponent({ ...args, direction: "column",
              slot: html`
      <!-- slot: slotContentExamples/navigationButtonList__slot__column -->
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="active" direction="row" type="small" data-element="navigationButton2" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton3" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton4" style="flex: 1 0 0"></navigation-button>
      <navigation-button icon="star" label="Label" state="default" direction="row" type="small" data-element="navigationButton5" style="flex: 1 0 0"></navigation-button>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
