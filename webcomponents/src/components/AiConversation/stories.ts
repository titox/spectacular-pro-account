// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './component';
import { type AiConversationProps } from './contract';
import '../AiChatUserMessage/scaffold';
import '../AiChatChatResponse/scaffold';
import '../AiChatCodeBlock/component';

type Args = AiConversationProps & {
  content?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <ai-conversation>
    ${a.content != null ? html`<div slot="content" style="display: contents">${a.content}</div>` : nothing}
  </ai-conversation>
`;

const meta = {
  title: 'Components/AI -> Conversation/Web component',
  id: 'web-components-ai-conversation',
  parameters: { layout: 'padded', docs: { source: { type: 'code' } } },
  decorators: [(Story: React.ComponentType) => React.createElement('div', { style: { width: 375 } }, React.createElement(Story))],
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    content: { control: false },
  },
  args: {
    content: html`
      <!-- content: slotContentExamples/aiConversation__content__default -->
      <div data-element="block" style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; flex-shrink: 0">
        <ai-chat-user-message data-element="aiChatUserMessage" style="width: 480px; flex-shrink: 0"></ai-chat-user-message>
      </div>
      <ai-chat-chat-response data-element="aiChatChatResponse" style="width: 560px; flex-shrink: 0"></ai-chat-chat-response>
      <ai-chat-code-block data-element="aiChatCodeBlock" style="width: 100%; flex-shrink: 0">
          <div slot="code" style="display: contents">
            <!-- code: slotContentExamples/aiChatCodeBlock__code__default -->
            <span data-element="importReactUsestateUseeffectFromReactImportDefinepropertiesFromFigmaReactExportDefaultFunctionAnalogclockUpdateinterval1000SecondhandcolorRedMinutehandcolorBlackHourhandcolorBlackConstTimeSettimeUsestateHours0Minutes0Seconds0UseeffectConstUpdateclockGetLondonSLocalTimeUsingEnGbFormatConstLondontimestringNewDateTolocaletimestringEnGbTimezoneEuropeLondonHour12FalseConstHoursstrMinutesstrSecondsstrLondontimestringSplitSettimeHoursParseintHoursstr10MinutesParseintMinutesstr10SecondsParseintSecondsstr10UpdateclockConstTimeridSetintervalUpdateclockUpdateintervalReturnClearintervalTimeridUpdateinterval" style="width: 100%; height: fit-content; color: var(--code-gray); font: var(--body-code)">import React, { useState, useEffect } from "react";
import { defineProperties } from "figma:react";

export default function AnalogClock({ 
  updateInterval = 1000,
  secondHandColor = "red", 
  minuteHandColor = "black", 
  hourHandColor = "black", 
}) {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() =&gt; {
    const updateClock = () =&gt; {
      // Get London's local time using en-GB format
      const londonTimeString = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Europe/London",
        hour12: false
      });
      const [hoursStr, minutesStr, secondsStr] = londonTimeString.split(":");
      setTime({
        hours: parseInt(hoursStr, 10),
        minutes: parseInt(minutesStr, 10),
        seconds: parseInt(secondsStr, 10)
      });
    };

    updateClock();
    const timerId = setInterval(updateClock, updateInterval);
    return () =&gt; clearInterval(timerId);
  }, [updateInterval]);</span>
          </div>
      </ai-chat-code-block>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};


const sheetCell = 'display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 375px';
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
    </div>
  ` }),
};
