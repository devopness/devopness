import styled from 'styled-components'

import { getPropsColor, getPropsBackground, getFont, getColor } from 'src/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${getFont('robotoMontserrat')};
  text-align: left;

  & label {
    color: ${getPropsColor('secondary')};
    padding: 14px 0 10px
  }

  & textarea {
    resize: none;
    color: ${getPropsColor('secondary')};
    font-family: ${getFont('robotoMontserrat')};
    background: ${({ hasError }) => getColor(!hasError ? 'background' : 'stroke')};
    border: 2px solid ${({ hasError }) => getColor(!hasError ? 'stroke' : 'error')};
    font-size: .8em;
    border-radius: 20px 20px;
    padding: 10px 20px;

    &:hover, &:focus {
      outline: none;
      border-color: ${getPropsBackground('primary')};
    }

    &::placeholder {
      color: ${getPropsColor('secondaryVariant')};
    }
  }

`
