// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PaginationPage } from './component';
import { PaginationPageDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof PaginationPage>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof PaginationPage> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["number"] === '' ? { number: null } : {}),
  };
};

const meta = {
  title: 'Components/Pagination Page/React',
  id: 'components-pagination-page',
  component: PaginationPage,
  argTypes: {
    state: { control: 'select', options: ["default","hover","current","current hover"], table: { defaultValue: { summary: "default" } } },
    number: { control: 'text' },
  },
  args: {
    ...PaginationPageDefaults,
    number: "1",
  },
  render: (args) => <PaginationPage {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateHover: Story = { args: { state: "hover" } };
export const StateCurrent: Story = { args: { state: "current" } };
export const StateCurrentHover: Story = { args: { state: "current hover" } };

const sheetCell: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 };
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
            <PaginationPage {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <PaginationPage {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>current</span>
            <PaginationPage {...assembleArgs({ ...args, state: "current" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>current hover</span>
            <PaginationPage {...assembleArgs({ ...args, state: "current hover" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
