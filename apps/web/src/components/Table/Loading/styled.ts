import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

interface TableWrapperProps {
  $smallContainer?: boolean
}

interface BaseTableProps {
  empty?: boolean
  $smallContainer?: boolean
  disabledTable?: boolean
}

interface LoadingWrapperProps {
  $alignEnd?: boolean
}

export const TableWrapper = styled.div<TableWrapperProps>`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: white;
  padding-top: 42px;
  padding-bottom: ${(props) => !props.$smallContainer && '42px'};
`

export const BaseTable = styled.table<BaseTableProps>`
  position: relative;
  width: 93%;
  border-spacing: 0;
  font-size: 13px;
  font-family: ${getFont('roboto')};
  color: ${getColor('blue.950')};

  thead {
    &:after {
      position: absolute;
      border-bottom: 1px solid ${getColor('slate.300')};
      left: -3.7%;
      width: 107.4%;
      content: '';
    }
  }

  th {
    opacity: 0.3;
    padding: ${(props) => (props.$smallContainer ? '0px 15px' : '10px 15px')};
    height: ${(props) => (props.$smallContainer ? '42px' : 'auto')};
    text-align: left;
    text-transform: uppercase;
    font-weight: normal;
    font-size: 13px !important;
    font-weight: 500 !important;
    position: relative;

    &:first-child {
      padding-left: 0;
    }
    &:last-child {
      padding-right: 0;
    }
  }
`

export const TableTr = styled.tr<any>`
  td {
    padding: 0 15px;
    height: 42px;
    border-bottom: 1px solid ${getColor('slate.300')};
    max-width: ${({ $numberOfColumns }) =>
      $numberOfColumns ? 100 / $numberOfColumns : 100}vmax;

    &:first-child {
      padding-left: 0;
    }

    &:last-child {
      padding-right: 0;
    }
  }

  &:first-child {
    td {
      border-top: 1px solid ${getColor('slate.300')};
    }
  }
`

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: auto;
  gap: 15px;
`

export const LoadingWrapper = styled.div<LoadingWrapperProps>`
  display: flex;
  justify-content: ${(props) => props.$alignEnd && 'flex-end'};
  align-items: center;
  gap: 10px;
`
