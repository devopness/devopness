import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

export const Main = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  height: 100vh;

  @media (width < 768px) {
    height: auto;
    min-height: 100svh;
  }

  @media (min-width: 960px) {
    grid-template-columns: 0.5fr 1fr;
  }
`

export const CoverBlock = styled.div`
  display: none;

  @media (min-width: 960px) {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${getColor('purple.800')};
    position: relative;
    overflow: hidden;

    /* Fill the left column so the cover background reaches the viewport edge instead of shrinking to the illustration width. */
    & > div {
      width: 100%;
    }

    img.starship {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }
  }
`

export const FormBlock = styled.div`
  background-color: white;
  display: grid;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (width < 768px) {
    display: flex;
    min-width: 0;
    padding: 12px;
  }
`

export const FormContent = styled.div`
  width: 100%;
  max-width: 36rem;
  margin: 0 auto;

  @media (width < 768px) {
    position: relative;
    max-width: 360px;
  }
`
