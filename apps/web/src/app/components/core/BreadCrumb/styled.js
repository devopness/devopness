import styled, { css } from 'styled-components'

import { getColor } from 'app/helpers/theme'

const getCurrentPercentage = (total) =>
  (100 / 6 * (total - 1)) - 10

const getEach = () =>
  100 / 6

// INFO this handle prevent grid-gap to break the background design.
const backGroundHandle = css`
  background: linear-gradient(
    90deg,
    ${getColor('white')} 0%,
    ${getColor('white')} ${props => getCurrentPercentage(props.total)}%,
    ${getColor('background')} ${props => getCurrentPercentage(props.total) + 0.1}%,
    ${getColor('background')} ${props => getCurrentPercentage(props.total) + getEach()}%,
    ${getColor('white')} ${props => getCurrentPercentage(props.total) + getEach() + 0.1}%,
    ${getColor('white')} 100%
  );`

export const Container = styled.div`
  ${backGroundHandle}
  transform: translateX(-11px);
  height: 105px;
  display: grid;
  grid-gap: 30px;
  padding: 0px 30px;
  grid-template-columns: repeat(12, 1fr);
  border-bottom: 1px solid ${getColor('stroke')};

    
  & a{
    text-decoration: none;
  }
`
