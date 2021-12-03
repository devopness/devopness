import styled from 'styled-components'

import { getColor } from '../../helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  grid-template-areas: 'navigate buttons';
  align-items: center;
  width: 100%;
  height: 42px;
  top: 107px;
  background-color: ${getColor('white')};
  border-bottom: 1px solid ${getColor('stroke')};
  padding: 0 30px;
  box-sizing: border-box;
  position: sticky;
  z-index: 998;
`

export const NavigateWrapper = styled.div`
  grid-area: navigate;
  display: flex;
`

export const ButtonsWrapper = styled.div`
  grid-area: buttons;

  display: flex;
  justify-content: flex-end;
  align-items: center;

  > devopness-button {
    &:last-child {
      margin: 0px;
      margin-left: 15px;
    }
    margin-left: 15px;
  }
`
