import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, Button } from './styled'

const DialogContainer = ({ stage, handleDeployClick, ...restProps }) => {
  return (
    <ContainerGrid {...restProps}>

      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          plantaz/devopness
          <Text color='secondary'>
            Branch MASTER
          </Text>
        </Text>
      </div>

      <Button onClick={handleDeployClick}>
        Deploy
      </Button>
    </ContainerGrid>
  )
}

DialogContainer.propTypes = {
  stage: PropTypes.string,
  handleDeployClick: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
}

export default DialogContainer
