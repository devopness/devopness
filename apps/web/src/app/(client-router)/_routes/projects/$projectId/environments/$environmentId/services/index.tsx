import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useServiceSummary } from 'src/services/hooks/resourcesSummary/useServiceSummary'

const headMetadata = {
  meta: [
    {
      title: 'Services List - Devopness',
      name: 'description',
      content: 'View your environment services.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    const {
      data,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
      schema,
    } = useServiceSummary({
      projectId,
      environmentId,
    })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
        resourceType="services"
      />
    )
  },
  head: () => headMetadata,
})
