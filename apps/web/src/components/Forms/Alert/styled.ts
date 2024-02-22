import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

type StyledProps = {
  type: string
}

const handleIconColor = (typeAlert: string) => {
  switch (typeAlert) {
    case 'error':
      return getColor('tailwind.red.500')
    case 'warning':
      return getColor('tailwind.yellow.400')
    case 'success':
      return getColor('tailwind.green.600')
  }
}

const handleColor = (typeAlert: string) => {
  switch (typeAlert) {
    case 'error':
      return getColor('tailwind.red.300')
    case 'warning':
      return getColor('tailwind.yellow.250')
    case 'success':
      return getColor('tailwind.green.300')
  }
}

const handleBackgroundColor = (typeAlert: string) => {
  switch (typeAlert) {
    case 'error':
      return getColor('tailwind.red.200')
    case 'warning':
      return getColor('tailwind.yellow.150')
    case 'success':
      return getColor('tailwind.green.150')
  }
}

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding-top: 42px;
  padding-bottom: 20px;
`

export const WrapperContent = styled.div<StyledProps>`
  display: flex;
  align-items: center;
  width: 100%;
  background-color: ${(props) => handleBackgroundColor(props.type)};
  color: ${(props) => handleColor(props.type)};
  border: 1px solid ${(props) => handleColor(props.type)};
  border-radius: 20px;
  padding: 9px 15px 8px;
`

export const Icon = styled.div<StyledProps>`
  height: 13px;
  width: 13px;
  padding: 0px;
  margin-right: 15px;
  color: ${(props) => handleIconColor(props.type)};
`

export const Label = styled.label`
  color: ${getColor('tailwind.blue.950')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  letter-spacing: 0;
  line-height: 1.5;
`
