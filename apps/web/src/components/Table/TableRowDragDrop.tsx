import type { ReactElement } from 'react'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { DndProvider, useDrag, useDrop } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import type {
  Cell,
  ColumnInstance,
  Row,
  TableOptions,
  TableRowProps,
} from 'react-table'
import { useTable } from 'react-table'
import iconLoader from 'src/helpers/iconLoader'
import { moveArrayItem } from 'src/helpers/moveArrayItem'
import { getColor } from 'src/helpers/theme'
import int from 'src/utils/int'

import { BaseTable, TableTr, TableWrapper } from './styled'

export interface MovingDataParams {
  fromIndex: number
  toIndex: number
}

function TableRowDragDrop<T extends object = {}>({
  columns,
  data,
  onDrop,
  onDrag,
}: TableOptions<T>): ReactElement {
  const [
    sortedData,
    setSortedData,
  ] = useState<T[]>([])

  useEffect(() => {
    if (Array.isArray(data)) {
      setSortedData(data)
    }
  }, [
    data,
  ])

  const [
    moving,
    setMoving,
  ] = useState<MovingDataParams | null>(null)
  const getRowId = useCallback((row: any) => row.id, [])

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    visibleColumns,
  } = useTable({
    data: sortedData,
    columns,
    getRowId,
  })
  const moveRow = (dragIndex: number, hoverIndex: number) => {
    setMoving((moving) => ({
      fromIndex: moving?.fromIndex ?? dragIndex,
      toIndex: hoverIndex,
    }))
    setSortedData((sortedData) =>
      moveArrayItem<T>(sortedData, dragIndex, hoverIndex)
    )
  }
  return (
    <DndProvider backend={HTML5Backend}>
      <TableWrapper $smallContainer={true}>
        <BaseTable {...getTableProps()}>
          <thead>
            {headerGroups.map((headerGroup) => {
              const { key: headerGroupKey, ...headerGroupProps } =
                headerGroup.getHeaderGroupProps()
              return (
                <tr
                  key={headerGroupKey}
                  {...headerGroupProps}
                >
                  <th />
                  {headerGroup.headers.map((column) => {
                    const { key: columnKey, ...columnProps } =
                      column.getHeaderProps()
                    return (
                      <th
                        key={columnKey}
                        {...columnProps}
                      >
                        {column.render('Header')}
                      </th>
                    )
                  })}
                </tr>
              )
            })}
          </thead>
          <tbody {...getTableBodyProps()}>
            {rows.map((row, index) => {
              prepareRow(row)
              const { key: rowKey, ...rowProps } = row.getRowProps()
              return (
                <TableRow<T>
                  key={rowKey}
                  visibleColumns={visibleColumns}
                  index={index}
                  row={row}
                  onDrag={onDrag}
                  onDrop={() => {
                    if (!moving) return
                    onDrop(moving, sortedData)
                    setMoving(null)
                  }}
                  moveRow={moveRow}
                  {...rowProps}
                />
              )
            })}
          </tbody>
        </BaseTable>
      </TableWrapper>
    </DndProvider>
  )
}

const DND_ITEM_TYPE = 'row'

interface TableRowParams<T extends {}> {
  row: Row<T>
  index: number
  visibleColumns: ColumnInstance<T>[]
  moveRow(dragIndex: number, hoverIndex: number): void
  onDrop(): void
  onDrag(isDragging: boolean): void
}

function TableRow<T extends {}>({
  row,
  index,
  moveRow,
  onDrop,
  onDrag,
  visibleColumns,
}: TableRowParams<T>) {
  const dropRef = useRef<HTMLTableRowElement>(null)
  const dragRef = useRef<HTMLTableCellElement>(null)
  const [
    _,
    drop,
  ] = useDrop({
    accept: DND_ITEM_TYPE,
    hover(item: any, monitor) {
      if (!dropRef.current) {
        return
      }
      const dragIndex = item.index
      const hoverIndex = index
      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return
      }
      // Determine rectangle on screen
      const hoverBoundingRect = dropRef.current?.getBoundingClientRect()
      // Get vertical middle
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2
      // Determine mouse position
      const clientOffset = monitor.getClientOffset()
      // Get pixels to the top
      const hoverClientY =
        int(clientOffset?.y) &&
        (clientOffset?.y as number) - hoverBoundingRect.top
      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%
      // Dragging downwards
      const isdraggingUp = dragIndex > hoverIndex

      if (hoverClientY) {
        if (!isdraggingUp && hoverClientY > hoverMiddleY) {
          return
        }
        // Dragging upwards
        if (isdraggingUp && hoverClientY > hoverMiddleY) {
          return
        }
      }
      // Time to actually perform the action
      moveRow(dragIndex, hoverIndex)

      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      item.index = hoverIndex
    },
  })
  const [
    { isDragging },
    drag,
    preview,
  ] = useDrag({
    type: DND_ITEM_TYPE,
    item: {
      type: DND_ITEM_TYPE,
      index,
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: onDrop,
  })

  useEffect(() => {
    onDrag(isDragging)
  }, [
    isDragging,
    onDrag,
  ])

  const opacity = isDragging ? 0 : 1
  preview(drop(dropRef))
  drag(dragRef)
  const { key: rowPropsKey, ...rowPropsRest } = row.getRowProps()
  const blockDrag = row.original?.blockDrag
  return (
    <Fragment key={`fragment-${rowPropsKey}`}>
      <TableTr
        ref={dropRef}
        style={{
          opacity,
        }}
        $lineBackgroundColor={row.original?.fixedLine?.lineBackgroundColor}
        $lineHoverColor={row.original?.fixedLine?.lineHoverColor}
        $fixedLineEnabled={row.original?.fixedLine?.activated}
        $disabledRow={row.original?.disabled || false}
        $numberOfColumns={visibleColumns.length}
        {...rowPropsRest}
      >
        <td
          title={blockDrag?.message || ''}
          className={blockDrag ? 'drag-cell-block' : `drag-cell`}
          ref={blockDrag ? undefined : dragRef}
        >
          {iconLoader(
            'dragHandle',
            18,
            getColor(blockDrag ? 'slate.300' : 'gray.615'),
            1,
            'drag row'
          )}
        </td>
        {row.cells.map((cell: Cell<T, any>) => {
          const { key: cellKey, ...cellProps } = cell.getCellProps()
          return (
            <td
              key={cellKey}
              {...cellProps}
            >
              {cell.render('Cell')}
            </td>
          )
        })}
      </TableTr>
    </Fragment>
  )
}

export default TableRowDragDrop
