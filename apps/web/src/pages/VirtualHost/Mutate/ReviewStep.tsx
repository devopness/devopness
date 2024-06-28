import React from 'react'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import type { DetailsStepFormData } from './DetailsStep'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  formatResourceTypePluralToHumanReadable,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type FormData = DetailsStepFormData & ConfigurationStepFormData

const RESOURCE_TYPE_PLURAL =
  'virtual-hosts' as const satisfies ResourceTypePlural
const RESOURCE_TYPE = formatResourceTypePluralToSingular(RESOURCE_TYPE_PLURAL)
const RESOURCE_TYPE_HUMAN_READABLE =
  formatResourceTypePluralToHumanReadable(RESOURCE_TYPE_PLURAL)

function ReviewStep() {
  const formValues = useFormValues<FormData>()

  const application = formValues.application

  const applicationName =
    isDefined(application) && application.value !== 'redirect'
      ? application.label
      : '<default>'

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
        <ConditionalComponent condition={isDefined(application)}>
          <ReviewContentComponent
            content={`Root directory: ${applicationName} / ${formValues.root_directory}`}
          />
          <ReviewContentComponent
            content={`Application listen address: ${formValues.application_listen_address}`}
            icon="mapPinLine"
            iconColor={getColor('tailwind.gray.375')}
          />
        </ConditionalComponent>
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
