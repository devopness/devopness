import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import spaceship from 'assets/images/devopness_spaceship.gif'

import { PageContainer } from './styled'

const Loader = ({ text = 'Loading...' }) => (
  <PageContainer>
    <div>
      <img src={spaceship} alt="Loading..." />
      <Text>{text}</Text>
    </div>
  </PageContainer>
)

Loader.propTypes = {
  text: PropTypes.string,
}

export default Loader
