import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useSshKeySummary } from 'src/services/hooks/resourcesSummary/useSshKeySummary'

const headMetadata = {
  meta: [
    {
      title: 'SSH Keys List - Devopness',
      name: 'description',
      content: 'View your environment SSH keys.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/'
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
    } = useSshKeySummary({
      projectId,
      environmentId,
    })

    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        resourceType="ssh-keys"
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
