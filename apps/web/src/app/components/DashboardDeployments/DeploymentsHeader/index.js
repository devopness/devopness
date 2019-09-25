import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, Button } from './styled'

const DialogContainer = ({ stage, onDeployClick, ...restProps }) => {
  return (
    <ContainerGrid {...restProps}>
      {/* TODO: use grid to better mobile */}
      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          plantaz/devopness
          <Text color='secondary'>
            Branch MASTER
          </Text>
        </Text>
      </div>

      <Button onClick={onDeployClick}>
        Deploy
      </Button>
    </ContainerGrid>
  )
}

DialogContainer.propTypes = {
  stage: PropTypes.string,
  onDeployClick: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
}

export default DialogContainer
