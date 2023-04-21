import React, { memo, MouseEventHandler, PropsWithChildren } from 'react'

import Button, { ButtonType } from '../Button'
import {
  ContainerPagination,
  PaginationContent,
  TableGridWithPagination,
} from './styled'

export interface ConfigurationActionsProps {
  disableAllActions?: boolean
  disablePreviousActions?: boolean
  disableNextActions?: boolean
  hideFirstAndLastButton?: boolean
}

export interface PaginationActionsProps extends ConfigurationActionsProps {
  firstPaginateAction: MouseEventHandler<HTMLButtonElement>
  previousPaginateAction: MouseEventHandler<HTMLButtonElement>
  nextPaginateAction: MouseEventHandler<HTMLButtonElement>
  lastPaginateAction: MouseEventHandler<HTMLButtonElement>
}

interface TableGridWithPaginationProps {
  height?: string
}

export const TableGridWithPaginationComponent = function ({
  height,
  children,
}: PropsWithChildren<TableGridWithPaginationProps>) {
  return (
    <TableGridWithPagination height={height}>
      {children}
    </TableGridWithPagination>
  )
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
}: PaginationActionsProps) => (
  <ContainerPagination>
    <PaginationContent hideFirstAndLastButton={hideFirstAndLastButton}>
      <Button
        type="button"
        buttonType={ButtonType.OutlinedAuxiliary}
        typeSize="medium"
        noMargin
        onClick={firstPaginateAction}
        disabled={disableAllActions || disablePreviousActions}
      >
        First
      </Button>
      <Button
        type="button"
        buttonType={ButtonType.OutlinedSecondary}
        typeSize="medium"
        icon="leftArrow"
        noMargin
        onClick={previousPaginateAction}
        disabled={disableAllActions || disablePreviousActions}
      >
        Previous
      </Button>
      <Button
        type="button"
        buttonType={ButtonType.OutlinedSecondary}
        typeSize="medium"
        icon="rightArrow"
        revertOrientation
        noMargin
        onClick={nextPaginateAction}
        disabled={disableAllActions || disableNextActions}
      >
        Next
      </Button>
      <Button
        type="button"
        buttonType={ButtonType.OutlinedAuxiliary}
        typeSize="medium"
        noMargin
        onClick={lastPaginateAction}
        disabled={disableAllActions || disableNextActions}
      >
        Last
      </Button>
    </PaginationContent>
  </ContainerPagination>
)

export default memo(Pagination)
