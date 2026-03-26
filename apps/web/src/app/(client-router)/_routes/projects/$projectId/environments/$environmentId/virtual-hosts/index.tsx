import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useVirtualHostSummary } from 'src/services/hooks/resourcesSummary/useVirtualHostSummary'

const headMetadata = {
  meta: [
    {
      title: 'Virtual Hosts List - Devopness',
      name: 'description',
      content: 'View your environment virtual hosts.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/'
)({
  params: { parse: parseParams },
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
    } = useVirtualHostSummary({
      projectId,
      environmentId,
    })

    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        resourceType="virtual-hosts"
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
})
