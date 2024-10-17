import React from 'react'

import { getColor } from 'src/helpers/theme'

import Loader from 'src/app/components/core/Loader'

import { Wrapper, BoxLoader } from './styled'

export default () => (
  <Wrapper>
    <BoxLoader>
      <Loader
        variant="circleBubble"
        color={getColor('purple.800')}
        size={5}
        text=""
      />
    </BoxLoader>
  </Wrapper>
)
