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
  TableRowProps,
  HeaderGroup,
  Row,
} from 'react-table'

import EmptyTable from './EmptyTable'
import LinesLoading from './LinesLoading'
import { CheckboxLoading, LoadingWrapper } from './LinesLoading/styled'

import {
  TableWrapper,
  BaseTable,
  TableTr,
  TableCellWrapper,
  TableCellValue,
} from './styled'

function Table<T extends object = {}>(props: TableOptions<T>): ReactElement {
  const [dataTable, setDataTable] = useState<T[]>([])

  const skipPageRef = useRef<any>({
    autoReset: false,
  })

  useEffect(() => {
    if (Array.isArray(props.data)) {
      // When data gets updated with this function, set a flag
      // to disable all of the auto resetting
      skipPageRef.current.autoReset = true
      setDataTable(props.data)
    }
  }, [props.data])

  useEffect(() => {
    // After the table has updated, always remove the flag
    skipPageRef.current.autoReset = false
  }, [])

  const tableInstance: TableInstance<T> = useTable<T>(
    {
      ...props,
      data: dataTable,
      autoResetPage: !skipPageRef.current.autoReset,
      autoResetGroupBy: !skipPageRef.current.autoReset,
      autoResetSelectedRows: !skipPageRef.current.autoReset,
      autoResetSortBy: !skipPageRef.current.autoReset,
      autoResetFilters: !skipPageRef.current.autoReset,
      autoResetRowState: !skipPageRef.current.autoReset,
      autoResetExpanded: !skipPageRef.current.autoReset,
    },
    useExpanded
  )

  return (
    <TableWrapper smallContainer>
      <BaseTable
        empty={dataTable.length === 0}
        smallContainer={props.smallContainer}
        disabledTable={props?.disabledTable}
        {...tableInstance.getTableProps()}
      >
        <thead>
          {tableInstance.headerGroups.map((headerGroup: HeaderGroup<T>) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(
                (headerGroup: HeaderGroup<T>, index: number) => {
                  const { loading, buttonLoadingEffect } = props
                  const activeCheckboxLoading = loading && !buttonLoadingEffect
                  const numberOfColumns = tableInstance.columns.length
                  const isLastHeader = index + 1 === numberOfColumns

                  return (
                    <th className="translate" {...headerGroup.getHeaderProps()}>
                      {activeCheckboxLoading && isLastHeader ? (
                        <LoadingWrapper alignEnd>
                          <CheckboxLoading />
                        </LoadingWrapper>
                      ) : (
                        headerGroup.render('Header')
                      )}
                    </th>
                  )
                }
              )}
            </tr>
          ))}
        </thead>

        <tbody {...tableInstance.getTableBodyProps()}>
          {props.loading ? (
            <LinesLoading
              smallContainer={props.smallContainer}
              numberOfColumns={tableInstance.visibleColumns.length}
              buttonLoadingEffect={props.buttonLoadingEffect}
            />
          ) : (
            tableInstance.rows.map((row: Row<T>) => {
              tableInstance.prepareRow(row)
              const rowProps: TableRowProps = row.getRowProps()

              return (
                <Fragment key={`fragment-${rowProps.key}`}>
                  <TableTr
                    hoverColor={props.hoverColor}
                    fixedLineEnabled={row.original?.fixedLine?.activated}
                    lineBackgroundColor={
                      row.original?.fixedLine?.lineBackgroundColor
                    }
                    lineHoverColor={row.original?.fixedLine?.lineHoverColor}
                    disabledRow={row.original?.disabled || props.disabledTable}
                    numberOfColumns={tableInstance.visibleColumns.length}
                    {...rowProps}
                  >
                    {row.cells.map((cell: Cell<T, any>) => (
                      <td
                        className="translate normal-td"
                        {...cell.getCellProps()}
                      >
                        <TableCellWrapper className="cell-wrapper">
                          <TableCellValue>{cell.render('Cell')}</TableCellValue>
                        </TableCellWrapper>
                      </td>
                    ))}
                  </TableTr>
                  {row.subRows?.length === 0 &&
                    row.isExpanded &&
                    props.customSubRowInjection && (
                      <TableTr
                        key={`expanded-tr-${row.index}`}
                        className="expanded-tr"
                      >
                        <td
                          key={`expanded-td-${row.index}`}
                          colSpan={tableInstance.visibleColumns.length}
                          className="expanded-td"
                        >
                          {props.customSubRowInjection(row)}
                        </td>
                      </TableTr>
                    )}
                </Fragment>
              )
            })
          )}
        </tbody>
      </BaseTable>
      {!props.loading && dataTable.length === 0 && (
        <EmptyTable
          emptyImage={props.skeletonImage}
          smallContainer={props.smallContainer}
          emptyTableMessage={props.emptyTableMessage}
        />
      )}
    </TableWrapper>
  )
}

export default Table
