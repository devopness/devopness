// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'

// import Container from '../Container'
// import Select from '.'
// import Label from '../Label'

// export const Default = () => (
//   <Container>
//     <Label value={text('Label', 'Providers')} />
//     <Select
//       name="select-name"
//       publicStyle={{
//         fontStyleValue: text('value font style', 'normal'),
//         fontStylePlaceholder: text('Placeholder font style', 'normal'),
//       }}
//       options={[
//         { value: 'GitHub', label: 'GitHub' },
//         { value: 'Gitlab', label: 'Gitlab' },
//         { value: 'Bitbucket', label: 'Bitbucket' },
//       ]}
//       placeholder={text('Placeholder', 'Select...')}
//       disabled={boolean('Disabled', false)}
//       readOnly={boolean('Read only', false)}
//     />
//   </Container>
// )

// export const SelectError = () => {
//   const defaultError = {
//     type: 'required',
//     message: text('Error message', '*You need to fill this field'),
//   }

//   return (
//     <Container>
//       <Label value={text('Label', 'Providers')} />
//       <Select
//         name="select-name"
//         options={[]}
//         placeholder="Select..."
//         error={defaultError}
//       />
//     </Container>
//   )
// }

// export const SelectIcon = () => (
//   <Container>
//     <Label value={text('Label', 'Providers')} />
//     <Select
//       name="select-name"
//       options={[
//         { icon: 'github', value: 'GitHub', label: 'GitHub' },
//         { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
//         { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' },
//       ]}
//       placeholder="Select..."
//     />
//   </Container>
// )

// export const SelectLoading = () => {
//   const withLoadingState = boolean('Loading', true)

//   return (
//     <Container>
//       <Label value={text('Label', 'Providers')} />
//       <Select
//         name="select-name"
//         options={[]}
//         placeholder="Select..."
//         isLoading={withLoadingState}
//       />
//     </Container>
//   )
// }

// export const SelectHelp = () => (
//   <Container>
//     <Label
//       value={text('Label', 'Providers')}
//       help={boolean('Help ', true)}
//       helpValue={text('Tooltip Text', 'Help here!')}
//     />
//     <Select name="select-name" options={[]} placeholder="Select..." />
//   </Container>
// )

// const createLinkIcons = ['add', 'connect', 'launch', 'edit', 'settings']

// export const SelectCreateLink = () => (
//   <Container>
//     <Label value={text('Label', 'Providers')} />
//     <Select
//       name="select-name"
//       options={[
//         { icon: 'github', value: 'GitHub', label: 'GitHub' },
//         { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
//         { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' },
//         {
//           icon: select('Create link Icon', createLinkIcons, 'add'),
//           value: 'Connect a new source provider account',
//           label: text(
//             'Create Link Name',
//             'Connect a new source provider account'
//           ),
//           isCreateLink: true,
//         },
//       ]}
//       placeholder={text('Placeholder', 'Select...')}
//       disabled={boolean('Disabled', false)}
//       readOnly={boolean('Read only', true)}
//     />
//   </Container>
// )

// storiesOf('Forms/Selects', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('SelectError', () => <SelectError />)
//   .add('SelectIcon', () => <SelectIcon />)
//   .add('SelectLoading', () => <SelectLoading />)
//   .add('SelectHelp', () => <SelectHelp />)
//   .add('SelectCreateLink', () => <SelectCreateLink />)

export {}
