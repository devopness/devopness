import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useCredentialSummary } from 'src/services/hooks/resourcesSummary/useCredentialSummary'

const headMetadata = {
  meta: [
    {
      title: 'Credentials List - Devopness',
      name: 'description',
      content: 'View your environment credentials.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/'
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
    } = useCredentialSummary({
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
        resourceType="credentials"
      />
    )
  },
  head: () => headMetadata,
  params: { parse: parseParams },
})
