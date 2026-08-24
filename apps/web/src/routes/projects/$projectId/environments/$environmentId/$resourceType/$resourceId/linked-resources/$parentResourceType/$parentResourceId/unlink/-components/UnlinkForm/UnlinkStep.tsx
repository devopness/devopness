import React from 'react'
import { FormText as Text } from '@devopness/ui-react'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { getResourceName } from 'src/utils/resourceType'

type UnlinkStepFormData = {}

type UnlinkStepProps = {
  resourceTypePlural: ResourceTypePlural
  resourceName: ReturnType<typeof getResourceName>
}

function UnlinkStep({ resourceTypePlural, resourceName }: UnlinkStepProps) {
  const resourceTypeHumanReadable =
    formatResourceTypePluralToHumanReadable(resourceTypePlural)

  return (
    <>
      <Text
        title={`Unlink ${resourceTypeHumanReadable}: ${resourceName}`}
        subTitle={`By removing this link, you will exclude it from any future triggered actions.`}
      />
    </>
  )
}

export type { UnlinkStepFormData }
export { UnlinkStep }
