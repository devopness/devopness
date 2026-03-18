import { useMemo } from 'react'
import { TokenStatus } from '@components/TokenStatus'
import { SdkModels } from '@devopness/sdk-js'
import { Button, getColor, Link, LoadStarship } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import usePagination from 'src/hooks/usePagination'
import { useUserTokens } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

import { EmptyTokenState } from './EmptyTokenState'
import { PersonalAccessTokensMobileCards } from './PATsMobileCards'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function PersonalAccessTokensSummary() {
  const isMobile = useMediaQuery('(max-width:600px)')
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const resourceType = getResourceTypePluralFromUrl(location.pathname)
  const navigate = useNavigate()

  const {
    data: tokens,
    isLoading,
    pageCount,
  } = useUserTokens({
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedTokens = useMemo(
    () =>
      (tokens || []).map((token) => {
        const formattedExpiresAt =
          (token.status === SdkModels.ApiTokenStatus.Active ||
            token.status === SdkModels.ApiTokenStatus.Expired) &&
          token.expires_at
            ? formatDateTime(token.expires_at)
            : '-'

        const formattedName = (
          <Link
            to={`/profile/personal-access-tokens/${token.id}`}
            target="_self"
            hideExternalUrlIcon
          >
            {token.name}
          </Link>
        )

        return {
          ...token,
          name: formattedName,
          status: <TokenStatus status={token.status} />,
          expires_at: formattedExpiresAt,
          revoked_at: token.revoked_at ? formatDateTime(token.revoked_at) : '-',
          last_used_at: token.last_used_at
            ? formatDateTime(token.last_used_at)
            : '-',
          created_at: formatDateTime(token.created_at),
          revoke: (
            <Button
              typeSize="medium"
              backgroundColor={getColor('red.500')}
              borderColor={getColor('red.500')}
              disabled={
                token.status === SdkModels.ApiTokenStatus.Revoked ||
                token.status === SdkModels.ApiTokenStatus.Expired
              }
              onClick={() =>
                navigate({
                  to: `/profile/personal-access-tokens/${token.id}/revoke`,
                })
              }
            >
              Revoke
            </Button>
          ),
        }
      }),
    [
      tokens,
    ]
  )

  const tokensSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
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
        name: 'revoke',
        header: '',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!tokens.length) {
    return (
      <EmptyTokenState
        url="/profile/personal-access-tokens/add"
        resourceType={resourceType as ResourceTypePlural}
      />
    )
  }

  if (isMobile) {
    return (
      <PersonalAccessTokensMobileCards
        tokens={preFormattedTokens}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        onAdd={() => navigate({ to: '/profile/personal-access-tokens/add' })}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedTokens}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={tokensSchema}
      navigateCallback={() => {}}
      resourceTypeHumanReadable="token"
    />
  )
}

export { PersonalAccessTokensSummary }
