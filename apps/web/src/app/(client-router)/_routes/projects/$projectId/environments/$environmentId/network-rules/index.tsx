import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useNetworkRuleSummary } from 'src/services/hooks/resourcesSummary/useNetworkRuleSummary'

const headMetadata = {
  meta: [
    {
      title: 'Network Rules List - Devopness',
      name: 'description',
      content: 'View your environment network rules.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/'
)({
  component: () => {
    const { projectId, environmentId } = Route.useParams()
    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useNetworkRuleSummary({
      projectId,
      environmentId,
    })

    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        resourceType="network-rules"
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
