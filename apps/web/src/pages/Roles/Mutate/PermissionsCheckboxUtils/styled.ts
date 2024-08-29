import styled from 'styled-components'

type GridProps = {
  header?: boolean
}

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${(props) => (props.header ? '10px' : '100%')};
`

export const ComponentContainer = styled.div`
  display: grid;
  grid-column: span 12;
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-gap: 30px;
`
export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const CancelButton = styled.div`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export const GenericText = styled.p`
  padding: 0;
  margin: 0;
`
