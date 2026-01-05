import type * as React from 'react';
import { AccordionContext } from './DetailsAccordionContext';
import classNames from 'classnames';

export interface DetailsAccordionProps {
  /**
   * Applies a border to the accordion content.
   */
  bordered?: boolean;
  /**
   * Children should consist of AccordionItems
   */
  children?: React.ReactNode;
  /**
   * Class to be applied to the outer `<div>` that contains all accordion items.
   */
  className?: string;
  /**
   * Group name to be provided to a group of associated accordion items.
   */
  name?: string;
}

export const DetailsAccordion = ({
  bordered,
  children,
  className,
  name,
}: DetailsAccordionProps) => {
  const classes = classNames('ds-c-accordion', bordered && 'ds-c-accordion--bordered', className);
  return (
    <div className={classes}>
      <AccordionContext.Provider value={name}>{children}</AccordionContext.Provider>
    </div>
  );
};

export default DetailsAccordion;
