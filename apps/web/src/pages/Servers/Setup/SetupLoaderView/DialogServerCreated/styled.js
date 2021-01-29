import styled from 'styled-components'

import { getColor, mediaQueryUpTo } from 'src/helpers/theme'
import CoreHeader from 'app/components/core/Header'
import Text from 'app/components/core/Text'
import BaseButtom from 'app/components/core/Button'
import Grid from '@material-ui/core/Grid'
import Hide from 'app/components/core/Hide'

export const Dialog = styled(Hide)`
  &&& {
    position: relative;
    height: 600px;
    max-width: unset;
    overflow: hidden;
    width: 1028px;
    ${mediaQueryUpTo('large', `width: 900px`)};
  }
`

export const ContainerGrid = styled(Grid)`
  height: 600px;
  width: 1067px;
  text-align: center;
  margin: 0 auto;
  position: absolute;
  overflow: hidden;
  z-index: 2;
  right: 50%;
  transform:translateX(50%);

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
  display: ${(props) => props.show ? 'initial' : 'none'};

  position: relative;
  top: -100px;
  height: 600px;
  width: 100%;
  overflow: hidden;
`

export const Video = styled.video`
  display: block;
  position: absolute;
  top: 100px;
`

export const Footer = styled.div`
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
`
