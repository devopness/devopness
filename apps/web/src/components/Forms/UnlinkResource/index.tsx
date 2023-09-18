import React from 'react'

import type { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading } from 'src/components/Forms'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeHumanReadable,
  ResourceTypeInAppToResourceTypeInApiMapper,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import useUnlinkResource from 'src/services/hooks/unlinkResources'
import { getResourceName } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

type RemoveFormProps = {
  parentResourceType: ResourceTypePlural
  parentResourceId: number
  resourceType: ResourceTypePlural
  resourceId: number
  navigate: NavigateFn
}

function UnlinkResourceForm({
  resourceType: childResourceType,
  resourceId: childResourceId,
  parentResourceType: resourceType,
  parentResourceId: resourceId,
  navigate,
}: RemoveFormProps) {
  const resources = useResource({
    resourceType,
    resourceId,
  })
  const {
    data: resourceData,
    isError: hasResourceError,
    isLoading: isLoadingResource,
  } = resources[resourceType]

  const { notifySuccess, notifyError } = useNotifications()
  const { remove: removeLinkBetweenResources, isRemoving } = useUnlinkResource()
  const { location } = useLocation()
  const previous_pathname = location.state?.previous_pathname ?? '../../..'
  const {
    data: staticResourceData,
    isError: hasStaticResourceError,
    isLoading: isLoadingStaticResource,
  } = useStaticResourceType(
    ResourceTypeInAppToResourceTypeInApiMapper[resourceType]
  )
  const hasError = hasResourceError || hasStaticResourceError
  const isLoading = isLoadingResource || isLoadingStaticResource

  const resourceName = getResourceName(resourceData)
  const resourceHumanReadable = resourceTypeHumanReadable[resourceType]

  if (hasError) return <NotFound subject="resource not found" />

  if (isLoading || !isDefined(staticResourceData))
    return (
      <Container>
        <Loading />
      </Container>
    )

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const unlinkChildArgs = {
      resourceType: ResourceTypeInAppToResourceTypeInApiMapper[resourceType],
      resourceId,
      childType: ResourceTypeInAppToResourceTypeInApiMapper[childResourceType],
      childId: childResourceId,
    }
    const unlinkParentArgs = {
      resourceType: unlinkChildArgs.childType,
      resourceId: unlinkChildArgs.childId,
      childType: unlinkChildArgs.resourceType,
      childId: unlinkChildArgs.resourceId,
    }
    const isChildLink = staticResourceData.can_be_parent_of
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
      .includes(unlinkChildArgs.childType)

    removeLinkBetweenResources(
      isChildLink ? unlinkChildArgs : unlinkParentArgs,
      () => {
        notifySuccess(`${resourceHumanReadable}: ${resourceName} unlinked`)
        navigate(previous_pathname)
      },
      (response) => {
        notifyError(response.message)
      }
    )
  }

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
