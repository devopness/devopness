import React from 'react'

import type { RenderResult } from '@testing-library/react'
import { fireEvent, render, within } from '@testing-library/react'

import TableRowDragDrop from './TableRowDragDrop'
import {
  mockedTableColumns,
  mockedTableData,
} from './TableRowDragDrop.sample-data.ts'

type onDrop = (param: { fromIndex: number; toIndex: number }) => string

interface TableProps {
  onDrop: onDrop
  columns: any
  data: any[]
  onDrag(data: boolean): void
}

const renderTestsList = (
  TableProps: Partial<TableProps>
): RenderResult & { props: TableProps } => {
  const onDropFn = jest.fn()
  const onDragFn = jest.fn()

  const tableDefaultProps: TableProps = {
    onDrop: onDropFn,
    columns: mockedTableColumns,
    data: mockedTableData,
    onDrag: onDragFn,
  }

  const renderTableProps: any = Object.assign<TableProps, Partial<TableProps>>(
    tableDefaultProps,
    TableProps
  )
  return {
    ...render(
      <TableRowDragDrop
        columns={renderTableProps.columns}
        data={renderTableProps.data}
        onDrop={renderTableProps.onDrop}
        onDrag={renderTableProps.onDrag}
      />
    ),
    props: renderTableProps,
  }
}

function dragAndDrop(source: Element, destination: Element) {
  fireEvent.dragStart(source)
  fireEvent.dragEnter(destination)
  fireEvent.drop(destination)
  fireEvent.dragLeave(destination)
  fireEvent.dragEnd(source)
}

describe('drag and drop table', () => {
  it('Drag the first row and drop it in the second row', () => {
    const component = renderTestsList({})
    const draggableNodesCollection = component.getAllByLabelText('drag row')
    const rowsNodesCollection = component.container.getElementsByTagName('tr')
    dragAndDrop(draggableNodesCollection[0], rowsNodesCollection[2])

    expect(component.props.onDrop).toHaveBeenNthCalledWith(
      1,
      {
        fromIndex: 0,
        toIndex: 1,
      },
      expect.anything()
    )
  })
  it('Drag the last row and drop it in the first row', () => {
    const component = renderTestsList({})
    const draggableNodesCollection = component.getAllByLabelText('drag row')
    const rowsNodesCollection = component.container.getElementsByTagName('tr')
    const lastDraggableNode =
      draggableNodesCollection[draggableNodesCollection.length - 1]
    dragAndDrop(lastDraggableNode, rowsNodesCollection[1])

    expect(component.props.onDrop).toHaveBeenNthCalledWith(
      1,
      {
        fromIndex: draggableNodesCollection.length - 1,
        toIndex: 0,
      },
      expect.anything()
    )
  })
  it('Should assert all the header cells', () => {
    const component = renderTestsList({})

    const tableHeader = component.container.getElementsByTagName('thead')[0]
    const headersContent = mockedTableColumns.map(({ Header }) => Header)

    headersContent.map((cellText) =>
      expect(within(tableHeader).getByText(cellText as string))
    )
  })
})
