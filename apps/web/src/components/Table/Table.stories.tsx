// import React, { useState } from 'react'
// import styled from 'styled-components'
// import { Cell, Column, RowOriginalProps } from 'react-table'
// import {
//   withKnobs,
//   text,
//   boolean,
//   select,
//   color,
//   radios,
// } from '@storybook/addon-knobs'
// import { storiesOf } from '@storybook/react'

// import LoadingTable, { RowVariation } from './Loading'

// import Table from './'
// import CellWrapper from './CellWrapper'
// import Button, { ButtonType } from '../../components/Button'
// import Container from '../../components/Forms/Container'
// import { HeadCheckbox, RowCheckbox } from './TableCheckbox.stories'
// import Tooltip from '../../components/Tooltip'
// import LoggerUtils from '../../utils/LoggerUtils'
// import { getColor } from '../../helpers/theme'
// import iconLoader from '../../helpers/iconLoader'

// import { getImageAssetURLFor } from '../../helpers/assets'

// const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')
// const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')
// const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')
// const EMPTY_SOURCE_PROVIDERS = getImageAssetURLFor(
//   'source_providers_module.svg'
// )
// const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')
// const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')
// const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')
// const EMPTY_SSH_KEYS = getImageAssetURLFor('ssh_keys_module.svg')
// const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')

// const optionsImage = {
//   Applications: EMPTY_APPLICATIONS,
//   'Cron jobs': EMPTY_CRON_JOBS,
//   Daemons: EMPTY_DAEMONS,
//   Environments: EMPTY_ENVIRONMENTS,
//   Network_rules: EMPTY_NETWORK_RULES,
//   Servers: EMPTY_SERVERS,
//   Services: EMPTY_SERVICES,
//   'SSH-Keys': EMPTY_SSH_KEYS,
//   'Source providers': EMPTY_SOURCE_PROVIDERS,
// }

// const Grid = styled.div`
//   display: flex;
//   justify-content: flex-end;

//   > devopness-button {
//     margin: 0 5px;
//   }
// `

// const BoxList = styled.div`
//   display: flex;
//   flex-direction: column;
//   justify-content: flex-start;
//   align-items: center;
// `

// const BoxItem = styled.span`
//   width: 100%;
//   color: ${getColor('white')};
//   letter-spacing: 0;
// `

// const CircleText = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;

//   width: 24px;
//   height: 24px;
//   background-color: ${getColor('white')};
//   border: 1px solid ${getColor('stroke')};
//   border-radius: 50%;
//   cursor: pointer;
// `

// interface RowData {
//   icon: string
//   name: string
//   framework: string
//   lang: string
//   directory: string
//   actions?: React.ReactNode
// }

// interface RowTooltipTable {
//   name: string
//   icon: string
//   framework: string
//   lang: string
//   directory: string
//   servers: string[]
//   actions?: React.ReactNode
// }

// interface MediumSizeTableRowData {
//   name: {
//     value: string
//     icon: string
//   }
//   actions?: React.ReactNode
// }

// interface WithActionStatesData extends RowOriginalProps {
//   name: string
//   icon: string
//   language: string
//   status: string
//   directory: string
//   actions?: React.ReactNode
// }

// interface WithStepsTableData {
//   name: string
//   rowType: string
//   disabled: boolean
//   subRows?: WithStepsTableData[]
// }

// interface IconContentProps {
//   icon?: string
//   revertOrientation?: boolean
// }

// const rowsDefault: RowData[] = [
//   {
//     name: 'value.com.br',
//     icon: 'aws',
//     framework: 'none',
//     lang: 'nodejs',
//     directory: '/public',
//   },
//   {
//     name: 'domain.com.br',
//     icon: 'digitalOcean',
//     framework: 'none',
//     lang: 'golang',
//     directory: '/public',
//   },
//   {
//     name: 'address.org',
//     icon: 'aws',
//     framework: 'none',
//     lang: 'ruby',
//     directory: '/public',
//   },
//   {
//     name: 'reference.gov.uk',
//     icon: 'digitalOcean',
//     framework:
//       'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
//     lang: 'python',
//     directory: '/public',
//   },
// ]

// const columnsDefault: Column<RowData>[] = [
//   {
//     accessor: 'name',
//     Header: 'Name',
//     Cell: ({ row }: Cell<RowData>) => {
//       return (
//         <CellWrapper
//           icon={row.original.icon}
//           value={row.original.name}
//           iconBackgroundColor={color(
//             'Icon background color',
//             getColor('primary')
//           )}
//         />
//       )
//     },
//   },
//   {
//     accessor: 'framework',
//     Header: 'Framework',
//     Cell: (data: Cell<RowData>) => data.value || '—',
//   },
//   {
//     accessor: 'lang',
//     Header: 'Language',
//     Cell: (data: Cell<RowData>) => data.value || '—',
//   },
//   {
//     accessor: 'directory',
//     Header: 'Public Directory',
//     Cell: (data: Cell<RowData>) => data.value || '—',
//   },
//   {
//     accessor: 'actions',
//     Header: '',
//     Cell: (
//       <Grid>
//         <Button typeSize="medium">link servers</Button>
//       </Grid>
//     ),
//   },
// ]

// const Default = () => (
//   <Table<RowData>
//     columns={columnsDefault}
//     data={rowsDefault}
//     hoverColor={color('Hover Color', getColor('background'))}
//     disabledTable={boolean('Disabled table', false)}
//   />
// )

// const Loading = () => {
//   const headers = [
//     { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
//     { name: 'Framework', rowVariation: RowVariation.BAR_EFFECT },
//     { name: 'Language', rowVariation: RowVariation.BAR_EFFECT },
//     { name: 'Public Directory', rowVariation: RowVariation.BAR_EFFECT },
//     {
//       name: '',
//       rowVariation: RowVariation.ONE_BUTTON_EFFECT,
//       alignEnd: true,
//     },
//   ]

//   return <LoadingTable cells={headers} />
// }

// const Empty = () => {
//   const columnsEmptyTable: Column<RowData>[] = [
//     {
//       accessor: 'name',
//       Header: 'Name',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'framework',
//       Header: 'Framework',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'lang',
//       Header: 'Language',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'directory',
//       Header: 'Public Directory',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//   ]
//   return (
//     <Table<RowData>
//       columns={columnsEmptyTable}
//       data={[]}
//       hoverColor={getColor('background')}
//       skeletonImage={select('Empty image', optionsImage, EMPTY_APPLICATIONS)}
//       emptyTableMessage={text(
//         'Empty Table Message',
//         'You do not have any items created for this module. To create use the Add button above.'
//       )}
//     />
//   )
// }

// const WithCheckbox = () => {
//   const [checkedRows, setCheckedRows] = useState([])

//   const columnsWithCheckbox: Column<RowData>[] = [
//     {
//       accessor: 'name',
//       Header: 'Name',
//       Cell: ({ row }: Cell<RowData>) => {
//         return (
//           <CellWrapper
//             icon={row.original.icon}
//             value={row.original.name}
//             iconBackgroundColor={color(
//               'Icon background color',
//               getColor('primary')
//             )}
//           />
//         )
//       },
//     },
//     {
//       accessor: 'framework',
//       Header: 'Framework',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'lang',
//       Header: 'Language',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'directory',
//       Header: 'Public Directory',
//       Cell: (data: Cell<RowData>) => data.value || '—',
//     },
//     {
//       accessor: 'actions',
//       Header: (data: Cell<RowData>) => {
//         return (
//           <HeadCheckbox
//             data={data}
//             selected={checkedRows}
//             setSelected={setCheckedRows}
//           />
//         )
//       },
//       Cell: (data: Cell<RowData>) => {
//         return (
//           <RowCheckbox
//             data={data}
//             selected={checkedRows}
//             setSelected={setCheckedRows}
//           />
//         )
//       },
//     },
//   ]

//   return (
//     <Table<RowData>
//       columns={columnsWithCheckbox}
//       data={rowsDefault}
//       hoverColor={color('Hover Color', getColor('background'))}
//     />
//   )
// }

// const setCustomTooltip = (items: string[]) => (
//   <Tooltip
//     title={
//       <BoxList>
//         {items.map((item: string) => (
//           <BoxItem>{item}</BoxItem>
//         ))}
//       </BoxList>
//     }
//     disableHover={!items.length}
//     styles={{
//       backgroundColor: color('TooltipBackgroundColor', getColor('environment')),
//       color: color('TooltipColor', getColor('white')),
//     }}
//   >
//     <CircleText>{items.length}</CircleText>
//   </Tooltip>
// )

// const rowsWithTooltip: RowTooltipTable[] = [
//   {
//     name: 'value.com.br',
//     icon: 'aws',
//     framework: 'none',
//     lang: 'nodejs',
//     directory: '/public',
//     servers: ['server 01 [test]', 'server 02 [test]', 'server 03 [test]'],
//   },
//   {
//     name: 'domain.com.br',
//     icon: 'digitalOcean',
//     framework: 'none',
//     lang: 'golang',
//     directory: '/public',
//     servers: ['server 01 [test]', 'server 02 [test]', 'server 03 [test]'],
//   },
//   {
//     name: 'address.org',
//     icon: 'aws',
//     framework: 'none',
//     lang: 'ruby',
//     directory: '/public',
//     servers: ['server [test]', 'server [test]'],
//   },
//   {
//     name: 'reference.gov.uk',
//     icon: 'digitalOcean',
//     framework:
//       'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
//     lang: 'python',
//     directory: '/public',
//     servers: [],
//   },
// ]

// const columnsWithTooltip: Column<RowTooltipTable>[] = [
//   {
//     accessor: 'name',
//     Header: 'Name',
//     Cell: (data: Cell<RowTooltipTable>) => {
//       return (
//         <CellWrapper
//           icon={data.row.original.icon}
//           value={
//             <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
//               {data.value}
//             </Tooltip>
//           }
//           iconBackgroundColor={color('Color', getColor('primary'))}
//         />
//       )
//     },
//   },
//   {
//     accessor: 'framework',
//     Header: 'Framework',
//     Cell: (data: Cell<RowTooltipTable>) => {
//       return (
//         <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
//           {data.value}
//         </Tooltip>
//       )
//     },
//   },
//   {
//     accessor: 'lang',
//     Header: 'Language',
//     Cell: (data: Cell<RowTooltipTable>) => {
//       return (
//         <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
//           {data.value}
//         </Tooltip>
//       )
//     },
//   },
//   {
//     accessor: 'directory',
//     Header: 'Public Directory',
//     Cell: (data: Cell<RowTooltipTable>) => {
//       return (
//         <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
//           {data.value}
//         </Tooltip>
//       )
//     },
//   },
//   {
//     accessor: 'servers',
//     Header: 'Servers',
//     Cell: (data: Cell<RowTooltipTable>) => setCustomTooltip(data.value),
//   },
//   {
//     accessor: 'actions',
//     Header: '',
//     Cell: (
//       <Grid>
//         <Button typeSize="medium">details</Button>
//       </Grid>
//     ),
//   },
// ]

// const WithTooltip = () => (
//   <Table<RowTooltipTable>
//     columns={columnsWithTooltip}
//     data={rowsWithTooltip}
//     hoverColor={color('Hover Color', getColor('background'))}
//   />
// )

// const columnsWithSteps: Column<WithStepsTableData>[] = [
//   {
//     accessor: 'name',
//     Header: 'Daemon',
//     Cell: (data: Cell<WithStepsTableData>) => {
//       const { rowType } = data.row.original

//       if (rowType === 'subRow') {
//         return (
//           <CellWrapper
//             icon="devices"
//             value={data.value}
//             iconBackgroundColor="#786efd"
//           />
//         )
//       }
//       return (
//         <CellWrapper
//           icon="eye2Line"
//           value={data.value}
//           iconBackgroundColor="#537E8C"
//         />
//       )
//     },
//   },
//   {
//     // Build our expander column
//     id: 'expander', // Make sure it has an ID
//     Header: '',
//     Cell: (data: Cell<WithStepsTableData>) => {
//       const rowIsExpandedIcon = data.row.isExpanded ? 'upArrow' : 'downArrow'
//       const { rowType } = data.row.original

//       if (rowType === 'subRow') {
//         return (
//           <Button
//             type="button"
//             typeSize="medium"
//             icon={rowIsExpandedIcon}
//             onClick={() => data.row.toggleRowExpanded()}
//             revertOrientation
//           >
//             LOG
//           </Button>
//         )
//       }
//       // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
//       // to build the toggle for expanding a row
//       if (data.row.canExpand) {
//         return (
//           <Button
//             type="button"
//             typeSize="medium"
//             icon={rowIsExpandedIcon}
//             buttonType={ButtonType.OutlinedAuxiliary}
//             onClick={() => data.row.toggleRowExpanded()}
//             revertOrientation
//           >
//             Applications
//           </Button>
//         )
//       }
//     },
//   },
// ]

// const dataWithSteps: WithStepsTableData[] = [
//   {
//     name: 'Cache cleaner',
//     rowType: 'row',
//     disabled: false,
//     subRows: [
//       {
//         name: 'www.petshop.com',
//         rowType: 'subRow',
//         disabled: false,
//         subRows: [],
//       },
//       {
//         name: 'www.bookstore.com',
//         rowType: 'subRow',
//         disabled: false,
//         subRows: [],
//       },
//     ],
//   },
// ]

// const customSubRowInjectionTableData = () => {
//   let output = `Install JS dependencies yarn\nRunning node v14.15.4 (npm v6.14.10)\nyarn install v1.22.5\n[1/4] Resolving packages...\n[2/4] Fetching packages...\ninfo fsevents@2.2.1: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.2.1" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@2.1.3: The platform "linux" is incompatible with this module.\ninfo "fsevents@2.1.3" is an optional dependency and failed compatibility check.\nExcluding it from installation.\ninfo fsevents@1.2.13: The platform "linux" is incompatible with this module.\ninfo "fsevents@1.2.13" is an optional dependency and failed compatibility check.\nExcluding it from installation.\n[3/4] Linking dependencies...\n[4/4] Building fresh packages...\nDone in 123.96s.\nInstall JS dependencies npm ci\nInstall JS dependencies npm install\n\nFront-end JS`
//   return <LoggerUtils text={output} />
// }

// const WithSteps = () => (
//   <Table<WithStepsTableData>
//     columns={columnsWithSteps}
//     data={dataWithSteps}
//     layout={radios(
//       'Layout',
//       { Default: 'default', Indented: 'indented' },
//       'indented'
//     )}
//     hoverColor="#f8f9ff"
//     customSubRowInjection={customSubRowInjectionTableData}
//   />
// )

// const StatusContent = styled.div`
//   display: flex;
//   align-items: center;
// `

// const IconContent = styled.div<IconContentProps>`
//   width: 13px;
//   height: 13px;
//   ${({ icon, revertOrientation }) => {
//     if (revertOrientation) {
//       return icon ? 'margin-left: 9px' : 'margin-left: 10px'
//     } else {
//       return icon ? 'margin-right: 9px' : 'margin-right: 10px'
//     }
//   }};
// `

// const STATUS_CONTENTS: Record<string, any> = {
//   failed: (
//     <StatusContent>
//       <IconContent>{iconLoader('error', 13, getColor('failed50'))}</IconContent>
//       <span>Failed</span>
//     </StatusContent>
//   ),
//   inProgress: (
//     <StatusContent>
//       <IconContent>
//         {iconLoader('lens', 13, getColor('progress50'))}
//       </IconContent>
//       <span>In progress</span>
//     </StatusContent>
//   ),
//   pending: (
//     <StatusContent>
//       <IconContent>{iconLoader('snooze', 13, getColor('gray50'))}</IconContent>
//       <span>Waiting</span>
//     </StatusContent>
//   ),
//   completed: (
//     <StatusContent>
//       <IconContent>
//         {iconLoader('checkCircle', 13, getColor('success50'))}
//       </IconContent>
//       <span>Success</span>
//     </StatusContent>
//   ),
// }

// const rowsWithActionStates: WithActionStatesData[] = [
//   {
//     name: 'www.application01.com',
//     icon: 'devices',
//     language: 'nodejs',
//     status: 'inProgress',
//     directory: '/public',
//     fixedLine: {
//       activated: true,
//       lineBackgroundColor: getColor('progress10'),
//       lineHoverColor: getColor('progress40'),
//     },
//   },
//   {
//     name: 'www.application02.com',
//     icon: 'devices',
//     language: 'golang',
//     status: 'failed',
//     directory: '/public',
//     fixedLine: {
//       activated: true,
//       lineBackgroundColor: getColor('failed10'),
//       lineHoverColor: getColor('failed40'),
//     },
//   },
//   {
//     name: 'www.application03.com',
//     icon: 'devices',
//     language: 'php',
//     status: 'completed',
//     directory: '/public',
//     fixedLine: {
//       activated: false,
//       lineHoverColor: getColor('success10'),
//     },
//   },
//   {
//     name: 'www.application04.com',
//     icon: 'devices',
//     language: 'java',
//     status: 'pending',
//     directory: '/public',
//     disabled: true,
//   },
// ]

// const columnsWithActionStates: Column<WithActionStatesData>[] = [
//   {
//     accessor: 'name',
//     Header: 'Name',
//     Cell: ({ row }: Cell<WithActionStatesData>) => {
//       return (
//         <CellWrapper
//           icon={row.original.icon}
//           value={row.original.name}
//           iconBackgroundColor={color(
//             'Icon background color',
//             getColor('primary')
//           )}
//         />
//       )
//     },
//   },
//   {
//     accessor: 'status',
//     Header: 'Status',
//     Cell: ({ row }: Cell<WithActionStatesData>) => {
//       return STATUS_CONTENTS[row.original.status]
//     },
//   },
//   {
//     accessor: 'language',
//     Header: 'Language',
//     Cell: (data: Cell<RowData>) => data.value || '—',
//   },
//   {
//     accessor: 'directory',
//     Header: 'Public Directory',
//     Cell: (data: Cell<RowData>) => data.value || '—',
//   },
//   {
//     accessor: 'actions',
//     Header: '',
//     Cell: (
//       <Grid>
//         <Button typeSize="medium">Deploy</Button>
//       </Grid>
//     ),
//   },
// ]

// const WithActionStates = () => (
//   <Table<WithActionStatesData>
//     columns={columnsWithActionStates}
//     data={rowsWithActionStates}
//     hoverColor={color('Hover Color', getColor('background'))}
//     disabledTable={boolean('Disabled table', false)}
//   />
// )

// storiesOf('Components/Table/Maximum size', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Loading', () => <Loading />)
//   .add('Empty', () => <Empty />)
//   .add('With checkbox', () => <WithCheckbox />)
//   .add('With tooltip', () => <WithTooltip />)
//   .add('With steps', () => <WithSteps />)
//   .add('With action states', () => <WithActionStates />)

// const MediumSizeTableDefaultWithCheckbox = () => {
//   const [checkedRows, setCheckedRows] = useState([])

//   const columnsMinimumTableDefalt: Column<MediumSizeTableRowData>[] = [
//     {
//       accessor: 'name',
//       Header: 'Servers name',
//       Cell: (data: Cell<MediumSizeTableRowData>) => {
//         return (
//           <CellWrapper
//             icon={data.value.icon}
//             value={data.value.value}
//             iconBackgroundColor={text('Icon background color', '#786efd')}
//           />
//         )
//       },
//     },
//     {
//       accessor: 'actions',
//       Header: (data: Cell<MediumSizeTableRowData>) => {
//         return (
//           <HeadCheckbox
//             data={data}
//             selected={checkedRows}
//             setSelected={setCheckedRows}
//           />
//         )
//       },
//       Cell: (data: Cell<MediumSizeTableRowData>) => {
//         return (
//           <RowCheckbox
//             data={data}
//             selected={checkedRows}
//             setSelected={setCheckedRows}
//           />
//         )
//       },
//     },
//   ]

//   const MediumSizeTableRowData: MediumSizeTableRowData[] = [
//     { name: { value: 'Machine 1', icon: 'aws' } },
//     { name: { value: 'Machine 2', icon: 'server' } },
//     { name: { value: 'Machine 3', icon: 'digitalOcean' } },
//   ]

//   return (
//     <Container>
//       <Table<MediumSizeTableRowData>
//         smallContainer
//         columns={columnsMinimumTableDefalt}
//         data={MediumSizeTableRowData}
//         hoverColor={text('Hover Color', '#f8f9ff')}
//       />
//     </Container>
//   )
// }

// const getColumnsMediumSizeTableRowData = (
//   checkedRows: string[],
//   setCheckedRows: any
// ): Column<MediumSizeTableRowData>[] => [
//   {
//     accessor: 'name',
//     Header: 'Servers name',
//     Cell: (data: Cell<MediumSizeTableRowData>) => {
//       return (
//         <CellWrapper
//           icon={data.value.icon}
//           value={data.value.value}
//           iconBackgroundColor={text('Color', '#786efd')}
//         />
//       )
//     },
//   },
//   {
//     accessor: 'actions',
//     Header: (data: Cell<MediumSizeTableRowData>) => (
//       <HeadCheckbox
//         data={data}
//         selected={checkedRows}
//         setSelected={setCheckedRows}
//       />
//     ),
//     Cell: (data: Cell<MediumSizeTableRowData>) => (
//       <RowCheckbox
//         data={data}
//         selected={checkedRows}
//         setSelected={setCheckedRows}
//       />
//     ),
//   },
// ]

// const MediumSizeTableLoading = () => {
//   const headers = [
//     { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
//     {
//       name: '',
//       rowVariation: RowVariation.ONE_BUTTON_EFFECT,
//       alignEnd: true,
//     },
//   ]

//   return (
//     <Container>
//       <LoadingTable cells={headers} lines={3} smallContainer />
//     </Container>
//   )
// }

// const MediumSizeTableEmpty = () => {
//   const [checkedRows, setCheckedRows] = useState([])

//   return (
//     <Container>
//       <Table<MediumSizeTableRowData>
//         smallContainer
//         columns={getColumnsMediumSizeTableRowData(checkedRows, setCheckedRows)}
//         data={[]}
//         hoverColor={getColor('background')}
//         skeletonImage={select('Empty image', optionsImage, EMPTY_APPLICATIONS)}
//         emptyTableMessage={text(
//           'Empty Table Message',
//           'You do not have any items created for this module. To create use the Add button above.'
//         )}
//       />
//     </Container>
//   )
// }

// storiesOf('Components/Table/Medium size', module)
//   .addDecorator(withKnobs)
//   .add('Default with checkbox', () => <MediumSizeTableDefaultWithCheckbox />)
//   .add('Loading', () => <MediumSizeTableLoading />)
//   .add('Empty', () => <MediumSizeTableEmpty />)

export {}
