import React from 'react'
import PropTypes from 'prop-types'

import Button from 'app/components/core/Button'

import {
  ControlContainer,
} from './styled'

const ActionsControl = ({ onConfirm, onCancel, isInvalidForm }) => {
  console.log(isInvalidForm)

  return (
    <ControlContainer>

      {
        onCancel &&
        <Button onClick={onCancel}>
          CANCEL
        </Button>
      }

      {
        onConfirm &&
        <Button onClick={onConfirm} disabled={isInvalidForm}>
          CONFIRM
        </Button>
      }

    </ControlContainer>
  )
}
ActionsControl.propTypes = {
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  isInvalidForm: PropTypes.bool,
}

export default ActionsControl
