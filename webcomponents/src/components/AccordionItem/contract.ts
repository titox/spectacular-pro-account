// Generated. Do not edit — regenerate with `specs webcomponents`.

export type AccordionItemState =
  | 'closed'
  | 'open';

export interface AccordionItemProps {
  state?: AccordionItemState;
  title?: string | null;
  content?: string | null;
}

export const AccordionItemDefaults = {
  state: "closed",
} satisfies AccordionItemProps;
