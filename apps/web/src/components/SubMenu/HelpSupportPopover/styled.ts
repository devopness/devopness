import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

export const HelpPopoverPaper = styled.div`
  width: min(100vw - 24px, 390px);
  border-radius: 16px;
  background: ${getColor('white')};
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.14);
  overflow: hidden;
`

export const HelpPanel = styled.div`
  display: flex;
  flex-direction: column;
`

export const HelpHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 26px 24px 24px;
  border-bottom: 1px solid ${getColor('slate.200')};
`

export const HelpHeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const HelpTitle = styled.h2`
  margin: 0;
  color: ${getColor('slate.950')};
  font-family: ${getFont('montserrat')};
  font-size: 22px;
  line-height: 1.2;
  font-weight: 700;
`

export const HelpSubtitle = styled.p`
  margin: 0;
  color: ${getColor('slate.500')};
  font-family: ${getFont('roboto')};
  font-size: 15px;
  line-height: 1.6;
  max-width: 290px;
`

export const HelpSection = styled.section`
  padding: 22px 24px 10px;

  & + & {
    border-top: 1px solid ${getColor('slate.200')};
  }
`

export const HelpSectionTitle = styled.h3`
  margin: 0 0 18px;
  color: ${getColor('slate.500')};
  font-family: ${getFont('roboto')};
  font-size: 16px;
  line-height: 1.4;
  font-weight: 500;
`

export const HelpSectionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const HelpItemLink = styled.div`
  width: 100%;
`

export const HelpItem = styled.div`
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  width: 100%;

  &:hover {
    & > * {
      color: ${getColor('purple.800')};
    }
  }
`

export const HelpItemIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 1px solid ${getColor('slate.200')};
  border-radius: 12px;
  background: ${getColor('white')};
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
  color: ${getColor('slate.500')};
  flex-shrink: 0;
`

export const HelpItemContent = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const HelpItemTitle = styled.span`
  color: ${getColor('slate.950')};
  font-family: ${getFont('roboto')};
  font-size: 18px;
  line-height: 1.3;
  font-weight: 600;
`

export const HelpItemDescription = styled.span`
  color: ${getColor('slate.500')};
  font-family: ${getFont('roboto')};
  font-size: 15px;
  line-height: 1.45;
`

export const HelpItemExternalIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${getColor('slate.500')};
`
