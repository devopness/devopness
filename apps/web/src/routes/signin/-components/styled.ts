import styled from 'styled-components'

export const Main = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  min-height: 100svh;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`

export const FormBlock = styled.div`
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 32px 24px;

  @media (width < 768px) {
    padding: 12px;
  }
`

export const FormContent = styled.div`
  position: relative;
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
`
