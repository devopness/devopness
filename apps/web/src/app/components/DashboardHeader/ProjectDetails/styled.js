import styled from 'styled-components'
import MuiGrid from '@material-ui/core/Grid'

import CoreButton from 'app/components/core/Button'
import CoreDialogAddProjectImage from 'app/components/DialogAddProjectImage'
import { getPropsBackground, getFont, mediaQueryUpTo } from 'app/helpers/theme'

import OnCircle from 'assets/images/ball_on.svg'
import OffCircle from 'assets/images/ball_off.svg'

export const Input = styled.input`
  font-family: ${getFont('robotoDefault')};
  font-size: 24px;
  outline: none;
  border: none;
  width: 100%;
  background-color: transparent;
`

export const Grid = styled(MuiGrid)`
  /* grid styles */
`

export const GridContainer = styled(MuiGrid)`
  & > div {
    display: flex;
    flex-direction: column;
  }

  .logo {
    width: 128px;
    height: 128px;
    border-radius: 40px;
    background-color: ${getPropsBackground('white')};
    border: 1px solid ${getPropsBackground('stroke')};

    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    ${mediaQueryUpTo('medium', `margin-bottom: 2em`)};

    img {
      width: 100px;
      margin: 10px 0;
      vertical-align: middle;
    }

    button {
      position: absolute;
      transform: scale(.75);
      padding: 10px 20px;
    }

  }

  .title {
    display: flex;
    flex-grow: 1;

  }

  #project-title {
    display: flex;
  }

  ${mediaQueryUpTo('medium', `justify-content: space-around`)}
`
export const Button = styled(CoreButton)`
  margin: 0 auto;
  width: 100%;
`
export const IndicatorCircle = styled.div`
  width: 38px;
  height: 31px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  text-transform: uppercase;
  font-family: ${getFont('robotoDefault')};
  font-size: .7em;
  color: ${getPropsBackground('white')};
  background-image: url(${props => props.statusName ? OnCircle : OffCircle});

  img {
    height: 100%;
  }
`
export const DialogAddProjectImage = styled(CoreDialogAddProjectImage)`
  /* Dialog styles */
`
