import React from 'react'
import styled from 'styled-components'

import Button from 'app/components/core/Button'
import Table, { Column } from 'app/components/core/Table'
import TableLayout from 'app/components/core/TableLayout/index'

export default {
  title: 'Table - Old',
  component: Table,
  parameters: {
    notes:
      `
      This is the core Table component, apparently it's imported into components to be further stylized.
      It consists of two components, a Table componenet alongside a Column component. It's all very confusing and I had
      a hard time understading how they work.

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
  { id: 'name', name: 'Name' },
  { id: 'framework', name: 'framework' },
  { id: 'programming_language', name: 'programming language' },
  { id: 'public_directory', name: 'Public Directory' },
  { id: 'actions', name: 'Actions' },
]

const Grid = styled.div`
  display:grid;
  grid-template-columns:1fr 1fr 1fr;
  grid-gap:1em;
`

const Buttons = (
  <Grid>
    <Button
      small
      borderOpacity={0.8}
      variant={'outlined'}
      color='error'
      background={'white'}
    >
      Delete
    </Button>
    <Button
      small
      borderOpacity={0.8}
      background={'white'}
      variant={'outlined'}
      color='primary'
    >
      Details
    </Button>
    <Button
      small
      borderOpacity={0.8}
    >
      Deploy
    </Button>
  </Grid>
)

const rows = [
  {
    name: 'value.com.br',
    framework: 'none',
    programming_language: 'nodejs',
    public_directory: '/public',
    actions: Buttons
  },
  {
    name: 'domain.com.br',
    framework: 'none',
    programming_language: 'golang',
    public_directory: '/public',
    actions: Buttons
  },
  {
    name: 'address.org',
    framework: 'none',
    programming_language: 'ruby',
    public_directory: '/public',
    actions: Buttons
  },
  {
    name: 'reference.gov.uk',
    framework: 'none',
    programming_language: 'python',
    public_directory: '/public',
    actions: Buttons
  },
]

export const Common = () => (
  <TableLayout>
    <Table columns={columns} data={rows}>
      {
        columns.map((colum) => (
          <Column size={2} columnId={colum.id}>
            {value => value}
          </Column>
        ))
      }
    </Table>
  </TableLayout>
)
