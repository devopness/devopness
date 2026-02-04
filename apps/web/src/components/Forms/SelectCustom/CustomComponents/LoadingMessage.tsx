'use client'

import Loader from 'src/app/_components/Loader'
import { getColor } from 'src/helpers/theme'

import { BoxLoader, Wrapper } from './styled'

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
