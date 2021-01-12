import React, { Fragment, memo } from 'react'
import Tooltip from '../../../app/components/core/Tooltip'

import {
  Crumb,
  CrumbArrow,
  ElipsisColor,
  WrapperRoundIcon,
  WrapperSquareIcon,
  Link,
  ModuleText,
  SubModuleText
} from './styled'

import { getColor } from '../../../app/helpers/theme'
import iconLoader from '../../../helpers/iconLoader'
import { SdkModels } from '@devopness/sdk-js'

interface IconData {
  iconName: string;
  bgColorIcon: string;
}

interface CrumbProgressViewerProps {
  /**
   * Maximum crumb width
   */
  maxWidth?: number;
  /**
   * Informs the data of the icon that refers to the module.
   * The name that is entered in the 'iconName' property, can be found in file src/helper/iconLoader.
   * The 'bgColorIcon' property is informed the color that must be filled in the bottom of the icon.
   */
  moduleIcon?: IconData;
  /**
   * Current action status
   */
  status: SdkModels.ActionStatus;
  /**
   * Name of the module in which action is being performed.
   */
  registeredModuleName?: string;
  /**
    * Module name where the action is taking place
    */
  moduleName: string;
  /**
   * If the module is a type of link, this property receives
   * its url, activating the navigation mode
   */
  registeredModuleNameLink?: string;
  /**
   * states whether to insert a description line
   */
  showModuleSubDescription?: boolean;
  /**
   * Module description
   */
  moduleSubDescription?: string;
  /**
   * Informs you if it is in the process of loading
   */
  loading: boolean;
  /**
   * Informs whether to highlight the crumb background color
   */
  focusInCrumb?: boolean;
  /**
   * Remove crumb arrow
   */
  notCrumbArrow?: boolean;
  /**
   * Badge loading variations
   */
  typeWrapperIcon: 'wrapperRoundIcon' | 'wrapperSquareIcon';
  children: JSX.Element;
}

const mountModuleDescription = (moduleName: string, registeredModuleName: string | undefined) => {
  if (registeredModuleName !== undefined && registeredModuleName !== '') {
    return `${moduleName}: ${registeredModuleName}`
  }
  return moduleName
}

const getIconColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress: return getColor('progress50')
    case SdkModels.ActionStatus.Completed: return getColor('success50')
    case SdkModels.ActionStatus.Failed: return getColor('failed50')
    case SdkModels.ActionStatus.Pending: return getColor('gray50')
  }
}

const iconSwitcher = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress: return iconLoader('lens', 14, getIconColor(status))
    case SdkModels.ActionStatus.Completed: return iconLoader('checkCircle', 14, getIconColor(status))
    case SdkModels.ActionStatus.Failed: return iconLoader('error', 14, getIconColor(status))
    case SdkModels.ActionStatus.Pending: return iconLoader('snooze', 14, getIconColor(status))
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
}: CrumbProgressViewerProps) => {
  const wrapperIcon = () => {
    if (typeWrapperIcon === 'wrapperSquareIcon' && moduleIcon?.iconName) {
      return <WrapperSquareIcon color={moduleIcon.bgColorIcon}>
        {iconLoader(moduleIcon.iconName, 14, 'white')}
      </WrapperSquareIcon>
    } else {
      return <WrapperRoundIcon>{iconSwitcher(status)}</WrapperRoundIcon>
    }
  }

  return (<Fragment>
    <Crumb
      maxWidth={maxWidth}
      typeWrapperIcon={typeWrapperIcon}
      status={status}
      focusInCrumb={focusInCrumb}
      showModuleSubDescription={!loading && showModuleSubDescription}
    >
      {
        loading
          ? children
          : <ElipsisColor>
            {wrapperIcon()}
            <Tooltip
              styles={null}
              disabled={false}
              title={`${registeredModuleName}`}
              onlyWithEllipsisPoints
              simpleText
            >
              <ModuleText>
                {
                  registeredModuleNameLink
                    ? <Fragment>
                      {`${moduleName}: `} <Link href={registeredModuleNameLink}>{registeredModuleName}</Link>
                    </Fragment>
                    : mountModuleDescription(moduleName, registeredModuleName)
                }
              </ModuleText>
            </Tooltip>
          </ElipsisColor>
      }
      {
        (!loading && showModuleSubDescription) &&
        <Tooltip
          styles={null}
          disabled={false}
          title={`${moduleSubDescription}`}
          onlyWithEllipsisPoints
          simpleText
        >
          <SubModuleText>{moduleSubDescription}</SubModuleText>
        </Tooltip>
      }
    </Crumb>
    {!notCrumbArrow && <CrumbArrow status={status} focusInCrumb={focusInCrumb} />}
  </Fragment>)
}

export default memo(CrumbProgressViewer)
