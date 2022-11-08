import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import PropTypes from 'prop-types'

import {
  FormBody,
  Button,
  CancelButton,
  InputStyled,
  LabelStyled,
} from './styled'

const Form = ({ handleClose, onDelete, labelDelete }) => {
  const { register, handleSubmit } = useForm()
  const [deletedTyped, setDeletedTyped] = useState(false)

  const onSubmit = () => {
    onDelete()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormBody>
        <LabelStyled
          className="translate"
          value={labelDelete || 'Type DELETE to confirm'}
        />
        <InputStyled
          className="translate"
          name="delete"
          type="text"
          variant="outlined"
          placeholder="Type DELETE"
          onChange={(ev) => setDeletedTyped(ev.target.value === 'DELETE')}
          inputref={register()}
        />
        <CancelButton
          className="translate"
          variant="outlined"
          type="button"
          onClick={(event) => handleClose(event)}
        >
          Cancel
        </CancelButton>
        <Button type="submit" disabled={!deletedTyped}>
          Delete
        </Button>
      </FormBody>
    </form>
  )
}

Form.propTypes = {
  onDelete: PropTypes.func,
  handleClose: PropTypes.func,
  labelDelete: PropTypes.string,
}

export default Form
