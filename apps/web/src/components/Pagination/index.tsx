import React, { memo, MouseEventHandler } from 'react'

import Button, { ButtonType } from '../Button'

import {
  ContainerPagination,
  PaginationContent
} from './styled'

interface PaginationProps {
  disableAllActions?: boolean;
  disablePreviousActions?: boolean;
  disableNextActions?: boolean;
  hideFirstAndLastButton?: boolean;
  firstPaginateAction: MouseEventHandler<HTMLButtonElement>;
  previousPaginateAction: MouseEventHandler<HTMLButtonElement>;
  nextPaginateAction: MouseEventHandler<HTMLButtonElement>;
  lastPaginateAction: MouseEventHandler<HTMLButtonElement>;
}

const Pagination = ({
  disableAllActions = false,
  disablePreviousActions = false,
  disableNextActions = false,
  hideFirstAndLastButton = false,
  firstPaginateAction,
  previousPaginateAction,
  nextPaginateAction,
  lastPaginateAction,
}: PaginationProps) => (
  <ContainerPagination>
    <PaginationContent hideFirstAndLastButton={hideFirstAndLastButton}>
      <Button
        type='button'
        buttonType={ButtonType.OutlinedAuxiliary}
        typeSize='medium'
        noMargin
        onClick={firstPaginateAction}
        disabled={disableAllActions || disablePreviousActions}
      >First</Button>
      <Button
        type='button'
        buttonType={ButtonType.OutlinedSecondary}
        typeSize='medium'
        icon='leftArrow'
        noMargin
        onClick={previousPaginateAction}
        disabled={disableAllActions || disablePreviousActions}
      >Previous</Button>
      <Button
        type='button'
        buttonType={ButtonType.OutlinedSecondary}
        typeSize='medium'
        icon='rightArrow'
        revertOrientation
        noMargin
        onClick={nextPaginateAction}
        disabled={disableAllActions || disableNextActions}
      >Next</Button>
      <Button
        type='button'
        buttonType={ButtonType.OutlinedAuxiliary}
        typeSize='medium'
        noMargin
        onClick={lastPaginateAction}
        disabled={disableAllActions || disableNextActions}
      >Last</Button>
    </PaginationContent>
  </ContainerPagination>
)

export default memo(Pagination)
