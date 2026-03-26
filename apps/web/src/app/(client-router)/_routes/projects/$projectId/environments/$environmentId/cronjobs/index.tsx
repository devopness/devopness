import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useCronJobSummary } from 'src/services/hooks/resourcesSummary/useCronJobSummary'

const headMetadata = {
  meta: [
    {
      title: 'Cron Jobs List - Devopness',
      name: 'description',
      content: 'View your environment cron jobs.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    const cronJobSummaryProps = useCronJobSummary({
      projectId,
      environmentId,
    })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        {...cronJobSummaryProps}
        resourceType="cronjobs"
      />
    )
  },
  head: () => headMetadata,
  params: { parse: parseParams },
})
