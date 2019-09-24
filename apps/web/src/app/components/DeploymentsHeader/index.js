import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, Button } from './styled'

const DialogContainer = ({ stage }) => {
  return (
    <ContainerGrid>

      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          plantaz/devopness
          <Text color='secondary'>
            Branch MASTER
          </Text>
        </Text>
      </div>

      <Button>
        Deploy
      </Button>
    </ContainerGrid>
  )
}

DialogContainer.propTypes = {
  stage: PropTypes.string,
}

export default DialogContainer
