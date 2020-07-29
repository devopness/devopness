import React from 'react'
import PropTypes from 'prop-types'

import { useForm } from 'react-hook-form'

import {
  Input,
  Label
} from '../../../../../components/Forms'

import { Button, FormContainer } from '../styled'

const DATA_KEY = 'serverSpecs'

const Form = (props) => {
  const { register, handleSubmit, errors } = useForm()

  const onSubmit = (values) => {
    props.addData({
      [DATA_KEY]: values
    })
    props.nextStep()
  }

  return (
    <FormContainer >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Label value='Server name' />
        <Input
          name='name'
          type='text'
          variant='outlined'
          placeholder='name your server! '
          error={errors?.name}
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
