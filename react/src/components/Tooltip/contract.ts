// Generated. Do not edit — regenerate with `specs react`.

export type TooltipPlacement =
  | 'top'
  | 'left'
  | 'right'
  | 'bottom';

export interface TooltipProps {
  placement?: TooltipPlacement;
  title?: string | null;
  body?: string | null;
  hasBody?: boolean;
}

export const TooltipDefaults = {
  placement: "top",
  hasBody: true,
} satisfies TooltipProps;
