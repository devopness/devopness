import React, {
  Fragment,
  useEffect,
  useRef,
  useState,
  ReactElement,
} from 'react'
import {
  useTable,
  useExpanded,
  TableInstance,
  TableOptions,
  Cell,
  TableRowProps
} from 'react-table'

import EmptyTable from './EmptyTable'
import LinesLoading from './LinesLoading'
import { LoadingIcon, LoadingWrapper } from './LinesLoading/styled'

import {
  TableWrapper,
  BaseTable,
  TableTr,
  TableCellWrapper,
  TableCellValue
} from './styled'

function Table<T extends object = {}>(props: TableOptions<T>): ReactElement {
  const [dataTable, setDataTable] = useState<T[]>([])

  const skipPageResetRef = useRef<boolean | null>(null)

  const tableInstance: TableInstance<T> = useTable<T>({
    columns: props.columns,
    data: dataTable,
    autoResetPage: !skipPageResetRef.current,
    autoResetExpanded: !skipPageResetRef.current,
    autoResetGroupBy: !skipPageResetRef.current,
    autoResetSelectedRows: !skipPageResetRef.current,
    autoResetSortBy: !skipPageResetRef.current,
    autoResetFilters: !skipPageResetRef.current,
    autoResetRowState: !skipPageResetRef.current,
  }, useExpanded)

  useEffect(() => {
    // When data gets updated with this function, set a flag
    // to disable all of the auto resetting
    skipPageResetRef.current = true
    if (Array.isArray(props.data)) {
      setDataTable(props.data)
    }
  }, [props.data])

  useEffect(() => {
    // After the table has updated, always remove the flag
    skipPageResetRef.current = false
  }, [])

  const getColumnHeader = (columnHeader: React.ReactNode, isLastColumn: boolean) => {
    if (props.loading && !props.buttonLoadingEffect && isLastColumn) {
      return <LoadingWrapper alingEnd><LoadingIcon /></LoadingWrapper>
    } else {
      return columnHeader
    }
  }

  return (
    <TableWrapper smallContainer >
      <BaseTable
        empty={dataTable.length === 0}
        smallContainer={props.smallContainer}
        disabledTable={props?.disabledTable}
        {...tableInstance.getTableProps()}
      >
        <thead>
          {tableInstance.headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {
                headerGroup.headers.map((columnHeader, indexHeader) => {
                  const isLastColumn = ((indexHeader + 1) === tableInstance.visibleColumns.length)
                  const cellRender = columnHeader.render('Header')
                  return (
                    <th className='translate' {...columnHeader.getHeaderProps()}>
                      {getColumnHeader(cellRender, isLastColumn)}
                    </th>
                  )
                })
              }
            </tr>
          ))}
        </thead>

        <tbody {...tableInstance.getTableBodyProps()}>
          {
            props.loading
              ? (
                <LinesLoading
                  smallContainer={props.smallContainer}
                  numberOfColumns={tableInstance.visibleColumns.length}
                  buttonLoadingEffect={props.buttonLoadingEffect}
                />
              )
              : tableInstance.rows.map((row) => {
                tableInstance.prepareRow(row)
                const rowProps: TableRowProps = row.getRowProps()

                return (
                  <Fragment key={`fragment-${rowProps.key}`}>
                    <TableTr
                      hoverColor={props.hoverColor}
                      fixedLineEnabled={row.original?.fixedLine?.activated}
                      lineBackgroundColor={row.original?.fixedLine?.lineBackgroundColor}
                      lineHoverColor={row.original?.fixedLine?.lineHoverColor}
                      disabledRow={row.original?.disabled || props.disabledTable}
                      numberOfColumns={tableInstance.visibleColumns.length}
                      {...rowProps}
                    >
                      {
                        row.cells.map((cell: Cell<T, any>) => (
                          <td className='translate normal-td' {...cell.getCellProps()}>
                            <TableCellWrapper className='cell-wrapper'>
                              <TableCellValue>
                                {cell.render('Cell')}
                              </TableCellValue>
                            </TableCellWrapper>
                          </td>
                        ))
                      }
                    </TableTr>
                    {
                      (
                        row.subRows?.length === 0 && row.isExpanded &&
                        props.renderRowSubComponent
                      ) &&
                      <TableTr
                        key={`expanded-tr-${row.index}`}
                        className='expanded-tr'
                      >
                        <td
                          key={`expanded-td-${row.index}`}
                          colSpan={tableInstance.visibleColumns.length}
                          className='expanded-td'
                        >
                          {props.renderRowSubComponent(row)}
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
        (!props.loading && dataTable.length === 0) && (
          <EmptyTable
            emptyImage={props.skeletonImage}
            smallContainer={props.smallContainer}
            emptyTableMessage={props.emptyTableMessage}
          />
        )
      }
    </TableWrapper>
  )
}

export default Table
