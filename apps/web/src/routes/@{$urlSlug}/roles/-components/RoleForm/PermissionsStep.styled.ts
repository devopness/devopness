import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import { getColor, getFont } from 'src/helpers/theme'
import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 50rem;
`

export const ControlBar = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 0 8px;
`

export const ExpandCollapseButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px solid ${getColor('purple.400')};
  color: ${getColor('blue.800')};
  font-size: 14px;
  font-weight: 500;
  font-family: ${getFont('roboto')};
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background-color: ${getColor('indigo.50')};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  svg {
    font-size: 18px;
  }
`

export const PermissionsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const PermissionChipsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

export const AccordionWrapper = styled.div`
  width: 100%;
`

export const StyledAccordion = styled(Accordion)<{ $hasError?: boolean }>`
  border: 1px solid
    ${({ $hasError }) =>
      $hasError ? getColor('red.400') : getColor('purple.400')};
  border-radius: 20px;
  overflow: hidden;
  background-color: ${getColor('indigo.100')};

  &.MuiAccordion-root {
    border-radius: 20px;
    box-shadow: none;

    &:before {
      display: none;
    }

    &.Mui-expanded {
      margin: 0;
      border-radius: 20px;
    }

    &:first-of-type {
      border-radius: 20px;
    }

    &:last-of-type {
      border-radius: 20px;
    }
  }
`

export const StyledAccordionSummary = styled(AccordionSummary)`
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${getColor('indigo.50')};
  }

  & .MuiAccordionSummary-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 12px 0;
  }

  &.Mui-expanded {
    min-height: 48px;
  }
`

export const ResourceTitle = styled(Typography)`
  && {
    flex-grow: 1;
    font-size: 14px;
    font-weight: 500;
    font-family: ${getFont('roboto')};
    color: ${getColor('blue.800')};
    margin-right: 8px;
  }
`

export const CounterChip = styled(Chip)`
  && {
    background-color: ${getColor('indigo.100')};
    color: ${getColor('blue.800')};
    font-family: ${getFont('roboto')};
    font-weight: bold;
    margin-right: 4px;
    min-width: 52px;
  }
`

export const StyledAccordionDetails = styled(AccordionDetails)<{
  $hasError?: boolean
}>`
  && {
    padding: 16px;
    border-top: 1px solid
      ${({ $hasError }) =>
        $hasError ? getColor('red.400') : getColor('purple.400')};
  }
`

export const AutomaticPermissionNote = styled.div`
  margin-top: 8px;
  color: ${getColor('blue.800')};
  font-size: 13px;
  font-family: ${getFont('roboto')};
`

export const ErrorMessageContainer = styled.div`
  padding: 0 16px 16px;
  color: ${getColor('red.600')};
  font-size: 12px;
  font-family: ${getFont('roboto')};
`
