import styled from 'styled-components'

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: auto;
  grid-column-gap: 30px;
  grid-row-gap: 30px;

  margin-top: ${({ noTopMargin }) => noTopMargin ? '0px' : '42px'};
  padding-left: 30px;
  padding-right: 30px;
`

export const WrapperContent = styled.section`
  grid-column: 4 / 10;
  background: ${({ styles }) => (styles && styles.bgWrapperContent) ? styles.bgWrapperContent : 'transparent'};
  height: ${({ styles }) => (styles && styles.height) ? `${styles.height}px` : 'auto'};
`
