import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'
import CoreText from 'app/components/core/Text'

import { getColor, mediaQueryUpTo } from 'app/helpers/theme'

export const Image = styled.img`
  border-radius:15px;
  border: 1px solid ${getColor('stroke')};
  max-height:157px;
`
export const ImageContainer = styled.div`
  padding-bottom:42px;
`

export const Text = styled(CoreText)`
  color: #ff3b80;
  padding-bottom: 63px;
`

export const Input = styled.input`
  width: 100%;
  display: none;
`

export const Button = styled(CoreButton)`
  font-size: 16px;
  ${mediaQueryUpTo('large', ` font-size: 14px;`)};
`

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 430px;
  align-self: center;
`

export const ControlsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 1em;

  & button {
    min-width: 145px;
  }
`

export const Container = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  flex-direction: column;
`
