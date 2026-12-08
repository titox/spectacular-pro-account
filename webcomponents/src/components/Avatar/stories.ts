// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { AvatarDefaults, type AvatarProps } from './contract';

type Args = AvatarProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["initials"] === '' ? { initials: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <avatar-el type=${a.type ?? nothing} size=${a.size ?? nothing} shape=${a.shape ?? nothing} initials=${a.initials ?? nothing}>
  </avatar-el>
`;

const meta = {
  title: 'Components/Avatar/Web component',
  id: 'web-components-avatar',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    type: { control: 'select', options: ["initial","image"], table: { defaultValue: { summary: "image" } } },
    size: { control: 'select', options: ["large","small","medium"], table: { defaultValue: { summary: "large" } } },
    shape: { control: 'select', options: ["circle","square"], table: { defaultValue: { summary: "circle" } } },
    initials: { control: 'text' },
  },
  args: {
    ...AvatarDefaults,
    initials: "F",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const ShapeSquare: Story = { args: { shape: "square" } };
export const SizeSmall: Story = { args: { size: "small" } };
export const SizeMedium: Story = { args: { size: "medium" } };
export const TypeInitial: Story = { args: { type: "initial" } };
export const SizeSmallShapeSquare: Story = { args: { size: "small", shape: "square" } };
export const SizeMediumShapeSquare: Story = { args: { size: "medium", shape: "square" } };
export const TypeInitialSizeSmall: Story = { args: { type: "initial", size: "small" } };
export const TypeInitialSizeMedium: Story = { args: { type: "initial", size: "medium" } };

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
        <span style=${sheetRowTitle}>shape</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>square</span>
            ${renderComponent(assembleArgs({ ...args, shape: "square" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>size</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>small</span>
            ${renderComponent(assembleArgs({ ...args, size: "small" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>medium</span>
            ${renderComponent(assembleArgs({ ...args, size: "medium" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>type</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>initial</span>
            ${renderComponent(assembleArgs({ ...args, type: "initial" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>size: small · shape: square</span>
            ${renderComponent(assembleArgs({ ...args, size: "small", shape: "square" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>size: medium · shape: square</span>
            ${renderComponent(assembleArgs({ ...args, size: "medium", shape: "square" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>type: initial · size: small</span>
            ${renderComponent(assembleArgs({ ...args, type: "initial", size: "small" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>type: initial · size: medium</span>
            ${renderComponent(assembleArgs({ ...args, type: "initial", size: "medium" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
