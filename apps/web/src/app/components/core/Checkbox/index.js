import React from 'react'
import PropTypes from 'prop-types'

import {
  CheckboxContainer,
  HiddenCheckbox,
  StyledCheckbox,
  Icon,
} from './styled'

const Checkbox = ({ className, checked, callback, ...props }) => {
  return (
    <CheckboxContainer
      className={className}
      onClick={() => callback && callback()}
    >
      <HiddenCheckbox checked={checked} {...props} />
      <StyledCheckbox checked={checked}>
        <Icon viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12" />
        </Icon>
      </StyledCheckbox>
    </CheckboxContainer>
  )
}

Checkbox.propTypes = {
  className: PropTypes.string,
  checked: PropTypes.bool,
  callback: PropTypes.func,
}

export default Checkbox
