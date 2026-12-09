// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { PageProductResultsDefaults, type PageProductResultsProps } from './contract';
import '../Text/scaffold';
import '../Tag/scaffold';
import '../CheckboxGroup/component';
import '../SliderField/component';
import '../ProductInfoCard/component';
import '../TextStrong/component';
import '../CheckboxField/scaffold';

type Args = PageProductResultsProps & {
  slot?: unknown;
  cardGrid?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <page-product-results platform=${a.platform ?? nothing}>
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
    ${a.cardGrid != null ? html`<div slot="card-grid" style="display: contents">${a.cardGrid}</div>` : nothing}
  </page-product-results>
`;

const meta = {
  title: 'Components/Page Product Results/Web component',
  id: 'web-components-page-product-results',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    slot: { control: false },
    cardGrid: { control: false },
  },
  args: {
    ...PageProductResultsDefaults,
    slot: html`
      <!-- slot: slotContentExamples/pageProductResults__slot__default -->
      <div data-element="section" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Keywords" data-element="text" style="flex-shrink: 0"></text-el>
        <div data-element="keywordList" style="display: flex; flex-direction: row; gap: var(--size-space-100); flex-shrink: 0; border-radius: var(--size-radius-100)">
          <tag-el label="Spring" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
          <tag-el label="Smart" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag2" style="flex-shrink: 0"></tag-el>
          <tag-el label="Modern" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag3" style="flex-shrink: 0"></tag-el>
        </div>
      </div>
      <div data-element="section2" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <checkbox-group orientation="horizontal" data-element="checkboxGroup" style="flex-shrink: 0"></checkbox-group>
      </div>
      <slider-field label="Label" .hasLabel=${true} state="default" data-element="sliderField" style="width: 100%; flex-shrink: 0"></slider-field>
      <div data-element="section3" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Color" data-element="text2" style="flex-shrink: 0"></text-el>
        <checkbox-group orientation="horizontal" data-element="checkboxGroup2" style="height: 202px; flex-shrink: 0"></checkbox-group>
      </div>
      <div data-element="section4" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Size" data-element="text3" style="flex-shrink: 0"></text-el>
        <checkbox-group orientation="horizontal" data-element="checkboxGroup3" style="height: 202px; flex-shrink: 0"></checkbox-group>
      </div>
    `,
    cardGrid: html`
      <!-- cardGrid: slotContentExamples/pageProductResults__cardGrid__default -->
      <product-info-card .showDescription=${false} data-element="productInfoCard" style="flex: 1 0 0">
          <div slot="body" style="display: contents">
            <!-- body: slotContentExamples/productInfoCard__body__default -->
            <text-el text="Text" data-element="text" style="width: 100%"></text-el>
            <text-strong text="$0" data-element="textStrong"></text-strong>
          </div>
      </product-info-card>
      <product-info-card .showDescription=${false} data-element="productInfoCard2" style="flex: 1 0 0"></product-info-card>
      <product-info-card .showDescription=${false} data-element="productInfoCard3" style="flex: 1 0 0"></product-info-card>
      <product-info-card .showDescription=${false} data-element="productInfoCard4" style="flex: 1 0 0"></product-info-card>
      <product-info-card .showDescription=${false} data-element="productInfoCard5" style="flex: 1 0 0"></product-info-card>
      <product-info-card .showDescription=${false} data-element="productInfoCard6" style="flex: 1 0 0"></product-info-card>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    slot: html`
      <!-- slot: slotContentExamples/pageProductResults__slot__mobile -->
      <div data-element="section" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Keywords" data-element="text" style="flex-shrink: 0"></text-el>
        <div data-element="keywordList" style="display: flex; flex-direction: row; gap: 4px var(--size-space-100); flex-shrink: 0; background: var(--color-background-default-secondary); border-radius: var(--size-radius-100)">
          <tag-el label="Spring" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
          <tag-el label="Smart" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag2" style="flex-shrink: 0"></tag-el>
          <tag-el label="Modern" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag3" style="flex-shrink: 0"></tag-el>
        </div>
      </div>
      <div data-element="section2" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <div data-element="fieldset" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField2" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
      <slider-field label="Label" .hasLabel=${true} state="default" data-element="sliderField" style="width: 100%; flex-shrink: 0"></slider-field>
      <div data-element="section3" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Color" data-element="text2" style="flex-shrink: 0"></text-el>
        <div data-element="fieldset2" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField3" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField4" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField5" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField6" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
      <div data-element="section4" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Size" data-element="text3" style="flex-shrink: 0"></text-el>
        <div data-element="fieldset3" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField7" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField8" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField9" style="width: 100%; flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField10" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField11" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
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
              slot: html`
      <!-- slot: slotContentExamples/pageProductResults__slot__mobile -->
      <div data-element="section" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Keywords" data-element="text" style="flex-shrink: 0"></text-el>
        <div data-element="keywordList" style="display: flex; flex-direction: row; gap: 4px var(--size-space-100); flex-shrink: 0; background: var(--color-background-default-secondary); border-radius: var(--size-radius-100)">
          <tag-el label="Spring" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag" style="flex-shrink: 0"></tag-el>
          <tag-el label="Smart" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag2" style="flex-shrink: 0"></tag-el>
          <tag-el label="Modern" .removable=${true} scheme="neutral" state="default" variant="secondary" data-element="tag3" style="flex-shrink: 0"></tag-el>
        </div>
      </div>
      <div data-element="section2" style="display: flex; flex-direction: column; gap: var(--size-space-400); flex-shrink: 0">
        <div data-element="fieldset" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField2" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
      <slider-field label="Label" .hasLabel=${true} state="default" data-element="sliderField" style="width: 100%; flex-shrink: 0"></slider-field>
      <div data-element="section3" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Color" data-element="text2" style="flex-shrink: 0"></text-el>
        <div data-element="fieldset2" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField3" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField4" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField5" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField6" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
      <div data-element="section4" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
        <text-el text="Size" data-element="text3" style="flex-shrink: 0"></text-el>
        <div data-element="fieldset3" style="display: flex; flex-direction: column; gap: var(--size-space-300); flex-shrink: 0">
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField7" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField8" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField9" style="width: 100%; flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField10" style="flex-shrink: 0"></checkbox-field>
          <checkbox-field .required=${true} error="Error" .hasError=${false} label="Label" description="Description" .hasDescription=${false} state="default" value-type="checked" data-element="checkboxField11" style="flex-shrink: 0"></checkbox-field>
        </div>
      </div>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
