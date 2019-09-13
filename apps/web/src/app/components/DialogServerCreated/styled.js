import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'
import CoreDialog from 'app/components/core/Dialogs/BaseDialog'
import CoreHeader from 'app/components/core/Header'
import Text from 'app/components/core/Text'
import BaseButtom from 'app/components/core/Button'
import Grid from '@material-ui/core/Grid'

export const Dialog = styled(CoreDialog)`
  &&& {
    width: 1028px;
    height: 720px;
    max-width: unset;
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

  & img {
    margin-top: 20px;
    width: 80px;
    height: 80px;
  }
`

export const Header = styled(CoreHeader)`
  font-size: 42px;
  text-align: center;
  color: ${getColor('background')};
  max-width: none;
`

export const SubText = styled(Text)`
  font-size: 36px;
  color: black;
  text-align: center;
`

export const Buttom = styled(BaseButtom)`
  color: ${getColor('white')};
  text-align: center;
  margin-top: 30px;
`

export const VideoContainer = styled.div`
  position: relative;
  height: 69vh;

  & video {
    display: block;
    position: absolute;
    left: 50%;
    top: 50%;
    width: 1280px;
    transform: translate(-50%, -50%);
  }
`
