import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'
import CoreText from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const Image = styled.img`
  width: 200px;
  height: 200px;
  margin: 0 auto;
`

export const Text = styled(CoreText)`
  color: ${getColor('error')};
  &&& {
    margin: 40px;
  }
`

export const Input = styled.input`
  width: 100%;
  display: none;
`

export const Button = styled(CoreButton)`
  margin: 20px;
`

export const Container = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  padding: 20px 40px;
`
