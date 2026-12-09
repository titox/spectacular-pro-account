// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { NavigationButtonDefaults, type NavigationButtonProps } from './contract';

type Args = NavigationButtonProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["label"] === '' ? { label: null } : {}),
  ...(a["icon"] === '' ? { icon: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <navigation-button state=${a.state ?? nothing} direction=${a.direction ?? nothing} type=${a.type ?? nothing} label=${a.label ?? nothing} icon=${a.icon ?? nothing}>
  </navigation-button>
`;

const meta = {
  title: 'Components/Navigation Button/Web component',
  id: 'web-components-navigation-button',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    state: { control: 'select', options: ["default","hover","active"], table: { defaultValue: { summary: "default" } } },
    direction: { control: 'select', options: ["column","row"], table: { defaultValue: { summary: "column" } } },
    type: { control: 'select', options: ["small","medium"], table: { defaultValue: { summary: "small" } } },
    label: { control: 'text' },
    icon: { control: 'text' },
  },
  args: {
    ...NavigationButtonDefaults,
    label: "Label",
    icon: "star",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const TypeMedium: Story = { args: { type: "medium" } };
export const DirectionRow: Story = { args: { direction: "row" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateActive: Story = { args: { state: "active" } };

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
            <span style=${sheetLabel}>medium</span>
            ${renderComponent(assembleArgs({ ...args, type: "medium" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>direction</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>row</span>
            ${renderComponent(assembleArgs({ ...args, direction: "row" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>state</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>hover</span>
            ${renderComponent(assembleArgs({ ...args, state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>active</span>
            ${renderComponent(assembleArgs({ ...args, state: "active" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
