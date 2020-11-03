import React, { useMemo } from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, radios } from '@storybook/addon-knobs'
import { storiesOf } from '@storybook/react'

import ListTable from '../../app/components/core/ListTable'

import Dropdown, { Variation } from '.'

import { Grid, Wrapper } from './styled'

const options = [
  {
    label: 'Bitbucket',
    icon: 'bitbucket',
    onClick: action('clicked')
  },
  {
    label: 'GitLab',
    icon: 'gitlab',
    onClick: action('clicked')
  },
  {
    label: 'GitHub',
    icon: 'github',
    onClick: action('clicked')
  },
]

export const Default = () => {
  const typeOrientationDefault = 'left'
  const optionsOrientation: Record<string | number, number | "left" | "right" | "center"> = {
    'default': 0,
    'left': 'left',
    'right': 'right',
    'center': 'center'
  }
  const orientationDropdown = radios<number | "left" | "right" | "center">('Orientation', optionsOrientation, typeOrientationDefault)

  return (
    <Grid>
      <Wrapper>
        <Dropdown
          id='default-dropdown'
          items={options}
          variation={Variation.DefaultButton}
          label='ADD SOURCE PROVIDER'
          buttonProps={{ revertOrientation: true }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: orientationDropdown,
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: orientationDropdown,
          }}
        />
      </Wrapper>
    </Grid>
  )
}


export const DropdownInTable = () => {
  const rows = [
    { data_id: 1, name: 'value.com.br', framework: 'none', lang: 'nodejs', directory: '/public' },
    { data_id: 2, name: 'domain.com.br', framework: 'none', lang: 'golang', directory: '/public' },
    { data_id: 3, name: 'address.org', framework: 'none', lang: 'ruby', directory: '/public' },
  ]

  const columns = [
    { accessor: 'name', Header: 'Name' },
    { accessor: 'framework', Header: 'Framework' },
    { accessor: 'lang', Header: 'Language' },
    {
      accessor: 'data_id',
      Header: 'Providers',
      Cell: () => {
        return useMemo(() => (
          <Dropdown
            id='table-dropdown'
            items={options}
            variation={Variation.DefaultButton}
            buttonProps={{ revertOrientation: true }}
            label='Actions'
          />
        ), [options])
      }
    },
    { accessor: 'directory', Header: 'Public Directory' },
  ]

  return (<ListTable data={rows} columns={columns} color='#786efd' hoverColor='#f8f9ff' />)
}

storiesOf("Dropdown", module)
  .addDecorator(withKnobs)
  .add("Default", () => <Default />)
  .add("Dropdown Table", () => <DropdownInTable />)
