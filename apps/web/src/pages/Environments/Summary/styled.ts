import styled from 'styled-components'

import { getColor } from '../../../app/helpers/theme'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`
export const CircleText = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;

    width: 24px;
    height: 24px;
    background-color: ${getColor('white')};
    border: 1px solid ${getColor('stroke')};
    border-radius: 50%;
    cursor: pointer;
`

export const BoxList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`

export const BoxItem = styled.span`
  width: 100%;
  color: ${getColor('white')};
  font-family: Roboto;
  letter-spacing: 0;
`
