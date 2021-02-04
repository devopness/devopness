import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import tetris from 'assets/images/tetris-loader.gif'

import { PageContainer } from './styled'

const Loader = ({ text = 'Loading...' }) => (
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
  text: PropTypes.string,
}

export default Loader
