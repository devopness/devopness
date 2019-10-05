import styled from 'styled-components'

import { getColor, mediaQueryUpTo } from 'app/helpers/theme'
import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreHeader from 'app/components/core/Header'
import Text from 'app/components/core/Text'
import BaseButtom from 'app/components/core/Button'
import Grid from '@material-ui/core/Grid'

export const Dialog = styled(CoreDialog)`
  position: relative;
  
  &&& {
      width: ${props => !props.fullScreen && 1028}px;
      height: ${props => !props.fullScreen && 720}px;
      max-width: ${props => !props.fullScreen && 'unset'};
      overflow: ${props => !props.fullScreen ? 'hidden' : 'visible'};
    }
`

export const ContainerGrid = styled(Grid)`
  text-align: center;
  margin: 0 auto;
  position: absolute;
  overflow: hidden;
  z-index: 2;
  right: 0;
  left: 0;
  top: 60px;
  bottom: 0;

  & img {
    margin-top: 20px;
    width: 120px;
    height: 120px;
  }
`

export const Header = styled(CoreHeader)`
  font-size: 4em;
  font-weight: bold;
  text-align: center;
  color: ${getColor('background')};
  max-width: none;
  margin-bottom: 0.25em;

  ${mediaQueryUpTo('medium', `font-size: 2.4em`)};
`

export const SubText = styled(Text)`
  font-size: 36px;
  color: black;
  font-weight: bold;
  text-align: center;

  &&& {
    ${mediaQueryUpTo('medium', `font-size: 0.7em`)};
  }
`

export const Buttom = styled(BaseButtom)`
  color: ${getColor('white')};
  text-align: center;
  margin-top: 30px;
  min-width: 300px;
`

export const VideoContainer = styled.div`
  position: relative;
  height: 720px;
  width: ${props => props.fullScreen ? 'unset' : 1280}px;
  overflow: hidden;

  & video {
    display: block;
    position: absolute;
    left: 40%;
    top: 50%;
    width: 1280px;
    transform: translate(-50%, -50%);
  }
`

export const Footer = styled.div`
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
`
