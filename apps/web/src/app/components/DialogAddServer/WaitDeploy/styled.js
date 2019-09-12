import styled, { css } from 'styled-components'
import { BarLoader, CometSpinLoader } from 'react-css-loaders'
import { CircularProgressbar as ProgressBar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

import { Step as CoreStep, Header as CoreHeader } from '../styled'

import { getFont, getColor } from 'app/helpers/theme'

const loaderMargin = css`
  &&& {
    margin: 20px;
  }
`

export const Loader = styled(BarLoader)`
  ${loaderMargin}
`

export const CircleLoader = styled(CometSpinLoader)`
  ${loaderMargin}
`

export const Step = styled(CoreStep)`
  padding-bottom: 20px;
`

export const Header = styled(CoreHeader)`
  padding-bottom: 20px;
`

export const ProgressBarContainer = styled.div`
  position: relative;
  height: 200px;

  & > img {
    width: 185px;
    padding: 0;
  }
`
export const CircularProgressBar = styled(ProgressBar)`
  width: 200px;
  height: 200px;
  margin-bottom: -200px;
`

export const WaitContainer = styled.div`
  display: flex;
  height: 42px;
  justify-content: center;
  align-items: center;
`

export const CodeDiv = styled.div`
  font-family: ${getFont()};
  background-color:  ${getColor('inputFontColor')};
  word-wrap: break-word;
  margin-top: 60px;
`
