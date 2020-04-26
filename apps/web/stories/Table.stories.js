import React, { useState, useCallback } from 'react'

import Table, { Column } from 'app/components/core/Table'

export default {
  title: 'Table',
  component: Table,
  parameters: {
    notes:
      `
      This is the core Table component, apparently it's imported into components to be further stylized.
      It consists of two components, a Table componenet alongside a Column component. It's all very confusing and I had
      a hard time understading how they work. The Table component uses a common html table as it's basis instead of dynamic div elements.

      The Column component receives a "size" property to define the row size of the column by taking the given property, multiplying it by 100
      and dividing it by the fixed amount of possible columns (12) to find a specific percentage size. Its children will either receive a function
      that will map all the results for said column or a single common input such as a text, html element or a component.

      The property "columns" refers to the headers or columns the table will have with a preset maximum of 12, the property "data" only seems
      to affect the number of rows the Table will have. I wasn't able to make the property "highLightColor" work.

      This table seem overly complex and under effective from a perspective that only the person who made could fully use or understand it.
      There are more pragmatic and organized approaches when making dynamic table components.
      `,
  },
}

const columns = [
  { id: '1', name: 'Column 1' },
  { id: '2', name: 'Column 2' },
  { id: '3', name: 'Column 3' },
  { id: '4', name: 'Action' },
]

export const Common = () => {
  const [data, setData] = useState([1, 2, 3])

  const newRow = useCallback(() => {
    const temp = [...data]
    temp.push(1)
    setData(temp)
    console.log(data)
  }, [data])

  return (
    <Table
      columns={columns}
      data={data}
    >
      <Column>
        Column One
      </Column>
      <Column>
        Column Two
      </Column>
      <Column>
        Column Three
      </Column>
      <Column onClick={newRow}>
        Add Row
      </Column>
    </Table>
  )
}
