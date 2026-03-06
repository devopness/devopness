import { getColor, getFont } from 'src/helpers/theme'
import styled from 'styled-components'

const Italic = styled.i`
  padding-right: 0.25em; // NOTE: default HTML space between words, using 'word-spacing: normal'
`

const Container = styled.div`
  width: 90%;
  margin: 0 auto;

  @media (min-width: 1024px) {
    width: 60%;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const Card = styled.div`
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('gray.200')};
  border-radius: 0.5rem;
  padding: 1.25rem;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1),
    0 1px 2px 0 rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-family: ${getFont('roboto')};
`

const CardLabel = styled.div`
  font-size: 0.875rem;
  color: ${getColor('gray.500')};
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`

const CardValue = styled.div`
  font-size: 1.5rem;
  color: ${getColor('gray.800')};
  font-weight: 600;
`

const UsageSection = styled.div`
  margin: 2rem 0;
  padding: 1.5rem;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('gray.200')};
  border-radius: 0.5rem;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1),
    0 1px 2px 0 rgba(0, 0, 0, 0.06);
  font-family: ${getFont('roboto')};
`

const UsageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`

const UsageTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: ${getColor('gray.800')};
  margin: 0;
`

const BarContainer = styled.div`
  height: 0.75rem;
  width: 100%;
  background-color: ${getColor('gray.200')};
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  margin-bottom: 1.5rem;
`

const BarSegment = styled.div<{ $width: number; $color: string }>`
  height: 100%;
  width: ${({ $width }) => $width}%;
  background-color: ${({ $color }) => $color};
  transition: width 0.3s ease;
`

const LegendContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
`

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const LegendColor = styled.div<{ $color: string }>`
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 2px;
  background-color: ${({ $color }) => $color};
`

const LegendLabel = styled.span`
  font-size: 0.875rem;
  color: ${getColor('gray.600')};
`

const LegendValue = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${getColor('gray.800')};
  margin-left: auto;
`

export {
  BarContainer,
  BarSegment,
  Card,
  CardLabel,
  CardValue,
  Container,
  Grid,
  Italic,
  LegendColor,
  LegendContainer,
  LegendItem,
  LegendLabel,
  LegendValue,
  UsageHeader,
  UsageSection,
  UsageTitle,
}
