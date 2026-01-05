import type * as React from 'react';
import { useContext } from 'react';
import { AccordionContext } from './DetailsAccordionContext';
import classNames from 'classnames';
import useId from '../utilities/useId';

export interface DetailsAccordionItemProps {
  /**
   * Class to be applied to the header `<button>` of an accordion item.
   */
  buttonClassName?: string;
  /**
   * Content to display within the accordion item.
   */
  children?: React.ReactNode;
  /**
   * Class to be applied to the content `<div>` tag of an accordion item.
   */
  contentClassName?: string;
  /**
   * Boolean to expand the accordion. Default is `false`.
   */
  defaultOpen?: boolean;
  /**
   * Text for the accordion item heading.
   */
  heading: string;
  /**
   * Class to be applied to the heading `<h{headingLevel}>` tag of an accordion item.
   */
  headingClassName?: string;
  /**
   *  Heading type to override default `<h2>`.
   */
  headingLevel?: '1' | '2' | '3' | '4' | '5' | '6';
  /**
   *  If not provided, a unique id will be automatically generated and used.
   */
  id?: string;
}

export const DetailsAccordionItem = ({
  buttonClassName,
  children,
  contentClassName,
  defaultOpen = false,
  heading,
  headingClassName,
  headingLevel = '2',
  id,
}: DetailsAccordionItemProps): React.ReactNode => {
  const contentClasses = classNames('ds-c-accordion__content', contentClassName);
  const buttonClasses = classNames('ds-c-accordion__button', buttonClassName);
  const headingClasses = classNames('ds-c-accordion__heading', headingClassName);
  const contentId = useId('accordion-item--', id);
  const buttonId = `${contentId}__button`;
  const accordionContext = useContext(AccordionContext);
  const HeadingTag = `h${headingLevel}` as const;

  return (
    <details name={accordionContext} open={defaultOpen} className={buttonClasses} id={buttonId}>
      <summary className={headingClasses}>{<HeadingTag>{heading}</HeadingTag>}</summary>
      <div className={contentClasses} id={contentId}>
        {children}
      </div>
    </details>
  );
};

export default DetailsAccordionItem;
