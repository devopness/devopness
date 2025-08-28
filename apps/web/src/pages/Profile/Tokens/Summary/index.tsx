import type { Column } from 'react-table'

import { Button } from '@devopness/ui-react'
import { navigate } from '@reach/router'

import { Status } from '../styled'
import LoadStarship from 'src/components/LoadStarship'
import Table from 'src/components/Table'
import type { UserPersonalAccessToken } from 'src/services/hooks/user/userTokens'
import {
  useUserTokens,
  UsersPersonalAccessTokenStatus,
} from 'src/services/hooks/user/userTokens'
import { formatDateTime } from 'src/utils/timeFormatters'

type UserTokenRow = Pick<
  UserPersonalAccessToken,
  | 'id'
  | 'name'
  | 'status'
  | 'last_used_at'
  | 'expires_at'
  | 'revoked_at'
  | 'updated_at'
  | 'created_at'
> & {
  revoke?: () => void
  renew?: () => void
}

function Summary() {
  const { data: tokens, isLoading } = useUserTokens<UserPersonalAccessToken[]>({
    shouldFetch: true,
  })

  if (isLoading) return <LoadStarship />

  const tokensColumns: Column<UserTokenRow>[] = [
    {
      accessor: 'name',
      Header: 'Name',
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: ({ row }) => <Status status={row.original.status} />,
    },
    {
      accessor: 'last_used_at',
      Header: 'Last usage',
      Cell: ({ row }) => formatDateTime(row.original.last_used_at),
    },
    {
      accessor: 'expires_at',
      Header: 'Expiration',
      Cell: ({ row }) =>
        (row.original.status === UsersPersonalAccessTokenStatus.ACTIVE ||
          row.original.status === UsersPersonalAccessTokenStatus.EXPIRED) &&
        row.original.expires_at
          ? formatDateTime(row.original.expires_at)
          : '-',
    },
    {
      accessor: 'revoked_at',
      Header: 'Revoked at',
      Cell: ({ row }) =>
        row.original.status === UsersPersonalAccessTokenStatus.REVOKED
          ? formatDateTime(row.original.revoked_at)
          : '-',
    },
    {
      accessor: 'updated_at',
      Header: 'Updated at',
      Cell: ({ row }) => formatDateTime(row.original.updated_at),
    },
    {
      accessor: 'created_at',
      Header: 'Created at',
      Cell: ({ row }) => formatDateTime(row.original.created_at),
    },
    {
      accessor: 'renew',
      Header: 'Renew',
      Cell: ({ row }) => (
        <Button
          typeSize="medium"
          onClick={() => navigate(`/profile/tokens/${row.original.id}/renew`)}
        >
          Renew
        </Button>
      ),
    },
    {
      accessor: 'revoke',
      Header: 'Revoke',
      Cell: ({ row }) => (
        <Button
          typeSize="medium"
          onClick={() => navigate(`/profile/tokens/${row.original.id}/revoke`)}
        >
          Revoke
        </Button>
      ),
    },
  ]

  return (
    <Table
      data={tokens}
      columns={tokensColumns}
    />
  )
}

export { Summary }
