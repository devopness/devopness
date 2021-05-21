import React from 'react'

import {
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyBox,
  EmptyTableText,
} from './styled'

interface EmptyTableProps {
  smallContainer?: boolean
  emptyTableMessage?: string
  emptyImage?: any
}

const defaultMessageEmptyTable = `
  You do not have any items created for this module.
  To create use the Add button above.
`

const EmptyTable = ({
  smallContainer,
  emptyTableMessage,
  emptyImage,
}: EmptyTableProps) => (
  <EmptyTableWrapper smallContainer={smallContainer}>
    {emptyImage && (
      <EmptyTableImage smallContainer={smallContainer} src={emptyImage} />
    )}
    {!emptyImage && <EmptyBox smallContainer={smallContainer} />}
    <EmptyTableText>
      {emptyTableMessage || defaultMessageEmptyTable}
    </EmptyTableText>
  </EmptyTableWrapper>
)

export default EmptyTable
