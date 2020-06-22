import React from 'react'
import PropTypes from 'prop-types'

import { getColor } from 'app/helpers/theme'
import Tooltip from 'app/components/core/Tooltip'

import {
  Container,
  Label,
  InputText,
  ErrorMessage,
  FlexBox,
  QuestionIcon
} from './styled'

const Input = ({ className,
  label, inputref, error, tooltip, tooltipDescription, ...restProps }) => {
  return (
    <Container className={className}>
      <FlexBox>
        {label && <Label>{label}</Label>}
        {tooltip && (
          <Tooltip
            title={tooltipDescription}
            placement={'bottom-end'}
            simpleText
            styles={{
              backgroundColor: getColor('darkGray'),
              color: getColor('white'),
            }}
          >
            <QuestionIcon />
          </Tooltip>
        )}
      </FlexBox>

      <InputText type='text' {...restProps} ref={inputref} hasError={Boolean(error)} />
      {Boolean(error) &&
        <ErrorMessage error={error} name={restProps.name} />
      }
    </Container>
  )
}

Input.propTypes = {
  label: PropTypes.string,
  tooltip: PropTypes.boolean,
  tooltipDescription: PropTypes.string,
  className: PropTypes.string,
  inputref: PropTypes.func,
  error: PropTypes.object,
}

export default Input
