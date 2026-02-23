import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApplicationForm } from '../../-components/ApplicationForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <ApplicationForm
        projectId={projectId}
        environmentId={environmentId}
        applicationId={applicationId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Application - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
