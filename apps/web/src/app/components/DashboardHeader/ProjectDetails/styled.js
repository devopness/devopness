import styled from 'styled-components'
import MuiGrid from '@material-ui/core/Grid'

import CoreButton from 'app/components/core/Button'
import { getPropsBackground, getPropsColor, getFont } from 'app/helpers/theme'

export const Input = styled.input`
  /* grid style */
  font-family: ${getFont('robotoDefault')};
  font-size: 24px;
  outline: none;
  border: none;
  width: 100%;
  background-color: transparent;
`

export const Grid = styled(MuiGrid)`
  /* grid style */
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


    .state {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 10px;
      text-transform: uppercase;
      font-family: ${getFont('robotoDefault')};
      font-size: .8em;
    }
  }

  #project-title {
    display: flex;
  }

  .on {
    background-color: ${getPropsColor('success')};
    color: ${getPropsBackground('white')};
  }

  .off {
    background-color: ${getPropsColor('primary')};
    color: ${getPropsBackground('white')};
  }
`
export const Button = styled(CoreButton)`
  margin: 0 auto;
  width: 100%;
`
