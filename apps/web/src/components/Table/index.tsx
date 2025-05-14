import type { ReactElement } from 'react'
import React, { Fragment, useEffect, useRef, useState } from 'react'
import type {
  TableInstance,
  TableOptions,
  Cell,
  TableRowProps,
  HeaderGroup,
  Row,
} from 'react-table'
import { useTable, useExpanded } from 'react-table'

import type { BaseTableProps } from './styled'
import {
  TableWrapper,
  BaseTable,
  TableTr,
  TableIndentation,
  TableCellWrapper,
  TableCellValue,
  ScrollContainer
} from './styled'

type TableProps<T extends object = {}> = TableOptions<T> &
  Pick<BaseTableProps, 'headerColor' | 'alignEndLastColumn'>
function Table<T extends object = {}>(props: TableProps<T>): ReactElement {
  const [
    dataTable,
    setDataTable,
  ] = useState<T[]>([])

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
  }, [
    props.data,
  ])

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
  const isIndented = props.layout === 'indented'

  useEffect(() => {
    tableInstance.toggleAllRowsExpanded(false)
  }, [
    tableInstance?.data[0]?.tableId,
  ])

  return (
    <TableWrapper
      padding={props.padding}
      smallContainer
    >
      <ScrollContainer>
        <BaseTable
          smallContainer={props.smallContainer}
          disabledTable={props?.disabledTable}
          thMaxWidth={props?.headerMaxWidth}
          headerColor={props?.headerColor}
          alignEndLastColumn={props?.alignEndLastColumn ?? true}
          {...tableInstance.getTableProps()}
        >
          <thead>
            {tableInstance.headerGroups.map((headerGroup: HeaderGroup<T>) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((headerGroup: HeaderGroup<T>, i) => (
                  <th
                    className="translate"
                    {...headerGroup.getHeaderProps()}
                    {...(isIndented && i === 0 ? { colSpan: 2 } : {})}
                  >
                    <TableCellWrapper alignColumn={headerGroup.alignColumn}>
                      {headerGroup.render('Header')}
                    </TableCellWrapper>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody {...tableInstance.getTableBodyProps()}>
            {tableInstance.rows.map((row: Row<T>) => {
              tableInstance.prepareRow(row)
              const rowProps: TableRowProps = row.getRowProps()
              const isIndentedSubrow =
                isIndented &&
                row.original.rowType?.toLocaleLowerCase() === 'subrow'
              return (
                <Fragment key={`fragment-${rowProps.key}`}>
                  <TableTr
                    lineBackgroundColor={
                      row.original?.fixedLine?.lineBackgroundColor
                    }
                    lineHoverColor={row.original?.fixedLine?.lineHoverColor}
                    hoverColor={props.hoverColor}
                    numberOfColumns={tableInstance.visibleColumns.length}
                    fixedLineEnabled={row.original?.fixedLine?.activated}
                    tdMaxWidth={props?.cellMaxWidth}
                    disabledRow={row.original?.disabled || props.disabledTable}
                    className={isIndentedSubrow ? 'indented' : ''}
                    alignEndLastColumn={props?.alignEndLastColumn ?? true}
                    {...rowProps}
                  >
                    {isIndentedSubrow ? <TableIndentation /> : null}
                    {row.cells.map((cell: Cell<T, any>, i) => (
                      <td
                        className="translate normal-td"
                        {...cell.getCellProps()}
                        {...(isIndented &&
                        row.original.rowType === 'row' &&
                        i === 0
                          ? { colSpan: 2 }
                          : {})}
                      >
                        <TableCellWrapper
                          alignColumn={cell.column.alignColumn}
                          className="cell-wrapper"
                        >
                          <TableCellValue
                            overflowVisible={props.cellOverflowVisible}
                            width={props.cellWidth}
                          >
                            {cell.render('Cell')}
                          </TableCellValue>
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
                        {isIndented ? <TableIndentation /> : null}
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
            })}
          </tbody>
        </BaseTable>
      </ScrollContainer>
    </TableWrapper>
  )
}

export default React.memo(Table) as typeof Table
