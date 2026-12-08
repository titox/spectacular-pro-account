// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type ReviewCardProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';
import { TextHeading } from '../TextHeading/scaffold';
import { Text } from '../Text/scaffold';
import { AvatarBlock } from '../AvatarBlock/component';

export interface ReviewCardScaffoldProps
  extends ReviewCardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ReviewCardProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const ReviewCardOwned = [
  "className",
  "style",
] as const;

export function ReviewCard(props: ReviewCardScaffoldProps) {
  const p = definedProps(props) as ReviewCardScaffoldProps;
  const rest = restProps(props, ReviewCardOwned);
  return (
    <div
      className={['review-card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="review-card__rating" data-element="rating">
        <span className="review-card__star" data-element="star" style={{ ['--glyph' as string]: glyphUrl("star") } as React.CSSProperties} aria-hidden="true" />
        <span className="review-card__star" data-element="star" style={{ ['--glyph' as string]: glyphUrl("star") } as React.CSSProperties} aria-hidden="true" />
        <span className="review-card__star" data-element="star" style={{ ['--glyph' as string]: glyphUrl("star") } as React.CSSProperties} aria-hidden="true" />
        <span className="review-card__star" data-element="star" style={{ ['--glyph' as string]: glyphUrl("star") } as React.CSSProperties} aria-hidden="true" />
        <span className="review-card__star" data-element="star" style={{ ['--glyph' as string]: glyphUrl("star") } as React.CSSProperties} aria-hidden="true" />
      </div>
      <div className="review-card__review-body" data-element="reviewBody">
        <TextHeading className="review-card__text-heading" data-element="textHeading" {...{ text: "Review title" }} />
        <Text className="review-card__text" data-element="text" {...{ text: "Review body" }} />
      </div>
      <AvatarBlock className="review-card__avatar-block" data-element="avatarBlock" {...{ description: "Date", title: "Reviewer name" }} />
    </div>
  );
}
