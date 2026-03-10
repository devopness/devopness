import { useMemo } from 'react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { ResourceName } from 'src/components/ResourcesSummary/utils'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import {
  resourceTypeHumanReadable as label,
  MAX_RESOURCES_PER_PAGE,
} from 'src/constants/resourceTypes'
import { usePagination } from 'src/hooks/usePagination'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useEnvironment } from 'src/services/hooks/environment'
import { useServers } from 'src/services/hooks/servers'
import { joinPaths } from 'src/utils/joinPaths'

function EnvironmentArchiveForm() {
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/archive/',
  })
  const {
    data: environment,
    archive,
    isArchiving,
    isLoading,
    isError,
    error,
    isValidating,
  } = useEnvironment(environmentId)
  const { pagination } = usePagination({
    ignoreUrlParams: true,
  })
  const { data: staticServerResourceType } = useStaticResourceType('servers')
  const serverTypeHumanReadable =
    staticServerResourceType?.resource_type_human_readable ?? label.server
  const { data: servers = [], isLoading: isLoadingServers } = useServers({
    environmentId: environmentId,
    perPage: MAX_RESOURCES_PER_PAGE,
  })
  const environmentPathname =
    `/projects/${projectId}/environments/${environmentId}` as const
  const shouldShowLinkedResourcesTable = !isLoadingServers && servers.length > 0
  const tableData = useMemo(
    () =>
      servers.map((server) => ({
        id: server.id,
        name: ResourceName({
          name: server.name,
          resourceType: 'servers',
          detailsPageUrl: joinPaths([
            environmentPathname,
            'servers' as const,
            String(server.id) as ':resourceId',
          ]),
        }),
        type: serverTypeHumanReadable,
      })),
    [
      environmentPathname,
      servers,
      serverTypeHumanReadable,
    ]
  )
  const environmentServersTable = shouldShowLinkedResourcesTable ? (
    <ResourceSummaryTable
      data={tableData}
      schema={[
        {
          name: 'name',
        },
        {
          name: 'type',
        },
      ]}
      isLoading={isLoadingServers}
      navigateCallback={() => {}}
      pageCount={1}
      pagination={pagination}
      tableWrapperProps={{
        height: 'min-content',
      }}
    />
  ) : undefined
  const environmentResourceContext = {
    data: environment,
    error,
    isError,
    isLoading,
    isSubmitting: isArchiving,
    isValidating,
    remove: (
      _payload: {
        resourceId?: string | number | undefined
      },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      if (environment?.id === undefined) return
      void archive(environment.id, onSuccess, onError)
    },
  }
  if (isError) {
    return <NotFound />
  }

  const formTitle = `Archive ${label.environment} ${environment?.name ?? ''}`
  const formDescription = `No linked resources will be deleted during the archiving process of an ${label.environment}; however, they will remain unavailable until the ${label.environment} is unarchived. It is strongly recommended to review the listed cloud resources to avoid unnecessary costs.`

  if (shouldShowLinkedResourcesTable) {
    return (
      <RemoveResourceForm
        collection="environments"
        collectionId={environmentId}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}`}
        fallbackRedirect={`/projects/${projectId}/environments`}
        resourceContext={environmentResourceContext}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        notificationResourceType="environment"
        notificationOperation="archive"
        formTitle={formTitle}
        formDescription={formDescription}
        confirmationStepConfig={{
          confirmationActionVerb: 'archive',
          confirmationActionNoun: 'archiving',
          confirmationFieldName: 'environmentName',
          showLinkedResourcesTable: true,
          linkedResourcesTable: environmentServersTable,
        }}
      />
    )
  }

  return (
    <RemoveResourceForm
      collection="environments"
      collectionId={environmentId}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}`}
      fallbackRedirect={`/projects/${projectId}/environments`}
      resourceContext={environmentResourceContext}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
      notificationResourceType="environment"
      notificationOperation="archive"
      formTitle={formTitle}
      formDescription={formDescription}
      confirmationStepConfig={{
        confirmationActionVerb: 'archive',
        confirmationActionNoun: 'archiving',
        confirmationFieldName: 'environmentName',
        showLinkedResourcesTable: false,
      }}
    />
  )
}

export { EnvironmentArchiveForm }
