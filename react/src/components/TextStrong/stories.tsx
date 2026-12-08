// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextStrong } from './component';

type StoryArgs = React.ComponentProps<typeof TextStrong>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof TextStrong> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["text"] === '' ? { text: null } : {}),
  };
};

const meta = {
  title: 'Components/Text Strong/React',
  id: 'components-text-strong',
  component: TextStrong,
  argTypes: {
    text: { control: 'text' },
  },
  args: {
    text: "Text Strong",
  },
  render: (args) => <TextStrong {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


// Sticker sheet available with Pro.
