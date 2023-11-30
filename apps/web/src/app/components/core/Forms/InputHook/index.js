import React from 'react'

import Tooltip from 'app/components/core/Tooltip'
import PropTypes from 'prop-types'

import {
  Container,
  Label,
  InputText,
  ErrorMessage,
  FlexBox,
  QuestionIcon,
} from './styled'
import { getColor } from 'src/helpers/theme'


function Input({
  className,
  label,
  inputref,
  error,
  tooltip,
  tooltipDescription,
  ...restProps
}) {
  return (
    <Container className={className}>
      <FlexBox>
        {label && <Label>{label}</Label>}
        {tooltip && (
          <Tooltip
            title={tooltipDescription}
            placement="bottom-end"
            styles={{
              backgroundColor: getColor('tailwind.gray.600'),
              color: getColor('white'),
            }}
          >
            <QuestionIcon />
          </Tooltip>
        )}
      </FlexBox>

      <InputText
        type="text"
        {...restProps}
        ref={inputref}
        hasError={Boolean(error)}
      />
      {Boolean(error) && <ErrorMessage error={error} />}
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
