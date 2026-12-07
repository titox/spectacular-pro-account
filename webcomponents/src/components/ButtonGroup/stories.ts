// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { ButtonGroupDefaults, type ButtonGroupProps } from './contract';

type Args = ButtonGroupProps & {
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <button-group align=${a.align ?? nothing} .buttonStart=${a.buttonStart ?? false} .buttonEnd=${a.buttonEnd ?? false}>
  </button-group>
`;

const meta = {
  title: 'Components/Button Group/Web component',
  id: 'web-components-button-group',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    align: { control: 'select', options: ["justify","start","end","center","stack"], table: { defaultValue: { summary: "justify" } } },
    buttonStart: { table: { defaultValue: { summary: "true" } } },
    buttonEnd: { table: { defaultValue: { summary: "true" } } },
  },
  args: {
    ...ButtonGroupDefaults,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const AlignStart: Story = { args: { align: "start" } };
export const AlignEnd: Story = { args: { align: "end" } };
export const AlignCenter: Story = { args: { align: "center" } };
export const AlignStack: Story = { args: { align: "stack" } };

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
        <span style=${sheetRowTitle}>align</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>start</span>
            ${renderComponent({ ...args, align: "start" })}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>end</span>
            ${renderComponent({ ...args, align: "end" })}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>center</span>
            ${renderComponent({ ...args, align: "center" })}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>stack</span>
            ${renderComponent({ ...args, align: "stack" })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
