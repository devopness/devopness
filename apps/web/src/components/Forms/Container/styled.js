import styled from 'styled-components'

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: auto;
  grid-column-gap: 30px;
  grid-row-gap: 30px;

  border-top: ${({ noLine }) => noLine ? 'none' : '1px solid #E3E8F9'};
  margin-top: 42px;
  margin-left: 30px;
  margin-right: 30px;
`

export const WrapperContent = styled.section`
  grid-column: 4 / 10;

  background: ${({ styles }) => styles && styles.bgWrapperContent};
  height: ${({ styles }) => styles ? `${styles.height}px` : 'auto'};
`
