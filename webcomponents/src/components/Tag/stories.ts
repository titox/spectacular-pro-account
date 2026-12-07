// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { TagDefaults, type TagProps } from './contract';

type Args = TagProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["label"] === '' ? { label: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <tag-el scheme=${a.scheme ?? nothing} state=${a.state ?? nothing} variant=${a.variant ?? nothing} .removable=${a.removable ?? false} label=${a.label ?? nothing}>
  </tag-el>
`;

const meta = {
  title: 'Components/Tag/Web component',
  id: 'web-components-tag',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
  argTypes: {
    scheme: { control: 'select', options: ["brand","neutral","positive","danger","warning"], table: { defaultValue: { summary: "brand" } } },
    state: { control: 'select', options: ["default","hover"], table: { defaultValue: { summary: "default" } } },
    variant: { control: 'select', options: ["primary","secondary"], table: { defaultValue: { summary: "primary" } } },
    removable: { table: { defaultValue: { summary: "true" } } },
    label: { control: 'text' },
  },
  args: {
    ...TagDefaults,
    label: "Tag",
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const VariantSecondary: Story = { args: { variant: "secondary" } };
export const StateHover: Story = { args: { state: "hover" } };
export const SchemeNeutral: Story = { args: { scheme: "neutral" } };
export const SchemePositive: Story = { args: { scheme: "positive" } };
export const SchemeDanger: Story = { args: { scheme: "danger" } };
export const SchemeWarning: Story = { args: { scheme: "warning" } };
export const StateHoverVariantSecondary: Story = { args: { state: "hover", variant: "secondary" } };
export const SchemeNeutralVariantSecondary: Story = { args: { scheme: "neutral", variant: "secondary" } };
export const SchemeNeutralStateHover: Story = { args: { scheme: "neutral", state: "hover" } };
export const SchemePositiveVariantSecondary: Story = { args: { scheme: "positive", variant: "secondary" } };
export const SchemePositiveStateHover: Story = { args: { scheme: "positive", state: "hover" } };
export const SchemeDangerVariantSecondary: Story = { args: { scheme: "danger", variant: "secondary" } };
export const SchemeDangerStateHover: Story = { args: { scheme: "danger", state: "hover" } };
export const SchemeWarningVariantSecondary: Story = { args: { scheme: "warning", variant: "secondary" } };
export const SchemeWarningStateHover: Story = { args: { scheme: "warning", state: "hover" } };
export const SchemeNeutralStateHoverVariantSecondary: Story = { args: { scheme: "neutral", state: "hover", variant: "secondary" } };
export const SchemePositiveStateHoverVariantSecondary: Story = { args: { scheme: "positive", state: "hover", variant: "secondary" } };
export const SchemeDangerStateHoverVariantSecondary: Story = { args: { scheme: "danger", state: "hover", variant: "secondary" } };
export const SchemeWarningStateHoverVariantSecondary: Story = { args: { scheme: "warning", state: "hover", variant: "secondary" } };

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
        <span style=${sheetRowTitle}>variant</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>secondary</span>
            ${renderComponent(assembleArgs({ ...args, variant: "secondary" }))}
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
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>scheme</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>neutral</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "neutral" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>positive</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "positive" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>danger</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "danger" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>warning</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "warning" }))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Combinations</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>state: hover · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, state: "hover", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: neutral · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "neutral", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: neutral · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "neutral", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: positive · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "positive", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: positive · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "positive", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: danger · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "danger", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: danger · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "danger", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: warning · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "warning", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: warning · state: hover</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "warning", state: "hover" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: neutral · state: hover · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "neutral", state: "hover", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: positive · state: hover · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "positive", state: "hover", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: danger · state: hover · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "danger", state: "hover", variant: "secondary" }))}
          </div>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>scheme: warning · state: hover · variant: secondary</span>
            ${renderComponent(assembleArgs({ ...args, scheme: "warning", state: "hover", variant: "secondary" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
