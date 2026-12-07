import { useMemo } from 'react'
import { useMediaQuery } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import usePagination from 'src/hooks/usePagination'
import { useRoles } from 'src/services/hooks/roles'
import { formatDateTime } from 'src/utils/timeFormatters'

import { OrganizationRoleMobileCards } from '../RolesMobileCards'
import { EmptyState } from './EmptyState'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface RoleSummaryProps {
  urlSlug: string
}

function RoleSummary({ urlSlug }: RoleSummaryProps) {
  const navigate = useNavigate()
  const isMobile = useMediaQuery('(max-width:600px)')
  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ organizationId: urlSlug })

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: roles,
    isLoading,
    pageCount,
  } = useRoles({
    urlSlug,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedData = useMemo(
    () =>
      (roles || []).map((role) => {
        const formattedName = (
          <NavigationLink
            to={`/@${urlSlug}/roles/${role.id}`}
            target="_self"
            hideExternalUrlIcon
          >
            {role.name}
          </NavigationLink>
        )

        return {
          id: role.id,
          name: formattedName,
          description: role.description || '-',
          createdBy: role.created_by_user?.name,
          createdAt: formatDateTime(role.created_at),
        }
      }),
    [roles, urlSlug]
  )

  const rolesSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'description',
        header: 'Description',
      },
      {
        name: 'createdBy',
        header: 'Created By',
      },
      {
        name: 'createdAt',
        header: 'Created At',
      },
    ],
    []
  )

  if (isMobile) {
    return (
      <OrganizationRoleMobileCards
        roles={roles}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        urlSlug={urlSlug}
      />
    )
  }

  if (!isLoading && !roles.length) {
    return (
      <EmptyState
        url={`/@${urlSlug}/roles/add`}
        disabled={isLoadingPermissions || !isUserAllowedTo('role:create')}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={rolesSchema}
      navigateCallback={(action, rowData) => {
        if (action === 'remove') {
          navigate({
            to: `/@${urlSlug}/roles/${rowData.id}/remove`,
          })
        }
      }}
      resourceTypeHumanReadable="role"
    />
  )
}

export { RoleSummary }
