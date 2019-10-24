import styled from 'styled-components'
import { removeBlueMark } from 'app/helpers/styles'
import Grid from '@material-ui/core/Grid'

import { getColor, getFont } from 'app/helpers/theme'

export const GridItem = styled(Grid)`
  display: flex;
  position: relative;
  padding: 0;

  ${removeBlueMark}
  
  & > div {
    flex: 1;
  }

  & textarea, input {
    font-size: 16px;

    background: ${getColor('white')};
    font-family: ${getFont('robotoDefault')}
  }

  & .card {
    padding: unset !important;
    overflow: hidden;
  }
`
export const FormContainer = styled.div`
  position: relative;
  width: 100%;

  & button {
    margin-top: 20px;
    float: right
  }

  label {
    margin: 10px 0;
    font-weight: bold;
    font-size: 1rem;
    padding: 10px 0;
    color: ${getColor('secondary')};
    font-family: ${getFont('robotoDefault')};
  }
`
