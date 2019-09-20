import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import Button from 'app/components/core/Button'

import { NoStateContainer } from './styled'

const NoState = ({
  src,
  text,
  buttonText,
  handleClick,
}) => {
  return (
    <NoStateContainer>
      <div>
        <img src={src} alt={text} />

        <Text>{text}</Text>

        <Button onClick={handleClick}>
          {buttonText}
        </Button>
      </div>
    </NoStateContainer>
  )
}

NoState.propTypes = {
  src: PropTypes.string.isRequired,
  text: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
    PropTypes.object,
  ]).isRequired,
  buttonText: PropTypes.string.isRequired,
  handleClick: PropTypes.func.isRequired,
}

export default NoState
