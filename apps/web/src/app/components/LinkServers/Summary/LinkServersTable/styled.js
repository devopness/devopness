import styled from 'styled-components'
import { BubbleLoader } from 'react-css-loaders'

import { getColor } from 'app/helpers/theme'

export const ActionContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 10px;
`

export const ButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  border-top: 1px solid ${getColor('stroke')};
  padding: 0 30px;
  width: 100%;
  height: 60px;
  box-sizing: border-box;
  box-shadow: 0px -4px 10px -5px rgba(0,0,0,0.15);
`

export const BubbleLoaders = styled(BubbleLoader)`
  &&& {
    margin: 0;
    margin-left: 10px;
    margin-bottom: 3px;
    color: ${getColor('white')}
  }
`
