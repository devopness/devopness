import React from 'react'
import PropTypes from 'prop-types'

import {
  Input,
  Text,
  Label,
  TextArea
} from '../../../components/Forms'

const BuildingStep = ({ useFormContext }) => {
  const { register, errors } = useFormContext()

  return (<>
    <Text
      title={`Simple and centralized management of your team's SSH access`}
      subTitle={`
        With Devopness, you can manage the SSH keys
        in an uncomplicated way by adding or removing users
        access to one or many servers with a single command.
      `}
    />

    <Label value='Name' />
    <Input
      type='text'
      key='name'
      name='name'
      placeholder='Ex: MacBook'

      variant='outlined'
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Label
      value='Public SSH key'
      help
      helpValue={`
        “Devopness is working to support the most populars
        cryptosystem keys types, for now we are are supporting RSA and DSA.”
      `}
    />
    <TextArea
      type='text'
      key='public_key'
      name='public_key'
      placeholder='Add your public key'
      variant='outlined'
      error={errors?.public_key}
      inputref={register({ required: true })}
    />
  </>)
}

BuildingStep.propTypes = {
  useFormContext: PropTypes.any,
}

export default BuildingStep
