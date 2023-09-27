import React, { useState } from 'react'
import type { Column, RowOriginalProps } from 'react-table'

import styled from 'styled-components'

import Button, { ButtonType } from '../../components/Button'
import Container from '../../components/Forms/Container'
import Tooltip from '../../components/Tooltip'
import { getImageAssetURLFor } from '../../helpers/assets'
import type { IconType } from '../../helpers/iconLoader'
import iconLoader from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'
import LoggerUtils from '../../utils/LoggerUtils'
import Table from './'
import CellWrapper from './CellWrapper'
import LoadingTable, { RowVariation } from './Loading'
import { HeadCheckbox, RowCheckbox } from './TableCheckbox.stories'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')
const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')
const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')
const EMPTY_SOURCE_PROVIDERS = getImageAssetURLFor(
  'source_providers_module.svg'
)
const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')
const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')
const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')
const EMPTY_SSH_KEYS = getImageAssetURLFor('ssh_keys_module.svg')
const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')

const optionsImage = {
  Applications: EMPTY_APPLICATIONS,
  'Cron jobs': EMPTY_CRON_JOBS,
  Daemons: EMPTY_DAEMONS,
  Environments: EMPTY_ENVIRONMENTS,
  Network_rules: EMPTY_NETWORK_RULES,
  Servers: EMPTY_SERVERS,
  Services: EMPTY_SERVICES,
  'SSH-Keys': EMPTY_SSH_KEYS,
  'Source providers': EMPTY_SOURCE_PROVIDERS,
}

const Grid = styled.div`
  display: flex;
  justify-content: flex-end;

  > devopness-button {
    margin: 0 5px;
  }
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

interface RowData {
  icon: IconType
  name: string
  framework: string
  lang: string
  directory: string
  actions?: React.ReactNode
}

interface RowTooltipTable {
  name: string
  icon: IconType
  framework: string
  lang: string
  directory: string
  servers: string[]
  actions?: React.ReactNode
}

interface MediumSizeTableRowData {
  name: {
    value: string
    icon: IconType
  }
  actions?: React.ReactNode
}

interface WithActionStatesData extends RowOriginalProps {
  name: string
  icon: IconType
  language: string
  status: 'queued' | 'pending' | 'inProgress' | 'completed' | 'failed'
  directory: string
  actions?: React.ReactNode
}

interface WithStepsTableData {
  name: string
  rowType: string
  disabled: boolean
  subRows?: WithStepsTableData[]
  expander?: any
}

interface IconContentProps {
  icon?: string
  revertOrientation?: boolean
}

const rowsDefault: RowData[] = [
  {
    name: 'value.com.br',
    icon: 'aws',
    framework: 'none',
    lang: 'nodejs',
    directory: '/public',
  },
  {
    name: 'domain.com.br',
    icon: 'digitalocean',
    framework: 'none',
    lang: 'golang',
    directory: '/public',
  },
  {
    name: 'address.org',
    icon: 'aws',
    framework: 'none',
    lang: 'ruby',
    directory: '/public',
  },
  {
    name: 'reference.gov.uk',
    icon: 'digitalocean',
    framework:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    lang: 'python',
    directory: '/public',
  },
]

const columnsDefault: Column<RowData>[] = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: ({ row }) => {
      return (
        <CellWrapper
          icon={row.original.icon}
          value={row.original.name}
          iconBackgroundColor={getColor('primary')}
        />
      )
    },
  },
  {
    accessor: 'framework',
    Header: 'Framework',
    Cell: (data) => <>{data.value || '—'}</>,
  },
  {
    accessor: 'lang',
    Header: 'Language',
    Cell: (data) => <>{data.value || '—'}</>,
  },
  {
    accessor: 'directory',
    Header: 'Public Directory',
    Cell: (data) => <>{data.value || '—'}</>,
  },
  {
    accessor: 'actions',
    Header: '',
    Cell: (
      <Grid>
        <Button typeSize="medium">link servers</Button>
      </Grid>
    ),
  },
]

export const Default = () => (
  <Table<RowData>
    columns={columnsDefault}
    data={rowsDefault}
    hoverColor={getColor('background')}
    disabledTable={false}
  />
)

export const Loading = () => {
  const headers = [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Framework', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'Language', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'Public Directory', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ]

  return <LoadingTable cells={headers} />
}

export const Empty = () => {
  const columnsEmptyTable: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'framework',
      Header: 'Framework',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'lang',
      Header: 'Language',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'directory',
      Header: 'Public Directory',
      Cell: (data) => <>{data.value || '—'}</>,
    },
  ]
  return (
    <Table<RowData>
      columns={columnsEmptyTable}
      data={[]}
      hoverColor={getColor('background')}
      skeletonImage={EMPTY_APPLICATIONS}
      emptyTableMessage={
        'You do not have any items created for this module. To create use the Add button above.'
      }
    />
  )
}

export const WithCheckbox = () => {
  const [
    checkedRows,
    setCheckedRows,
  ] = useState([])

  const columnsWithCheckbox: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: ({ row }) => {
        return (
          <CellWrapper
            icon={row.original.icon}
            value={row.original.name}
            iconBackgroundColor={getColor('primary')}
          />
        )
      },
    },
    {
      accessor: 'framework',
      Header: 'Framework',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'lang',
      Header: 'Language',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'directory',
      Header: 'Public Directory',
      Cell: (data) => <>{data.value || '—'}</>,
    },
    {
      accessor: 'actions',
      Header: (data) => {
        return (
          <HeadCheckbox
            data={data}
            selected={checkedRows}
            setSelected={setCheckedRows}
          />
        )
      },
      Cell: (data) => {
        return (
          <RowCheckbox
            data={data}
            selected={checkedRows}
            setSelected={setCheckedRows}
          />
        )
      },
    },
  ]

  return (
    <Table<RowData>
      columns={columnsWithCheckbox}
      data={rowsDefault}
      hoverColor={getColor('background')}
    />
  )
}

const setCustomTooltip = (items: string[]) => (
  <Tooltip
    title={
      <BoxList>
        {items.map((item: string) => (
          <BoxItem>{item}</BoxItem>
        ))}
      </BoxList>
    }
    disableHover={!items.length}
    styles={{
      backgroundColor: getColor('environment'),
      color: getColor('white'),
    }}
  >
    <CircleText>{items.length}</CircleText>
  </Tooltip>
)

const rowsWithTooltip: RowTooltipTable[] = [
  {
    name: 'value.com.br',
    icon: 'aws',
    framework: 'none',
    lang: 'nodejs',
    directory: '/public',
    servers: [
      'server 01 [test]',
      'server 02 [test]',
      'server 03 [test]',
    ],
  },
  {
    name: 'domain.com.br',
    icon: 'digitalocean',
    framework: 'none',
    lang: 'golang',
    directory: '/public',
    servers: [
      'server 01 [test]',
      'server 02 [test]',
      'server 03 [test]',
    ],
  },
  {
    name: 'address.org',
    icon: 'aws',
    framework: 'none',
    lang: 'ruby',
    directory: '/public',
    servers: [
      'server [test]',
      'server [test]',
    ],
  },
  {
    name: 'reference.gov.uk',
    icon: 'digitalocean',
    framework:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    lang: 'python',
    directory: '/public',
    servers: [],
  },
]

const columnsWithTooltip: Column<RowTooltipTable>[] = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: (data) => {
      return (
        <CellWrapper
          icon={data.row.original.icon}
          value={
            <Tooltip
              title={data.value}
              enableOnlyWithEllipsisPoints
            >
              {data.value}
            </Tooltip>
          }
          iconBackgroundColor={getColor('primary')}
        />
      )
    },
  },
  {
    accessor: 'framework',
    Header: 'Framework',
    Cell: (data) => {
      return (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'lang',
    Header: 'Language',
    Cell: (data) => {
      return (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'directory',
    Header: 'Public Directory',
    Cell: (data) => {
      return (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'servers',
    Header: 'Servers',
    Cell: (data) => setCustomTooltip(data.value),
  },
  {
    accessor: 'actions',
    Header: '',
    Cell: (
      <Grid>
        <Button typeSize="medium">details</Button>
      </Grid>
    ),
  },
]

export const WithTooltip = () => (
  <Table<RowTooltipTable>
    columns={columnsWithTooltip}
    data={rowsWithTooltip}
    hoverColor={getColor('background')}
  />
)

export const columnsWithSteps: Column<WithStepsTableData>[] = [
  {
    accessor: 'name',
    Header: 'Daemon',
    Cell: (data) => {
      const { rowType } = data.row.original

      if (rowType === 'subRow') {
        return (
          <CellWrapper
            icon="devices"
            value={data.value}
            iconBackgroundColor="#786efd"
          />
        )
      }
      return (
        <CellWrapper
          icon="eye2Line"
          value={data.value}
          iconBackgroundColor="#537E8C"
        />
      )
    },
  },
  {
    id: 'expander', // Make sure it has an ID
    Header: '',
    Cell: (data: any) => {
      const rowIsExpandedIcon = data.row.isExpanded ? 'upArrow' : 'downArrow'
      const { rowType } = data.row.original

      if (rowType === 'subRow') {
        return (
          <Button
            type="button"
            typeSize="medium"
            icon={rowIsExpandedIcon}
            onClick={() => data.row.toggleRowExpanded()}
            revertOrientation
          >
            LOG
          </Button>
        )
      }
      if (data.row.canExpand) {
        return (
          <Button
            type="button"
            typeSize="medium"
            icon={rowIsExpandedIcon}
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => data.row.toggleRowExpanded()}
            revertOrientation
          >
            Applications
          </Button>
        )
      }
      return <></>
    },
  },
]

const dataWithSteps: WithStepsTableData[] = [
  {
    name: 'Cache cleaner',
    rowType: 'row',
    disabled: false,
    subRows: [
      {
        name: 'www.petshop.com',
        rowType: 'subRow',
        disabled: false,
        subRows: [],
      },
      {
        name: 'www.bookstore.com',
        rowType: 'subRow',
        disabled: false,
        subRows: [],
      },
    ],
  },
]

const customSubRowInjectionTableData = () => {
  let output = `Install JS dependencies yarn\nRunning node v14.15.4 (npm v6.14.10)\nyarn install v1.22.5\n[1/4] Resolving packages...\n[2/4] Fetching packages...\ninfo fsevents@2.2.1: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.2.1" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@2.1.3: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.1.3" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@1.2.13: The platform "linux" is incompatible with this module.\ninfo "fsevents@1.2.13" is an optional dependency and failed compatibility check.\nExcluding it from installation.\n[3/4] Linking dependencies...\n[4/4] Building fresh packages...\nDone in 123.96s.\nInstall JS dependencies npm ci\nInstall JS dependencies npm install\n\nFront-end JS`
  return <LoggerUtils text={output} />
}

export const WithSteps = () => (
  <Table<WithStepsTableData>
    columns={columnsWithSteps}
    data={dataWithSteps}
    layout="indented"
    hoverColor="#f8f9ff"
    customSubRowInjection={customSubRowInjectionTableData}
  />
)

const StatusContent = styled.div`
  display: flex;
  align-items: center;
`

const IconContent = styled.div<IconContentProps>`
  width: 13px;
  height: 13px;
  ${({ icon, revertOrientation }) => {
    if (revertOrientation) {
      return icon ? 'margin-left: 9px' : 'margin-left: 10px'
    } else {
      return icon ? 'margin-right: 9px' : 'margin-right: 10px'
    }
  }};
`

const STATUS_CONTENTS: Record<string, any> = {
  queued: (
    <StatusContent>
      <IconContent>
        {iconLoader('snooze', 13, getColor('queued50'))}
      </IconContent>
      <span>Queued</span>
    </StatusContent>
  ),
  pending: (
    <StatusContent>
      <IconContent>{iconLoader('loading', 2, getColor('gray50'))}</IconContent>
      <span>Pending</span>
    </StatusContent>
  ),
  inProgress: (
    <StatusContent>
      <IconContent>
        {iconLoader('lens', 13, getColor('progress50'))}
      </IconContent>
      <span>In progress</span>
    </StatusContent>
  ),
  completed: (
    <StatusContent>
      <IconContent>
        {iconLoader('checkCircle', 13, getColor('success50'))}
      </IconContent>
      <span>Completed</span>
    </StatusContent>
  ),
  failed: (
    <StatusContent>
      <IconContent>{iconLoader('error', 13, getColor('failed50'))}</IconContent>
      <span>Failed</span>
    </StatusContent>
  ),
}

const rowsWithActionStates: WithActionStatesData[] = [
  {
    name: 'www.application01.com',
    icon: 'devices',
    language: 'ruby',
    status: 'queued',
    directory: '/public',
    fixedLine: {
      activated: false,
      lineHoverColor: getColor('success10'),
    },
  },
  {
    name: 'www.application02.com',
    icon: 'devices',
    language: 'php',
    status: 'completed',
    directory: '/public',
    fixedLine: {
      activated: false,
      lineHoverColor: getColor('success10'),
    },
  },
  {
    name: 'www.application03.com',
    icon: 'devices',
    language: 'nodejs',
    status: 'inProgress',
    directory: '/public',
    fixedLine: {
      activated: true,
      lineBackgroundColor: getColor('progress10'),
      lineHoverColor: getColor('progress40'),
    },
  },
  {
    name: 'www.application04.com',
    icon: 'devices',
    language: 'java',
    status: 'pending',
    directory: '/public',
    disabled: true,
  },
  {
    name: 'www.application05.com',
    icon: 'devices',
    language: 'golang',
    status: 'failed',
    directory: '/public',
    fixedLine: {
      activated: true,
      lineBackgroundColor: getColor('failed10'),
      lineHoverColor: getColor('failed40'),
    },
  },
]

export const columnsWithActionStates: Column<WithActionStatesData>[] = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: ({ row }) => {
      return (
        <CellWrapper
          icon={row.original.icon}
          value={row.original.name}
          iconBackgroundColor={getColor('primary')}
        />
      )
    },
  },
  {
    accessor: 'status',
    Header: 'Status',
    Cell: ({ row }) => {
      return STATUS_CONTENTS[row.original.status]
    },
  },
  {
    accessor: 'language',
    Header: 'Language',
    Cell: (data) => <>{data.value || '—'}</>,
  },
  {
    accessor: 'directory',
    Header: 'Public Directory',
    Cell: (data) => <>{data.value || '—'}</>,
  },
  {
    accessor: 'actions',
    Header: '',
    Cell: (
      <Grid>
        <Button typeSize="medium">Deploy</Button>
      </Grid>
    ),
  },
]

export const WithActionStates = () => (
  <Table<WithActionStatesData>
    columns={columnsWithActionStates}
    data={rowsWithActionStates}
    hoverColor={getColor('background')}
    disabledTable={false}
  />
)

export const MediumSizeTableDefaultWithCheckbox = () => {
  const [
    checkedRows,
    setCheckedRows,
  ] = useState([])

  const columnsMinimumTableDefalt: Column<MediumSizeTableRowData>[] = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: (data) => {
        return (
          <CellWrapper
            icon={data.value.icon}
            value={data.value.value}
            iconBackgroundColor={'#786efd'}
          />
        )
      },
    },
    {
      accessor: 'actions',
      Header: (data) => {
        return (
          <HeadCheckbox
            data={data}
            selected={checkedRows}
            setSelected={setCheckedRows}
          />
        )
      },
      Cell: (data) => {
        return (
          <RowCheckbox
            data={data}
            selected={checkedRows}
            setSelected={setCheckedRows}
          />
        )
      },
    },
  ]

  const MediumSizeTableRowData: MediumSizeTableRowData[] = [
    { name: { value: 'Machine 1', icon: 'aws' } },
    { name: { value: 'Machine 2', icon: 'server' } },
    { name: { value: 'Machine 3', icon: 'digitalocean' } },
  ]

  return (
    <Container>
      <Table<MediumSizeTableRowData>
        smallContainer
        columns={columnsMinimumTableDefalt}
        data={MediumSizeTableRowData}
        hoverColor={'#f8f9ff'}
      />
    </Container>
  )
}

const getColumnsMediumSizeTableRowData = (
  checkedRows: string[],
  setCheckedRows: any
): Column<MediumSizeTableRowData>[] => [
  {
    accessor: 'name',
    Header: 'Servers name',
    Cell: (data) => {
      return (
        <CellWrapper
          icon={data.value.icon}
          value={data.value.value}
          iconBackgroundColor={'#786efd'}
        />
      )
    },
  },
  {
    accessor: 'actions',
    Header: (data) => (
      <HeadCheckbox
        data={data}
        selected={checkedRows}
        setSelected={setCheckedRows}
      />
    ),
    Cell: (data) => (
      <RowCheckbox
        data={data}
        selected={checkedRows}
        setSelected={setCheckedRows}
      />
    ),
  },
]

export const MediumSizeTableLoading = () => {
  const headers = [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ]

  return (
    <Container>
      <LoadingTable
        cells={headers}
        lines={3}
        smallContainer
      />
    </Container>
  )
}

export const MediumSizeTableEmpty = () => {
  const [
    checkedRows,
    setCheckedRows,
  ] = useState([])

  return (
    <Container>
      <Table<MediumSizeTableRowData>
        smallContainer
        columns={getColumnsMediumSizeTableRowData(checkedRows, setCheckedRows)}
        data={[]}
        hoverColor={getColor('background')}
        skeletonImage={EMPTY_APPLICATIONS}
        emptyTableMessage={
          'You do not have any items created for this module. To create use the Add button above.'
        }
      />
    </Container>
  )
}

export default {
  title: 'Table',
  component: LoadingTable,
  cells: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  lines: 3,
  smallContainer: true,
}
