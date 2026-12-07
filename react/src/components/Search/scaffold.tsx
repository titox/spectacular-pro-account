// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { SearchDefaults, type SearchProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface SearchScaffoldProps
  extends SearchProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof SearchProps | "className" | "style" | "onClick" | "type"> {
  /** Fires on click, Enter and Space. */
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const SearchOwned = [
  "state",
  "valueType",
  "value",
  "onClick",
  "type",
  "className",
  "style",
] as const;

export function Search(props: SearchScaffoldProps) {
  const p = { ...SearchDefaults, ...definedProps(props) } as SearchScaffoldProps;
  const rest = restProps(props, SearchOwned);
  return (
    <div
      className={['search', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      <div className="search__input" data-element="input">
        <span className="search__value" data-element="value">
          {p.state === "focus" ? "Value" : (p.state === "hover" ? "Value" : (p.value))}
        </span>
      </div>
      {p.valueType === "filled" && (
        <span className="search__clear" data-element="clear" style={{ ['--glyph' as string]: glyphUrl("x") } as React.CSSProperties} aria-hidden="true" type="button" disabled={p.state === "disabled"} onClick={p.onClick} onFocus={p.onFocus} onBlur={p.onBlur} />
      )}
      <span className="search__search" data-element="search" style={{ ['--glyph' as string]: glyphUrl("search") } as React.CSSProperties} aria-hidden="true" />
    </div>
  );
}
