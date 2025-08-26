import type { ReactElement } from 'react'
import React, { useState } from 'react'
import type { Column, RowOriginalProps } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { Meta } from '@storybook/react'
import styled from 'styled-components'

import Table from './'
import CellWrapper from './CellWrapper'
import LoadingTable, { RowVariation } from './Loading'
import { HeadCheckbox, RowCheckbox } from './TableCheckbox.stories'
import Button, { ButtonType } from 'src/components/Button'
import Container from 'src/components/Forms/Container'
import Status from 'src/components/Status'
import Tooltip from 'src/components/Tooltip'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import LoggerUtils from 'src/utils/LoggerUtils'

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

type SkeletonType =
  | Extract<
      ResourceTypePlural,
      | 'applications'
      | 'cronjobs'
      | 'daemons'
      | 'network-rules'
      | 'servers'
      | 'services'
      | 'ssh-keys'
    >
  | 'environments'
  | 'source-providers'

const SKELETON_IMAGE: Record<SkeletonType, string> = {
  applications: EMPTY_APPLICATIONS,
  cronjobs: EMPTY_CRON_JOBS,
  daemons: EMPTY_DAEMONS,
  'network-rules': EMPTY_NETWORK_RULES,
  servers: EMPTY_SERVERS,
  services: EMPTY_SERVICES,
  'ssh-keys': EMPTY_SSH_KEYS,
  environments: EMPTY_ENVIRONMENTS,
  'source-providers': EMPTY_SOURCE_PROVIDERS,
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
  border: 1px solid ${getColor('slate.300')};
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
  status: `${SdkModels.ActionStatus}`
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
    Cell: ({ row }) => (
      <CellWrapper
        icon={row.original.icon}
        value={row.original.name}
        iconBackgroundColor={getColor('purple.800')}
      />
    ),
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

function Default() {
  return (
    <Table<RowData>
      columns={columnsDefault}
      data={rowsDefault}
      hoverColor={getColor('indigo.10')}
      disabledTable={false}
    />
  )
}

function Loading() {
  const headers = [
    {
      name: 'Name',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'Framework',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'Language',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'Public Directory',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ]

  return <LoadingTable cells={headers} />
}

function Empty() {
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
      hoverColor={getColor('indigo.10')}
      /** TODO: add selector to storybook controls */
      skeletonImage={SKELETON_IMAGE['applications']}
      emptyTableMessage={
        'You do not have any items created for this module. To create use the Add button above.'
      }
    />
  )
}

function WithCheckbox() {
  const [
    checkedRows,
    setCheckedRows,
  ] = useState([])

  const columnsWithCheckbox: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: ({ row }) => (
        <CellWrapper
          icon={row.original.icon}
          value={row.original.name}
          iconBackgroundColor={getColor('purple.800')}
        />
      ),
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

  return (
    <Table<RowData>
      columns={columnsWithCheckbox}
      data={rowsDefault}
      hoverColor={getColor('indigo.10')}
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
      backgroundColor: getColor('orange.600'),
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
    Cell: (data) => (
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
        iconBackgroundColor={getColor('purple.800')}
      />
    ),
  },
  {
    accessor: 'framework',
    Header: 'Framework',
    Cell: (data) => (
      <Tooltip
        title={data.value}
        enableOnlyWithEllipsisPoints
      >
        {data.value}
      </Tooltip>
    ),
  },
  {
    accessor: 'lang',
    Header: 'Language',
    Cell: (data) => (
      <Tooltip
        title={data.value}
        enableOnlyWithEllipsisPoints
      >
        {data.value}
      </Tooltip>
    ),
  },
  {
    accessor: 'directory',
    Header: 'Public Directory',
    Cell: (data) => (
      <Tooltip
        title={data.value}
        enableOnlyWithEllipsisPoints
      >
        {data.value}
      </Tooltip>
    ),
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

function WithTooltip() {
  return (
    <Table<RowTooltipTable>
      columns={columnsWithTooltip}
      data={rowsWithTooltip}
      hoverColor={getColor('indigo.10')}
    />
  )
}

const columnsWithSteps: Column<WithStepsTableData>[] = [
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
      const rowIsExpandedIcon = data.row.isExpanded ? 'arrowUp' : 'arrowDown'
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

function WithSteps() {
  return (
    <Table<WithStepsTableData>
      columns={columnsWithSteps}
      data={dataWithSteps}
      layout="indented"
      hoverColor="#f8f9ff"
      customSubRowInjection={customSubRowInjectionTableData}
    />
  )
}

const STATUS_CONTENTS: Record<`${SdkModels.ActionStatus}`, ReactElement> = {
  queued: (
    <Status
      status="queued"
      statusHumanReadable="Queued"
      statusReasonHumanReadable=""
    />
  ),
  pending: (
    <Status
      status="pending"
      statusHumanReadable="Pending"
      statusReasonHumanReadable=""
    />
  ),
  'in-progress': (
    <Status
      status="in-progress"
      statusHumanReadable="In Progress"
      statusReasonHumanReadable=""
    />
  ),
  completed: (
    <Status
      status="completed"
      statusHumanReadable="Completed"
      statusReasonHumanReadable=""
    />
  ),
  failed: (
    <Status
      status="failed"
      statusHumanReadable="Failed"
      statusReasonHumanReadable=""
    />
  ),
  waiting: (
    <Status
      status="waiting"
      statusHumanReadable="Waiting"
      statusReasonHumanReadable=""
    />
  ),
  skipped: (
    <Status
      status="skipped"
      statusHumanReadable="Skipped"
      statusReasonHumanReadable=""
    />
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
      lineHoverColor: getColor('green.100'),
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
      lineHoverColor: getColor('green.100'),
    },
  },
  {
    name: 'www.application03.com',
    icon: 'devices',
    language: 'nodejs',
    status: 'in-progress',
    directory: '/public',
    fixedLine: {
      activated: true,
      lineBackgroundColor: getColor('amber.50'),
      lineHoverColor: getColor('amber.200'),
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
    language: 'rust',
    status: 'waiting',
    directory: '/public',
  },
  {
    name: 'www.application06.com',
    icon: 'devices',
    language: 'zig',
    status: 'skipped',
    directory: '/public',
  },
  {
    name: 'www.application07.com',
    icon: 'devices',
    language: 'golang',
    status: 'failed',
    directory: '/public',
    fixedLine: {
      activated: true,
      lineBackgroundColor: getColor('red.100'),
      lineHoverColor: getColor('red.300'),
    },
  },
]

const columnsWithActionStates: Column<WithActionStatesData>[] = [
  {
    accessor: 'name',
    Header: 'Name',
    Cell: ({ row }) => (
      <CellWrapper
        icon={row.original.icon}
        value={row.original.name}
        iconBackgroundColor={getColor('purple.800')}
      />
    ),
  },
  {
    accessor: 'status',
    Header: 'Status',
    Cell: ({ row }) => STATUS_CONTENTS[row.original.status],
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

function WithActionStates() {
  return (
    <Table<WithActionStatesData>
      columns={columnsWithActionStates}
      data={rowsWithActionStates}
      hoverColor={getColor('indigo.10')}
      disabledTable={false}
    />
  )
}

function MediumSizeTableDefaultWithCheckbox() {
  const [
    checkedRows,
    setCheckedRows,
  ] = useState([])

  const columnsMinimumTableDefalt: Column<MediumSizeTableRowData>[] = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: (data) => (
        <CellWrapper
          icon={data.value.icon}
          value={data.value.value}
          iconBackgroundColor={'#786efd'}
        />
      ),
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

  const MediumSizeTableRowData: MediumSizeTableRowData[] = [
    {
      name: {
        value: 'Machine 1',
        icon: 'aws',
      },
    },
    {
      name: {
        value: 'Machine 2',
        icon: 'server',
      },
    },
    {
      name: {
        value: 'Machine 3',
        icon: 'digitalocean',
      },
    },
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
    Cell: (data) => (
      <CellWrapper
        icon={data.value.icon}
        value={data.value.value}
        iconBackgroundColor={'#786efd'}
      />
    ),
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

function MediumSizeTableLoading() {
  const headers = [
    {
      name: 'Name',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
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

function MediumSizeTableEmpty() {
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
        hoverColor={getColor('indigo.10')}
        skeletonImage={SKELETON_IMAGE['applications']}
        emptyTableMessage={
          'You do not have any items created for this module. To create use the Add button above.'
        }
      />
    </Container>
  )
}

export {
  Default,
  Loading,
  Empty,
  WithCheckbox,
  WithTooltip,
  WithSteps,
  WithActionStates,
  MediumSizeTableDefaultWithCheckbox,
  MediumSizeTableLoading,
  MediumSizeTableEmpty,
}

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Table',
  component: LoadingTable,
  cells: [
    {
      name: 'Name',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  lines: 3,
  smallContainer: true,
} as Meta
