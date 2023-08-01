import type { MouseEventHandler, PropsWithChildren } from 'react'
import React, { memo } from 'react'

import Button, { ButtonType } from '../Button'
import {
  ContainerPagination,
  PaginationContent,
  TableGridWithPagination,
} from './styled'

interface ConfigurationActionsProps {
  disableAllActions?: boolean
  disablePreviousActions?: boolean
  disableNextActions?: boolean
  hideFirstAndLastButton?: boolean
}

interface PaginationActionsProps extends ConfigurationActionsProps {
  firstPaginateAction: MouseEventHandler<HTMLButtonElement>
  previousPaginateAction: MouseEventHandler<HTMLButtonElement>
  nextPaginateAction: MouseEventHandler<HTMLButtonElement>
  lastPaginateAction: MouseEventHandler<HTMLButtonElement>
}

interface TableGridWithPaginationProps {
  height?: string
}

function TableGridWithPaginationComponent({
  height,
  children,
}: PropsWithChildren<TableGridWithPaginationProps>) {
  return (
    <TableGridWithPagination height={height}>
      {children}
    </TableGridWithPagination>
  )
}

function Pagination({
  disableAllActions = false,
  disablePreviousActions = false,
  disableNextActions = false,
  hideFirstAndLastButton = false,
  firstPaginateAction,
  previousPaginateAction,
  nextPaginateAction,
  lastPaginateAction,
}: PaginationActionsProps) {
  return (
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
}

export default memo(Pagination)

export type { ConfigurationActionsProps, PaginationActionsProps }

export { TableGridWithPaginationComponent }
