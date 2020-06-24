import React from 'react'
import PropTypes from 'prop-types'
import iconLoader from 'app/helpers/iconLoader'

import {
  Wrapper,
  WrapperContent,
  Icon,
  Label
} from './styled'

const Alert = ({ type, alertDescription }) => {
  return (
    <Wrapper type={type} >
      <WrapperContent type={type} >
        <Icon type={type} >{iconLoader(type, 13)}</Icon>
        <Label type={type} >
          {alertDescription}
        </Label>
      </WrapperContent>
    </Wrapper>
  )
}

Alert.defaultProps = {
  type: '',
  alertDescription: ''
}

Alert.propTypes = {
  type: PropTypes.string,
  alertDescription: PropTypes.string
}

export default Alert
