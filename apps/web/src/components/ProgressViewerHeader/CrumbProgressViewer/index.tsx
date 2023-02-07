import React, { Fragment, memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import Tooltip from '../../../components/Tooltip'
import iconLoader, { IconType } from '../../../helpers/iconLoader'
import { getColor } from '../../../helpers/theme'
import Link from '../../Link'
import ArrowHead from '../../Shared/Arrow/Head'
import {
  Crumb,
  ElipsisColor,
  WrapperRoundIcon,
  WrapperSquareIcon,
  ModuleText,
  SubModuleText,
  getStageColor,
  getBorderColor,
} from './styled'

interface IconData {
  iconName: IconType
  bgColorIcon: string
}

interface CrumbProgressViewerProps {
  /**
   * Maximum crumb width
   */
  maxWidth?: string
  /**
   * Informs the data of the icon that refers to the module.
   * The name that is entered in the 'iconName' property, can be found in file src/helper/iconLoader.
   * The 'bgColorIcon' property is informed the color that must be filled in the bottom of the icon.
   */
  moduleIcon?: IconData
  /**
   * Current action status
   */
  status: SdkModels.ActionStatus
  /**
   * Name of the module in which action is being performed.
   */
  registeredModuleName?: string
  /**
   * Module name where the action is taking place
   */
  moduleName: string
  /**
   *
   * Human readable version of the action type
   *
   * @example
   * 'Deploy'
   * 'Provision'
   * 'Provision-check'
   * 'Add'
   *  more...
   */
  actionTypeHumanReadable?: string
  /**
   * If the module is a type of link, this property receives
   * its url, activating the navigation mode
   */
  registeredModuleNameLink?: string
  /**
   * states whether to insert a description line
   * below the module name using the 'moduleName' and 'actionTypeHumanReadable' properties
   *
   * @example
   * "Server 1"
   * "{moduleName}: {actionTypeHumanReadable}"
   *
   * true
   *  "Server 1"
   *  "Server: Add"
   *
   * false
   *  "Server 1"
   */
  showModuleSubDescription?: boolean
  /**
   * Module description
   */
  moduleSubDescription?: string
  /**
   * Informs you if it is in the process of loading
   */
  loading: boolean
  /**
   * Informs whether to highlight the crumb background color
   */
  focusInCrumb?: boolean
  /**
   * Remove crumb arrow
   */
  notCrumbArrow?: boolean
  /**
   * Badge loading variations
   */
  typeWrapperIcon: 'wrapperRoundIcon' | 'wrapperSquareIcon'
  children: JSX.Element
}

const mountModuleDescription = (
  moduleName: string,
  registeredModuleName: string | undefined
) => {
  if (registeredModuleName !== undefined && registeredModuleName !== '') {
    return registeredModuleName
  }
  return moduleName
}

const getIconColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress50')
    case SdkModels.ActionStatus.Completed:
      return getColor('success50')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed50')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued50')
    case SdkModels.ActionStatus.Pending:
      return getColor('gray10')
    default:
      return getColor('gray10')
  }
}

const iconSwitcher = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return iconLoader('lens', 14, getIconColor(status))
    case SdkModels.ActionStatus.Completed:
      return iconLoader('checkCircle', 14, getIconColor(status))
    case SdkModels.ActionStatus.Failed:
      return iconLoader('error', 14, getIconColor(status))
    case SdkModels.ActionStatus.Queued:
      return iconLoader('snooze', 14, getIconColor(status))
    case SdkModels.ActionStatus.Pending:
      return iconLoader('loading', 2, getIconColor(status))
    default:
      return iconLoader('more', 14, getIconColor(status))
  }
}

const CrumbProgressViewer = ({
  maxWidth,
  status,
  focusInCrumb,
  moduleName,
  registeredModuleName,
  registeredModuleNameLink,
  moduleSubDescription,
  showModuleSubDescription,
  notCrumbArrow,
  typeWrapperIcon,
  loading,
  moduleIcon,
  children,
  actionTypeHumanReadable,
}: CrumbProgressViewerProps) => {
  const wrapperIcon = () => {
    if (typeWrapperIcon === 'wrapperSquareIcon' && moduleIcon?.iconName) {
      return (
        <WrapperSquareIcon color={moduleIcon.bgColorIcon}>
          {iconLoader(moduleIcon.iconName, 14, 'white')}
        </WrapperSquareIcon>
      )
    } else {
      return <WrapperRoundIcon>{iconSwitcher(status)}</WrapperRoundIcon>
    }
  }

  return (
    <Fragment>
      <Crumb
        maxWidth={maxWidth}
        typeWrapperIcon={typeWrapperIcon}
        status={status}
        focusInCrumb={focusInCrumb}
        showModuleSubDescription={!loading && showModuleSubDescription}
        data-testid="crumb-progress-viewer"
      >
        {loading ? (
          children
        ) : (
          <ElipsisColor>
            {wrapperIcon()}
            <Tooltip title={moduleName} enableOnlyWithEllipsisPoints>
              <ModuleText>
                {registeredModuleNameLink ? (
                  <Fragment>
                    <Link
                      target="_blank"
                      fontSize="14px"
                      fontWeight="bold"
                      isExternalUrl
                      to={registeredModuleNameLink}
                    >
                      {registeredModuleName}
                    </Link>
                  </Fragment>
                ) : (
                  mountModuleDescription(moduleName, registeredModuleName)
                )}
              </ModuleText>
            </Tooltip>
          </ElipsisColor>
        )}
        {!loading && showModuleSubDescription && (
          <Tooltip
            title={`${moduleSubDescription}`}
            enableOnlyWithEllipsisPoints
          >
            <SubModuleText>{`${moduleName}: ${actionTypeHumanReadable}`}</SubModuleText>
          </Tooltip>
        )}
      </Crumb>
      {!notCrumbArrow && (
        <ArrowHead
          fill={focusInCrumb ? getStageColor(status) : 'transparent'}
          stroke={getBorderColor(status)}
          style={{ transition: 'all linear 0.3s' }}
        />
      )}
    </Fragment>
  )
}

export default memo(CrumbProgressViewer)
