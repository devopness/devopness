import styled, { css } from 'styled-components'

interface PaginationContentProps {
  hideFirstAndLastButton: boolean
}

export const ContainerPagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 87px;
`

const hideFirstAndLastButton = css`
  & > devopness-button:nth-child(1),
  > devopness-button:nth-child(4) {
    visibility: hidden;
  }
`

export const PaginationContent = styled.div<PaginationContentProps>`
  display: flex;
  & > devopness-button:nth-child(1),
  > devopness-button:nth-child(2),
  > devopness-button:nth-child(3) {
    margin-right: 15px;
  }
  ${(props) => props.hideFirstAndLastButton && hideFirstAndLastButton}
`

export const TableGridWithPagination = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  height: calc(100vh - 149px);
`
