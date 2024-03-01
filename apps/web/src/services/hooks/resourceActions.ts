import type { ApiResponse } from '@devopness/sdk-js'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import int from 'src/utils/int'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

const ACTIONABLE_RESOURCES_STATIC_DATA = {
  daemon: {
    resource_type_human_readable: 'Daemon',
    resource_type_human_readable_plural: 'Daemons',
    supported_operations: [
      {
        operation: 'get_status',
        operation_human_readable: 'Get status',
      },
      {
        operation: 'restart',
        operation_human_readable: 'Restart',
      },
    ],
  },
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
  const { apiMutate } = useHandleApiMutate()

  const resourceId = int(props.resourceId)
  const environmentId = int(props.environmentId)

  const daemonActionsHandler = (action: ResourceAction) => {
    if (!isDefined(resourceId)) return

    type SUPPORTED_DAEMON_ACTIONS = Exclude<
      Extract<
        ResourceAction,
        (typeof ACTIONABLE_RESOURCES_STATIC_DATA)['daemon']['supported_operations'][number]['operation']
      >,
      'deploy'
    >

    const SUPPORTED_ACTIONS = {
      restart: () => devopnessApi.daemons.restartDaemon(resourceId, {}),
      get_status: () => devopnessApi.daemons.getStatusDaemon(resourceId, {}),
    } as const satisfies {
      [action in SUPPORTED_DAEMON_ACTIONS]: () => Promise<ApiResponse<void>>
    }

    if (!isObjectKeyValidator(SUPPORTED_ACTIONS)(action)) return

    apiMutate(SUPPORTED_ACTIONS[action])
  }

  const serverActionsHandler = (action: ResourceAction) => {
    if (!isDefined(resourceId)) return

    type SUPPORTED_SERVER_ACTIONS = Exclude<
      Extract<
        ResourceAction,
        (typeof ACTIONABLE_RESOURCES_STATIC_DATA)['server']['supported_operations'][number]['operation']
      >,
      'deploy'
    >

    const SUPPORTED_ACTIONS = {
      start: () => devopnessApi.servers.startServer(resourceId),
      stop: () => devopnessApi.servers.stopServer(resourceId),
      restart: () => devopnessApi.servers.restartServer(resourceId),
      get_status: () => devopnessApi.servers.getStatusServer(resourceId),
    } as const satisfies {
      [action in SUPPORTED_SERVER_ACTIONS]: () => Promise<ApiResponse<void>>
    }

    if (!isObjectKeyValidator(SUPPORTED_ACTIONS)(action)) return

    apiMutate(SUPPORTED_ACTIONS[action])
  }

  const serviceActionsHandler = (action: ResourceAction) => {
    if (!isDefined(resourceId) || !isDefined(environmentId)) return

    type SUPPORTED_SERVICE_ACTIONS = Exclude<
      Extract<
        ResourceAction,
        (typeof ACTIONABLE_RESOURCES_STATIC_DATA)['service']['supported_operations'][number]['operation']
      >,
      'deploy'
    >

    const SUPPORTED_ACTIONS = {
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
    } as const satisfies {
      [action in SUPPORTED_SERVICE_ACTIONS]: () => Promise<ApiResponse<void>>
    }

    if (!isObjectKeyValidator(SUPPORTED_ACTIONS)(action)) return

    apiMutate(SUPPORTED_ACTIONS[action])
  }

  return {
    daemon: daemonActionsHandler,
    server: serverActionsHandler,
    service: serviceActionsHandler,
  }
}

export type { ResourceAction }
export { useResourceActions }
