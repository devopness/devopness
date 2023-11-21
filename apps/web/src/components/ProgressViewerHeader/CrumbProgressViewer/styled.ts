import { SdkModels } from '@devopness/sdk-js'
import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'

interface CrumbProps {
  maxWidth?: string
  status: SdkModels.ActionStatus
  focusInCrumb?: boolean
  showModuleSubDescription?: boolean
  typeWrapperIcon: 'wrapperRoundIcon' | 'wrapperSquareIcon'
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
      return getColor('tailwind.blue.300')
    case SdkModels.ActionStatus.Completed:
      return getColor('tailwind.green.200')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('tailwind.yellow.200')
    case SdkModels.ActionStatus.Failed:
      return getColor('tailwind.red.200')
    case SdkModels.ActionStatus.Skipped:
      return getColor('tailwind.gray.200')
    default:
      return getColor('tailwind.gray.200')
  }
}

export const getBorderColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('tailwind.blue.400')
    case SdkModels.ActionStatus.Completed:
      return getColor('tailwind.green.300')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('tailwind.yellow.300')
    case SdkModels.ActionStatus.Failed:
      return getColor('tailwind.red.300')
    case SdkModels.ActionStatus.Skipped:
      return getColor('tailwind.gray.300')
    default:
      return getColor('tailwind.gray.200')
  }
}

export const getIconColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('tailwind.blue.600')
    case SdkModels.ActionStatus.Completed:
      return getColor('tailwind.green.600')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('tailwind.yellow.600')
    case SdkModels.ActionStatus.Failed:
      return getColor('tailwind.red.500')
    case SdkModels.ActionStatus.Skipped:
      return getColor('tailwind.gray.400')
    default:
      return getColor('tailwind.gray.200')
  }
}

const gridTemplateWithTwoColumns = css`
  grid-template-areas:
    'icon title'
    'icon branch';
  grid-template-rows: 17px 16px;
  grid-template-columns: auto 1fr;
`

const gridTemplateWithOneColumn = css`
  grid-template-areas: 'icon title';
  grid-template-columns: auto 1fr;
`

export const Crumb = styled.span<CrumbProps>`
  display: grid;
  ${(props) => {
    return props.showModuleSubDescription
      ? gridTemplateWithTwoColumns
      : gridTemplateWithOneColumn
  }};
  grid-column-gap: ${(props) =>
    props.typeWrapperIcon === 'wrapperRoundIcon' ? 10 : 15}px;
  align-items: center;
  height: 32px;
  max-width: ${(props) => (props?.maxWidth ? `${props?.maxWidth}` : '38%')};
  width: 100%;
  background-color: ${(props) =>
    props?.focusInCrumb && getStatusTabColor(props.status)};
  font-size: 14px;
  color: ${getColor('tailwind.gray.600')};
  padding: 16px 30px 16px 30px;
  position: relative;
  transition: background-color 0.3s;
  z-index: 2;
  ${ellipsisStyle}
`

export const ElipsisColor = styled.div`
  display: contents;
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
  color: ${getColor('tailwind.purple.500')};
  font-weight: bold;
  font-size: 14px;
  text-decoration: none;
`

export const ModuleText = styled.span`
  grid-area: title;
  font-size: 14px;
  font-weight: bold;
  color: ${getColor('tailwind.gray.600')};
`

export const SubModuleText = styled.span`
  font-size: 13px;
  font-weight: normal;
  grid-area: branch;
  ${ellipsisStyle}
`
