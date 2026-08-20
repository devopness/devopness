import React from 'react'
import { FormText as Text } from '@devopness/ui-react'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import type { DetailsStepFormData } from './DetailsStep'

type FormData = DetailsStepFormData & ConfigurationStepFormData

const RESOURCE_TYPE_PLURAL =
  'virtual-hosts' as const satisfies ResourceTypePlural
const RESOURCE_TYPE = formatResourceTypePluralToSingular(RESOURCE_TYPE_PLURAL)
const RESOURCE_TYPE_HUMAN_READABLE =
  formatResourceTypePluralToHumanReadable(RESOURCE_TYPE_PLURAL)

function ReviewStep() {
  const formValues = useFormValues<FormData>()

  const application = formValues.application
  const isApplicationLinked = isDefined(application)

  const applicationName =
    isApplicationLinked && application.value !== 'redirect'
      ? application.label
      : '<default>'

  const normalizedRootDirectory =
    formValues.root_directory?.replace(/^\/+/, '') ?? ''
  const rootDirectoryValue = isApplicationLinked
    ? `${applicationName} / ${normalizedRootDirectory}`
    : `/${normalizedRootDirectory}`

  return (
    <>
      <Text
        title={`Review ${RESOURCE_TYPE_HUMAN_READABLE} details`}
        subTitle={`Check your ${RESOURCE_TYPE_HUMAN_READABLE} settings.`}
      />
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Hostname: ${formValues.name}`}
          icon={resourceTypeToIcon[RESOURCE_TYPE]}
          iconBackgroundColor={getColor(
            resourceTypeToBackgroundColor[RESOURCE_TYPE]
          )}
          iconColor={getColor(resourceTypeToColor[RESOURCE_TYPE])}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Virtual host type: ${formValues.type?.label}`}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Root directory: ${rootDirectoryValue}`}
        />
        <ReviewContentComponent
          content={`Application listen address: ${formValues.application_listen_address}`}
          icon="mapPin"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
