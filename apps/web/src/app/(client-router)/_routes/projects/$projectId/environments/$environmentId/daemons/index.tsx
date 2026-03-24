import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useDaemonSummary } from 'src/services/hooks/resourcesSummary/useDaemonSummary'

const headMetadata = {
  meta: [
    {
      title: 'Daemons List - Devopness',
      name: 'description',
      content: 'View your environment daemons.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useDaemonSummary({ projectId, environmentId })

    return (
      <ResourcesSummary
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount ?? 0}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
        resourceType="daemons"
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
