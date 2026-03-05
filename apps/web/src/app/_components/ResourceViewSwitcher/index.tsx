import React from 'react'
import { getColor, getFont } from 'src/helpers/theme'
import type { ResourceViewMode } from 'src/hooks/useResourceViewMode'
import styled from 'styled-components'

type ResourceViewSwitcherProps = {
  mode: ResourceViewMode
  onChange: (mode: ResourceViewMode) => void
}

const SwitcherContainer = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 9999px;
  border: 1px solid ${getColor('purple.275')};
  background-color: ${getColor('white')};
`

const ToggleButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 9999px;
  border: none;
  background-color: ${({ $active }) =>
    $active ? getColor('purple.800') : getColor('white')};
  color: ${({ $active }) =>
    $active ? getColor('white') : getColor('purple.800')};
  font-family: ${getFont('roboto')};
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: ${({ $active }) =>
      $active ? getColor('purple.800') : getColor('indigo.10')};
    color: ${({ $active }) =>
      $active ? getColor('white') : getColor('purple.800')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

const IconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
`

function GridIcon({ $active }: { $active: boolean }) {
  const stroke = $active ? getColor('white') : getColor('purple.800')
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="1"
        width="4"
        height="4"
        rx="1"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <rect
        x="9"
        y="1"
        width="4"
        height="4"
        rx="1"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <rect
        x="1"
        y="9"
        width="4"
        height="4"
        rx="1"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <rect
        x="9"
        y="9"
        width="4"
        height="4"
        rx="1"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
    </svg>
  )
}

function ListIcon({ $active }: { $active: boolean }) {
  const stroke = $active ? getColor('white') : getColor('purple.800')
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="2"
        width="12"
        height="10"
        rx="1"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <line
        x1="1"
        y1="5"
        x2="13"
        y2="5"
        stroke={stroke}
        strokeWidth="1"
      />
      <line
        x1="1"
        y1="8"
        x2="13"
        y2="8"
        stroke={stroke}
        strokeWidth="1"
      />
    </svg>
  )
}

export function ResourceViewSwitcher({
  mode,
  onChange,
}: ResourceViewSwitcherProps) {
  return (
    <SwitcherContainer
      role="tablist"
      aria-label="Resources view"
    >
      <ToggleButton
        type="button"
        role="tab"
        aria-selected={mode === 'grid'}
        $active={mode === 'grid'}
        onClick={() => onChange('grid')}
      >
        <IconWrapper>
          <GridIcon $active={mode === 'grid'} />
        </IconWrapper>
        Grid
      </ToggleButton>
      <ToggleButton
        type="button"
        role="tab"
        aria-selected={mode === 'list'}
        $active={mode === 'list'}
        onClick={() => onChange('list')}
      >
        <IconWrapper>
          <ListIcon $active={mode === 'list'} />
        </IconWrapper>
        List
      </ToggleButton>
    </SwitcherContainer>
  )
}

type ResourceViewToolbarProps = {
  mode: ResourceViewMode
  onChange: (mode: ResourceViewMode) => void
}

export function ResourceViewToolbar({
  mode,
  onChange,
}: ResourceViewToolbarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '1.5rem 2rem 0.5rem',
      }}
    >
      <ResourceViewSwitcher
        mode={mode}
        onChange={onChange}
      />
    </div>
  )
}

export default ResourceViewSwitcher
