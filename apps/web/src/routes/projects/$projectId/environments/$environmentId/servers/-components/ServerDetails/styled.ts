import { getColor, getFont } from '@devopness/ui-react'
import type { Color } from '@devopness/ui-react'
import Tab, { tabClasses } from '@mui/material/Tab'
import Tabs, { tabsClasses } from '@mui/material/Tabs'
import styled, { css } from 'styled-components'

const cardSurface = css`
  min-width: 0;
  background: ${getColor('white')};
  border: 1px solid ${getColor('slate.300')};
  border-radius: 12px;
`

export const Overview = styled.div`
  min-height: 100%;
  box-sizing: border-box;
  padding: clamp(16px, 3vw, 36px);
  background: ${getColor('indigo.50')};
  color: ${getColor('blue.950')};
  font-family: ${getFont('roboto')}, sans-serif;

  h1,
  h2 {
    margin: 0;
    font-family: ${getFont('montserrat')}, sans-serif;
    font-weight: 600;
  }

  h1 {
    font-size: 24px;
  }

  h2 {
    font-size: 16px;
  }
`

export const OverviewHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
`

export const ServerStatus = styled.span<{ $running: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  color: ${getColor('blue.950')};
  background: ${({ $running }) =>
    getColor($running ? 'green.100' : 'slate.300')};
  font-size: 13px;
  font-weight: 500;
  text-transform: capitalize;

  &::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $running }) =>
      getColor($running ? 'green.800' : 'slate.450')};
  }
`

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 305px), 1fr));
  gap: 12px;
  margin-bottom: 24px;
`

export const DetailCard = styled.section`
  ${cardSurface}
  padding: 16px;

  h2 {
    margin-bottom: 12px;
  }
`

export const DetailFields = styled.div`
  display: grid;
  gap: 8px;
  line-height: 1.4;

  & > div > div {
    flex: 0 1 max-content;
    min-width: 0;
  }

  label {
    flex: 0 0 116px;
    color: ${getColor('slate.600')};
    font-weight: 500;
    margin-right: 4px;
    white-space: normal;
  }
`

export const ResourceViews = styled.div`
  ${cardSurface}
  margin-top: 12px;
`

export const ResourceTabs = styled(Tabs)`
  border-bottom: 1px solid ${getColor('slate.300')};

  .${tabsClasses.indicator} {
    height: 3px;
    background: ${getColor('purple.800')};
  }
`

export const ResourceTab = styled(Tab)`
  &&.${tabClasses.root} {
    min-width: auto;
    min-height: 48px;
    padding: 0 14px;
    color: ${getColor('blue.950')};
    font:
      500 13px ${getFont('roboto')},
      sans-serif;
    text-transform: none;
    white-space: nowrap;
  }

  &&.${tabClasses.selected} {
    font-weight: 600;
  }

  &:hover {
    background: ${getColor('purple.50')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('purple.800')};
    outline-offset: -4px;
  }

  & + &::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 25%;
    bottom: 25%;
    border-inline-start: 1px solid ${getColor('slate.300')};
  }
`

export const ResourceIcon = styled.span<{ $color: Color }>`
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 5px;
  background: ${({ $color }) => getColor($color)};
`

export const ResourcePanel = styled.div`
  padding: 12px 16px 16px;
`
