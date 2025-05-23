import styled, { css } from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'

const pseudoBorderStyled = (hoverColor?: string) => {
  const pseudoBorder = css`
    content: '';
    position: absolute;
    top: -1px;
    visibility: visible;
    height: 100%;
    width: 25px;
    background-color: ${hoverColor};
    border-top: 1px solid ${getColor('slate.300')};
    border-bottom: 1px solid ${getColor('slate.300')};
  `
  return pseudoBorder
}

interface TableWrapperProps {
  smallContainer?: boolean
  padding?: string
}

export interface BaseTableProps {
  smallContainer?: boolean
  disabledTable?: boolean
  thMaxWidth?: string
  headerColor?: string
  alignEndLastColumn?: boolean
}

interface TableTrProps {
  lineBackgroundColor?: string
  lineHoverColor?: string
  hoverColor?: string
  numberOfColumns?: number
  fixedLineEnabled?: boolean
  tdMaxWidth?: string
  disabledRow?: boolean
  alignEndLastColumn?: boolean
}

export const TableWrapper = styled.div<TableWrapperProps>`
  background-color: white;
  padding-top: 42px;
  padding-left: 32px;
  padding-right: 8px;
  padding-bottom: ${(props) => !props.smallContainer && '42px'};
  padding: ${(props) => props.padding};

    @media (max-width: 640px) {
      padding-left: 8px;
      padding-right: 8px;
    }
`

export const ScrollContainer = styled.div`

  @media (max-width: 640px) {
    width: 100vw;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
`

export const BaseTable = styled.table<BaseTableProps>`
 position: relative;
  width: 97%;
  border-spacing: 0;
  font-size: 13px;
  font-family: ${getFont('roboto')};
  color: ${getColor('blue.950')};

  thead {
    pointer-events: ${(props) => (props.disabledTable ? 'none' : 'all')};
    &:after {
      position: absolute;
      border-bottom: 1px solid ${getColor('slate.300')};
      left: -3.7%;
      width: 107.4%;
      content: '';
    }
  }

  th {
    padding: ${(props) => (props.smallContainer ? '0px 15px' : '10px 15px')};
    height: ${(props) => (props.smallContainer ? '42px' : 'auto')};
    max-width: ${(props) => props.thMaxWidth || 'none'};
    color: ${(props) => props.headerColor || getColor('blue.950')};

    text-align: left;
    text-transform: uppercase;
    font-size: 13px !important;
    font-weight: 500 !important;
    position: relative;

    &:first-child {
      padding-left: 0;
    }

    ${(props) =>
      props.alignEndLastColumn &&
      `&:last-child {
      padding-right: 0;
      display: flex;
      justify-content: end;
    }`}
  }
`

export const TableTr = styled.tr<TableTrProps>`
  opacity: ${(props) => props.disabledRow && 0.3};
  pointer-events: ${(props) => props.disabledRow && 'none'};

  td {
    padding: 0 15px;
    height: 42px;
    border-bottom: 1px solid ${getColor('slate.300')};
    max-width: ${function (props) {
      return (
        props.tdMaxWidth ||
        `${props.numberOfColumns ? 100 / props.numberOfColumns : 100}vmax`
      )
    }};

    @media (max-width: 768px) {
      max-width: none;
    }

    &:first-child {
      padding-left: 0;
      max-width: none;
    }

    ${(props) =>
      props.alignEndLastColumn &&
      `&:last-child {
        padding-right: 0;
      }`}

    &.drag-cell {
      text-align: center;
      vertical-align: middle;
      cursor: pointer;
    }
    &.drag-cell-block {
      text-align: center;
      vertical-align: middle;
      cursor: not-allowed;
    }
  }

  &.indented td:nth-child(2) {
    padding-left: 0;
  }

  &:first-child {
    td {
      border-top: 1px solid ${getColor('slate.300')};
    }
  }

  .normal-td {
    position: relative;
    background-color: ${function (props) {
      return (
        props.fixedLineEnabled &&
        (props.lineBackgroundColor || props.hoverColor)
      )
    }};

    &:last-child {
      &:before {
        ${function ({ fixedLineEnabled, lineBackgroundColor, hoverColor }) {
          return (
            fixedLineEnabled &&
            pseudoBorderStyled(lineBackgroundColor || hoverColor)
          )
        }};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
      }
    }

    ${(props) =>
      props.alignEndLastColumn &&
      `&:last-child .cell-wrapper {
      justify-content: flex-end;
    }`}
  }

  .normal-td:first-child,
  &.indented td:nth-child(2) {
    &:before {
      ${function ({ fixedLineEnabled, lineBackgroundColor, hoverColor }) {
        return (
          fixedLineEnabled &&
          pseudoBorderStyled(lineBackgroundColor || hoverColor)
        )
      }};
      left: -26px;
      border-radius: 25px 0 0 25px;
      border-left: 1px solid ${getColor('slate.300')};
    }
  }

  &:hover .normal-td {
    position: relative;
    background-color: ${(props) => props.lineHoverColor || props.hoverColor};

    &:first-child:last-child {
      &:before {
        ${function ({ lineHoverColor, hoverColor }) {
          return pseudoBorderStyled(lineHoverColor || hoverColor)
        }};
        left: -26px;
        border-radius: 25px 0 0 25px;
        border-left: 1px solid ${getColor('slate.300')};
      }

      &:after {
        ${function ({ lineHoverColor, hoverColor }) {
          return pseudoBorderStyled(lineHoverColor || hoverColor)
        }};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
        content: '';
      }
    }

    &:last-child:not(:first-child) {
      &:before {
        ${function ({ lineHoverColor, hoverColor }) {
          return pseudoBorderStyled(lineHoverColor || hoverColor)
        }};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
      }
    }
  }

  &:hover .normal-td:first-child:not(:last-child),
  &.indented:hover td:nth-child(2) {
    &:before {
      ${function ({ lineHoverColor, hoverColor }) {
        return pseudoBorderStyled(lineHoverColor || hoverColor)
      }};
      left: -26px;
      border-radius: 25px 0 0 25px;
      border-left: 1px solid ${getColor('slate.300')};
    }
  }

  .expanded-td {
    padding: 0px;
    padding-bottom: 15px;
  }
`

export const TableIndentation = styled.td`
  width: 15px;
  padding: 0px;
  border-bottom: none !important;
`

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`

export const TableCellWrapper = styled.div<{
  alignColumn?: 'left' | 'center' | 'right'
}>`
  display: flex;
  align-items: center;
  justify-content: ${(props) => props.alignColumn ?? 'left'};
  overflow: hidden;
`

export const TableCellValue = styled.div<{
  overflowVisible?: boolean
  width?: string
}>`
  user-select: all;
  width: ${(props) => props.width};
  text-overflow: ellipsis;
  white-space: nowrap;
  ${(props) => props.overflowVisible && `overflow: visible;`}
  overflow: hidden;
`
