// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, text, boolean } from '@storybook/addon-knobs'

// import Container from '../Container'
// import SelectCustom, { OptionProps } from '.'
// import Label from '../Label'

// export const Default = () => {
//   const options: OptionProps[] = [
//     {
//       value: 'Fix/DFE_462-Change-application',
//       iconNameLabel: 'branch',
//       iconNameLabelDescription: 'commit',
//       label:
//         'Fix/DFE_462-Change-application-terms-lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun',
//       labelDescription: 'bdf1ab7e enhc.: Changes:',
//     },
//     {
//       value: 'enh/dgf-991_breadcrumb-home-crumb',
//       iconNameLabel: 'branch',
//       iconNameLabelDescription: 'commit',
//       label: 'enh/dgf-991_breadcrumb-home-crumb',
//       labelDescription:
//         '(bdf1ab7e) enhc.: Changes: lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun',
//     },
//     {
//       value: 'enh/DGF-662-storybook_dynamic-error-return',
//       iconNameLabel: 'branch',
//       iconNameLabelDescription: 'commit',
//       label: 'enh/DGF-662-storybook_dynamic-error-return',
//       labelDescription: '(bdf1ab7e) enhc.: Changes:',
//     },
//   ]

//   return (
//     <Container>
//       <Label value={text('Label', 'Select a Branch')} />
//       <SelectCustom
//         name="select-custom-name"
//         options={options}
//         hideFirstIcon={boolean('Hide Fisrt Icon', false)}
//         hideSecondIcon={boolean('Hide Second Icon', false)}
//         disabled={boolean('Disabled', false)}
//         readOnly={boolean('Read only', false)}
//       />
//     </Container>
//   )
// }

// export const SelectError = () => {
//   const withErrorState = boolean('Error State', true)
//   const defaultError = {
//     type: 'required',
//     message: text('Error message', '*You need to fill thes field'),
//   }

//   return (
//     <Container>
//       <Label value={text('Label', 'Select a Branch')} />
//       <SelectCustom
//         name="select-custom-name"
//         options={[]}
//         placeholder="Select..."
//         error={withErrorState ? defaultError : undefined}
//       />
//     </Container>
//   )
// }

// export const SelectLoading = () => {
//   const withLoadingState = boolean('Loading', true)

//   return (
//     <Container>
//       <Label value={text('Label', 'Select a Branch')} />
//       <SelectCustom
//         name="select-custom-name"
//         options={[]}
//         isLoading={withLoadingState}
//       />
//     </Container>
//   )
// }

// export const SelectHelp = () => (
//   <Container>
//     <Label
//       value={text('Label', 'Select a Branch')}
//       help={boolean('Help ', true)}
//       helpValue={text('Tooltip Text', 'Help here!')}
//     />
//     <SelectCustom name="select-custom-name" options={[]} />
//   </Container>
// )

// storiesOf('Forms/Select-Custom', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('SelectError', () => <SelectError />)
//   .add('SelectLoading', () => <SelectLoading />)
//   .add('SelectHelp', () => <SelectHelp />)

export {}
