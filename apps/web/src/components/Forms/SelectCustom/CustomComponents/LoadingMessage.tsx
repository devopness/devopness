import React from 'react'

import { Loader } from '@devopness/ui-react'

import { Wrapper, BoxLoader } from './styled'
import { getColor } from 'src/helpers/theme'

export default () => (
  <Wrapper>
    <BoxLoader>
      <Loader
        variant="ring"
        color={getColor('purple.800')}
        size={30}
        text=""
      />
    </BoxLoader>
  </Wrapper>
)
