import { getColor, getFont } from 'src/helpers/theme'
import styled from 'styled-components'

const Container = styled.div`
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1.5rem 1.5rem;
  box-sizing: border-box;

  @media (min-width: 1024px) {
    padding: 0 2rem 2rem;
  }
`

const UsageSection = styled.div`
  margin: 1.5rem 0;
  padding: 1.25rem;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('gray.200')};
  border-radius: 0.5rem;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1),
    0 1px 2px 0 rgba(0, 0, 0, 0.06);
  font-family: ${getFont('roboto')};

  @media (max-width: 768px) {
    padding: 1rem;
  }
`

const UsageHero = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 16rem) minmax(0, 1fr);
  gap: 1rem 1.5rem;
  align-items: start;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }
`

const UsageHeroPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`

const UsageHeroPlanValue = styled.div`
  color: ${getColor('gray.900')};
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.2;
  word-break: break-word;
`

const UsageHeroBalanceValue = styled.div<{
  $tone?: 'good' | 'warning' | 'critical'
}>`
  color: ${({ $tone }) =>
    $tone === 'critical'
      ? getColor('red.600')
      : $tone === 'warning'
        ? getColor('amber.800')
        : getColor('green.600')};
  font-family: ${getFont('roboto')};
  font-size: clamp(1.9rem, 3.5vw, 2.6rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
`

const UsageHeroBalanceLabel = styled.div`
  color: ${getColor('gray.600')};
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: lowercase;
  margin-top: -0.1rem;
`

const UsageHeroUsage = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem 1.5rem;
  min-width: 0;
  padding: 0.25rem 0 0 0;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
  }
`

const UsageSummaryValue = styled.div`
  color: ${getColor('gray.600')};
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.35;
`

const UsageActionBlock = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
  margin-top: 0.75rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
    align-items: stretch;
  }
`

const UsageActionButtonSlot = styled.div`
  flex: 0 1 12rem;
  width: 12rem;
  max-width: 100%;
  display: inline-flex;

  @media (max-width: 768px) {
    width: 100%;
    flex-basis: auto;
    align-self: stretch;
  }
`

const UsageSummaryLine = styled.div`
  color: ${getColor('gray.500')};
  font-size: 0.875rem;
  line-height: 1.4;
  font-weight: 500;
  word-break: break-word;
`

const UsageProgressBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  margin-top: 0;

  @media (max-width: 768px) {
    gap: 0.375rem;
  }
`

const UsageBillingStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`

const UsageHeroPlanBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`

const UsageCallout = styled.div<{ $tone?: 'warning' | 'critical' }>`
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding: 1.125rem 1rem;
  border-radius: 0.875rem;
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'critical' ? getColor('red.200') : getColor('amber.200')};
  background-color: ${({ $tone }) =>
    $tone === 'critical' ? getColor('red.50') : getColor('amber.50')};
`

const UsageCalloutTitle = styled.div<{ $tone?: 'warning' | 'critical' }>`
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.35;
  color: ${({ $tone }) =>
    $tone === 'critical' ? getColor('red.700') : getColor('amber.800')};
`

const UsageCalloutBody = styled.p<{ $tone?: 'warning' | 'critical' }>`
  margin: 0;
  color: ${({ $tone }) =>
    $tone === 'critical' ? getColor('red.700') : getColor('amber.800')};
  font-size: 0.875rem;
  line-height: 1.35rem;
  max-width: 52rem;
`

const LoadingPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const BillingMobileList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

const BillingMobileCard = styled.div`
  border-bottom: 1px solid ${getColor('gray.200')};
  background-color: transparent;
  padding: 0.75rem 0.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`

const BillingMobileField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.0625rem;
`

const BillingMobileFieldLabel = styled.div`
  color: ${getColor('gray.500')};
  font-family: ${getFont('roboto')};
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0;
  line-height: normal;
  text-transform: uppercase;
`

const BillingMobileFieldValue = styled.div`
  color: ${getColor('gray.900')};
  font-family: ${getFont('roboto')};
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.25rem;
`

const BillingMobileUsedCreditsValue = styled(BillingMobileFieldValue)`
  font-size: 0.95rem;
`

const BillingMobileLoadingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

const BillingMobileLoadingCard = styled.div`
  border-bottom: 1px solid ${getColor('gray.200')};
  padding: 0.75rem 0.25rem;
`

const BillingMobileLoadingLine = styled.div<{
  $width: string
  $height: string
  $marginTop?: string
}>`
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  margin-top: ${({ $marginTop }) => $marginTop ?? '0'};
  border-radius: 9999px;
  background-color: ${getColor('gray.200')};
`

const BillingMobileEmptyWrapper = styled.div`
  padding: 0 16px;
  box-sizing: border-box;
  width: 100%;
`

const BillingMobilePaginationWrapper = styled.div`
  margin-top: 8px;
`

const BillingMobileCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

const BarContainer = styled.div`
  height: 0.75rem;
  width: 100%;
  background-color: ${getColor('gray.200')};
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  margin-bottom: 0.8rem;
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
  gap: 1rem;

  @media (max-width: 768px) {
    gap: 0.5rem;
  }
`

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;

  @media (max-width: 768px) {
    gap: 0.25rem;
  }
`

const LegendColor = styled.div<{ $color: string }>`
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 2px;
  background-color: ${({ $color }) => $color};
`

const LegendLabel = styled.span`
  font-size: 0.8rem;
  color: ${getColor('gray.600')};

  @media (max-width: 768px) {
    font-size: 0.75rem;
  }
`

export {
  BarContainer,
  BarSegment,
  BillingMobileCard,
  BillingMobileCardBody,
  BillingMobileEmptyWrapper,
  BillingMobileField,
  BillingMobileFieldLabel,
  BillingMobileFieldValue,
  BillingMobileLoadingCard,
  BillingMobileLoadingLine,
  BillingMobileLoadingList,
  BillingMobileList,
  BillingMobilePaginationWrapper,
  BillingMobileUsedCreditsValue,
  Container,
  LegendColor,
  LegendContainer,
  LegendItem,
  LegendLabel,
  UsageSection,
  UsageCallout,
  UsageCalloutBody,
  UsageCalloutTitle,
  UsageHero,
  UsageHeroBalanceLabel,
  UsageHeroBalanceValue,
  UsageHeroPanel,
  UsageHeroPlanBlock,
  UsageHeroPlanValue,
  UsageHeroUsage,
  UsageActionBlock,
  UsageActionButtonSlot,
  UsageBillingStack,
  UsageProgressBlock,
  UsageSummaryValue,
  UsageSummaryLine,
  LoadingPanel,
}
