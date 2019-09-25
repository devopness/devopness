import styled from 'styled-components'
import Grid from '@material-ui/core/Grid'

import Icon from 'app/components/core/icons/Github'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import { getPropsBackground, getColor } from 'app/helpers/theme'

export const ContainerGrid = styled(Grid)`
  width: 100%;
  display: flex;
  flex: 1;
  justify-content: space-between;
  align-items: center;
  padding: 0.6em 1em;
  max-height: 120px;
  box-shadow: inset 0px -4px 10px -8px;
  
  background-color: ${props => props.isLoading ? getColor('primary') : 'white'};

  .LeftDiv {
    display: flex;
    flex: 1;
    align-items: center;
  }
`

export const Button = styled(CoreButton)`
  margin: 2em 0;
`

export const Text = styled(CoreText)`
  text-align: left;
`

export const GithubIcon = styled(Icon)`
  color: ${getColor('primary')};
  border: 2px solid ${getPropsBackground('stroke')};
  border-radius: 50%;
  height: auto;
  padding: 5px;
  width: 3em !important;
  margin-right: 1em;
  background-color: white
`
