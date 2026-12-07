// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { DialogUpgradeMobileOverride } from './component';

const meta = {
  title: 'Compositions/Dialog Upgrade Mobile Override/React',
  id: 'compositions-dialog-upgrade-mobile-override',
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
    docs: { source: { language: 'tsx', code: `
<div
  className="dialog-upgrade-mobile-override"
  data-element="root" data-theme-responsive="mobile"
>
  <HeroForm className="dialog-upgrade-mobile-override__hero-form" data-element="heroForm" {...{ platform: "desktop" }} />
  <Dialog className="dialog-upgrade-mobile-override__dialog" data-element="dialog" bodyProps={{ ...{"type":"card","heading":"Would you like to upgrade?","body":"We just released version 3.0 of the Simple Design System, would you like to update?\\n\\nIf you’d prefer to wait, automatic updates are scheduled for 23:00 on the last Wednesday of every month."}, actions: <ButtonGroup align="stack" startVariant="neutral" startLabel="View planned updates" endLabel="Update to version 3.0" style={{ width: '100%' }} /> }} />
</div>
` } },
  },
  decorators: [(Story: React.ComponentType) => <div style={{ width: 375, height: 812, overflow: 'hidden' }}><Story /></div>],
  args: {
  },
  render: () => <DialogUpgradeMobileOverride />,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


// A composition has no variant axes — no sticker sheet.