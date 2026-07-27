import type { CreditWarningSeverity } from 'src/constants/billing'
import { creditWarningSeverityToColor } from 'src/constants/billing'
import { getColor, getFont } from 'src/helpers/theme'
import styled from 'styled-components'

export const BellButtonWrapper = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  color: ${getColor('slate.600')};
  transition:
    background 120ms ease,
    color 120ms ease;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
    color: ${getColor('blue.800')};
  }
`

export const BadgeDot = styled.span<{
  $visible: boolean
  $variant?: 'failure' | 'invitation' | 'creditWarning'
  $severity?: CreditWarningSeverity
}>`
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: ${({ $variant }) => ($variant === 'creditWarning' ? '0' : '0 4px')};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $variant, $severity }) =>
    $variant === 'invitation'
      ? getColor('purple.800')
      : $variant === 'creditWarning'
        ? getColor(creditWarningSeverityToColor[$severity ?? 'warning'])
        : getColor('red.500')};
  color: white;
  font-family: ${getFont('roboto')};
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
  box-sizing: border-box;
  pointer-events: none;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 200ms ease;
  transition-delay: ${({ $visible }) => ($visible ? '100ms' : '0ms')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const BadgeSpinner = styled.span<{ $visible: boolean }>`
  position: absolute;
  top: 2px;
  right: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 200ms ease;
  transition-delay: ${({ $visible }) => ($visible ? '100ms' : '0ms')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const PanelContainer = styled.div`
  width: min(400px, calc(100vw - 24px));
  max-height: 520px;
  display: flex;
  flex-direction: column;
  background: ${getColor('white')};
  border-radius: 8px;
  box-shadow: 0 0 30px 0px rgba(0, 0, 0, 0.15);
  overflow: hidden;
`

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 12px 12px 16px;
  border-bottom: 1px solid ${getColor('slate.300')};
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 600;
  color: ${getColor('blue.800')};
  flex-shrink: 0;
`

export const PanelCloseButton = styled.button`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  color: ${getColor('slate.450')};
  font-size: 16px;
  line-height: 1;
  transition:
    background 120ms ease,
    color 120ms ease;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
    color: ${getColor('blue.800')};
  }
`

export const TabsRow = styled.div`
  display: flex;
  padding: 0 8px;
  border-bottom: 1px solid ${getColor('slate.300')};
  flex-shrink: 0;
`

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 10px 8px;
  margin: 0 4px;
  border: none;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? getColor('blue.800') : 'transparent')};
  background: transparent;
  cursor: pointer;
  font-family: ${getFont('roboto')};
  font-size: 12px;
  font-weight: 600;
  color: ${({ $active }) =>
    $active ? getColor('blue.800') : getColor('slate.450')};
  transition:
    color 120ms ease,
    border-color 120ms ease;

  &:hover {
    color: ${getColor('blue.800')};
  }
`

export const PanelBody = styled.div`
  overflow-y: auto;
  flex: 1;
`

export const EmptyState = styled.div`
  padding: 40px 16px;
  text-align: center;
  font-family: ${getFont('roboto')};
  font-size: 14px;
  color: ${getColor('slate.450')};
`

export const PanelSection = styled.div``

export const SectionLabel = styled.div`
  padding: 10px 16px 5px;
  font-family: ${getFont('roboto')};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${getColor('slate.450')};
`

export const ItemRow = styled.a<{ $statusColor: string; $muted?: boolean }>`
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px 10px 13px;
  text-decoration: none;
  cursor: pointer;
  border-left: 3px solid ${({ $statusColor }) => $statusColor};
  border-bottom: 1px solid ${getColor('slate.300')};
  transition: background 120ms ease;
  opacity: ${({ $muted }) => ($muted ? 0.55 : 1)};

  &:hover {
    background: rgba(0, 0, 0, 0.06);
  }

  &:last-child {
    border-bottom: none;
  }
`

export const ItemContent = styled.div`
  min-width: 0;
`

export const ItemChevron = styled.span`
  display: flex;
  align-self: center;
  flex-shrink: 0;
  transition: opacity 120ms ease;
  opacity: 0.4;

  ${ItemRow}:hover & {
    opacity: 0.8;
  }
`

export const ItemTitle = styled.div`
  margin: 0 0 3px;
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 600;
  color: ${getColor('blue.800')};
  display: flex;
  gap: 6px;
  align-items: center;
  min-width: 0;
`

export const ItemTitleOp = styled.span`
  flex-shrink: 0;
`

export const ItemTitleResourceGroup = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
`

export const ItemTitleResource = styled.span`
  font-weight: 400;
  color: ${getColor('slate.600')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`

export const ItemContext = styled.p`
  margin: 0 0 4px;
  font-family: ${getFont('roboto')};
  font-size: 12px;
  color: ${getColor('slate.450')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const ItemRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex-shrink: 0;
  padding-top: 1px;
`

export const ItemStatus = styled.span<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: ${getFont('roboto')};
  font-size: 12px;
  font-weight: 600;
  color: ${({ $color }) => $color};
  white-space: nowrap;
`

export const ItemMetaRight = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: ${getFont('roboto')};
  font-size: 11px;
  color: ${getColor('slate.450')};
  transition: color 120ms ease;

  ${ItemRow}:hover & {
    color: ${getColor('blue.800')};
  }
`

export const InviteActions = styled.div`
  display: flex;
  gap: 6px;
`

export const InviteAcceptButton = styled.button`
  padding: 3px 10px;
  border: none;
  border-radius: 4px;
  background: ${getColor('purple.800')};
  color: white;
  font-family: ${getFont('roboto')};
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export const InviteRejectButton = styled.button`
  padding: 3px 10px;
  border: 1px solid ${getColor('slate.300')};
  border-radius: 4px;
  background: transparent;
  color: ${getColor('slate.600')};
  font-family: ${getFont('roboto')};
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`
