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
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const DeployGuideHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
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

const DeployGuideActionLink = styled(Link)`
  align-items: center;
  background: ${getColor('purple.800')};
  border: 1px solid ${getColor('purple.800')};
  border-radius: 8px;
  color: ${getColor('white')};
  display: flex;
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
  background: transparent;
  border: none;
  color: ${getColor('gray.615')};
  cursor: pointer;
  height: 24px;
  width: 24px;

  &:hover {
    color: ${getColor('blue.950')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

export {
  DeployGuideActionLink,
  DeployGuideCard,
  DeployGuideDismissButton,
  DeployGuideHeader,
  DeployGuideDescription,
  DeployGuideTitle,
}
