import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import tetris from 'assets/images/tetris-loader.gif'

import { PageContainer } from './styled'

const Loader = ({ text, variant }) => (
  <PageContainer>
    <div>
      <img src={tetris} alt='Loading...' />

      <Text>
        {text}
      </Text>
    </div>
  </PageContainer>
)

Loader.propTypes = {
  variant: PropTypes.string,
  text: PropTypes.string,
}
Loader.defaultProps = {
  text: 'Loading...',
}

export default Loader
