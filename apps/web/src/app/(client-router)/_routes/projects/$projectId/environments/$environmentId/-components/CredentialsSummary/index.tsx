import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import type { SdkModels } from '@devopness/sdk-js'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { resourceDataToDetails } from 'src/components/Resources/Details/helpers'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import usePagination from 'src/hooks/usePagination'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials'
import useProject from 'src/services/hooks/project'
import { isDefined } from 'src/utils/type-guards'

import { EnvironmentCredentialsEmptySummary } from './EmptySummary'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

type CredentialsSummaryProps = {
  projectId: number
  environmentId: number
}

export function CredentialsSummary({
  projectId,
  environmentId,
}: CredentialsSummaryProps) {
  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const { data: project, isLoading: isProjectLoading } = useProject(projectId)

  const {
    data: credentials,
    isLoading,
    pageCount,
  } = useCredentialEnvironmentLink({
    environmentId,
    page: currentPage ?? 1,
    options: {
      onSuccess: (response) => {
        setPageCount(response.pageCount ?? 0)
      },
    },
  })

  const formattedCredentials = useMemo(
    () =>
      credentials?.map((credential) => {
        const providerDetails =
          resourceDataToDetails.provider_name_human_readable(credential as any)

        const providerTypeDetails =
          resourceDataToDetails.provider_type_human_readable(credential as any)

        const connectionTypeDetails = resourceDataToDetails.connection_type(
          credential as any
        )

        const formattedName = (
          <CellWrapper
            icon={resourceTypeToIcon.credential}
            iconBackgroundColor={getColor(resourceTypeToColor.credential)}
            value={
              <NavigationLink
                to={`/@${project?.organization?.url_slug}/credentials/${credential.id}`}
              >
                {credential.name}
              </NavigationLink>
            }
          />
        )

        const formattedProvider = isDefined(providerDetails.icon) ? (
          <CellWrapper value={providerDetails.value ?? EMPTY_CONTENT}>
            {iconLoader(
              providerDetails.icon as `${SdkModels.CloudProviderCode}`
            )}
          </CellWrapper>
        ) : (
          providerDetails.value
        )

        return {
          id: credential.id,
          name: formattedName,
          provider: formattedProvider,
          providerType: providerTypeDetails.value,
          connectionType: connectionTypeDetails.value,
        }
      }) ?? [],
    [
      credentials,
      project?.organization?.url_slug,
    ]
  )

  const credentialsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'provider',
        header: 'Provider',
      },
      {
        name: 'providerType',
        header: 'Provider Type',
      },
      {
        name: 'connectionType',
        header: 'Connection Type',
      },
    ],
    []
  )

  if (isLoading || isProjectLoading) return <LoadStarship />

  if (credentials.length === 0) {
    return (
      <EnvironmentCredentialsEmptySummary
        url={`/projects/${projectId}/environments/${environmentId}/credentials/link`}
      />
    )
  }

  return (
    <ResourcesSummary
      data={formattedCredentials}
      schema={credentialsSchema}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      resourceTypeHumanReadable="Credential"
      actions={{
        link: true,
        unlink: true,
      }}
      navigateCallback={(action, row) => {
        const credentialId = Number(row.id)

        switch (action) {
          case 'link':
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/credentials/link`,
            })
            break

          case 'unlink':
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/credentials/${credentialId}/unlink`,
            })
            break

          default:
            break
        }
      }}
    />
  )
}
