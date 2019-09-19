import styled, { css } from 'styled-components'
import { CometSpinLoader } from 'react-css-loaders'
import Text from 'app/components/core/Text'

import { Step as CoreStep, Header as CoreHeader } from '../styled'

const loaderMargin = css`
  &&& {
    margin: 20px;
  }
`

const CircleLoader = styled(CometSpinLoader)`
  ${loaderMargin}
`

const Step = styled(CoreStep)`
  padding-bottom: 20px;
`

const Header = styled(CoreHeader)`
  padding-bottom: 20px;
`

const WaitContainer = styled.div`
  display: flex;
  height: 42px;
  justify-content: center;
  align-items: center;
`
export {
  Text,
  Step,
  Header,
  CircleLoader,
  WaitContainer,
  loaderMargin,
}
