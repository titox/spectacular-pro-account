// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { PageProductDefaults, type PageProductProps } from './contract';
import '../TextHeading/scaffold';
import '../Tag/scaffold';
import '../TextPrice/scaffold';
import '../Text/scaffold';
import '../SelectField/scaffold';
import '../Button/component';
import '../Accordion/scaffold';

type Args = PageProductProps & {
  column?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <page-product platform=${a.platform ?? nothing}>
    ${a.column != null ? html`<div slot="column" style="display: contents">${a.column}</div>` : nothing}
  </page-product>
`;

const meta = {
  title: 'Components/Page Product/Web component',
  id: 'web-components-page-product',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    column: { control: false },
  },
  args: {
    ...PageProductDefaults,
    column: html`
      <!-- column: slotContentExamples/pageProduct__column__default -->
      <div data-element="body" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <div data-element="title" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
          <text-heading text="Text Heading" data-element="textHeading" style="width: 100%; flex-shrink: 0"></text-heading>
          <div data-element="price" style="display: flex; flex-direction: column; gap: var(--size-space-100); justify-content: center; flex-shrink: 0">
            <tag-el label="Tag" .removable=${false} scheme="positive" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
            <text-price price="50" currency="$" size="large" data-element="textPrice" style="flex-shrink: 0"></text-price>
          </div>
        </div>
        <text-el text="Text" data-element="text" style="width: 100%; flex-shrink: 0"></text-el>
      </div>
      <div data-element="fields" style="display: flex; flex-direction: row; gap: var(--size-space-600); align-items: center; flex-shrink: 0">
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField" style="flex: 1 0 0"></select-field>
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField2" style="flex: 1 0 0"></select-field>
      </div>
      <button-el label="Button" variant="primary" state="default" size="medium" data-element="button" style="width: 100%; flex-shrink: 0"></button-el>
      <accordion-el data-element="accordion" style="width: 100%; flex-shrink: 0">
          <div slot="items" style="display: contents">
            <!-- items: slotContentExamples/accordion__items__default -->
          </div>
      </accordion-el>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    column: html`
      <!-- column: slotContentExamples/pageProduct__column__mobile -->
      <div data-element="body" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <div data-element="title" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
          <text-heading text="Text Heading" data-element="textHeading" style="width: 100%; flex-shrink: 0"></text-heading>
          <div data-element="price" style="display: flex; flex-direction: column; gap: var(--size-space-100); justify-content: center; flex-shrink: 0">
            <tag-el label="Tag" .removable=${false} scheme="positive" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
            <text-price price="50" currency="$" size="large" data-element="textPrice" style="flex-shrink: 0"></text-price>
          </div>
        </div>
        <text-el text="Text" data-element="text" style="width: 100%; flex-shrink: 0"></text-el>
      </div>
      <div data-element="fields" style="display: flex; flex-direction: column; gap: var(--size-space-400); justify-content: center; flex-shrink: 0">
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField" style="width: 100%; flex-shrink: 0"></select-field>
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField2" style="width: 100%; flex-shrink: 0"></select-field>
      </div>
      <button-el label="Button" variant="primary" state="default" size="medium" data-element="button" style="width: 100%; flex-shrink: 0"></button-el>
      <accordion-el data-element="accordion" style="width: 100%; flex-shrink: 0">
          <div slot="items" style="display: contents">
            <!-- items: slotContentExamples/accordion__items__default -->
          </div>
      </accordion-el>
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
        <span style=${sheetRowTitle}>platform</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>mobile</span>
            ${renderComponent({ ...args, platform: "mobile",
              column: html`
      <!-- column: slotContentExamples/pageProduct__column__mobile -->
      <div data-element="body" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <div data-element="title" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
          <text-heading text="Text Heading" data-element="textHeading" style="width: 100%; flex-shrink: 0"></text-heading>
          <div data-element="price" style="display: flex; flex-direction: column; gap: var(--size-space-100); justify-content: center; flex-shrink: 0">
            <tag-el label="Tag" .removable=${false} scheme="positive" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
            <text-price price="50" currency="$" size="large" data-element="textPrice" style="flex-shrink: 0"></text-price>
          </div>
        </div>
        <text-el text="Text" data-element="text" style="width: 100%; flex-shrink: 0"></text-el>
      </div>
      <div data-element="fields" style="display: flex; flex-direction: column; gap: var(--size-space-400); justify-content: center; flex-shrink: 0">
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField" style="width: 100%; flex-shrink: 0"></select-field>
        <select-field error="Error" value="Value" .open=${false} label="Label" state="default" value-type="default" data-element="selectField2" style="width: 100%; flex-shrink: 0"></select-field>
      </div>
      <button-el label="Button" variant="primary" state="default" size="medium" data-element="button" style="width: 100%; flex-shrink: 0"></button-el>
      <accordion-el data-element="accordion" style="width: 100%; flex-shrink: 0">
          <div slot="items" style="display: contents">
            <!-- items: slotContentExamples/accordion__items__default -->
          </div>
      </accordion-el>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
