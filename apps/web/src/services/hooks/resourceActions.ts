import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@reach/router'
import path from 'path'

import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const ACTIONABLE_RESOURCES_STATIC_DATA = {
  service: {
    resource_type_human_readable: 'Service',
    resource_type_human_readable_plural: 'Services',
    supported_operations: [
      {
        operation: 'deploy',
        operation_human_readable: 'Deploy',
      },
      {
        operation: 'get_status',
        operation_human_readable: 'Get status',
      },
      {
        operation: 'reload',
        operation_human_readable: 'Reload',
      },
      {
        operation: 'restart',
        operation_human_readable: 'Restart',
      },
    ],
  },
  server: {
    resource_type_human_readable: 'Server',
    resource_type_human_readable_plural: 'Servers',
    supported_operations: [
      {
        operation: 'deploy',
        operation_human_readable: 'Deploy',
      },
      {
        operation: 'get_status',
        operation_human_readable: 'Get status',
      },
      {
        operation: 'restart',
        operation_human_readable: 'Restart',
      },
      {
        operation: 'start',
        operation_human_readable: 'Start',
      },
      {
        operation: 'stop',
        operation_human_readable: 'Stop',
      },
    ],
  },
} as const

type ResourceAction =
  (typeof ACTIONABLE_RESOURCES_STATIC_DATA)[keyof typeof ACTIONABLE_RESOURCES_STATIC_DATA]['supported_operations'][number]['operation']

function useResourceActions(props: {
  resourceId?: string
  environmentId?: string
}) {
  const navigate = useNavigate()
  const { notifyError } = useNotifications()
  const { apiMutate } = useHandleApiMutate()

  const resourceId = int(props.resourceId)
  const environmentId = int(props.environmentId)

  const callbackSuccessDefault = (response: ApiResponse<void>) => {
    navigate(path.join('/actions', String(response.actionId)))
  }
  const callbackErrorDefault = (response: SdkExceptions.ApiError<any>) => {
    notifyError(response.message)
  }

  const serverActionsHandler = (action: ResourceAction) => {
    if (!isDefined(resourceId)) return

    type SUPPORTED_SERVER_ACTIONS = Extract<
      ResourceAction,
      (typeof ACTIONABLE_RESOURCES_STATIC_DATA)['server']['supported_operations'][number]['operation']
    >

    const SUPPORTED_ACTIONS = {
      start: () => devopnessApi.servers.startServer(resourceId),
      stop: () => devopnessApi.servers.stopServer(resourceId),
      restart: () => devopnessApi.servers.restartServer(resourceId),
      get_status: () => devopnessApi.servers.getStatusServer(resourceId),
    } satisfies {
      [action in SUPPORTED_SERVER_ACTIONS]?: () => Promise<ApiResponse<void>>
    } as { [action in ResourceAction]?: () => Promise<ApiResponse<void>> }

    const currentAction = SUPPORTED_ACTIONS[action]
    if (!isDefined(currentAction)) return

    apiMutate(currentAction, callbackSuccessDefault, callbackErrorDefault)
  }

  const serviceActionsHandler = (action: ResourceAction) => {
    if (!isDefined(resourceId) || !isDefined(environmentId)) return

    type SUPPORTED_SERVICE_ACTIONS = Extract<
      ResourceAction,
      (typeof ACTIONABLE_RESOURCES_STATIC_DATA)['service']['supported_operations'][number]['operation']
    >

    const SUPPORTED_SERVICE_ACTIONS = {
      reload: () =>
        devopnessApi.services.reloadService(resourceId, {
          environment_id: environmentId,
        }),
      restart: () =>
        devopnessApi.services.restartService(resourceId, {
          environment_id: environmentId,
        }),
      get_status: () =>
        devopnessApi.services.updateStatusService(resourceId, {
          environment_id: environmentId,
        }),
    } satisfies {
      [action in SUPPORTED_SERVICE_ACTIONS]?: () => Promise<ApiResponse<void>>
    } as { [action in ResourceAction]?: () => Promise<ApiResponse<void>> }

    const currentAction = SUPPORTED_SERVICE_ACTIONS[action]
    if (!isDefined(currentAction)) return

    apiMutate(currentAction, callbackSuccessDefault, callbackErrorDefault)
  }

  return {
    server: serverActionsHandler,
    service: serviceActionsHandler,
  }
}

export type { ResourceAction }
export { useResourceActions }
