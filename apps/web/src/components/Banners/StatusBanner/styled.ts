import { getColor, getFont } from '@devopness/ui-react'
import styled from 'styled-components'

type Tone = 'info' | 'error' | 'success'

const TONE_COLORS = {
  info: { icon: 'purple.800', background: 'purple.100' },
  error: { icon: 'red.700', background: 'red.100' },
  success: { icon: 'green.800', background: 'green.100' },
} as const

export const Page = styled.div`
  display: flex;
  justify-content: center;
  padding: 3rem 1rem;
  box-sizing: border-box;
  font-family: ${getFont('roboto')};
  color: ${getColor('blue.950')};
`

export const Card = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  max-width: 34rem;
  padding: 2rem;
  box-sizing: border-box;
  border: 1px solid ${getColor('gray.300')};
  border-radius: 8px;
  background: ${getColor('white')};

  @media (max-width: 480px) {
    padding: 1.5rem 1.25rem;
  }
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
