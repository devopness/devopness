import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { useForm } from 'react-hook-form'

import { FormBody, Input, Button, CancelButton } from './styled'

const Form = ({ handleClose, onDelete, labelDelete }) => {
  const { register, handleSubmit } = useForm()
  const [deletedTyped, setDeletedTyped] = useState(false)

  const onSubmit = () => {
    onDelete()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormBody>

        <Input
          name='delete'
          type='text'
          label={labelDelete || 'Type DELETE to confirm'}
          variant='outlined'
          placeholder='echo devopness rocks! '
          onChange={(ev) => setDeletedTyped(ev.target.value === 'DELETE')}
          inputref={register()}

        />

        <CancelButton
          variant='outlined'
          type='button'
          onClick={handleClose}
        >
          Cancel
        </CancelButton>

        <Button
          type='submit'
          disabled={!deletedTyped}
        >
          Delete
        </Button>
      </FormBody>
    </form>
  )
}

Form.propTypes = {
  onDelete: PropTypes.func,
  handleClose: PropTypes.func,
  labelDelete: PropTypes.string
}

export default Form
