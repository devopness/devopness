import React from 'react'

import {
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyTableText,
  EmptyTableLessImage
} from './styled'

interface EmptyTableProps {
  smallContainer?: boolean;
  emptyTableMessage?: string;
  emptyImage?: any;
}

const EmptyTable = ({ smallContainer, emptyTableMessage, emptyImage }: EmptyTableProps) => {
  const emptyTableDefaultMessage = `
    You do not have any items created for this module.
    To create use the Add button above.
  `

  return (
    <EmptyTableWrapper smallContainer={smallContainer}>
      {
        emptyImage
          ? <EmptyTableImage smallContainer={smallContainer} src={emptyImage} />
          : <EmptyTableLessImage smallContainer={smallContainer} />
      }
      <EmptyTableText>{emptyTableMessage || emptyTableDefaultMessage}</EmptyTableText>
    </EmptyTableWrapper>
  )
}

export default EmptyTable
