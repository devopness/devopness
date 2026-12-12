import { getColor, getFont, NavigationLink } from '@devopness/ui-react'
import styled from 'styled-components'

type Tone = 'info' | 'error' | 'success'

const TONE_COLORS = {
  info: { icon: 'purple.800', background: 'purple.100' },
  error: { icon: 'red.700', background: 'red.100' },
  success: { icon: 'green.800', background: 'green.100' },
} as const

export const ContentRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`

export const IconTile = styled.div<{ $tone: Tone }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  color: ${({ $tone }) => getColor(TONE_COLORS[$tone].icon)};
  background: ${({ $tone }) => getColor(TONE_COLORS[$tone].background)};
`

export const Title = styled.h1`
  margin: 0;
  font-family: ${getFont('montserrat')};
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 2rem;

  &:focus {
    outline: none;
  }
`

export const Description = styled.p`
  margin: 0;
  font-size: 1rem;
  line-height: 1.5rem;
`

export const Detail = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: ${getColor('slate.600')};
  overflow-wrap: anywhere;
`

export const Details = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 1.5rem;
  margin: 0;
  padding: 1rem;
  border-radius: 6px;
  background: ${getColor('indigo.10')};
  border: 1px solid ${getColor('purple.300')};
  font-size: 0.875rem;
  line-height: 1.25rem;

  dt {
    color: ${getColor('gray.900')};
  }

  dd {
    margin: 0;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 0.125rem;

    dd {
      margin-bottom: 0.5rem;
    }
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.25rem;

  @media (max-width: 480px) {
    flex-wrap: wrap;

    button {
      flex: 1 1 auto;
      height: 44px;
      justify-content: center;
    }
  }
`

export const Footer = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: ${getColor('gray.600')};
`

export const TruncatedLink = styled(NavigationLink)`
  font-size: 1.25rem;
  line-height: 1.75rem;
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 300px;

  @media (min-width: 768px) {
    max-width: 500px;
  }

  @media (min-width: 1024px) {
    max-width: 600px;
  }
`

export const TechnicalDetails = styled.details`
  font-size: 0.875rem;
  line-height: 1.5rem;

  summary {
    cursor: pointer;
    font-weight: 500;
    color: ${getColor('blue.800')};
  }

  ul {
    margin: 0.75rem 0 0;
    padding-left: 1.25rem;
  }

  pre {
    margin: 0.75rem 0 0;
    padding: 0.875rem 1rem;
    border-radius: 6px;
    background-color: ${getColor('blue.950')};
    border: 1px solid ${getColor('blue.800')};
    color: ${getColor('blue.50')};
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-family:
      ui-monospace,
      SFMono-Regular,
      SF Mono,
      Menlo,
      monospace;
    font-size: 0.9375rem;
    line-height: 1.5rem;
  }
`
