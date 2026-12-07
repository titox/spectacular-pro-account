// Generated. Do not edit — regenerate with `specs webcomponents`.
import * as React from 'react';
import { render, type TemplateResult } from 'lit';

export const LitHost = ({ template }: { template: TemplateResult }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (ref.current) render(template, ref.current);
  }, [template]);
  return React.createElement('div', { ref });
};
