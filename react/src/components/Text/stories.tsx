// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Text } from './scaffold';

type StoryArgs = React.ComponentProps<typeof Text>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Text> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["text"] === '' ? { text: null } : {}),
  };
};

const meta = {
  title: 'Components/Text/React',
  id: 'components-text',
  component: Text,
  argTypes: {
    text: { control: 'text' },
  },
  args: {
    text: "Text",
  },
  render: (args) => <Text {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


// Sticker sheet available with Pro.
