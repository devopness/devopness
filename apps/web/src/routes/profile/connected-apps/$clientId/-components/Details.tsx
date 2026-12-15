import { useMemo } from 'react'
import {
  getColor,
  ViewDetails,
  ViewDetailsContent,
  ViewDetailsLoading as Loading,
} from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { useUserOAuthClient } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

function ConnectedAppDetails() {
  const { clientId } = useParams({
    from: '/profile/connected-apps/$clientId/',
  })

  const { data: client, isLoading } = useUserOAuthClient(clientId)

  const details = useMemo(() => {
    if (!client) {
      return []
    }

    return [
      {
        label: 'Connected App',
        items: [
          { label: 'Name', value: client.name },
          { label: 'Client ID', value: client.client_id },
          {
            label: 'Connection',
            value: (
              <ViewDetailsContent
                value={client.connection_active ? 'Active' : 'Inactive'}
                icon={{
                  name: client.connection_active ? 'success' : 'warning',
                  color: getColor(
                    client.connection_active ? 'green.600' : 'orange.500'
                  ),
                }}
                tooltip={
                  client.connection_active
                    ? 'This client still has a valid access or refresh token and can act on your behalf.'
                    : 'All tokens for this client have expired. It can no longer call the API until you authorize it again.'
                }
              />
            ),
          },
        ],
      },
      {
        label: '',
        items: [
          {
            label: 'Connected At',
            value: formatDateTime(client.connected_at),
          },
          {
            label: 'Last Connection',
            value: client.last_connection_at
              ? formatDateTime(client.last_connection_at)
              : '-',
          },
        ],
      },
    ]
  }, [client])

  if (isLoading) {
    return <Loading />
  }

  return (
    <ViewDetails
      navigationComponent={NavigationLink}
      data={details}
    />
  )
}

export { ConnectedAppDetails as Details }
