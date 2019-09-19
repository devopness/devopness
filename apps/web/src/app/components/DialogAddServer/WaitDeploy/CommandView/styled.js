import styled from 'styled-components'
import { BarLoader } from 'react-css-loaders'

import { loaderMargin, WaitContainer } from '../styled'

const Loader = styled(BarLoader)`
  ${loaderMargin}
`

export {
  Loader,
  WaitContainer,
}
