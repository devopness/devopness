import styled from 'styled-components'

import type { TableGridWithPaginationProps } from './TableWrapper.types'

const TableGridWithPagination = styled.div<TableGridWithPaginationProps>`
  display: grid;
  grid-template-rows: auto 1fr;
  height: ${(props) => props.height ?? ''};
`
export { TableGridWithPagination }
