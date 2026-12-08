// Override of the generated scaffold (see overrides.css). The emit passes the filter menu's slot
// content to the Tag Toggle Group as well, which draws it a second time in the filter bar.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { PageProductResultsDefaults, type PageProductResultsProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';
import { Search } from '../Search/component';
import { TagToggleGroup } from '../TagToggleGroup/component';

export interface PageProductResultsScaffoldProps
  extends PageProductResultsProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PageProductResultsProps | "className" | "style" | "slot" | "cardGrid"> {
  slot?: React.ReactNode;
  cardGrid?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PageProductResultsOwned = [
  "platform",
  "slot",
  "cardGrid",
  "className",
  "style",
] as const;

export function PageProductResults(props: PageProductResultsScaffoldProps) {
  const p = { ...PageProductResultsDefaults, ...definedProps(props) } as PageProductResultsScaffoldProps;
  const rest = restProps(props, PageProductResultsOwned);
  return (
    <div
      className={['page-product-results', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="page-product-results__filter-menu" data-element="filterMenu">
        <div className="page-product-results__slot" data-element="slot">
          {p.slot}
        </div>
      </div>
      <div className="page-product-results__section-product-grid" data-element="sectionProductGrid">
        <div className="page-product-results__filter-bar" data-element="filterBar">
          <div className="page-product-results__search-filter" data-element="searchFilter">
            <IconButton className="page-product-results__icon-button" data-element="iconButton" {...{ icon: "menu", variant: "primary", state: "default", size: "medium" }} {...(p.platform === "mobile" ? { icon: "sliders" } : {})} />
            <Search className="page-product-results__search" data-element="search" {...{ value: "Search", state: "default", valueType: "placeholder" }} />
          </div>
          <TagToggleGroup className="page-product-results__tag-toggle-group" data-element="tagToggleGroup" />
        </div>
        <div className="page-product-results__card-grid" data-element="cardGrid">
          {p.cardGrid}
        </div>
      </div>
    </div>
  );
}
