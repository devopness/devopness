import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  justify-content: center;
  height: 84px;
  min-height: 100%;
  text-align: center;
  grid-column: span 12;
  position: relative;

  & img {
    vertical-align: middle;
    position: absolute;
    bottom: 42px;
  }
`
