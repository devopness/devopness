import type { SdkModels } from '@devopness/sdk-js'
import type { IconType } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import type { Operation } from 'src/hooks/useUserPermissions'
import type { TypeGuardReadonlyArray } from 'src/utils/typeGuards'
import { isDefined } from 'src/utils/typeGuards'

const actionStatusToIcon = {
  failed: 'error',
  queued: 'snooze',
  pending: 'lens',
  skipped: 'skip',
  waiting: 'pending',
  completed: 'success',
  'in-progress': 'loading',
} as const satisfies Record<`${SdkModels.ActionStatus}`, IconType>

const actionStatusToColor = {
  failed: 'red.500',
  queued: 'blue.600',
  pending: 'amber.500',
  skipped: 'gray.600',
  waiting: 'amber.500',
  completed: 'green.600',
  'in-progress': 'blue.600',
} as const satisfies Record<`${SdkModels.ActionStatus}`, Color>

/**
 * Internal operations that users cannot trigger from the action buttons or menus
 */
const INTERNAL_OPERATIONS = [
  'custom',
  'delete',
  'provision',
  'check_provisioned',
  'connect',
] satisfies Operation[] as unknown as TypeGuardReadonlyArray<Operation>

/**
 * Main action of the resource types whose most useful action is not `deploy`
 *
 * Only list exceptions here: `resolveResourceActions` already handles resource
 * types that support `deploy` or that have a single action.
 */
const PRIMARY_OPERATION_BY_RESOURCE_TYPE: Partial<Record<string, Operation>> = {
  // #4148: status checks are the most common server task, so Deploy moves to "More actions".
  servers: 'get_status',
}

type SupportedOperation =
  SdkModels.ResourceTypeRelation['supported_operations'][number]

type ResourceAction = {
  label: string
  /** URL segment of the page that runs the action */
  name: string
}

const toActionName = (operation: string) => operation.replaceAll('_', '-')

/**
 * Lists the actions users can trigger on a resource type
 */
const getActionMenuOperations = (
  supportedOperations: SupportedOperation[] = []
): ResourceAction[] =>
  supportedOperations.flatMap(
    ({ operation, operation_human_readable: label = '' }) =>
      isDefined(operation) && !INTERNAL_OPERATIONS.includes(operation)
        ? [{ label, name: toActionName(operation) }]
        : []
  )

/**
 * Decides which action is the main button of a resource page and which ones go
 * to its actions menu
 *
 * `menuActions` is undefined when a menu would add nothing to the main button.
 */
const resolveResourceActions = (
  resourceTypePlural: string | undefined,
  supportedOperations: SupportedOperation[] | undefined
): {
  primaryAction: ResourceAction | undefined
  menuActions: ResourceAction[] | undefined
} => {
  const actions = getActionMenuOperations(supportedOperations)

  if (actions.length <= 1) {
    return {
      primaryAction: actions.at(0),
      menuActions: undefined,
    }
  }

  const findAction = (operation: Operation | undefined) =>
    isDefined(operation)
      ? actions.find(({ name }) => name === toActionName(operation))
      : undefined

  const primaryAction =
    findAction(PRIMARY_OPERATION_BY_RESOURCE_TYPE[resourceTypePlural ?? '']) ??
    findAction('deploy')

  return {
    primaryAction,
    menuActions: actions.filter((action) => action !== primaryAction),
  }
}

export {
  actionStatusToIcon,
  actionStatusToColor,
  getActionMenuOperations,
  resolveResourceActions,
}

export type { ResourceAction }
