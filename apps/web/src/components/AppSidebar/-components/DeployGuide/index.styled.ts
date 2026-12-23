import { Link } from '@tanstack/react-router'
import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

const DeployGuideCard = styled.section`
  border: 1px solid ${getColor('slate.300')};
  border-radius: 12px;
  background: ${getColor('indigo.10')};
  box-sizing: border-box;
  margin: 8px 12px 6px;
  padding: 12px;
`

const DeployGuideCompactLink = styled(Link)`
  align-items: center;
  background: ${getColor('purple.800')};
  border-radius: 999px;
  color: ${getColor('white')};
  display: inline-flex;
  height: 40px;
  justify-content: center;
  text-decoration: none;
  width: 40px;

  &:hover {
    background: ${getColor('blue.950')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

const DeployGuideCompactWrap = styled.div<{ $collapsed: boolean }>`
  display: flex;
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};
  margin: ${({ $collapsed }) => ($collapsed ? '8px 0 6px' : '8px 12px 6px')};
`

const DeployGuideHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`

const DeployGuideIcon = styled.div`
  align-items: center;
  background: ${getColor('purple.100')};
  border-radius: 10px;
  color: ${getColor('purple.800')};
  display: inline-flex;
  flex: 0 0 36px;
  height: 36px;
  justify-content: center;
  width: 36px;
`

const DeployGuideContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`

const DeployGuideTitle = styled.h3`
  color: ${getColor('blue.950')};
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.35;
  margin: 0;
`

const DeployGuideDescription = styled.p`
  color: ${getColor('gray.615')};
  font-family: ${getFont('roboto')};
  font-size: 13px;
  line-height: 1.45;
  margin: 0;
`

const DeployGuideActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
`

const DeployGuideActionLink = styled(Link)`
  align-items: center;
  background: ${getColor('purple.800')};
  border: 1px solid ${getColor('purple.800')};
  border-radius: 8px;
  color: ${getColor('white')};
  display: inline-flex;
  font-family: ${getFont('roboto')};
  font-size: 13px;
  font-weight: 700;
  gap: 6px;
  justify-content: center;
  min-height: 34px;
  padding: 0 12px;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    background: ${getColor('blue.950')};
    border-color: ${getColor('blue.950')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

const DeployGuideDismissButton = styled.button`
  align-items: center;
  background: transparent;
  border: none;
  border-radius: 999px;
  color: ${getColor('gray.615')};
  cursor: pointer;
  display: inline-flex;
  height: 24px;
  justify-content: center;
  margin: 0;
  padding: 0;
  width: 24px;

  &:hover {
    color: ${getColor('blue.950')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

const DeployGuideSmallText = styled.span`
  color: ${getColor('gray.615')};
  font-family: ${getFont('roboto')};
  font-size: 12px;
`

export {
  DeployGuideActionLink,
  DeployGuideActions,
  DeployGuideCard,
  DeployGuideCompactLink,
  DeployGuideCompactWrap,
  DeployGuideContent,
  DeployGuideDescription,
  DeployGuideDismissButton,
  DeployGuideHeader,
  DeployGuideIcon,
  DeployGuideSmallText,
  DeployGuideTitle,
}
