import { getColor, getFont } from 'src/helpers/theme'
import styled from 'styled-components'

interface ContainerProps {
  $fullWidth?: boolean
}

export const Container = styled.div<ContainerProps>`
  display: grid;
  grid-template-columns: ${(props) =>
    props.$fullWidth ? '1fr' : '1fr minmax(290px, 50%) 1fr'};
  grid-column-gap: 2em;
  grid-row-gap: 42px;

  padding-top: 42px;
  padding-bottom: 42px;

  @media (max-width: 768px) {
    grid-template-columns: 16px 1fr 16px;
    grid-column-gap: 0;
  }
`

export const DetailViewSection = styled.div<ContainerProps>`
  grid-column: ${(props) => (props.$fullWidth ? '1 / -1' : '2 / 3')};
  padding-bottom: 1rem;
  border-bottom: 1px solid ${getColor('slate.300')};
`

export const LineWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const Title = styled.h3`
  margin: 0px;
  word-break: break-all;
  font-family: ${getFont('montserrat')};
  font-size: 18px;
  font-weight: 600;
  color: ${getColor('blue.800')};
`

export const Paragraph = styled.div`
  width: 100%;
  display: flex;
  font-family: ${getFont('roboto')};
  font-size: 13px;
  gap: 0.125rem;
  align-items: start;
`

export const Label = styled.label`
  display: flex;
  white-space: nowrap;
  color: ${getColor('slate.400')};
  text-transform: capitalize;
`

export const Text = styled.span`
  word-break: break-all;
  font-size: 13px;
  color: ${getColor('blue.800')};
  white-space: pre-wrap;
`
