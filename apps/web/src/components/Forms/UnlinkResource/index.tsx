import React from 'react'

import type { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading } from 'src/components/Forms'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import {
  resourceTypeHumanReadable,
  ResourceTypeInAppToResourceTypeInApiMapper,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import useUnlinkResource from 'src/services/hooks/unlinkResources'
import { getResourceName } from 'src/utils/resourceType'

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

  const resourceName = getResourceName(resourceData)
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
