import type { SdkExceptions } from '@devopness/sdk-js'

import { useHandleApiMutate } from './handleApiMutate'
import type { ResourceType } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'

interface LinkBetweenResourcesDataProps {
  childId?: number
  childType: ResourceType
  resourceId?: number
  resourceType: ResourceType
}

function useResourceLink() {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const create = async (
    {
      childId,
      childType,
      resourceId,
      resourceType,
    }: LinkBetweenResourcesDataProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.resourceLinks.linkResourceLinkToResourceLink
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(childId) || !isDefined(resourceId)) return

    apiMutate(
      () =>
        devopnessApi.resourceLinks.linkResourceLinkToResourceLink(
          childId,
          childType,
          resourceId,
          resourceType
        ),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    {
      childId,
      childType,
      resourceId,
      resourceType,
    }: LinkBetweenResourcesDataProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.resourceLinks.unlinkResourceLinkFromResourceLink
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(childId) || !isDefined(resourceId)) return

    apiMutate(
      () =>
        devopnessApi.resourceLinks.unlinkResourceLinkFromResourceLink(
          childId,
          childType,
          resourceId,
          resourceType
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isCreating: isMutating,
    isRemoving: isMutating,
    create,
    remove,
  }
}

export { useResourceLink }
