import styled from 'styled-components'
import { CircularProgressbar as ProgressBar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

import Text from '../../../../../app/components/core/Text'
import ButtonCore from '../../../../../app/components/core/Button'

import { getColor, mediaQueryUpTo } from '../../../../../app/helpers/theme'

export const ContentFlex = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 200px auto 100px;
  grid-row-gap: 15px;
`

export const ProgressBarContainer = styled.div`
  grid-row: 1 / 2;
  position: relative;
`

export const CircularProgressBar = styled(ProgressBar)`
  &&& {
    width: 200px;
    height: 200px;
    top: 5px;
    right: 50%;
    position: absolute;
    transform: translateX(50%);
  }
`

export const Img = styled.img`
  &&& {
    width: 180px;
    height: 180px;
    right: 50%;
    position: absolute;
    margin-top: 15px;
    transform: translateX(50%);
  }
`

export const TextDescription = styled(Text)`
  grid-row: 2 / 3;
  color: ${getColor('secondary')};

  && {
    text-align: center;
    font-weight: 400;
    font-size: 1.3em;
    ${mediaQueryUpTo('xLarge', `font-size: 1.1em;`)}
    ${mediaQueryUpTo('large', `font-size: 0.9em;`)}
  }
`

export const ContentButton = styled.div`
  grid-row: 3 / 4;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const Button = styled(ButtonCore)`
  width: 60%;
  height: 40px;
`
