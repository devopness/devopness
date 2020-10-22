import React from 'react'

import { storiesOf } from "@storybook/react";
import { withKnobs } from '@storybook/addon-knobs'

import ListTable from '../../app/components/core/ListTable'
import FirstCell from '../../app/components/core/ListTable/FirstCell'

import Container from '../Forms/Container'
import CopyToClipboard from '.'

export const Default = () => (
  <Container>
    <CopyToClipboard index='item1' >
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
      when an unknown printer took a galley of type and scrambled it to make a type
      specimen book.
    </CopyToClipboard>
    <br />
    <CopyToClipboard index='item2' >
      It has survived not only five centuries, but also the leap into
      electronic typesetting, remaining essentially unchanged. It was popularised in the
      1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more
      recently with desktop publishing software like Aldus PageMaker including versions of
      Lorem Ipsum.
    </CopyToClipboard>
  </Container >
)

export const CopyToClipboardTableCell = () => {
  const rows = [
    { name: { value: 'value.com.br', icon: 'aws' }, framework: 'none', lang: 'nodejs', directory: '/public' },
    { name: { value: 'domain.com.br', icon: 'digitalOcean' }, framework: 'none', lang: 'golang', directory: '/public' },
    { name: { value: 'address.org', icon: 'aws' }, framework: 'none', lang: 'ruby', directory: '/public' },
    {
      name: { value: 'reference.gov.uk', icon: 'digitalOcean' },
      framework: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      lang: 'python',
      directory: '/public'
    },
  ]

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (row: any) => {
        return <CopyToClipboard index={`name${row.row.id}`} >
          <FirstCell
            icon={row.value.icon}
            value={row.value.value}
            color={'#786efd'}
          />
        </CopyToClipboard>
      }
    },
    {
      accessor: 'framework',
      Header: 'Framework',
      Cell: (row: any) => {
        return <CopyToClipboard index={`framework${row.row.id}`} >{row.value}</CopyToClipboard>
      }
    },
    { accessor: 'lang', Header: 'Language' },
    { accessor: 'directory', Header: 'Public Directory' },
  ]

  return (
    <ListTable
      columns={columns}
      data={rows}
      buttons
      color={'#786efd'}
      hoverColor={'#f8f9ff'}
    />
  )
}

storiesOf("Forms/CopyToClipboard", module)
  .addDecorator(withKnobs)
  .add("Default", () => <Default />)
  .add("CopyToClipboardTableCell", () => <CopyToClipboardTableCell />)
