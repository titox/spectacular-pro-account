// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { ButtonDefaults, type ButtonProps } from './contract';

type Args = ButtonProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["label"] === '' ? { label: null } : {}),
  ...(a["iconEnd"] === '' ? { iconEnd: null } : {}),
  ...(a["iconStart"] === '' ? { iconStart: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <button-el variant=${a.variant ?? nothing} state=${a.state ?? nothing} size=${a.size ?? nothing} label=${a.label ?? nothing} icon-end=${a.iconEnd ?? nothing} icon-start=${a.iconStart ?? nothing}>
  </button-el>
`;

const meta = {
  title: 'Components/Button/Web component',
  id: 'web-components-button',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    variant: { control: 'select', options: ["primary","neutral","subtle"], table: { defaultValue: { summary: "primary" } } },
    state: { control: 'select', options: ["default","hover","disabled","focus","loading"], table: { defaultValue: { summary: "default" } } },
    size: { control: 'select', options: ["medium","small"], table: { defaultValue: { summary: "medium" } } },
    label: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStart: { control: 'text' },
  },
  args: {
    ...ButtonDefaults,
    label: "Button",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const SizeSmall: Story = { args: { size: "small" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateLoading: Story = { args: { state: "loading" } };
export const VariantNeutral: Story = { args: { variant: "neutral" } };
export const VariantSubtle: Story = { args: { variant: "subtle" } };
export const VariantNeutralStateHover: Story = { args: { variant: "neutral", state: "hover" } };
export const VariantNeutralStateDisabled: Story = { args: { variant: "neutral", state: "disabled" } };
export const VariantNeutralStateFocus: Story = { args: { variant: "neutral", state: "focus" } };
export const VariantSubtleStateHover: Story = { args: { variant: "subtle", state: "hover" } };
export const VariantSubtleStateDisabled: Story = { args: { variant: "subtle", state: "disabled" } };
export const VariantSubtleStateFocus: Story = { args: { variant: "subtle", state: "focus" } };
export const WithIconEnd: Story = { args: { iconEnd: "x" } };
export const WithIconStart: Story = { args: { iconStart: "star" } };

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
        <span style=${sheetRowTitle}>size</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>small</span>
            ${renderComponent(assembleArgs({ ...args, size: "small" }))}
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
            <span style=${sheetLabel}>disabled</span>
            ${renderComponent(assembleArgs({ ...args, state: "disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>focus</span>
            ${renderComponent(assembleArgs({ ...args, state: "focus" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>loading</span>
            ${renderComponent(assembleArgs({ ...args, state: "loading" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>variant</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>neutral</span>
            ${renderComponent(assembleArgs({ ...args, variant: "neutral" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>subtle</span>
            ${renderComponent(assembleArgs({ ...args, variant: "subtle" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: neutral · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, variant: "neutral", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: neutral · state: disabled</span>
            ${renderComponent(assembleArgs({ ...args, variant: "neutral", state: "disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: neutral · state: focus</span>
            ${renderComponent(assembleArgs({ ...args, variant: "neutral", state: "focus" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: subtle · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, variant: "subtle", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: subtle · state: disabled</span>
            ${renderComponent(assembleArgs({ ...args, variant: "subtle", state: "disabled" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>variant: subtle · state: focus</span>
            ${renderComponent(assembleArgs({ ...args, variant: "subtle", state: "focus" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
