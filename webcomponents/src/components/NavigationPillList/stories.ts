// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { NavigationPillListDefaults, type NavigationPillListProps } from './contract';
import '../NavigationPill/scaffold';

type Args = NavigationPillListProps & {
  slot?: unknown;
  slot2?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <navigation-pill-list direction=${a.direction ?? nothing} .link6=${a.link6 ?? false} .link2=${a.link2 ?? false} .link5=${a.link5 ?? false} .link4=${a.link4 ?? false} .link3=${a.link3 ?? false} .link1=${a.link1 ?? false} .link7=${a.link7 ?? false}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
    ${a.slot2 != null ? html`<div slot="slot2" style="display: contents">${a.slot2}</div>` : nothing}
  </navigation-pill-list>
`;

const meta = {
  title: 'Components/Navigation Pill List/Web component',
  id: 'web-components-navigation-pill-list',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    direction: { control: 'select', options: ["row","column"], table: { defaultValue: { summary: "row" } } },
    link6: { table: { defaultValue: { summary: "true" } } },
    link2: { table: { defaultValue: { summary: "true" } } },
    link5: { table: { defaultValue: { summary: "true" } } },
    link4: { table: { defaultValue: { summary: "true" } } },
    link3: { table: { defaultValue: { summary: "true" } } },
    link1: { table: { defaultValue: { summary: "true" } } },
    link7: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
    slot2: { control: false },
  },
  args: {
    ...NavigationPillListDefaults,
    slot: html`
      <!-- slot: slotContentExamples/navigationPillList__slot__default -->
      <navigation-pill label="Link" state="active" data-element="navigationPill" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill2" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill3" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill4" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill5" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill6" style="flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill7" style="flex-shrink: 0"></navigation-pill>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const DirectionColumn: Story = {
  args: {
    direction: "column",
    slot2: html`
      <!-- slot2: slotContentExamples/navigationPillList__slot2__column -->
      <navigation-pill label="Link" state="default" data-element="navigationPill" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="active" data-element="navigationPill2" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill3" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill4" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill5" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill6" style="width: 100%; flex-shrink: 0"></navigation-pill>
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
              slot2: html`
      <!-- slot2: slotContentExamples/navigationPillList__slot2__column -->
      <navigation-pill label="Link" state="default" data-element="navigationPill" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="active" data-element="navigationPill2" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill3" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill4" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill5" style="width: 100%; flex-shrink: 0"></navigation-pill>
      <navigation-pill label="Link" state="default" data-element="navigationPill6" style="width: 100%; flex-shrink: 0"></navigation-pill>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
