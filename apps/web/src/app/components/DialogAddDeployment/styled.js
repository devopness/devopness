import styled from 'styled-components'

import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import { getFont, mediaQueryUpTo } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  flex: 1;
`
export const FormContainer = styled.div`
  margin: 0 auto;
`

export const GridContainer = styled.div`
  ${mediaQueryUpTo('xSmall', `
    margin-top: 2em;
  `)}
`

export const Button = styled(CoreButton)`
  margin: 2em 0;

  ${mediaQueryUpTo('xSmall', `
    margin: 10px 0;
    width: 100%;
  `)}
`

export const Text = styled(CoreText)`
  text-align: center;

  &&& {
    font-family: ${getFont()};
    padding: 20px 40px;
  }
`
