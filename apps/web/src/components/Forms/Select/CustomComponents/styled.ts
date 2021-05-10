import styled, { css } from 'styled-components'

import { getColor } from 'src/helpers/theme'

interface PropsStyled {
  optionSelected?: boolean
  isCreateLink?: boolean
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  overflow: hidden;
`

const createLinkIcon = css`
  color: ${getColor('gray50')};
`

const createLink = css`
  justify-content: center;
  border-top: 1px solid ${getColor('stroke')};
  font-weight: bold;
`

const defaultValue = css`
  justify-content: flex-start;
  padding-left: 15px;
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
  color: ${getColor('gray40')};
`

export const Icon = styled.span<PropsStyled>`
  font-size: 20px;
  line-height: 0;
  margin-left: ${({ optionSelected }: PropsStyled) =>
    optionSelected ? '0px' : '6px'};
  margin-right: ${({ optionSelected }: PropsStyled) =>
    optionSelected ? '6px' : '0px'};
  ${({ isCreateLink }) => isCreateLink && createLinkIcon};
`

export const OptionValue = styled.div<PropsStyled>`
  display: flex;
  align-items: center;
  ${({ isCreateLink }) => (isCreateLink ? createLink : defaultValue)};
  height: 100%;
  color: ${getColor('secondary')};

  &:hover {
    color: ${getColor('white')};
  }

  &:hover ${Icon} {
    color: ${getColor('white')};
  }
`

export const OptionLabel = styled.span`
  padding-left: 6px;
  ${ellipsisStyle}
`

export const OptionSelected = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  font-size: 13px;
  min-width: 0;
  color: ${getColor('gray40')};

  ${ellipsisStyle}
`

export const OptionSelectedLabel = styled.span``
