'use client'

import { getColor, getFont } from 'src/helpers/theme'
import styled, { css } from 'styled-components'

const pseudoBorderStyled = (hoverColor?: string) => css`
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

interface TableWrapperProps {
  $smallContainer?: boolean
  $padding?: string
}

interface BaseTableProps {
  $smallContainer?: boolean
  $disabledTable?: boolean
  $thMaxWidth?: string
  $headerColor?: string
  $alignEndLastColumn?: boolean
}

interface TableTrProps {
  $lineBackgroundColor?: string
  $lineHoverColor?: string
  $hoverColor?: string
  $numberOfColumns?: number
  $fixedLineEnabled?: boolean
  $tdMaxWidth?: string
  $disabledRow?: boolean
  $alignEndLastColumn?: boolean
}

const TableWrapper = styled.div<TableWrapperProps>`
  background-color: white;
  padding-top: 42px;
  padding-left: 32px;
  padding-right: 8px;
  padding-bottom: ${(props) => (!props.$smallContainer ? '42px' : '0')};
  padding: ${(props) => props.$padding};

  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  @media (max-width: 640px) {
    padding-left: 8px;
    padding-right: 8px;
  }
`

const BaseTable = styled.table<BaseTableProps>`
  position: relative;
  width: 100%;
  min-width: 600px;
  border-spacing: 0;
  font-size: 13px;
  font-family: ${getFont('roboto')};
  color: ${getColor('blue.950')};
  table-layout: auto;

  thead {
    pointer-events: ${(props) => (props.$disabledTable ? 'none' : 'all')};

    tr {
      border-bottom: 1px solid ${getColor('slate.300')};
    }
  }

  th {
    padding: ${(props) => (props.$smallContainer ? '0px 15px' : '10px 15px')};
    height: ${(props) => (props.$smallContainer ? '42px' : 'auto')};
    max-width: ${(props) => props.$thMaxWidth || 'none'};
    color: ${(props) => props.$headerColor || getColor('blue.950')};

    text-align: left;
    text-transform: uppercase;
    font-size: 13px !important;
    font-weight: 500 !important;
    position: relative;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:first-child {
      padding-left: 0;
    }

    ${(props) =>
      props.$alignEndLastColumn &&
      `&:last-child {
        padding-right: 0;
        display: flex;
        justify-content: end;
      }`}
  }
`

const TableTr = styled.tr<TableTrProps>`
  opacity: ${(props) => (props.$disabledRow ? 0.3 : 1)};
  pointer-events: ${(props) => (props.$disabledRow ? 'none' : 'auto')};
  opacity: ${(props) => (props.$disabledRow ? 0.3 : 1)};
  pointer-events: ${(props) => (props.$disabledRow ? 'none' : 'auto')};

  td {
    padding: 0 15px;
    height: 42px;
    border-bottom: 1px solid ${getColor('slate.300')};

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    max-width: ${(props) =>
      props.$tdMaxWidth ||
      `${props.$numberOfColumns ? 100 / props.$numberOfColumns : 100}vmax`};

    @media (max-width: 768px) {
      max-width: none;
    }

    &:first-child {
      padding-left: 0;
      max-width: none;
    }

    ${(props) =>
      props.$alignEndLastColumn &&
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
    background-color: ${(props) =>
      props.$fixedLineEnabled &&
      (props.$lineBackgroundColor || props.$hoverColor)};

    &:last-child {
      &:before {
        ${(props) =>
          props.$fixedLineEnabled &&
          pseudoBorderStyled(props.$lineBackgroundColor || props.$hoverColor)};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
      }
    }

    ${(props) =>
      props.$alignEndLastColumn &&
      `&:last-child .cell-wrapper {
        justify-content: flex-end;
      }`}
  }

  .normal-td:first-child,
  &.indented td:nth-child(2) {
    &:before {
      ${(props) =>
        props.$fixedLineEnabled &&
        pseudoBorderStyled(props.$lineBackgroundColor || props.$hoverColor)};
      left: -26px;
      border-radius: 25px 0 0 25px;
      border-left: 1px solid ${getColor('slate.300')};
    }
  }

  &:hover .normal-td {
    position: relative;
    background-color: ${(props) => props.$lineHoverColor || props.$hoverColor};

    &:first-child:last-child {
      &:before {
        ${(props) =>
          pseudoBorderStyled(props.$lineHoverColor || props.$hoverColor)};
        left: -26px;
        border-radius: 25px 0 0 25px;
        border-left: 1px solid ${getColor('slate.300')};
      }

      &:after {
        ${(props) =>
          pseudoBorderStyled(props.$lineHoverColor || props.$hoverColor)};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
        content: '';
      }
    }

    &:last-child:not(:first-child) {
      &:before {
        ${(props) =>
          pseudoBorderStyled(props.$lineHoverColor || props.$hoverColor)};
        right: -26px;
        border-radius: 0 25px 25px 0;
        border-right: 1px solid ${getColor('slate.300')};
      }
    }
  }

  &:hover .normal-td:first-child:not(:last-child),
  &.indented:hover td:nth-child(2) {
    &:before {
      ${(props) =>
        pseudoBorderStyled(props.$lineHoverColor || props.$hoverColor)};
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

const TableIndentation = styled.td`
  width: 15px;
  padding: 0px;
  border-bottom: none !important;
`

const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`

const TableCellWrapper = styled.div<{
  $alignColumn?: 'left' | 'center' | 'right'
}>`
  display: flex;
  align-items: center;
  justify-content: ${(props) => props.$alignColumn ?? 'left'};
  overflow: hidden;
`

const TableCellValue = styled.div<{
  $overflowVisible?: boolean
  width?: string
}>`
  user-select: all;
  width: ${(props) => props.width};
  text-overflow: ellipsis;
  white-space: nowrap;

  ${(props) =>
    props.$overflowVisible ? `overflow: visible;` : `overflow: hidden;`}
`

export {
  BaseTable,
  ButtonWrapper,
  pseudoBorderStyled,
  TableCellValue,
  TableCellWrapper,
  TableIndentation,
  TableTr,
  TableWrapper,
}

export type { BaseTableProps, TableTrProps, TableWrapperProps }
