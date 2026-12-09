// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { FooterDefaults, type FooterProps } from './contract';
import '../TextLinkList/scaffold';
import '../TextLinkListItem/scaffold';

type Args = FooterProps & {
  title?: unknown;
  slot?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <footer-el platform=${a.platform ?? nothing}>
    ${a.title != null ? html`<div slot="title" style="display: contents">${a.title}</div>` : nothing}
    ${a.slot != null ? html`<div slot="slot" style="display: contents">${a.slot}</div>` : nothing}
  </footer-el>
`;

const meta = {
  title: 'Components/Footer/Web component',
  id: 'web-components-footer',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    slot: { control: false },
    title: { control: false },
  },
  args: {
    ...FooterDefaults,
    title: html`
      <!-- title: slotContentExamples/footer__title__default -->
      <div data-element="figma" style="display: flex; flex-direction: row; justify-content: center; align-items: center; width: fit-content; flex-shrink: 0">
        <div data-element="icon" style="width: 23.33px; height: 35px; flex-shrink: 0"></div>
      </div>
      <div data-element="buttonList" style="display: flex; flex-direction: row; gap: var(--size-space-400); align-items: center; width: fit-content; flex-shrink: 0">
        <div data-element="xLogo" style="position: relative; width: 23.98px; height: 24px; flex-shrink: 0">
          <div data-element="icon2" style="position: absolute"></div>
        </div>
        <div data-element="logoInstagram" style="position: relative; width: 24px; height: 24px; flex-shrink: 0; overflow: hidden">
          <div data-element="icon3" style="position: absolute"></div>
        </div>
        <div data-element="logoYoutube" style="position: relative; width: 24px; height: 24px; flex-shrink: 0; overflow: hidden">
          <div data-element="icon4" style="position: absolute"></div>
        </div>
        <div data-element="linkedIn" style="position: relative; width: 24px; height: 24px; flex-shrink: 0; overflow: hidden">
          <div data-element="icon5" style="position: absolute"></div>
        </div>
      </div>
    `,
    slot: html`
      <!-- slot: slotContentExamples/footer__slot__default -->
      <text-link-list .hasTitle=${true} density="default" data-element="textLinkList" style="width: 262px; flex-shrink: 0">
          <div slot="slot" style="display: contents">
            <!-- slot: slotContentExamples/textLinkList__slot__default__3 -->
            <text-link-list-item text="Blog" data-element="textLinkListItem"></text-link-list-item>
            <text-link-list-item text="Best practices" data-element="textLinkListItem2"></text-link-list-item>
            <text-link-list-item text="Colors" data-element="textLinkListItem3"></text-link-list-item>
            <text-link-list-item text="Color wheel" data-element="textLinkListItem4"></text-link-list-item>
            <text-link-list-item text="Support" data-element="textLinkListItem5"></text-link-list-item>
            <text-link-list-item text="Developers" data-element="textLinkListItem6"></text-link-list-item>
            <text-link-list-item text="Resource library" data-element="textLinkListItem7"></text-link-list-item>
          </div>
      </text-link-list>
      <text-link-list .hasTitle=${true} density="default" data-element="textLinkList2" style="width: 262px; flex-shrink: 0"></text-link-list>
      <text-link-list .hasTitle=${true} density="default" data-element="textLinkList3" style="width: 262px; flex-shrink: 0"></text-link-list>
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
      <!-- slot: slotContentExamples/footer__slot__mobile -->
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList" style="flex: 1 0 0">
          <div slot="slot" style="display: contents">
            <!-- slot: slotContentExamples/textLinkList__slot__default__3 -->
            <text-link-list-item text="Blog" data-element="textLinkListItem"></text-link-list-item>
            <text-link-list-item text="Best practices" data-element="textLinkListItem2"></text-link-list-item>
            <text-link-list-item text="Colors" data-element="textLinkListItem3"></text-link-list-item>
            <text-link-list-item text="Color wheel" data-element="textLinkListItem4"></text-link-list-item>
            <text-link-list-item text="Support" data-element="textLinkListItem5"></text-link-list-item>
            <text-link-list-item text="Developers" data-element="textLinkListItem6"></text-link-list-item>
            <text-link-list-item text="Resource library" data-element="textLinkListItem7"></text-link-list-item>
          </div>
      </text-link-list>
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList2" style="flex: 1 0 0"></text-link-list>
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList3" style="flex: 1 0 0"></text-link-list>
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
      <!-- slot: slotContentExamples/footer__slot__mobile -->
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList" style="flex: 1 0 0">
          <div slot="slot" style="display: contents">
            <!-- slot: slotContentExamples/textLinkList__slot__default__3 -->
            <text-link-list-item text="Blog" data-element="textLinkListItem"></text-link-list-item>
            <text-link-list-item text="Best practices" data-element="textLinkListItem2"></text-link-list-item>
            <text-link-list-item text="Colors" data-element="textLinkListItem3"></text-link-list-item>
            <text-link-list-item text="Color wheel" data-element="textLinkListItem4"></text-link-list-item>
            <text-link-list-item text="Support" data-element="textLinkListItem5"></text-link-list-item>
            <text-link-list-item text="Developers" data-element="textLinkListItem6"></text-link-list-item>
            <text-link-list-item text="Resource library" data-element="textLinkListItem7"></text-link-list-item>
          </div>
      </text-link-list>
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList2" style="flex: 1 0 0"></text-link-list>
      <text-link-list .hasTitle=${true} density="tight" data-element="textLinkList3" style="flex: 1 0 0"></text-link-list>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
