import { FormText, ReviewBox, Review } from '@devopness/ui-react'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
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
  const formValues = useFormValuesV7<FormData>()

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
      <FormText
        title={`Review ${RESOURCE_TYPE_HUMAN_READABLE} details`}
        subTitle={`Check your ${RESOURCE_TYPE_HUMAN_READABLE} settings.`}
      />
      <ReviewBox type="default">
        <Review
          content={`Hostname: ${formValues.name}`}
          icon={resourceTypeToIcon[RESOURCE_TYPE]}
          iconBackgroundColor={getColor(
            resourceTypeToBackgroundColor[RESOURCE_TYPE]
          )}
          iconColor={getColor(resourceTypeToColor[RESOURCE_TYPE])}
          isBoldFontWeight
        />
        <Review
          content={`Virtual host type: ${formValues.type?.label}`}
          isBoldFontWeight
        />
        <Review content={`Root directory: ${rootDirectoryValue}`} />
        <Review
          content={`Application listen address: ${formValues.application_listen_address}`}
          icon="mapPin"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
    </>
  )
}

export { ReviewStep }
