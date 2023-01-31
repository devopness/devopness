import { SdkModels } from '@devopness/sdk-js'
import styled, { css } from 'styled-components'
import { getColor } from '../../../helpers/theme'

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

export const getStageColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress30')
    case SdkModels.ActionStatus.Completed:
      return getColor('success30')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed30')
    case SdkModels.ActionStatus.Pending:
      return getColor('grayBackground')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued40')
    default:
      return getColor('grayBackground')
  }
}

export const getBorderColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress40')
    case SdkModels.ActionStatus.Completed:
      return getColor('success40')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed40')
    case SdkModels.ActionStatus.Pending:
      return getColor('gray20')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued40')
    default:
      return getColor('gray20')
  }
}

export const getIconColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress50')
    case SdkModels.ActionStatus.Completed:
      return getColor('success50')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed50')
    case SdkModels.ActionStatus.Pending:
      return getColor('gray20')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued50')
    default:
      return getColor('gray20')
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
    props?.focusInCrumb && getStageColor(props.status)};
  font-size: 14px;
  color: ${getColor('gray40')};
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
  color: ${getColor('applications')};
  font-weight: bold;
  font-size: 14px;
  text-decoration: none;
`

export const ModuleText = styled.span`
  grid-area: title;
  font-size: 14px;
  font-weight: bold;
  color: ${getColor('gray40')};
`

export const SubModuleText = styled.span`
  font-size: 13px;
  font-weight: normal;
  grid-area: branch;
  ${ellipsisStyle}
`
