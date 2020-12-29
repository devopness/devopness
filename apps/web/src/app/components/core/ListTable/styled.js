import styled from 'styled-components'
import { getColor } from 'app/helpers/theme'

const stroke = getColor('stroke')

const TableWrapper = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: white;
  padding-top: 42px;
  padding-bottom: ${({ formsListTable }) => !formsListTable && '42px'};
`

const BaseTable = styled.table`
  width: 93%;
  border-spacing: 0;
  font-size: 13px;
  font-family: 'Roboto', sans-serif;
  position: relative;
  color: #2e364e;

  thead {
    &:after {
      position: absolute;
      border-bottom: 1px solid ${stroke};
      left: -3.7%;
      width: 107.4%;
      content: '';
    }
  }

  th {
    opacity: ${props => props.empty && 0.1};
    padding: ${({ formsListTable }) => formsListTable ? '0px 15px' : '10px 15px'};
    height: ${({ formsListTable }) => formsListTable ? '42px' : 'auto'};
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

  tr {
    opacity: ${props => props.disabled && 0.1};
    pointer-events: ${props => props.disabled && 'none'};

    td {
      padding: 0 15px;
      height: 42px;
      border-bottom: 1px solid ${stroke};
      max-width: ${props => (100 / props.columns)}vmax;

      &:first-child {
        padding-left: 0;
      }

      &:last-child {
        padding-right: 0;
      }
    }

    &:first-child {
      td {
        border-top: 1px solid ${stroke};
      }
    }

    &:hover {
      td {
        background-color: ${props => !props.loading && props.hoverColor};
        position: relative;

        &:first-child {
          &:before {
            visibility: visible;
            position: absolute;
            top: -1px;
            left: -26px;
            height: 100%;
            width: 25px;
            background-color: ${props => !props.loading && props.hoverColor};
            border-radius: 25px 0 0 25px;
            border-top: ${props => !props.loading && `1px solid ${stroke}`};
            border-left: ${props => !props.loading && `1px solid ${stroke}`};
            border-bottom: ${props => !props.loading && `1px solid ${stroke}`};
            content: " "
          }
        }

        &:last-child {
          &:before {
            visibility: visible;
            position: absolute;
            top: -1px;
            right: -26px;
            height: 100%;
            width: 25px;
            background-color: ${props => !props.loading && props.hoverColor};
            border-radius: 0 25px 25px 0;
            border-top: ${props => !props.loading && `1px solid ${stroke}`};
            border-right: ${props => !props.loading && `1px solid ${stroke}`};
            border-bottom: ${props => !props.loading && `1px solid ${stroke}`};
            content: " "
          }
        }
      }

      td.expanded-td {
        background-color: ${props => !props.loading && props.hoverColor};
        position: relative;

        &:before {
          visibility: visible;
          position: absolute;
          top: -1px;
          left: -26px;
          height: 100%;
          width: 25px;
          background-color: ${props => !props.loading && props.hoverColor};
          border-radius: 25px 0 0 25px;
          border-top: ${props => !props.loading && `1px solid ${stroke}`};
          border-left: ${props => !props.loading && `1px solid ${stroke}`};
          border-right: none;
          border-bottom: ${props => !props.loading && `1px solid ${stroke}`};
          content: " "
        }

        &:after {
          visibility: visible;
          position: absolute;
          top: -1px;
          right: -26px;
          height: 100%;
          width: 25px;
          background-color: ${props => !props.loading && props.hoverColor};
          border-radius: 0 25px 25px 0;
          border-left: none;
          border-top: ${props => !props.loading && `1px solid ${stroke}`};
          border-right: ${props => !props.loading && `1px solid ${stroke}`};
          border-bottom: ${props => !props.loading && `1px solid ${stroke}`};
          content: " "
        }
      }
    }
  }
`

const TableTr = styled.tr`
  background-color: ${props => props.selected && props.hoverColor};
  opacity: ${({ disabledRow }) => disabledRow ? '0.3' : 'none'};
  pointer-events: ${({ disabledRow }) => disabledRow ? 'none' : 'normal'};

  td {
    position: relative;

    &:first-child {
      &:before {
        visibility: ${props => props.selected ? 'visible' : 'hidden'};
        position: absolute;
        top: -1px;
        left: -26px;
        height: 100%;
        width: 25px;
        background-color: ${props => props.hoverColor && props.hoverColor};
        border-radius: 25px 0 0 25px;
        border-top: 1px solid ${stroke};
        border-left: 1px solid ${stroke};
        border-bottom: 1px solid ${stroke};
        content: '';
      }
    }

    &:last-child {
      &:before {
        visibility: ${props => props.selected ? 'visible' : 'hidden'};
        position: absolute;
        top: -1px;
        right: -26px;
        height: 100%;
        width: 25px;
        background-color: ${props => props.hoverColor && props.hoverColor};
        border-radius: 0 25px 25px 0;
        border-top: 1px solid ${stroke};
        border-right: 1px solid ${stroke};
        border-bottom: 1px solid ${stroke};
        content: '';
      }
    }
  }
`

const CellIcon = styled.div`
  min-width: 20px;
  min-height: 20px;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.color && props.color};
  color: white;
`

const CellWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${(props) => props.lastCell && 'flex-end'};
`

const CellValue = styled.div`
  padding-left: ${(props) => props.isFirst && '10px'};
  user-select: all;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const EmptyTableWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  padding-top: ${({ formsListTable }) => formsListTable ? 42 : 63}px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`

const EmptyTableImage = styled.img`
  width: ${({ formsListTable }) => formsListTable ? '72' : '170'}px;
  height: ${({ formsListTable }) => formsListTable ? '72' : '170'}px;
  margin-bottom: ${({ formsListTable }) => formsListTable ? '22' : '40'}px;
  object-fit: cover;
`

const EmptyTableLessImage = styled.div`
  width: ${({ formsListTable }) => formsListTable ? '72' : '170'}px;
  height: ${({ formsListTable }) => formsListTable ? '72' : '170'}px;
  margin-bottom: ${({ formsListTable }) => formsListTable ? '22' : '40'}px;
  background-color: ${props => props.color && props.color};
`

const EmptyTableText = styled.div`
  width: 330px;
  text-align: center;
`

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: ${(props) => props.end && 'flex-end'};
  align-items: center;
`

const LoadingIcon = styled.div`
  width: 20px;
  height: 20px;
  background-color: #DFE4FD;
  border-radius: 5px;
  margin-right: 10px;
`

const ButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
`

const LoadingButton = styled.div`
  width: 80px;
  height: 25px;
  background-color: #DFE4FD;
  border-radius: 25px;
`

const LoadingBar = styled.div`
  width: 60%;
  background-color: #DFE4FD;
  height: 12px;
  border-radius: 2px;
`

export {
  TableWrapper,
  BaseTable,
  TableTr,
  CellIcon,
  CellWrapper,
  CellValue,
  EmptyTableWrapper,
  EmptyTableImage,
  EmptyTableLessImage,
  EmptyTableText,
  LoadingWrapper,
  LoadingIcon,
  LoadingBar,
  ButtonWrapper,
  LoadingButton,
}
