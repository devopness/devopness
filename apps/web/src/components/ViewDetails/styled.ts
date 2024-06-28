import styled from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr minmax(290px, 50%) 1fr;
  grid-column-gap: 2em;
  grid-row-gap: 42px;

  margin-top: 42px;
  margin-bottom: 42px;
`

export const DetailViewSection = styled.div`
  grid-column: 2 / 3;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${getColor('tailwind.gray.250')};
`

export const LineWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const Title = styled.h3`
  margin: 0px;
  word-break: break-all;
  font-family: ${getFont('robotoMontserrat')};
  font-size: 18px;
  font-weight: 600;
  color: ${getColor('tailwind.blue.800')};
`

export const Paragraph = styled.div`
  display: flex;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  gap: 0.125rem;
  align-items: start;
`

export const Label = styled.label`
  display: flex;
  white-space: nowrap;
  color: ${getColor('tailwind.gray.375')};
  text-transform: capitalize;
`

export const Text = styled.span`
  word-break: break-all;
  font-size: 13px;
  color: ${getColor('tailwind.blue.800')};
  white-space: pre-wrap;
`
