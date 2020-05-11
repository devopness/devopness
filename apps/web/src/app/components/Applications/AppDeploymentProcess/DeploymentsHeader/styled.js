import styled, { keyframes } from 'styled-components'
import Grid from '@material-ui/core/Grid'

import Icon from 'app/components/core/icons/Github'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import { getPropsBackground, getColor } from 'app/helpers/theme'

const slide = props => {
  return keyframes`
    from {
      margin-left: ${((props.step - 1) / props.maxSteps) * 100}%;
    }
    to {
      margin-left: ${((props.step) / props.maxSteps) * 100}%;
    }
  `
}

const fadeInBackground = props => {
  return keyframes`
    from {
      background-color: ${props.isLoading ? getColor('primary') : 'white'};
    }
    to {
      background-color: ${!props.isLoading ? getColor('primary') : 'white'};
    }
  `
}

export const ContainerGrid = styled(Grid)`
  width: 100%;
  display: flex;
  flex: 1;
  align-items: center;
  max-height: 120px;
  box-shadow: inset 0px -4px 10px -8px;
  z-index: 1;
  background-color: ${props => getColor(props.background)}; 
  position: relative;
  border-radius: 10px 10px 0px 0px;
  box-sizing: border-box;
  transform: translateY(2px);
`

export const LeftHeader = styled.div`
    align-items: center;
    float: left;
    align-items: center;
    padding: 0.6em 1em;
    z-index: 3;
    color: ${getColor('white')};
    display: flex;
    flex: 1;
`
export const Button = styled(CoreButton)`
  margin: 2em 0;
`

export const Text = styled(CoreText)`
  text-align: left;
  color:${getColor('white')};
`

export const GithubIcon = styled(Icon)`
  color: ${getColor('primary')};
  border: 1px solid ${getPropsBackground('stroke')};
  border-radius: 50%;
  height: auto;
  padding: 5px;
  width: 3em !important;
  margin-right: 1em;
  background-color: white;
`

export const AnimationDiv = styled.div`
  position: absolute;
  display: flex;
  flex: 1;
  align-items: center;
  text-align: left;
  height: 100%;
  box-shadow: 'inset 0px -4px 10px -8px';
  animation: ${slide} 1s ease-in-out forwards,
  ${fadeInBackground} .8s ease-in-out forwards;
  left: 0;
  right: 0;
  border-radius: 0px 10px 0px 0px;
`
export const AnimatedImage = styled.img`
    height: 100%;
    z-index: 2;
    color: ${getColor('primary')};
`
export const ColoredDiv = styled.div`
  color: ${getColor('background')};
  background-color: ${getColor('background')};
  width: 100%;
`
