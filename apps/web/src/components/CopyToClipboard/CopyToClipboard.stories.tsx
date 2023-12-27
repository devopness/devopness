import React from 'react'
import type { Column } from 'react-table'

import CopyToClipboard from '.'
import Table from '../../components/Table'
import CellWrapper from '../../components/Table/CellWrapper'
import Container from '../Forms/Container'
import { EMPTY_CONTENT } from 'src/constants/content'
import type { IconType } from 'src/helpers/iconLoader'

export default {
  title: 'CopyToClipboard',
  component: CopyToClipboard,
}
export function Default() {
  return (
    <Container>
      <CopyToClipboard index="item1">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </CopyToClipboard>
      <br />
      <CopyToClipboard index="item2">
        It has survived not only five centuries, but also the leap into
        electronic typesetting, remaining essentially unchanged. It was
        popularised in the 1960s with the release of Letraset sheets containing
        Lorem Ipsum passages, and more recently with desktop publishing software
        like Aldus PageMaker including versions of Lorem Ipsum.
      </CopyToClipboard>
    </Container>
  )
}

interface RowsCopyToClipboardTableCell {
  name: {
    value: string
    icon: IconType
  }
  framework: string
  lang: string
  directory: string
}

const rows: RowsCopyToClipboardTableCell[] = [
  {
    name: { value: 'value.com.br', icon: 'aws' },
    framework: 'none',
    lang: 'nodejs',
    directory: '/public',
  },
  {
    name: { value: 'domain.com.br', icon: 'digitalocean' },
    framework: 'none',
    lang: 'golang',
    directory: '/public',
  },
  {
    name: { value: 'address.org', icon: 'aws' },
    framework: 'none',
    lang: 'ruby',
    directory: '/public',
  },
  {
    name: { value: 'reference.gov.uk', icon: 'digitalocean' },
    framework:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    lang: 'python',
    directory: '/public',
  },
]

const columns: Column<RowsCopyToClipboardTableCell>[] = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: (data) => (
      <CopyToClipboard index={`name${data.row.id}`}>
        <CellWrapper
          icon={data.value.icon}
          value={data.value.value}
          iconBackgroundColor="#786efd"
        />
      </CopyToClipboard>
    ),
  },
  {
    accessor: 'framework',
    Header: 'Framework',
    Cell: (data) => (
      <CopyToClipboard index={`framework${data.row.id}`}>
        {data.value}
      </CopyToClipboard>
    ),
  },
  {
    accessor: 'lang',
    Header: 'Language',
    Cell: (data) => <>{data.value || EMPTY_CONTENT}</>,
  },
  {
    accessor: 'directory',
    Header: 'Public Directory',
    Cell: (data) => <>{data.value || EMPTY_CONTENT}</>,
  },
]

export function CopyToClipboardTableCell() {
  return (
    <Table
      columns={columns}
      data={rows}
      hoverColor={'#f8f9ff'}
      buttonLoadingEffect
    />
  )
}
