import React, { useState } from 'react'
import styled from 'styled-components'
import { withKnobs, text } from '@storybook/addon-knobs'

import ListTable from 'app/components/core/ListTable'
import Button from 'app/components/core/newButton'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import { CheckboxRow, CheckboxFather } from 'app/components/core/MaterialCheckbox/tableCheckbox'

export default {
  title: 'List Table',
  component: ListTable,
  decorators: [withKnobs]
}

const Grid = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`

const FrameworkCell = styled.div`
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const buttons = (
  <Grid>
    <Button small type='outlined'>details</Button>
    <Button small>deploy</Button>
  </Grid>
)

const columns = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
  },
  { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{ row.value }</FrameworkCell> },
  { accessor: 'lang', Header: 'Language' },
  { accessor: 'directory', Header: 'Public Directory' },
  { accessor: 'actions', Header: '', Cell: buttons },
]

const rows = [
  { name: { value: 'value.com.br', icon: 'aws' }, framework: 'none', lang: 'nodejs', directory: '/public' },
  { name: { value: 'domain.com.br', icon: 'digitalOcean' }, framework: 'none', lang: 'golang', directory: '/public' },
  { name: { value: 'address.org', icon: 'aws' }, framework: 'none', lang: 'ruby', directory: '/public' },
  {
    name:
    { value: 'reference.gov.uk', icon: 'digitalOcean' },
    framework: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    lang: 'python',
    directory: '/public'
  },
]

export const Default = () => (
  <ListTable
    columns={columns}
    data={rows}
    buttons
    color={text('Color', '#786efd')}
    hoverColor={text('Hover Color', '#f8f9ff')}
  />
)

export const Loading = () => (
  <ListTable
    loading
    columns={columns}
    data={rows}
    buttons
    color={text('Color', '#786efd')}
    hoverColor={text('Hover Color', '#f8f9ff')}
  />
)

export const EmptyResults = () => (
  <ListTable
    columns={columns}
    data={[]}
    buttons
    color={text('Color', '#786efd')}
    hoverColor={text('Hover Color', '#f8f9ff')}
  />
)

export const CheckboxTable = () => {
  const [checkedRows, setCheckedRows] = useState([])

  const checkboxColumns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{ row.value }</FrameworkCell> },
    { accessor: 'lang', Header: 'Language' },
    { accessor: 'directory', Header: 'Public Directory' },
    {
      accessor: 'actions',
      Header: data => <CheckboxFather data={data} selected={checkedRows} setSelected={setCheckedRows} />,
      Cell: data => <CheckboxRow data={data} selected={checkedRows} setSelected={setCheckedRows} />
    },
  ]

  return (
    <ListTable
      columns={checkboxColumns}
      data={rows}
      color={text('Color', '#786efd')}
      hoverColor={text('Hover Color', '#f8f9ff')}
      selected={checkedRows}
    />
  )
}
