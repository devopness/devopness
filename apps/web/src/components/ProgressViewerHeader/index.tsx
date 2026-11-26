import { Fragment, memo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { SdkModels } from '@devopness/sdk-js'
import { Button, Tooltip } from '@devopness/ui-react'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'

import type { IconType } from '../../helpers/iconLoader'
import iconLoader from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'
import CrumbLoading from './CrumbLoading'
import CrumbProgressViewer from './CrumbProgressViewer'
import {
  FirstLine,
  FourthLine,
  GridWrapper,
  RoundIconWrapper,
  SecondLine,
  Status,
  StatusInformation,
  ThirdLine,
  TopicContent,
} from './styled'

interface IconData {
  iconName: string
  bgColorIcon: string
}

type ModuleSubDescription = {
  content: string | undefined
  link?: string
}

type ActionContext = 'organization' | 'project' | 'environment'

const ACTION_CONTEXT_CONFIG = {
  organization: {
    label: 'Organization',
    iconName: resourceTypeToIcon.organization,
    bgColorIcon: getColor(resourceTypeToColor.organization),
  },
  project: {
    label: 'Project',
    iconName: resourceTypeToIcon.project,
    bgColorIcon: getColor(resourceTypeToColor.project),
  },
  environment: {
    label: 'Environment',
    iconName: resourceTypeToIcon.environment,
    bgColorIcon: getColor(resourceTypeToColor.environment),
  },
} as const

interface ProgressViewerHeaderData {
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
   * Action context (organization/project/environment level)
   */
  actionContext: ActionContext
  /**
   * Name of the context (organization name, project name, or environment name)
   */
  actionContextName: string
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
   * Action ID that was retried
   */
  retryOf?: SdkModels.Action['retry_of']
  /**
   * Current action status human readable
   */
  statusHumanReadable: string
  /**
   * Current action status reason human readable
   */
  statusReasonHumanReadable: string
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
   * Optional comment provided when the action was manually triggered
   */
  triggerComment?: string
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
   * Array of content that will be displayed below the module name
   * @example
   * "Server 1"
   * "moduleSubDescription[0]"
   * "moduleSubDescription[1]"
   */
  moduleSubDescription?: ModuleSubDescription[]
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
  /**
   * Action data object that contains the information about the action, such as commit message, commit author, etc.
   */
  data?: SdkModels.ActionData | null
  /**
   * Retry action function
   */
  retryAction?: () => Promise<void>
}

function ProgressViewerHeader({
  actionTypeHumanReadable,
  moduleName,
  actionContext,
  actionContextName,
  moduleIcon,
  status,
  statusHumanReadable,
  statusReasonHumanReadable,
  registeredModuleName,
  registeredModuleNameLink,
  startedAt,
  triggeredBy,
  triggerComment,
  showModuleSubDescription,
  moduleSubDescription,
  successCounter,
  failedCounter,
  isLoading,
  retryOf,
  retryAction,
}: ProgressViewerHeaderData) {
  const contextData = ACTION_CONTEXT_CONFIG[actionContext]

  return (
    <GridWrapper>
      <FirstLine
        $status={status}
        data-testid="progress-viewer-header"
      >
        <CrumbProgressViewer
          key="1"
          maxWidth={'max-content'}
          status={status}
          moduleName={statusHumanReadable}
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
          moduleName={contextData.label}
          moduleIcon={{
            iconName: contextData.iconName,
            bgColorIcon: contextData.bgColorIcon,
          }}
          registeredModuleName={actionContextName}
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

      <SecondLine $status={status}>
        <TopicContent
          key="statusReason"
          $justifySelf="left"
          $isDisabled={!statusReasonHumanReadable}
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Tooltip
              enableOnlyWithEllipsisPoints
              title={statusReasonHumanReadable}
            >
              Status Reason: {statusReasonHumanReadable}
            </Tooltip>
          )}
        </TopicContent>
        <TopicContent
          key="retryOf"
          $isDisabled={false}
          $justifySelf="right"
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <div style={{ display: 'flex', gap: '16px' }}>
              <div
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                Retry of:{' '}
                {retryOf ? (
                  <NavigationLink
                    title={`${retryOf}`}
                    to={`/actions/${retryOf}`}
                  >
                    {retryOf}
                  </NavigationLink>
                ) : (
                  '—'
                )}
              </div>
              <Button
                onClick={retryAction}
                typeSize="medium"
                disabled={status === SdkModels.ActionStatus.Pending}
              >
                Retry
              </Button>
            </div>
          )}
        </TopicContent>
      </SecondLine>

      <ThirdLine $status={status}>
        <TopicContent
          key="startedAt"
          $justifySelf="left"
          $isDisabled={!(startedAt?.length > 0)}
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Tooltip
              title={`${startedAt}`}
              enableOnlyWithEllipsisPoints
            >
              Started at: {startedAt || '—'}
            </Tooltip>
          )}
        </TopicContent>
        <TopicContent
          key="triggeredBy"
          $justifySelf="center"
          $isDisabled={!(triggeredBy?.length > 0)}
        >
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Tooltip
              title={`${triggeredBy}`}
              enableOnlyWithEllipsisPoints
            >
              By: {triggeredBy || '—'}
            </Tooltip>
          )}
        </TopicContent>
        <StatusInformation>
          {isLoading ? (
            <CrumbLoading widthLoadingBar={240} />
          ) : (
            <Fragment>
              <Status
                key="success"
                $isDisabled={successCounter === 0}
              >
                <RoundIconWrapper>
                  {iconLoader(
                    'success',
                    14,
                    successCounter > 0
                      ? getColor('green.600')
                      : getColor('slate.400')
                  )}
                </RoundIconWrapper>
                {`Success: ${successCounter > 0 ? successCounter : '—'}`}
              </Status>
              <Status
                key="failed"
                $isDisabled={failedCounter === 0}
              >
                <RoundIconWrapper>
                  {iconLoader(
                    'error',
                    14,
                    failedCounter > 0
                      ? getColor('red.500')
                      : getColor('slate.400')
                  )}
                </RoundIconWrapper>
                {`Failed: ${failedCounter > 0 ? failedCounter : '—'}`}
              </Status>
            </Fragment>
          )}
        </StatusInformation>
      </ThirdLine>

      {triggerComment && (
        <FourthLine $status={status}>
          <TopicContent
            key="triggerComment"
            $justifySelf="left"
            $isDisabled={false}
          >
            {isLoading ? (
              <CrumbLoading widthLoadingBar={240} />
            ) : (
              <Tooltip
                title={triggerComment}
                enableOnlyWithEllipsisPoints
              >
                Comment: {triggerComment}
              </Tooltip>
            )}
          </TopicContent>
        </FourthLine>
      )}
    </GridWrapper>
  )
}

export default memo(ProgressViewerHeader)
export type { ActionContext, ModuleSubDescription, ProgressViewerHeaderData }
