import React, { useState } from 'react'

import { storiesOf } from '@storybook/react'
import { withKnobs, text, boolean, button } from '@storybook/addon-knobs'

import Container from '../Container'
import SelectCustom from '.'
import Label from '../Label'

export const Default = () => {
  const newBranch = text('insert Branch', 'Master')
  const newCommit = text('insert Commit', '(bdf1ab7e)')
  const [options, setOptions] = useState([
    {value: 'Fix/DFE_462-Change-application', branch: 'Fix/DFE_462-Change-application-terms-lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun', commit: 'bdf1ab7e enhc.: Changes:'},
    {value: 'enh/dgf-991_breadcrumb-home-crumb', branch: 'enh/dgf-991_breadcrumb-home-crumb', commit: '(bdf1ab7e) enhc.: Changes: lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun'},
    {value: 'enh/DGF-662-storybook_dynamic-error-return', branch: 'enh/DGF-662-storybook_dynamic-error-return', commit: '(bdf1ab7e) enhc.: Changes:'},
  ])
  const addOption = button('Insert Item', ()=>{
    setOptions([...options, {value:newBranch, branch: newBranch, commit: newCommit}])
  })
  const deleteOption = button('Delete Last Item', ()=>{
    setOptions([...options.splice(0,(options.length-1))])
  })
  return(
  <Container>
    <Label value={text('Label', 'Select a Branch')} />
    <SelectCustom
      options={options}
      isDisabled={boolean('Disabled', false)}
      hideFirstIcon={boolean('Hide Fisrt Icon', false)}
      hideSecondIcon={boolean('Hide Second Icon', false)}
    />
  </Container>
  )
}

export const SelectError = () => {
  const withErrorState = boolean('Error State', true)
  const defaultError = {
    type: 'required',
    message: text('Error message', '*You need to fill thes field')
  }

  return (
    <Container>
      <Label value={text('Label', 'Select a Branch')} />
      <SelectCustom
        options={[]}
        placeholder='Select...'
        error={withErrorState && defaultError}
      />
    </Container>
  )
}

export const SelectLoading = () => {
  const withLoadingState = boolean('Loading', true)

  return (
    <Container>
      <Label value={text('Label', 'Select a Branch')} />
      <SelectCustom
        options={[]}
        isLoading={withLoadingState}
      />
    </Container>
  )
}

export const SelectHelp = () => (
  <Container>
    <Label value={text('Label', 'Select a Branch')} help={boolean('Help ', true)} helpValue={text('Tooltip Text', 'Help here!')} />
    <SelectCustom
      options={[]}
    />
  </Container>
)

storiesOf('Forms/Select-Custom', module)
  .addDecorator(withKnobs)
  .add('Default', () => <Default />)
  .add('SelectError', () => <SelectError />)
  .add('SelectLoading', () => <SelectLoading />)
  .add('SelectHelp', () => <SelectHelp />)
