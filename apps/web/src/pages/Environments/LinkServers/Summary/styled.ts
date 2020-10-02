import styled from 'styled-components'
import { BubbleLoader } from 'react-css-loaders'

import { getColor } from '../../../../app/helpers/theme'

interface GridProps {
  header?: boolean;
}

export const Container = styled.div`
  display: grid;
  grid-template-columns: auto;
  grid-template-rows: 1fr auto;
  grid-row-gap: 20px;
  min-height: calc(100vh - 180px);
`

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${(props) => props?.header ? '10px' : '100%'};
`

export const ButtonsContainer = styled.div`
  grid-row-gap: 2 / 3;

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
  letter-spacing: 0;
`
