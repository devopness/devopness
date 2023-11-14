import styled, { css } from 'styled-components'

import { getColor } from 'src/helpers/theme'

interface OptionProps {
  optionSelected?: boolean
  isCreateLink?: boolean
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  overflow: hidden;
`

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 120px;
`

export const BoxLoader = styled.div`
  width: 50px;
  height: 50px;
`

export const NoOption = styled.div`
  color: ${getColor('tailwind.gray.600')};
`

export const OptionSelectedWrapper = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  width: 100%;
  font-size: 13px;
  min-width: 0;
  color: ${getColor('tailwind.gray.600')};
  margin-right: 6px;
  ${ellipsisStyle}
`

export const OptionWrapper = styled.div<OptionProps>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  ${({ isCreateLink }) =>
    isCreateLink &&
    css`
      justify-content: center;
      border-top: 1px solid ${getColor('stroke')};
      font-weight: bold;
    `};
  height: 100%;
  color: ${getColor('secondary')};
  padding-left: 15px;

  path,
  circle,
  polygon {
    stroke: currentColor;
  }
`

export const OptionLabel = styled.span`
  grid-column: 2 / 3;
  padding-left: 6px;
  ${ellipsisStyle}
`
