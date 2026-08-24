import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useServerSummary } from 'src/services/hooks/resourcesSummary/useServerSummary'

const headMetadata = {
  meta: [
    {
      title: 'Servers - Devopness',
      name: 'description',
      content: 'View and manage your servers.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    if (!isLoaded) return <LoadingForm />

    const {
      data,
      schema,
      isLoading,
      pageCount,
      pagination,
      navigateCallback,
      actions,
    } = useServerSummary({
      projectId,
      environmentId,
    })

    return (
      <ResourcesSummary
        data={data}
        schema={schema}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        actions={actions}
        resourceType="servers"
      />
    )
  },
  head: () => headMetadata,
  params: { parse: parseParams },
})
