import styled from 'styled-components'

import { getPropsBackground } from 'app/helpers/theme'

import CoreCard from 'app/components/core/Card'
import CoreText from 'app/components/core/Text'

export const Container = styled.div`
  &&& {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 480px;
    max-height: 600px;
  }
`

export const RightAction = styled.div`
  display: inline;
  float: right;
`

export const Card = styled(CoreCard)`
  &&& {
    flex: 11;
    background-color: ${getPropsBackground('white')};
    display: flex;
    position: relative;
    padding: 0;
    overflow: hidden;
  }
`

export const Text = styled(CoreText)`
  &&& {
    flex: 1;
    padding: 10px 0;
    font-weight: bold;
  }
`
