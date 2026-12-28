import { useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Button,
  getColor,
  LoadStarship,
  TokenStatus,
  Tooltip,
} from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { resourceTypePluralToHumanReadablePlural } from 'src/constants/resourceTypes'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import usePagination from 'src/hooks/usePagination'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'
import { useProjectAPITokens } from 'src/services/hooks/projectsAPITokens'
import { formatDateTime } from 'src/utils/timeFormatters'

import { ApiTokensMobileCards } from './ApiTokensMobileCards'
import { EmptyTokenState } from './EmptyTokenState'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function ApiTokensSummary() {
  const { isLoaded: isAuthInitialized } = useAuth()
  const { projectId } = useParams({ from: '/projects/$projectId/api-tokens/' })
  const navigate = useNavigate()
  const isMobile = useMediaQuery('(max-width:768px)')

  const resourceType = getResourceTypePluralFromUrl(location.pathname)

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  // API tokens can only be managed by the organization owner
  const { data: isProjectOwner, isLoading: isLoadingIsProjectOwner } =
    useIsProjectOwner(projectId)
  const canAddApiToken = isLoadingIsProjectOwner || isProjectOwner
  const addApiTokenDisabledTooltip = `Only the organization owner can manage ${resourceTypePluralToHumanReadablePlural['api-tokens']}.`

  const { data: project } = useProject(projectId)
  const orgUrlSlug = project?.organization?.url_slug
  const {
    data: tokens,
    isLoading,
    pageCount,
  } = useProjectAPITokens({
    projectId: projectId,
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedTokens = useMemo(
    () =>
      tokens?.map((token) => {
        const formattedExpiresAt =
          (token.status === SdkModels.ApiTokenStatus.Active ||
            token.status === SdkModels.ApiTokenStatus.Expired) &&
          token.expires_at
            ? formatDateTime(token.expires_at)
            : '-'

        const formattedName = (
          <NavigationLink to={`/projects/${projectId}/api-tokens/${token.id}`}>
            {token.name}
          </NavigationLink>
        )

        const formattedRole =
          orgUrlSlug && token.role?.id ? (
            <NavigationLink to={`/@${orgUrlSlug}/roles/${token.role.id}`}>
              {token.role.name}
            </NavigationLink>
          ) : (
            (token.role?.name ?? '-')
          )

        return {
          ...token,
          name: formattedName,
          role: formattedRole,
          status: <TokenStatus status={token.status} />,
          expires_at: formattedExpiresAt,
          revoked_at: token.revoked_at ? formatDateTime(token.revoked_at) : '-',
          last_used_at: token.last_used_at
            ? formatDateTime(token.last_used_at)
            : '-',
          created_at: formatDateTime(token.created_at),
          rotate: (
            <Tooltip
              title={
                token.status === SdkModels.ApiTokenStatus.Revoked
                  ? 'Revoked tokens cannot be rotated'
                  : ''
              }
              enterTouchDelay={0}
            >
              <span
                style={{
                  display: 'inline-flex',
                  cursor:
                    token.status === SdkModels.ApiTokenStatus.Revoked
                      ? 'not-allowed'
                      : 'auto',
                }}
              >
                <Button
                  typeSize="medium"
                  buttonType="outlinedSecondary"
                  icon="key"
                  disabled={token.status === SdkModels.ApiTokenStatus.Revoked}
                  noPointerEvents={
                    token.status === SdkModels.ApiTokenStatus.Revoked
                  }
                  onClick={() =>
                    navigate({
                      to: `/projects/${projectId}/api-tokens/${token.id}/rotate`,
                    })
                  }
                >
                  Rotate
                </Button>
              </span>
            </Tooltip>
          ),
          revoke: (
            <Button
              typeSize="medium"
              backgroundColor={getColor('red.500')}
              borderColor={getColor('red.500')}
              disabled={token.status === 'revoked'}
              onClick={() =>
                navigate({
                  to: `/projects/${projectId}/api-tokens/${token.id}/revoke`,
                })
              }
            >
              Revoke
            </Button>
          ),
        }
      }),
    [tokens, projectId, orgUrlSlug, navigate]
  )

  const tokensSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'role',
        header: 'Role',
      },
      {
        name: 'status',
        header: 'Status',
      },
      {
        name: 'expires_at',
        header: 'Expiration',
      },
      {
        name: 'revoked_at',
        header: 'Revoked at',
      },
      {
        name: 'last_used_at',
        header: 'Last usage',
      },
      {
        name: 'created_at',
        header: 'Created at',
      },
      {
        name: 'rotate',
        header: '',
      },
      {
        name: 'revoke',
        header: '',
      },
    ],
    []
  )

  if (!isAuthInitialized || isLoading) {
    return <LoadStarship />
  }

  if (!tokens.length) {
    return (
      <EmptyTokenState
        url={`/projects/${projectId}/api-tokens/add`}
        resourceType={resourceType as ResourceTypePlural}
        disabled={!canAddApiToken}
        disabledTooltip={addApiTokenDisabledTooltip}
      />
    )
  }

  if (isMobile) {
    return (
      <ApiTokensMobileCards
        tokens={tokens}
        projectId={projectId}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        orgUrlSlug={project?.organization?.url_slug}
        disabledAdd={!canAddApiToken}
        disabledAddTooltip={addApiTokenDisabledTooltip}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedTokens || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={tokensSchema}
      navigateCallback={() => {}}
      resourceTypeHumanReadable="token"
    />
  )
}

export { ApiTokensSummary }
