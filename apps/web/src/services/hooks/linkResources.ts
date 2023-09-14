import { useState } from 'react'

import type { ApiResponse, SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiMutate } from '../devopness/api'
import type { ResourceTypesInApi } from 'src/constants/resourceTypes'

interface CreateLinkBetweenResourcesDataProps {
  childId: number
  childType: ResourceTypesInApi
  resourceId: number
  resourceType: ResourceTypesInApi
}

const useLinkResource = () => {
  const [
    isCreating,
    setIsCreating,
  ] = useState(false)

  const create = async (
    {
      childId,
      childType,
      resourceId,
      resourceType,
    }: CreateLinkBetweenResourcesDataProps,
    callbackSuccess?: (response: ApiResponse<{}>) => void,
    callbackError?: (error: SdkModels.ApiError) => void
  ) => {
    setIsCreating(true)

    handleApiMutate(
      async () =>
        devopnessApi.resourceLinks.linkResourceLinkToResourceLink(
          childId,
          childType,
          resourceId,
          resourceType
        ),
      callbackSuccess,
      callbackError
    )

    setIsCreating(false)
  }

  return {
    isCreating,
    create,
  }
}

export default useLinkResource
