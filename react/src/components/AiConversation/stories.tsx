// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AiConversation } from './component';
import { AiChatUserMessage } from '../AiChatUserMessage/scaffold';
import { AiChatChatResponse } from '../AiChatChatResponse/scaffold';
import { AiChatCodeBlock } from '../AiChatCodeBlock/component';

const meta = {
  title: 'Components/AI -> Conversation/React',
  id: 'components-ai-conversation',
  parameters: { layout: 'padded' },
  decorators: [(Story: React.ComponentType) => <div style={{ width: 375 }}><Story /></div>],
  component: AiConversation,
  argTypes: {
    content: { control: false },
  },
  args: {
  },
  render: (args) => (
    <AiConversation {...args}>
        {/* content: slotContentExamples/aiConversation__content__default */}
        <div data-element="block" style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end', flexShrink: '0' }}>
          <AiChatUserMessage style={{ width: '480px', flexShrink: '0' }} />
        </div>
        <AiChatChatResponse style={{ width: '560px', flexShrink: '0' }} />
        <AiChatCodeBlock code={<>
              {/* code: slotContentExamples/aiChatCodeBlock__code__default */}
              <span data-element="importReactUsestateUseeffectFromReactImportDefinepropertiesFromFigmaReactExportDefaultFunctionAnalogclockUpdateinterval1000SecondhandcolorRedMinutehandcolorBlackHourhandcolorBlackConstTimeSettimeUsestateHours0Minutes0Seconds0UseeffectConstUpdateclockGetLondonSLocalTimeUsingEnGbFormatConstLondontimestringNewDateTolocaletimestringEnGbTimezoneEuropeLondonHour12FalseConstHoursstrMinutesstrSecondsstrLondontimestringSplitSettimeHoursParseintHoursstr10MinutesParseintMinutesstr10SecondsParseintSecondsstr10UpdateclockConstTimeridSetintervalUpdateclockUpdateintervalReturnClearintervalTimeridUpdateinterval" style={{ width: '100%', height: 'fit-content', color: 'var(--code-gray)', font: 'var(--body-code)' }}>import React, {'{'} useState, useEffect {'}'} from "react";
import {'{'} defineProperties {'}'} from "figma:react";

export default function AnalogClock({'{'} 
  updateInterval = 1000,
  secondHandColor = "red", 
  minuteHandColor = "black", 
  hourHandColor = "black", 
{'}'}) {'{'}
  const [time, setTime] = useState({'{'} hours: 0, minutes: 0, seconds: 0 {'}'});

  useEffect(() ={'>'} {'{'}
    const updateClock = () ={'>'} {'{'}
      // Get London's local time using en-GB format
      const londonTimeString = new Date().toLocaleTimeString("en-GB", {'{'}
        timeZone: "Europe/London",
        hour12: false
      {'}'});
      const [hoursStr, minutesStr, secondsStr] = londonTimeString.split(":");
      setTime({'{'}
        hours: parseInt(hoursStr, 10),
        minutes: parseInt(minutesStr, 10),
        seconds: parseInt(secondsStr, 10)
      {'}'});
    {'}'};

    updateClock();
    const timerId = setInterval(updateClock, updateInterval);
    return () ={'>'} clearInterval(timerId);
  {'}'}, [updateInterval]);</span>
            </>} style={{ width: '100%', flexShrink: '0' }} />
    </AiConversation>
  ),
} satisfies Meta<typeof AiConversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


const sheetCell: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, width: 375 };
const sheetLabel: React.CSSProperties = { font: "11px system-ui", color: "#666" };
const sheetRow: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "24px 32px", alignItems: "flex-start" };
const sheetRowTitle: React.CSSProperties = { font: "600 12px system-ui", color: "#111", textTransform: "capitalize" };
const sheetSection: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 12 };

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Default</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>Default</span>
            <AiConversation {...args}>
        {/* content: slotContentExamples/aiConversation__content__default */}
        <div data-element="block" style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end', flexShrink: '0' }}>
          <AiChatUserMessage style={{ width: '480px', flexShrink: '0' }} />
        </div>
        <AiChatChatResponse style={{ width: '560px', flexShrink: '0' }} />
        <AiChatCodeBlock code={<>
              {/* code: slotContentExamples/aiChatCodeBlock__code__default */}
              <span data-element="importReactUsestateUseeffectFromReactImportDefinepropertiesFromFigmaReactExportDefaultFunctionAnalogclockUpdateinterval1000SecondhandcolorRedMinutehandcolorBlackHourhandcolorBlackConstTimeSettimeUsestateHours0Minutes0Seconds0UseeffectConstUpdateclockGetLondonSLocalTimeUsingEnGbFormatConstLondontimestringNewDateTolocaletimestringEnGbTimezoneEuropeLondonHour12FalseConstHoursstrMinutesstrSecondsstrLondontimestringSplitSettimeHoursParseintHoursstr10MinutesParseintMinutesstr10SecondsParseintSecondsstr10UpdateclockConstTimeridSetintervalUpdateclockUpdateintervalReturnClearintervalTimeridUpdateinterval" style={{ width: '100%', height: 'fit-content', color: 'var(--code-gray)', font: 'var(--body-code)' }}>import React, {'{'} useState, useEffect {'}'} from "react";
import {'{'} defineProperties {'}'} from "figma:react";

export default function AnalogClock({'{'} 
  updateInterval = 1000,
  secondHandColor = "red", 
  minuteHandColor = "black", 
  hourHandColor = "black", 
{'}'}) {'{'}
  const [time, setTime] = useState({'{'} hours: 0, minutes: 0, seconds: 0 {'}'});

  useEffect(() ={'>'} {'{'}
    const updateClock = () ={'>'} {'{'}
      // Get London's local time using en-GB format
      const londonTimeString = new Date().toLocaleTimeString("en-GB", {'{'}
        timeZone: "Europe/London",
        hour12: false
      {'}'});
      const [hoursStr, minutesStr, secondsStr] = londonTimeString.split(":");
      setTime({'{'}
        hours: parseInt(hoursStr, 10),
        minutes: parseInt(minutesStr, 10),
        seconds: parseInt(secondsStr, 10)
      {'}'});
    {'}'};

    updateClock();
    const timerId = setInterval(updateClock, updateInterval);
    return () ={'>'} clearInterval(timerId);
  {'}'}, [updateInterval]);</span>
            </>} style={{ width: '100%', flexShrink: '0' }} />
            </AiConversation>
          </div>
        </div>
      </div>
    </div>
  ),
};
