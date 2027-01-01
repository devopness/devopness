import { useMemo } from 'react'
import { useStaticResourceType } from '@hooks/static'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { getActionMenuOperations } from 'src/constants/action'

export function useResourceActions(
  resourceType: string
): ResourceSummaryTableProps['actions'] {
  const { data: staticResourceTypeData } = useStaticResourceType(resourceType)

  return useMemo(() => {
    const actions = getActionMenuOperations(
      staticResourceTypeData?.supported_operations
    )

    return {
      actions: actions.length > 0 ? actions : undefined,
      accept: resourceType === 'user-team-invitations' ? true : undefined,
      reject: resourceType === 'user-team-invitations' ? true : undefined,
      remove: ['team-memberships', 'invitations'].includes(resourceType)
        ? true
        : undefined,
    }
  }, [staticResourceTypeData, resourceType])
}
