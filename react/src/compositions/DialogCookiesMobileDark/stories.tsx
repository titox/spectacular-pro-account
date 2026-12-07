// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { DialogCookiesMobileDark } from './component';

const meta = {
  title: 'Compositions/Dialog Cookies Mobile Dark/React',
  id: 'compositions-dialog-cookies-mobile-dark',
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
    docs: { source: { language: 'tsx', code: `
<div
  className="dialog-cookies-mobile-dark"
  data-element="root" data-theme-responsive="mobile" data-theme-color="sds-dark"
>
  <PageProductResults className="dialog-cookies-mobile-dark__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
  <Dialog style={{ justifyContent: 'flex-end' }} className="dialog-cookies-mobile-dark__dialog" data-element="dialog" bodyProps={{ ...{"type":"sheet","heading":"🍪 We use cookies!","body":"We have a friendly cookie policy on our website. This means that we use cookies to enhance your browsing experience and provide personalized content. \\n\\nRest assured, your privacy is important to us, and we only use cookies for necessary purposes. Feel free to adjust your cookie settings to suit your preferences."}, actions: <ButtonGroup align="stack" startVariant="neutral" startLabel="Reject cookie policy" endLabel="Accept cookie policy" style={{ width: '100%' }} /> }} />
</div>
` } },
  },
  decorators: [(Story: React.ComponentType) => <div style={{ height: 812, overflow: 'hidden' }}><Story /></div>],
  args: {
  },
  render: () => <DialogCookiesMobileDark />,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


// A composition has no variant axes — no sticker sheet.