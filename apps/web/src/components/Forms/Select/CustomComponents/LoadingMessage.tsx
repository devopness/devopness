import { Loader } from '@devopness/ui-react'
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
