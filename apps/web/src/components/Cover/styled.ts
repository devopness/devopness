import styled from 'styled-components'

import {
  getPropsBackground,
  getFont,
  getColor,
  mediaQueryUpTo,
} from '../../helpers/theme'

interface CoverProps {
  backgroundColor: string
}

export const Container = styled.div<CoverProps>`
  display: grid;
  grid-template-columns: auto;
  grid-template-rows: 82px 1fr;
  align-items: center;
  height: 100vh;
  max-width: 100%;
  background-color: ${(props) => getColor(props.backgroundColor)};
  text-align: center;

  @media (max-width: 960px) {
    display: none;
  }

  & img {
    margin: 0 auto;
    margin-top: 40px;

    &:nth-child(2) {
      width: 100%;
      margin-top: 120px;
      margin-bottom: 0px;

      @media (max-height: 768px) {
        margin-bottom: -100px;
        margin-top: 40px;
      }

      @media (max-width: 1024px) {
        margin-bottom: -100px;
        margin-top: 40px;
      }
    }
  }

  & video {
    max-width: 100%;
    max-height: 100%;
  }
`
