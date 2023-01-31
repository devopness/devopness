import React, { Fragment, memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import Tooltip from '../../components/Tooltip'
import iconLoader, { IconType } from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'
import CrumbLoading from './CrumbLoading'
import CrumbProgressViewer from './CrumbProgressViewer'
import {
  GridWrapper,
  FirstLine,
  SecondLine,
  RoundIconWrapper,
  StatusInformation,
  Status,
  TopicContent,
} from './styled'

interface IconData {
  iconName: string
  bgColorIcon: string
}

export interface ProgressViewerHeaderData {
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
  actionTypeHumanReadable: string
  /**
   * Module name where the action is taking place
   */
  moduleName: string
  /**
   * Environment linked to action
   */
  environmentName: string
  /**
   * Informs the data of the icon that refers to the module.
   * The name that is entered in the 'iconName' property, can be found in file src/helper/iconLoader.
   * The 'bgColorIcon' property is informed the color that must be filled in the bottom of the icon.
   */
  moduleIcon: IconData
  /**
   * Current action status
   */
  status: SdkModels.ActionStatus
  /**
   * Name of the module in which action is being performed.
   */
  registeredModuleName?: string
  /**
   * If the module is a type of link, this property receives
   * its url, activating the navigation mode
   */
  registeredModuleNameLink?: string
  /**
   * Time the action was initiated
   */
  startedAt: string
  /**
   * Responsible for the action
   */
  triggeredBy: string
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
  showModuleSubDescription: boolean
  /**
   * Module description
   */
  moduleSubDescription?: string
  /**
   * Success servers counter
   */
  successCounter: number
  /**
   * Failed servers counter
   */
  failedCounter: number
  /**
   * Informs you if it is in the process of loading
   */
  isLoading: boolean
}

const StatusAdapter = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Completed:
      return 'Success'
    case SdkModels.ActionStatus.Failed:
      return 'Failed'
    case SdkModels.ActionStatus.InProgress:
      return 'In progress'
    case SdkModels.ActionStatus.Pending:
      return 'Waiting'
    case SdkModels.ActionStatus.Queued:
      return 'Queued'
    default:
      return 'Waiting'
  }
}

const ProgressViewerHeader = ({
  actionTypeHumanReadable,
  moduleName,
  environmentName,
  moduleIcon,
  status,
  registeredModuleName,
  registeredModuleNameLink,
  startedAt,
  triggeredBy,
  showModuleSubDescription,
  moduleSubDescription,
  successCounter,
  failedCounter,
  isLoading,
}: ProgressViewerHeaderData) => {
  return (
    <GridWrapper>
      <FirstLine status={status} data-testid="progress-viewer-header">
        <CrumbProgressViewer
          key="1"
          maxWidth={'max-content'}
          status={status}
          moduleName={StatusAdapter(status)}
          loading={isLoading}
          typeWrapperIcon="wrapperRoundIcon"
          focusInCrumb
        >
          <CrumbLoading
            widthLoadingBar={50}
            typeWrapperIcon="wrapperRoundIcon"
          />
        </CrumbProgressViewer>
        <CrumbProgressViewer
          key="2"
          status={status}
          loading={isLoading}
          moduleName={moduleName}
          actionTypeHumanReadable={actionTypeHumanReadable}
          moduleIcon={{
            iconName: moduleIcon.iconName as IconType,
            bgColorIcon: moduleIcon.bgColorIcon,
          }}
          showModuleSubDescription={showModuleSubDescription}
          moduleSubDescription={moduleSubDescription}
          registeredModuleName={registeredModuleName}
          registeredModuleNameLink={registeredModuleNameLink}
          typeWrapperIcon="wrapperSquareIcon"
        >
          <CrumbLoading
            widthLoadingBar={180}
            typeWrapperIcon="wrapperSquareIcon"
          />
        </CrumbProgressViewer>
        <CrumbProgressViewer
          key="3"
          moduleName="Environment"
          moduleIcon={{
            iconName: 'cubes',
            bgColorIcon: getColor('environment'),
          }}
          registeredModuleName={environmentName}
          status={status}
          loading={isLoading}
          typeWrapperIcon="wrapperSquareIcon"
          notCrumbArrow
        >
          <CrumbLoading
            widthLoadingBar={180}
            typeWrapperIcon="wrapperSquareIcon"
          />
        </CrumbProgressViewer>
      </FirstLine>

      <SecondLine status={status}>
        <TopicContent
          key="startedAt"
          justifySelf="left"
          isDisabled={!(startedAt?.length > 0)}
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Tooltip title={`${startedAt}`} enableOnlyWithEllipsisPoints>
              Started at: {startedAt || '—'}
            </Tooltip>
          )}
        </TopicContent>
        <TopicContent
          key="triggeredBy"
          justifySelf="center"
          isDisabled={!(triggeredBy?.length > 0)}
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Tooltip title={`${triggeredBy}`} enableOnlyWithEllipsisPoints>
              By: {triggeredBy || '—'}
            </Tooltip>
          )}
        </TopicContent>
        <StatusInformation>
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Fragment>
              <Status key="success" isDisabled={successCounter === 0}>
                <RoundIconWrapper>
                  {iconLoader(
                    'checkCircle',
                    14,
                    successCounter > 0
                      ? getColor('success50')
                      : getColor('gray')
                  )}
                </RoundIconWrapper>
                {`Success: ${successCounter > 0 ? successCounter : '—'}`}
              </Status>
              <Status key="failed" isDisabled={failedCounter === 0}>
                <RoundIconWrapper>
                  {iconLoader(
                    'error',
                    14,
                    failedCounter > 0 ? getColor('failed50') : getColor('gray')
                  )}
                </RoundIconWrapper>
                {`Failed: ${failedCounter > 0 ? failedCounter : '—'}`}
              </Status>
            </Fragment>
          )}
        </StatusInformation>
      </SecondLine>
    </GridWrapper>
  )
}

export default memo(ProgressViewerHeader)
