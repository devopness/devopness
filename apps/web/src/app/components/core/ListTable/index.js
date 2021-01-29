import React, {
  Fragment,
  useEffect,
  useRef,
  useState,
  useCallback
} from 'react'
import { useTable, useExpanded } from 'react-table'
import PropTypes from 'prop-types'

import EmptyTable from './EmptyTable'

import {
  TableWrapper,
  BaseTable,
  TableTr,
  CellWrapper,
  CellValue,
  ButtonWrapper,
  LoadingWrapper,
  LoadingIcon,
  LoadingButton,
  LoadingBar,
} from './styled'

const loadingEffectComponents = {
  loadingIcon: <LoadingIcon />,
  loadingButtons: <ButtonWrapper>
    <LoadingButton style={{ marginRight: 15 }} />
    <LoadingButton />
  </ButtonWrapper>,
  loadingBar: <LoadingBar />
}

const collumnLoadingEffect = (columnOrder, numberOfColumns, skeletonButtonEffect) => {
  const { loadingButtons, loadingIcon, loadingBar } = loadingEffectComponents

  if (columnOrder === numberOfColumns) {
    return <LoadingWrapper end={1}>
      {skeletonButtonEffect ? loadingButtons : loadingIcon}
    </LoadingWrapper>
  }
  return <LoadingWrapper end={0}>
    {(columnOrder === 1) && loadingIcon}
    {loadingBar}
  </LoadingWrapper>
}

const LinesLoading = ({ smallContainer = false, numberOfColumns = 0, skeletonButtonEffect = false }) => {
  const rows = smallContainer ? createIntegerList(3) : createIntegerList(5)
  const columns = createIntegerList(numberOfColumns)

  return rows.map((rowNumber) => (
    <TableTr key={`row${rowNumber}`} loading={1}>
      {
        columns.map((columnNumber) => (
          <td key={`column${columnNumber}`} className='normal-td'>
            {collumnLoadingEffect((columnNumber + 1), numberOfColumns, skeletonButtonEffect)}
          </td>
        ))
      }
    </TableTr>
  ))
}

const validateCellValue = (cellObject) => {
  const cellValue = cellObject.props.value
  return (cellValue === '' || cellValue === null) ? '—' : cellObject
}

const createIntegerList = (size) => (Array.from(Array(size), (_, index) => index))

const ListTable = ({
  columns,
  data,
  color,
  hoverColor,
  buttons,
  loading,
  smallContainer,
  emptyTableMessage,
  skeletonImage,
  disabledTable,
  renderRowSubComponent,
}) => {
  const [dataTable, setDataTable] = useState([])
  const skipPageResetRef = useRef()

  const isTableEmpty = dataTable.length === 0

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    visibleColumns,
  } = useTable({
    autoResetPage: !skipPageResetRef.current,
    autoResetExpanded: !skipPageResetRef.current,
    autoResetGroupBy: !skipPageResetRef.current,
    autoResetSelectedRows: !skipPageResetRef.current,
    autoResetSortBy: !skipPageResetRef.current,
    autoResetFilters: !skipPageResetRef.current,
    autoResetRowState: !skipPageResetRef.current,
    columns,
    data: dataTable
  }, useExpanded)

  const headerLoadingEffect = useCallback((column, isLastColumn) => {
    if (loading && !buttons && isLastColumn) {
      return <LoadingWrapper end={1}><LoadingIcon /></LoadingWrapper>
    }
    return column
  }, [loading, buttons])

  useEffect(() => {
    // When data gets updated with this function, set a flag
    // to disable all of the auto resetting
    skipPageResetRef.current = true
    setDataTable(data)
  }, [data])

  useEffect(() => {
    // After the table is created, always remove the flag
    skipPageResetRef.current = false
  }, [])

  return (
    <TableWrapper smallContainer >
      <BaseTable
        empty={isTableEmpty}
        smallContainer={smallContainer}
        {...getTableProps()}
      >
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((columnHeader, indexHeader) => (
                <th
                  key={`header-th-${indexHeader}`}
                  className='translate'
                  {...columnHeader.getHeaderProps()}
                >
                  {
                    headerLoadingEffect(
                      columnHeader.render('Header'),
                      ((indexHeader + 1) === visibleColumns.length)
                    )
                  }
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody {...getTableBodyProps()}>
          {
            loading
              ? (
                <LinesLoading
                  smallContainer={smallContainer}
                  numberOfColumns={visibleColumns.length}
                  skeletonButtonEffect={buttons}
                />
              )
              : rows.map((row) => {
                prepareRow(row)
                const rowProps = row.getRowProps()

                return (
                  <Fragment key={`fragment-${rowProps.key}`}>
                    <TableTr
                      hoverColor={hoverColor}
                      fixedLineEnabled={row.original?.fixedLine?.activated}
                      lineBackgroundColor={row.original?.fixedLine?.lineBackgroundColor}
                      lineHoverColor={row.original?.fixedLine?.lineHoverColor}
                      disabledRow={row.original?.disabled || disabledTable}
                      numberOfColumns={visibleColumns.length}
                      {...rowProps}
                    >
                      {
                        row.cells.map((cell, indexTd) => (
                          <td className='translate normal-td' {...cell.getCellProps()}>
                            <CellWrapper className='cell-wrapper'>
                              <CellValue key={`cell-value-${indexTd}`} >
                                {validateCellValue(cell.render('Cell'))}
                              </CellValue>
                            </CellWrapper>
                          </td>
                        ))
                      }
                    </TableTr>
                    {
                      (
                        row.subRows?.length === 0 && row.isExpanded &&
                        renderRowSubComponent
                      ) &&
                      <TableTr
                        key={`expanded-tr-${row.index}`}
                        className='expanded-tr'
                      >
                        <td
                          key={`expanded-td-${row.index}`}
                          colSpan={visibleColumns.length}
                          className='expanded-td'
                        >
                          {renderRowSubComponent({ row })}
                        </td>
                      </TableTr>
                    }
                  </Fragment>
                )
              })
          }
        </tbody>
      </BaseTable>
      {
        (!loading && isTableEmpty) && (
          <EmptyTable
            color={color}
            emptyImage={skeletonImage}
            smallContainer={smallContainer}
            emptyTableMessage={emptyTableMessage}
          />
        )
      }
    </TableWrapper>
  )
}

ListTable.defaultProps = {
  columns: [],
  data: [],
  color: '',
  hoverColor: '',
  buttons: false,
  loading: false,
  smallContainer: false,
  emptyTableMessage: '',
}

ListTable.propTypes = {
  columns: PropTypes.array,
  data: PropTypes.array,
  color: PropTypes.string,
  hoverColor: PropTypes.string,
  buttons: PropTypes.bool,
  loading: PropTypes.bool,
  smallContainer: PropTypes.bool,
  emptyTableMessage: PropTypes.string,
  skeletonImage: PropTypes.node,
  disabledTable: PropTypes.bool,
  renderRowSubComponent: PropTypes.any,
}

export default ListTable
