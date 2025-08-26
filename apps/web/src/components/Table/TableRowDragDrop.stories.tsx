import TableRowDragDrop from './TableRowDragDrop'
import {
  mockedTableColumns,
  mockedTableData,
} from './TableRowDragDrop.sample-data.ts'

export default {
  title: 'Table',
  component: TableRowDragDrop,
}

export const TableDraggableRow = {
  title: 'Drag and drop table',
  component: TableRowDragDrop,
  argTypes: {
    onDrop: {
      action: 'dropped: ',
      onDrag: 'drag: ',
    },
  },

  args: {
    data: mockedTableData.map((item, index) => ({
      ...item,
      blockDrag: !!(index % 2) && {
        message: `Row ${index + 1} is blocked!`,
      },
    })),
    columns: mockedTableColumns,
    onDrag: () => {},
  },
}
