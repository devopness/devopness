import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { LinkTeamForm } from 'src/components/Teams/LinkForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Link Team to Project - Devopness',
      name: 'description',
      content: 'Link a team to a project with a specific role.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/teams/link/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId } = Route.useParams()

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <LinkTeamForm
        context="RESOURCE_TO_TEAM"
        resourceLevel="PROJECT"
        projectId={projectId}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
