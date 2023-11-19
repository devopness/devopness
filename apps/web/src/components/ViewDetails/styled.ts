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
  border-bottom: 1px solid ${getColor('stroke')};
`

export const LineWrapper = styled.div`
  display: flex;
  align-items: center;
  min-height: 42px;
`

export const Title = styled.h3`
  margin: 0px;
  word-break: break-all;
  font-family: ${getFont('robotoMontserrat')};
  font-size: 18px;
  font-weight: 600;
  color: ${getColor('tailwind.gray.600')};
`

export const Paragraph = styled.p`
  display: flex;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
`

export const Label = styled.label`
  white-space: nowrap;
  color: ${getColor('gray')};
`

export const Text = styled.span`
  word-break: break-all;
  font-size: 13px;
  margin-left: 5px;
  color: ${getColor('tailwind.gray.600')};
  white-space: pre-wrap;
`

export const Link = styled.a.attrs({ target: '_blank' })`
  word-break: break-all;
  color: ${getColor('primary')};
  margin-left: 5px;
  text-decoration: none;
`
