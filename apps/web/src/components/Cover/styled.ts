import styled from 'styled-components'

import { getPropsBackground, getFont, getColor, mediaQueryUpTo } from '../../app/helpers/theme'

interface CoverProps {
  tittleUp?: boolean;
  padding?: string;
  moreSpace?: boolean;
  background?: any;
}

export const Container = styled.div<CoverProps>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  max-width: 100%;
  height: 100${props => props.tittleUp ? '%' : 'vh'};
  background-color: ${getPropsBackground()};
  text-align: center;

  @media (max-width: 960px) {
    display: none;
  }

  & h5 {
    font-size: 30px;
    ${mediaQueryUpTo('xLarge', `font-size: 25px;`)}
  }

  & > h5 {
    font-family: ${getFont('robotoMontserrat')};
    letter-spacing: .09em;
    color: ${getColor('secondary')};
    padding: ${props => props.padding || 0} ${props => props.moreSpace ? 10 : 20}%;
  }

  & img {
    margin: 0 auto;
    margin-top: 40px;

    &:nth-child(2) {
      width: 100%;
      margin-top: 120px;
      margin-bottom: ${props => props.tittleUp ? -200 : 0}px;

      @media(max-height: 768px) {
        margin-bottom: ${props => props.tittleUp ? -250 : -100}px;
        margin-top: 40px;
      }

      @media(max-width: 1024px) {
        margin-bottom: ${props => props.tittleUp ? -150 : -100}px;
        margin-top: 40px;
      }
    }
  }

  & video{
    max-width: 100%;
    max-height: 100%;
  }
`
