import React from 'react'
import styled from 'styled-components'

import Table from 'app/components/core/newTable'
import Button from 'app/components/core/newButton'

export default {
  title: 'New Table',
  component: Table,
  parameters: {
    notes:
      `
      This table was made using 'react-table', a very popular library with some of it's main selling points, among others, being:

      *Extremely lightweight

      *Easily costumizable

      *High adoption

      *Has all table handling features out of the box (Sorting, Filtering, Pagination, etc...)

      This table is in it's most basic state and can easily be further costumized in regards to both features and design.
      `,
  },
}

const Grid = styled.div`
  >Button {
    margin-right: 10px;
  }
`

const buttons = (
  <Grid>
    <Button small type='outlined' color='error'>delete</Button>
    <Button small type='outlined'>details</Button>
    <Button small>deploy</Button>
  </Grid>
)

const headers = [
  { accessor: 'name', Header: 'Name' },
  { accessor: 'framework', Header: 'FrameWork' },
  { accessor: 'lang', Header: 'Language' },
  { accessor: 'directory', Header: 'Public Directory' },
  { accessor: 'actions', Header: 'Actions' },
]

const rows = [
  { name: 'value.com.br', framework: 'none', lang: 'nodejs', directory: '/public', actions: buttons },
  { name: 'domain.com.br', framework: 'none', lang: 'golang', directory: '/public', actions: buttons },
  { name: 'address.org', framework: 'none', lang: 'ruby', directory: '/public', actions: buttons },
  { name: 'reference.gov.uk', framework: 'none', lang: 'python', directory: '/public', actions: buttons },
]

export const Default = () => (
  <Table headers={headers} data={rows} />
)
