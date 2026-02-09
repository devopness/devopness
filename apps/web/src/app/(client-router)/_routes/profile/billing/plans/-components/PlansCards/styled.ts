import { Button, getColor, getFont } from '@devopness/ui-react'
import styled from 'styled-components'

interface SpacerProps {
  height?: string | number
}

const CardsGrid = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;
  align-items: stretch;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    max-width: 960px;
    margin: 0 auto;
  }
`

const CardContainer = styled.div<{ $isRecommended?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid
    ${(props) =>
      props.$isRecommended ? getColor('purple.800') : getColor('gray.300')};
  background: ${getColor('white')};
  padding: 32px 20px 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.2s ease;
  font-family: ${getFont('roboto')};

  ${(props) =>
    props.$isRecommended &&
    `box-shadow: 0 0 0 2px ${getColor('purple.800')}33;`}
`

const RecommendedBadge = styled.div`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: ${getColor('purple.800')};
  color: ${getColor('white')};
  font-size: 12px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 9999px;
  z-index: 1;
`

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 88px;
`

const Title = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: ${getColor('gray.900')};
  letter-spacing: -0.01em;
  margin: 0;
`

const Description = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: ${getColor('gray.600')};
  margin: 0;
`

const Spacer = styled.div<SpacerProps>`
  height: ${({ height }) =>
    typeof height === 'number' ? `${height}px` : height || '1rem'};
  width: 100%;
`

const PriceAndDropdownBlock = styled.div`
  display: flex;
  flex-direction: column;
  height: 168px;
`

const PriceRow = styled.div`
  display: flex;
  height: 64px;
  width: 100%;
  flex-direction: column;
  justify-content: center;
`

const PriceInline = styled.div`
  display: flex;
  align-items: baseline;
  gap: 4px;
`

const Price = styled.p`
  font-size: 32px;
  font-weight: bold;
  color: ${getColor('gray.900')};
  margin: 0;
`

const Dollar = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${getColor('gray.900')};
`

const Cycle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${getColor('gray.600')};
`

const DropdownArea = styled.div`
  display: flex;
  align-items: center;
  height: 48px;
  width: 100%;
`

const DropdownWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 48px;
`

const Select = styled.select`
  width: 100%;
  height: 48px;
  padding: 0 36px 0 8px;
  border: 1px solid ${getColor('gray.300')};
  border-radius: 8px;
  background: ${getColor('white')};
  color: ${getColor('gray.900')};
  font-size: 14px;
  appearance: none;

  &:focus {
    border-color: ${getColor('purple.800')};
    box-shadow: 0 0 0 2px ${getColor('purple.800')}33;
    outline: none;
  }

  &:disabled {
    background: ${getColor('gray.200')};
    cursor: not-allowed;
  }
`

const ReadOnlyValue = styled.div`
  height: 48px;
  display: flex;
  align-items: center;
  font-size: 14px;
  color: ${getColor('gray.900')};
`

const SelectArrow = styled.svg`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: ${getColor('gray.500')};
  pointer-events: none;
`

const CtaWrapper = styled.div`
  width: 100%;
  padding-top: 4px;
`

const FeaturesContainer = styled.div`
  min-height: 160px;
  width: 100%;
  flex: 1;
`

const FeatureList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`

const FeatureItem = styled.li`
  font-size: 14px;
  color: ${getColor('gray.800')};
  display: flex;
  align-items: flex-start;
  gap: 6px;

  &::before {
    content: '✓';
    color: ${getColor('green.800')};
    font-weight: bold;
  }
`

const StyledButton = styled(Button)<{ $isRecommended?: boolean }>`
  width: 100%;
  padding-top: 1.25rem !important;
  padding-bottom: 1.25rem !important;
  transition: all 200ms;
  text-transform: none;
  color: ${(props) =>
    props.$isRecommended ? getColor('white') : getColor('blue.950')};
  margin: 0 auto !important;

  span {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 400;
    text-transform: none;
    color: ${(props) =>
      props.$isRecommended ? getColor('white') : getColor('blue.950')};
  }
`

export {
  CardContainer,
  CardsGrid,
  CtaWrapper,
  Cycle,
  Description,
  Dollar,
  DropdownArea,
  DropdownWrapper,
  FeatureItem,
  FeatureList,
  FeaturesContainer,
  HeaderBlock,
  Price,
  PriceAndDropdownBlock,
  PriceInline,
  PriceRow,
  ReadOnlyValue,
  RecommendedBadge,
  Select,
  SelectArrow,
  Spacer,
  StyledButton,
  Title,
}
