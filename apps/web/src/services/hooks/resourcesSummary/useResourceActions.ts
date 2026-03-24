import { useMemo } from 'react'
import { useStaticResourceType } from '@hooks/static'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import { isDefined } from 'src/utils/type-guards'

export function useResourceActions(
  resourceType: string
): ResourceSummaryTableProps['actions'] {
  const { data: staticResourceTypeData } = useStaticResourceType(resourceType)

  return useMemo(() => {
    const supportedOperations =
      staticResourceTypeData?.supported_operations.filter(
        (op) =>
          isDefined(op.operation) &&
          (!IGNORED_OPERATIONS_ACTIONS_MENU.includes(op.operation) ||
            op.operation === 'deploy')
      ) ?? []

    const actions = supportedOperations.map((op) => ({
      label: op.operation_human_readable ?? '',
      name: op.operation?.replaceAll('_', '-') ?? '',
    }))

    return {
      actions: actions.length > 0 ? actions : undefined,
      accept: resourceType === 'user-team-invitations' ? true : undefined,
      reject: resourceType === 'user-team-invitations' ? true : undefined,
      remove: [
        'team-memberships',
        'invitations',
      ].includes(resourceType)
        ? true
        : undefined,
    }
  }, [
    staticResourceTypeData,
    resourceType,
  ])
}
