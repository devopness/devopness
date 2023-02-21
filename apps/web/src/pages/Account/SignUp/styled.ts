import { Link as LinkReachRouter } from '@reach/router'
import styled, { css } from 'styled-components'

import { getFont, getColor, getPropsBackground } from '../../../helpers/theme'

export const MainContainer = styled.div`
  overflow: hidden;

  & h5 {
    @media (max-height: 768px) {
      padding: 20px 15%;
    }
  }
`

export const Switch = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-self: end;
  max-width: 100%;
  max-height: 100%;
  background-color: ${getPropsBackground()};
`

export const ContainerForm = styled.div`
  display: grid;
  align-items: center;
  height: 100%;
`

export const Link = styled(LinkReachRouter)`
  cursor: pointer;
  color: ${getColor('primary')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  font-weight: bold;
  text-decoration: none;
  letter-spacing: 0;
  padding-bottom: 10px;

  &:hover,
  &:focus {
    color: ${getColor('gray40')};
  }
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  grid-column-gap: 30px;
  align-items: center;
`

export const LeftButton = styled.div`
  grid-column: 1 / 4;
  grid-row: 1 / 2;
`

export const RightButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export const CheckboxContainer = styled.div`
  justify-content: flex-start;
  align-items: center;
  padding-top: 5px;
  display: flex;

  & span {
    padding-left: 0px;
    padding-right: 0px;
  }
`

type ParagraphProps = {
  disabled?: boolean
}
const disabledParagraph = css`
  color: ${getColor('gray30')};

  a {
    color: ${getColor('lightPrimary')};
  }
`
export const Paragraph = styled.p<ParagraphProps>`
  font-family: ${getFont('robotoDefault')};
  padding-left: 5px;
  font-size: 13px;
  display: flex;
  margin: 0;

  & a {
    margin: 0px 5px;
  }

  ${({ disabled }) => (disabled ? disabledParagraph : '')}
`
