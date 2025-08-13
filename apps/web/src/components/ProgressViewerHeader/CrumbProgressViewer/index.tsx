import React, { Fragment, memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import {
  Crumb,
  TextContent,
  WrapperRoundIcon,
  WrapperSquareIcon,
  ModuleText,
  SubModuleTextContainer,
  getStatusTabColor,
  getBorderColor,
  getIconColor,
  SubModuleText,
} from './styled'
import NavigationLink from 'src/components/NavigationLink'
import ArrowHead from 'src/components/Shared/Arrow/Head'
import Tooltip from 'src/components/Tooltip'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'

import type { ModuleSubDescription } from '..'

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
   * Array of content that will be displayed below the module name
   * @example
   * "Server 1"
   * "moduleSubDescription[0]"
   * "moduleSubDescription[1]"
   */
  moduleSubDescription?: ModuleSubDescription[]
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

const iconSwitcher = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return iconLoader('loading', 14, getIconColor(status))
    case SdkModels.ActionStatus.Completed:
      return iconLoader('success', 14, getIconColor(status))
    case SdkModels.ActionStatus.Failed:
      return iconLoader('error', 14, getIconColor(status))
    case SdkModels.ActionStatus.Queued:
      return iconLoader('snooze', 14, getIconColor(status))
    case SdkModels.ActionStatus.Pending:
      return iconLoader('lens', 14, getIconColor(status))
    case SdkModels.ActionStatus.Skipped:
      return iconLoader('skip', 14, getIconColor(status))
    case SdkModels.ActionStatus.Waiting:
      return iconLoader('pending', 14, getIconColor(status))
    default:
      return iconLoader('more', 14, getIconColor(status))
  }
}

function CrumbProgressViewer({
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
}: CrumbProgressViewerProps) {
  function WrapperIcon() {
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
        showModuleSubDescription={showModuleSubDescription}
        data-testid="crumb-progress-viewer"
      >
        <ConditionalComponent condition={loading}>
          {children}
        </ConditionalComponent>
        <ConditionalComponent condition={!loading}>
          <div>
            <WrapperIcon />
            <TextContent>
              <Tooltip
                title={moduleName}
                enableOnlyWithEllipsisPoints
              >
                <ModuleText>
                  {registeredModuleNameLink ? (
                    <Fragment>
                      <NavigationLink
                        target="_blank"
                        fontSize="14px"
                        fontWeight="bold"
                        isExternalUrl
                        to={registeredModuleNameLink}
                      >
                        {registeredModuleName}
                      </NavigationLink>
                    </Fragment>
                  ) : (
                    mountModuleDescription(moduleName, registeredModuleName)
                  )}
                </ModuleText>
              </Tooltip>
              <ConditionalComponent
                condition={Boolean(showModuleSubDescription)}
              >
                <Tooltip
                  title={String(moduleSubDescription)}
                  enableOnlyWithEllipsisPoints
                >
                  <SubModuleTextContainer>
                    {moduleSubDescription?.map(
                      (subModuleDescription, index) => {
                        if (subModuleDescription.link)
                          return (
                            <NavigationLink
                              key={index}
                              target="_blank"
                              fontSize="14px"
                              isExternalUrl
                              to={subModuleDescription.link}
                            >
                              {subModuleDescription.content}
                            </NavigationLink>
                          )
                        return (
                          <SubModuleText key={index}>
                            {subModuleDescription.content}
                          </SubModuleText>
                        )
                      }
                    )}
                  </SubModuleTextContainer>
                </Tooltip>
              </ConditionalComponent>
            </TextContent>
          </div>
        </ConditionalComponent>
      </Crumb>
      <ConditionalComponent condition={Boolean(!notCrumbArrow)}>
        <ArrowHead
          fill={focusInCrumb ? getStatusTabColor(status) : 'transparent'}
          stroke={getBorderColor(status)}
          style={{
            transition: 'all linear 0.3s',
          }}
        />
      </ConditionalComponent>
    </Fragment>
  )
}

export default memo(CrumbProgressViewer)
