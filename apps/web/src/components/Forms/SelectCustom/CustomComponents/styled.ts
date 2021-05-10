import styled, { css } from 'styled-components'

import { getColor } from 'src/helpers/theme'

const ellipsisStyle = css`
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  overflow: hidden;
`

export const OptionSelected = styled.div`
  display: grid;
  grid-template-rows: auto auto;
  align-items: center;
  font-size: 13px;
  min-width: 0;
  color: ${getColor('gray40')};
  ${ellipsisStyle}
`
export const OptionValue = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`

export const OptionLabel = styled.span`
  padding-left: 6px;
  padding-right: 15px;
  ${ellipsisStyle}
`

export const OptionLabelBranch = styled.span`
  padding-left: 6px;
  font-weight: 500;
  padding-right: 15px;
  ${ellipsisStyle}
`

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100px;
`

export const BoxLoader = styled.div`
  margin-top: 30px;
  width: 50px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const NoOption = styled.div`
  color: ${getColor('gray40')};
`
