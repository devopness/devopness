import React from 'react'
import PropTypes from 'prop-types'

import Select from 'app/components/core/SelectHook'
import Input from '../../../../../components/Forms/InputHook'

import { useForm, Controller } from 'react-hook-form'

import { Button, FormContainer } from '../styled'

export const SELF_HOSTED = 'self-hosted'

export const options = [
  { label: 'Self Hosted (vps)', value: SELF_HOSTED },
]

const DATA_KEY = 'credentials'

const Form = (props) => {
  const onSubmit = (values) => {
    props.addData({
      [DATA_KEY]: values
    })
    props.nextStep()
  }

  const { register, handleSubmit, control, errors } = useForm()

  return (
    <FormContainer >
      <form onSubmit={handleSubmit(onSubmit)}>

        <Controller
          as={<Select />}
          name='provider'
          label='What is your provider?'
          control={control}
          options={options}
          error={errors?.provider}
          rules={{ required: true }}
        />

        <Input
          name='ip_address'
          type='text'
          label='Public IP Address'
          variant='outlined'
          placeholder='e.g: 188.1.2.3'
          error={errors?.ip_address}
          inputref={register({ required: true })}
        />

        <Input
          name='ssh_port'
          type='text'
          label='SSH port'
          variant='outlined'
          placeholder='22'
          error={errors?.ssh_port}
          inputref={register({ required: true })}
        />

        <Button type='submit'>
          Next
        </Button>
      </form>
    </FormContainer>
  )
}

Form.propTypes = {
  nextStep: PropTypes.func,
  addData: PropTypes.func,
}

export default Form
