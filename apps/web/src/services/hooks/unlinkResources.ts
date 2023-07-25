import { useState } from 'react'

import type { ApiResponse } from '@devopness/sdk-js'

import devopnessApi, { handleApiMutate } from '../devopness/api'
import type { ResourceTypesInApi } from 'src/constants/resourceTypes'

interface RemoveLinkBetweenResourcesDataProps {
  childId: number
  childType: ResourceTypesInApi
  resourceId: number
  resourceType: ResourceTypesInApi
}

const useUnlinkResource = () => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)

  const remove = async (
    {
      childId,
      childType,
      resourceId,
      resourceType,
    }: RemoveLinkBetweenResourcesDataProps,
    callbackSuccess?: (response: ApiResponse<{}>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsRemoving(true)

    handleApiMutate(
      async () =>
        devopnessApi.resourceLinks.unlinkResourceLinkFromResourceLink(
          childId,
          childType,
          resourceId,
          resourceType
        ),
      callbackSuccess,
      callbackError
    )

    setIsRemoving(false)
  }

  return {
    isRemoving,
    remove,
  }
}
export default useUnlinkResource
