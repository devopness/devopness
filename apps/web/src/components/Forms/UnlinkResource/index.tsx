import React from 'react'

import { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading } from 'src/components/Forms'
import {
  ResourceTypeInAppToResourceTypeInApiMapper,
  ResourceTypesInApp,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import useUnlinkResource from 'src/services/hooks/unlinkResources'

type RemoveFormProps = {
  parentResourceType: ResourceTypesInApp
  parentResourceId: number
  resourceType: ResourceTypesInApp
  resourceId: number
  navigate: NavigateFn
}

const UnlinkResourceForm = ({
  resourceType: childResourceType,
  resourceId: childResourceId,
  parentResourceType: resourceType,
  parentResourceId: resourceId,
  navigate,
}: RemoveFormProps) => {
  const resources = useResource({
    resourceType,
    resourceId,
  })
  const { data: resourceData, isError, isLoading } = resources[resourceType]

  const { notifySuccess, notifyError } = useNotifications()
  const { remove: removeLinkBetweenResources, isRemoving } = useUnlinkResource()
  const { location } = useLocation()
  const previous_pathname = location.state?.previous_pathname ?? '../../..'

  const resourceName = resourceData?.name
  // TODO: refactor this code once `resourceTypeHumanReadable` is returned on
  // API responses. See https://devopness.atlassian.net/browse/DVN-10013
  const resourceTypeHumanReadable = {
    servers: 'Server',
    applications: 'Application',
    cronjobs: 'Cron Job',
    daemons: 'Daemon',
    'network-rules': 'Network Rule',
    services: 'Service',
    'ssh-keys': 'SSH Key',
    variables: 'Variable',
    'ssl-certificates': 'SSL Certificate',
    files: 'Configuration File',
    pipelines: 'Pipeline',
    environments: 'Environment',
    teams: 'Team',
    roles: 'Role',
    members: 'Member',
    steps: 'Pipeline Step',
  } as const
  const resourceHumanReadable = resourceTypeHumanReadable[resourceType]

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    removeLinkBetweenResources(
      {
        resourceType: ResourceTypeInAppToResourceTypeInApiMapper[resourceType],
        resourceId,
        childType:
          ResourceTypeInAppToResourceTypeInApiMapper[childResourceType],
        childId: childResourceId,
      },
      () => {
        notifySuccess(`${resourceHumanReadable}: ${resourceName} unlinked`)
        navigate(previous_pathname)
      },
      (response) => {
        notifyError(response.message)
      }
    )
  }

  if (isError) return <NotFound subject="resource not found" />

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  return (
    <Container>
      <form onSubmit={onSubmit}>
        <Text
          title={`Unlink ${resourceHumanReadable}: ${resourceName}`}
          subTitle={`By removing this link, you will exclude it from any future triggered actions.`}
        />
        <ButtonsGrid>
          <Button
            key="cancel"
            type="button"
            onClick={() => navigate(previous_pathname)}
            buttonType={ButtonType.OutlinedSecondary}
          >
            Cancel
          </Button>
          <Button
            key="submit"
            type="submit"
            buttonType={ButtonType.OutlinedSecondary}
            color="#FFFFFF"
            backgroundColor="#FF6666"
            borderColor="#FFFFFF"
            disabled={isRemoving}
          >
            Unlink
          </Button>
        </ButtonsGrid>
      </form>
    </Container>
  )
}

export default UnlinkResourceForm
