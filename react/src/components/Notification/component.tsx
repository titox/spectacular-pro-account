// Override of the generated scaffold (see overrides.css).
// The emitted Alert story leaves out its close button (the Figma instance is not in the manifest); draw it here.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { NotificationDefaults, type NotificationProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';

export interface NotificationScaffoldProps
  extends NotificationProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof NotificationProps | "className" | "style" | "title2"> {
  title2?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const NotificationOwned = [
  "variant",
  "dismissible",
  "icon",
  "hasIcon",
  "hasButton",
  "title",
  "body",
  "title2",
  "className",
  "style",
] as const;

export function Notification(props: NotificationScaffoldProps) {
  const p = { ...NotificationDefaults, ...definedProps(props) } as NotificationScaffoldProps;
  const rest = restProps(props, NotificationOwned);
  return (
    <div
      className={['notification', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-variant={p.variant}
      {...rest}
      style={p.style}
    >
      <div className="notification__title2" data-element="title2">
        {typeof p.title2 === 'string' ? <span data-element="title2" data-content="glyph" aria-hidden="true" style={{ display: 'inline-block', WebkitMask: `url(${glyphUrlFor(p.title2)}) no-repeat center / contain`, mask: `url(${glyphUrlFor(p.title2)}) no-repeat center / contain` }} /> : p.title2}
      </div>
      {p.variant === 'alert' && p.dismissible && (
        <IconButton icon="x" variant="subtle" state="default" size="small" className="notification__close" style={{ position: 'absolute', insetBlockStart: '-8px', insetInlineEnd: '-8px', flexShrink: '0' }} />
      )}
    </div>
  );
}
