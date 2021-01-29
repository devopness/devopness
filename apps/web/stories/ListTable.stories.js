import React, { useState } from 'react'
import styled from 'styled-components'
import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'

import empty_applications from 'assets/images/applications_module.svg'
import empty_cron_jobs from 'assets/images/cron_jobs_module.svg'
import empty_daemons from 'assets/images/daemons_module.svg'
import empty_environments from 'assets/images/environments_module.svg'
import empty_network_rules from 'assets/images/network_rules_module.svg'
import empty_servers from 'assets/images/servers_module.svg'
import empty_ssh_keys from 'assets/images/ssh_keys_module.svg'
import empty_services from 'assets/images/services_module.svg'
import empty_source_providers from 'assets/images/source_providers_module.svg'

import ListTable from 'app/components/core/ListTable'
import Button, { ButtonType } from '../src/components/Button'

import Container from '../src/components/Forms/Container'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import { CheckboxRow, CheckboxFather } from 'app/components/core/MaterialCheckbox/tableCheckbox'

import LoggerUtils from '../src/utils/LoggerUtils'
import Tooltip from '../src/components/Tooltip'

import { getColor } from 'src/helpers/theme'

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

const BoxList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`

const BoxItem = styled.span`
  width: 100%;
  color: ${getColor('white')};
  letter-spacing: 0;
`

const CircleText = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 24px;
  height: 24px;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('stroke')};
  border-radius: 50%;
  cursor: pointer;
`

const optionsImage = {
  'None': null,
  'Applications': empty_applications,
  'Cron jobs': empty_cron_jobs,
  'Daemons': empty_daemons,
  'Environments': empty_environments,
  'Network_rules': empty_network_rules,
  'Servers': empty_servers,
  'Services': empty_services,
  'SSH-Keys': empty_ssh_keys,
  'Source providers': empty_source_providers
}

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

export const Default = () => {
  const buttons = (
    <Grid>
      <Button typeSize={'medium'} buttonType='outlinedSecondary'>details</Button>
      <Button typeSize={'medium'}>link servers</Button>
    </Grid>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{row.value}</FrameworkCell> },
    { accessor: 'lang', Header: 'Language' },
    { accessor: 'directory', Header: 'Public Directory' },
    { accessor: 'actions', Header: '', Cell: buttons },
  ]

  return (
    <ListTable
      columns={columns}
      data={rows}
      buttons
      color={text('Color', '#786efd')}
      hoverColor={text('Hover Color', '#f8f9ff')}
      disabledTable={boolean('Disabled table', false)}
    />
  )
}

export const Loading = () => {
  const buttons = (
    <Grid>
      <Button typeSize={'medium'} buttonType='outlinedSecondary'>details</Button>
      <Button typeSize={'medium'}>deploy</Button>
    </Grid>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{row.value}</FrameworkCell> },
    { accessor: 'lang', Header: 'Language' },
    { accessor: 'directory', Header: 'Public Directory' },
    { accessor: 'actions', Header: '', Cell: buttons },
  ]

  return (
    <ListTable
      loading
      columns={columns}
      data={[]}
      buttons
      color={text('Color', '#786efd')}
      hoverColor={text('Hover Color', '#f8f9ff')}
    />
  )
}

export const EmptyResults = () => {
  const imageDefault = ''

  const emptyImage = select('Empty image', optionsImage, imageDefault)

  const buttons = (
    <Grid>
      <Button typeSize={'medium'} buttonType='outlinedSecondary'>details</Button>
      <Button typeSize={'medium'}>deploy</Button>
    </Grid>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{row.value}</FrameworkCell> },
    { accessor: 'lang', Header: 'Language' },
    { accessor: 'directory', Header: 'Public Directory' },
    { accessor: 'actions', Header: '', Cell: buttons },
  ]

  return (
    <ListTable
      columns={columns}
      data={[]}
      buttons
      color={text('Color', '#786efd')}
      hoverColor={text('Hover Color', '#f8f9ff')}
      emptyTableMessage={text('Empty Table Message', 'You do not have any items created for this module. To create use the Add button above.')}
      skeletonImage={emptyImage}
    />
  )
}

export const CheckboxTable = () => {
  const [checkedRows, setCheckedRows] = useState([])

  const checkboxColumns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => <FrameworkCell>{row.value}</FrameworkCell> },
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

export const TooltipTable = () => {
  const setTooltipOfText = (value) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>{value}</Tooltip>
  )

  const setCustomTooltip = (data) => (
    <Tooltip
      title={customItem(data)}
      disableHover={!data.length}
      styles={{
        backgroundColor: text('TooltipBackgroundColor', getColor('environment')),
        color: text('TooltipColor', getColor('white')),
      }}
    >
      <CircleText>{data.length}</CircleText>
    </Tooltip>
  )

  const customItem = (servers) => <BoxList>{servers.map(server => (<BoxItem>{server}</BoxItem>))}</BoxList>

  const buttons = (
    <Grid>
      <Button typeSize={'medium'} buttonType='outlinedSecondary'>details</Button>
    </Grid>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: row => <FirstCell icon={row.value.icon} value={setTooltipOfText(row.value.value)} color={text('Color', '#786efd')} />
    },
    { accessor: 'framework', Header: 'Framework', Cell: row => setTooltipOfText(row.value) },
    { accessor: 'lang', Header: 'Language', Cell: row => setTooltipOfText(row.value) },
    { accessor: 'directory', Header: 'Public Directory', Cell: row => setTooltipOfText(row.value) },
    { accessor: 'servers', Header: 'Servers', Cell: data => setCustomTooltip(data.value) },
    { accessor: 'actions', Header: '', Cell: buttons },
  ]

  const rows = [
    {
      name: { value: 'value.com.br', icon: 'aws' },
      framework: 'none',
      lang: 'nodejs',
      directory: '/public',
      servers: ['server [test]', 'server [test]', 'server [test]', 'server [test]']
    },
    {
      name: { value: 'domain.com.br', icon: 'digitalOcean' },
      framework: 'none',
      lang: 'golang',
      directory: '/public',
      servers: ['server [test]', 'server [test]', 'server [test]']
    },
    {
      name: { value: 'address.org', icon: 'aws' },
      framework: 'none',
      lang: 'ruby',
      directory: '/public',
      servers: ['server [test]', 'server [test]']
    },
    {
      name: { value: 'reference.gov.uk', icon: 'digitalOcean' },
      framework: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      lang: 'python',
      directory: '/public',
      servers: []
    },
  ]

  return (
    <ListTable
      loading={false}
      columns={columns}
      data={rows}
      buttons
      color={text('Color', '#786efd')}
      hoverColor={text('Hover Color', '#f8f9ff')}
    />
  )
}

const minimumTableRows = [
  {
    name: { value: 'Machine 1', icon: 'aws' },
  }, {
    name: { value: 'Machine 2', icon: 'server' },
  }, {
    name: { value: 'Machine 3', icon: 'digitalOcean' },
  }
]

export const MinimumTableDefault = () => {
  const [checkedRows, setCheckedRows] = useState([])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    {
      accessor: 'actions',
      Header: data => <CheckboxFather data={data} selected={checkedRows} setSelected={setCheckedRows} />,
      Cell: data => <CheckboxRow data={data} selected={checkedRows} setSelected={setCheckedRows} />
    },
  ]

  return (
    <Container>
      <ListTable
        smallContainer
        columns={columns}
        data={minimumTableRows}
        color={text('Icon Color', '#786efd')}
        hoverColor={text('Hover Color', '#f8f9ff')}
        selected={checkedRows}
      />
    </Container>
  )
}

export const MinimumTableLoading = () => {
  const [checkedRows, setCheckedRows] = useState([])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    {
      accessor: 'actions',
      Header: data => <CheckboxFather data={data} selected={checkedRows} setSelected={setCheckedRows} />,
      Cell: data => <CheckboxRow data={data} selected={checkedRows} setSelected={setCheckedRows} />
    },
  ]

  return (
    <Container>
      <ListTable
        smallContainer
        loading={boolean('Loading', true)}
        columns={columns}
        data={minimumTableRows}
        color={text('Color', '#786efd')}
        hoverColor={text('Hover Color', '#f8f9ff')}
      />
    </Container>
  )
}

export const MinimumTableEmptyResults = () => {
  const columns = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: row => <FirstCell icon={row.value.icon} value={row.value.value} color={text('Color', '#786efd')} />
    },
    {
      accessor: 'actions',
      Header: data => <CheckboxFather data={data} />,
      Cell: data => <CheckboxRow data={data} />
    },
  ]

  const imageDefault = ''

  const emptyImage = select('Empty image', optionsImage, imageDefault)

  return (
    <Container>
      <ListTable
        smallContainer
        columns={columns}
        data={[]}
        buttons
        color={text('Color', '#786efd')}
        hoverColor={text('Hover Color', '#f8f9ff')}
        emptyTableMessage={text('Empty Table Message', 'You do not have any items created for this module. To create use the Add button above.')}
        skeletonImage={emptyImage}
      />
    </Container>
  )
}

export const TableWithSubComponents = () => {
  const columns = [
    {
      accessor: 'name',
      Header: 'Daemon',
      Cell: (data) => {
        const { rowType } = data.row.original

        if ((rowType === 'subRow')) {
          return <FirstCell icon='devices' value={data.value} color='#786efd' />
        }
        return <FirstCell icon='eye2Line' value={data.value} color='#537E8C' />
      }
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      Header: '',
      Cell: ({ row }) => {
        const handleRowExpanded = row.getToggleRowExpandedProps().onClick
        const rowIsExpandedIcon = row.isExpanded ? 'upArrow' : 'downArrow'
        const { rowType } = row.original

        if ((rowType === 'subRow')) {
          return <Button
            type='button'
            typeSize='medium'
            icon={rowIsExpandedIcon}
            onClick={() => handleRowExpanded && handleRowExpanded()}
            revertOrientation
          >LOG</Button>
        }
        // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
        // to build the toggle for expanding a row
        if (row.canExpand) {
          return <Button
            type='button'
            typeSize='medium'
            icon={rowIsExpandedIcon}
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => handleRowExpanded && handleRowExpanded()}
            revertOrientation
          >Applications</Button>
        }
      }
    }
  ]

  const data = [
    {
      name: 'Cache cleaner',
      rowType: 'row',
      disabled: false,
      subRows: [
        { name: 'www.petshop.com', rowType: 'subRow', disabled: false, subRows: [] },
        { name: 'www.bookstore.com', rowType: 'subRow', disabled: false, subRows: [] }
      ],
    },
  ]

  const renderRowSubComponentTableData = () => {
    let output = `Install JS dependencies yarn\nRunning node v14.15.4 (npm v6.14.10)\nyarn install v1.22.5\n[1/4] Resolving packages...\n[2/4] Fetching packages...\ninfo fsevents@2.2.1: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.2.1" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@2.1.3: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.1.3" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@1.2.13: The platform "linux" is incompatible with this module.\ninfo "fsevents@1.2.13" is an optional dependency and failed compatibility check.\nExcluding it from installation.\n[3/4] Linking dependencies...\n[4/4] Building fresh packages...\nDone in 123.96s.\nInstall JS dependencies npm ci\nInstall JS dependencies npm install\n\nFront-end JS`

    return (<LoggerUtils text={output} />)
  }

  return (
    <ListTable
      columns={columns}
      data={data}
      color='#786efd'
      hoverColor='#f8f9ff'
      buttons
      renderRowSubComponent={renderRowSubComponentTableData}
    />
  )
}
