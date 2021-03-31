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
    border-top: 1px solid ${getColor('stroke')};
    border-bottom: 1px solid ${getColor('stroke')};
  `
  return pseudoBorder
}

interface TableWrapperProps {
  smallContainer?: boolean
}

interface BaseTableProps {
  empty: boolean
  smallContainer?: boolean
  disabledTable?: boolean
}

interface TableTrProps {
  lineBackgroundColor?: string
  lineHoverColor?: string
  hoverColor?: string
  numberOfColumns?: number
  fixedLineEnabled?: boolean
  disabledRow?: boolean
  loadingEffect?: boolean
}

interface CellIconProps {
  iconBackgroundColor?: string
}

export const TableWrapper = styled.div<TableWrapperProps>`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: white;
  padding-top: 42px;
  padding-bottom: ${(props) => !props.smallContainer && '42px'};
`

export const BaseTable = styled.table<BaseTableProps>`
  position: relative;
  width: 93%;
  border-spacing: 0;
  font-size: 13px;
  font-family: ${getFont('robotoDefault')};
  color: ${getColor('secondary')};

  thead {
    pointer-events: ${(props) => (props.disabledTable ? 'none' : 'all')};
    &:after {
      position: absolute;
      border-bottom: 1px solid ${getColor('stroke')};
      left: -3.7%;
      width: 107.4%;
      content: '';
    }
  }

  th {
    opacity: ${(props) => props.empty && 0.1};
    padding: ${(props) => (props.smallContainer ? '0px 15px' : '10px 15px')};
    height: ${(props) => (props.smallContainer ? '42px' : 'auto')};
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

export const TableTr = styled.tr<TableTrProps>`
  background-color: ${(props) =>
    props.fixedLineEnabled && (props.lineBackgroundColor || props.hoverColor)};
  opacity: ${(props) => props.disabledRow && 0.3};
  pointer-events: ${(props) => props.disabledRow && 'none'};

  td {
    padding: 0 15px;
    height: 42px;
    border-bottom: 1px solid ${getColor('stroke')};
    max-width: ${(props) =>
      props.numberOfColumns ? 100 / props.numberOfColumns : 100}vmax;

    &:first-child {
      padding-left: 0;
    }

    &:last-child {
      padding-right: 0;
    }
  }

  &:first-child {
    td {
      border-top: 1px solid ${getColor('stroke')};
    }
  }

  .normal-td {
    position: relative;
    background-color: ${(props) =>
      props.fixedLineEnabled &&
      (props.lineBackgroundColor || props.hoverColor)};

    &:first-child {
      &:before {
        ${(props) =>
          props.fixedLineEnabled &&
          pseudoBorderStyled(props.lineBackgroundColor || props.hoverColor)};
        left: -26px;
        border-radius: 25px 0 0 25px;
        border-left: 1px solid ${getColor('stroke')};
      }
    }

    &:last-child {
      &:before {
        ${(props) =>
          props.fixedLineEnabled &&
          pseudoBorderStyled(props.lineBackgroundColor || props.hoverColor)};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('stroke')};
      }
    }

    &:last-child .cell-wrapper {
      justify-content: flex-end;
    }
  }

  &:hover {
    .normal-td {
      position: relative;
      background-color: ${(props) =>
        !props.loadingEffect && (props.lineHoverColor || props.hoverColor)};

      &:first-child {
        &:before {
          ${(props) =>
            !props.loadingEffect &&
            pseudoBorderStyled(props.lineHoverColor || props.hoverColor)};
          left: -26px;
          border-radius: 25px 0 0 25px;
          border-left: 1px solid ${getColor('stroke')};
        }
      }
      &:last-child {
        &:before {
          ${(props) =>
            !props.loadingEffect &&
            pseudoBorderStyled(props.lineHoverColor || props.hoverColor)};
          right: -26px;
          border-radius: 0 25px 25px 0;
          border-right: 1px solid ${getColor('stroke')};
        }
      }
    }
  }

  .expanded-td {
    padding: 0px;
    padding-bottom: 15px;
  }
`

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`

export const TableCellWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const TableCellValue = styled.div`
  user-select: all;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const TableCellIcon = styled.div<CellIconProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
  border-radius: 5px;
  color: white;
  background-color: ${(props) => props.iconBackgroundColor};
  margin-right: 10px;
`
