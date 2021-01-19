import styled, { css } from 'styled-components'
import { getColor, getFont } from 'app/helpers/theme'

const pseudoBorderStyled = (hoverColor) => {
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

const skelleton = css`
  background-color: ${getColor('loadingSkeleton')};
  animation-name: color;
  animation-duration: 1.6s;
  animation-iteration-count: infinite;

  @keyframes color {
    0% {
      background-color: ${getColor('loadingSkeleton')};
    }
    50% {
      background-color: ${getColor('grayBackground')};
    }
    100% {
      background-color: ${getColor('loadingSkeleton')};
    }
  }
`

export const TableWrapper = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: white;
  padding-top: 42px;
  padding-bottom: ${(props) => !props.smallContainer && '42px'};
`

export const BaseTable = styled.table`
  position: relative;
  width: 93%;
  border-spacing: 0;
  font-size: 13px;
  font-family: ${getFont('robotoDefault')};
  color: ${getColor('secondary')};

  thead {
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
    padding: ${(props) => props.smallContainer ? '0px 15px' : '10px 15px'};
    height: ${(props) => props.smallContainer ? '42px' : 'auto'};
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

export const TableTr = styled.tr`
  background-color: ${(props) => props?.fixedLineEnabled && (props?.lineBackgroundColor || props?.hoverColor)}
  opacity: ${(props) => props.disabledRow && 0.3};
  pointer-events: ${(props) => props.disabledRow && 'none'};

  td {
    padding: 0 15px;
    height: 42px;
    border-bottom: 1px solid ${getColor('stroke')};
    max-width: ${(props) => props.numberOfColumns ? (100 / props.numberOfColumns) : 100}vmax;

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
    background-color: ${(props) => props.fixedLineEnabled && (props?.lineBackgroundColor || props.hoverColor)}

    &:first-child {
      &:before {
        ${(props) => props?.fixedLineEnabled && pseudoBorderStyled(props?.lineBackgroundColor || props.hoverColor)}
        left: -26px;
        border-radius: 25px 0 0 25px;
        border-left: 1px solid ${getColor('stroke')};
      }
    }

    &:last-child {
      &:before {
        ${(props) => props?.fixedLineEnabled && pseudoBorderStyled(props?.lineBackgroundColor || props.hoverColor)}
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
      background-color: ${(props) => !props?.loading && (props?.lineHoverColor || props.hoverColor)}

      &:first-child {
        &:before {
          ${(props) => !props?.loading && pseudoBorderStyled(props?.lineHoverColor || props.hoverColor)}
          left: -26px;
          border-radius: 25px 0 0 25px;
          border-left: 1px solid ${getColor('stroke')};
        }
      }
      &:last-child {
        &:before {
          ${(props) => !props?.loading && pseudoBorderStyled(props?.lineHoverColor || props.hoverColor)}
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

export const CellWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const CellValue = styled.div`
  padding-left: ${(props) => props.isFirst && '10px'};
  user-select: all;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`

export const LoadingWrapper = styled.div`
  display: flex;
  justify-content: ${(props) => props.end && 'flex-end'};
  align-items: center;
`

export const LoadingIcon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 5px;
  margin-right: 10px;
  ${skelleton}
`

export const LoadingButton = styled.div`
  width: 80px;
  height: 25px;
  border-radius: 25px;
  ${skelleton}
`

export const LoadingBar = styled.div`
  width: 60%;
  height: 12px;
  border-radius: 2px;
  ${skelleton}
`

export const CellIcon = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
  border-radius: 5px;
  color: white;
  background-color: ${(props) => props.color && props.color};
`

export const EmptyTableWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  padding-top: ${(props) => props.smallContainer ? 42 : 63}px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`

export const EmptyTableImage = styled.img`
  width: ${(props) => props.smallContainer ? '72' : '170'}px;
  height: ${(props) => props.smallContainer ? '72' : '170'}px;
  margin-bottom: ${(props) => props.smallContainer ? '22' : '40'}px;
  object-fit: cover;
`

export const EmptyTableLessImage = styled.div`
  width: ${(props) => props.smallContainer ? '72' : '170'}px;
  height: ${(props) => props.smallContainer ? '72' : '170'}px;
  margin-bottom: ${(props) => props.smallContainer ? '22' : '40'}px;
  background-color: ${props => props.color && props.color};
`

export const EmptyTableText = styled.div`
  width: 330px;
  text-align: center;
`
