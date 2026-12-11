// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { TextContentHeadingDefaults, type TextContentHeadingProps } from './contract';

type Args = TextContentHeadingProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["heading"] === '' ? { heading: null } : {}),
  ...(a["subheading"] === '' ? { subheading: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <text-content-heading align=${a.align ?? nothing} heading=${a.heading ?? nothing} subheading=${a.subheading ?? nothing}>
  </text-content-heading>
`;

const meta = {
  title: 'Components/Text Content Heading/Web component',
  id: 'web-components-text-content-heading',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    align: { control: 'select', options: ["start","center"], table: { defaultValue: { summary: "start" } } },
    heading: { control: 'text' },
    subheading: { control: 'text' },
  },
  args: {
    ...TextContentHeadingDefaults,
    heading: "Heading",
    subheading: "Subheading",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const AlignCenter: Story = { args: { align: "center" } };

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
        <span style=${sheetRowTitle}>align</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>center</span>
            ${renderComponent(assembleArgs({ ...args, align: "center" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
