import styled from 'styled-components'

import CoreText from 'app/components/core/Text'

import { getFont } from 'app/helpers/theme'

export const Container = styled.div`
  width: 100%;
`

export const Text = styled(CoreText)`
  text-align: center;

  &&& {
    font-family: ${getFont()};
    padding: 20px 40px;
  }
`
