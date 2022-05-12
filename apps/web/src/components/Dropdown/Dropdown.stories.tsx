// import React from 'react'
// import { Cell, Column } from 'react-table'
// import { action } from '@storybook/addon-actions'
// import { withKnobs, radios } from '@storybook/addon-knobs'
// import { storiesOf } from '@storybook/react'

// import Table from '../../components/Table'

// import Dropdown, { Variation, DropdownOption } from '.'

// import { Grid, Wrapper } from './styled'
// import { getMiniCardBackground } from '../../helpers/theme'
// import { ButtonType } from '../Button'

// const options: DropdownOption[] = [
//   {
//     label: 'Bitbucket',
//     icon: { name: 'bitbucket' },
//     onClick: action('clicked')
//   },
//   {
//     label: 'GitLab',
//     icon: { name: 'gitlab' },
//     onClick: action('clicked')
//   },
//   {
//     label: 'GitHub',
//     icon: { name: 'github' },
//     onClick: action('clicked')
//   },
// ]

// export const Default = () => (
//   <Grid>
//     <Wrapper>
//       <Dropdown
//         id='default-dropdown'
//         items={options}
//         variation={Variation.DefaultButton}
//         label='ADD SOURCE PROVIDER'
//         buttonProps={{ revertOrientation: true }}
//         anchorOrigin={{
//           vertical: 'bottom',
//           horizontal: 'left',
//         }}
//       />
//     </Wrapper>
//   </Grid>
// )

// const optionsWithGroup: DropdownOption[] = [
//   { brokenSequence: false, label: 'Bitbucket', badge: { bgColor: getMiniCardBackground(0) }, onClick: action('clicked') },
//   { brokenSequence: false, label: 'GitLab', badge: { bgColor: getMiniCardBackground(1) }, onClick: action('clicked') },
//   { brokenSequence: true, label: 'Add Source Provider', onClick: action('clicked') },
// ]

// export const DropdownGroup = () => {
//   const typeOrientationDefault = 'left'
//   const optionsOrientation: Record<string | number, number | 'left' | 'right' | 'center'> = {
//     'default': 0,
//     'left': 'left',
//     'right': 'right',
//     'center': 'center'
//   }
//   const orientationDropdown = radios<number | 'left' | 'right' | 'center'>('Orientation', optionsOrientation, typeOrientationDefault)

//   return (
//     <Grid>
//       <Wrapper>
//         <Dropdown
//           id='default-dropdown'
//           items={optionsWithGroup}
//           variation={Variation.DefaultButton}
//           label='SOURCE PROVIDERS'
//           buttonProps={{ revertOrientation: true }}
//           anchorOrigin={{
//             vertical: 'bottom',
//             horizontal: orientationDropdown,
//           }}
//           transformOrigin={{
//             vertical: 'top',
//             horizontal: orientationDropdown,
//           }}
//         />
//       </Wrapper>
//     </Grid>
//   )
// }

// interface DropdownInTableData {
//   data_id: number;
//   name: string;
//   framework: string;
//   lang: string;
//   directory: string;
// }

// export const DropdownInTable = () => {
//   const rows: DropdownInTableData[] = [
//     { data_id: 1, name: 'value.com.br', framework: 'none', lang: 'nodejs', directory: '/public' },
//     { data_id: 2, name: 'domain.com.br', framework: 'none', lang: 'golang', directory: '/public' },
//     { data_id: 3, name: 'address.org', framework: 'none', lang: 'ruby', directory: '/public' },
//   ]

//   const columns: Column<DropdownInTableData>[] = [
//     { accessor: 'name', Header: 'Name', Cell: (data: Cell<DropdownInTableData>) => (data.value || '—') },
//     { accessor: 'framework', Header: 'Framework', Cell: (data: Cell<DropdownInTableData>) => (data.value || '—') },
//     { accessor: 'lang', Header: 'Language', Cell: (data: Cell<DropdownInTableData>) => (data.value || '—') },
//     {
//       accessor: 'data_id',
//       Header: 'Providers',
//       Cell: () => (
//         <Dropdown
//           id='table-dropdown'
//           items={options}
//           variation={Variation.DefaultButton}
//           buttonProps={{
//             buttonType: ButtonType.OutlinedAuxiliary,
//             revertOrientation: true
//           }}
//           label='Actions'
//           anchorOrigin={{
//             vertical: 'bottom',
//             horizontal: 'left',
//           }}
//         />
//       )
//     },
//     { accessor: 'directory', Header: 'Public Directory' },
//   ]

//   return (
//     <Table<DropdownInTableData>
//       data={rows}
//       columns={columns}
//       color='#786efd'
//       hoverColor='#f8f9ff'
//     />
//   )
// }

// storiesOf('Dropdown', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('DropdownGroup', () => <DropdownGroup />)
//   .add('Dropdown Table', () => <DropdownInTable />)

export {}
