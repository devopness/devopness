import { SdkModels } from '@devopness/sdk-js'
import { getColor } from 'src/helpers/theme'
import styled, { css } from 'styled-components'

interface CrumbProps {
  $maxWidth?: string
  $status: SdkModels.ActionStatus
  $focusInCrumb?: boolean
  $showModuleSubDescription?: boolean
  $typeWrapperIcon: 'wrapperRoundIcon' | 'wrapperSquareIcon'
}

interface IconProps {
  color: string
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`

export const getStatusTabColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('blue.300')
    case SdkModels.ActionStatus.Completed:
      return getColor('green.200')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('amber.150')
    case SdkModels.ActionStatus.Failed:
      return getColor('red.200')
    case SdkModels.ActionStatus.Skipped:
      return getColor('indigo.100')
    default:
      return getColor('indigo.100')
  }
}

export const getBorderColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('blue.400')
    case SdkModels.ActionStatus.Completed:
      return getColor('green.300')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('amber.300')
    case SdkModels.ActionStatus.Failed:
      return getColor('red.300')
    case SdkModels.ActionStatus.Skipped:
      return getColor('purple.300')
    default:
      return getColor('indigo.100')
  }
}

export const getIconColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('blue.600')
    case SdkModels.ActionStatus.Completed:
      return getColor('green.600')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('amber.500')
    case SdkModels.ActionStatus.Failed:
      return getColor('red.500')
    case SdkModels.ActionStatus.Skipped:
      return getColor('gray.600')
    default:
      return getColor('indigo.100')
  }
}

const gridTemplateWithOneColumn = css`
  grid-template-areas: 'icon title';
  grid-template-columns: auto minmax(0, 1fr);
`

export const Crumb = styled.span<CrumbProps>`
  display: grid;
  ${gridTemplateWithOneColumn}
  grid-column-gap: ${(props) =>
    props.$typeWrapperIcon === 'wrapperRoundIcon' ? 10 : 15}px;
  align-items: center;
  min-height: 32px;
  max-width: ${(props) => (props?.$maxWidth ? `${props?.$maxWidth}` : '38%')};
  width: 100%;
  background-color: ${(props) =>
    props?.$focusInCrumb && getStatusTabColor(props.$status)};
  font-size: 14px;
  color: ${getColor('blue.800')};
  padding: 16px 30px 16px 30px;
  position: relative;
  transition: background-color 0.3s;
  z-index: 2;
  ${ellipsisStyle}

  & > div {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
`

export const TextContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  ${ellipsisStyle}
`

export const WrapperRoundIcon = styled.div`
  grid-area: icon;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 14px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
`

export const WrapperSquareIcon = styled.div<IconProps>`
  grid-area: icon;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background-color: ${(props) => props.color};
`

export const Link = styled.a`
  cursor: pointer;
  color: ${getColor('purple.800')};
  font-weight: bold;
  font-size: 14px;
  text-decoration: none;
`

export const ModuleText = styled.span`
  display: block;
  min-width: 0;
  font-size: 14px;
  font-weight: bold;
  color: ${getColor('blue.800')};
  ${ellipsisStyle}
`

export const SubModuleTextContainer = styled.div`
  display: flex;
  min-width: 0;
  gap: 2px;
  flex-direction: column;
  font-size: 13px;
  font-weight: normal;
  ${ellipsisStyle}

  & > * {
    display: block;
    min-width: 0;
    ${ellipsisStyle}
  }
`
export const SubModuleText = styled.span``
