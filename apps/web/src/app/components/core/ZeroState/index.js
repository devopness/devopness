import React from 'react'
import PropTypes from 'prop-types'

import Button from 'app/components/core/Button'

import { NoStateContainer, NoStateText as Text } from './styled'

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

        <Text color='secondary'>{text}</Text>

        {buttonText &&
          <Button onClick={handleClick}>
            {buttonText}
          </Button>
        }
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
  buttonText: PropTypes.string,
  handleClick: PropTypes.func,
}

export default NoState
